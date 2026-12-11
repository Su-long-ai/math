"""Exact finite Frobenius certificate for a primitive six-orbit at a true original secant."""
from itertools import combinations
from math import gcd, isqrt

def ps(a,b,p):
    c=[((a[i]if i<len(a)else 0)-(b[i]if i<len(b)else 0))%p for i in range(max(len(a),len(b)))]
    while c and c[-1]==0:c.pop()
    return c

def pm(a,b,p):
    if not a or not b:return []
    z=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):z[i+j]=(z[i+j]+x*y)%p
    while z and z[-1]==0:z.pop()
    return z

def sc(n,a,p):
    return [(n*v)%p for v in a] if n%p else []

def add(a,b,p):
    return ps(a,sc(-1,b,p),p)

def rem(a,b,p):
    a=a[:]
    if not b: raise RuntimeError('zero divisor')
    inv=pow(b[-1],-1,p)
    while len(a)>=len(b):
        m=a[-1]*inv%p;k=len(a)-len(b)
        for j,z in enumerate(b):a[k+j]=(a[k+j]-m*z)%p
        while a and a[-1]==0:a.pop()
    return a

def gcdp(a,b,p):
    while b:a,b=b,rem(a,b,p)
    return a

def powp(a,n,F,p):
    d=[1]
    while n:
        if n&1:d=rem(pm(d,a,p),F,p)
        a=rem(pm(a,a,p),F,p)
        n//=2
    return d

def qparam(P,c,p):
    # Normalize finite p and use tangent quotient with w_5=0 and w_4 eliminated.
    if any(v%p==0 for v in P) or c%p==0:return None
    x=[v*pow(P[-1],-1,p)%p for v in P[:4]]
    w=[-v*v*pow(x[3]*x[3],-1,p)%p for v in x[:3]]
    def lift(z):
        return [*z,sum(a*b for a,b in zip(w,z))%p]
    def qf(z):
        return sum(a*b*b for a,b in zip(x,lift(z)))%p
    def bf(a,b):
        return sum(z*u*v for z,u,v in zip(x,lift(a),lift(b)))%p
    pts=[(1,i,j)for i in range(p)for j in range(p)]+[(0,1,i)for i in range(p)]+[(0,0,1)]
    v=next(t for t in pts if qf(t)==0)
    i=next(i for i in range(3) if v[i])
    e,f=[[int(j==k)for j in range(3)]for k in range(3) if k!=i]
    QW=[qf(e),2*bf(e,f)%p,qf(f)]
    BW=[2*bf(v,e)%p,2*bf(v,f)%p]
    params=[ps(sc(v[j],QW,p),pm(BW,[e[j],f[j]],p),p)for j in range(3)]
    vx=lift(v)
    last=[]
    for j in range(3):last=add(last,sc(w[j],params[j],p),p)
    X=params+[last]
    F=[]
    for a in X:F=add(F,pm(pm(a,a,p),a,p),p)
    if not F:return None
    d=len(F)-1
    if d<5:return None # multiple root at infinity
    D=[i*F[i]%p for i in range(1,len(F))]
    while D and D[-1]==0:D.pop()
    if len(gcdp(F,D,p))!=1:return None
    r=[0,1]; dims=[]
    for i in range(3):
        r=powp(r,p,F,p)
        dims.append(len(gcdp(F,ps(r,[0,1],p),p))-1)
    if d==6 and dims==[0,0,0]:return F,'6'
    if (d==6 and dims==[1,1,1]) or (d==5 and dims==[0,0,0]):return F,'5+1'
    if (d==6 and dims in ([1,3,4],[4,6,4])) or (d==5 and dims in ([0,2,3],[3,5,3])):return F,'transposition-power'
    if d==6 and dims==[0,6,0]:return F,'2+2+2'
    if d==6 and dims==[0,0,6]:return F,'3+3'
    return F,'other'

def seek():
    primes=[p for p in range(7,151)if all(p%q for q in range(2,isqrt(p)+1))]
    N=18; pairs=list(combinations(range(1,N+1),2))
    seen={}; check=0
    for (a,b) in pairs:
        for (d,e) in pairs:
            if len({a,b,d,e})<4:continue
            x=(a,b,-d,-e); c=sum(z**3 for z in x)
            if not c:continue
            for y in seen.get(c,[])[:12]:
                if len(set(map(abs,x+y)))<8:continue
                v=[b-a for a,b in zip(x,y)]
                C=sum(z**3 for z in v); A=3*sum(a*a*z for a,z in zip(x,v))
                if not C or A in (0,C):continue
                P=[C*a+A*z for a,z in zip(x,v)]+[C]
                h=gcd(*P); P=[v//h for v in P]
                if not all(P) or len(set(map(abs,P[:4])))<4:continue
                assert sum(v**3 for v in P[:4])==c*P[-1]**3
                check+=1; cert={}
                for p in primes:
                    q=qparam(P,c,p)
                    if q is not None and q[1] in ('6','5+1','transposition-power'):cert[q[1]]=(p,q[0])
                    if len(cert)==3:
                        return dict(x=x,y=y,c=c,third=P,cert=cert,tried_actual_secants=check)
            seen.setdefault(c,[]).append(x)
    raise RuntimeError('no primitive witness in fixed true grid')

print(seek())


# An actual transitive proper S3 instance: the rational S3 permuting
# the first three equal coordinates acts regularly on the 6 geometric lines.
# Certify both a 2 and a 3 in its centralizer by distinct ordinary Frobenius.
from fractions import Fraction as Q
from itertools import product
from math import lcm

def cf(v):
    return sum(a**3 for a in v)

def move(x, match, t):
    i,j,k,l=match
    r,s,u,v=x[i]+x[j],x[k]+x[l],x[i]-x[j],x[k]-x[l]
    K=r*u*u+s*v*v
    D=1-2*r*u*t+r*K*t*t
    if not D:return None
    U=-s*v*v*t/D
    V=v*(r*u*t-r*K*t*t)/D
    z=list(x)
    z[i]+=U;z[j]-=U;z[k]+=V;z[l]-=V
    assert cf(z)==cf(x)
    return tuple(z)

def transitive_s3():
    primes=[p for p in range(7,151)if all(p%q for q in range(2,isqrt(p)+1))]
    asks=[Q(i,j)for i in (-3,-2,-1,1,2,3)for j in (7,11,13,17,19)]
    for a,b in [(1,-2),(1,-3),(2,-3),(2,-5)]:
        third=(a,a,a,b); v=tuple(map(Q,third)); d0=cf(v)
        # The transposition-fixed smooth cubic surface has no line
        # through this point: none of its four corner terms cancel pairwise.
        assert all(x+y for x,y in combinations([2*a**3,a**3,b**3,-d0],2))
        c0={};pp=[*third,1]
        for q in primes:
            r=qparam(pp,d0,q)
            if r is not None and r[1] in ('2+2+2','3+3'):c0[r[1]]=(q,r[0])
        if len(c0)<2:continue
        for s,t in product(asks,repeat=2):
            z=move(v,(0,1,2,3),s)
            if z is None: continue
            x=move(z,(0,2,1,3),t)
            if x is None: continue
            z=[q-r for q,r in zip(x,v)]; C=cf(z)
            A=3*sum(r*r*q for r,q in zip(v,z))
            if not C or A in (0,C):continue
            y=tuple(r+A*q/C for r,q in zip(v,z))
            if not all(x+y) or len(set(map(abs,x+y)))!=8:continue
            h=lcm(*(q.denominator for q in x+y)); opt={}
            for q in primes:
                if h%q==0:continue
                cert=qparam(pp,d0,q)
                if cert is not None and cert[1] in ('2+2+2','3+3'):opt[cert[1]]=(q,cert[0])
            if len(opt)<2:continue
            xx=tuple(int(h*q) for q in x); yy=tuple(int(h*q) for q in y)
            assert cf(xx)==cf(yy)==h**3*d0
            return dict(originalSignedX=xx,originalSignedY=yy,trueC=cf(xx),
                        actualThirdUpToScaling=third,basepointScale=h,cert=opt)
    raise RuntimeError('no actual S3 witness')
print(dict(transitive_regular_S3=transitive_s3()))
