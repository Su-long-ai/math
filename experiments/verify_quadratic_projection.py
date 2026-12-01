import sympy as s
from itertools import product
t=s.symbols('t');a,b,c,p3,p2,p1,p0,z=s.symbols('a b c p3 p2 p1 p0 z')
H=a*t*t+b*t+c
U=p3*(b*b-a*c)-p2*a*b+p1*a*a
V=p3*b*c-p2*a*c+(p0-z)*a*a
assert s.expand(a*a*(p3*t**3+p2*t*t+p1*t+p0-z)-(p3*a*t+p2*a-p3*b)*H-U*t-V)==0
gaps=[]
for m in product(range(-1,4), repeat=3):
 ii=[i for i in range(3) if m[i]>=0]
 if not ii:continue
 d=max(i+3*m[i] for i in ii); mirror=max(3*i+m[i] for i in ii);N=sum(m[i]+1 for i in ii)
 if mirror<d and not(mirror>N-1 or mirror==N-1 and d>N-1):gaps.append((d,m))
assert not any(d<=8 for d,m in gaps)
print('verified exact quadratic pseudo-remainder and degree <=8 union; weight-9 residuals:',[m for d,m in gaps if d==9])
