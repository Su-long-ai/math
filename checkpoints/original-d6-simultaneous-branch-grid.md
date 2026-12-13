# Three or four doubled ninths: the simultaneous branch-grid obstruction

**Proved for a supplied surface**, not an unrestricted moment estimate.
Use the [ninth-scale transfer](original-high-ninth-surface-strata.md)
and the [one-head arithmetic and norm conventions](original-d6-one-double-ninth.md).
Here \(W_H\) has class six and at least three doubled ninth heads
\(i\), so at each of them \(v_i=0\). The raw pairs are algebraically
independent. The infinity surface \({\cal F}\) is the Fermat cubic,
\(E_i={\cal F}\cap\{X_i=0\}\), and the affine ambient equation is
\(\sum g(x_i)=H\), \(g(x)=x^3+\kappa x\).

Discard quadratic bases of genus zero or with a rational finite
branch point by the arithmetic cited above. Among the doubled heads
at most one can ramify at infinity: otherwise, on the normalization
of a third head's geometric generic ninth component, every infinity
point would have at least one of the two ramified raw numerators
nonzero. Its pole order would have to be even by the factorization
through that quadratic Stein base. This makes the entire infinity
divisor even, contrary to degree nine. There are thus at least two
unramified doubled heads.

## 1. A simultaneous grid including the singular binary fibres

For each unramified doubled head \(i\) the fixed nonzero cubic
boundary \(S_i\) of the two conjugate components on \(E_i\) is the
same up to scale: its product is fixed and a fixed effective
divisor has only finitely many sub-divisors. Normalizing in a
fixed pure-cube gauge, the scalar of the norm is constant. Absorb
it over \(\mathbb C\) to write in the affine score ring
\[
         P=G_i^2-\Delta_i(x_i)L_i^2,\qquad
    \deg G_i\le3,\quad \deg L_i+\deg\Delta_i/2\le3,\quad L_i\ne0.       \tag{1}
\]
The finite and infinite valuation proof in §2 of the one-head note
uses only this fixed boundary and the class, not its special shape
there. The squarefree polynomial \(\Delta_i\) can be taken over
\(\mathbb Q\), has degree four or six, and has no rational root.
In particular \(S_i=G_{i,3}|_{E_i}\) in this scaling.

**Grid claim.** For every two such heads \(i,j\), \(S_i\) vanishes
at **all three** points of \(E_i\cap E_j\), and likewise \(S_j\).
To see this, denote the heads by \(x,y\), the two remaining variables
by \(z,w\), and let \(A,B\) be the finite root sets of
\(\Delta_i,\Delta_j\). When one set has size six take it as \(B\).
For \(a\in A,b\in B\), (1) gives
\[
      G_i(a,b,z,w)^2=G_j(a,b,z,w)^2
          \quad\bmod\ g(z)+g(w)-C,\qquad C=H-g(a)-g(b).              \tag{2}
\]
Call the cell good if \(C\ne0\). Then the binary cubic is
irreducible over \(\mathbb C\): a factorization would give a line,
whose direction is a root of the leading binary form; the quadratic
coefficient forces zero intercept, and then the constant forces
\(C=0\). There is a good cell in every row.

Suppose the complementary homogeneous cubic class of \(G_i\)
in \(z,w\) modulo \(z^3+w^3\) is nonzero. It is independent of
\(a,b\). Thus the sign \(G_i=\epsilon G_j\) in (2) on good cells is
the **same** for every good cell, by these highest complementary
coefficients. Subtract a constant times the full ambient equation
from \(G_i-\epsilon G_j\) to obtain a representative \(D\) of
total degree at most three with complementary degree at most two.
It vanishes identically in \(z,w\) on each good cell.

We need the coefficients of positive complementary degree to vanish
as polynomials in \(x,y\). They have total degree at most two there.
Here is the precise interpolation point.

* If \(|B|=6\), each row has at least three good entries. Every
  such coefficient vanishes identically in \(y\) on each of at
  least four rows, hence is zero.
* If \(|A|=|B|=4\), each row has at least two good entries. Indeed
  three distinct roots of a common \(g(b)=d\) among the four
  roots of a rational quartic would form the unique such triple.
  Galois would preserve it and hence fix the remaining root,
  excluded by the rational-branch payment. Consider a degree-at-most-two
  coefficient \(V=c y^2+\ell(x)y+q(x)\), \(\deg\ell\le1\), zero on all
  good cells. If \(c=0\), two per row suffice. Otherwise there are
  exactly two good and two bad entries in every row. The bad pair
  is a complete two-element fibre of \(g\) on \(B\). At least two
  different bad pairs occur since \(g\) cannot be constant on
  four distinct \(a\)'s. They are disjoint and exhaust \(B\).
  Two rows have the same good pair, so Vieta makes the affine
  \(\ell\) constant. The two good pairs therefore have the same
  sum \(s\). Each is also a bad pair on another row, so each has
  product \(s^2+\kappa\), by the cubic difference formula. The pairs
  would be identical, a contradiction.

Thus \(D\) depends on \(x,y\) only. In the score ring,
\(D(G_i+\epsilon G_j)=\Delta_i(x)L_i^2-\Delta_j(y)L_j^2\).
The right side has complementary degree at most two, but the signed
sum has nonzero complementary top modulo \(z^3+w^3\). Therefore
\(D=0\): one may simply use the normal form monic in \(w^3\).
This bypasses any assumption on signs on the singular \(C=0\)
fibres. Now \(\Delta_i(x)L_i^2=\Delta_j(y)L_j^2\) in the score ring. The
difference has complementary degree at most two and is therefore
zero as a polynomial; distinct independent squarefree factors in
\(x,y\) prohibit this. This proves the grid claim. No Cartesian
interpolation of a cubic on the good cells alone was used.

## 2. Simple poles eliminate the ramified alternative

Suppose a doubled head \(r\) is ramified at infinity. For any
other doubled \(i\), at least two *distinct* remaining coordinate
triples lie in \(S_i=0\) on \(E_i\): use the grid claim for each
other unramified doubled head; if there are just three doubled
heads, the undoubled slot \(u\) has \(v_u\ge2\), so \(X_u^2\)
divides the infinity section of \(P\) and its triple contributes
as well. Neither chosen coordinate is \(r\). These triples are
disjoint and \(X_r\ne0\) at their six points. Not all six zeros
can be multiple in the degree-nine boundary. At a simple one the
ninth curve has a simple pole of \(x_r\), impossible by its
nonconstant map to the ramified quadratic base. This leaves
only unramified doubled heads.

For each such \(i\) the grid claim and, when needed, the same
fixed \(X_u^2\) supply **all three** coordinate triples. Their
nine simple points exhaust the boundary:
\[
                  S_i\ \propto\ \prod_{j\ne i} X_j.                  \tag{3}
\]

## 3. No leading anti-invariant term survives

Let \(G_{i,3}\) denote the top cubic section in (1). The leading
degree-six contribution of the anti-invariant square, if present,
is \(X_i^4\ell_i^2\) for a linear form \(\ell_i\), absorbing the
leading scalar. This includes degree-six discriminant, where
\(\ell_i\) is proportional to \(X_i\). Allow \(\ell_i=0\).
Fix another doubled \(j\) and restrict to \(E_j\). Put
\(a=X_i,b=X_k,c=X_l\) in its three coordinates. By (3),
\(G_{i,3}|_{E_j}\) vanishes on the three reduced zeros of \(a\);
its quotient by \(a\) is a quadratic section \(Q\). From (1) and
(3) for \(j\), after division by \(a^2\),
\[
                  Q^2-\gamma b^2c^2=a^2\ell^2,\qquad
          a^3+b^3+c^3=0,\quad \gamma\ne0,\quad \ell=\ell_i|_{E_j}.  \tag{4}
\]
At \(a=0,b=1\), \(c^3=-1\), \(Q\) is nonzero and \(c\) has no
linear variation with \(a\). Differentiating (4) shows that the
coefficients of \(ab,ac\) in \(Q\) are zero. Write
\(Q=Aa^2+q(b,c)\), \(\ell=sa+B(b,c)\) with \(B\) linear.
Reduce modulo \(a^3=-b^3-c^3\). The coefficients of \(a,a^2\)
give \(A^2=s^2,\ 2Aq=B^2\). If \(A\ne0\), then
\(|B(1,c)|\) is constant on the three complex roots \(c^3=-1\),
since \(q(1,c)^2=\gamma c^2\). For a linear polynomial this
forces either its constant or its linear coefficient to vanish
(expand the squared absolute values on the three equally spaced
points). Neither a nonzero constant nor a pure linear monomial
can have fourth powers proportional to \(c^2\) there. Hence
\(A=0\), and \(s=B=0\).

For each doubled \(i\) there are at least two other doubled \(j\)'s.
A linear section \(\ell_i\) vanishing on both corresponding
coordinate plane cubics is zero. Thus every anti square in (1)
has degree below six, hence exactly four with \(L_i\) a nonzero
constant and \(\deg\Delta_i=4\). Choose the signs of the \(G_i\)
so their leading cubic sections agree, say with \(S\), since their
squares are all \(P_6\) on the integral Fermat surface. Comparing
the affine norms for \(i,j\), the top term of
\((G_i+G_j)(G_i-G_j)\) forces
\[
                       S\mid c_iX_i^4-c_jX_j^4,\qquad c_i c_j\ne0
\]
in the graded Fermat ring. Using three different doubled heads,
the common zero locus of two such differences on \({\cal F}\)
is finite: the three raw ratios are fixed up to finitely many
choices, then the Fermat equation fixes the remaining coordinate
up to a cube root. This cannot contain a cubic section divisor.
The contradiction completes the two stated strata.
