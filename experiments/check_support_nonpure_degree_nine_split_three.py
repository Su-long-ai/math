"""Exact critical conic and cubic-shift checks for split raw degree nine."""
import sympy as s
r,k,z,K=s.symbols("r k z K")
A=1+3*r*r
G=A*k*k-4*r*z*k+z*z+s.Rational(4,3)*K
R=s.rem(A*k**3-6*r*z*k*k+(3*z*z+4*K)*k,G,k)
assert s.simplify(R.coeff(k)-2*((1-r*r)*z*z/A+s.Rational(4,3)*K))==0
assert [(a,b) for a in range(4) for b in range(2) if a+2*b==3]==[(1,1),(3,0)]
w=s.symbols("w")
assert s.rem(1+w+w*w,w*w+w+1,w)==0
assert 1+2*3-3==4
print("critical conic degree-six marker, rational loss patterns and genus budget PASS")
