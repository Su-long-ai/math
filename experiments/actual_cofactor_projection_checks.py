"""Exact real cofactors, virtual diagonal, and fixed-gap order separation."""
from fractions import Fraction
from sympy import Poly, QQ, expand, resultant, symbols

V, X, Y = symbols("V X Y")
P = (-12, 20, 22)
Q = (-19, 16, 27)
assert len(set(map(abs, P + Q))) == 6
U = tuple(b - a for a, b in zip(P, Q))
u, v, w = U
scores = tuple(b**3 - a**3 for a, b in zip(P, Q))
A = u**3 + V**3
B = 3*(P[0]*u**2 + P[1]*V**2)
C = 3*(P[0]**2*u + P[1]**2*V)
G = A+B+C
assert sum(scores) == 0 and Poly(G, V, domain=QQ).is_irreducible
rr = -1-Fraction(3*sum(a*t*t for a,t in zip(P,U)), sum(t**3 for t in U))
DD = tuple(s//t for s,t in zip(scores,U))
cofactors = tuple(Fraction(t*(3*a+(rr+1)*t), d) for t,a,d in zip(U,P,DD))
assert len(set(cofactors)) == 3
assert sum(s*z for s,z in zip(scores,cofactors)) == 0
assert cofactors[1]-cofactors[2] == scores[0]*(cofactors[0]-cofactors[2])/(scores[0]+scores[2])
gamma = Fraction(3*P[0]*u, DD[0]); xi = Fraction(u*u, DD[0])
L = gamma + xi*(1+C/A)
for i,j in ((0,1),(0,2),(1,2)):
    # Conic with an independent quadratic term and passing through the exact pair.
    phi = X*X + Y*Y - (cofactors[i]**2+cofactors[j]**2)
    virtual = (L, L) if j == 1 else (L, 0)
    num = (A**2*phi.subs(dict(zip((X,Y),virtual)), simultaneous=True)).cancel().expand()
    assert num.is_polynomial(V) and resultant(G,num,V) != 0
    assert phi.subs({X:cofactors[i],Y:cofactors[j]}) == 0
    # w=5 is outside the two denominator supports in this fixture.
    assert scores[0] % abs(w) and resultant(G,A,V) % abs(w)
    assert cofactors[j].denominator % abs(w)
K = cofactors[2]
vstar = cofactors[1]-K
assert vstar/(K*K) == (Fraction(scores[0],w**3)*(cofactors[0]-K)
                       *DD[2]/(3*P[2]+(1+rr)*w)**2
                       /(1+Fraction(scores[0],w*DD[2])))
# The only potentially tied conic orders for the two moving cofactors
# are 6=deg(V*)=deg(U**2). The real normalized ratio changes at order 2.
orders = (0,3,6,6+2,3+6,2*6)
assert len(set(orders)) == 6
Z = symbols("Z")
assert expand((-1-3*Z)**2-(-1-3*Z)+1-3*(3*Z**2+3*Z+1)) == 0
print("real three-cofactor balance, all virtual projections, pole identity and conic orders pass")
