"""Symbolic and finite-field checks on the genuine critical quartic norm family."""
import sympy as sp
from itertools import product
x,N,U=sp.symbols('x N U')
J=x**3+8*U;D=9*N**2*(N-x**2)+3*N*x*J-J**2
t=U**2/N**3
assert sp.cancel(sp.discriminant(D,x)-544195584*N**15*(1-40*t+1408*t*t-6912*t**3))==0
assert [(1-40*r+1408*r*r-6912*r**3)%5 for r in range(5)].count(0)==0
n=0
for c,y,z in product(range(-4,5),repeat=3):
 S=y+z;m=2*c+S;w=y-z;N0=2*w*w+S*S-S*m+m*m;U0=y**3+z**3-c**3
 if not N0 or not U0:continue
 # Fast integer/rational evaluation, avoiding routine SymPy substitutions.
 def d(x,N,U): j=x**3+8*U;return 9*N*N*(N-x*x)+3*N*x*j-j*j
 from fractions import Fraction as Q
 h=Q(U0,N0*N0);t0=Q(U0*U0,N0**3)
 assert d(m,N0,U0)==2*(3*N0*w)**2
 assert d(h*m,t0,t0*t0)==2*(3*t0*h*w)**2
 n+=1
assert 5**3+29**3-17**3-27**3==1**3+2**3-3**3-4**3==-82
for p,fac in [(7,[1,5]),(17,[6]),(61,[1,1,1,1,2])]:
 f=sp.Poly(D.subs({N:99,U:-55}),x,modulus=p)
 assert f.discriminant()%p and sorted(g.degree() for g,e in f.factor_list()[1])==fac
print('PASS: symbolic sextic discriminant, no rational singular ratios,',n,'rational homotheties, and genuine S6 Frobenius cycle certificate')
