# One-sided weighted Gram on the true crossed star blocks

This is a **fixed-character** improvement of the rich-curve component
of the [original crossed-star theorem](https://github.com/Su-long-ai/math/commit/366de739670e37c2aba3ccd91b6fe32d633a24e2).
It uses the same retained prime \(p\), exact nonzero switch \(t\), two
real reference anchors, actual witnesses and crossed \(H_1/H_2\).
The cut does not create a sign lower, and the arbitrary-set eighth
moment remains **OPEN**. The dispersed component is still a
one-character Haar bound, not a fixed-character estimate.

## 1. Precise chart interface and weighted cut

Let \(I,J\) be two of the original good rich-curve blocks at the same
fixed left anchor pair. Use \(X,Y\) for the smooth projective normalizations
of the two native irreducible star curves. The actual rows and columns
are physical points in \(X(\mathbb F_p),Y(\mathbb F_p)\), with the same
positive star weights \(w_i,w_j\le w_*\) and masses \(W_I,W_J\). A bounded
number of singular original points, or rows lying in fixed
denominator divisors, can be charged individually at \(O_D(w_* W_J)\)
or its transpose. The actual injective dictionary ensures that an
identified full raw star has only one physical representative; any
retained label multiplicity can equivalently be paid at the original
subpower cap. Write \(K_\chi(i,j)=\chi(R(i,j))\) for the literal crossed
phase after its existing separate vertex units. Extend this kernel by
zero at its native non-live factors when temporarily evaluating it
at all \(Y(\mathbb F_p)\). This operation does **not** complete an
arbitrary pair mask on the old positive sample.

Here is the exact part of the existing rich-curve geometry used. The
good crossed curve pair has a simple mixed divisor above its genuine
source conic; one component already suffices. It dominates both \(X,Y\)
and has bounded degrees, as do the remaining literal factors. The
projection onto \(X\) is separable in sufficiently large good
characteristic (its degree is bounded). Outside \(O_D(1)\) rows we can
choose, for each \(i\), a geometric point \(z_i\) over that divisor at
which the row function \(R(i,\cdot)\) has simple order and no other
literal exceptional component. Indeed the nontransverse places and
intersections with other divisor components are finite of bounded
degree. Also require \(z_i\) to avoid any horizontal zero/pole
component; these are only \(O_D(1)\) points of \(Y\). Now
\(R(\cdot,z_i)\) is a nonzero rational function on \(X\) of bounded
degree, so only \(O_D(1)\) competing rows \(i'\) have a zero or pole
there. For any other \(i'\), the actual row ratio has a simple order
at \(z_i\); it is not a geometric power of the order of any
nonprincipal \(\chi\). The normalized-curve character estimate of
the cited theorem then gives its completed row Gram
\(O_D(\sqrt p)\). The arbitrary geometric choice of \(z_i\) need not
be rational over \(\mathbb F_p\); its role is the geometric
non-power test. Completing literal rows only changes boundedly many
points when a cancelled factor is separately set to zero. The
exceptional ordered comparisons cost \(O_D(p)\) each and have
bounded **out-degree** per clean row. No global uniformity over an
unclean row is needed.

Apply weighted Cauchy--Schwarz on the original column vectors, then
enlarge only the nonnegative squared sum to the completed \(Y\):
\[
 \begin{aligned}
 \left|\sum_{i\in I,j\in J} w_iw_j u_iv_j K_\chi(i,j)\right|^2
 &\le \left(\sum_{j\in J}w_j^2\right)
       \sum_{z\in Y(\mathbb F_p)}\left|\sum_{i\in I}
                          w_i u_i K_\chi(i,z)\right|^2\\
 &\ll_D w_*W_J\bigl(p w_*W_I+\sqrt p\,W_I^2\bigr)
 \end{aligned}                                                    \tag{1}
\]
for every fixed nonprincipal \(\chi\), where \(|u_i|,|v_j|\le1\).
For clarity, one bad comparison counts at most \(C_D p w_iw_{i'}\).
Charging its \(w_{i'}\le w_*\) and summing its bounded out-degree
gives \(O_D(pw_*W_I)\), including the diagonal. The good comparisons
cost at most \(O_D(\sqrt p\,W_I^2)\). Deleted individual rows can be
put back by the direct finite-row estimate above.

For \(W_I,W_J\ge H w_*\) the relative bound is
\[
 \frac{|\mathrm{cut}_\chi(I,J)|}{W_IW_J}
 \ll_D \frac{\sqrt p}{H}+\frac{p^{1/4}}{\sqrt H}.                 \tag{2}
\]
This works for arbitrarily nonflat true weights, does not replace
the physical rows by complete field rows, and gives a fixed-mode
saving above \(H>p^{1/2+\epsilon}\). It is stronger for this purpose
than using the completed full operator norm \(O_D(p^{3/4})\).
Both chart pairs may be distinct with different lane covers, exactly
as in the prerequisite; no common rational parametrization is added.

## 2. Modulation rules, not a license for arbitrary edge masks

Equation (1) is unchanged if the integrand is further multiplied by
\(m_\chi(i,j)=\langle a_i,b_j\rangle\) for vectors in a common complex
Hilbert space with both norms at most one. Apply the same column
Cauchy--Schwarz with a vector-valued row sum; its expansion inserts
\(\langle a_i,a_{i'}\rangle\) of modulus at most one in the same
literal row Gram. Vectors are allowed to depend on the tested
character, because the bound is pointwise. This includes arbitrary
separate gauges, tags enforced by an orthogonal equality mask, and
orthogonal equal-tag masks with extra separate rotations, all at
the same **absolute** bound. In the dispersed block of the
prerequisite one can correspondingly use the norm of
\(A_\chi\otimes\mathrm{Id}\), which is just that of \(A_\chi\); its
Haar fourth still uses the original scalar kernel on the original
retained sample. Hence a Hilbert-factorizable test does not require
paying the tag cardinality. The scale is the original complete
product mass, not the mass left by a sparsely supported tag.
An arbitrary new jointly chosen pair mask need not admit this
norm-one factorization and is not covered.

For example any four separate gauges attached to the four complete
old edge transitions do factor: the two transitions of each star
are read within that star, whichever genuine opposite pairing
assigned its factor. This is different from a gauge on an arbitrary
*pair* of complete transitions, or postselection based on a
non-product four-root event.

## 3. Integrate without changing the original crossed source

Use the exact same rich/dispersed partition, one native character and
original product weight as in the prerequisite; let
\(S=\sum_a W_a^2\) there and \(U=n^u\). Section 1 replaces only its
rich-rich term. Thus for the **full** normalized crossed cut,
uniformly over the stated gauges, the retained formula is
\[
 \Big\|\frac{|T_\chi|}{S}\Big\|_{L^4_\chi}
 \ll L^{O(1)}\left[
 p^{-1/4}+\frac{\sqrt p}{H}+\frac{p^{1/4}}{\sqrt H}
 +\left(\frac{H^2 n^2w_*^2}{S}\right)^{1/16}
 +\frac{n^3w_*^2}{S}\right] .                                   \tag{3}
\]
The principal character still has cost \(p^{-1/4}\) under this
average. The restored true exclusions still cost \(n^3w_*^2\);
they have not been replaced by a character-dependent edge cut.
The finite individual exceptions in (1) can instead be summed per
chart pair at relative \(O_D(1/H)\), which is already absorbed.
For \(p\asymp n\) and the old positive lower
\(S\gg L^{-O(1)}w_*^2(U/n)^4\), choose
\(H=n^{(2u-1)/5}\). This meets the prerequisite curve-packing
threshold \(H^2\gg_D nL\) for \(u>7/4\) by a fixed margin (as usual
with \(L=n^{o(1)}\) on the affine-height bank; otherwise keep \(L\)
explicit). Both the larger rich term and the dispersed term now
save the same \(n^{-(4u-7)/20}\) power. The other terms are no larger
up to subpower factors on \(u\le 2+o(1)\). Hence the direct
keeper reaches
\[
 U\ge n^{7/4+\epsilon},\qquad
 \|T_\chi/S\|_{L^4_\chi}\ll n^{-(4u-7)/20+o(1)}.
\]
In particular the top \(u=2\) bound is \(n^{-1/20+o(1)}\) instead
of \(n^{-1/36+o(1)}\). With no extra rotations or masks the original
field-label collision probability is at most the squared bound by
the same single-character Parseval. Different Haar-only rich
arguments can be stronger for the averaged statistic; this note
retains the genuine fixed nonprincipal character consequence (2).
No fixed-character dispersed bound is being claimed, and this is
not the missing all-level scalar or CP20 signed lower.

## Regression

Run `python3 -B experiments/verify_crossed_star_weighted_row_gram.py`.
It audits the weighted Hilbert completion and exponent ledger on a
finite exact character input with unequal weights, bounded duplicate rows
and orthogonal tag masks; it also replays all 20 directed crossed phases
of the actual 27-root fixture and applies tag tests to its original
weighted stars. The toy completed curve verifies the new norm ledger,
not the cubic geometry of the prerequisite.
