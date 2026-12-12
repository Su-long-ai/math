"""Exact fixtures extracted from the research branch 0a7d3857, plus bank transfer."""
from fractions import Fraction as Q
from itertools import permutations, product
from collections import Counter
from math import gcd


def F(X, k):
    return sum(z*z*z+k*z for z in X)


if __name__ == "__main__":
    def basis_rows(ar,p=None):
        A=[[Q(x) for x in row] if p is None else [x%p for x in row]
           for row in ar]
        rk=0
        cur=list(range(len(A)))
        cls=[]
        if not A:
            return [],[]
        for j in range(len(A[0])):
            ii=next((i for i in range(rk,len(A)) if A[i][j]),None)
            if ii is None:
                continue
            A[rk],A[ii]=A[ii],A[rk]
            cur[rk],cur[ii]=cur[ii],cur[rk]
            pv=A[rk][j]
            A[rk]=[x/pv for x in A[rk]] if p is None else [x*pow(pv,-1,p)%p for x in A[rk]]
            for i in range(rk+1,len(A)):
                if A[i][j]:
                    c=A[i][j]
                    A[i]=[u-c*v for u,v in zip(A[i],A[rk])] if p is None else [
                        (u-c*v)%p for u,v in zip(A[i],A[rk])]
            cls.append(j)
            rk+=1
            if rk==len(A):
                break
        return cur[:rk],cls

    # The common-infinity classification for the true single-secant
    # surface receiver. The [2,1,1] test includes t^3+1=0.
    def mon_degs(d,n0):
        return tuple(E for E in product(range(d+1),repeat=n0) if sum(E)==d)
    def cub_rows_ideal(diags):
        n0=len(diags[0])
        ee=mon_degs(3,n0)
        out=[]
        for diag in diags:
            for j in range(n0):
                co={}
                for i,x in enumerate(diag):
                    E=tuple(2*(v==i)+(v==j) for v in range(n0))
                    co[E]=co.get(E,0)+x
                out.append([co.get(E,0) for E in ee])
        return ee,out
    P=(1,3,4,7)
    Pp=(2,9,16,35)
    E0,R0=cub_rows_ideal((P,Pp))
    ff=[int(max(E)==3) for E in E0]
    assert len({Q(b,a) for a,b in zip(P,Pp)})==4
    assert len(basis_rows(R0+[ff])[0])==len(basis_rows(R0)[0])+1
    Pp=(2,6,18,4)
    R0=tuple(Q(b,a) for a,b in zip(P,Pp))
    assert R0[0]==R0[1] and len(set(R0))==3
    t2=-Q(P[3])*(R0[3]-R0[0])/(P[2]*(R0[2]-R0[0]))
    assert t2==1
    diag=(P[0],P[1],P[2]*t2+P[3])
    assert all(diag) and diag[2]==P[3]*(R0[2]-R0[3])/(R0[2]-R0[0])
    E1,R1=cub_rows_ideal((diag,))
    for tt in (-1,1):
        ff=[(tt**3+1 if E==(0,0,3) else int(max(E)==3)) for E in E1]
        assert len(basis_rows(R1+[ff])[0])==len(basis_rows(R1)[0])+1
    Pp=(2,6,8,35)
    assert len({Q(b,a) for a,b in zip(P,Pp)})==2
    E2,R2=cub_rows_ideal((P[:3],))
    ff=[int(max(E)==3) for E in E2]
    assert len(basis_rows(R2+[ff])[0])==len(basis_rows(R2)[0])+1
    sigP=(1,-3,4,-7)
    sigPP=(2,-6,20,-35)
    assert len({Q(b,a) for a,b in zip(sigP,sigPP)})==2
    assert -Q(sigP[1],sigP[0]) not in (0,1) and -Q(sigP[3],sigP[2]) not in (0,1)
    # With two signed repeated raw pairs, the forbidden common
    # infinity line is real and equal to (-a,a,-b,b).
    Pbad=(1,-1,4,-4)
    PPbad=(2,-2,20,-20)
    for l,r in ((1,3),(4,-7),(13,29)):
        X=(-l,l,-r,r)
        assert sum(t*x*x for t,x in zip(Pbad,X))==0
        assert sum(t*x*x for t,x in zip(PPbad,X))==0
        assert sum(x**3 for x in X)==0

    auth=inf=0
    for k in (0,2):
        P=(3,5,8,13)
        target=list(permutations(P))
        if k==0:
            top0=(1,9,19,14)
            bot0=(2,21,10,4)
            assert F(top0,k)==F(bot0,k)
            target0=[(top0,bot0)]
        else:
            target0=[]
        for P,Q0 in [(P,V0) for V0 in target if V0!=P]+target0:
            assert F(P,k)==F(Q0,k)
            delta=tuple(y-x for x,y in zip(P,Q0))
            AA=sum(d**3 for d in delta)
            BB=sum(x*d*d for x,d in zip(P,delta))
            CC=sum((3*x*x+k)*d for x,d in zip(P,delta))
            assert AA+3*BB+CC==0
            if AA:
                ll=Q(-AA-3*BB,AA)
                assert ll not in (0,1)
                assert 3*ll*BB+(ll+1)*CC==0
                assert F(tuple(x+ll*d for x,d in zip(P,delta)),k)==F(P,k)
                auth+=1
            else:
                assert BB and 3*BB+CC==0
                inf+=1
    print(dict(genuine_single_secantraw_finite=auth,
               genuine_higher_point_at_infinity=inf,
               independent_infinity_ratio_types_checked=4))

    P=(3,5,8,13)
    k=2
    vectors=[]
    for V in permutations(P):
        D=tuple(y-x for x,y in zip(P,V))
        A=sum(d**3 for d in D)
        C=sum((3*x*x+k)*d for x,d in zip(P,D))
        vectors.append((C,A))
    aliases=0
    for q0 in (3,5,7,11,13,49,77):
        vset=list(vectors)
        costs=Q(0)
        for j in range(2):
            normals=[(1,-a) for a in range(q0)]+[(0,1)]
            if q0==77:
                normals.append((7,11))
            def accepts(v,a):
                return (v[0]*a[0]+v[1]*a[1])%q0==0
            normal=max(normals,key=lambda a:sum(accepts(v,a) for v in vset))
            assert gcd(*normal,q0)==1
            chosen=[v for v in vset if accepts(v,normal)]
            vset=[v for v in vset if not accepts(v,normal)]
            groups=Counter(Q(c,a) if a else None for c,a in chosen if c or a)
            miss=sum(groups.values())-max(groups.values(),default=0)
            costs += Q(miss,len(vectors))**2
            aliases += miss
        direct=0
        for (c,a),(d,b) in product(vectors,repeat=2):
            x=c*b-d*a
            if x and x%q0==0:
                direct+=1
        assert costs<=Q(direct,len(vectors)**2)
    assert aliases
    print("real projective assignment, total finite-modulus losses:",aliases)
