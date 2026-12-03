# C02 checkpoint — companion-complete outer-record rank drop is a conormal fibre product

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED outer-record conormal normal form and universal nondegenerate-normal witness. Scalar eighth remains OPEN on the exceptional-center / exceptional-normal carriers and the global normalization ledger.

This is the source/target-dual conormal theorem needed by C04 CP94 Branch A.

Fix one physical center record \(e\) and its two deterministic live source ports

\[
c_1=(x,y_1),\qquad c_2=(x,y_2).
\]

A full outer record at the same exact nonzero level \(h\) may be represented on the live chart by

\[
s=(A,q_1,q_2),
\]

where its two deterministic target ports are

\[
d_1=(A,A-q_1),\qquad
d_2=(A,A-q_2).
\]

The fourth root is recovered from the fixed exact level \(h\) by one cubic equation, so this is a finite cover of the three-dimensional exact-record variety.

After depression

\[
P_\kappa(X)=X^3+\kappa X,
\]

define the exact lower-pair score coordinate

\[
C(s)
=
P_\kappa(A-q_1)+P_\kappa(A-q_2).
\]

Since the exact level is fixed, differences of \(C\) equal differences of the upper exact pair score.

Let

\[
F_i(s)
=
\bigl(
\zeta(c_i,d_i),
\theta(c_i,d_i)
\bigr),
\qquad i=1,2,
\]

be the genuine B04/B09 one-port label on each port.

Define the five-coordinate absolute outer map

\[
\boxed{
\Phi_e(s)
=
\bigl(
C(s),F_1(s),F_2(s)
\bigr)
\in\mathbf A^5.
}
\tag{1}
\]

For two outer records define the relative complete-derivative map

\[
\boxed{
\Psi_e(s,s')
=
\bigl(
C(s')-C(s),
F_1(s')F_1(s)^{-1},
F_2(s')F_2(s)^{-1}
\bigr).
}
\tag{2}
\]

CP94 Branch A fixes exactly one value of (2):

\[
\bigl(U,b,c_*\bigr).
\]

The main conclusions are:

1. for every fixed live center \(e\), \(\Phi_e\) has generic rank three;
2. on the live immersion chart,
   \[
   \operatorname{rank}d\Psi_e(s,s')<5
   \]
   iff the two outer tangent images share one nonzero conormal covector;
3. the rank-drop set is therefore the projection of the conormal fibre product
   \[
   N_{\Phi_e}\times_{\mathbf P^4}N_{\Phi_e};
   \]
4. for every rational \(\kappa\), the universal fixed-center family contains a nondegenerate conormal point, so the conormal projection is generically finite away from one proper bounded-degree exceptional-center locus;
5. consequently the generic relative rank-drop incidence is codimension two in the six-dimensional outer-pair source. Any larger component is supported by an exceptional normal for which one scalar physical combination
   \[
   \lambda\cdot\Phi_e
   \]
   has a positive-dimensional critical locus.

Thus CP94-A does not leave an unnamed five-by-five Jacobian failure. Its residual algebraic obstruction is an explicit scalar-critical carrier.

---

## 1. Every fixed live center has a rank-three complete outer label map

For one fixed physical source chord \(c\), main already proves the all-target rooted fibre theorem:

\[
\boxed{
c,\ \zeta,\ \theta
\text{ fixed}
\Longrightarrow
O(1)
\text{ geometric target chords}.
}
\tag{3}
\]

The proof is algebraic and gives at most \(32\) target chords over the algebraic closure on the live chart.

Therefore, for every fixed live \(c_i\), the rational map

\[
(A,q_i)
\longmapsto
F_i(A,q_i)
\]

has generic rank two.

Now work in the three outer variables

\[
(A,q_1,q_2).
\]

The first port \(F_1\) is independent of \(q_2\). Since its rank in \((A,q_1)\) is two, its differential kernel in the three-variable space is generically exactly

\[
\operatorname{span}\{\partial_{q_2}\}.
\]

The second port \(F_2\) has rank two in \((A,q_2)\), so

\[
dF_2(\partial_{q_2})\ne0
\]

on a nonempty Zariski-open set.

Hence the combined complete two-port map

\[
s\longmapsto(F_1(s),F_2(s))
\]

has generic rank three.

Adding \(C(s)\) cannot decrease rank. Therefore

\[
\boxed{
\operatorname{rank}d\Phi_e=3
}
\tag{4}
\]

for every fixed live center \(e\), outside one proper bounded-degree outer chart.

No center-genericity assumption is used in (4).

---

## 2. Relative rank drop equals a common conormal

On the live chart the multiplicative coordinates are nonzero. Replace their differentials by logarithmic differentials; this is only an invertible row scaling.

Then the differential of (2) has the same rank as

\[
\boxed{
[-d\Phi_e(s)\ \ d\Phi_e(s')].
}
\tag{5}
\]

Let

\[
N_{\Phi_e}
=
\{
(s,[\lambda]):
\lambda\,d\Phi_e(s)=0
\}
\subset
V_h\times\mathbf P^4
\tag{6}
\]

be the projectivized conormal variety.

Since \(\Phi_e\) has rank three, the normal space has vector dimension two, so

\[
\dim N_{\Phi_e}=3+1=4.
\tag{7}
\]

Equation (5) gives the exact equivalence

\[
\boxed{
\operatorname{rank}d\Psi_e(s,s')<5
}
\]

iff there exists

\[
0\ne\lambda\in(\mathbf A^5)^*
\]

such that

\[
\lambda d\Phi_e(s)=0,
\qquad
\lambda d\Phi_e(s')=0.
\tag{8}
\]

Therefore

\[
\boxed{
\mathcal Z^{\rm out}_{\rm rk}
=
\operatorname{pr}_{s,s'}
\left(
N_{\Phi_e}
\times_{\mathbf P^4}
N_{\Phi_e}
\right).
}
\tag{9}
\]

This is the exact outer-record analogue of the integrated fixed-target center conormal theorem.

---

## 3. Nondegenerate conormal criterion

Fix

\[
(s_0,[\lambda_0])\in N_{\Phi_e}.
\]

Put

\[
F_{\lambda_0}(s)
=
\lambda_0\cdot\Phi_e(s).
\]

If

\[
\boxed{
\det\operatorname{Hess}_sF_{\lambda_0}(s_0)\ne0,
}
\tag{10}
\]

then the conormal projection

\[
\pi_e:N_{\Phi_e}\to\mathbf P^4
\]

has full differential rank four at \((s_0,[\lambda_0])\).

Indeed the conormal equations are

\[
\nabla_s(\lambda\cdot\Phi_e(s))=0.
\]

Linearization gives

\[
\operatorname{Hess}F_{\lambda_0}\,ds
+
(d\Phi_e(s_0))^T d\lambda
=
0.
\]

If the Hessian is invertible, every tangent \(d\lambda\) has a unique solution \(ds\). Hence \(d\pi_e\) is surjective.

Since source and target both have dimension four,

\[
\boxed{
\pi_e
\text{ is dominant and generically finite}
}
\tag{11}
\]

on any fixed-center chart containing such a point.

---

## 4. Exact universal witness

Use the fixed center source ports

\[
\boxed{
c_1=(5,3),
\qquad
c_2=(5,2).
}
\tag{12}
\]

Thus their source gaps are \(2\) and \(3\).

Take the outer state

\[
\boxed{
(A,q_1,q_2)=(11,4,5).
}
\tag{13}
\]

Compute the exact \(5\times3\) Jacobian of (1). Its transpose has a two-dimensional nullspace over \(\mathbf Q(\kappa)\).

For an exact nullspace basis \(\lambda_1,\lambda_2\), let

\[
H_i(\kappa)
=
\det
\operatorname{Hess}
(\lambda_i\cdot\Phi_e)
\big|_{(11,4,5)}.
\]

After exact cancellation,

\[
H_i=N_i/D_i.
\]

The first denominator is

\[
\boxed{
D_1
=
8(\kappa-165)(\kappa+108)^3
Q_4(\kappa)^2,
}
\tag{14}
\]

where

\[
Q_4(T)
=
T^4-42T^3-76816T^2+26635242T-820953585.
\tag{15}
\]

The second denominator is

\[
\boxed{
D_2
=
(\kappa-246)^7(\kappa-165)
(\kappa+39)^3(\kappa+108)^3
Q_4(\kappa)^2.
}
\tag{16}
\]

The exact numerator degrees are

\[
\deg N_1=12,
\qquad
\deg N_2=18.
\tag{17}
\]

Exact Euclidean division gives

\[
\boxed{
\gcd_{\mathbf Q[T]}(N_1,N_2)=1.
}
\tag{18}
\]

The quartic \(Q_4\) has no rational root.

At the two extra rational denominator values of the common chart,

\[
\kappa=165,
\qquad
\kappa=-108,
\]

switch only the outer state to

\[
\boxed{
(A,q_1,q_2)=(9,3,4).
}
\tag{19}
\]

The same fixed center remains live and the outer Jacobian still has rank three.

There is an exact normal with Hessian determinant

\[
\boxed{
-\frac{
81512010832415725058109
}{
211676423145800
}
\ne0
}
\tag{20}
\]

at \(\kappa=165\), and

\[
\boxed{
\frac{
660562921579007463782738025624
}{
165296098145952656767
}
\ne0
}
\tag{21}
\]

at \(\kappa=-108\).

At \(\kappa=246,-39\), the first witness denominator \(D_1\) is live and its numerator is nonzero.

Therefore:

\[
\boxed{
\text{for every rational }\kappa,
\text{ the universal fixed-center family contains a nondegenerate conormal point.}
}
\tag{22}
\]

The exact symbolic regression is recorded separately.

---

## 5. Generic codimension-two outer rank drop

The center/source-port data are algebraic parameters.

Equation (22) proves that, for every fixed rational cubic, the set of center data on which the conormal projection degenerates identically is a proper bounded-degree algebraic exceptional locus.

For every fixed center outside that locus:

- \(N_{\Phi_e}\) has dimension four;
- \(\pi_e:N_{\Phi_e}\to\mathbf P^4\) is generically finite;
- hence
  \[
  N_{\Phi_e}\times_{\mathbf P^4}N_{\Phi_e}
  \]
  has dimension four on the finite-conormal open set.

Therefore

\[
\boxed{
\dim\mathcal Z^{\rm out,gen}_{\rm rk}\le4
}
\tag{23}
\]

inside the six-dimensional ordered outer-pair source.

Equivalently,

\[
\boxed{
\operatorname{codim}\mathcal Z^{\rm out,gen}_{\rm rk}\ge2.
}
\tag{24}
\]

So CP94-A's generic two-record complete-derivative fibre is not accompanied by a codimension-one rank-drop hypersurface.

---

## 6. Oversized rank drop means scalar critical carrier

Let

\[
E_{\rm con}(e)
=
\{
[\lambda]\in\mathbf P^4:
\dim\pi_e^{-1}([\lambda])>0
\}.
\]

For

\[
[\lambda]\in E_{\rm con}(e),
\]

the exceptional outer records satisfy

\[
\boxed{
\nabla_s
\bigl(
\lambda\cdot\Phi_e(s)
\bigr)
=0.
}
\tag{25}
\]

These are three explicit bounded-degree rational equations in the three outer-record coordinates.

Thus every oversized component of the conormal fibre product is supported over a scalar physical combination whose critical set is positive-dimensional.

After clearing denominators, (25) is a bounded-degree characteristic-zero carrier.

This is the correct algebraic object to classify or pay. One should not charge the whole determinant-zero set of an arbitrary \(5\times5\) minor.

---

## 7. CP94 Branch A consequence

CP94 Branch A supplies

\[
K^{1-\delta-o(1)}
\]

same ordered physical record pairs with fixed

\[
\boxed{
(U,b,c_*).
}
\tag{26}
\]

On the complete relative-rank-five open set, the fixed fibre is a bounded-degree curve and is already in the terminal-curve payment format once it is power rich.

The only remaining algebraic escape is therefore:

1. expected codimension-two conormal tangency;
2. exceptional normal carrier (25);
3. proper exceptional fixed-center locus where the conormal projection degenerates identically;
4. standard deleted denominator / zero-phase / repeated-root charts.

The generic part of CP94-A requires no further Jacobian theorem.

The highest-value next calculation is now to classify the exceptional scalar critical carriers (25) for the fixed-center outer map, or show that a power-rich synchronized strip on them is already paid by the exact-curve/cross-prime theorem.

---

## 8. Why this theorem is genuinely source/target dual, not a copied assumption

The rank-three statement (4) is proved from the integrated **reverse all-target 32-fibre theorem**, not from formal symmetry of the B04/B09 formulas.

The conormal identity then follows directly from the actual relative derivative map.

The exact witness (12)--(22) independently proves nondegeneracy of the outer-record Gauss/conormal geometry for every rational \(\kappa\).

So no source-target symmetry assumption is hidden in the result.

No global STATUS.md / HANDOFF.md edit is made.
