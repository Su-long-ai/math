# C02 checkpoint — relative fixed-target rank drop is a conormal fibre product, generically codimension two

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED conormal normal form and universal nondegenerate-normal witness for every fixed rational depressed cubic. Scalar eighth remains OPEN only on exceptional target charts / exceptional normal carriers / the broad terminal branches.

This checkpoint sharpens
\`c02-intrinsic-shift-heavy-fibre-rankdrop.md\`
and the C01 fixed-target rank theorem.

The previous ledger describes the remaining heavy intrinsic-shift obstruction as concentration on
\[
\mathcal Z_{\rm rk}
=
\{\operatorname{rank}d\Psi<5\},
\]
where \(\Psi\) is the five-coordinate fixed-target relative map on two center states.

The point of this checkpoint is that \(\mathcal Z_{\rm rk}\) is not an arbitrary determinant-zero hypersurface.

For one center define the five-coordinate **absolute** fixed-target map
\[
\Phi(x)
=
\bigl(
C(x),
\zeta_1(x),
\theta_1(x),
\zeta_2(x),
\theta_2(x)
\bigr)
\in \mathbf A^5,
\tag{1}
\]
with two literal fixed target chords.

On the live chart \(\theta_1\theta_2\ne0\), replacing multiplicative coordinates by logarithmic differentials is an invertible row scaling.  Therefore the differential of the relative map
\[
\Psi(x,y)
=
\bigl(
C(y)-C(x),
\zeta_1(y)-\zeta_1(x),
\theta_1(y)/\theta_1(x),
\zeta_2(y)-\zeta_2(x),
\theta_2(y)/\theta_2(x)
\bigr)
\tag{2}
\]
has the same rank as
\[
[-d\Phi_x\ \ d\Phi_y].
\tag{3}
\]

Hence
\[
\boxed{
\operatorname{rank}d\Psi(x,y)<5
}
\]
iff the two three-dimensional tangent images
\[
d\Phi_x(T_x),\qquad d\Phi_y(T_y)
\subset \mathbf A^5
\]
share a common nonzero normal covector.

Equivalently, if
\[
N_\Phi
=
\{(x,[\lambda]) :
\lambda\,d\Phi_x=0\}
\subset
V\times\mathbf P^4
\tag{4}
\]
is the projectivized conormal variety, then
\[
\boxed{
\mathcal Z_{\rm rk}
=
\operatorname{pr}_{x,y}
\left(
N_\Phi
\times_{\mathbf P^4}
N_\Phi
\right)
}
\tag{5}
\]
on the live immersion chart.

The new exact calculation proves that for every fixed rational depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
the universal target family has a chart on which the conormal projection
\[
\pi:N_\Phi\to\mathbf P^4
\]
is dominant and generically finite.

Consequently:

1. the generic relative rank-drop incidence is **codimension two** in the six-dimensional center-pair space, not codimension one;
2. any component of the conormal fibre product larger than the expected four-dimensional size must lie over an exceptional normal \([\lambda]\) for which the scalar function
   \[
   F_\lambda=\lambda\cdot\Phi
   \]
   has a positive-dimensional critical locus;
3. that exceptional fibre is itself a fixed bounded-degree characteristic-zero algebraic carrier, cut out by
   \[
   \nabla F_\lambda=0.
   \]

Thus a power-rich “rank-drop” branch has a concrete algebraic meaning: either it is the expected codimension-two tangent-incidence locus, or it is supported by an explicit critical carrier.  One should not charge the whole CP90 determinant-zero hypersurface as if it were the true relative obstruction.

---

## 1. Absolute center map

Use local center coordinates
\[
x=(X,j_1,j_2),
\]
with source ports
\[
c_1=(X,X-j_1),
\qquad
c_2=(X,X-j_2).
\]

For fixed target chords
\[
d_1=(A,V),
\qquad
d_2=(B,W),
\]
put
\[
C(x)
=
P_\kappa(X-j_1)+P_\kappa(X-j_2).
\tag{6}
\]

The genuine one-port functions are
\[
\zeta(c,d)
=
\bigl(G(c)-G(d)\bigr)
\frac{r}{j-r},
\tag{7}
\]
and
\[
\theta(c,d)
=
\lambda(c,d)/\mu(c,d)
\tag{8}
\]
with the already-integrated B04/B09 formulas.

Then
\[
\Phi_{d_1,d_2}(x)
=
\left(
C(x),
\zeta(c_1,d_1),
\theta(c_1,d_1),
\zeta(c_2,d_2),
\theta(c_2,d_2)
\right).
\tag{9}
\]

Main's center-rank theorem implies
\[
\operatorname{rank}d\Phi=3
\]
on a nonempty Zariski-open set.

So for every live center \(x\), the projective normal fibre
\[
\mathbf P(\ker d\Phi_x^T)
\]
is generically a projective line.

Therefore
\[
\dim N_\Phi
=
3+1
=
4.
\tag{10}
\]

---

## 2. Rank drop equals common normal

Write the relative map in additive/logarithmic tangent coordinates:
\[
\widetilde\Psi(x,y)
=
\bigl(
C(y)-C(x),
\zeta_1(y)-\zeta_1(x),
\log\theta_1(y)-\log\theta_1(x),
\zeta_2(y)-\zeta_2(x),
\log\theta_2(y)-\log\theta_2(x)
\bigr).
\tag{11}
\]

Its Jacobian is
\[
d\widetilde\Psi
=
[-d\Phi_x\ \ d\Phi_y]
\tag{12}
\]
after the harmless nonzero row scalings on the multiplicative coordinates.

Thus
\[
\operatorname{rank}d\Psi<5
\]
iff there exists
\[
0\ne\lambda\in(\mathbf A^5)^*
\]
such that
\[
\lambda d\Phi_x=0,
\qquad
\lambda d\Phi_y=0.
\tag{13}
\]

This proves the conormal fibre-product identity (5).

Geometrically, generic tangent images are two \(3\)-planes in a \(5\)-space.  Their generic intersection has dimension one, giving relative rank five.  Rank drop means their intersection has dimension at least two, equivalently that their two-dimensional normal spaces share a line.

The corresponding Schubert condition in
\[
\operatorname{Gr}(3,5)\times\operatorname{Gr}(3,5)
\]
has codimension two.

The only remaining issue is whether the actual Gauss/conormal image of \(\Phi\) is degenerate enough to collapse this expected codimension.  The next sections rule out such a universal collapse.

---

## 3. Nondegenerate conormal criterion

Fix a center \(x_0\) and a projective normal
\[
[\lambda_0]\in\mathbf P(\ker d\Phi_{x_0}^T).
\]

Let
\[
F_{\lambda_0}(x)=\lambda_0\cdot\Phi(x).
\]

Because \(\lambda_0\) is normal,
\[
\nabla F_{\lambda_0}(x_0)=0.
\]

If the Hessian
\[
\boxed{
\det \operatorname{Hess}_x F_{\lambda_0}(x_0)\ne0,
}
\tag{14}
\]
then the conormal projection
\[
\pi:N_\Phi\to\mathbf P^4
\]
has full differential rank \(4\) at \((x_0,[\lambda_0])\).

Indeed, locally \(N_\Phi\) is defined by the three equations
\[
\nabla_x(\lambda\cdot\Phi(x))=0.
\]
Linearizing gives
\[
\operatorname{Hess}F_{\lambda_0}\,dx
+
(d\Phi_{x_0})^T d\lambda
=
0.
\]
If the Hessian is invertible, then for every tangent \(d\lambda\) there is a unique \(dx\).  Hence \(d\pi\) is surjective.

Since both source and target have dimension four, (14) proves that
\[
\boxed{
\pi \text{ is dominant and generically finite.}
}
\tag{15}
\]

---

## 4. Exact universal witness for every rational kappa

Take the fixed target chords
\[
\boxed{
d_1=(11,7),
\qquad
d_2=(13,9).
}
\tag{16}
\]

At the center
\[
\boxed{
(X,j_1,j_2)=(5,2,3),
}
\tag{17}
\]
the normal space has dimension two over \(\mathbf Q(\kappa)\).

Choose the two exact basis normals returned by the symbolic nullspace of
\[
d\Phi^T.
\]

For each basis normal \(\lambda_i\), compute
\[
H_i(\kappa)
=
\det
\operatorname{Hess}
(\lambda_i\cdot\Phi)
\big|_{(5,2,3)}.
\]

After exact cancellation,
\[
H_i=N_i/D_i
\]
with
\[
\deg N_1=13,
\qquad
\deg N_2=27.
\tag{18}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[T]}(N_1,N_2)=1.
}
\tag{19}
\]

The common denominator factor is
\[
(\kappa-165)(\kappa+12)^3(\kappa+49)
\,
Q_4(\kappa)^2,
\tag{20}
\]
where
\[
Q_4(T)
=
281T^4-3554T^3-6932248T^2-704374782T+163724720031
\]
has no rational root.

Thus the only rational parameters not covered directly by the main chart are
\[
\boxed{
\kappa=165,-12,-49.
}
\tag{21}
\]

At the alternate center
\[
\boxed{
(X,j_1,j_2)=(4,1,2),
}
\tag{22}
\]
the same fixed target pair has rank-three center Jacobian and an exact normal with nonzero Hessian determinant at all three parameters:

\[
\begin{array}{c|c}
\kappa&
\det\operatorname{Hess}(\lambda\cdot\Phi)
\\ \hline
165&
\dfrac{
360156821625447216224467465937558819456
}{
10329081060266414385611525955
}
\\[3mm]
-12&
\dfrac{
2694291330837808598896272480872
}{
262123983134674148583984375
}
\\[3mm]
-49&
\dfrac{
234347445634194675030271941690932
}{
11433540588034830596631
}
\end{array}
\tag{23}
\]

All three are nonzero.

Therefore for **every rational**
\[
\kappa_0
\]
the universal fixed-target family contains a nondegenerate conormal point.

Hence the target data for which (15) fails identically form a proper bounded-degree algebraic exceptional locus for every fixed rational cubic.

---

## 5. Generic codimension-two rank-drop ledger

On any fixed target chart outside that proper exceptional target locus:

- \(N_\Phi\) is four-dimensional;
- \(\pi:N_\Phi\to\mathbf P^4\) is generically finite;
- over the open set where \(\pi\) has finite fibres,
  \[
  N_\Phi\times_{\mathbf P^4}N_\Phi
  \]
  has dimension four.

Thus the corresponding relative rank-drop pairs satisfy
\[
\boxed{
\dim\mathcal Z_{\rm rk}^{\rm generic}
\le4
}
\tag{24}
\]
inside the six-dimensional center-pair source.

Equivalently,
\[
\boxed{
\operatorname{codim}\mathcal Z_{\rm rk}^{\rm generic}
\ge2.
}
\tag{25}
\]

This is the precise geometric reason one should not expect a generic codimension-one relative-rank carrier.

---

## 6. What an oversized component means

Let
\[
E_{\rm con}\subset\mathbf P^4
\]
be the exceptional normal set over which
\[
\dim\pi^{-1}([\lambda])>0.
\]

For
\[
[\lambda]\in E_{\rm con},
\]
the fibre consists of centers satisfying
\[
\boxed{
\nabla_x(\lambda\cdot\Phi(x))=0.
}
\tag{26}
\]

These are three explicit bounded-degree rational equations in the three center coordinates.

Therefore any rank-drop component whose dimension exceeds the expected four-dimensional conormal-fibre-product size must be supported over a family of normals carrying positive-dimensional critical loci of (26).

This is already a characteristic-zero carrier description, not an unnamed Jacobian failure.

In particular a positive-dimensional fibre of (26) is an exact bounded-degree curve (or a further exceptional higher-dimensional degeneracy) in the center state.

If such a curve carries power-rich synchronized-strip occupancy, it is in the format required by the integrated terminal-curve / cross-prime theorem after checking its endpoint projection.

---

## 7. Relation to CP90 determinant zero

CP90's augmented rank-six map adds one absolute score coordinate to the five relative coordinates.

Its single determinant-zero hypersurface is therefore strictly larger than the true relative rank-drop locus:
\[
\{\det d\widetilde\Psi=0\}
\supset
\{\operatorname{rank}d\Psi<5\}.
\]

The former may vanish merely because the absolute-score direction becomes tangent to the relative fibre, even while
\[
\operatorname{rank}d\Psi=5.
\]

Such a point is **not** an obstruction to the C02 fixed-\(a\) curve payment.

Therefore the heavy-intrinsic-shift ledger should use the conormal relative-rank locus (5), not charge the whole CP90 determinant-zero hypersurface.

---

## 8. Updated P0

After this checkpoint, the fixed-target rank-drop branch separates into:

1. **generic conormal incidence** — codimension at least two in center-pair space;
2. **exceptional normal carrier** — some scalar physical combination
   \[
   \lambda\cdot\Phi
   \]
   has a positive-dimensional critical locus (26);
3. **exceptional target chart** — the fixed physical target pair lies in the proper bounded-degree target locus where the conormal projection degenerates identically;
4. standard denominator / zero-phase charts, already separately routed.

The next exact calculation should attack (2) and (3), not another generic Jacobian witness:

- factor/classify positive-dimensional critical loci of
  \[
  \nabla(\lambda\cdot\Phi)=0;
  \]
- or prove that a power-rich synchronized-strip family cannot concentrate on the exceptional target locus without producing an already-paid exact carrier.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
