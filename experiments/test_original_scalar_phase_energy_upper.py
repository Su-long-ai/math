"""Verify literal phase convolution identity and a finite true cubic high set."""
from math import pi
import cmath

N=647
roots=(1,3,4,6,7)
scores=[x**3-4*x for x in roots]
F=[sum(cmath.exp(2j*pi*((x*t)%N)/N) for x in scores) for t in range(N)]
assert 2*(max(scores)-min(scores))<N
f=[int(abs(z)>3) for z in F]
assert 0<sum(f)<N
def conv(a,b):
    return [sum(a[i]*b[(t-i)%N] for i in range(N))/N for t in range(N)]
g=[f[(-t)%N] for t in range(N)]
power=f[:]
direct=0
for j in range(2,5):
    power=conv(conv(power,g),f)
    lhs=sum(f[t]*power[t] for t in range(N))/N
    hat=[sum(f[t]*cmath.exp(-2j*pi*((k*t)%N)/N) for t in range(N))/N for k in range(N)]
    rhs=sum(abs(v)**(2*j) for v in hat)
    assert abs(lhs-rhs)<1e-10
    a=sum(f)/N
    r=[sum(1 for x in scores for y in scores if (x-y)%N==k) for k in range(N)]
    q=sum(abs(F[t])**2*power[t] for t in range(N))/N
    assert 9*lhs<=q+1e-10
    value=sum(r[k]*hat[k]*abs(hat[k])**(2*j-2) for k in range(N))
    assert abs(q-value)<1e-10
print("PASS: finite physical high phase, true j=2,3,4 convolution restrictions")
