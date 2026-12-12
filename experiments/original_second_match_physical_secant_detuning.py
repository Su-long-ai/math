"""Finite exact identities for short independent q old-ledger refinement."""
from collections import Counter, defaultdict
from itertools import combinations, product
from random import Random
from cmath import exp
from math import pi

ORI=((0,1,2,3),(1,0,2,3),(0,1,3,2),(1,0,3,2))


def g(x,k):
    return x**3+k*x


def coefs(X,Y,ori):
    Y=tuple(Y[i] for i in ori)
    U,V=sum(x**3 for x in X),sum(y**3 for y in Y)
    A=sum(x*x*y for x,y in zip(X,Y))
    B=sum(x*y*y for x,y in zip(X,Y))
    return 3*A-2*U-V,3*B-U-2*V


def true_words():
    p,q,k=17,13,-2
    A=range(4,20)
    values={x:g(x,k) for x in A}
    words=defaultdict(list)
    for X in product(A,repeat=4):
        z=sum(values[x] for x in X)
        t=values[X[0]]+values[X[2]]  # deliberately another old binary split
        tq=values[X[0]]+values[X[1]]
        s=values[X[1]]+values[X[3]]  # actual real phase uses another split
        words[z,t%p].append((X,tq%q,s))
    sum_before=sum_after=sum_ref=deleted_mass=0
    checked=kept_joint=paired_exits=0
    rng=Random(229)
    for (z,tp),old in words.items():
        U=sum(exp(2j*pi*(s%1009)/1009) for _,_,s in old)
        good=[(X,t,s) for X,t,s in old if (X[0]+3*X[1]+X[2])%7]
        V=sum(exp(2j*pi*(s%1009)/1009) for _,_,s in good)
        Cp=defaultdict(list)
        for X,t,s in good:
            Cp[t].append((X,s))
        ref=sum(abs(sum(exp(2j*pi*(s%1009)/1009) for _,s in L))**2
                for L in Cp.values())
        sum_before+=abs(U)**2
        sum_after+=abs(V)**2
        sum_ref+=ref
        deleted_mass+=len(old)*(len(old)-len(good))
        assert ref+1e-8 >= abs(V)**2/q
        for t,L in Cp.items():
            if len(L)>1:
                for _ in range(min(4,len(L))):
                    X,_=rng.choice(L)
                    Y,_=rng.choice(L)
                    assert sum(g(x,k) for x in X)==sum(g(y,k) for y in Y)==z
                    for ori in ORI:
                        R,S=coefs(X,Y,ori)
                        Sinv=coefs(Y,X,ori)[1]
                        assert R==Sinv  # all 4 within-block swaps are involutions
                        for h in [-3,0,1,2]:
                            Z=tuple((1-h)*x+h*Y[j] for j,x in zip(ori,X))
                            assert sum(g(a,k) for a in Z)-z==h*(1-h)*((1-h)*R+h*S)
                        if R*S*(R-S)%q!=0:
                            lam=R*pow((R-S)%q,-1,q)%q
                            assert lam not in (0,1)
                            Z=tuple(((1-lam)*x+lam*Y[j])%q for j,x in zip(ori,X))
                            assert sum(g(a,k) for a in Z)%q==z%q
                            kept_joint+=1
                            binary_old=(g(X[0],k)+g(X[1],k))%q
                            binary_other=(g(X[2],k)+g(X[3],k))%q
                            b1=(g(Z[0],k)+g(Z[1],k))%q
                            b2=(g(Z[2],k)+g(Z[3],k))%q
                            assert (b1!=binary_old)==(b2!=binary_other)
                            if b1!=binary_old:
                                paired_exits+=1
                        checked+=1
    assert abs(sum_before-sum_after)<=2*deleted_mass+1e-7
    assert sum_ref>=sum_after/q-1e-7
    assert checked>100 and kept_joint>0 and paired_exits>0
    return checked,kept_joint,paired_exits,deleted_mass,len(words)


def finite_decoder():
    rng=Random(307)
    max_fibre=hits=source_count=0
    info=[]
    for q in [7,13,19,31]:
        for k in [0,-1,4]:
            fibres=defaultdict(list)
            for x,y in product(range(q),repeat=2):
                t=(g(x,k)+g(y,k))%q
                if t and (27*t*t+16*k**3)%q:
                    fibres[t].append((x,y))
            source=0
            for _ in range(800):
                X=tuple(rng.randrange(q) for _ in range(4))
                a,b,c,d=X
                t,u=(g(a,k)+g(b,k))%q,(g(c,k)+g(d,k))%q
                if not fibres[t] or not fibres[u]:
                    continue
                if not ((a**3+b**3)*(c**3+d**3)*(a*a-b*b)*(c*c-d*d)
                        *((a*d)**3-(b*c)**3)*((a*c)**3-(b*d)**3))%q:
                    continue
                source+=1
                boxes={ij:Counter() for ij in combinations(range(4),2)}
                for (x,y),(z,w) in product(fibres[t],fibres[u]):
                    Y=(x,y,z,w)
                    pars=[]
                    for ori in ORI:
                        R,S=coefs(X,Y,ori)
                        val=None
                        if R*S*(R-S)%q:
                            val=(R*pow((R-S)%q,-1,q))%q
                            assert val not in (0,1)
                        pars.append(val)
                    for i,j in boxes:
                        if pars[i] is not None and pars[j] is not None:
                            boxes[i,j][pars[i],pars[j]]+=1
                for v in boxes.values():
                    if v:
                        largest=max(v.values())
                        assert largest<=36
                        max_fibre=max(max_fibre,largest)
                        hits+=len(v)
            info.append((q,k,source))
            source_count+=source
    assert hits>100 and max_fibre>=1
    return source_count,hits,max_fibre,info


if __name__=="__main__":
    print("original physical secants & simultaneous real refinements:",true_words())
    print("admissible finite decoder fibres (not synthetic physical stock):",finite_decoder())
