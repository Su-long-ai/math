"""Exact reverse-factor and multiquadratic-degree checks; not an energy test."""
from itertools import combinations
from sympy import Poly, degree, expand, gcd, resultant, symbols

H,U,x,y,k,d,V,W,e1,e2 = symbols('H U x y k d V W e1 e2')
f = lambda z: z**3+k*z
A = lambda z: 3*H*z*z-3*H*H*z+H**3+k*H-d
B = lambda z: d*d+H*(H*(H*H+3*z*z+4*k)*(H*H+3*H*z+3*z*z+k)
                           -d*(2*H*H+3*H*z-3*z*z-4*k))

assert expand(A(x)-A(y)-3*H*(x-y)*(x+y-H)) == 0
assert expand(A(x).subs(H,x+y)-(f(x)+f(y)-d)) == 0
assert expand(resultant(U*U+x*U+x*x+k,A(U),U)-B(x)) == 0

known = (13,261,-46,-23)
inner = (9,402,-317,-249)
dd = sum(z**3 for z in known)
assert dd == sum(z**3 for z in inner)
for kk,zz in ((0,known), (-5,(7,11,-3,-5)), (11,(6,13,-4,-9))):
    dd = sum(z**3+kk*z for z in zz)
    rr = [P(z).subs({k:kk,d:dd}) for z in zz for P in (A,B)]
    assert dd != 0 and all(r.subs(H,0) != 0 for r in rr)
    rr2 = [r.subs(H,5*U*U) for r in rr]
    for x1,x2 in combinations(range(len(rr)),2):
        assert degree(gcd(rr[x1],rr[x2]),H) == 0
        assert degree(gcd(rr2[x1],rr2[x2]),U) == 0

# For independent products F1=A_z, F2=A_w B_w with distinct scores,
# the sign norm in the primitive sum has maximal degree 2*9, or 4*9
# after substituting H=mu U^2. The denominator class does not affect it.
zz,ww = known[:2]
dd = sum(z**3 for z in known)
R1 = A(zz).subs({k:0,d:dd})/e1
R2 = (A(ww)*B(ww)).subs({k:0,d:dd})/e2
sign_norm = lambda p,q: W**4-2*(p+q)*W**2+(p-q)**2
Q = sign_norm(R1,R2)
assert Poly(Q,H,W).total_degree() == 18
assert Poly(Q.subs(H,-6*U**2),U,W).total_degree() == 36

# Equal highest degrees really can cancel without a bounded choice of c.
S1 = A(zz).subs({k:0,d:dd,H:U**2})
S2 = A(ww).subs({k:0,d:dd,H:U**2})
assert degree((S1-S2)**2,U) < 12
assert degree((S1-4*S2)**2,U) == 12

print('Reverse signed differences, 84 exact channel gcd pairs by two variables,'
      ' and both primitive-sum degrees verified.')
