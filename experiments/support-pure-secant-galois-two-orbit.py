"""A literal Galois-paired conjugate-line secant, with actual integer endpoints."""
from fractions import Fraction as Q
from itertools import product
from math import gcd, isqrt, lcm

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
