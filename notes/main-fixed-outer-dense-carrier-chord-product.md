# Dense proper outer rank-drop carrier forces a chord-curve product

**Status: PROVED dense two-leaf algebraic inverse. Scalar eighth remains OPEN.**

This continues
\`notes/main-fixed-outer-rankdrop-common-carrier-inverse.md\`.

That note shows that near-maximal critical common-boundary square mass forces
one of:

1. many identically-critical outer states; or
2. one positive-dimensional center carrier \(\Gamma\) which is rank-critical
   for \(K^{2-o(1)}\) actual outer states.

For a fixed shared \(\Gamma\), the outer states lie in the bounded-complexity
closed set

\[
Y_\Gamma
=
\{(A,V,B,W):F_{A,V,B,W}|_\Gamma\equiv0\}.
\]

If \(Y_\Gamma\) is proper, choose one nonzero bounded-degree polynomial

\[
H(A,V,B,W)
\tag{1}
\]

vanishing on all the selected outer states.

The identically-critical specialization branch has exactly the same form,
with

\[
H=c_{\alpha_*}.
\]

This note proves that a proper four-root relation carrying almost
quadratically many ordered pairs of leaves of one root-private book cannot
remain a generic two-sided correspondence:

\[
\boxed{
K^{2-o(1)}
\text{ outer incidences}
\Longrightarrow
\text{a bounded-degree chord-curve product}.
}
\]

---

## 1. Fix the real chord roles

A physical outer state consists of two actual book leaves

\[
(s,u)
\]

together with the deterministic finite port/boundary roles.

There are only \(O_P(1)\) possible choices of the selected target chord in
one leaf.  Starting with at least

\[
K^{2-\varepsilon}
\tag{2}
\]

outer incidences on (1), refine by these finite roles.

After a constant loss there are subsets

\[
\mathcal L,\mathcal R\subseteq\mathcal B
\]

and fixed role maps

\[
s\longmapsto x_s=(A_s,V_s)\in A^2,
\qquad
u\longmapsto y_u=(B_u,W_u)\in A^2
\tag{3}
\]

such that

\[
\boxed{
\#\{(s,u)\in\mathcal L\times\mathcal R:
H(x_s,y_u)=0\}
\ge
K^{2-\varepsilon}/C_P.
}
\tag{4}
\]

Because the book is root-private, two different leaves cannot produce the
same selected ordered chord.  Thus both maps in (3) are injective.

Write

\[
L=\{x_s:s\in\mathcal L\},
\qquad
R=\{y_u:u\in\mathcal R\}.
\]

Both are genuine sets of distinct physical chord points.

---

## 2. Dense incidence already forces large left and right populations

Let

\[
E
=
\#\{(x,y)\in L\times R:H(x,y)=0\}.
\]

By (4),

\[
E\gg K^{2-\varepsilon}.
\tag{5}
\]

Since every degree is at most \(K\),

\[
|L|,|R|
\ge
E/K
\gg
K^{1-\varepsilon}.
\tag{6}
\]

For \(y\in R\), put

\[
d_R(y)
=
\#\{x\in L:H(x,y)=0\}.
\]

Retain the high-degree right set

\[
R_{\rm hi}
=
\{y:d_R(y)\ge cK^{1-\varepsilon}\}.
\tag{7}
\]

Choosing \(c>0\) sufficiently small, the low-degree right points account for
at most half of (5). Hence

\[
\sum_{y\in R_{\rm hi}}d_R(y)\gg K^{2-\varepsilon}
\tag{8}
\]

and therefore

\[
\boxed{
|R_{\rm hi}|
\gg
K^{1-\varepsilon}.
}
\tag{9}
\]

Every retained right chord has almost linear left degree.

---

## 3. Two left fibres share polynomially many right chords

For a fixed left chord \(x\), let

\[
H_x(B,W)=H(x,B,W).
\]

First remove any left chord for which

\[
H_x\equiv0.
\tag{10}
\]

If there are already \(K^{1-O(\varepsilon)}\) such left chords, then the
coefficient equations of \(H\) as a polynomial in \((B,W)\) give a
one-sided bounded-degree left carrier; this is one of the conclusions
recorded in Section 6 below.

So suppose the identically-zero left fibres are not exponent-dominant.

Count pairs of non-identically-zero left fibres through high right points:

\[
\sum_{y\in R_{\rm hi}}
\binom{d_R(y)}2
\gg
K^{3-3\varepsilon}.
\tag{11}
\]

There are at most \(K^2\) ordered pairs of left chords. Hence two distinct
physical left chords

\[
x_1,x_2
\]

satisfy

\[
\boxed{
\#\{y\in R_{\rm hi}:
H_{x_1}(y)=H_{x_2}(y)=0\}
\gg
K^{1-3\varepsilon}.
}
\tag{12}
\]

Each \(H_{x_i}=0\) is a nonzero plane curve of degree at most
\(\deg H=O_P(1)\).

Two bounded-degree plane curves with no common irreducible component have
only \(O_P(1)\) common geometric points.

Therefore (12) forces a common irreducible plane curve

\[
\boxed{
C_R\subset\mathbf A^2_{B,W},
\qquad
\deg C_R=O_P(1),
}
\tag{13}
\]

and one component contains

\[
\boxed{
|C_R\cap R_{\rm hi}|
\gg
K^{1-3\varepsilon}.
}
\tag{14}
\]

Thus a polynomial fraction of the actual right outer chords lies on one
bounded-degree curve.

---

## 4. Almost linearly many left chords contain the same right curve

Every point in (14) has left degree at least \(cK^{1-\varepsilon}\).
Consequently the incidence mass between

\[
C_R\cap R_{\rm hi}
\]

and all left chords is at least

\[
\gg K^{2-4\varepsilon}.
\tag{15}
\]

If a left fibre \(H_x\) does not vanish identically on \(C_R\), Bézout gives

\[
\#(C_R\cap V(H_x))
=
O_P(1).
\tag{16}
\]

All such non-containing left chords contribute only \(O_P(K)\) incidences.

For \(\varepsilon<1/8\), (15) dominates that error. Hence

\[
\boxed{
\#\{x\in L:H_x|_{C_R}\equiv0\}
\ge
K^{1-O(\varepsilon)}.
}
\tag{17}
\]

One may safely record the explicit exponent \(1-5\varepsilon\).

Define

\[
X_{C_R}
=
\{x\in\mathbf A^2:
H_x|_{C_R}\equiv0\}.
\tag{18}
\]

This is a bounded-complexity Zariski-closed subset of the left chord plane:
reduce \(H(x,\cdot)\) in the bounded-degree coordinate ring of \(C_R\);
all remainder coefficients must vanish.

Equation (17) gives polynomially many physical left chord points in
\(X_{C_R}\).

---

## 5. Product curve or one-sided cylinder

There are now two possibilities.

### 5.1 Right-universal cylinder

If

\[
X_{C_R}=\mathbf A^2,
\]

then

\[
\boxed{
H(x,y)=0
\quad
\text{for every }x\in\mathbf A^2
\text{ and every }y\in C_R.
}
\tag{19}
\]

Equivalently,

\[
\boxed{
\mathbf A^2\times C_R
\subset V(H).
}
\tag{20}
\]

This is a genuine one-sided algebraic degeneracy: the right chord curve
alone forces the outer rank-drop relation independently of the left chord.

### 5.2 Proper left carrier

If

\[
X_{C_R}\ne\mathbf A^2,
\]

then \(X_{C_R}\) has dimension at most one.

It contains \(K^{1-O(\varepsilon)}\) distinct physical left chord points by
(17), so one irreducible component

\[
C_L\subset X_{C_R}
\]

has

\[
\boxed{
\deg C_L=O_P(1),
\qquad
|C_L\cap L|
\ge
K^{1-O(\varepsilon)}.
}
\tag{21}
\]

By the definition of \(X_{C_R}\),

\[
\boxed{
C_L\times C_R
\subset
V(H).
}
\tag{22}
\]

Thus the original almost-quadratic four-root relation contains a genuine
Cartesian product of two bounded-degree chord curves, each carrying a
polynomial fraction of the actual root-private book.

---

## 6. Symmetric one-sided exceptional branch

The left-fibre deletion (10) is itself algebraic.

Write

\[
H(A,V,B,W)
=
\sum_\beta
a_\beta(A,V)B^{\beta_1}W^{\beta_2}.
\]

Then

\[
H_x\equiv0
\]

means

\[
a_\beta(x)=0
\quad\text{for every }\beta.
\]

Hence if \(K^{1-O(\varepsilon)}\) physical left chords have identically zero
right fibres, they lie on the bounded-complexity left carrier

\[
X_{\rm univ}
=
\bigcap_\beta V(a_\beta).
\tag{23}
\]

Either \(X_{\rm univ}\) contains a bounded-degree curve \(C_L\) with
\(K^{1-O(\varepsilon)}\) actual chords, in which case

\[
\boxed{
C_L\times\mathbf A^2
\subset V(H),
}
\tag{24}
\]

or the number of such physical chords is \(O_P(1)\).

The symmetric statement holds with left and right interchanged.

So all dense branches are of the same type: a one-sided cylinder or a
two-sided product of chord curves.

---

## 7. Dense outer-carrier inverse

We may summarize Sections 1--6 as follows.

> **Theorem (dense proper outer carrier).**
> Let \(H(A,V,B,W)\) be a fixed nonzero bounded-degree polynomial.
> On a root-private \(K\)-book, after finite physical role refinement,
> suppose
> \[
> \#\{(s,u):H(x_s,y_u)=0\}
> \ge K^{2-\varepsilon}.
> \]
> Then, for sufficiently small fixed \(\varepsilon>0\), one of:
>
> 1. **left cylinder**
>    \[
>    C_L\times\mathbf A^2\subset V(H);
>    \]
> 2. **right cylinder**
>    \[
>    \mathbf A^2\times C_R\subset V(H);
>    \]
> 3. **two-sided product**
>    \[
>    C_L\times C_R\subset V(H);
>    \]
>
> holds for bounded-degree physical chord curves with
> \[
> |C_L\cap L|,
> |C_R\cap R|
> \ge
> K^{1-O(\varepsilon)}
> \]
> whenever the corresponding side is present.

Thus

\[
\boxed{
\text{near-quadratic proper outer rank-drop carrier}
\Longrightarrow
\text{near-Cartesian chord-curve structure}.
}
\tag{25}
\]

This uses only the actual root-private chord points and Bézout.  No random
model, Fourier projector, or ambient point-count assumption is inserted.

---

## 8. Consequence for the positive-to-signed diffuse branch

Combine this theorem with the common-center-carrier inverse.

If the critical boundary-square remains near the full \(K^4G^{-8}\) scale,
then the broad-label branch now has only the following possibilities:

1. a universal center-critical carrier;
2. a one-sided bounded-degree chord curve which forces rank drop against
   arbitrary opposite target chord;
3. a product
   \[
   C_L\times C_R
   \]
   of two bounded-degree chord curves, each populated by
   \(K^{1-o(1)}\) actual root-private outer records.

The previous arbitrary four-variable outer correspondence has disappeared.

This is the strongest current algebraic form of the failed lossless
positive-to-mixed transfer.

---

## 9. Exact next target

The next task is now finite and physical:

> classify the one-sided and product chord-curve branches under the same
> fixed exact nonzero book level \(h\), fixed CRT rows, and original outer
> record provenance.

A useful terminal theorem would prove one of:

1. a one-sided cylinder is contained in an already-paid denominator,
   repeated-score, or source/target alignment lane;
2. two populated chord curves \(C_L,C_R\) force a bounded-degree exact
   four-root carrier for the corresponding outer records, hence enter the
   cross-prime rich-carrier payment;
3. an explicit synchronized cubic counterfamily realizes such a product,
   proving that the present rank-drop route is genuinely sharp.

No further global Schwartz--Zippel estimate can improve this branch; the
remaining issue is the exact physical lift of these chord-curve products.
