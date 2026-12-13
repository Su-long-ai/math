"""Exact cross-bank factorization and numerical signed quadratic-grid checks."""
from cmath import exp
from collections import Counter
from itertools import product
from math import pi

def phase(t):
    return exp(2j*pi*t)

def calc(x,y,h,f,g):
    a,b,c,d=f
    A,B,C=g
    u=x-y
    v=x+y
    t=A*v+B
    hz=lambda z:a*z**3+b*z**2+c*z+d+h*(A*z*z+B*z+C)
    dstar=hz(x)-hz(y)
    R=None
    if u:
        assert dstar%u==0
        R=4*A*A*(dstar//u)-A*A*a*u*u-3*a*B*B+4*b*A*B-4*c*A*A
        assert R==t*(3*a*t-6*a*B+4*b*A+4*A*A*h)
    return dstar,u,t,R

def inventory():
    roots=list(range(-17,18,2))+[16,46,53,124]
    hs=[h for h in range(-40,50) if h%7 != 2]+[10**4,10**4+1,10**5]
    cnt=Counter()
    for f,g in [((1,0,0,0),(1,0,0)),((2,-7,4,13),(-2,3,-8)),
                ((1,3,-5,7),(1,-2,2)),((-8,1,21,2),(3,0,1))]:
        obs=set()
        xexc=Counter()
        hexc=Counter()
        for x,y,h in product(roots,roots,hs):
            d,u,t,R=calc(x,y,h,f,g)
            cnt["all"]+=1
            if not d or not t:
                cnt["zero/reflection"]+=1
            elif not R:
                xexc[x,y]+=1
                hexc[h]+=1
                assert 4*g[0]**2*h==-3*f[0]*t+6*f[0]*g[1]-4*f[1]*g[0]
                cnt["exception"]+=1
            else:
                key=(d,u,t)
                assert key not in obs
                obs.add(key)
                assert d%u==0 and R%t==0
                assert (t-g[1])%g[0]==0
                v=(t-g[1])//g[0]
                assert v+u==2*x and v-u==2*y
                cnt["divisor"]+=1
        assert max(xexc.values(),default=0)<=1
        assert max(hexc.values(),default=0)<=len(roots)
    assert cnt["exception"] and cnt["divisor"]
    print("original integer triples, disjoint cases:",dict(cnt))

def aperture():
    caps=0
    for p,M,gA,gB,k,num in product([5,7,11], [37,61], [1,2], [-2,3], range(3),[1,2,3]):
        D=p*(p*p+2)
        assert num%p and gA%p
        theta0=1/97
        for stretch in [0,0.05,0.13]:
            xi=stretch/(M*M*D*3)
            theta=theta0+num/D+xi
            raw=list(range(-M,M+1,3))
            scores=[x*x*x-2*x for x in raw]
            Q=[gA*x*x+gB*x-2 for x in raw]
            assert len({(gA*x*x+gB*x-2)%p for x in range(p)})==(p+1)//2
            w=[phase(theta*f) for f in scores]
            cell=Counter(u%p for u in Q)
            vv=[sum(z for z,u in zip(w,Q) if u%p==r) for r in range(p)]
            ZZ=[]; WW=[]
            for j in range(p):
                h=(k*p+j)*D//p
                assert (k*p+j)*D%p==0
                z=sum(zz*phase(num*j*r/p) for r,zz in enumerate(vv))
                direct=sum(zz*phase(num*j*(u%p)/p) for zz,u in zip(w,Q))
                assert abs(z-direct)<1.e-9
                ZZ.append(z)
                WW.append(sum(zz*phase(num*j*(u%p)/p+xi*h*u) for zz,u in zip(w,Q)))
            fourier=sum(abs(z)**2 for z in ZZ[1:])/p
            assert abs(fourier-(sum(abs(z)**2 for z in vv)-abs(sum(w))**2/p))<1.e-8
            assert fourier+1.e-9>=(p-1)/(p+1)*abs(sum(w))**2/p
            err=(sum(abs(z-w)**2 for z,w in zip(ZZ,WW))/p)**0.5
            B0=max(abs(u) for u in Q)
            major=(exp(2*pi*abs(xi)*D*3*B0).real-1)*sum(v*v for v in cell.values())**0.5
            assert err<=major+1.e-8
            caps+=1
    print("finite signed derivative-comb and true aperture tests:",caps)

if __name__=="__main__":
    inventory()
    aperture()
