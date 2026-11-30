# Absolute score-residue exclusivity for one true opposite chord

In the [affine record setup](extremal-affine-long-primitive-reduction.md),
let \(T\ge n^{5+\delta}\), \(n\ge M^\sigma\), and impose
a primitive height gain exponent \(\epsilon_0>0\) as in
that note. Work on one injective, nonzero-sign piece of the
**centered odd score**
\[
             G(w)=w^3+k w,\qquad G(w(x))=C f(x)+D .
\]
Here \(f\) is the original primitive integral score polynomial,
\(w(x)\) is the integral affine coordinate from depression,
and \(C,D,k\) have polynomial height with \(C\ne0\).
The exact eight-term equality and eighth norm are unchanged
by the common nonzero scaling and constant shift of scores.
For each marked modulus below require \((g,C)=1\).
This matters for the coarse residue-row height bound.
It is harmless for the four marked large-prime bands:
only boundedly many primes in a fixed polynomial-size band
divide the fixed polynomial-height integer \(C\).

At any \(g\ge G_0=M^\rho\), two scores have equal absolute
residue if they are congruent up to a single sign modulo
\(g\). The following are both \(O(T M^{-c})\) subcounts for
fixed positive \(\rho,\sigma,\delta,\epsilon_0\), with \(c>0\):
1. three specified distinct root slots in one absolute
   score-residue row, with arbitrary original signs;
2. a genuine opposite-sign pair with equal ordinary score
   residue, and a disjoint pair with equal **absolute**
   score residue modulo the same \(g\), regardless of the
   second pair's original signs.

The estimates concern honest polynomial scores, not just
a signed finite-field sequence. In particular, after the
record prunes, a marked growing prime \(q\) may pick out
only its designated pair even **up to sign of scores**
among all 28 unordered pairs of actual roots.

## 1. Orbit incidence and local height

For fixed \(g\), index the two-element residue orbits
\(\mathcal O=\{\gamma,-\gamma\}\) (occasionally singletons).
Let \(m_{\mathcal O}=|A_{\mathcal O}|\) be their actual
populations and \(F_\gamma\) the phase of the separate
ordinary row. We use the true centered scores as frequencies.
Only orbits with \(m_{\mathcal O}\ge2\) are active.
Every pair of distinct roots in such an orbit charges a
divisor of one of its nonzero, polynomial-height integers
\(G(w(x))-G(w(y))\) or \(G(w(x))+G(w(y))\).
The first is nonzero by injectivity, the second by the
one-sign choice. Therefore
\[
 \sum_{g,\mathcal O}m_{\mathcal O}^2\ll_\eta M^\eta n^2.
 \tag{1}
\]
For a given ordinary row of \(G\bmod g\), the relation to
\(f\) and \((g,C)=1\) yield a single primitive \(f\)-row.
The [coarse root lemma](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes)
covers it in subpower-many true progressions in the
**original** root coordinate \(x\) with pitch \(\ge g^{1/3}\).
Thus the affine record bound applied to that root set, and
Minkowski, give
\[
       \|F_\gamma\|_8^8\ll_{\eta,\epsilon_0}
        M^\eta(T/n^5)G_0^{-\epsilon_0/3}|A_{g,\gamma}|^5
\]
for \(g\ge G_0\) (take \(G_0\le M^3\)); the phases are
unchanged in norm by the score rescale. For a fixed dyadic
orbit size \(m_{\mathcal O}\asymp K\), define
\[
   Z_{g,\mathcal O}=|F_\gamma|^2+|F_{-\gamma}|^2,\qquad
   Z_{g,K}=\sum_{\mathcal O}Z_{g,\mathcal O},
\]
counting a singleton just once. **Each term uses a
separate ordinary row before taking a squared absolute
value**. Replacing it by \(|F_\gamma+F_{-\gamma}|^2\)
would introduce genuine non-\(g\)-divisible nonzero
frequencies and is not allowed in the norm arguments.

As before, local Hölder with the exact incidence (1)
gives
\[
 \sum_g\|Z_{g,K}\|_4^4\ll M^\eta T G_0^{-\epsilon_0/3}.
 \tag{2}
\]
Indeed \((\sum_\gamma |A_{g,\gamma}|^{5/4})^4
 \le n^3\sum_\gamma |A_{g,\gamma}|^2\)
for the separate selected ordinary rows, with the sum
of squares bounded by that of the orbits.

## 2. Overlapping absolute matches

For the light orbit case \(K\le n^{3/10}\), count only
actual triples of distinct roots. Their raw number is
\(O(M^\eta K n^2)\) by (1). For a specified scalar subtotal
\(t=\sum_{i=1}^3\varepsilon_iG(w_i)\), write each
\(G(w_i)\equiv\eta_i\gamma\bmod g\), with
\(\eta_i\in\{-1,1\}\). Pick an actual anchor \(a\) so
that the other two \(\varepsilon\)-signs match.
Then
\[
        g\mid t-r\eta_a G(w_a),
               \qquad r=\sum_i\varepsilon_i\eta_i\ne0 .
\]
The integer \(r\) is odd. For the nonzero target there
are divisor-many labels \(g\); the remaining fixed
same-sign binary sum has divisor-many completions by
the odd cubic factorization, with the sum itself nonzero
on the chosen piece. For each sign pattern in the zero
target there is at most one actual anchor; complete the
same binary sum and recover \(g\) from a nonzero signed
score difference of two true distinct roots in that orbit.
As in the [ordinary overlap proof](record-overlapping-primitivity.md#1-light-rows),
this provides \(L^{8/3}\) bound \(M^\eta K^{5/8}n^{13/8}\)
and gives a power saving against \(T\).

For heavy \(K\), enlarge the actual triples to all triples
in an orbit with their specified signs, a nonnegative
coefficient enlargement. Its phase \(V\) satisfies
\[
 |V|^2\ll ZW,\qquad
 Z=\sum_{g,\mathcal O} Z_{g,\mathcal O},\qquad
 W=\sum_{g,\mathcal O} Z_{g,\mathcal O}^{\,2}.
\]
Use the triangle inequality within an orbit, then
\((a+b)^3\ll (a^2+b^2)^{3/2}\) and Cauchy over the
orbits and \(g\). Both displayed even phases have
\(g\mid t\) on each constituent's nonzero coefficients.
The constant coefficient of \(Z\) is \(O(M^\eta n^2/K)\);
its other coefficients are bounded by a divisor factor
times those of \(|F_A|^2\). The constant coefficient of
\(W\) is \(O(M^\eta n^2)\), since
\(\int Z_{g,\mathcal O}^2\ll\sum_{\gamma\in\mathcal O}
\int|F_\gamma|^4\ll M^\eta m_{\mathcal O}^2\).
Its nonconstant squared norm is bounded by a divisor
factor times
\[
 \sum_g\left\|\sum_{\mathcal O}Z_{g,\mathcal O}^2\right\|_2^2
 \ll M^\eta(T/n^5)G_0^{-\epsilon_0/3}
          \sum_g\left(\sum_\mathcal O m_\mathcal O^{5/2}\right)^2
 \ll M^\eta T G_0^{-\epsilon_0/3}(K/n)^2 .
\]
In the last step use \(\sum_\mathcal O m_\mathcal O^2\ll nK\)
for each \(g\), and (1). Equations (3)–(5) of the ordinary
overlap proof now apply with these same bounds on \(Z,W\).
For \(K\ge n^{3/10}\) they yield the required fixed saving.
There is no sum over untested signs varying per prime;
one relative sign pattern is fixed for each witnessed \(g\).

## 3. Disjoint absolute mate of a true opposite chord

Use dyadic orbit sizes \(K,L\) for the true opposite
pair and the second pair respectively. If both are
\(\le n^{1/2}\), their raw marked quartet count is
\(O(M^\eta n^3\min(K,L))\), from (1) and the bound \(nK\)
on one \(g\)'s raw pair count in the \(K\)-class.
Let \(t\) be the exact signed score subtotal of these four
roots. The first pair vanishes modulo \(g\). Orient the
second pair as \(z,w\), and abbreviate its two centered
scores as \(G_z,G_w\), with \(G_w\equiv\eta G_z\). Its modulo-\(g\) signed sum
is \((\varepsilon_z+\eta\varepsilon_w)G_z\).
If this coefficient is \(2\) or \(-2\), the
[one-anchor mixed-sign proof](record-mixed-sign-disjoint-primitivity.md#light-at-both-rows)
gives an exact \(t\)-fibre bound \(O(M^\eta nL)\):
recover \(g\) from the nonzero anchor-shifted \(t\), then
choose its mate inside the prescribed orbit and complete
the true opposite difference. On the exceptional shifted
zero, there is at most one anchor, and one chooses its
mate freely and then recovers \(g\) from their own
nonzero signed score difference.

If the coefficient is zero, both pairs' subtotals vanish
modulo \(g\), so \(g\mid t\). At \(t\ne0\), choose a divisor
\(g\), one actual pair in \(O(n\min(K,L))\) ways, then
complete the remaining prescribed binary score. A zero
binary score gives no admissible pair: opposite signs
would force a repeated score, and equal signs cannot
cancel on this piece. At \(t=0\), instead choose the
genuine opposite pair freely, recover \(g\) from its
actual nonzero difference, and complete the prescribed
other score, at \(O(M^\eta n^2)\) total cost.
In all cases the nonzero squared norm of the actual
marked quartet profile is \(O(M^\eta n^5)\), and its
zero coefficient contributes at most \(O(M^\eta n^4)\)
to that squared norm. Cauchy against the remaining
four-root phase saves a fixed power of \(T\).

When \(\max(K,L)\ge n^{1/2}\), the pointwise absolute
majorant of the enlarged pair phases is a bounded
multiple of \(\sum_g Z_{g,K}Z_{g,L}\): for opposite
ordinary rows use \(2|F_\gamma F_{-\gamma}|\le
|F_\gamma|^2+|F_{-\gamma}|^2\).
Then (2), genuine \(g\mid t\) frequency support, and the
constant-coefficient proof of
[the ordinary mixed cut](record-mixed-sign-disjoint-primitivity.md#at-least-one-heavy-row)
apply without changing exponents. In particular the
two-zero term is \(O(M^\eta n^3/\max(K,L))\) by (1),
and two nonzero binary frequencies contribute
\(O(M^\eta n^2)\). This clears the heavy part. Summing
the dyadic classes and finite choices of signs proves
both assertions.

## Scope for the four exclusive axes

If an actual opposite-signed pair has the ordinary
crossed length divisible by the marked \(q\), then
its true affine-root gap and hence its centered score
difference vanish modulo \(q\), excluding the
boundedly many bad normalization primes. An overlapping
absolute equality with any third root would produce an
excluded triple; a disjoint absolute equality with any
other pair is excluded by Section 3. Therefore only
the designated pair can share its absolute score class
or any other absolute score class modulo that marked
prime. For any depressed cubic,
\(w_i^2\equiv w_j^2\bmod q\) would imply
\(G(w_i)\equiv\pm G(w_j)\bmod q\), so this also prevents
every other **squared depressed-root** coincidence.
The converse need not hold for general \(k\); for pure
cubes at inert \(q\) it does, by the cube permutation.
There is no assertion about arbitrary disjoint pairs
when neither is the true opposite chord, or about
squares modulo composite \(g\) whose signs can switch
between prime factors.

The [genuine four-exclusive pair](genuine-four-exclusive-open-pair.md)
already realizes pointwise this stronger local exclusion:
its finite coefficient tests explicitly keep all other
squared classes distinct at the four labels. The
stronger pruning is a genuine consequence for the
record mass, not a contradiction to that pointwise
construction and not an upper on the generic exact
both-open paired mean.
