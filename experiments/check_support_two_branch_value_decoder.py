"""Two branch values determine finitely many shapes: symbolic and true-input tests."""
from sympy import GF, Poly, discriminant, factor, resultant, symbols, isprime
from sympy.polys.rings import ring

c, d, b, t, kap, u, v = symbols('c d b t k u v')
L = 3*b**2 + kap
Db = -27*t**2*d**2 - (4*L**3+54*c*t*b*L)*d + 9*c**2*b**2*L**2 + 108*c**3*t*b**3
assert factor(Db - discriminant(d*u**3 + 3*c*b*u**2 + L*u-t, u)) == 0
assert factor(discriminant(Db,d) - 16*(L**2+9*c*t*b)**3) == 0
Dv = 81*c*c - 108*d + 108*c**3*v - 27*d*d*v*v - 162*c*d*v
assert factor(Dv - discriminant(d*u**3 + 3*c*u**2 + 3*u - v, u)) == 0
assert factor(discriminant(Dv,d) - 16*(9+9*c*v)**3) == 0
# Score elimination with T=t+(alpha-1)s, A=3(A1-(alpha-1)), B=A2-(alpha-1).
T, A, B, s, r = symbols('T A B s r')
alpha, lam, S0 = symbols('alpha lambda S0')
A1 = 2*alpha*lam+alpha**2-1
A2 = 3*alpha*lam**2+3*alpha**2*lam+alpha**3-1
assert factor(4*alpha*(A2+1)-3*(A1+1)**2-alpha**4)==0
assert factor((4*alpha*(d*(alpha-1)**3+1)-3*(c*(alpha-1)**2+1)**2-alpha**4).subs(alpha, S0+1)
              -S0**2*((4*d-3*c**2-1)*S0**2+(4*d-4)*S0-6*(c+1)))==0
assert factor(resultant(T*u**3-A*r-B, 3*r*r+3*r+1+s*u**3+kap*u**2, r)
              - (3*(T*u**3-B)**2+3*A*(T*u**3-B)+A**2*(1+s*u**3+kap*u**2))) == 0

# Two rooted, genuinely disjoint integer C4 cycles. Each quadruple is (X,Y,A,B);
# stored direction is X->Y and the companion score is f(B)-f(A).
K, p, q, tt = -1, 11783, 12853, 70698
cycles = [
  [(128,5,148,174),(58,5,203,204),(58,42,129,130),(128,42,9,125)],
  [(164,7,138,191),(83,7,37,82),(83,30,228,231),(164,30,208,237)],
]
f = lambda x: x**3+K*x
a = lambda e: f(e[0])-f(e[1])
Tedge = lambda e: a(e)+f(e[2])-f(e[3])
rootsets = [{w for e in C for w in e} for C in cycles]
assert all(len(R)==12 for R in rootsets) and not rootsets[0]&rootsets[1]
roots = rootsets[0] | rootsets[1]
for modulus in (p,q):
    assert len({sign*f(x)%modulus for x in roots for sign in [-1,1]})==2*len(roots)
    assert len({x%modulus for x in roots})==len(roots)
    assert all(x%modulus and (3*x*x+K)%modulus for x in roots)
assert all(Tedge(e)==tt for C in cycles for e in C)
assert len({a(e)%p for C in cycles for e in C})==8
assert all(len({a(e)%q for e in C})==4 for C in cycles)
assert a(cycles[0][0])!=a(cycles[1][0]) and (a(cycles[0][0])-a(cycles[1][0]))%q==0
assert q!=p and all(isprime(m) for m in [p,q]) and tt%p==0 and tt%q!=0

R,U,W=ring('U,W',GF(q))
S,z=ring('z',GF(q))
def as_one(P):
    if P.ring.ngens == 1:
        return S.from_dict(dict(P.items()))
    assert all(i==0 for i,j in P.monoms())
    return S.from_dict({(j,): coeff for (i,j),coeff in P.items()})
def rev(e):
    X,Y,Ai,Bi=e
    return Y,X,Bi,Ai
def edgepoly(e):
    X,Y,Ai,Bi=e
    h=Y-X
    H=Ai-Bi-h
    C=(Ai-X)**2-(Bi-X)**2-h**2
    D=(Ai-X)**3-(Bi-X)**3-h**3
    assert h*H*D*Tedge(e)*K%q
    # Nonzero, pairwise distinct physical leading multipliers modulo roots of unity,
    # checked over Q (a quadratic splitting field has root-unit orders 1,2,3,4,6).
    lead = D*(v-1)**2+3*h*C*(v-1)+3*h*h*H
    a2,a1,a0=Poly(lead,v).all_coeffs()
    assert a0 and discriminant(lead,v) and Poly(lead,v).gcd(Poly(v**12-1,v)).degree()==0
    assert (a1*a1-2*a0*a2)/(a0*a2) not in {-2,-1,0,1,2}
    dd=9*(2*X*H+C)**2+12*K*H**2-12*Tedge(e)*H
    assert dd%q and (16*K**3*H**4-9*Tedge(e)**2*dd)%q
    return D*(U-W)**3+3*h*C*W*(U-W)**2+h*h*H*(3*W**2+K)*(U-W)-h**3*Tedge(e)
def bdr(e):
    bb=as_one(edgepoly(e).discriminant())
    assert bb.degree()==6 and bb.gcd(bb.diff(z)).degree()==0
    assert bb.gcd(z*(z-e[0])*(3*z*z+K)).degree()==0
    return bb
def pullback(e, B):
    return as_one(edgepoly(e).resultant(R.from_dict({(i,0): coeff for (i,),coeff in B.items()})))
def palette(edges):
    if len(edges)==1:return bdr(edges[0])
    return (bdr(edges[0])*pullback(edges[0],palette(edges[1:]))).monic()
def ordered(C):
    edges=[C[0],rev(C[1]),C[2],rev(C[3])]
    assert all(edges[i][1]==edges[(i+1)%4][0] for i in range(4))
    return edges
E,F=[ordered(C) for C in cycles]
for arr in [E,F]:
    for edges in [arr,[rev(e) for e in reversed(arr)]]:
        for i in range(4):
            word=edges[i:]+edges[:i]
            # At the next coordinate, no old branch can absorb a new branch.
            for j in [1,2]:
                assert palette([rev(e) for e in reversed(word[:j])]).gcd(bdr(word[j])).degree()==0

# A nonzero evaluated closure norm certificate: at some W0 only one of
# the two reversed edge/opposite three-edge endpoint polynomials can vanish.
def endpoint_word(edges,w0):
    P=z-w0
    for e in edges:
        P=as_one(R.from_dict({(i,0):coeff for (i,),coeff in P.items()}).resultant(
            # eliminate source U while retaining target W
            R.from_dict({(j,i):coeff for (i,j),coeff in edgepoly(e).items()}))).monic()
    return P
for arr in [E,F]:
    assert any(endpoint_word(arr[:3],w).gcd(endpoint_word([rev(arr[3])],w)).degree()==0
               for w in [0,1,2,3])
assert bdr(E[0]).gcd(bdr(F[0])).degree()==0
assert palette(E[:2]).gcd(palette(F[:2])).degree()==0
assert palette(E[:3]).gcd(palette(F[:3])).degree()==0
print('Symbolic discriminants/score elimination verified.')
print('True q-weighted color, distinct exact scores:',p,q,tt,a(cycles[0][0])%q,
      a(cycles[0][0]),a(cycles[1][0]))
print('Both full geometric two- and three-edge contour branch sets are disjoint at q.')
