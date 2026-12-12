"""Exact finite parabolic-strip and rational-angle CRT receipts."""
from collections import Counter
from fractions import Fraction as F
from itertools import product

p = 101
U = (0,3,6)
dist = Counter()
for u,v,w,z in product(U,repeat=4):
    dist[(u+v-w-z)%p,(u*u+v*v-w*w-z*z)%p] += 1
support = {b for (a,b),c in dist.items() if a==0 and c}
assert support == {0,18,p-18}
R = 17
assert all(dist[0,t%p] == 0 for t in range(-R,R+1) if t)

def compare(p,q,gp,gq,h,D=1):
    bp,bq = gp%p,gq%q
    exact = F(D*gp,p**h)-F(D*gq,q**h)
    xp,xq = F(1,p),F(1,q)
    base = D*(xp-xq)**(h-1)*(F(bp,p)+(-1)**h*F(bq,q))
    ell = (exact-base)*(p*q)**(h-1)
    assert ell.denominator == 1
    return exact,base,ell.numerator

for h in (2,3):
    for P,Q in ((101,103),(103,107),(107,109)):
        for bP,bQ in ((2,2),(2,3),(3,2)):
            N0 = (Q-P)**(h-1)*(Q*bP+(-1)**h*P*bQ)
            gP = (N0*pow(Q**h,-1,P**h))%P**h
            gQ = (gP*Q**h-N0)//P**h
            assert 0<=gP<P**h and 0<=gQ<Q**h
            assert gP%P == bP and gQ%Q == bQ
            actual,base,residual = compare(P,Q,gP,gQ,h)
            assert actual==base and residual==0
            actual,base,residual = compare(P,Q,gP+P,gQ,h)
            assert residual==Q**(h-1)*P//P  # change P/P^h = 1/P^{h-1}
a,b,c = map(F,(1,2,5))
assert (a+b)**3 > a**3+b**3
def ratio(a,b):
    return b*(2*a+b)/(a*(a+2*b))
assert ratio(a,b+c)>ratio(a,b)>ratio(a,b)*(1-ratio(b,c))
print("PASS: true forbidden vertical strip and exact signed CRT residuals on degree-two and degree-three rays")
