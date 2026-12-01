# High score valuation pays the fixed ramified sheared chart

Let \(A\subset[-M,M]\) have size \(n\) (a fixed finite set of
sign choices has no effect). Consider a genuine common
degree-nine large-centroid pure score curve for two distinct
actual signed triples. Its sole pole has orders \((6,8,9)\)
for the ordinary coordinates \(s=X+Y,z=Z,t=X-Y\). The
actual score is \(L=X^3+Y^3+Z^3\ne0\). The two triples
match coordinatewise modulo \(p^2\) at a prime \(p\asymp Q\)
and their signed roots are \(p\)-units.

For any fixed integer \(e\ge1\), the contribution with
\(p^e\mid L\) is bounded by
\[
 O_\eta\!\left(M^\eta n^2 Q
                 (1+M/Q^e)(1+M/Q^2)^{1/9}\right)
      + O_\eta(M^\eta n^3).                         \tag{1}
\]
The second term incorporates the usual first-triple incidence
exceptional set. In particular for \(Q\asymp M^{1/4}\), the
contribution with \(v_p(L)\ge4\) is
\[
                      O_\eta\!\left(M^\eta(n^3+n^2 M^{11/36})\right),
\]
which is \(O_\eta(M^\eta n^3)\) whenever \(n\ge M^{11/36}\).
There is no small-height assumption or reduction hypothesis
on the chart.

**Truthful source selection.** Choose \(p\) in the band and two
actual signed roots \(X,Y\). The third root must solve
\[
                     Z^3\equiv-X^3-Y^3\pmod{p^e}.
\]
At \(p>3\), there are at most three unit classes modulo \(p\),
and each has a unique lift modulo \(p^e\) by its unit derivative.
Each interval of length \(O(M)\) thus has \(O(1+M/p^e)\)
possible third roots. Summing the \(O(Q)\) primes and the
\(O(n^2)\) actual choices gives the first count in (1), before
choosing a partner. It is an upper bound without any assumption
about the distribution of \(A\) in congruence cells.

At a nonexceptional source choose one of the boundedly many
genuine shared curves from the
[one-place incidence argument](one-place-elliptic-triple-incidence.md).
Sources in its proper bounded-degree exceptional locus number
\(O(n^2)\); elementary fixed-score bounds give \(M^\eta n\)
partners per source. Prime multiplicity for a distinct actual
pair costs at most a divisor bound from a nonzero actual
coordinate gap. This gives the second term in (1).

**Fixed cell counting without good reduction.** On the
normalization, the two functions \(z,t\) have degrees 8 and
9 as maps to the projective line. The degree of the function
field inclusion \(\mathbb Q(z,t)\subset\mathbb Q(C)\) divides
both of these degrees, so is one. The map \([1:z:t]\) on
the normalization is therefore birational onto a plane
curve of degree nine: its basepoint-free line bundle is
\(\mathcal O(9O)\), because the unique pole of \(t\) has
order exactly nine. The argument works geometrically as
well, so the image is absolutely irreducible. Every affine
\((z,t)\) point has at most three lifts to the actual \(s\),
by the cubic score equation.

For a fixed true source and \(p\), transform
\[
                  z'=z_{\rm source}+p^2 V,\qquad
                  t'=t_{\rm source}+p^2 W .
\]
The partner digits \(V,W\) are integral in a square of side
\(O(1+M/p^2)\). The affine change preserves degree nine and
absolute irreducibility of the projected curve. Apply the
coefficient-uniform [Bombieri–Pila bound, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf):
an absolutely irreducible plane curve of fixed degree \(d\)
in an integer square of side \(H\) has \(O_{d,\eta}(H^{1/d+\eta})\)
integral points. Thus the cost per chosen source, prime and
chart is \(O_\eta(M^\eta(1+M/p^2)^{1/9})\) including
the bounded physical lifts. Combining the two counts proves (1).

At \(Q\asymp M^{1/4}\), \(e\ge4\), the partner exponent is
\(1/18\), and the source prime exponent is \(1/4\); their sum
is \(11/36\). At \(e=3\), the same unweighted budget alone
would give \(M^{5/9}n^2\), leaving a loss \(M^{1/18}\) at
critical \(n\asymp M^{1/2}\). For above-critical primes
\(M^{11/40}\ll Q\ll M^{1/3}\), it closes \(e=3\) at that
density: the exponent factor is
\(M^{10/9}Q^{-20/9}\ll M^{1/2}\).
There is no claim here for the genuine \(e=1,2,3\) critical
ramified remainder.
