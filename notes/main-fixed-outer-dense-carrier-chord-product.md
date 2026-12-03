# Dense outer rank-drop variety forces a chord-curve product

**Status: PROVED dense two-leaf algebraic inverse for the full shared-carrier
outer ideal. Scalar eighth remains OPEN.**

This strengthens the first version of this checkpoint and should be used in
its place.

Continue
\`notes/main-fixed-outer-rankdrop-common-carrier-inverse.md\`.
There, near-maximal book-local rank-drop square mass forces either

1. polynomially many identically-critical outer states; or
2. one bounded-degree positive-dimensional center carrier
   \[
   \Gamma\subset\mathbf A^3
   \]
   with \(K^{1-o(1)}\) actual centers such that
   \[
   F_d|_\Gamma\equiv0
   \]
   for \(K^{2-o(1)}\) actual outer states \(d\).

For a fixed \(\Gamma\), do **not** keep only one remainder coefficient.
Define the complete outer critical variety

\[
\boxed{
Y_\Gamma
=
\{d=(A,V,B,W):F_d|_\Gamma\equiv0\}
\subset\mathbf A^2_L\times\mathbf A^2_R.
}
\tag{1}
\]

Using any bounded-degree presentation of \(\Gamma\), reduce
\(\mathcal F(X,j_1,j_2;A,V,B,W)\) in its coordinate ring.  The finitely many
remainder coefficients

\[
H_1(A,V,B,W),\ldots,H_m(A,V,B,W)
\tag{2}
\]

have bounded degree and cut out \(Y_\Gamma\) set-theoretically after adding a
bounded list of presentation charts.  Thus \(Y_\Gamma\) has bounded
complexity depending only on \(P\).

The same statement applies to the identically-critical specialization
branch: take the full coefficient ideal of \(F_d\) in the center variables,
not one chosen coefficient.

The main theorem below is therefore about a bounded-complexity algebraic
set \(Y\subset\mathbf A^2\times\mathbf A^2\), not a single equation.

---

## 1. Physical dense bipartite incidence

After the finite real role refinement, every outer state selects one actual
target chord from each outer record.  Root privacy makes the selected chord
maps injective:

\[
s\mapsto x_s=(A_s,V_s),\qquad
u\mapsto y_u=(B_u,W_u).
\tag{3}
\]

Let

\[
L=\{x_s\},\qquad R=\{y_u\},
\qquad |L|,|R|\le K.
\]

Assume

\[
\boxed{
E_Y
:=
\#\{(x,y)\in L\times R:(x,y)\in Y\}
\ge K^{2-\varepsilon}.
}
\tag{4}
\]

This is exactly what the common-carrier inverse supplies for
\(Y=Y_\Gamma\), up to the harmless fixed role factor.

For \(x\in L\), denote the full right fibre

\[
Y_x=\{y\in\mathbf A^2:(x,y)\in Y\}.
\tag{5}
\]

Each \(Y_x\) has bounded algebraic complexity.

---

## 2. One-sided full fibres are already cylinders

Let

\[
L_{\rm full}
=
\{x\in L:Y_x=\mathbf A^2\}.
\tag{6}
\]

The condition \(Y_x=\mathbf A^2\) means that every polynomial in the finite
defining list (2), after specializing \(x\), is identically zero in the
right variables.  Hence the locus

\[
X_{\rm full}
=
\{x:Y_x=\mathbf A^2\}
\tag{7}
\]

is a bounded-complexity Zariski-closed subset of the left chord plane.

If

\[
|L_{\rm full}|\ge K^{1-O(\varepsilon)},
\]

then either \(X_{\rm full}=\mathbf A^2\), so

\[
\boxed{
\mathbf A^2\times\mathbf A^2\subset Y,
}
\tag{8}
\]

or one bounded-degree curve \(C_L\subset X_{\rm full}\) contains
\(K^{1-O(\varepsilon)}\) actual left chords and

\[
\boxed{
C_L\times\mathbf A^2\subset Y.
}
\tag{9}
\]

The right-full case is symmetric.

Below discard the non-dominant full fibres.  The remaining right fibres are
proper algebraic subsets of \(\mathbf A^2\), each a union of
\(O_P(1)\) bounded-degree curves and \(O_P(1)\) points.

---

## 3. Dense incidence forces two left fibres to share a right curve

After removing low-degree right points exactly as in the previous version,
there is a set

\[
R_{\rm hi}\subset R,
\qquad
|R_{\rm hi}|\ge K^{1-O(\varepsilon)},
\tag{10}
\]

such that every \(y\in R_{\rm hi}\) is incident to

\[
\ge K^{1-O(\varepsilon)}
\]

non-full left fibres.

Count pairs of left fibres through one high right point.  Some two distinct
left chords \(x_1,x_2\) have

\[
\boxed{
|R_{\rm hi}\cap Y_{x_1}\cap Y_{x_2}|
\ge K^{1-O(\varepsilon)}.
}
\tag{11}
\]

The intersection of two bounded-complexity proper subsets of the plane is
bounded unless they share a one-dimensional irreducible component.
Therefore there is a bounded-degree irreducible right chord curve

\[
\boxed{
C_R\subset Y_{x_1}\cap Y_{x_2}
}
\tag{12}
\]

with

\[
\boxed{
|C_R\cap R_{\rm hi}|
\ge K^{1-O(\varepsilon)}.
}
\tag{13}
\]

This curve is contained in the **full** fibre variety for both \(x_1,x_2\):
every defining equation of \(Y\) vanishes on it.

---

## 4. Almost linearly many left fibres contain the same full right curve

Let

\[
R_0=C_R\cap R_{\rm hi}.
\]

The total \(Y\)-incidence mass between \(R_0\) and left chords is

\[
\ge K^{2-O(\varepsilon)}.
\tag{14}
\]

If a proper left fibre \(Y_x\) does not contain \(C_R\), then each of its
boundedly many curve components meets \(C_R\) in only \(O_P(1)\) points.
Hence

\[
|Y_x\cap C_R|=O_P(1).
\tag{15}
\]

All non-containing left fibres together contribute only \(O_P(K)\)
incidences to (14).  Therefore

\[
\boxed{
|\{x\in L:C_R\subset Y_x\}|
\ge K^{1-O(\varepsilon)}.
}
\tag{16}
\]

Define

\[
X_{C_R}
=
\{x:C_R\subset Y_x\}.
\tag{17}
\]

Again this is a bounded-complexity Zariski-closed subset of the left chord
plane: reduce every defining polynomial of \(Y\) modulo a bounded
presentation of \(C_R\) and set all remainders to zero.

If \(X_{C_R}=\mathbf A^2\), then

\[
\boxed{
\mathbf A^2\times C_R\subset Y.
}
\tag{18}
\]

Otherwise one irreducible bounded-degree curve

\[
C_L\subset X_{C_R}
\]

contains \(K^{1-O(\varepsilon)}\) actual left chord points, and

\[
\boxed{
C_L\times C_R\subset Y.
}
\tag{19}
\]

So the product/cylinder conclusion holds for the **entire shared rank-drop
outer variety**.

---

## 5. Full-variety product theorem

> **Theorem.**
> Let \(Y\subset\mathbf A^2\times\mathbf A^2\) be any fixed
> bounded-complexity Zariski-closed set.  Let \(L,R\) be injective physical
> chord sets of size at most \(K\).  If
> \[
> |Y\cap(L\times R)|\ge K^{2-\varepsilon},
> \]
> then, for sufficiently small fixed \(\varepsilon\), at least one of:
>
> 1. \(Y=\mathbf A^4\);
> 2. \(C_L\times\mathbf A^2\subset Y\);
> 3. \(\mathbf A^2\times C_R\subset Y\);
> 4. \(C_L\times C_R\subset Y\);
>
> occurs, where each present chord curve has bounded degree and contains
> \(K^{1-O(\varepsilon)}\) actual physical chord points.

Applied to \(Y_\Gamma\),

\[
\boxed{
C_L\times C_R\subset Y_\Gamma
}
\tag{20}
\]

means the strong identity

\[
\boxed{
F_{x,y}|_\Gamma\equiv0
\quad
\text{for every }(x,y)\in C_L\times C_R,
}
\tag{21}
\]

not merely the vanishing of one auxiliary outer polynomial.

Likewise a right cylinder means

\[
\boxed{
F_{x,y}|_\Gamma\equiv0
\quad
\forall x\in\mathbf A^2,\ y\in C_R.
}
\tag{22}
\]

This stronger typing is the correct input for target-direction
transversality.

---

## 6. Consequence for the local normalization frontier

Combine the common-center-carrier inverse with this full-variety theorem.

If the critical common-boundary square remains at
\(K^{4-o(1)}G^{-8}\), then after finite role refinement one reaches one of:

1. **full universal rank drop**
   \[
   Y_\Gamma=\mathbf A^4;
   \]
2. **one-sided cylinder**
   \[
   C_L\times\mathbf A^2\subset Y_\Gamma
   \quad\text{or}\quad
   \mathbf A^2\times C_R\subset Y_\Gamma;
   \]
3. **two-sided product**
   \[
   C_L\times C_R\subset Y_\Gamma;
   \]
4. the analogous outer-specialization coefficient-ideal branch.

In every nontrivial case the populated chord curves contain
\(K^{1-o(1)}\) genuine root-private book leaves.

Therefore the previous arbitrary boundary-dependent Jacobian surfaces and
the arbitrary four-variable outer correspondence have both disappeared.

---

## 7. Exact successor

The next theorem can now legitimately ask for **target-parametric
transversality** of the actual universal Jacobian:

> classify positive-dimensional center carriers \(\Gamma\) for which
> \[
> F_{x,y}|_\Gamma\equiv0
> \]
> on a product of positive-dimensional target-chord families.

A one-sided cylinder is especially rigid because one target chord is
arbitrary.  If the only such \(\Gamma\) lie in the already-paid
denominator/source-alignment/repeated-root charts, the cylinder branches
are removed.

If a genuine live product \(C_L\times C_R\) survives, it is an explicit
algebraic sharpness model and should be attacked using the synchronized
exact-level/CRT lift data rather than another Fourier projector.

No scalar theorem is claimed here.
