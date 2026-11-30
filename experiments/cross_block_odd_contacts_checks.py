"""Real shared-level 8-root certificate, support masks and no-triple algebra."""
from fractions import Fraction as F
from itertools import product
from math import gcd
from sympy import factorint, isprime

inner = (9,402,-317,-249)
outer = (13,261,-46,-23)
d = sum(x**3 for x in inner)
h = sum(inner)
assert (h,d)==(-155,17672275) and sum(x**3 for x in outer)==d
w = F(h**3-d,3*h)
j=w**3
def ab(x):
    a=3*h*x*x-3*h*h*x+h**3-d
    b=d*d+h*(h*(h*h+3*x*x)*(h*h+3*h*x+3*x*x)
             -d*(2*h*h+3*h*x-3*x*x))
    return a,b
tags = { (x,role):v for x in outer for role,v in zip('AB',ab(x)) }
chosen = {(x,role):max(p for p,e in factorint(abs(v)).items() if e%2)
          for (x,role),v in tags.items()}
assert len(set(chosen.values()))==8
for (x,role),p in chosen.items():
    assert isprime(p) and gcd(3*h*d,p)==1
    assert [r for r in tags if tags[r]%p==0]==[(x,role)]
    psi = w.numerator*pow(w.denominator,-1,p)%p
    if role=='A':
        assert (x**3-(x-h)**3-d)%p==0
    else:
        assert (p-1)%3==0 and (x**3-(x-h)**3-d)%p!=0
        root=(2*h**3+3*h*h*x-3*h*x*x-2*d)*pow(3*h*(h+x),-1,p)%p
        assert (root*root+3*x*x)%p==0
        # A scored inverse different from x, recovered without looping up to p.
        xs=[(-x+r)*pow(2,-1,p)%p for r in (root,-root)]
        assert len({x%p,*xs})==3
        assert all((y**3-x**3)%p==0 for y in xs)
        assert sum((y*y-h*y+psi)%p==0 for y in xs)==1
# True four-score implication over whole small residue fields, not a density claim.
tests=0
for p in (5,7,11,13,17):
    for s,t in product(range(p),repeat=2):
        if (s-t)%p==0:continue
        d0=(s+t)%p;j0=s*t%p
        for scores in product((s,t), repeat=3):
            y=(d0-sum(scores))%p
            assert ((y*y+d0*y+j0)*(y*y+d0*y+9*j0-2*d0*d0))%p==0
            tests+=1
print('Original exact 8-root tuple, 8 distinct odd prime certificates:',
      [chosen[z] for z in tags], '; triple-mask checks:', tests)
