# Eight-divisor heavy-derivative carrier barrier: every rich exact lift must remain fully coupled at all eight divisor boundaries

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** integration theorem / strongest current obstruction for the two-center eight-divisor P0.  It uses the proved private-prime support theorem on the same aligned physical family.  The native-q derivative identities remain modular and are **not** promoted to characteristic-zero equations.

The current one-port heavy-derivative route reaches the aligned two-center
family of C01:

* four exact scores
  \[
  S,\ S+U,\ S+V,\ S+U+V;
  \]
* eight transformed binary pair sums
  \[
  \sigma_1,\ldots,\sigma_8;
  \]
* outside one fixed polynomial-height mask \(D_*\), the eight coordinates
  have pairwise disjoint prime support inside every base;
* two distinct physical center states impose the same fixed native-q
  derivative value on the two translated horizontal edges.

The unresolved step is to turn the modular derivative conditions into a
paid characteristic-zero carrier or a strict incidence saving.

A support-integration theorem,
\`support-native-eight-divisor-private-prime-support.md\`,
already gives a strong obstruction on **any prospective exact carrier**
inside precisely this aligned family.  This note records the consequence in
the current P0 language.

## 1. Exact divisor-coordinate family

Let the eight fixed offsets be
\[
c_i=r-\epsilon h,
\qquad
r\in\{0,U,V,U+V\},
\quad
\epsilon\in\{0,1\}.
\tag{1}
\]

For one base score \(S\), let
\[
\sigma_i\ne0
\]
be the transformed sum of the corresponding binary root pair and \(D_i\)
its transformed gap.

With
\[
\Lambda(T)=AT+B_0,
\]
the exact binary identity is
\[
\boxed{
4\Lambda(S+c_i)
=
\sigma_i^3+4\kappa\sigma_i+3\sigma_iD_i^2.
}
\tag{2}
\]

Put
\[
D_*
=
|A|\prod_{i<j}|c_i-c_j|
\]
times any fixed polynomial-height masks already present in the supplier.

For every base,
\[
\boxed{
\ell\nmid D_*,
\quad
\ell\mid\sigma_i
\Longrightarrow
\ell\nmid\sigma_j
\quad(j\ne i).
}
\tag{3}
\]

The exact base-score set \(\mathcal S\) inherited from the canonical CRT
carrier has
\[
|\mathcal S|=K^{1-o(1)},
\qquad
|\mathcal S-\mathcal S|=K^{1+o(1)}.
\tag{4}
\]

## 2. No one divisor magnitude can carry a large part of the family

For fixed \(i\) and fixed nonzero integer \(b\), the support theorem proves
\[
\boxed{
\#\{S\in\mathcal S:\sigma_i(S)=b\}
\le
K^{1/2+o(1)}M^{o(1)}.
}
\tag{5}
\]

The same holds with \(|\sigma_i|=b\).

The proof is characteristic-zero and uses (2) at two distinct base scores:
for fixed \(\sigma_i=b\),
\[
(D_i-D_i')(D_i+D_i')
=
\frac{4A(S-S')}{3b}.
\tag{6}
\]
One nonzero exact score difference has only divisor-many factorizations.

Therefore a power-rich derivative fibre cannot be explained by freezing any
single divisor coordinate, even though the native derivative itself is
only modular.

## 3. Optional p-clean supplier strengthens fixed-coordinate fibres to subpower

The same upstream theorem shows that at the **initial** first-bank sampling
one may add the transformed signed raw partition
\[
\{\pm(3ax+b)\}
\]
at subpower cost and rerun the whole downstream supplier.

On this compatible source, every relevant binary pair is transformed-raw
p-clean.  For fixed index \(i\),

* the p-row fixes \(S+c_i\bmod p\);
* \(\sigma_i\bmod p\) and (2) determine \(D_i^2\bmod p\);
* hence the unordered transformed root pair modulo p is fixed;
* transformed raw p-injectivity recovers the actual pair.

Thus
\[
\boxed{
\sigma_i\bmod p
\text{ is injective on the base scores.}
}
\tag{7}
\]

In particular, on this optional rerun,
\[
\boxed{
\#\{S:\sigma_i=b\}\le M^{o(1)}
}
\tag{8}
\]
for signed \(b\), and at most twice this for \(|b|\).

This refinement is legal only when chosen at the original supplier stage;
it is not imposed after selecting the heavy derivative.

## 4. Every coordinate has a new private outside-mask prime on a near-full family

Let \(Q\) be any pregiven polynomial-height integer mask containing \(D_*\).

An integer \(|b|\ll M\) supported only on primes dividing \(Q\) belongs to a
set of size \(M^{o(1)}\), by the Rankin smooth-support estimate.

Combining with (5), for each coordinate \(i\), bases whose
\(\sigma_i\) has no prime outside \(Q\) number only
\[
K^{1/2+o(1)}M^{o(1)}.
\tag{9}
\]

Therefore after deleting a power-small part, **all eight coordinates
simultaneously** have a prime outside the pregiven mask, and by (3) that
prime is private within its block.

This is stronger than pairwise coprimality: every active coordinate has a
witness prime that no other coordinate of the same base sees.

## 5. Whole-block valuation rank

For each \(S\), let
\[
w_i(S)
\]
be the outside-\(D_*\) prime-valuation vector of \(|\sigma_i(S)|\).

The support theorem proves that one can select
\[
\boxed{
t\gg\frac{\log K}{\log\log M}
}
\tag{10}
\]
actual bases such that all
\[
8t
\]
vectors
\[
w_i(S_j),
\qquad
1\le i\le8,\ 1\le j\le t,
\]
are linearly independent over \(\mathbf Q\).

Equivalently, the selected physical eight-divisor blocks carry
\[
\boxed{
\gg\frac{\log K}{\log\log M}
}
\]
independent full multiplicative directions.

A bounded-coefficient version gives
\[
t\gg_B\log K
\]
blocks with no nontrivial multiplicative relation whose coefficients lie in
a prescribed fixed box \([-B,B]\).

So a rich exact carrier cannot secretly reduce the eight divisors to a
bounded-rank multiplicative torus.

## 6. Direct carrier test

Let
\[
F(S,\sigma_1,\ldots,\sigma_8)
\in
\mathbf Q[S,\sigma_1,\ldots,\sigma_8]
\]
have bounded degree and polynomial-height coefficients.

Fix one coordinate \(i\).  Divide from all terms of \(F\) their greatest
common monomial power of \(\sigma_i\); call the quotient \(F_i\).

At a prime outside \(D_*\) dividing \(\sigma_i\), equation (2) gives
\[
S\equiv s_i:=-B_0/A-c_i\pmod\ell,
\tag{11}
\]
while every \(\sigma_j,\ j\ne i\), is an \(\ell\)-unit.

Suppose the boundary specialization
\[
\boxed{
F_i(
s_i,
\sigma_1,\ldots,\sigma_{i-1},0,
\sigma_{i+1},\ldots,\sigma_8)
}
\tag{12}
\]
is one nonzero monomial in the remaining coordinates (a nonzero constant is
allowed).

Then at a private outside-mask prime of \(\sigma_i\), the specialization is
a unit and \(F_i\) cannot vanish.

The only bases on which \(F=0\) can survive are those missing such a private
prime.  Hence
\[
\boxed{
\#\{S\in\mathcal S:F(S,\boldsymbol\sigma(S))=0\}
\le
K^{1/2+o(1)}M^{o(1)}.
}
\tag{13}
\]

The same conclusion holds for a subpower menu of such carrier equations.

## 7. Consequence: a power-rich exact carrier must be fully coupled

Suppose a bounded-degree polynomial-height exact carrier
\[
F(S,\boldsymbol\sigma)=0
\tag{14}
\]
contains
\[
K^{1-o(1)}
\]
bases of the heavy-derivative family.

Then for **every** divisor coordinate \(i\), after stripping the common
power of \(\sigma_i\), the boundary specialization (12) must fail the
single-monomial test.

Therefore for every \(i\), at least one of the following holds:

1. the specialization (12) vanishes identically;
2. it contains at least two distinct monomials in the other seven
   coordinates.

Thus:
\[
\boxed{
\text{every rich exact carrier is genuinely coupled across every one of
the eight divisor boundaries.}
}
\tag{15}
\]

In particular the following cannot support a near-full family:

* a monomial relation among the divisor coordinates;
* a fixed rational product/quotient of a bounded subset of the divisors;
* a torus translate with one coordinate solved multiplicatively from the
  others;
* a bounded menu of such relations;
* any polynomial eliminant having a monomial nonzero boundary at one
  divisor coordinate.

This eliminates the simplest exact lifts of the modular heavy-derivative
equations.

## 8. What this does not prove

The native-q derivative equations remain congruences/rational identities in
\(\mathbf F_q\).

A private prime
\[
\ell\mid\sigma_i
\]
is unrelated to the native q.

Therefore one must **not** take the rational formula defining the native
derivative, clear denominators over \(\mathbf Z\), and assert that its
numerator vanishes exactly.

The private-prime test applies only after an independently justified
characteristic-zero carrier
\[
F=0
\]
has been produced.

So (15) is a carrier obstruction, not an exactification theorem for the
modular derivative.

## 9. Updated eight-divisor P0

The remaining elimination is now much narrower.

A successful proof may proceed by either route.

### A. Exactification

Obtain, from several genuinely independent physical moduli or an integer
carry identity, one bounded-degree exact carrier for the two-center
derivative system.  Then immediately test its eight boundary specializations
using (12).

Any carrier with a monomial boundary is power-small by (13).

### B. Direct modular incidence

Avoid exactification and prove a fixed-power upper directly for the native-q
derivative equations on the small-difference eight-divisor sample.

Such an argument must exploit more than the abstract finite-field equations:
it has available the characteristic-zero facts (3)--(4), the private-prime
supply, and the valuation-rank conclusion (10).

The only potentially rich exact escape is a **fully coupled**
eight-coordinate carrier satisfying (15).

That is the strongest current arithmetic obstruction on the generic
heavy-derivative branch.
