#!/usr/bin/env python3
"""Physical and symbolic checks for the fixed lower-offset Kummer receiver."""
from fractions import Fraction as Fr
from math import isqrt
import sympy as sp

rows=(((141,134),(120,110)),((180,112),(182,117)),
      ((126,107),(135,119)),((183,163),(158,129)))
A={x for E in rows for pair in E for x in pair}
low=tuple(E[1] for E in rows)
P=lambda x:x**3
score=lambda e:P(e[0])-P(e[1])
gap=lambda e:e[0]-e[1]
Q=lambda x,y:x*x+x*y+y*y
def phi(e,b):
    x,y=e;u,v=b
    N=gap(e)*Q(u,v)-gap(b)*Q(x,y)
    D=(u-x)*Q(v,y)-(v-y)*Q(u,x)
    return Fr((P(u)-P(x))*N,D)
def ratio(r):
    a,b,c,d=r
    return phi(a,d)*phi(b,c)/(phi(d,c)*phi(a,b))
def square_rational(q):
    if q<0:return None
    k=isqrt(q.numerator); l=isqrt(q.denominator)
    return Fr(k,l) if k*k==q.numerator and l*l==q.denominator else None
assert len(A)==16 and min(A)>=100 and max(A)<=200
assert [score(e)-score(i) for e,i in rows]==[117]*4
a=low[0][0]
offsets=tuple(gap(x)-gap(low[0]) for x in low)
deltas=tuple(score(x)-score(low[0]) for x in low)
lam=tuple(Fr(4,3)*(d+P(a)-P(a+c)) for d,c in zip(deltas,offsets))
assert offsets==(0,55,6,19) and len(set(offsets))==4
assert lam[0]==0 and all(lam[1:])
R=ratio(low)
choices=[]
# The algebraic family, not a fourth-root point-count surrogate:
# read each true gap from the supplied offsets and its two midpoint candidates.
for z in range(1,101):
    E=[(a,a-z)]
    if not set(E[0]).issubset(A):
        continue
    for c,d,v in zip(offsets[1:],deltas[1:],lam[1:]):
        k=z+c
        if not k:
            break
        X=square_rational((2*a+c-z)**2+v/k)
        if X is None:
            break
        x,y=(X+k)/2,(X-k)/2
        if x not in A or y not in A:
            break
        E.append((int(x),int(y)))
        assert score(E[-1])-score(E[0])==d
    if len(E)==4 and len(set(sum(E,())))==8 and ratio(E)==R:
        choices.append((z,tuple(E)))
assert choices==[(10,low)],choices

a,c,d,z,L=sp.symbols("a c d z L")
F=(z+c)*(2*a+c-z)**2-(c-d)*(2*a+c+d)**2
B=sp.cancel(F/(z+d))
Br=B.subs({c:d,d:c},simultaneous=True)
assert sp.expand(B-Br+2*(c-d)*(2*a+c+d))==0
assert sp.expand(sp.discriminant(B,z)-(c-d)*(8*a+5*c+3*d))==0
assert sp.expand(B.subs(z,2*a+d)+(c-d)*(2*a+c+d))==0

# At the private pole of one raw chord r=epsilon**2, with sum 1/epsilon.
# Other chord remains bounded; this checks the actual B09 first Laurent jet.
eps,j,S,k=sp.symbols("eps j S k", nonzero=True)
r=eps**2
x,y=(S+j)/2,(S-j)/2
u,v=(1/eps+r)/2,(1/eps-r)/2
f=lambda x:x**3+k*x
Q=lambda x,y:x*x+x*y+y*y+k
N=j*Q(u,v)-r*Q(x,y)
D=(u-x)*Q(v,y)-(v-y)*Q(u,x)
P=sp.cancel((f(u)-f(x))*N/D)
assert sp.simplify(sp.limit(eps**3*P,eps,0)+sp.Rational(3,16))==0
assert sp.simplify(sp.limit((eps**3*P+sp.Rational(3,16))/eps,eps,0)-3*S/16)==0
print("true t=117; lower-offset chart", offsets, "unique physical point", choices[0])
print("exact lower ratio",R)
print("verified actual phi Laurent jet and cycle quadratics")
