# A01 — quadratic endpoint-transition chirps form a bounded large-sieve frame

Status: **PROVED complete-field kernel.**  Application to the final
row-coupled physical weights remains OPEN.

This gives an elementary complete-field kernel directly in the exact
endpoint-transition coordinates used by the live carry problem.  It is
different from the earlier cofactor orthogonality: after changing from the
base endpoint to the derivative-potential increment, the **full cubic
transition phase** becomes quadratic, and the family over all nonzero gaps
has bounded frame norm.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and
\[
\phi(X)=3aX^2+2bX.
\]
Work modulo a good prime
\[
p\nmid 6a.
\]

## 1. Exact endpoint-transition normal form

Fix a nonzero transition gap
\[
h\in\mathbf F_p^\times
\]
and write
\[
u'=u+h.
\]
Put
\[
\xi
=
\phi(u+h)-\phi(u).
\]
Then
\[
\boxed{
\xi
=
h(6au+3ah+2b).
}
\tag{1}
\]
For fixed \(h\ne0\), this is a bijective affine change
\[
u\longleftrightarrow \xi
\]
over \(\mathbf F_p\).

A direct calculation gives the integer polynomial identity
\[
\boxed{
12ah\,[P(u+h)-P(u)]
=
\xi^2
+(12ac-4b^2)h^2
+3a^2h^4.
}
\tag{2}
\]

Thus, writing
\[
\kappa=12ac-4b^2,
\]
the complete cubic transition phase in the \(\xi\)-coordinate is
\[
\boxed{
\tau_h(\xi)
=
\frac{\xi^2}{12ah}
+\frac{\kappa h}{12a}
+\frac{ah^3}{4}.
}
\tag{3}
\]

So the nonlinear endpoint transition is a quadratic chirp whose quadratic
coefficient is proportional to \(h^{-1}\).

## 2. Pairwise correlations are Gauss sums

Fix
\[
s\in\mathbf F_p^\times
\]
and define the normalized chirp vector
\[
v_h(\xi)
=
p^{-1/2}e_p(s\tau_h(\xi)).
\tag{4}
\]

For \(h=k\),
\[
\langle v_h,v_k\rangle=1.
\]
For \(h\ne k\),
\[
\langle v_h,v_k\rangle
=
\frac1p
e_p(\text{row phase})
\sum_{\xi\in\mathbf F_p}
e_p\!\left(
\frac{s}{12a}
\left(\frac1h-\frac1k\right)\xi^2
\right).
\]
Hence
\[
\boxed{
|\langle v_h,v_k\rangle|
=
p^{-1/2}.
}
\tag{5}
\]

This is already square-root cancellation for every pair of distinct gaps.

## 3. The whole family has bounded frame norm, not a Gershgorin loss

The pairwise bound (5) alone would allow a spurious \(p^{1/2}\) Gram loss.
The phases have additional Paley structure.

Let \(\chi\) be the quadratic character.  The quadratic Gauss formula shows
that, after conjugating the Gram matrix by a diagonal unitary matrix,
\[
G-I
=
\frac{\varepsilon_p}{\sqrt p}\,
H,
\tag{6}
\]
up to a fixed unit scalar, where
\[
H_{h,k}
=
\begin{cases}
\chi(k-h),&h\ne k,\\
0,&h=k,
\end{cases}
\qquad h,k\in\mathbf F_p^\times.
\tag{7}
\]

The full \(p\times p\) Paley convolution matrix
\[
\widetilde H_{x,y}=\chi(y-x)
\]
on \(\mathbf F_p\) has additive-Fourier eigenvalues equal to quadratic
Gauss sums (and \(0\) at the trivial frequency).  Therefore
\[
\|\widetilde H\|_{\rm op}=\sqrt p.
\]
The matrix \(H\) is a principal compression, so
\[
\|H\|_{\rm op}\le\sqrt p.
\]
Equation (6) yields
\[
\boxed{
\|G\|_{\rm op}\le2.
}
\tag{8}
\]

Consequently, for arbitrary complex gap coefficients \(a_h\),
\[
\boxed{
\sum_{\xi\in\mathbf F_p}
\left|
\sum_{h\ne0}
a_h\,e_p(s\tau_h(\xi))
\right|^2
\le
2p
\sum_{h\ne0}|a_h|^2.
}
\tag{9}
\]

This is a complete large-sieve inequality at the orthogonality scale
\(p\), with only an absolute factor \(2\).

## 4. Relation to the live common-carry cell

For a row-internal carry edge between chords
\[
(x,y),\qquad (z,w),
\]
the two endpoint transitions are
\[
x\to z,\qquad y\to w.
\]
Put
\[
h_1=z-x,\qquad
h_2=w-y,
\]
and
\[
\xi_1=\phi(z)-\phi(x),\qquad
\xi_2=\phi(w)-\phi(y).
\]
Then the exact carry is
\[
t
=
[P(x)-P(z)]-[P(y)-P(w)]
\]
up to the fixed orientation convention, and each endpoint term is governed
by (2)--(3).

Modulo the genuine first prime \(p\mid t\), the carry equality is therefore
an equality between two quadratic transition chirps.

Thus the final zero-mode problem can be expressed using two copies of the
bounded frame (9), rather than a generic degree-three trace family.

This is potentially useful because the latest A01 self-bootstrap localizes a
bad cell to superlinearly many tiny score rows.  The row geometry is already
mutual-Sidon; the remaining common-carry condition now has an explicit
quadratic-chirp kernel in the endpoint transition gaps.

## 5. Exact integer fibre of a nonzero potential increment

Identity (1) also gives a simple Archimedean fact.

Over the integers,
\[
3a\phi(u)+b^2=(3au+b)^2.
\]
Hence if
\[
\xi=\phi(u')-\phi(u)\ne0
\]
is fixed, then
\[
(3au'+b)^2-(3au+b)^2=3a\xi.
\]
Factoring the difference of squares gives
\[
\boxed{
\#\{(u,u')\in A^2:
\phi(u')-\phi(u)=\xi\}
\ll_{P,\eta}M^\eta.
}
\tag{10}
\]

Therefore fixing two nonzero endpoint-potential increments
\[
(\xi_1,\xi_2)
\]
leaves only
\[
M^\eta
\]
physical four-endpoint transitions.  This is an exact-integer counterpart
to the finite-field mutual-Sidon input.

## 6. Limitation

Equation (9) acts on coefficients depending only on the gap index \(h\).
The actual physical edge coefficient, written in \((h,\xi)\) coordinates,
can depend on both variables.  Therefore one may **not** apply (9) after
arbitrary absolute-value majorization.

The intended use is after the shared-root / switching factorization has
produced a common vector in the \(\xi\)-coordinate, or inside a bilinear form
where one endpoint side can be frozen before the gap sum.

So this theorem replaces the need for a generic trace-sheaf estimate at the
complete-kernel level, but it does not by itself solve the row-normalized
zero mode.
