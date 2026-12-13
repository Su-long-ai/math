"""Exact-stock finite checks for two-tooth smooth native sidebands."""
from collections import Counter
from cmath import exp
from fractions import Fraction
from itertools import product
from math import tau

def e(a):
    return exp(1j*tau*float(a))

def equal(a,b):
    assert abs(a-b) <= 2e-7*max(1,abs(a),abs(b)), (a,b)

A=(1,2,3,4,5,6,7,8,9)
scores=tuple(x**3-2*x for x in A)
r=Counter(a+b for a,b in product(scores,repeat=2))
g=Counter()
for x,nx in r.items():
    for y,ny in r.items():
        g[x-y]+=nx*ny
nu=Counter({h:v*v for h,v in g.items()})
m=g[0]
U=sum(nu.values())
R=max(nu)
C=max(1,U//(4*m*m))
assert C < Fraction(U,m*m)
q=5
P=q*(4*R//(q*C)+3)
D=P*C
assert D>4*R
theta=Fraction(7,97)
grid=[sum(c*e(h*(theta+Fraction(a,D))) for h,c in g.items()).real
      for a in range(D)]
assert min(grid)>-1e-6
checks=0
for H in (0,1,5,17,127,-201):
    xs=[sum(grid[a]*e(Fraction(H*a,D)) for a in range(b,D,P))/C
        for b in range(P)]
    for k in (-R//C, -23, -5,-1,0,1,3,7,27,R//C):
        v=sum(x*e(Fraction(-k*b,P)) for b,x in enumerate(xs))/P
        equal(abs(v)**2,nu[H-k*C])
        checks+=1
    for shift in (0,1,q,P-2):
        v=sum(xs[(b+shift)%P]*xs[b].conjugate() for b in range(P))/P
        w=sum(nu[H-k*C]*e(Fraction(k*shift,P))
              for k in range(-P//2,(P+1)//2))
        equal(v,w)
        checks+=1

bins=Counter()
for H,v in nu.items():
    bins[H%C]+=v
mass=sum(v*v for v in bins.values())-sum(v*v for v in nu.values())
assert mass==sum(nu[H]*nu[Hp] for H in nu for Hp in nu
                 if H!=Hp and (H-Hp)%C==0)
assert Fraction(mass) >= Fraction(U*U,C)-m*m*U > 0

for j in range(q):
    s={h:((3*h+7*j)%17)-8 for h in nu if (h-j)%3 == 0}
    lhs=sum(v*nu[Hp] for h,v in s.items() for Hp in nu
            if (h-Hp-j*C)%(C*q)==0)
    rhs=0
    for a in range(C*q):
        eta=Fraction(a,C*q)
        IG=sum(v*e(eta*h) for h,v in nu.items())
        Sj=sum(v*e(-eta*h) for h,v in s.items())
        rhs+=IG*Sj*e(Fraction(j*a,q))
    equal(lhs,rhs/(C*q))
    checks+=1

# All eight selector branches in a 3-bin actual modular graph. Exact
# within-orbit averaging has no variance correction; random single teeth do.
p0,c0,h0=3,2,1
means=[sum(e(Fraction(h0*(b+p0*u),p0*c0)) for u in range(c0))/c0
       for b in range(p0)]
for k in range(p0):
    det=abs(sum(v*e(Fraction(-k*b,p0)) for b,v in enumerate(means))/p0)**2
    random=0
    for digits in product(range(c0),repeat=p0):
        ys=[e(Fraction(h0*(b+p0*u),p0*c0)) for b,u in enumerate(digits)]
        random+=abs(sum(v*e(Fraction(-k*b,p0)) for b,v in enumerate(ys))/p0)**2
    random/=c0**p0
    floor=sum(1-abs(v)**2 for v in means)/p0**2
    assert floor>0
    equal(random,det+floor)

print("PASS: literal cubic smooth sideband and signed comb",checks,m,U,C,mass)
