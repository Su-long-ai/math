# C03 checkpoint 85 — weighted product-label energy is controlled by plane harmonic row loads

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED row-normalized replacement for the broad-plane Cartesian point--curve bound. Scalar eighth remains OPEN only when a broad score plane also has large harmonic row load.

Fix one genuine first prime \(p\), one exact nonzero level \(t\), and two
alternate score planes
\[
C,\qquad D.
\]

For a physical conditional state \(q\), let \(g(q)\) be its original A01
score row and
\[
\lambda_q=\frac1{n^2N_{g(q)}}
\tag{1}
\]
its true conditional positive weight.

Define the weighted plane mass
\[
\boxed{
\mu_C
=
\sum_{q:\,T(U_q)=C}\lambda_q
}
\tag{2}
\]
and its harmonic original-row load
\[
\boxed{
H_C
=
\sum_{\substack{g:\\
\exists q\text{ in plane }C\\
g(q)=g}}
\frac1{N_g}.
}
\tag{3}
\]

For a nonzero translated product label
\[
c=(A(r)-A(q))(B(r)-B(q))\ne0,
\]
let
\[
I_{C,D}(c)
=
\sum_{\substack{
q\in C,\ r\in D\\
(A(r)-A(q))(B(r)-B(q))=c
}}
\lambda_q\lambda_r.
\tag{4}
\]

Then CP81 implies the pointwise weighted bound
\[
\boxed{
I_{C,D}(c)
\ll
\frac{M^{o(1)}}{n^2}
\min\bigl(
\mu_C H_D,\,
\mu_D H_C
\bigr).
}
\tag{5}
\]

Consequently
\[
\boxed{
\sum_{c\ne0}I_{C,D}(c)^2
\ll
\frac{M^{o(1)}}{n^2}\,
\mu_C\mu_D\,
\min\bigl(
\mu_C H_D,\,
\mu_D H_C
\bigr).
}
\tag{6}
\]

This is a true row-normalized physical estimate.  It does not replace the
original reciprocal rows by score-plane occupancies.

Thus a broad alternate score plane can create a hard nonzero product-label
energy only if it also carries a large harmonic load
\[
H_C=\sum_{g\text{ active in }C}\frac1{N_g}.
\]

That is precisely the obstruction already isolated by the C03/C08
hard-level inverse and fed into the superlinear row-coloured cycle carrier.

## 1. One source state, one target row

Fix

- one physical source state \(q\) in plane \(C\);
- one target original row \(h\);
- the target score plane \(D\);
- one nonzero product label \(c\).

CP81 proves that the fixed row-score potential graph
\[
\Gamma_{h,D}
\]
has absolute intersection with the translated hyperbola through the source
potential point:
\[
(A-A(q))(B-B(q))=c.
\]

Therefore there are only
\[
M^{o(1)}
\]
physical target records \(r\) in the fixed \((h,D)\)-cell satisfying the
product label.

Every such target record has weight
\[
\frac1{n^2N_h}.
\]

Hence
\[
\boxed{
\sum_{\substack{
r\in D,\ g(r)=h\\
(A(r)-A(q))(B(r)-B(q))=c
}}
\lambda_r
\ll
\frac{M^{o(1)}}{n^2N_h}.
}
\tag{7}
\]

## 2. Sum target rows by the harmonic load

Now sum (7) over all target rows active in plane \(D\):
\[
\begin{aligned}
\sum_{\substack{
r\in D\\
(A(r)-A(q))(B(r)-B(q))=c
}}
\lambda_r
&\ll
\frac{M^{o(1)}}{n^2}
\sum_{h\text{ active in }D}
\frac1{N_h}\\
&=
\boxed{
\frac{M^{o(1)}}{n^2}H_D.
}
\end{aligned}
\tag{8}
\]

This is uniform in the source state \(q\).

## 3. Sum source states with their true weights

Multiply (8) by \(\lambda_q\) and sum \(q\) over plane \(C\):
\[
\boxed{
I_{C,D}(c)
\ll
\frac{M^{o(1)}}{n^2}
\mu_CH_D.
}
\tag{9}
\]

Reverse source and target.  The same theorem gives
\[
\boxed{
I_{C,D}(c)
\ll
\frac{M^{o(1)}}{n^2}
\mu_DH_C.
}
\tag{10}
\]

Combining (9)--(10) proves (5).

## 4. Collision energy in the product label

The product-label cells partition a subset of the complete source-target
Cartesian pair mass. Therefore
\[
\sum_c I_{C,D}(c)
\le
\mu_C\mu_D.
\tag{11}
\]

Use
\[
\sum_{c\ne0}I(c)^2
\le
(\max_{c\ne0}I(c))
\sum_cI(c).
\]

Insert (5) and (11):
\[
\boxed{
\sum_{c\ne0}I_{C,D}(c)^2
\ll
\frac{M^{o(1)}}{n^2}\,
\mu_C\mu_D
\min(
\mu_CH_D,\,
\mu_DH_C
).
}
\tag{12}
\]

This is (6).

## 5. Dyadic row interpretation

Suppose plane \(C\) is restricted to original rows
\[
N_g\asymp G.
\]

Let
\[
U_C
=
\#\{\text{physical states in that plane/block}\},
\]
and let
\[
R_C
=
\#\{\text{active original rows in the plane}\}.
\]

Then
\[
\mu_C
\asymp
\frac{U_C}{n^2G},
\tag{13}
\]
while
\[
H_C
\asymp
\frac{R_C}{G}.
\tag{14}
\]

C01's fixed row-score state bound gives
\[
U_{g,C}\ll M^{o(1)}G,
\]
so
\[
R_C
\gg
M^{-o(1)}\frac{U_C}{G}.
\tag{15}
\]

Thus a broad plane necessarily activates many original rows unless those
rows themselves are large.

Checkpoint 85 retains the reciprocal-row gain instead of replacing this
structure by a Cartesian potential set.

## 6. Safe / structural dichotomy

For one plane pair \(C,D\), if
\[
H_C,\ H_D
\]
are at their natural small scales, (12) places the nonzero product-label
energy well below the Cartesian point--curve majorant.

If (12) is still power-large, then at least one of
\[
H_C,\qquad H_D
\]
must be power-large relative to the corresponding weighted plane mass.

That is exactly the harmonic-row obstruction used in:

- C03 checkpoint 43;
- C03 checkpoint 44;
- C08 hard exact-level localization.

Those results convert a power-large harmonic row load into a superlinear
family of distinct genuine score rows on the **same exact level**, then into
the A05/B03 cycle/theta carrier.

Therefore the broad-plane nontypical branch no longer needs to be viewed as
a separate MPSS geometry.

It reduces to:
\[
\boxed{
\text{weighted product energy large}
\Longrightarrow
\text{harmonic row load large}
\Longrightarrow
\text{existing cycle/return inverse}.
}
\tag{16}
\]

## 7. Why this bypasses the abstract sharpness models

C08's switching-synthesis extremizer shows that constant unweighted
\((\tau,W)\)-fibres and strong unweighted joint energy are insufficient.

Checkpoint 85 uses additional physical information absent from that model:

- original row populations \(N_g\);
- the fixed row-score potential curve;
- true conditional weights \(1/(n^2N_g)\);
- harmonic row load.

So the abstract extremizer does not saturate (12) unless it also reproduces
the physical reciprocal-row distribution.

That is the correct extra structure.

## 8. Relation to CP82

CP82 keeps one exact row difference
\[
\delta=g-h
\]
and obtains a very strong unweighted product-fibre bound.

Checkpoint 85 instead sums **all** target rows immediately, but keeps their
reciprocal weights.

These are complementary:

- CP82: sharp at fixed row difference, leaves zero-row-frequency coherence;
- CP85: row-difference free, converts the entire coherence into harmonic
  row load.

For the scalar zero-mode branch, CP85 is the more directly usable
normalization.

## 9. Exact successor

Insert (12) into the fixed-\(t\) four-state collision ledger before
pigeonholing broad score planes.

Then prove the numerical dichotomy:

1. the sum of all plane pairs with moderate harmonic load is
   \(n^{-2+o(1)}\)-safe;
2. any remaining hard mass forces the same exact-level harmonic obstruction
   already handled by C03 checkpoints 43--45.

This is now a bookkeeping/integration step; no new fixed-plane incidence
theorem is needed.
