# A09 — shifted square-normal-form fibre and resonance elimination

Status: **PROVED integration lemma**.

This note attaches checkpoint 4's colored marked two-paths to A03's
square-plus-quartic normal form.  It shows that the only failure of the
shifted fixed-cell fibre occurs on a quadratic two-square resonance, and
that this resonance contains only \(M^{o(1)}n^2\) outer pair-pairs.

## 1. A03 normal form

Write
\[
P(u)=au^3+bu^2+cu+d,\qquad a\ne0.
\]
For every four-root record with labels \((t,h,q,R)\), A03 proves
\[
36a^2R=X^2+C_t(h),
\tag{1}
\]
where
\[
X=3aq+2bh
\tag{2}
\]
and
\[
C_t(h)
=
3a^2h^4+(12ac-4b^2)h^2-12ath.
\tag{3}
\]

## 2. Fix a full label shift

Consider two records whose compressed labels differ by fixed integers
\[
t'=t+\tau,\qquad
h'=h+\alpha,\qquad
q'=q+\beta,
\tag{4}
\]
and write
\[
R'=R+D.
\]
Then
\[
X'=X+\xi,
\qquad
\xi:=3a\beta+2b\alpha.
\tag{5}
\]

Subtracting (1) gives the exact shifted equation
\[
36a^2D
=
2\xi X+\xi^2
+
C_{t+\tau}(h+\alpha)-C_t(h).
\tag{6}
\]

In particular the right side is affine-linear in \(X\) and in \(t\):
\[
\frac{\partial}{\partial X}(\text{RHS})=2\xi,
\qquad
\frac{\partial}{\partial t}(\text{RHS})=-12a\alpha.
\tag{7}
\]

## 3. Shifted fixed-cell fibre away from \(\xi=0\)

Fix
\[
t,\ h,\ \tau,\ \alpha,\ \beta,\ D
\]
and assume
\[
\xi=3a\beta+2b\alpha\ne0.
\tag{8}
\]
Equation (6) determines \(X\) uniquely.  Then (2) determines \(q\)
uniquely.  Equation (1) determines \(R\), and the shifted labels determine
\[
t',h',q',R'.
\]

Thus both compressed cells are fixed.

The repository's fixed-\((t,R)\) theorem gives subpower multiplicity for
each cell; equivalently a fixed \((t,h,q)\)-cell has
\(M^{o(1)}\) actual records.  Therefore
\[
\boxed{
\#\{(r,r'):
(t',h',q',R')-(t,h,q,R)
=(\tau,\alpha,\beta,D),
\ t,h\ \text{fixed},
\ \xi\ne0\}
\le M^{o(1)}.
}
\tag{9}
\]

This is the direct shifted analogue of the nonresonant A03 fibre needed by
checkpoint 4.

## 4. What \(\xi\) is on an actual marked common-neighbor pair

For an outer pair
\[
U=(x,w),
\]
the edge labels decompose as
\[
h(U,V)=S_1(U)-S_1(V),
\qquad
q(U,V)=S_2(U)-S_2(V).
\]
Hence for two edges sharing the same inner pair \(V\),
\[
\alpha
=
S_1(U_0)-S_1(U_1),
\]
\[
\beta
=
S_2(U_0)-S_2(U_1).
\]

Therefore
\[
\xi
=
\Xi(U_0)-\Xi(U_1),
\tag{10}
\]
where
\[
\Xi(U)
=
3aS_2(U)+2bS_1(U)
=
Q(x)+Q(w)
\tag{11}
\]
with
\[
Q(u)=3au^2+2bu.
\tag{12}
\]

Thus the shifted-fibre resonance is exactly
\[
Q(x_0)+Q(w_0)
=
Q(x_1)+Q(w_1).
\tag{13}
\]

## 5. The resonance is only \(M^{o(1)}n^2\)

Complete the square:
\[
3aQ(u)
=
(3au+b)^2-b^2.
\tag{14}
\]
Hence (13) is equivalent to
\[
(3ax_0+b)^2+(3aw_0+b)^2
=
(3ax_1+b)^2+(3aw_1+b)^2.
\tag{15}
\]

Fix \((x_0,w_0)\).  The common integer on the two sides has
polynomial height in \(M\).  The number of ordered integer
representations as a sum of two squares is
\[
M^{o(1)}
\]
by the classical divisor bound for \(r_2(N)\).  Since
\(u\mapsto3au+b\) is injective,
\[
\#\{(x_1,w_1)\in A^2:\text{(15)}\}
\le M^{o(1)}.
\]
Summing the first pair,
\[
\boxed{
\#\{(U_0,U_1):\xi=0\}
\le M^{o(1)}n^2.
}
\tag{16}
\]

## 6. Consequence for checkpoint 4

Checkpoint 4 produces
\[
n^{4-o(1)}
\]
popular ordered outer pair-pairs, each with an actual marked common
neighborhood of size
\[
n^{2-o(1)}
\]
and at least
\[
n^{3/2-o(1)}
\]
exact resultant-difference values.

By (16), only \(M^{o(1)}n^2=n^{2+o(1)}\) outer pair-pairs can have
\[
\xi=0.
\]
Therefore
\[
\boxed{
n^{4-o(1)}
}
\]
of the popular colored two-path families lie in the nonresonant
shifted-A03 regime \(\xi\ne0\).

For each of those families, the fixed
\[
(t,h,\tau,\alpha,\beta,D)
\]
fibre is subpower by (9).

## 7. Remaining gap

Equation (9) fixes the base pair \((t,h)\).  Checkpoint 4 fixes the shifts
\((\tau,\alpha,\beta)\) but lets \((t,h)\) vary over the common
neighborhood.

Thus the exact residual after this integration is no longer an algebraic
resonance.  It is a **projection problem**:

> control how the \(n^{2-o(1)}\) marked common-neighbor pairs distribute
> over their base \((t,h)\) cells while their resultant difference ranges
> over \(n^{3/2-o(1)}\) values.

This is the right point to use the existing global
\((t,h)\)-collision budget, or to search for a weighted incidence theorem
that keeps the base \((t,h)\) coordinates.
