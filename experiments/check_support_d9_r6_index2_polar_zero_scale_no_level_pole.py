"""Finite coefficient checks used by the D9 zero-scale polar no-pole proof.

The characteristic-zero local-field reductions and norm price are proved in the
sibling note. This file checks its coefficient identities, not a main theorem.
"""
import sympy as S

z,a,N,U,E,t,k,B,D,M = S.symbols("z a N U E t k B D M")
L=U*(z*z-E)-(N+z)/2
W=L*L+(N+z)**2/12+(-3*N*N-E)/9-(3*N+z)/(27*U)
R=S.Poly(W-(L+1/(24*U))**2,z)
assert R.degree()==1
N0=S.solve(R.nth(1),N)[0]
assert N0==-1/(36*U)
assert S.cancel(R.nth(0).subs(N,N0))==-E/36
assert S.cancel(R.nth(0).subs({N:0,E:0}))==-1/(576*U**2)
# Square extraction at an actual repeated root: exact two-pair norm.
ell=-2*N**3+2*N*M*M*E
kn=-3*N*N-M*M*E
assert S.cancel(((N+M*t)**3+kn*(N+M*t)-ell)/(t*t-E)-M*M*(3*N+M*t))==0
# After a possible square has zero fifth and third coefficients, its first is zero.
c3,c2,c1,c0=S.symbols("c3 c2 c1 c0")
R=S.Poly((c3*t**3+c2*t**2+c1*t+c0)**2,t)
assert R.nth(5)==2*c3*c2
assert R.nth(3).subs(c2,0)==2*c3*c0
assert R.nth(1).subs(c0,0)==0
print("PASS: exact double-root quartic, norm quotient and sextic odd test")
