# C4 / ℓ=2: the twelve-root four-record atlas and the exact raw-curl interface

**Branch:** \`research/c4-l2-positive-closure-20261204\`  
**Status:** exact identities; also a placement no-go for the existing Cartesian raw-resultant operator. The unrestricted \(\ell=2\) count remains OPEN.

This note keeps the same canonical twelve-root hollow lift used in the preceding
checkpoints and records a piece of structure that is easy to lose when the
six translate blocks are compressed to the three matching levels.

For **each** of the three opposite-edge matchings, the same twelve incidence
roots form four genuine, clean, four-root records at one common exact scalar
level. Their ordinary and quadratic defects form a \(2\times2\) matrix whose
mixed finite differences are precisely the raw Hamiltonian circulations of
the four cross edges.

This is the correct same-root interface to the native \((h,v)\) decoders. It
does **not** by itself produce the Cartesian source/target matrix required by
the existing bare-resultant spectral normal form.

## 1. Incidence-root notation

Let the four physical positions be
\[
v_0,v_1,v_2,v_3
\]
and for every edge \(e=ij\) let \(b_{ij}=b_{ji}\) be its selected translate
block. Write
\[
\xi_i^{ij}\in A
\]
for the selected actual root at the incidence of physical vertex \(i\) and
block \(ij\), so
\[
P(\xi_i^{ij})=v_i-b_{ij}.
\tag{1}
\]

The hollow twelve-root lift means that the twelve roots
\[
\{\xi_i^{ij}:i\in\{j,k\},\ 0\le j<k\le3\}
\]
are pairwise distinct, and the nonincidence cells
\[
v_k-b_{ij}\notin P(A)
\qquad(k\notin\{i,j\})
\tag{2}
\]
are genuine holes.

After the fixed integral affine depression write
\[
P(X)=X^3+\kappa X
\tag{3}
\]
up to the harmless global scale already used elsewhere in the repository.

For one selected edge \(ij\), define its raw first and second chord moments
\[
J_{ij}=\xi_j^{ij}-\xi_i^{ij},
\qquad
Q_{ij}=(\xi_j^{ij})^2-(\xi_i^{ij})^2.
\tag{4}
\]

## 2. One opposite matching gives four true records at one exact level

Take the matching
\[
01\mid23
\]
and put
\[
t_0=b_{23}-b_{01}.
\tag{5}
\]

For every cross edge
\[
ik,\qquad i\in\{0,1\},\quad k\in\{2,3\},
\]
define the ordered four-root record
\[
\mathfrak q_{ik}^{(0)}
=
\bigl(
\xi_k^{ik},\ \xi_i^{ik};\
\xi_k^{23},\ \xi_i^{01}
\bigr),
\tag{6}
\]
with the scalar convention
\[
P(a)-P(b)-P(c)+P(d).
\]

Using (1),
\[
\begin{aligned}
&P(\xi_k^{ik})-P(\xi_i^{ik})
-P(\xi_k^{23})+P(\xi_i^{01})\\
&=(v_k-v_i)-(v_k-b_{23})+(v_i-b_{01})
=b_{23}-b_{01}
=t_0.
\end{aligned}
\tag{7}
\]

Thus the four records
\[
\mathfrak q_{02}^{(0)},\
\mathfrak q_{03}^{(0)},\
\mathfrak q_{12}^{(0)},\
\mathfrak q_{13}^{(0)}
\]
are all genuine exact-\(t_0\) records.

Their union uses **exactly** the twelve selected incidence roots:
the four cross-edge pairs contribute eight roots; the two roots on block
\(01\) and the two roots on block \(23\) are the four shared anchors.

The other two matchings
\[
02\mid13,\qquad 03\mid12
\]
give analogous four-record atlases at
\[
t_1=b_{13}-b_{02},
\qquad
t_2=b_{12}-b_{03}.
\tag{8}
\]

So the same twelve roots support twelve clean four-root records, grouped as
three \(2\times2\) same-level arrays.

## 3. Ordinary and quadratic defect matrices

For the \(01\mid23\) atlas define
\[
H_{ik}
=
\xi_k^{ik}-\xi_i^{ik}
-\xi_k^{23}+\xi_i^{01},
\tag{9}
\]
\[
V_{ik}
=
(\xi_k^{ik})^2-(\xi_i^{ik})^2
-(\xi_k^{23})^2+(\xi_i^{01})^2.
\tag{10}
\]

These are exactly the original raw ordinary and quadratic defects of the
four records (6), in the notation of the native five-root decoder.

Write the four cross-edge raw moments as \(J_{ik},Q_{ik}\). Then
\[
H_{ik}
=
J_{ik}+\xi_i^{01}-\xi_k^{23},
\tag{11}
\]
\[
V_{ik}
=
Q_{ik}+(\xi_i^{01})^2-(\xi_k^{23})^2.
\tag{12}
\]

Hence the mixed finite differences delete all shared anchors:
\[
\boxed{
\Delta_H^{(0)}
=
H_{02}-H_{03}-H_{12}+H_{13}
=
J_{02}-J_{03}-J_{12}+J_{13},
}
\tag{13}
\]
\[
\boxed{
\Delta_V^{(0)}
=
V_{02}-V_{03}-V_{12}+V_{13}
=
Q_{02}-Q_{03}-Q_{12}+Q_{13}.
}
\tag{14}
\]

These are literal characteristic-zero observables on the eight roots carried
by the Hamiltonian cross cycle
\[
0-2-1-3-0.
\]

The other two matchings give the two other independent Hamiltonian raw
circulations of \(K_4\).

## 4. The pure-cubic mixed defect is slaved to the ordinary curl

Let
\[
C_{ik}
=
(\xi_k^{ik})^3-(\xi_i^{ik})^3
-(\xi_k^{23})^3+(\xi_i^{01})^3.
\]
Equation (3) and the common exact level (7) give
\[
C_{ik}+\kappa H_{ik}=t_0.
\tag{15}
\]
Taking the mixed finite difference,
\[
\boxed{
\Delta_C^{(0)}
=
-\kappa\,\Delta_H^{(0)}.
}
\tag{16}
\]

For the pure cube this is simply
\[
\Delta_C^{(0)}=0.
\]

Thus the Hamiltonian ordinary curl is exactly the shifted two-dimensional
cubic-curve \(L^8\) coordinate used in the preceding Lai--Wu terminal; it is
not an invented label.

## 5. Adjacent atlas records are exactly in the five-root-gate geometry

Two adjacent entries of the \(2\times2\) atlas share one genuine anchor root.

For example,
\[
\mathfrak q_{02}^{(0)}
\quad\text{and}\quad
\mathfrak q_{03}^{(0)}
\]
share the actual root
\[
\xi_0^{01},
\]
while
\[
\mathfrak q_{02}^{(0)}
\quad\text{and}\quad
\mathfrak q_{12}^{(0)}
\]
share
\[
\xi_2^{23}.
\]

Therefore the existing local private-rectangle gate applies literally:
one full source quartet plus the shared target anchor is a true five-root
seed, and a genuinely supplied short menu for the target pair
\[
(H_{ik},V_{ik})
\]
would pay the corresponding directed pair at all hard \(U\).

The present identities do **not** supply such a menu. Equations (13)--(14)
show the exact missing information: moving to the neighboring record changes
the raw tags by one face curl, and those face/Hamiltonian curls are the broad
quantities left after the current fixed-defect cuts.

## 6. Why the bare-resultant spectral normal form cannot simply be inserted

The proved raw-resultant operator has kernel
\[
\psi\!\left(
\zeta(x-a)(x-b)(u-a)(u-b)
\right)
\]
on a Cartesian matrix of a source binary pair \((x,u)\) and a target binary
pair \((a,b)\). Its fourth Schatten trace then reads the literal
four-corner resultant curl.

The atlas (6) is **not** such a Cartesian matrix.

Indeed the pair
\[
(\xi_k^{ik},\xi_i^{ik})
\]
is the selected root pair of the cross block \(ik\). It depends on **both**
row index \(i\) and column index \(k\). It cannot be written, without an
additional theorem, as a source pair depending only on \(i\) and a target
pair depending only on \(k\).

Equivalently, although
\[
(H_{ik},V_{ik})
\]
is a genuine \(2\times2\) same-level array, its four raw resultants are not
the four evaluations of one fixed binary-pair kernel on a Cartesian product.

Therefore the sharp \(3p\) operator bound for the naked resultant is a valid
upper **only after** a Cartesian placement has independently been supplied.
The three-level switch does not manufacture that placement for free.

This is the same type boundary that made CP100 retract the earlier
same-record operator identification, now stated directly on the positive
hollow \(C_4\).

## 7. What the three switches add

The useful gain from switching is not a hidden Cartesianization. It is that
the same twelve roots carry **three different four-record atlases**, one for
each perfect matching.

Consequently the six edge raw first moments
\[
J_{01},J_{02},J_{03},J_{12},J_{13},J_{23}
\]
are observed through all three independent cycle coordinates
\[
\Delta_H^{(0)},\quad
\Delta_H^{(1)},\quad
\Delta_H^{(2)}.
\tag{17}
\]

These are a basis of the cycle space of the \(K_4\) edge cochain. Fixing
them determines the raw first-moment cochain modulo a vertex gradient.
The analogous statement holds for the quadratic moments.

Thus the surviving broad branch is sharply typed as:

> six actual cubic chords on \(K_4\), whose score differences form a vertex
> gradient, while their raw ordinary and quadratic cochains have broad cycle
> coordinates.

This is the right object for any next resultant, determinant, or
variable-horizontal chord theorem.

A successor that merely reuses a one-edge proper-book estimate or assumes a
same-record Cartesian operator does not use the new three-switch information.
