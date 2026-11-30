"""Exact signed-square cubic, resultant and anchor-tangent identities."""
from itertools import product
from sympy import expand, resultant, symbols

a,b,c,e,k,h,x,y,u,H,Q,D = symbols('a b c e k h x y u H Q D')
f=lambda X:X**3+k*X
s=a+b-e
K=a*a+b*b-e*e
L=f(a)+f(b)-f(e)
assert expand(K-s*s+2*(a-e)*(b-e))==0
assert expand(3*(a+b)*(K-s*s)-2*(L-k*s-s**3))==0
W=H**4+3*Q*Q+4*k*H*H-4*D*H
Dc=D-f(c+H)+f(c)
assert expand(W.subs(Q,H*H+2*c*H)+4*H*Dc)==0
assert expand(W.subs({H:s-c,Q:K-c*c,D:L-f(c)})
              -12*(a-c)*(a-e)*(b-c)*(b-e))==0
tone=lambda X:2*X**3-3*(x+y)*X**2+6*x*y*X
assert expand(tone(x+u)-tone(x)-u*u*(3*(x-y)+2*u))==0

exceptional=0
for aa,bb,ee,kk in product(range(-6,7),range(-6,7),range(-6,7),(-7,0,4)):
    if len({aa,bb,ee})<3:
        continue
    ss=aa+bb-ee
    K0=aa*aa+bb*bb-ee*ee
    L0=aa**3+bb**3-ee**3+kk*ss
    R0=K0-ss*ss
    assert R0 and 4*(L0*L0-K0*(K0+kk)**2)%R0==0
    if L0*L0==K0*(K0+kk)**2:
        exceptional+=1
        if K0+kk:
            assert L0%(K0+kk)==0
            t=L0//(K0+kk)
            assert t*t==K0 and t+ss and 2*(K0+kk)%(t+ss)==0
        else:
            assert L0==0 and aa+bb==-2*ee and 2*K0==2*ee*ee+(aa-bb)**2
assert exceptional
print(f'Signed triple and actual resultant specializations pass, including {exceptional} exact singular invariant cases.')
