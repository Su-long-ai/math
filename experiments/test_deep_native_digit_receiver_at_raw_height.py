"""Deep normalized difference, exact conductor margins and sharp obstruction fixtures."""
from fractions import Fraction as F
from itertools import product

p,L,B = 5,5,25
j,ell,s,w = 5,4,1,1
v = (s+w)//2
a = 327
Q = lambda x: 5*x**3+x
c0,R1 = 1,3*a*a
num = 0
for u in (2,3):
    for b in (-3,-2,-1,1,2,3):
        for y0 in (100000,190000,210000):
            y = y0+p**s*B**u*b
            if not 0<=y<B**ell:
                continue
            z,z0 = a+B**j*y,a+B**j*y0
            h = y-y0
            score = Q(z)-Q(z0)
            assert score % B**(j+u) == 0
            corrected = score//B**(j+u)-p**s*b*c0
            assert corrected%p**(s+w)==0
            assert corrected//p**(s+w)%B**(j-u-v)==b*R1%B**(j-u-v)
            assert abs(b)<B**(ell-u)
            assert (h//(p**s*B**u))%B
            num +=1
assert num==30

for eps in (F(1,1000),F(1,100),F(1,20),F(1,5)):
    tau = 1-eps/10
    lam = 2/(1+tau)
    eta = F(1,5)
    alpha = (1-tau)/2
    xi = eta*(1-tau-alpha)/16
    beta = min(eps/20,alpha/100)
    assert 0<tau<1 and lam<1+eps/4
    assert 3*beta<eps/4 and 2*beta*(1+tau)/(1-beta)<alpha
    assert xi<min(tau/2,eta*(1-tau-alpha)/8)
    assert (1-2*eta)*xi>0 and eta*(1-tau-alpha)-2*xi>0
    assert 1+eps-2*(F(1,2)+eps/4)>0
    assert F(3,2)+eps-3*(F(1,2)+eps/6)>0
    assert 1-(F(3,2)+eps)/2+(F(1,2)+eps/6)/2 == F(1,2)-5*eps/12

# A genuine first-order color at q=M, and a pure zero color at q=M^(3/2).
for d in (2,3):
    q=B**d
    scores = {sum(z*B**i for i,z in enumerate(t))
              for t in product(range(L),repeat=d)}
    assert len(scores)==L**d
    if d==2:
        out = {z for z in scores if z%p==0}
        roots = [x for x in range(1,q+1) if x%p==0 and (x**3+x)%q in out]
        assert len(roots)==len(out)==5
    else:
        M=625
        roots = [x for x in range(1,M+1) if x**3%q==0]
        assert len(roots)==25 and q*q==M**3
print("PASS: 30 deep true difference lifts, 4 cutoff margins, 2 threshold fixtures")
