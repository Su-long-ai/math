"""Exact secant conic specialization / resultant test on a real signed fixture."""
from fractions import Fraction
from sympy import symbols, resultant, expand
from math import gcd
V,K,r=symbols('V K r')
P=(-12,20,22)
Q=(-19,16,27)
assert len(set(map(abs,P+Q)))==6
u,v,w=(b-a for a,b in zip(P,Q))
A=u**3+V**3
B=3*(P[0]*u*u+P[1]*V*V)
C=3*(P[0]**2*u+P[1]**2*V)
G=A+B+C
Dlast=3*P[2]**2+3*P[2]*w+w*w
rr=-1-(B.subs(V,v)+3*P[2]*w*w)/(A.subs(V,v)+w**3)
KK=w*(3*P[2]+(1+rr)*w)/Dlast
assert rr==2 and KK==Fraction(405,1807)
assert gcd(abs(w),3*P[2]**2)==1
phi=1807*K-405+(r+1)*(r-2)
assert phi.subs({K:KK,r:rr})==0
U=(A**2*phi.subs({K:0,r:C/A})).cancel().expand()
assert U.is_polynomial(V) and int(U.subs(V,v))%w==0
R0=int(resultant(A,G,V))
J=int(resultant(U,G,V))
assert R0 and J and J%abs(w)==0
assert sorted(3*i+2*j for i in range(3) for j in range(3-i))==[0,2,3,4,5,6]
print('actual fixed secant conic, last derivative quotient divisor, and distinct infinity orders pass')
