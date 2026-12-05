from fractions import Fraction as Q
from math import gcd, lcm
from itertools import product

count=0
for k in (-7,0,5):
    for x,y,u,v in product(range(-5,6),repeat=4):
        if len({x,y,u,v})<4:continue
        A=3*x*x+k;B=3*y*y+k;a=u-x;b=v-y
        if not A*B:continue
        f=lambda x:x**3+k*x
        qq=lambda a,b:a*a+a*b+b*b+k
        N=(x-y)*qq(u,v)-(u-v)*qq(x,y)
        D=a*qq(v,y)-b*qq(u,x)
        if not N*D or f(u)==f(x) or f(v)==f(y):continue
        q0=Q(D,a*b).denominator
        while (g:=gcd(q0,A*B))>1:q0//=g
        phi=Q((f(u)-f(x))*N,D)
        psi=Q((f(v)-f(y))*N,D)
        assert lcm(phi.numerator,psi.numerator)%q0==0
        assert (phi*psi).numerator%q0==0
        count+=1
assert count==20216
print("20216 live signed-grid quadruples: prime-power receiver holds for lcm and product numerator.")
