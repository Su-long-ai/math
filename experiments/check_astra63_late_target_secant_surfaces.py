#!/usr/bin/env python3
"""True five-root sections, Fermat infinity, and an affine rank certificate."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, permutations, product

A=(1,2,3,4,5,6,8,9,10,12,13,14,16,17,18,19,21)


def F(v,b):
    return sum(x**3+b*x for x in v)


def cross(P,Q):
    a,b,c=P; d,e,f=Q
    return (b*f-c*e,c*d-a*f,a*e-b*d)


def discr(d):
    a,b,c = (k**3 for k in d)
    return a*a+b*b+c*c-2*(a*b+b*c+c*a)


def infinity():
    P0=[x for x in product(range(-5,6),repeat=3) if all(x) and
        all(a+b for a,b in combinations(x,2))]
    checked=0
    splits=Counter()
    for P in P0[::3]:
        for Q in P0[1::7]:
            d=cross(P,Q)
            if any(d):
                assert discr(d) != 0
                checked+=1
                splits[sum(a==0 for a in d)]+=1
    d=cross((1,-1,4),(2,-2,20))
    assert any(d) and d[0]==d[1] and d[2]==0 and discr(d)==0
    print("actual_signed_diagonal_pairs",checked,dict(splits))


def vprops(P,Q,b):
    D=[v-u for u,v in zip(P,Q)]
    A3=sum(d**3 for d in D)
    B2=sum(p*d*d for p,d in zip(P,D))
    C1=sum((3*p*p+b)*d for p,d in zip(P,D))
    assert F(P,b)==F(Q,b) and A3+3*B2+C1==0
    return A3,B2,C1


def real_stock():
    P=(1,9,19,14)
    Q=(21,2,10,4)
    A3,B2,C1=vprops(P,Q,0)
    assert A3 and C1
    lam=Fraction(C1,A3)
    assert lam not in [0,1]
    assert F(tuple(x+lam*(y-x) for x,y in zip(P,Q)),0)==F(P,0)
    P=(3,5,8,13)
    Q=(5,3,8,13)
    A3,B2,C1=vprops(P,Q,2)
    assert A3==0 and C1 and 3*B2+C1==0
    P=(-25,-11,17,4)
    Q=(-11,17,-25,4)
    A3,B2,C1=vprops(P,Q,2)
    assert A3 and not C1 and len(set(map(abs,P)))==4
    print("actual_projective_returns",str(lam),"infinity","signed_noncontained_tangent")

    # Proportional active raw source rows can legitimately coincide.
    P=(1,6,8,18)
    PP=(2,12,16,9)
    Y=(2,9,16,12)
    assert F(P,0)==F(PP,0)==F(Y,0)==6561
    z0=F(Y,0)-Y[-1]**3
    assert not any(cross(P[:3],PP[:3]))
    q0=sum(p*y*y for p,y in zip(P[:3],Y[:3]))
    q1=sum(p*y*y for p,y in zip(PP[:3],Y[:3]))
    assert q1==2*q0
    for U in permutations(Y[:3]):
        assert F(U,0)==z0
        V=sum(p*y*y for p,y in zip(P,U))-q0
        VV=sum(p*y*y for p,y in zip(PP,U))-q1
        assert VV==2*V
    print("same_true_level_and_w_proportional_restriction",P,PP,Y[-1])

    for b in [0,2]:
        scores={x:F((x,),b) for x in A}
        rows=defaultdict(list)
        for Y in product(A,repeat=4):
            rows[sum(scores[x] for x in Y)].append(Y)
        source_pool=sorted(rows,key=lambda z: len(rows[z]),reverse=True)[:7]
        total=pair_checks=prop=nonprop=0
        for z in source_pool:
            roster=rows[z]
            for w in A:
                target_pool=[Y for Y in roster if Y[3]==w]
                if not target_pool:
                    continue
                connections={}
                for i,P in enumerate(roster):
                    # Actual lower rule selected from all candidate completions of w,
                    # not separately for each Y. Take its first prescribed section.
                    U=target_pool[(i+3*w)%len(target_pool)]
                    lo=(w+P[3], z%13-w, P[0]-P[1])
                    def q(Y):
                        return sum(p*y*y+l*y for p,l,y in zip(P,lo,Y))
                    c=q(U)
                    connections[P]={Y for Y in target_pool if q(Y)==c}
                W=sum(map(len,connections.values()))
                total+=W
                degrees=Counter(Y for targets in connections.values() for Y in targets)
                Z=sum(x*x for x in degrees.values())
                assert W*W <= len(target_pool)*Z
                for P,Q in combinations(roster,2):
                    c=len(connections[P]&connections[Q])
                    d=cross(P[:3],Q[:3])
                    if any(d):
                        assert discr(d)
                        assert c<=12
                        nonprop+=1
                    else:
                        prop+=1
                    pair_checks+=1
        assert total and nonprop
        print("true_late_lower_sections",dict(b=b,edges=total,
                 pair_checks=pair_checks,nonproportional=nonprop,proportional=prop))


def det(rows):
    A=[[Fraction(x) for x in row] for row in rows]
    ans=Fraction(1)
    for i in range(len(A)):
        jj=next((j for j in range(i,len(A)) if A[j][i]),None)
        if jj is None:
            return 0
        if jj!=i:
            A[i],A[jj]=A[jj],A[i]
            ans=-ans
        pivot=A[i][i]
        ans*=pivot
        for j in range(i+1,len(A)):
            c=A[j][i]/pivot
            for k in range(i+1,len(A)):
                A[j][k]-=c*A[i][k]
    assert ans.denominator==1
    return ans.numerator


def minor_rank_certificate():
    P=(1,16,31,46)
    rows=[(1,*Y,sum(x*y*y for x,y in zip(P,Y))) for Y in permutations(P[:3])]
    for q in [3,9,15,225]:
        c=rows[0][-1]%q
        assert all(v[-1]%q==c for v in rows)
        witnesses=Counter()
        for j in range(1,6):
            for vv in combinations(rows,j):
                m=[(idx,det([[v[k] for k in idx] for v in vv]))
                   for idx in combinations(range(5),j)]
                no_top=any(d for I,d in m if 4 not in I)
                relevant=[d for I,d in m if d]
                if relevant and not no_top:
                    assert all(x%q==0 for x in relevant)
                    witnesses[j]+=1
        assert witnesses[4]>0
        print("affine_quadratic_unit_top_rank",q,dict(witnesses))


if __name__=="__main__":
    infinity()
    real_stock()
    minor_rank_certificate()
    print("PASS: actual late-w raw quadrics, physical returns, and primitive unit-top bank lifts")
