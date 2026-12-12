"""Literal translations, original marked rows and physical factor tests only."""
from collections import Counter, defaultdict
from itertools import product
from cmath import exp
from math import pi, sin


def phase(x):
    return exp(2j*pi*x)


def dirichlet(alpha,j):
    return sum(phase(alpha*k) for k in range(j))


def majorant(j,alpha):
    m=0
    r=1
    while r<=j:
        m+=abs(dirichlet(alpha,r))**2/r
        r*=2
    return 12*m


def kernel():
    n=0
    for j in [1,2,3,4,8,9,17,32,53]:
        for i in range(251):
            x=i/251
            assert min(j,1/min(x,1-x) if x else j)<=majorant(j,x)+1e-8
            for h in (0,3,9):
                # Exact difference identity before discarding the linear coefficient.
                rho=h/37
                z=sum(phase(x*k*k+rho*k) for k in range(1,j+1))
                w=j+2*sum((phase(x*t*t+rho*t)*sum(phase(2*x*t*k)
                          for k in range(1,j+1-t))).real for t in range(1,j))
                assert abs(abs(z)**2-w)<1e-7
                assert w<=j+2*sum(majorant(j,2*t*x) for t in range(1,j))+1e-6
                n+=1
    print("Fejer/Weyl controls:",n)


def run(roots,f,p,a,b):
    n=len(roots)
    B=sum(q*q for q in Counter(x%p for x in roots).values())
    R=Counter(f(x)+f(y) for x in roots for y in roots)
    t4=sum(q*q for q in R.values())
    rows=defaultdict(list)
    for x in product(roots,repeat=4):
        rows[sum(map(f,x)),(f(x[0])+f(x[1]))%p].append(x)
    W=sum(len(v)**2 for v in rows.values())
    signed=0
    supports=0
    for slots in (1,2):
        def X(q):
            return sum(q[:slots])

        def Z(q,h):
            return sum(f(x+h) for x in q[:slots])

        hist=Counter()
        for row in rows.values():
            for q,r in product(row,repeat=2):
                hist[(X(q)-X(r))%p]+=1
        assert sum(hist.values())==W
        assert max(hist.values())==hist[0]<=3*B**2*t4
        for h0,D in [(1,p),(-3,1)]:
            j=4
            v=1/(p**3)
            # True quadratic coefficient, including an arbitrary shifted origin.
            Y={q:[Z(q,h0+D*k) for k in range(j+1)]
                for row in rows.values() for q in row}
            rhs=0
            lhs=[0.0]*j
            for row in rows.values():
                for q,r in product(row,repeat=2):
                    dx=X(q)-X(r)
                    z=[u-w for u,w in zip(Y[q],Y[r])]
                    assert all(z[i+2]-2*z[i+1]+z[i]==6*a*D*D*dx for i in range(j-1))
                    rhs+=abs(sum(phase(v*z[k]) for k in range(1,j+1)))/j/W
                for u in row:
                    ws=[(q,phase(((u[1]*q[3]+u[3]*q[2])%19)/19)) for q in row]
                    for k in range(1,j+1):
                        lhs[k-1]+=abs(sum(w*phase(v*(Y[u][k]-Y[q][k]))
                                           for q,w in ws))/W
            assert sum(y*y for y in lhs)/j<=rhs+1e-6
            signed+=1

        if slots==1:
            # Old 2+1 support: genuine score pairs and translated third root.
            rr=Counter(s+f(x) for s in R for x in roots)
            zset={s-t for s in rr for t in rr}
            for h in (-3,1,2,p):
                H=Counter()
                for x,y in product(roots,repeat=2):
                    g=f(x+h)-f(x)-f(y+h)+f(y)
                    assert g==h*(x-y)*(3*a*(x+y+h)+2*b)
                    if g in zset:
                        H[g]+=1
                assert H[0]<=2*n
                rs=Counter()
                for z in R:
                    for x in roots:
                        rs[z+f(x+h)]+=R[z]
                mixed=sum(m*m for m in rs.values())
                assert mixed<=sum(H.values())*t4
                assert n**6<=len(rs)*mixed
                supports+=1
    print("physical rows:",dict(n=n,p=p,octets=W,T4=t4,signed=signed,supports=supports))


if __name__=="__main__":
    kernel()
    run((-4,-3,-2,2,3,5),lambda x:x**3-2*x,5,1,0)
    run((-4,-2,-1,1,3,4),lambda x:2*x**3+x*x+x,7,2,1)
    run((65,53,3,10,64,54,2,17),lambda x:x**3,11,1,0)
