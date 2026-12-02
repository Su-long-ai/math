"""Regression for true marked non-pure cubic chord score-fiber j-invariants."""
from math import prod
from sympy import Poly, cancel, factor, factorint, symbols

h,u,s,k,x,y,t,J1,J2=symbols('h u s k x y t J1 J2')
A=-48*k*k
B=-128*k**3-432*s*s
jj=-4096*k**6/(s*s*(16*k**3+27*s*s))
assert factor(4*A**3+27*B**2)==186624*s*s*(16*k**3+27*s*s)
assert cancel(1728*4*A**3/(4*A**3+27*B**2)-jj)==0
wwx=12*s/h-4*k
wwy=36*s*u/h
assert cancel((wwy**2-(wwx**3+A*wwx+B)) * h**3/(432*s*s)
              -(h*(3*u**2+h*h+4*k)-4*s)) ==0
phi1=J1-J2
# Sutherland, MIT 18.783, Example 21.7; also classical modular polynomial data page.
phi2=J1**3+J2**3-J1**2*J2**2+1488*J1*J2*(J1+J2)-162000*(J1**2+J2**2)+40773375*J1*J2+8748000000*(J1+J2)-157464000000000
den=s*s*(16*k**3+27*s*s)
C=-4096*k**6
def clear_phi(P):
    F=Poly(P,J1,J2)
    m,n=F.degree(J1),F.degree(J2)
    s2=s-t
    d1,d2=den,den.subs(s,s2)
    return sum(coeff*C**(i+j)*d1**(m-i)*d2**(n-j)
               for (i,j),coeff in F.terms())
for phi in [phi1,phi2]:
    N=clear_phi(phi)
    for p,kk,tt in [(5,1,1),(7,2,4),(11,-3,7),(12853,-1,70698)]:
        assert not Poly(N.subs({k:kk,t:tt}),s,modulus=p).is_zero
        # At either pole not shared by the other coordinate the cleared
        # polynomial's leading monic term is the only surviving denominator term.
        if (16*kk**3+27*tt*tt)%p:
            assert int(N.subs({k:kk,t:tt,s:0}))%p

# True marked row-1 pair from the disjoint branch contours fixture.
q=12853
kk=-1
f=lambda x:x**3+kk*x
scores=[(f(X)-f(Y),f(B)-f(A)) for X,Y,A,B in [(128,5,148,174),(164,7,138,191)]]
assert all(a-b==70698 for a,b in scores)
assert scores[0]!=scores[1] and all((i-j)%q==0 for i,j in zip(*scores))
ss,bb=(x%q for x in scores[0])
def J(v):
    return -4096*kk**6*pow(v*v*(16*kk**3+27*v*v)%q,-1,q)%q
js=[J(ss),J(bb)]
assert all(int(P.subs(dict(zip((J1,J2),js))))%q for P in [phi1,phi2])
def order(a):
    ab=-48*kk*kk
    cb=-128*kk**3-432*a*a
    square={u*u%q for u in range(1,q)}
    return 1+sum(1+(1 if v in square else 0 if v==0 else -1)
                 for x in range(q) for v in [(x**3+ab*x+cb)%q])
orders=[order(ss),order(bb)]
assert orders[0]!=orders[1]
traces=[q+1-N for N in orders]
quad=[-prod(p for p,v in factorint(4*q-T*T).items() if v%2)
      for T in traces]
assert all(T%q for T in traces) and quad==[-12277,-9253]
print('Non-pure j, Weierstrass substitution, and monic-specialization checks passed.')
print('Real q-colours, j and group orders:', (ss,bb), js, orders, quad)
