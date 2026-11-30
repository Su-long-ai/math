# Nonsplit true length C4s and fixed-column quadratic fields

This takes the next step in the high-codegree branch
after the [split length-class deletion](pinned-length-codegree-dichotomy-and-split-c4.md).
It provides a genuine positive 18-distinct-root \(C_4\)
with **all four** ratio squareclasses different, and gives
fixed-column quadratic residue and norm constraints on
the actual arithmetic. A short menu of the corresponding
column fields is itself a target-scale removal. There is
no uniform effective prime-distribution argument here for
many unconstrained large conductor fields.

## 1. Exact restrictions at a genuine column

Use pure cubes on the actual pinned \((p,q,z_A,z_B,i)\)
depth-two graph, with \(D=z_B^3-z_A^3\ne0\) and
\(C=D/q^2\). Write actual normalized signed lengths
\(a=h_A/q^2,\ b=h_B/q^2\) and the real positive chord
centres \(S_A,S_B\). Then
\[
 3a S_A^2-3b S_B^2=N_b(a),\quad
 N_b(a)=K_b-q^4a^3,\quad K_b=4C+q^4b^3.
\]
Here \(q\) is a regular native prime, so \(v_q(C)\in\{0,1\}\)
and \(K_b\ne0\); the genuine coupled norm level \(N_b(a)\)
is also nonzero. Put \(\Delta_b=bK_b\), a signed integer.
For an odd prime \(\ell\mid a\) away from \(6 q bK_b\),
reduction of this **actual** norm gives
\[
                  \left(\frac{-3\Delta_b}{\ell}\right)=1 .
\]
Indeed \(-3bS_B^2=K_b\) modulo \(\ell\), a nonzero
quadratic residue test for that fixed column.

There is another restriction on the moving norm. If
\(\ell\mid N_b(a)\) away from \(6q a b K_b\), the true
\(q^4 a^3\equiv K_b\bmod\ell\) gives
\((ab/\ell)=(bK_b/\ell)\). Thus if \(\ell\) is nonsplit in
the **fixed** quadratic field \(\mathbb Q(\sqrt{\Delta_b})\),
the actual equation forces both centers divisible by
\(\ell\), and removing the resulting square factor and
iterating gives \(v_\ell(N_b(a))\) even. This is a parity
condition at every such prime, not merely a root modulo
one independent modulus. For two distinct actual signed
columns \(b_1,b_2\), their two moving norm values can
share a prime only if that prime divides
\(q^4(b_1^3-b_2^3)\) (and the same follows for their
common prime power). This follows by subtraction; no
independence of Frobenius values in the two fields is
inferred.

## 2. Divisor-thin field fibres, and many fields if high degree survives

At one fixed true \((z_A,z_B,q)\), assign a prescribed signed
rational squareclass \(\Delta_b\).
Since \(\gcd(|b|,|K_b|)\mid4C\), the decomposition
\(b=d_1 u^2,\ K_b=d_2 v^2\) into signed squarefree parts is
known up to only \(M^\eta\) allocations of prime factors.
Outside \(4C\), a prime can enter at most one radical, and
its parity therefore attaches to the supplied class;
at the primes of \(4C\) there are only boundedly many
parity allocations per prime. Signs add a fixed factor.
For each allocation the exact equation is
\[
              d_2 v^2-q^4 d_1^3(u^3)^2=4C\ne0 .
\]
It is a nonzero polynomial-height binary norm
in the actual integers \(v,u^3\).
The uniform nonzero binary norm estimate (including
the split and indefinite cases) leaves only \(M^\eta\)
possibilities for \(b\). This proof is for pure cubes;
inserting an arbitrary linear coefficient gives an
additional term proportional to \(u^2\) and does not
have the same norm argument.

For a \(J\)-menu of actual column fields after the ordered
\(z\)-pair and its \(q\), there are therefore only
\(M^\eta J\) possible \(b\)'s. Each may have up to
\(O(M/Q^2)\) actual normalized \(a\)'s, and the true
nonzero coupled binary norm completes the centers.
The native \(p\) is charged after the real roots. Thus
the global genuine count is
\[
                      O(M^\eta J n^2 M/Q^2),
\]
below the actual six-root extraction if
\(J\le n^{\delta-a_{\rm exp}-\xi}\) with a fixed margin
(\(P=n^{a_{\rm exp}}\) in the original notation).
This is a column-field menu, not the previous ratio
squareclass menu \(a/b\). If both sides have supplied
short field menus, the same independent fibre test
pays their product rather than an ambient length factor.
The opposite side uses the sign-reflected \(C\).

In particular a vertex with \(n^\gamma\) genuinely distinct
neighbour lengths must see \(n^{\gamma-o(1)}\) different
signed classes \(\Delta_b\); the resulting classes have
binary rank \(\gg_\gamma\log n\).
This is a real dispersion statement. It does not by itself
give a polynomial sieve saving: the fields may have very
large conductors compared with the available range of
actual prime divisors of \(a\). The local signs in §1
are not being treated as independent uniformly in this
short prime range.

## 3. An actual regular nonsplit four-cycle

There is a genuine length \(C_4\) for \(p=5,q=103\) with
18 positive distinct roots, four distinct exact \(X\)
scores, both original \(p\)- and \(q\)-row separations,
and nonzero actual cubic rectangle defect. Its four
\(a/b\) squareclasses are \(561,4609,51,419\), all distinct.

Use the genuine unscaled \(z_A=4,z_B=21222\),
\(C=(z_B^3-z_A^3)/q^2=900916376\),
and normalized lengths \(a\in\{11,16\},\
b\in\{204,419\}\). For each edge solve the four rational
conics
\[
 x^2-a b y^2=3a(4C-q^4(a^3-b^3)),\qquad
                     S_A=x/(3a),\quad S_B=y/3 .
\]
The exact seeds \((x,y)=(x_0/d_0,y_0/d_0)\) and line
slopes \(m\) in ordered lexicographic edge order are
\[
\begin{array}{c|c|c}
(a,b)&(x_0,y_0;d_0)&m\\
(11,204)&(1427707182,3029865;8)&12875/373376\\
(11,419)&(656380549,5848025;1)&12875/669501\\
(16,204)&(1050529776,18001990;1)&27501/1545005\\
(16,419)&(4014481068,30365484;5)&721/46672.
\end{array}
\]
For each line \(y-y_{\rm seed}=m(x-x_{\rm seed})\),
the second point is exact by the quadratic factor
\(x-x_{\rm seed}=2(ab\,y_{\rm seed}m-x_{\rm seed})/(1-abm^2)\).
Reconstruct actual chord roots
\((S_A\pm aq^2)/2,(S_B\pm bq^2)/2\).
Their common scaling denominator is
\(73360805872325241810883307780700872948688\),
coprime to \(5\cdot103\). Scale both \(z\)'s and all chord
roots by this same integer. This changes actual scores
by its cube and preserves both genuine prime assignments
and every ratio squareclass. The
[exact nonsplit regression](../experiments/pinned_nonsplit_c4_and_fields_checks.py)
verifies all of the stated properties and the actual
nonzero defect after scaling.

The physical height is large (about \(1.17\cdot10^{48}\)
for this fixed prime pair), so this is a no-local-implication
example, **not** a critical-height high-codegree counterexample.
It prevents replacing the high-codegree branch by an
automatic split law, or by a blanket score-rectangle
balance, after the earlier same-class deletion.
