# A02 — a six-to-one resultant / centered-phase star code

**Status: PROVED algebraic fibre theorem.**

The previous two-prime obstruction shows that an achieved resultant
\(D_{01}\) cannot help merely as a passive Hilbert label: it must be coupled
to an actual oscillatory coordinate.

For a fixed generic outer pair \(U_0,U_1\), the achieved resultant difference
and A03's quadratic pair potential provide exactly such a code.

## 1. Symmetric coordinates

Write
\[
U_i=(u_i,v_i),
\qquad
s_i=u_i+v_i,
\qquad
r_i=u_iv_i,
\qquad
Q_i=u_i^2+v_i^2.
\]

For the inner pair
\[
V=(y,z),
\qquad
S=y+z,
\qquad
R=yz,
\]
put
\[
\mathcal R_i(V)
=(u_i-y)(u_i-z)(v_i-y)(v_i-z).
\]

As in the existing two-resultant calculation,
\[
\mathcal R_i
=
R^2-s_iRS+r_iS^2+Q_iR-s_ir_iS+r_i^2.
\]

Hence
\[
D(V):=\mathcal R_0(V)-\mathcal R_1(V)
\]
is
\[
\boxed{
D(V)=A(S)R+B(S),
}
\tag{1}
\]
where
\[
A(S)
=(Q_0-Q_1)-S(s_0-s_1)
\tag{2}
\]
and
\[
B(S)
=(r_0-r_1)S^2-(s_0r_0-s_1r_1)S+(r_0^2-r_1^2).
\tag{3}
\]

Now let
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0,
\]
and use A03's quadratic root potential
\[
\phi(X)=3aX^2+2bX.
\]

For an inner pair define
\[
\Phi(V)=\phi(y)+\phi(z).
\]
In symmetric coordinates,
\[
\boxed{
\Phi(V)=C(S)-6aR,
}
\tag{4}
\]
with
\[
C(S)=3aS^2+2bS.
\tag{5}
\]

Thus both \(D\) and \(\Phi\) are linear in the same product coordinate
\(R=yz\).

## 2. Fixed \((D,\Phi)\) has absolute fibre at most six

Assume the generic outer condition
\[
\boxed{s_0\ne s_1.}
\tag{6}
\]

Fix exact values
\[
D(V)=d_0,
\qquad
\Phi(V)=\varphi_0.
\]

From (4),
\[
6aR=C(S)-\varphi_0.
\tag{7}
\]
Substitute this into (1):
\[
\boxed{
F_{d_0,\varphi_0}(S)
:=
A(S)\bigl(C(S)-\varphi_0\bigr)
-6a\bigl(d_0-B(S)\bigr)
=0.
}
\tag{8}
\]

The polynomial has degree exactly three.  Indeed the cubic coefficient is
\[
\boxed{-3a(s_0-s_1)\ne0.}
\tag{9}
\]
The \(B\)-term has degree only two and cannot cancel it.

Therefore (8) has at most three complex roots \(S\).  For each \(S\), (7)
fixes \(R\) uniquely.  Finally
\[
X^2-SX+R=0
\]
has at most two ordered physical lifts \((y,z)\).

Hence
\[
\boxed{
\#\{V:(D(V),\Phi(V))=(d_0,\varphi_0)\}\le6.
}
\tag{10}
\]

This is an absolute algebraic bound, not merely \(M^{o(1)}\).

## 3. The centered phase converts this to a \((D,W_\square)\) code

Let the fixed outer pair-pair be nonresonant in A03's sense:
\[
\xi
=
\Phi(U_1)-\Phi(U_0)
\ne0.
\tag{11}
\]

For two inner pairs \(V_0,V\), A03's centered rectangle identity is
\[
\boxed{
W_\square(V_0,V)
=
-\xi\,[\Phi(V)-\Phi(V_0)].
}
\tag{12}
\]

Fix one base inner pair \(V_0\).  Prescribing an exact centered value
\(W_\square=w_0\) determines the target potential:
\[
\Phi(V)
=
\Phi(V_0)-\frac{w_0}{\xi}.
\tag{13}
\]
If the right side is not an integer there are no physical solutions.

Combining (13) with (10) gives
\[
\boxed{
\#\{V:
(D(V),W_\square(V_0,V))=(d_0,w_0)\}
\le6.
}
\tag{14}
\]

Thus the achieved resultant is now coupled to the **actual centered
oscillatory label**, not attached as a passive vector coordinate.

## 4. Rich-fan consequence

Let a generic rich double fan for \(U_0,U_1\) contain
\[
|\mathcal N(U_0,U_1)|=n^{2-o(1)}
\]
actual common inner neighbors, after the standard exceptional deletions.

Fix any surviving base
\[
V_0\in\mathcal N(U_0,U_1).
\]
By (14),
\[
\boxed{
\#\{
(D(V),W_\square(V_0,V)):
V\in\mathcal N(U_0,U_1)
\}
=
n^{2-o(1)}.
}
\tag{15}
\]

So every generic rich fan has maximal exact support in a two-coordinate code
whose second coordinate is precisely the centered phase used by the signed
route.

This is stronger for the present purpose than the passive
\((p_0,p_1,D)\) near-injectivity: it couples resultant provenance directly to
the phase coordinate.

## 5. Genericity cost

The excluded equality
\[
s_0=s_1
\]
is already negligible on the rich outer-pair/triple reservoirs.  Globally,
ordered outer pair-pairs with equal sum have at most ordinary additive-energy
scale \(O(n^3)\), and adjoining an additional outer pair still remains below
the \(n^{6-o(1)}\) rich-triple reservoir.

The nonresonance
\[
\xi\ne0
\]
is already one of the paid A02/A03 branches.

Hence (14)--(15) apply on the live generic rich-fan branch.

## 6. Relation to the mixed resultant

For a full rectangle
\[
(U_0,V_0),\ (U_0,V_1),\ (U_1,V_0),\ (U_1,V_1),
\]
the mixed resultant is simply
\[
\boxed{
\Delta_\square R
=
D(V_0)-D(V_1).
}
\tag{16}
\]

So the two coordinates in (14) are exactly the ingredients requested after
the numerator-density obstruction:

* \(D\) is the achieved resultant coordinate whose differences give
  \(\Delta_\square R\);
* \(W_\square\) is the centered multiplicative phase.

The next signed estimate should preserve this joint code before Cauchy or
modular folding.

## 7. What this does not yet prove

Equation (14) is a star-fibre theorem.  It does not by itself bound the
energy of differences
\[
(D(V_1)-D(V_0),\ W_\square(V_0,V_1))
\]
over all bases \(V_0\); a two-dimensional point set can still have large
translation energy.

Its value is more specific: any phase alignment that also keeps the achieved
resultant in a small exact menu has constant physical fibre.  Therefore a
failure of signed cancellation must move through many distinct resultant
coordinates, where A04/A09's two-resultant and rich-triple codes become
available.
