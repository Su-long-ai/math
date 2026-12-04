# High-center spectral concentration is exactly heavy-derivative concentration

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved type-correct spectral/arithmetic dichotomy on the high auxiliary-center branch.  The scalar eighth remains OPEN at the eight-divisor elimination / signed lower placement.

This sharpens
\`five-root-high-center-full-correspondence-routing.md\`.

The key point is that the “heavy derivative” and the legitimate two-port
arm spectrum are not two different labels.  They are the same
additive--multiplicative group difference, up to the fixed orientation
convention.

Therefore the high-center branch has an exact alternative:

* derivative values are dispersed, in which case the genuine
  \((\xi,\chi)\)-selected center-pair mass is small;
* or one derivative value is heavy across many centers, in which case any
  two such centers enter the already-proved C01 **two-center eight-divisor
  exact parallelogram**.

No new projector and no unit-germ identification is needed for this split.

## 1. One-port label group and heavy derivative

On the synchronized q-side strip, the physical one-port label against a
center \(e\) is
\[
             F_e(R)
       =
             \bigl(\zeta_e(R),\nu_e(R)\bigr)
       \in
             G_q
       :=
             \mathbf F_q\times\mathbf F_q^\times,
\tag{1}
\]
with group law
\[
             (z,u)(z',u')=(z+z',uu').
\tag{2}
\]

Here

* \(\zeta\) is the genuine level-weighted B04 voltage coordinate;
* \(\nu\) is the genuine physical B09 quotient phase.

For one fixed nonzero canonical strip direction \(d_*\), the heavy
derivative is, by definition,
\[
 \boxed{
       \partial_{d_*}F_e(R)
       =
       F_e(R+d_*)F_e(R)^{-1}.
 }
\tag{3}
\]

Write
\[
             S=R+d_*.
\]
Then
\[
 \partial_{d_*}F_e(R)
 =
 \bigl(
       \zeta_e(S)-\zeta_e(R),
       \nu_e(S)\nu_e(R)^{-1}
 \bigr).
\tag{4}
\]

This is exactly the additive--multiplicative relative label carried by the
two-edge arm joining the two fixed outer records through center \(e\).

Depending on the fixed port orientation, the common-boundary convention may
replace (4) by
\[
             (-Z,Q^{-1}),\quad (Z,Q^{-1}),
             \quad\text{or}\quad(-Z,Q).
\]
These are fixed automorphisms/inversions of \(G_q\), independent of \(e\).
Hence equality is unchanged:

\[
 \boxed{
 \partial_{d_*}F_e(R)
 =
 \partial_{d_*}F_f(R)
 \iff
 (Z(W_e),Q(W_e))
 =
 (Z(W_f),Q(W_f)).
 }
\tag{5}
\]

Thus the high-center joint spectral collision is literally a heavy
derivative collision.

## 2. Weighted derivative classes

Fix one ordered outer pair
\[
                         (R,S=R+d_*)
\]
and one of the finitely many common-boundary / port refinements from the
high-center attachment theorem.

Let
\[
                         \mathcal C
\]
be the physical centers attached to this outer pair.  Give center \(e\)
its genuine nonnegative arm weight
\[
                         w_e.
\]
Put
\[
                         A=\sum_{e\in\mathcal C}w_e.
\tag{6}
\]

For \(b\in G_q\), define
\[
 \mathcal C_b
 =
 \{e\in\mathcal C:
       \partial_{d_*}F_e(R)=b\},
\qquad
 A_b
 =
 \sum_{e\in\mathcal C_b}w_e .
\tag{7}
\]

By (5), the weighted center-pair mass satisfying the legitimate
two-port additive and multiplicative equality is exactly
\[
 \boxed{
             \mathcal E_{\rm spec}
       =
             \sum_{b\in G_q} A_b^2
 }
\tag{8}
\]
including the center diagonal, and
\[
             \mathcal E_{\rm spec}^{\rm off}
       =
             \sum_b A_b^2-\sum_e w_e^2
\tag{9}
\]
off the diagonal.

Equation (8) is not an auxiliary energy.  Finite-group Plancherel rewrites
it using exactly the already-existing physical voltage frequency and the
single B09 character.

## 3. Spectral-dispersion alternative

Fix a small constant \(\eta>0\).

If
\[
                         \max_b A_b
          \le
                         K^{-\eta}A,
\tag{10}
\]
where \(K\) is the ambient synchronized-book scale, then
\[
 \boxed{
 \mathcal E_{\rm spec}
 \le
 K^{-\eta} A^2.
 }
\tag{11}
\]

Indeed
\[
 \sum_b A_b^2
 \le
 (\max_b A_b)\sum_bA_b.
\]

So on this branch the genuine same-frequency two-port collision mass has a
fixed-power saving relative to the fully coherent center-pair reservoir
\(A^2\).

No assumption about Sidon behaviour of an abstract \((Z,Q)\)-set is needed;
(11) is the direct weighted statement in the physical derivative classes.

## 4. Spectral concentration produces many centers with one fixed derivative

Suppose (10) fails.  Then there is a
\[
                         b_*\in G_q
\]
with
\[
 \boxed{
                         A_{b_*}
       >
                         K^{-\eta}A.
 }
\tag{12}
\]

After the ordinary dyadic localization of center-arm weights, (12) gives a
power-sized set of distinct physical centers
\[
                         e
\]
for which
\[
 \boxed{
             \partial_{d_*}F_e(R)=b_*.
 }
\tag{13}
\]

Every center retained in the **heavy-derivative** attachment set comes from
a genuine heavy derivative carrier: for its derivative value \(b_e\), the
base set
\[
 A_e
 =
 \{T:
       \partial_{d_*}F_e(T)=b_e\}
\]
has the near-linear size supplied by the heavy-derivative inverse, after the
same subpower/dyadic refinements.

Thus for any two distinct centers
\[
                         e_0,f\in\mathcal C_{b_*}
\]
we have two power-large genuine base sets
\[
                         A_{e_0},A_f
\]
with the **same** fixed derivative value
\[
                         b_*.
\tag{14}
\]

This is exactly the hypothesis of C01 checkpoint
\`c01-two-center-eight-divisor-heavy-derivative.md\`.

## 5. Invoke the two-center exact score parallelogram

C01 proves that from (14), together with the small-difference property of
the physical canonical CRT carrier, one obtains

* one fixed nonzero canonical direction \(d_*\);
* one exact translation \(v\);
* a near-linear family of base records \(T\);

such that
\[
 T,\quad T+d_*,\quad T+v,\quad T+v+d_*
\tag{15}
\]
are four genuine root-private strip records and
\[
 \boxed{
 \partial_{d_*}F_{e_0}(T)
 =
 \partial_{d_*}F_f(T+v)
 =
 b_*.
 }
\tag{16}
\]

Their upper exact pair scores are
\[
                         S,\ S+U,\ S+V,\ S+U+V,
\tag{17}
\]
with four distinct q-columns.

After depressing the cubic, the four records yield eight literal divisor
coordinates
\[
 \boxed{
 \{\sigma_r,\tau_r:
       r\in\{0,U,V,U+V\}\}.
 }
\tag{18}
\]

Every pairwise gcd among the eight coordinates is supported on one fixed
nonzero polynomial-height mask
\[
                         \mathfrak M.
\]
Consequently, outside the prime support of \(\mathfrak M\),

\[
 \boxed{
 \text{the eight divisor coordinates have pairwise disjoint prime support.}
 }
\tag{19}
\]

The two equations (16) remain genuine bounded-degree equations in those
eight divisor coordinates and their square-root signs.

Thus a high-center spectral concentration is not an unstructured
near-Sidon exception.  It is forced into the strongest currently known
eight-divisor arithmetic normal form.

## 6. Exact high-center dichotomy

Combining §§3--5 gives:

\[
\boxed{
\begin{array}{c}
\text{fixed-outer high-center carrier}\\
\Downarrow\\[1mm]
\text{derivative-dispersed}
\quad\text{or}\quad
\text{derivative-concentrated}\\
\Downarrow\hspace{28mm}\Downarrow\\
\mathcal E_{\rm spec}
\le K^{-\eta}A^2
\quad
\text{two-center eight-divisor exact parallelogram}.
\end{array}
}
\tag{20}
\]

This split uses only the genuine physical
\[
                         (\xi,\chi)
\]
spectrum already present in the scalar operator.

There is no second character, no synthetic native-score projector, and no
new return-germ Fourier variable.

## 7. Relation to the full-correspondence rainbow

The preceding checkpoint proves that the same high-center family is
full-correspondence rainbow up to subpower fibres.

Equation (20) is stronger for spectral placement.

* Full-correspondence rainbow says concentration cannot be explained by
  repeatedly using one exact B04 correspondence.
* The present theorem says concentration in the **actual scalar spectral
  selector** forces equality of the heavy derivative and therefore enters
  the two-center eight-divisor arithmetic system.

So the unit-germ merge problem is no longer the first branch to attack when
the legitimate spectral collision is large.

It remains relevant only after one has chosen to study the eight-divisor
system through exact return germs.

## 8. What remains open

The dispersed side of (20) gives a genuine power saving **if the signed
scalar lower has already been placed in the same character/voltage
collision object**.  The global signed-lower transfer remains the operator
normalization frontier identified on main.

The concentrated side is now an arithmetic problem:

> eliminate or classify a power-rich family in the eight-divisor normal
> form (18)--(19) satisfying the two fixed derivative equations (16).

Acceptable terminal outcomes are exactly those already listed by C01:

1. a derivative numerator forces one outside-mask prime into two divisor
   codes, contradicting (19);
2. only reflection/backtrack/score-swap factors survive and are paid;
3. a bounded-degree characteristic-zero carrier survives and is sent to the
   cross-prime/terminal-curve ledger;
4. an explicit genuine eight-divisor symmetry remains, becoming the true
   new obstruction.

Thus the generic p-score-unit supplier has been reduced one step further:

\[
\boxed{
\text{five-root paid}
\quad\text{or}\quad
\text{spectrally dispersed}
\quad\text{or}\quad
\text{eight-divisor arithmetic structured}.
}
\tag{21}
\]
