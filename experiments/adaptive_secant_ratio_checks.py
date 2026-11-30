"""Exact arithmetic for the adaptive secant-ratio divisor cut."""
from sympy import symbols, expand, resultant
from fractions import Fraction
P1,P2,u,V = symbols("P1 P2 u V")
# Away from leading degeneracy, verify genuine nonzero specializations
# for a varied set of k, r, including tangency and the r=-1 branch.
for k in (-3,0,7):
    for r in (Fraction(-3,2), Fraction(-1), Fraction(0), Fraction(1), Fraction(2)):
        a,b=r.numerator,r.denominator
        E=(a+b)*(u**3+V**3)+3*b*(P1*u*u+P2*V*V)
        D=a*(u**3+V**3)-b*((3*P1**2+k)*u+(3*P2**2+k)*V)
        assert expand(E-D-b*((P1+u)**3-P1**3+k*u+(P2+V)**3-P2**3+k*V))==0
        assert any(resultant(E.subs({u:1,P2:0,P1:j}),D.subs({u:1,P2:0,P1:j}),V)
                   for j in range(12))
P=(-12,20,22)
Q=(-19,16,27)
R=(-26,12,32)
assert len(set(map(abs,P+Q)))==6 and 0 not in P+Q
assert all(c-a==2*(b-a) for a,b,c in zip(P,Q,R))
assert len({sum(x**3 for x in T) for T in (P,Q,R)})==1
u,v,w=(b-a for a,b in zip(P,Q))
a,b,k=2,1,0
E=(a+b)*(u**3+V**3)+3*b*(P[0]*u*u+P[1]*V*V)
D=a*(u**3+V**3)-b*(3*P[0]**2*u+3*P[1]**2*V)
ER,DR=E.subs(V,v),D.subs(V,v)
assert ER%w**2==DR%w==0
res=int(resultant(E,D,V))
assert res and res%w==0
assert (ER+(a+b)*w**3)**2-3*b*w**3*DR-3*a*b*w**6+3*b*b*k*w**4==0
print("exact third-ratio forms and genuine six-distinct signed r=2 secant pass")
A0=u**3+V**3
B0=3*(P[0]*u*u+P[1]*V*V)
C0=3*P[0]**2*u+3*P[1]**2*V
G0=A0+B0+C0
K=Fraction(int(E.subs(V,v)),int(G0.subs(V,v)))
assert K==Fraction(405,1807)
assert (K.numerator*int(G0.subs(V,v))-K.denominator*int(B0.subs(V,v)))*w**3%int(A0.subs(V,v))==0
print("genuine independent K=405/1807 and its directional divisibility pass")
