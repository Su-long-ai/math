"""A literal Galois-paired conjugate-line secant, with actual integer endpoints."""
from fractions import Fraction as Q
from itertools import product
from math import gcd, isqrt, lcm, sqrt

def cf(v):
    return sum(a**3 for a in v)

def move(x, match, t):
    i,j,k,l=match
    r,s,u,v=x[i]+x[j],x[k]+x[l],x[i]-x[j],x[k]-x[l]
    N=r*u*u+s*v*v
    D=1-2*r*u*t+r*N*t*t
    if not D:
        return None
    U=-s*v*v*t/D
    V=v*(r*u*t-r*N*t*t)/D
    z=list(x)
    z[i]+=U
    z[j]-=U
    z[k]+=V
    z[l]-=V
    assert cf(z)==cf(x)
    return tuple(z)

def roots(x):
    return x[0],x[1],-x[2],-x[3]

def seek():
    grid=sorted({Q(i,j) for j in range(1,15) for i in range(-10,11) if i}, key=lambda x:(abs(x),x))
    for a,b in [(1,2),(1,3),(2,3),(2,5),(3,5),(3,7),(4,7),(5,7)]:
        bda=Q(b,a)
        assert isqrt(bda.numerator)**2!=bda.numerator or isqrt(bda.denominator)**2!=bda.denominator
        p=tuple(map(Q,(a,a,-b,-b)))
        for s in grid:
            z=move(p,(0,2,1,3),s)
            if z is None: continue
            for t in grid:
                x=move(z,(0,3,1,2),t)
                if x is None or not all(roots(x)): continue
                v=tuple(q-r for q,r in zip(x,p))
                C=cf(v)
                A=3*sum(r*r*q for r,q in zip(p,v))
                if C==0 or A in (0,C): continue
                y=tuple(r+A*q/C for r,q in zip(p,v))
                if not all(roots(y)) or len(set(map(abs,roots(x)+roots(y))))!=8: continue
                return a,b,p,x,y,s,t,A/C
    raise RuntimeError("No genuine proper signed secant in fixed search")

a,b,p,x,y,s,t,w=seek()
D=lcm(*(r.denominator for r in x+y))
assert all(r.denominator==1 for r in [D*v for v in x+y])
xi,yi=tuple(int(D*v) for v in x),tuple(int(D*v) for v in y)
assert cf(xi)==cf(yi)==D**3*cf(p)
# Homogeneous plane through the infinity Eckardt point and third secant point:
# (x1,x2,x3,x4,T)=(Da*T+alpha/2,Da*T-alpha/2,-Db*T+k,-Db*T-k,T).
# Its cubic restriction is T*(3/2*Da*alpha^2-6*Db*k^2).
for alpha,k,T in product(range(-2,3), repeat=3):
    X=(D*a*T+Q(alpha,2),D*a*T-Q(alpha,2),-D*b*T+k,-D*b*T-k)
    assert cf(X)-cf(xi)*T**3 == T*(Q(3*D*a,2)*alpha*alpha-6*D*b*k*k)
# Residual T=0 line goes through e=[1:-1:0:0:0] and r=[0:0:1:-1:0].
# The other two lines have alpha/k=±2 sqrt(b/a), genuinely conjugate.
print(dict(original_plus_minus=[roots(xi),roots(yi)], exactC=cf(xi), thirdPoint=tuple(int(D*v) for v in p),
           all_positive_raw=min(roots(xi)+roots(yi))>0, scales=(D,str(s),str(t),str(w)), nonrationalPairRatioSquared=str(Q(4*b,a)),
           residualLine="T=0 in this plane", e=[1,-1,0,0,0], r=[0,0,1,-1,0]))


def prime_list(N):
    return [q for q in range(5, N+1) if all(q%d for d in range(2,isqrt(q)+1))]

def certify_imprimitive(a,b,d,avoid):
    c=2*a**3+b**3+d**3
    coeff=[c*c-d**6,-3*b*b*d**4,-3*b**4*d*d,c*c-b**6]
    for q in prime_list(500):
        if not (a*b*d*c*coeff[-1]*avoid)%q: continue
        if any(sum(v*t**i for i,v in enumerate(coeff))%q==0 for t in range(q)): continue
        modpoly=[v*pow(coeff[-1],-1,q)%q for v in coeff[:3]]
        def plus(x,y): return tuple((a+b)%q for a,b in zip(x,y))
        def times(x,y):
            s=[0]*5
            for i,v in enumerate(x):
                for j,w in enumerate(y): s[i+j]+=v*w
            for i in range(4,2,-1):
                for j,v in enumerate(modpoly): s[i-3+j]-=s[i]*v
            return tuple(r%q for r in s[:3])
        def scalar(a): return (a%q,0,0)
        def power(x,n):
            z=scalar(1)
            while n:
                if n%2: z=times(z,x)
                n//=2
                x=times(x,x)
            return z
        zz=(0,1,0)
        T=times(plus(times(scalar(b*b),zz),scalar(d*d)),scalar(pow(c,-1,q)))
        inside=plus(plus(times(scalar(b),times(zz,zz)),scalar(d)),times(scalar(-c),times(T,T)))
        DQ=times(scalar(-2*pow(a,-1,q)),inside)
        if power(DQ,(q**3-1)//2)==scalar(-1):
            return q,coeff,DQ
    return None

def null_samples(p):
    def velocity(ids):
        i,j,k,l=ids
        r,s,X,Y=p[i]+p[j],p[k]+p[l],p[i]-p[j],p[k]-p[l]
        H=[Q(0)]*4
        H[i]=-s*Y**2;H[j]=-H[i];H[k]=r*X*Y;H[l]=-H[k]
        return H
    v,w=velocity((0,2,1,3)),velocity((0,3,1,2))
    q0=sum(x*y*y for x,y in zip(p,v))
    q1=2*sum(x*y*z for x,y,z in zip(p,v,w))
    q2=sum(x*y*y for x,y in zip(p,w))
    E=q1*q1-4*q0*q2
    if E<=0 or not q2:
        return []
    ks=[(-float(q1)+k*sqrt(float(E)))/(2*float(q2)) for k in (-1,1)]
    return [(Q(1,H),Q(round(z*H*H),H**3)) for H in (20,40,80,120,200,400) for z in ks]
psearch=[]
for a,b,d in [(1,-2,-3),(1,-2,-4),(2,-3,-4),(2,-3,-5),(3,-5,-8),(1,3,4),(2,3,-5),(2,-3,6)]:
    p=tuple(map(Q,(a,a,b,d)))
    base_cert=certify_imprimitive(a,b,d,1)
    if base_cert is None: continue
    grid=[Q(j,k) for j in (-3,-2,-1,1,2,3) for k in (7,11,13,17,19)]
    samples=[(s,t,True) for s,t in null_samples(p)]+[(s,t,False) for s,t in product(grid,repeat=2)]
    for s,t,require_positive in samples:
        z=move(p,(0,2,1,3),s)
        if z is None: continue
        x=move(z,(0,3,1,2),t)
        if x is None: continue
        v=tuple(q-r for q,r in zip(x,p)); C=cf(v); A=3*sum(r*r*q for r,q in zip(p,v))
        if C==0 or A in (0,C): continue
        y=tuple(r+A*q/C for r,q in zip(p,v))
        rr=roots(x)+roots(y)
        if not all(rr) or len(set(map(abs,rr)))!=8 or (require_positive and min(rr)<=0): continue
        D=lcm(*(r.denominator for r in rr))
        cert=certify_imprimitive(a,b,d,D)
        if cert is None: continue
        q,block,DQ=cert
        truex=tuple(int(D*v) for v in x)
        truey=tuple(int(D*v) for v in y)
        assert cf(truex)==cf(truey)==D**3*cf(p)
        psearch.append(dict(rationalThird=(a,a,b,d), c=cf(truex), physical=[roots(truex),roots(truey)],
                            positive=all(v>0 for v in rr), block_polynomial=block,
                            witnessPrime=q, quadraticClassInThreefoldResidue=DQ,
                            scale=D, t=(str(s),str(t))))
        break
    if len(psearch)>=2: break
assert psearch
print(dict(transitive_imprimitive_size_two_fixtures=psearch))
