# C04 checkpoint 89 — fixed outer translations pin the correspondence edges and make the popular shift intrinsic

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED fixed-edge extraction on the narrow CP88 branch. Scalar eighth remains OPEN at the final absolute-center-score / intrinsic-shift coupling.

Use the corrected narrow branch of checkpoint 88.

Fix constants
\[
0<\epsilon<\delta/3.
\]

There is a partner family
\[
\mathcal F,\qquad
|\mathcal F|\ge K^{\delta-o(1)},
\tag{1}
\]
and literal exact outer score translations
\[
U_*,V_*
\]
such that for every \(f\in\mathcal F\),

- the left CP73 correspondence graph contains
  \[
  |\mathcal A_f(U_*)|
  \ge K^{1-\epsilon-o(1)}
  \tag{2}
  \]
  edges \((s,s')\) with
  \[
  S(s')-S(s)=U_*;
  \]
- the right correspondence graph contains
  \[
  |\mathcal B_f(V_*)|
  \ge K^{1-\epsilon-o(1)}
  \tag{3}
  \]
  edges \((u,u')\) with
  \[
  S(u')-S(u)=V_*.
  \]

Because the exact strip score map \(R\mapsto S(R)\) is injective, one fixed exact translation is a directed matching on the \(K\) strip records.  Hence there are at most \(K\) possible left \(U_*\)-edges and at most \(K\) possible right \(V_*\)-edges.

Double-counting the triples
\[
(f,e_L,e_R)
\]
therefore fixes one **literal left correspondence edge**
\[
e_L^*=(s_0,s_1)
\]
and one **literal right correspondence edge**
\[
e_R^*=(u_0,u_1)
\]
which occur simultaneously for
\[
\boxed{
K^{\delta-2\epsilon-o(1)}
}
\tag{4}
\]
different partner center-pairs.

On this extracted family,
\[
\boxed{
a_f
=
\ell_{e_0}(s_0)\,
\ell_f(s_1)^{-1}
}
\tag{5}
\]
and
\[
\boxed{
a_f^{-1}
=
\rho_{e_0}(u_0)\,
\rho_f(u_1)^{-1}.
}
\tag{6}
\]

Thus the previously auxiliary popular translation \(a_f\) has become an **intrinsic rational group-valued function of the moving partner center-pair**, evaluated at two fixed physical target records.

Moreover
\[
\boxed{
\ell_f(s_1)\rho_f(u_1)
=
\ell_{e_0}(s_0)\rho_{e_0}(u_0)
=:g_*,
}
\tag{7}
\]
so the same fixed physical target pair \((s_1,u_1)\) carries one fixed full word product for every retained partner.

This is the first branch on which it is legitimate to study \(a_f\) by algebraic elimination as a function of \(f\): no outer leaf used in its definition is still moving.

It does **not** yet close the source fibre.  Fixing \(a_f\) fixes both individual one-port labels at \((s_1,u_1)\), but C08's fixed-target dimension audit shows that
\[
T_*
+\ell_f(s_1)
+\rho_f(u_1)
\]
can still leave a one-dimensional characteristic-zero center-pair fibre.

Therefore the exact remaining datum is one **absolute center score / exact lift coordinate**.

The next falsifiable target is now sharply typed:

\[
\boxed{
S(r),\ T_*,\ a_f,\ g_*
\quad\Longrightarrow\quad
M^{o(1)}
\text{ partner center-pairs}
}
\tag{8}
\]
generically, with every positive-dimensional exceptional component classified as a characteristic-zero carrier.

Here \(S(r)\) is the literal exact upper pair score of one endpoint center record, not a new spectral projector.

---

## 1. One exact translation is a matching on the strip

Let
\[
\mathcal B
=
\{R_1,\dots,R_K\}
\]
be the synchronized strip and
\[
S:\mathcal B\to\mathbf Z
\]
its exact upper pair-score map.

The q-columns are distinct and
\[
S(R)\bmod q=C(R),
\]
so \(S\) is injective on \(\mathcal B\).

For one integer \(U\), define
\[
E_U
=
\{(R,R')\in\mathcal B^2:
S(R')-S(R)=U\}.
\tag{9}
\]

For one source \(R\), there is at most one target \(R'\) with
\[
S(R')=S(R)+U.
\]
Likewise one target has at most one source.

Hence
\[
\boxed{
E_U
\text{ is a directed matching},
\qquad
|E_U|\le K.
}
\tag{10}
\]

No cubic fibre theorem is needed for this step.

---

## 2. Double-count fixed left and right edges simultaneously

For every
\[
f\in\mathcal F,
\]
let
\[
L_f
=
\mathcal A_f(U_*)
\subseteq E_{U_*},
\]
\[
R_f
=
\mathcal B_f(V_*)
\subseteq E_{V_*}.
\]

By (2)--(3),
\[
|L_f|,|R_f|
\ge
K^{1-\epsilon-o(1)}.
\tag{11}
\]

Count
\[
\mathcal T
=
\{
(f,e_L,e_R):
f\in\mathcal F,\ 
e_L\in L_f,\ 
e_R\in R_f
\}.
\]

Then
\[
|\mathcal T|
\ge
K^{\delta-o(1)}
K^{1-\epsilon-o(1)}
K^{1-\epsilon-o(1)}
=
K^{\delta+2-2\epsilon-o(1)}.
\tag{12}
\]

By (10),
\[
|E_{U_*}\times E_{V_*}|
\le
K^2.
\tag{13}
\]

Therefore one ordered pair
\[
(e_L^*,e_R^*)
\in
E_{U_*}\times E_{V_*}
\]
is used by at least
\[
\frac{|\mathcal T|}{K^2}
\ge
K^{\delta-2\epsilon-o(1)}
\]
partners.

Since
\[
\epsilon<\delta/3,
\]
this is still a fixed-power family.

This proves (4).

---

## 3. The popular shift is now a physical function of the partner center

Write
\[
e_L^*=(s_0,s_1),
\qquad
e_R^*=(u_0,u_1).
\]

For every retained \(f\),
\[
(s_0,s_1)\in\mathcal A_f.
\]

By the definition of the CP73 left correspondence,
\[
\ell_{e_0}(s_0)\ell_f(s_1)^{-1}
=
a_f.
\]

The anchor \(e_0\), the record \(s_0\), and the target record \(s_1\) are all fixed.

Hence the right side of (5) is now a fixed rational evaluation of the moving source \(f\).

Likewise
\[
(u_0,u_1)\in\mathcal B_f
\]
gives (6) with all outer records fixed.

This removes the scope problem from checkpoint 86:
\(a_f\) is no longer defined by a moving choice of anchor/partner leaves on this extracted branch.

---

## 4. Fixed full product at one fixed physical target pair

From (5),
\[
\ell_f(s_1)
=
a_f^{-1}\ell_{e_0}(s_0).
\tag{14}
\]

From (6),
\[
\rho_f(u_1)
=
a_f\,\rho_{e_0}(u_0).
\tag{15}
\]

Multiplying,
\[
\ell_f(s_1)\rho_f(u_1)
=
\ell_{e_0}(s_0)\rho_{e_0}(u_0).
\]

Define this fixed value by
\[
g_*.
\]

Thus all retained partners share one **literal fixed-target complete word label**
\[
\boxed{
\Lambda_f(s_1,u_1)=g_*.
}
\tag{16}
\]

The individual left/right labels may still move, but only through the single group parameter \(a_f\).

---

## 5. What fixing \(a_f\) would and would not do

If one now also fixes
\[
a_f=a,
\]
then (14)--(15) fix both individual one-port labels
\[
\ell_f(s_1),
\qquad
\rho_f(u_1).
\]

C08's verifier proves that for two exact-\(h\) centers the map
\[
f
\longmapsto
\bigl(
T(f),
\ell_f(s_1),
\rho_f(u_1)
\bigr)
\]
has at most five scalar outputs on a six-dimensional characteristic-zero source, so its generic nonempty fibre can still be one-dimensional.

Therefore
\[
T_*+a+g_*
\]
is not enough for finite source recovery.

This is exactly why one absolute center score is the remaining candidate.

---

## 6. Absolute score is the minimal remaining coordinate

Let
\[
f=(r,r')
\]
and fix
\[
T_*=S(r')-S(r).
\]

Then fixing one absolute score
\[
S(r)=S_0
\]
also fixes
\[
S(r')=S_0+T_*.
\]

Together with a fixed \(a_f\), equations (14)--(15) fix four residue scalars from the two one-port labels.

Thus the natural six-coordinate source state is
\[
\boxed{
\bigl(
S(r),\,
T(f),\,
\ell_f(s_1),\,
\rho_f(u_1)
\bigr).
}
\tag{17}
\]

It has exactly
\[
1+1+2+2=6
\]
scalar coordinates for the six-dimensional two-center source.

Dimension count now permits generic finiteness; unlike all previous relative-template targets, it is no longer ruled out formally.

The next calculation should therefore be a genuine Jacobian/elimination audit of (17), not another relative-anchor construction.

---

## 7. Successor

Use the fixed physical targets \((s_1,u_1)\) from checkpoint 89.

Compute the characteristic-zero Jacobian
\[
\det
\frac{
\partial(
S(r),
T(f),
Z_L(f),Q_L(f),Z_R(f),Q_R(f)
)
}{
\partial(\text{six local center variables})
}.
\tag{18}
\]

There are three useful outcomes:

1. **generic rank six:** fixed
   \[
   S_0,T_*,a_f,g_*
   \]
   gives \(O_P(1)\) center-pair residues off a bounded-degree critical locus;
2. **rank-drop carrier:** classify the determinant-zero locus and route graph/genus-one components to the already-paid exact-carrier ledger;
3. **identical rank defect:** a structural dependency proves that even one absolute score is insufficient and identifies the next missing exact observable.

No new Fourier projector is introduced anywhere in this extraction.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
