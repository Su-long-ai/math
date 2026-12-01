# A01 — exact affine-center fibres are fifth-scale, but modular center collapse remains

Status: **PROVED exact-centre bound + obstruction.** This shows that the affine-center successor from the all-switch spectral obstruction is useful only if its modular collapse is controlled with signs or cross-prime provenance.

Work in the pure-cubic normalization, at one fixed nonzero scalar level \(t\).
For one record
\[
r=(x,y,z,w)
\]
write
\[
\Sigma=x+y+z+w,
\]
\[
C=x^3+w^3,
\]
\[
A=3(x^2+w^2),\qquad
B=3(y^2+z^2).
\]
For two same-level records \(r_0,r_1\), put
\[
L=\Sigma_1-\Sigma_0,\qquad
\tau=C_1-C_0.
\]
On the surviving A02 sector \(L\ne0\pmod p\), the centered label is
\[
W_\square=-(A_1-A_0)(B_1-B_0),
\]
and define the exact rational affine center
\[
\Theta
=
\tau+\frac{W_\square}{6L}
=
\tau-\frac{(A_1-A_0)(B_1-B_0)}{6L}.
\tag{1}
\]

Modulo the genuine first prime,
\[
\chi(W_\square)=\chi(-6L)\chi(\tau-\Theta).
\]

## 1. Fix a base record and an exact center

Fix \(r_0\), one nonzero exact integer \(L\), and one attained exact rational value \(\Theta\). A partner \(r_1\) has
\[
\Sigma_1=S:=\Sigma_0+L.
\tag{2}
\]

Let
\[
h=(x_1+w_1)-(y_1+z_1),
\qquad
q=(x_1^2+w_1^2)-(y_1^2+z_1^2).
\]
Put
\[
Q=(x_1^2+w_1^2)+(y_1^2+z_1^2).
\]
The pure-cubic level identity gives
\[
\boxed{
6hQ
=
8t-6Sq+h(3S^2+h^2).
}
\tag{3}
\]

Thus, away from \(h=0\),
\[
A_1=\frac{3}{2}(Q+q),\qquad
B_1=\frac{3}{2}(Q-q),
\]
and
\[
C_1
=
\frac{3s u-s^3}{2},
\qquad
s=\frac{S+h}{2},\quad
u=\frac{Q+q}{2},
\tag{4}
\]
are rational functions of \((h,q)\) with denominator a power of \(h\).

Insert (3)--(4) into
\[
6L(C_1-C_0-\Theta)
-(A_1-A_0)(B_1-B_0)=0.
\tag{5}
\]
After multiplying by \(16h^2\), one obtains a polynomial equation
\[
\boxed{
\mathcal C_{r_0,L,\Theta}(h,q)=0
}
\tag{6}
\]
of total degree at most \(6\).

Crucially it is never the zero polynomial. Its coefficient of \(q^2\) is
\[
\boxed{
36(h^2-S^2),
}
\tag{7}
\]
independent of the base record and of \(\Theta\).

The possible \(h=0\) records lie on the additional line \(h=0\).

## 2. Adaptive bounded-degree curve theorem

The repository's adaptive curve theorem in notes/weighted-horizontal-cuts.md states that on every fixed nonzero cubic level, one arbitrary real algebraic curve of fixed degree in the \((h,q)\)-plane contains only
\[
O_\eta(M^\eta n)
\]
actual four-root blocks.

Apply it to (6), together with the line \(h=0\). Therefore, uniformly in the entire first record and in every attained exact center,
\[
\boxed{
\#\{r_1:
t(r_1)=t,\,
\Sigma_1-\Sigma_0=L,\,
\Theta(r_0,r_1)=\Theta
\}
\ll_\eta
M^\eta n.
}
\tag{8}
\]

The curve is chosen after the first record is known, which is exactly the quantifier allowed by the adaptive theorem.

## 3. Global exact-center count

There are at most \(n^4\) choices for the first record. Consequently every prescribed exact pair
\[
(L,\Theta)
\]
carries at most
\[
\boxed{
O_\eta(M^\eta n^5)
}
\tag{9}
\]
ordered same-level record pairs.

Thus a super-fifth collision reservoir cannot concentrate on a subpower menu of exact affine centers.

In particular, an \(n^{5+\delta'}\) reservoir forces at least
\[
n^{\delta'-o(1)}
\]
distinct attained exact centers.

## 4. Why this still does not close the first-prime problem

The character identity only sees
\[
(L,\Theta)\pmod p.
\]
Although \(L=O(M)\) has only \(M^{o(1)}\) lifts at \(p=M^{1-o(1)}\), the exact center has natural height up to \(M^{O(1)}\) and many different exact centers may reduce to the same residue.

Therefore (9) does not give the required modular center-energy bound.

This is the same missing phenomenon seen in the all-switch spectral theorem:

- exact labels are already fifth-scale thin;
- reduction modulo the record's own first prime can reassemble many exact labels;
- positive incidence loses one full physical root scale.

## 5. Pairwise surface intersection reproduces the \(n^{-1}\) barrier

There is a second way to see the same boundary.

For fixed \(L,\Theta\), if two distinct base records \(r_0,r_0'\) share one target \(r_1\), then
\[
\Sigma_0=\Sigma_0'.
\]
Subtracting their two center equations gives an affine relation
\[
(B_0'-B_0)A_1
+
(A_0'-A_0)B_1
=
\text{constant}.
\tag{10}
\]

At fixed \(t\) and fixed target unsigned sum, (10) again becomes a bounded-degree algebraic curve in the target \((h,q)\)-plane. Hence two center-surfaces may share
\[
O(M^\eta n)
\]
physical targets, and the adaptive theorem does not improve this to a constant.

With genuine atoms of size at most \(n^{-2}\), the common-target weighted intersection is therefore only
\[
M^\eta n^{-1},
\]
which inserted into the standard weighted incidence Cauchy argument reproduces an \(n^{-1/2}\) pointwise correlation scale and an \(n^{-1}\) energy scale.

That is exactly A02's current Fourier--Mellin barrier.

## 6. Consequence

The affine-center reformulation is algebraically correct and exact-center thin, but **positive affine-center incidence cannot supply the missing power**.

The remaining viable mechanisms are now only:

1. retain the multiplicative-character sign while different center residues interact;
2. exploit repeated prime colors on shared-root rich stars / rectangles;
3. transfer the modular collapse to A02/A04/A09 mixed-resultant or eliminant coordinates.

Another positive center menu bound would re-prove (9) without addressing the live obstruction.
