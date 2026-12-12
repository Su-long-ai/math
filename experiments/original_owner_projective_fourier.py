"""Literal fifth-scale and nonpure tests; not an asymptotic argument."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd, sqrt, tau
from cmath import exp


def norm(x):
    return abs(x)**2


def check(A,a,b,c,p,q):
    def f(x):
        return a*x**3+b*x**2+c*x
    def t(P):
        return f(P[0])+f(P[1])
    def trans(x):
        return 3*a*x+b
    def e(x):
        return exp(1j*tau*x)
    def prefix(P):
        return P[0]+P[1], P[0]-P[1]
    def ration(P):
        x,y=map(trans,P[:2])
        return x//gcd(x,y),y//gcd(x,y)
    def vec(P,k):
        x,y=map(trans,P[:2])
        return (sum(P[:2]),1) if k==0 else (x**k,y**k)
    def dv(P,Q):
        return t(P)-t(Q)
    def energy(V):
        return sum(i*i for i in Counter(V).values())
    def l2(d):
        return sum(norm(i) for i in d.values())

    n=len(A)
    assert all(trans(x)>0 for x in A)
    prefix_energy=energy(t(R) for R in product(A,repeat=2))
    nr=energy(x%p for x in A)
    ns=energy(f(x)%p for x in A)
    D=7/113
    ep=[e(k/p) for k in range(p)]
    eq=[e(k/q) for k in range(q)]
    Z=defaultdict(list)
    ZT=defaultdict(list)
    for P in product(A,repeat=4):
        z=sum(map(f,P))
        Z[z].append(P)
        ZT[z,t(P)%p].append(P)
    T=sum(len(A0)**2 for A0 in Z.values())
    W=sum(len(A0)**2 for A0 in ZT.values())
    if n==14:
        assert T==1000514
    H=lambda d:sum(norm(sum(e(d*t(P)) for P in A0)) for A0 in Z.values())
    hp=sum(norm(sum(e(D*t(P)) for P in A0)) for A0 in ZT.values())
    assert abs(hp-sum(H(D+j/p) for j in range(p))/p)<1e-4
    assert hp+1e-6>=H(D)/p
    true_sum=0; true_ratio=0
    for A0 in Z.values():
        for P,Q in product(A0,repeat=2):
            s,l=prefix(P); u,m=prefix(Q)
            if s==u:
                true_sum+=1
                assert dv(P,Q)==(3*a*s+2*b)*(P[0]-Q[0])*(P[0]+Q[0]-s)
            if ration(P)==ration(Q):
                true_ratio+=1
                h,k=ration(P)
                i,j=trans(P[0])//h,trans(Q[0])//h
                assert 27*a*a*dv(P,Q)==(i-j)*(h+k)*(
                    (i*i+i*j+j*j)*(h*h-h*k+k*k)+3*(3*a*c-b*b))
    assert sum(energy(P[0] for P in A0) for A0 in ZT.values())<=n*ns*prefix_energy
    print("true",n,(a,b,c),p,q,"T8",T,"W",W,"H/p",round(H(D)/p,2),
          "Hp",round(hp,2),"literal S and ratio",true_sum,true_ratio)
    for k in range(3):
        RS=RC=total=project=ordered=0
        shifts=set()
        for A0 in Z.values():
            col=defaultdict(complex)
            target={}
            for Q in A0:
                s,l=prefix(Q)
                if k==0 and not l%p:
                    continue
                v=(l%p,(-s*l)%p) if k==0 else tuple(i%p for i in vec(Q,3-k))
                col[v]+=e(-D*t(Q))
                target[Q]=v
            RC+=l2(col)
            ordered+=energy((Q[0]%p,Q[1]%p) for Q in target)
            row=defaultdict(complex)
            optimal=0
            rays=[]
            for P in A0:
                s,l=prefix(P)
                r1,r2=vec(P,k)
                if (not k and not l%p) or not (r1%p or r2%p):
                    continue
                rays.append((r1*pow(r2,-1,p))%p if r2%p else p)
                scale=3*l if not k else 1
                seen=[0j]*p
                for Q,(u,v) in target.items():
                    j=(scale*(r1*u+r2*v))%p
                    if not k:
                        u0,m=prefix(Q)
                        assert j==(3*l*m*(s-u0))%p
                    seen[j]+=e(-D*t(Q))
                vals=[sum(t0*ep[(j*h)%p] for h,t0 in enumerate(seen)) for j in range(1,p)]
                j=1+max(range(p-1),key=lambda i: abs(vals[i]))
                best=vals[j-1]
                shifts.add(j)
                optimal+=abs(best)
                row[(j*scale*r1)%p,(j*scale*r2)%p]+=best.conjugate()/abs(best) if best else 1.
            RS+=l2(row)
            project+=energy(rays)
            actual=sum(v*w*ep[(r1*u+r2*y)%p] for (r1,r2),v in row.items()
                       for (u,y),w in col.items())
            assert abs(actual-optimal)<1e-5
            total+=optimal
        assert RC<=ordered*(1 if k!=1 else 4)+1e-5
        assert ordered<=nr*nr*prefix_energy
        assert RS<=project+1e-5
        assert total<=p*sqrt(RS*RC)+1e-6
        assert len(shifts)>1
        print("optimized",k,len(shifts),"modes",round(total,2),"<=",round(p*sqrt(RS*RC),2))
    for case in range(2):
        actual=0j; row_energy=col_energy=0
        for (z,t0),A0 in ZT.items():
            j=1+(z+t0)%(q-1)
            pre=lambda P: (P[0] if not case else sum(P[:2]))%q
            aft=lambda P: (t(P) if not case else (f(P[0])-f(P[1])))%q
            alpha=defaultdict(complex)
            beta=defaultdict(complex)
            for P in A0:
                alpha[pre(P)]+=e(D*t(P))
                beta[aft(P)]+=e(-D*t(P))
            row_energy+=energy(pre(P) for P in A0)
            col_energy+=energy(aft(P) for P in A0)
            det=sum(v*w*eq[j*x*y%q] for x,v in alpha.items() for y,w in beta.items())
            direct=sum(e(D*dv(P,Q))*eq[j*pre(P)*aft(Q)%q] for P,Q in product(A0,repeat=2))
            assert abs(direct-det)<1e-5
            actual+=det
        assert abs(actual)<=sqrt(q*row_energy*col_energy)+1e-5
        print("old-p test",case,round(abs(actual),2),"<=",round(sqrt(q*row_energy*col_energy),2))


check((1,2,4,5,8,9,11,12,16),2,-4,3,5,3)
check(tuple(range(1,15)),1,0,0,11,5)
