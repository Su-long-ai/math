# C01 checkpoint — native Mellin \(S_4\) excess forces a rich source-pair conic fibre

**Status: PROVED exact modular strictness inverse. Scalar eighth remains OPEN at the modular-to-exact carrier lift.**

The pure native Mellin matrix on a synchronized same-level book is
\[
K_\chi(i,k)=\chi(W_{ik}),
\qquad
W_{ik}=-(A_k-A_i)(B_k-B_i),
\]
on the completely nonzero native-potential sector.

Averaging the \(S_4\) trace over the same actual multiplicative character
imposes
\[
W_{ik}W_{j\ell}=W_{i\ell}W_{jk}.
\]

For fixed distinct source leaves \(i,j\), this is exactly equality of one
rational ratio
\[
R_{ij}(k)=\frac{W_{ik}}{W_{jk}}.
\]

Every level set \(R_{ij}(k)=\lambda\) is a bounded-degree conic in the target
potential plane:
\[
\boxed{
(A-A_i)(B-B_i)=\lambda(A-A_j)(B-B_j).
}
\]

Thus the off-diagonal native Mellin \(S_4\) energy is literally the sum of
squared occupancies of a source-pair conic pencil.

Consequently, if no live pencil member contains more than \(L\) book leaves,
then the nontrivial target-target collision count is
\[
\boxed{E_{\rm off}\le LK^3}
\]
up to the usual subpower physical-code multiplicity.

Conversely,
\[
E_{\rm off}\ge K^{3+\eta}
\]
forces one genuine source pair and one line/hyperbola in its pencil
containing
\[
\boxed{K^{\eta-o(1)}}
\]
physical book leaves.

This is the exact structural inverse needed for the native-Mellin strictness
route.

The theorem is presently modular. The remaining arithmetic task is to
upgrade a power-rich mod-\(q\) pencil member on the synchronized CRT source
to a bounded-degree **characteristic-zero exact carrier**, or else show that
modular rich fibres of this type are already target-safe by another
integer-lift argument.

---

## 1. Native product ratio

Let the synchronized root-private book be
\[
\mathcal B=\{R_1,\ldots,R_K\}.
\]

Write the native potential coordinates of \(R_i\) as
\[
P_i=(A_i,B_i).
\]

Work on the live sector
\[
A_k\ne A_i,\qquad B_k\ne B_i
\]
for every native edge used below, so
\[
W_{ik}\ne0.
\]

Fix two distinct source indices \(i\ne j\).

For every target \(k\) which is live against both sources, define
\[
\boxed{
R_{ij}(k)
=
\frac{W_{ik}}{W_{jk}}
=
\frac{(A_k-A_i)(B_k-B_i)}
     {(A_k-A_j)(B_k-B_j)}
\in\mathbf F_q^\times.
}
\tag{1}
\]

No new label is introduced: this is exactly the ratio seen when the one
physical native character compares two source rows in \(TT^*\).

---

## 2. Native \(S_4\) equality is one ratio collision

The multiplicative-character rectangle condition is
\[
W_{ik}W_{j\ell}=W_{i\ell}W_{jk}.
\tag{2}
\]

On the live nonzero sector, divide by
\[
W_{jk}W_{j\ell}.
\]

Then (2) is equivalent to
\[
\boxed{R_{ij}(k)=R_{ij}(\ell).}
\tag{3}
\]

Thus for one source pair \((i,j)\), the target-target native Mellin collision
energy is exactly
\[
\boxed{
E_{ij}=\sum_{\lambda\in\mathbf F_q^\times}n_{ij}(\lambda)^2,
}
\tag{4}
\]
where
\[
n_{ij}(\lambda)=\#\{k\in\mathcal B:R_{ij}(k)=\lambda\}.
\tag{5}
\]

The genuinely off-diagonal part is
\[
\boxed{
E_{ij}^{\rm off}
=
\sum_\lambda n_{ij}(\lambda)(n_{ij}(\lambda)-1).
}
\tag{6}
\]

---

## 3. Every ratio fibre is a line or rectangular hyperbola

Fix \(\lambda\in\mathbf F_q^\times\).

Equation \(R_{ij}(A,B)=\lambda\) is
\[
\boxed{
(A-A_i)(B-B_i)
-
\lambda(A-A_j)(B-B_j)
=
0.
}
\tag{7}
\]

Put
\[
x=A-A_j,\qquad y=B-B_j,
\]
\[
d_A=A_j-A_i,\qquad d_B=B_j-B_i.
\]

Then (7) becomes
\[
\boxed{
(1-\lambda)xy+d_Bx+d_Ay+d_Ad_B=0.
}
\tag{8}
\]

### \(\lambda=1\)

Equation (8) is the affine line
\[
d_Bx+d_Ay+d_Ad_B=0.
\tag{9}
\]

If \(P_i\ne P_j\), this is nontrivial.

### \(\lambda\ne1\), generic source pair

If
\[
d_Ad_B\ne0,
\]
translate
\[
X=x+\frac{d_A}{1-\lambda},
\qquad
Y=y+\frac{d_B}{1-\lambda}.
\]

A direct calculation gives
\[
\boxed{
XY=-\frac{\lambda\,d_Ad_B}{(1-\lambda)^2}.
}
\tag{10}
\]

The right side is nonzero, so this is an irreducible rectangular hyperbola.

### Shared-potential source lanes

If \(d_A=0\) or \(d_B=0\), equation (8) factors into coordinate lines.
On the completely nonzero native sector the forbidden factor is removed,
leaving one affine-line condition.

These source-diagonal/shared-potential lanes are already separately typed in
the C01 native-Mellin ledger.

Therefore every live ratio fibre is a degree-\(\le2\) algebraic carrier.

---

## 4. Fibre cap implies an \(LK^3\) off-diagonal bound

Suppose that on the retained live book,
\[
\boxed{
n_{ij}(\lambda)\le L
}
\tag{11}
\]
for every distinct source pair \((i,j)\) and every live \(\lambda\).

Then
\[
n(n-1)\le (L-1)n\le Ln.
\]

Using (6),
\[
E_{ij}^{\rm off}
\le
L\sum_\lambda n_{ij}(\lambda)
\le LK.
\tag{12}
\]

There are at most \(K^2\) ordered source pairs. Hence
\[
\boxed{
E_{\rm off}:=\sum_{i\ne j}E_{ij}^{\rm off}\le LK^3.
}
\tag{13}
\]

The natural target-diagonal floor is \(K^3\); every power above it must come
from a power-rich conic fibre.

---

## 5. Converse inverse

Let
\[
L_{\max}
=
\max_{i\ne j,\lambda}n_{ij}(\lambda).
\]

Equation (13) gives
\[
E_{\rm off}\le L_{\max}K^3.
\]

Thus
\[
\boxed{
L_{\max}\ge \frac{E_{\rm off}}{K^3}.
}
\tag{14}
\]

In particular, if
\[
E_{\rm off}\ge K^{3+\eta},
\]
then
\[
\boxed{
L_{\max}\ge K^\eta.
}
\tag{15}
\]

So there exist

- two actual source leaves \(R_i,R_j\);
- one genuine native ratio \(\lambda\);
- one degree-\(\le2\) carrier from (7);

containing at least \(K^\eta\) actual target leaves of the synchronized
book.

Because the book is globally root-private, these are genuinely distinct
four-root physical records.

---

## 6. Weighted form

Give target leaves nonnegative equal-dyadic weights \(w_k\). For fixed source
pair put
\[
m_{ij}(\lambda)
=
\sum_{k:R_{ij}(k)=\lambda}w_k.
\]

The off-diagonal weighted collision is
\[
\sum_\lambda
\left[
m_{ij}(\lambda)^2
-
\sum_{k:R_{ij}(k)=\lambda}w_k^2
\right].
\]

If every ratio fibre has total weight at most \(L_w\), then
\[
m_\lambda^2\le L_wm_\lambda
\]
after normalizing the common dyadic atom size.

The same argument therefore gives a weighted source-pair bound in terms of
the maximum physical conic-fibre mass. On one dyadic book it reduces to
(13)--(15).

No character orthogonality beyond the one native character is used.

---

## 7. Relation to existing row-score line/hyperbola theorems

The geometry in (7) is the same line/rectangular-hyperbola geometry already
appearing in the fixed-row native-product incidence theorems.

Those theorems prove constant intersection after an **original row-score
curve is fixed**.

The synchronized CRT heavy book does not presently keep one such original
row-score curve on the target side. Its leaves vary across the deterministic
row/column structure.

Therefore one may not simply insert the old constant intersection theorem
globally.

What is now isolated is exactly the missing aggregation:
\[
\boxed{
\text{many book leaves on one source-pair ratio conic}.
}
\]

This is a much narrower object than arbitrary synchronized spectral
strictness.

---

## 8. Exact-carrier interface

Main already pays bounded-degree **characteristic-zero exact carriers** once
their occupancy exceeds the square-root cell threshold, via the recovered
cross-prime rich-carrier incidence theorem.

Equation (15) currently gives a carrier only modulo the native prime \(q\).

The remaining arithmetic bridge is therefore:

> if a synchronized root-private same-exact-level book contains
> \(K^\eta\) leaves on one modular ratio conic (7), either
> those leaves contain a power-rich subset on one bounded-degree exact
> integer carrier, or the modular conic occupancy itself satisfies a strong
> enough integer-lift upper.

This is the precise modular-to-characteristic-zero lift needed by the
whole-book native-Mellin route.

---

## 9. Strategic consequence

Failure of native-Mellin strictness is no longer an amorphous spectral event.

It forces one explicit physical shape:
\[
\boxed{
\text{a power-rich line / rectangular-hyperbola fibre in the native
potential plane for one actual source pair.}
\]

So the next work should not seek another generic \(TT^*\) fibre.

It should attack the integer provenance of the leaves on (7), using:

- exact q-level equality;
- the frozen CRT p-row pair;
- one-pair-per-cell root injectivity;
- and the existing cross-prime carrier payment.

No global STATUS.md or HANDOFF.md edit is made.
