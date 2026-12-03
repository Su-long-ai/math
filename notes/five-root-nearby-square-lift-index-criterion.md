# Nearby-square lift-index criterion for the five-root deep-square supplier

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact reduction of the missing second square matching to intersection of two one-dimensional integer lift-index sets; quantitative audit shows current endpoint mate counts alone are below the collision threshold.

This refines the edge-overlap gap in
\`five-root-deep-square-coverage-barrier.md\`.

## 1. Carry-free lift indices

Let \(q\ne s\) be primes in the common depth-two band and suppose
\[
                   q^2s^2>2M.                              \tag{1}
\]
Let \(x,y\in[1,M]\) be a genuine nonzero \(s^2\)-contact:
\[
                   s^2\mid x-y.                             \tag{2}
\]

Take actual \(q^2\)-mates \(x',y'\in[1,M]\),
\[
          x'=x+kq^2,\qquad y'=y+\ell q^2                   \tag{3}
\]
for integers \(k,\ell\).  Since all roots lie in an interval of length
\(M\),
\[
                   |k-\ell|\le {2M\over q^2}<s^2.           \tag{4}
\]

### Proposition 1 — second square matching is exactly equal lift index

Under (1)--(3),
\[
                s^2\mid x'-y'
       \quad\Longleftrightarrow\quad
                k=\ell .                                   \tag{5}
\]

**Proof.** Because (2) holds,
\[
 x'-y'=(x-y)+q^2(k-\ell).
\]
Thus \(s^2\mid x'-y'\) iff \(s^2\mid q^2(k-\ell)\).
The primes are distinct, so this is equivalent to
\(s^2\mid k-\ell\).  The carry-free bound (4) then forces
\(k-\ell=0\).

At critical height the nearby-square inverse has
\[
 q,s\asymp n^{1/2+\beta},\qquad M\asymp n^2,
\]
so
\[
 {q^2s^2\over M}\asymp n^{4\beta}\to\infty;
\]
hence (1) has fixed-power room.

## 2. Equal lift index produces the exact five-root target

Assume \(k=\ell\), and orient the four actual roots as
\[
                 (x,y';\,y,x').
\]
Then modulo \(q^2\) the positive roots match the negative roots by
\[
                 x\leftrightarrow x',
          \qquad y'\leftrightarrow y,
\]
while modulo \(s^2\) they match by
\[
                 x\leftrightarrow y,
          \qquad y'\leftrightarrow x',
\]
because \(y'-x'=y-x\).

Therefore this quartet has two genuine positive-to-negative perfect
matchings at the fixed square moduli \(q^2,s^2\).  Its ordinary raw defect
is exactly
\[
                 x+y'-y-x'=0.                              \tag{6}
\]
If its cubic scalar
\[
 t=P(x)+P(y')-P(y)-P(x')                                   \tag{7}
\]
is nonzero, the five-root deep-square terminal applies directly.  In
depressed coordinates the fixed source quartet at the same \(t\), together
with one target root, leaves only divisor-many completions through
\[
                 t=3(b+c)(a-b)(a-c).
\]

On the common same-sign injective piece, a four-distinct quartet with
ordinary defect zero and scalar zero would have equal sums and equal cubic
sums on the two pairs, hence equal products by the two-root cubic identity;
the unordered pairs coincide.  Thus a genuinely four-distinct target from
the construction automatically has \(t\ne0\).

So the double-square supplier problem is reduced to finding equal lift
indices, not to aligning two full six-root witnesses.

## 3. Lift-index sets from the existing nearby-square Gram output

For a root \(x\) and secondary prime \(q\), define the genuine mate-index
set
\[
 \mathcal K_q(x)
  =\left\{\,{x'-x\over q^2}:
       x'\text{ is an actual }q^2\text{-mate of }x
       \text{ in an original exact witness}\right\}.        \tag{8}
\]
Distinct mates give distinct indices.

The weighted nearby-square overlap theorem produces a true \(s^2\)-edge
\((x,y)\) whose endpoints both lie in the selected secondary \(q\)-bank.
Its endpoint witness-degree argument gives
\[
 |\mathcal K_q(x)|,\ |\mathcal K_q(y)|
       \ge n^{\varepsilon-\lambda-o(1)},                    \tag{9}
\]
with
\[
 \varepsilon=\delta-a-2\beta,\qquad
 0<2\lambda<\varepsilon .
\]

By Proposition 1, the missing same-target double-square matching is now
exactly
\[
                 \mathcal K_q(x)\cap\mathcal K_q(y)\ne\varnothing.
                                                                    \tag{10}
\]

This is a considerably smaller object than the original witness-overlap
problem: the full mate records, third contacts, own \(p\)-rows and exact
stationary levels may all vary.  Only one signed integer displacement
index must agree.

## 4. Why the current degree lower still does not force (10)

Every mate index lies in an interval of length
\[
             L_q\ll {M\over q^2}
                  = n^{1-2\beta+o(1)}.                     \tag{11}
\]
The pointwise lower (9) is
\[
             D_q=n^{\varepsilon-\lambda-o(1)}.
\]

Plain pigeonhole would force intersection of two arbitrary index sets only
if
\[
             2D_q>L_q,
\]
which at exponent level requires
\[
             \varepsilon-\lambda>1-2\beta,
\]
or
\[
             \delta-a-\lambda>1.                           \tag{12}
\]
This is impossible in the intended \(0<\delta<1\) regime.

Even the heuristic second-moment threshold \(D_q^2>L_q\) would require
\[
          2(\varepsilon-\lambda)>1-2\beta
\quad\Longleftrightarrow\quad
          \delta-a-\beta-\lambda>{1\over2},                 \tag{13}
\]
again unavailable for the arbitrarily small excess required by the final
theorem.

Thus the current endpoint mate multiplicity cannot be converted to
equal-lift-index overlap by a black-box set-intersection argument.
A successful proof must use the **exact scalar/witness equations** carried
by those indices.

## 5. Exact object a new operator should count

For a selected nearby pair \(q,s\), define the lift-index incidence
\[
 I_{q,s}
   =\sum_{\substack{(x,y)\ \text{actual scored }s^2\text{-contacts}}}
      |\mathcal K_q(x)\cap\mathcal K_q(y)| .                \tag{14}
\]
Every positive term of (14) produces an actual four-root double-square
target by §2.

This is the correct scalar-coupled edge-overlap statistic.  Counting only
\[
 |\mathcal K_q(x)|\,|\mathcal K_q(y)|
\]
is insufficient because it includes unequal lift indices.  Counting only
the vertex overlap \(x,y\in U_q\) is weaker still.

A weighted lower for (14) on a power-dense part of the original excessive
mass would therefore close that part through the existing five-root
terminal with no new CRT algebra.

## 6. Relation to existing exact-level tools

Two current results touch (14) but do not prove it.

* \`weighted-hexagon-overlap-of-nearby-square-banks.md\` gives the actual
  scored \(s^2\)-contact and the two large mate-index sets in (9), while
  preserving the exact scalar hexagon.
* \`stationary-level-rectangles-with-a-new-square-contact.md\` produces
  genuine new \(pq^2\)-strides between distinct exact stationary levels.
  It shows that exact-level subtraction can manufacture aligned square
  contacts, but it does not make the displacement indices on the two
  endpoints of one old \(s^2\)-edge equal.

The tag extension in
\`actual-own-pair-state-gram-across-square-primes.md\` can preserve small
congruence information about normalized mate scores.  Its admissible tag
alphabet is only a small power \(n^\jmath\), whereas the lift-index range
has length \(n^{1-2\beta+o(1)}\).  It therefore cannot identify the full
integer lift index by direct tagging.

## 7. Strongest next target

The deep-square supplier is now equivalent to a sharply defined
one-dimensional correlation problem:

> On a power-dense scalar-coupled nearby-square output, prove
> \(I_{q,s}>0\), preferably a power lower, for the genuine integer
> lift-index sets (8).

Possible valid inputs include a Fourier/Gram operator in the integer lift
index, a stationary-level relation that forces equal indices, or an
arithmetic energy bound showing that the unequal-index part of
\(|\mathcal K_q(x)||\mathcal K_q(y)|\) is too small.

No further prime search is required on this route: \(q^2s^2>M\) already
has the critical modulus depth.
