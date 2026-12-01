# A02 — hereditary near-diagonal energy on the resultant--potential surface

**Status: PROVED by the A09/Jing--Wu partition mechanism.**

Fix a generic outer pair \(U_0,U_1\).  The inner-pair code
\[
V=(y,z)
\longmapsto
\bigl(S(V),\Phi(V),D(V)\bigr)
\]
lies on an explicit cubic graph surface with the same two structural
properties that powered A09's physical pair-moment theorem:

1. trivial translation stabilizer;
2. every affine ruling has fixed \(S=y+z\), and physical points on one ruling
   have near-diagonal additive energy by the sum-of-two-squares divisor bound.

Therefore the A09 adaptation of the Jing--Wu partition recurrence applies
verbatim and gives hereditary near-diagonal additive energy.

## 1. The surface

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

For
\[
V=(y,z),
\qquad
S=y+z,
\qquad
R=yz,
\]
put
\[
D(V)=R(U_0,V)-R(U_1,V).
\]

As in the six-to-one star-code note,
\[
D=A(S)R+B(S),
\tag{1}
\]
where
\[
A(S)=(Q_0-Q_1)-S(s_0-s_1)
\tag{2}
\]
and
\[
B(S)
=(r_0-r_1)S^2-(s_0r_0-s_1r_1)S+(r_0^2-r_1^2).
\tag{3}
\]

For
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0,
\]
let
\[
\phi(X)=3aX^2+2bX
\]
and
\[
\Phi(V)=\phi(y)+\phi(z).
\]
Then
\[
\Phi=C(S)-6aR,
\qquad
C(S)=3aS^2+2bS.
\tag{4}
\]

Eliminating \(R\) between (1) and (4) gives
\[
\boxed{
F(S,\Phi,D)
=
6aD-A(S)C(S)+A(S)\Phi-6aB(S)
=0.
}
\tag{5}
\]

Assume the generic outer condition
\[
\boxed{s_0\ne s_1.}
\tag{6}
\]
Then \(A(S)\) is nonconstant and the \(S^3\)-coefficient of \(F\) is
\[
\boxed{3a(s_0-s_1)\ne0.}
\tag{7}
\]

Because \(F\) is linear in \(D\), it is an irreducible cubic graph over the
\((S,\Phi)\)-plane.

## 2. The translation stabilizer is trivial

Suppose
\[
F(S-\sigma,\Phi-\upsilon,D-\theta)
=
F(S,\Phi,D)
\]
identically.

The difference of the cubic \(S\)-terms has an \(S^2\)-coefficient equal to a
nonzero constant multiple of
\[
a(s_0-s_1)\sigma.
\]
Hence
\[
\sigma=0.
\]

With \(\sigma=0\), the difference reduces to
\[
-A(S)\upsilon-6a\theta.
\]
Since \(A(S)\) is nonconstant,
\[
\upsilon=\theta=0.
\]

Thus
\[
\boxed{\mathcal T_F=\{0\}.}
\tag{8}
\]

This is exactly the translation hypothesis used in the two-crossing
Jing--Wu recurrence.

## 3. Every affine line on the surface has fixed \(S\)

Let an affine line on \(F=0\) be
\[
S=S_0+\lambda t,
\qquad
\Phi=\Phi_0+\mu t,
\qquad
D=D_0+\nu t.
\]

The only \(t^3\) term after substitution comes from the cubic \(S\)-part of
\(-A(S)C(S)\).  Its coefficient is
\[
3a(s_0-s_1)\lambda^3.
\]
Therefore
\[
\lambda=0.
\]

Hence every affine line contained in the surface is a fixed-\(S\) ruling:
\[
\boxed{S=S_0.}
\tag{9}
\]

For fixed \(S_0\), equation (5) is an affine line in \((\Phi,D)\), so these
are the complete rulings.

## 4. Physical ruling energy is near-diagonal

Fix \(S=S_0\).  Write
\[
z_0=2y-S_0,
\qquad
z=S_0-y.
\]
Then
\[
y^2+z^2=\frac{z_0^2+S_0^2}{2}.
\]

Therefore
\[
\Phi(V)
=
\frac{3a}{2}z_0^2
+\text{constant}(S_0).
\tag{10}
\]
On the surface ruling, \(D\) is affine in \(\Phi\).  Thus an additive
quadruple of physical surface points on one ruling is equivalent to
\[
z_1^2+z_2^2=z_3^2+z_4^2.
\tag{11}
\]

For a fixed first ordered pair, the number of second ordered pairs is
divisor-size by the classical sum-of-two-squares representation bound.
Consequently, hereditarily for every physical subset \(L\) of one ruling,
\[
\boxed{
E_+(L)\ll_\eta M^\eta |L|^2.
}
\tag{12}
\]

This is the exact analogue of the ruling estimate in A09's
\`a09-physical-moment-near-diagonal-energy.md\`.

## 5. Nonlinear wall curves

Use the same fixed-degree planar polynomial partition in the base
\((S,\Phi)\)-plane as A09.

The wall on the cubic graph decomposes into \(O_D(1)\) irreducible real
algebraic curves of bounded total degree.

For a nonlinear irreducible wall curve \(C\), a nonzero translation cannot
satisfy
\[
C=C+t;
\]
iteration would force an affine line inside \(C\), hence \(C\) itself would
be a line.  Therefore Bézout gives
\[
r_{C-C}(t)=O_D(1)
\qquad(t\ne0),
\]
and
\[
E_+(C_{\rm phys})\ll_D |C_{\rm phys}|^2.
\tag{13}
\]

For line components use (12).  The fourth-root union inequality therefore
gives the same wall estimate as A09:
\[
\boxed{
E_+(W)\ll_{D,\eta}M^\eta |W|^2.
}
\tag{14}
\]

## 6. Jing--Wu recurrence and hereditary theorem

Let \(X\) be **any** finite subset of physical points
\[
X\subseteq
\{
(S(V),\Phi(V),D(V)):V\in A^2
\}.
\]
Put \(N=|X|\).

Because (8), (12), and (14) are exactly the three inputs used in A09's
adapted proof, the unchanged two-crossing cell recurrence is
\[
E_+(Y)
\ll
D^2N^2
+
D^2\sum_i E_+(X_i),
\tag{15}
\]
with
\[
|X_i|\ll ND^{-2},
\qquad
\#\{i\}\ll D^2.
\]

Strong induction, choosing the fixed partition degree \(D\) sufficiently
large, closes
\[
\boxed{
E_+(X)
\ll_{P,\varepsilon,\eta}
M^\eta N^{2+\varepsilon}.
}
\tag{16}
\]

Thus the resultant--potential surface has the same hereditary near-diagonal
energy as A09's original physical moment surface.

No general surface-line occupancy loss remains.

## 7. Rich-fan difference dispersion

Let \(\mathcal V\) be a generic rich common-neighbor fan for the fixed outer
pair \(U_0,U_1\), with
\[
|\mathcal V|=n^{2-o(1)}.
\]

The map
\[
V\mapsto(S,\Phi)
\]
has multiplicity at most two, since \(S\) and \(\Phi\) determine
\(R\) from (4), then \(y,z\) from \(X^2-SX+R\).
Hence its surface image has
\[
N=n^{2-o(1)}
\]
distinct points.

At critical height \(M=n^{2+o(1)}\), (16) gives
\[
E_+(X)=n^{4+o(1)}.
\tag{17}
\]
Cauchy therefore forces
\[
\boxed{
|X-X|
=
n^{4-o(1)}.
}
\tag{18}
\]

Equivalently the ordered inner-pair transitions realize
\[
\boxed{
n^{4-o(1)}
\text{ distinct exact }
(\Delta S,\Delta\Phi,\Delta D)
\text{ triples.}
}
\tag{19}
\]

Moreover the high-multiplicity shift mass can be trimmed exactly as in A09:
after deleting \(o(n^4)\) ordered pairs, every surviving shift triple has
multiplicity \(n^{o(1)}\).

## 8. Add the exact cubic pair-score shift and centered phase

Let
\[
T(V)=P(y)+P(z).
\]
Appending an extra coordinate can only decrease additive collision energy.
Hence the augmented code
\[
\widetilde X
=
\{(S,\Phi,D,T):V\in\mathcal V\}
\]
also satisfies
\[
E_+(\widetilde X)\le E_+(X)=n^{4+o(1)}.
\tag{20}
\]

Therefore
\[
\boxed{
\#\{
(\Delta T,\Delta S,\Delta\Phi,\Delta D)
\}
=
n^{4-o(1)}.
}
\tag{21}
\]

For the fixed outer pair-pair, let
\[
\xi=\Phi(U_1)-\Phi(U_0)\ne0.
\]
A03's centered identity gives
\[
W_\square=-\xi\,\Delta\Phi.
\]
Thus (21) is equivalently
\[
\boxed{
\#\{
(\Delta T,\Delta S,\Delta D,W_\square)
\}
=
n^{4-o(1)}.
}
\tag{22}
\]

This is the first exact rich-fan difference code simultaneously containing:

* A02/A07's exact cubic switching frequency \(\Delta T\);
* A07's exact ordinary pair-sum frequency \(\Delta S\);
* the achieved resultant difference \(\Delta D=\Delta_\square R\);
* A03's actual centered phase \(W_\square\).

The \(n^{4-o(1)}\) ordered-pair scale is maximal.

## 9. Impact on the signed residual

The latest numerator-density obstruction showed that a passive resultant
label cannot sparsify CRT numerators.

Equation (22) supplies the stronger replacement: on a generic rich fan the
resultant, centered phase, and both exact real switching frequencies form an
almost-injective **difference** code.

So a coherent signed contribution cannot simultaneously collapse all four
coordinates.  Any surviving coherence must arise from the reciprocal
first-prime row weights / cross-prime aggregation, not from repeated physical
switching data.

This is the correct input for the next A01/A02 shared-root estimate.
