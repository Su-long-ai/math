"""Finite exact checks for graph forecasts in the original two raw moments."""
from collections import Counter
from fractions import Fraction
from itertools import permutations, product
import sympy as sp

s, q = sp.symbols('s q')
n = 15
rows = positive = forward = reverse = matching = rotated = cusps = 0
points_seen = set()
for kap in (0, 2, -3):
    f = lambda x: x**3 + kap*x
    stock = [tuple(i) for i in permutations(range(1,n+1),4)]
    data = Counter()
    for a,b,c,d in stock:
        C,S,Q = f(a)+f(b)-f(c)-f(d), a+b-c-d, a*a+b*b-c*c-d*d
        if not C: continue
        rows += 1
        D = S*S-2*a*S+Q
        B = 2*(C-f(a)-f(S-a))
        assert D==2*(b-c)*(b-d) and B==3*(c+d)*D
        A,G = a+b, a-b
        K = (3*Q*Q+S**4-4*S*(C-kap*S))
        assert K==12*(a-c)*(a-d)*(b-c)*(b-d)
        if S:
            assert 3*(S*G-(S*A-Q-S*S))*(S*G+S*A-Q-S*S)==-K
        else:
            assert Q and (a+b)*3*Q==2*C
            assert (a-b)**2-(c-d)**2==2*Q
        points_seen.add((kap,C,S,Q))
        # Same actual forward cubic graph for every row with this (a,C,c+d).
        p_at_S = -S*S+2*a*S+Fraction(B,3*(c+d))
        assert p_at_S==Q
        forward += 1
        data[(c+d,C-f(a))] += int(a == 2)
        positive += int(c+d > 0)
    # Full original signed shifted matching identity for a chosen raw head.
    for h,c,d,b in product(range(3,2*n),range(1,n+1),range(1,n+1),range(1,n+1)):
        if c+d != h or len({2,b,c,d}) != 4 or f(2)+f(b)-f(c)-f(d)==0: continue
        assert data[(h,f(b)-f(c)-f(d))] >= 1
        matching += 1
    # Force the bad reverse resultant via interpolation in the degree-three field.
    for a,C in product(range(1,6),range(-20,21)):
        if C == 0: continue
        B = sp.Poly(2*(C-f(a)-f(s-a)),s,domain='QQ')
        if not B.is_irreducible: continue
        A = sp.Poly(2*a*s-s*s,s,domain='QQ')
        V = [sp.rem(A**i,B) for i in range(3)]
        mat=sp.Matrix([[x.nth(j) for x in V] for j in range(3)])
        assert mat.det() != 0
        coeff=mat.inv()*sp.Matrix([0,1,0])
        P0=sum(coeff[i]*q**i for i in range(3))
        h=sp.Poly(sp.resultant(B.as_expr(),q-A.as_expr(),s),q,domain='QQ').monic()
        for P in (P0, P0+h.as_expr(), P0+q*h.as_expr()):
            D=sp.Poly(P**2-2*a*P+q,q,domain='QQ')
            J=sp.Poly(2*(C-f(a)-f(P-a)),q,domain='QQ')
            assert sp.gcd(D,J).monic()==h
            DR=D.exquo(h); JR=J.exquo(h)
            assert DR.degree()>0 and sp.resultant(DR,JR)!=0
            reverse += 1
        # A genuinely rotated parabola. Its linearly readable parameter is
        # q+alpha*s both on its source and on the true resultant boundary.
        alpha = 2
        U = A + sp.Poly(alpha*s,s,domain='QQ')
        Vs = [sp.rem(U**i,B) for i in range(3)]
        mat=sp.Matrix([[v.nth(j) for v in Vs] for j in range(3)])
        cc=mat.inv()*sp.Matrix([0,1,0])
        S0=sum(cc[i]*q**i for i in range(3))
        assert cc[2] != 0
        Q0=q-alpha*S0
        D=sp.Poly(S0**2-2*a*S0+Q0,q,domain='QQ')
        J=sp.Poly(2*(C-f(a)-f(S0-a)),q,domain='QQ')
        hh=sp.Poly(sp.resultant(B.as_expr(),q-U.as_expr(),s),q,domain='QQ').monic()
        assert sp.gcd(D,J).monic()==hh
        assert D.exquo(hh).degree()==1 and sp.resultant(D.exquo(hh),J.exquo(hh))!=0
        rotated += 1
        if kap:
            # Literal rational implicit cubic, with no linear parameter
            # from (s,q). Its actual cusp is u=0, hence rational.
            S1=a+sp.Rational(C-f(a),kap)-q**3/kap
            Q1=a*a-q*q
            D=sp.Poly(S1**2-2*a*S1+Q1,q,domain='QQ')
            J=sp.Poly(2*(C-f(a)-f(S1-a)),q,domain='QQ')
            H1=sp.Poly(f(q)-(C-f(a)),q,domain='QQ').monic()
            assert sp.gcd(D,J).monic()==H1
            assert D.exquo(H1).degree()==3 and sp.resultant(D.exquo(H1),J.exquo(H1))!=0
            cusps += 1
print(f"{rows} true private rows, {len(points_seen)} exact moment points, "
      f"{forward} true flex graphs, {reverse} forced reverse common factors, "
      f"{matching} fixed-head matching checks, {rotated} rotated conics and {cusps} implicit cubic common-factor checks")
