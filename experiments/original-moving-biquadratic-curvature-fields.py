from fractions import Fraction as Q
from math import gcd, prod
from sympy import factorint
def check(a,b,x,y):
    assert gcd(x,y)==1
    F=x**4-2*(a+b)*x*x*y*y+(a-b)**2*y**4
    fac=factorint(abs(F)); d=(-1 if F<0 else 1)*prod(p for p,e in fac.items() if e%2)
    m=prod(p**(e//2) for p,e in fac.items()); v=Q(x,y); w=Q(m,y*y)
    X=d*v*v; Y=d*d*v*w
    assert Y**2==X*(X**2-2*d*(a+b)*X+d*d*(a-b)**2)
    good={int(p):int(e) for p,e in fac.items() if (2*a*b*(a-b)*x*y*(x-y))%p and e%2}
    for p in good:
        assert pow(a%p,(p-1)//2,p)==pow(b%p,(p-1)//2,p)==1
        z=(x*pow(y,-1,p))%p
        # Signed independent square roots are rational functions of the very same z
        r=(z*z+a-b)*pow(2*z,-1,p)%p; s=(z*z-a+b)*pow(2*z,-1,p)%p
        assert r*r%p==a%p and s*s%p==b%p and (r+s-z)%p==0
    return F,fac,good
for z in [(405,77),(450,4697)]:
  for a,b in [(2,-3),(5,13)]:
    F,fac,ps=check(a,b,*z);print(z,(a,b),F,fac,ps)
