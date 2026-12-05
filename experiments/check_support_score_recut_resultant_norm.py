#!/usr/bin/env python3
"""Exact score-recut norm and polar-curve checks (requires SymPy)."""
from itertools import combinations
from math import isqrt, gcd
from sympy import Poly, Symbol, prod, discriminant, legendre_symbol

X = Symbol("X")
U, V = (1,2,3,25), (11,15,16,19)
S = tuple(x**3 for x in U) + tuple(-x**3 for x in V)


def rows(I):
    uv = tuple(S[i] for i in I)
    vv = tuple(-S[j] for j in range(8) if j not in I)
    P = Poly(prod(X-u for u in uv), X)
    Q = Poly(prod(X-v for v in vv), X)
    return uv, vv, P, Q


def main():
    assert sum(S) == 0 and len(set(U+V)) == 8
    recuts, swaps, polars = 0,0,0
    for tail in combinations(range(1,8),3):
        I=(0,*tail)
        us, vs, P, Q = rows(I)
        R = P-Q
        assert sum(us)==sum(vs) and R.degree() <= 2
        res = prod(u-v for u in us for v in vs)
        assert res == P.resultant(Q) == R.resultant(P)
        for i in I:
            for j in range(8):
                if j in I:
                    continue
                _, _, P1, Q1 = rows(tuple(sorted((set(I)-{i})|{j})))
                a, b = S[i],-S[j]
                assert (P1-Q1)-R == (a+b)*(P.exquo(Poly(X-a,X))-Q.exquo(Poly(X-b,X)))
                swaps += 1
        if R.degree() == 2:
            a,b,c = R.all_coeffs()
            D = b*b-4*a*c
            for v in vs:
                for z in vs:
                    Y=2*a*v*z+b*(v+z)+2*c
                    assert Y*Y==4*P.eval(v)*P.eval(z)+D*(z-v)**2
                    polars += 1
        recuts += 1

    # Synthetic integer-score regression for the repeated-branch terminal.
    P0 = Poly(prod(X-a for a in (19,21,8,32)),X)
    Q0 = Poly(prod(X-a for a in (17,23,16,24)),X)
    R0 = P0-Q0
    assert R0 == Poly(-120*(X-20)**2,X)
    Rres=int(P0.resultant(Q0))
    assert Rres>0 and isqrt(Rres)**2==Rres

    # Genuinely different pure-cubic shores: the real polar quartic
    # can have no nonidentity rational torsion at all.
    _, vs, P, Q = rows((0,1,2,3))
    D = discriminant(P.as_expr()-Q.as_expr(),X)
    assert D == -9278328986237444814576
    v = vs[0]
    S4 = Poly(4*P.eval(v)*P.as_expr()+D*(X-v)**2,X)
    ns = []
    for p in (11,17):
        Spr = S4.set_modulus(p)
        assert Spr.degree()==4 and Spr.gcd(Spr.diff()).degree()==0
        leg=lambda a: int(legendre_symbol(int(a)%p,p))
        ns.append(p+sum(leg(Spr.eval(z)) for z in range(p))+1+leg(Spr.LC()))
    assert ns == [13,23] and gcd(*ns)==1 and ns[0]%17 and ns[1]%11
    print("PASS",recuts,"true recuts,",swaps,"true swaps,",polars,"polar identities")
    print("PASS repeated integer-score branch; actual polar torsion exclusion",ns)


if __name__ == "__main__":
    main()
