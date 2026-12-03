# C04 checkpoint 44 — the three one-edge spectrum-degenerate lanes contain only O(n) leaves in a rooted book

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED rooted-book elimination of all three C03 full-spectrum one-edge exceptions. Scalar eighth remains OPEN at signed/operator placement of the generic full-series return colour.

C03 checkpoint 70 reduces a \(J\)-rich rooted synchronized book to:

1. generic leaves, where ordered leaf pairs have \(K^{2-o(1)}\) distinct exact full-series B04 correspondence colours with diagonal weighted collision energy;
2. leaves for which one rooted B04 edge lies on one of the three one-edge spectrum-degenerate curves
   \[
   A_2=0,
   \tag{1}
   \]
   \[
   A_2-3A_1+3B=0,
   \tag{2}
   \]
   \[
   3A_1^2-4A_2B=0.
   \tag{3}
   \]

This checkpoint closes item 2 on an actual rooted book.

Fix the center physical chord
\[
c=(X_0,Y_0),
\qquad
g=X_0-Y_0.
\]
Let a leaf chord be
\[
d=(X,Y),
\]
and put
\[
\Delta X=X-X_0,\qquad
\Delta Y=Y-Y_0.
\]

For the role-switched B04 edge from the center chord to the leaf,
\[
(D,C,A,B)=(X,X_0,Y_0,Y),
\]
the exact shape is
\[
\alpha=\frac{Y_0-Y}{X_0-X},
\qquad
L=\frac{Y-X}{X_0-X}.
\tag{4}
\]

After substituting (4) and clearing the only denominator, the three
spectrum-degenerate conditions become the explicit nonzero polynomials

\[
\boxed{
\begin{aligned}
F_1(\Delta X,\Delta Y;g)
={}&
-\Delta X^3
+3\Delta X^2\Delta Y
-3\Delta X\Delta Y^2
+6g\Delta X\Delta Y\\
&+\Delta Y^3
-3g\Delta Y^2
+3g^2\Delta Y ,
\end{aligned}
}
\tag{5}
\]

\[
\boxed{
F_2(\Delta X,\Delta Y;g)
=
-\Delta X^3
+\Delta Y^3
-3g\Delta Y^2
+3g^2\Delta Y ,
}
\tag{6}
\]

and

\[
\boxed{
\begin{aligned}
F_3(\Delta X,\Delta Y;g)
={}&
-\Delta X^4
+4\Delta X^3\Delta Y
-6\Delta X^2\Delta Y^2
+12g\Delta X^2\Delta Y\\
&+4\Delta X\Delta Y^3
-12g\Delta X\Delta Y^2
+12g^2\Delta X\Delta Y
-\Delta Y^4 .
\end{aligned}
}
\tag{7}
\]

Here:

- \(F_1=0\) is exactly \(A_2=0\);
- \(F_2=0\) is exactly \(A_2-3A_1+3B=0\), i.e. zero multiplier product;
- \(F_3=0\) is exactly \(3A_1^2-4A_2B=0\), i.e. repeated nonunit multiplier.

The denominator powers are respectively
\[
(X-X_0)^3,\quad (X-X_0)^3,\quad (X-X_0)^4.
\]

Crucially,
\[
[\Delta X^3]F_1=-1,
\qquad
[\Delta X^3]F_2=-1,
\qquad
[\Delta X^4]F_3=-1.
\tag{8}
\]
Therefore none of the three polynomials can vanish identically for any fixed
center chord, including special center gaps \(g\).

For the reverse B04 orientation, the first two polynomials are merely
interchanged and the third is unchanged:
\[
F_1^{\rm rev}=F_2,\qquad
F_2^{\rm rev}=F_1,\qquad
F_3^{\rm rev}=F_3.
\tag{9}
\]

Hence the same bound applies simultaneously to both edges in every
leaf-center-leaf path.

---

## 1. Cartesian zero bound

Let \(A\) be the physical root set, \(|A|=n\).

A nonzero bivariate polynomial of total degree \(d\) has at most
\[
d\,n
\]
zeros on \(A\times A\).  This is the standard two-variable
Schwartz--Zippel induction and is valid here over the exact characteristic
field / integer embedding.

Applying this to (5)--(7),

\[
\#\{(X,Y)\in A^2:F_1=0\}\le 3n,
\tag{10}
\]
\[
\#\{(X,Y)\in A^2:F_2=0\}\le 3n,
\tag{11}
\]
\[
\#\{(X,Y)\in A^2:F_3=0\}\le 4n.
\tag{12}
\]

The singular denominator line \(X=X_0\) is already outside the live B04
chart; including it would only weaken the bound.

Thus for one fixed center chord,

\[
\boxed{
\#\{\text{spectrum-degenerate physical leaf chords}\}
\le 10n.
}
\tag{13}
\]

Finite role/orientation multiplicities only change the absolute constant.

---

## 2. Critical-book consequence

The current critical-saturation chain gives one rooted synchronized book with
\[
K\ge n^{2-\varepsilon-o(1)}
\tag{14}
\]
distinct physical leaves.

Equation (13) implies
\[
\boxed{
K_{\rm deg}\ll n,
}
\tag{15}
\]
while
\[
K_{\rm gen}
=
K-K_{\rm deg}
=
n^{2-\varepsilon-o(1)}
\tag{16}
\]
for every fixed \(\varepsilon<1\).

In particular,
\[
\frac{K_{\rm deg}}K
\le
n^{-1+\varepsilon+o(1)}
=o(1).
\tag{17}
\]

Therefore the near-critical rooted book is automatically generic for the
C03 full-series correspondence theorem after deleting only a power-small
fraction of leaves.

The three explicit one-edge spectrum curves cannot carry the critical
near-quadratic book.

---

## 3. Consequence for full-series dispersion

After deleting the \(O(n)\) exceptional leaves, C03 checkpoint 70 applies to
the remaining
\[
K_{\rm gen}=n^{2-\varepsilon-o(1)}
\]
leaves.

Hence ordered distinct leaf pairs occupy
\[
\boxed{
M^{-o(1)}K_{\rm gen}(K_{\rm gen}-1)
=
n^{4-2\varepsilon-o(1)}
}
\tag{18}
\]
distinct full exact two-edge correspondence colours.

For arbitrary leaf weights \(w_i\), the full-series colour collision remains
at diagonal scale:
\[
\boxed{
\sum_C \nu(C)^2
\le
M^{o(1)}
\left(\sum_i |w_i|^2\right)^2.
}
\tag{19}
\]

Thus the local algebraic exception in C03 checkpoint 70 is fully removed on
the critical rooted book.

---

## 4. Why this is stronger than fixed-colour finite fibres

C02 already proves that each spectrum-degenerate lane is finite after
sufficient physical colours such as \((h,t,\Omega)\) are fixed.

Equation (13) is different and stronger for the present carrier:

- no exact crossed level is fixed;
- no \(h\) or \(\Omega\) slice is fixed;
- no canonical \((a,U)\) direction is fixed;
- the book may range over near-linearly many ordinary defects \(J\);
- only the actual center physical chord is fixed.

So there is no hidden summation over the broad \(J\)-menu.

This is exactly the scope needed by the critical-saturation synchronized
book.

---

## 5. Updated C04/C03 frontier

Closed:

- generic full-series two-edge correspondence fibre: subpower;
- exact unit-germ fibre, even with moving levels: subpower;
- the old two-edge finite-jet universal divisor: not a genuine full-series
  obstruction;
- all three one-edge spectrum-degenerate lanes in a rooted book: \(O(n)\)
  leaves total.

Therefore the J-rich critical book has no remaining local algebraic
exception at power scale.

The live blocker is now only:

\[
\boxed{
\text{signed/operator placement of the generic full-series return
dispersion in the original scalar norm.}
}
\]

The full-series colour may be retained as a deterministic conflict colour or
bounded-fibre Hilbert decoration, but it must not be assigned a new Fourier
\(p^{-1}\) normalization.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
