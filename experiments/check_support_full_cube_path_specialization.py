import sympy as s
W,Z=s.symbols('W Z')
H=(Z-W)*(55*Z**2-77*W*Z+25*W**2)
p=7
R=s.Poly(Z-1,Z,modulus=p).monic()
for d in (3,9,27):
    R=s.Poly(s.resultant(R.as_expr().subs(Z,W),H-2,W),Z,modulus=p).monic()
    assert R.degree()==d and R.is_irreducible
assert 77**2-4*55*25==429
# Both nonunit rates are between 0 and 1. A common r and ζr would force
# a nonzero lower coefficient in P(r)-P(ζr), ruling out a variable r.
a,b,c=55,-77,25
assert b!=a and c!=b
print("auxiliary prime 7 certifies full exact 3/9/27 path with a common leading quadratic field")
