"""Exact polar diagnostics for the single target gap-difference factor."""
from itertools import product
import sympy as S

t=S.symbols("t")
tau=S.sqrt(-3)/6
A,B,j,r=12,10,16,6
kap=2
f=lambda x:x**3+kap*x
a,d=f(20)-f(4),f(13)-f(7)
cE=S.Rational(f(20)+f(4)-f(13)-f(7),2)

def leading(k,s,m,n):
    D=A-B-m+n
    L=A+B-m-n
    rho=j-r-k+s
    sigma=j+r-k-s
    cf=n**3+(3*s**2/4+kap)*n-m**3-(3*k**2/4+kap)*m
    # Individual Laurent polynomial orders avoid factoring high degrees.
    def order(q):
        num,den=S.fraction(S.together(q))
        def least(x):
            terms=S.Poly(S.expand(x),t,extension=True).terms()
            assert terms
            return terms[-1][0][0]
        return least(num)-least(den)
    return order(D*L-rho*sigma/4)-order(D**2-rho**2/4)+order(cE+cf)

def large(k,s,e,e2):
    return (e*tau*(k+2*kap/k-2*a/k**2),
            e2*tau*(s+2*kap/s-2*d/s**2))

k=t**-3
for e,e2 in product((-1,1),repeat=2):
    s=S.Rational(8,3)*k
    assert leading(k,s,*large(k,s,e,e2))==-9
    s=k-t**-1
    assert leading(k,s,*large(k,s,e,e2))==(-9 if e==e2 else -7)

k=t**2
s=k-5
m=S.sqrt(S.Rational(a,3))/t
n=S.sqrt(-S.Rational(d,15)-S.Rational(25,12)-S.Rational(kap,3))
assert leading(k,s,m,n)==-3
print("9 exact leading-order target-factor boundary tests passed")
