# C03 checkpoint 119 — C04 checkpoint 89's Jacobian successor is already closed; the live variable is the broad exact-score / intrinsic-shift graph

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED integration audit / successor correction. Scalar eighth remains OPEN.

C04 checkpoint 89 performs a crucial legal extraction on its narrow fixed-translation branch:

- one literal left correspondence edge \((s_0,s_1)\) is fixed;
- one literal right correspondence edge \((u_0,u_1)\) is fixed;
- a fixed-power family of partner center-pairs \(f=(r,r')\) remains;
- the popular shift is now intrinsic:
  \[
  a_f=\ell_{e_0}(s_0)\ell_f(s_1)^{-1};
  \]
- and the complete fixed-target word product
  \[
  g_*=\ell_f(s_1)\rho_f(u_1)
  \]
  is constant across the family.

Checkpoint 89 proposes as the next calculation the Jacobian of
\[
f\longmapsto
\bigl(
S(r),T(f),
\ell_f(s_1),
\rho_f(u_1)
\bigr).
\tag{1}
\]

That Jacobian calculation has already been done on C01.

C01's fixed-target relative-pair rank theorem proves, for exactly two fixed physical target chords, that the characteristic-zero map
\[
(x,y)\longmapsto
\bigl(
C(x),
C(y)-C(x),
\text{left relative }(\zeta,\theta),
\text{right relative }(\zeta,\theta)
\bigr)
\tag{2}
\]
has generic rank six in the six center variables.

Under C04 checkpoint 89's fixed-edge extraction,

- \(x=r\), \(y=r'\);
- \(C(x)=S(r)\);
- \(C(y)-C(x)=T(f)\);
- the two fixed-target relative labels are exactly
  \[
  \ell_f(s_1),\qquad \rho_f(u_1)
  \]
  up to the fixed role/orientation conventions.

Moreover \(a_f\) and \(g_*\) determine these two labels individually:
\[
\ell_f(s_1)
=
a_f^{-1}\ell_{e_0}(s_0),
\tag{3}
\]
\[
\rho_f(u_1)
=
a_f\,\rho_{e_0}(u_0).
\tag{4}
\]

Therefore C01 already gives
\[
\boxed{
S(r),\ T(f),\ a_f,\ g_*
\text{ fixed}
\Longrightarrow
O_P(1)
\text{ center-pair residue states}
}
\tag{5}
\]
off one bounded-degree critical locus.

Restoring literal fixed-level integer provenance costs only \(M^{o(1)}\).

So the exact generic theorem requested in C04 checkpoint 89 equation (8) is **already proved**.  It should not be recomputed.

More strongly, after the current one-sign-tail cleanup C01/C08 prove
\[
\boxed{
S(r),\ T_*
\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical partner center-pairs}
}
\tag{6}
\]
uniformly in the exact score, with no exceptional score branch at power scale.

Thus the terminal fixed-edge problem is not source recovery at a fixed score.  It is the global structure of the many different exact scores and their intrinsic shifts:
\[
\boxed{
S
\longmapsto
a_f
}
\tag{7}
\]
on a power-sized synchronized physical family.

The live question is whether this broad graph in
\[
\mathbf Z\times G_q
\]
must either

1. concentrate on a bounded-degree characteristic-zero carrier, already paid;
2. expand in the group coordinate, contradicting the terminal low-doubling structure;
3. or realize a genuine exact physical symmetry/countermodel.

---

## 1. Match the C01 and C04 coordinates exactly

C01 parameterizes two center states by
\[
x=(X,j_1,j_2),
\qquad
y=(Y,\ell_1,\ell_2).
\]

For fixed target chords
\[
d_1,d_2,
\]
it defines
\[
\Psi(x,y)
=
\left(
C(y)-C(x),
Z_1,Q_1,Z_2,Q_2
\right),
\tag{8}
\]
where the four \(Z_i,Q_i\) are the genuine physical port-relative voltage/quotient-phase coordinates.

The augmented map is
\[
\widetilde\Psi(x,y)
=
\bigl(C(x),\Psi(x,y)\bigr).
\tag{9}
\]

C01 proves
\[
\boxed{
\operatorname{rank}d\widetilde\Psi=6
}
\tag{10}
\]
on a Zariski-open set for every fixed rational cubic.

C04 checkpoint 89 fixes the actual targets \(s_1,u_1\).  Its left/right port labels
\[
\ell_f(s_1),\rho_f(u_1)
\]
are precisely the two physical relative-label pairs used in (8), after a fixed finite role/orientation change.

The literal exact center translation is
\[
T(f)=S(r')-S(r)=C(y)-C(x),
\tag{11}
\]
which C01 explicitly corrected from a merely modular interpretation to the exact characteristic-zero score difference.

Hence (1) and (9) are the same map.

---

## 2. Intrinsic shift plus fixed product fixes both one-port labels

Checkpoint 89 gives
\[
a_f
=
\ell_{e_0}(s_0)\ell_f(s_1)^{-1}.
\]

The anchor value
\[
L_0:=\ell_{e_0}(s_0)
\]
is fixed.

Therefore
\[
\boxed{
\ell_f(s_1)=a_f^{-1}L_0.
}
\tag{12}
\]

Likewise
\[
R_0:=\rho_{e_0}(u_0)
\]
is fixed and
\[
a_f^{-1}
=
R_0\,\rho_f(u_1)^{-1},
\]
so
\[
\boxed{
\rho_f(u_1)=a_fR_0.
}
\tag{13}
\]

Their product is the fixed
\[
g_*=L_0R_0.
\]

Thus fixing \(a_f\) is equivalent, on this extracted branch, to fixing both individual fixed-target one-port labels.  No existential-shift typing issue remains after checkpoint 89.

This is exactly the situation required by C01's rank theorem.

---

## 3. Generic fixed-\((S,T,a,g_*)\) fibre is bounded

Fix
\[
S(r)=S_0,
\qquad
T(f)=T_*,
\qquad
a_f=a,
\qquad
g_*=g_0.
\]

Equations (12)--(13) fix all four port-label scalar coordinates.

Therefore all six outputs of \(\widetilde\Psi\) are fixed.

On the full-rank locus, bounded-degree Bézout gives
\[
\boxed{
\#\{f\text{ residue states}\}=O_P(1).
}
\tag{14}
\]

The full physical record provenance restores only
\[
M^{o(1)}
\]
integer possibilities.

Any positive-dimensional fibre is contained in the bounded-degree critical determinant locus already isolated by C01.

So C04 checkpoint 89's proposed Jacobian successor is closed by direct reuse.

---

## 4. Physical exact-score indexing is stronger

C08 first proved that, away from four possible exceptional scores,
\[
S,T_*
\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical partner pairs}.
\]

C01 then pays the exceptional binary pair score on the one-sign tail and upgrades this to **every** exact score:
\[
\boxed{
S,T_*
\text{ fixed}
\Longrightarrow
M^{o(1)}
}
\tag{15}
\]
uniformly.

Therefore the fixed-edge terminal family
\[
\mathcal F
\]
of size \(K^\delta\) must already use
\[
K^{\delta-o(1)}
\]
distinct exact base scores.

The port labels and \(a_f\) are extra structure on top of a broad exact-score family; they are not needed merely to recover a center pair once \(S\) is fixed.

---

## 5. Correct terminal object after checkpoint 89

After all current reductions, the narrow branch contains:

- fixed exact nonzero level \(h\);
- fixed p-row pair and synchronized CRT strip;
- fixed literal center translation \(T_*\);
- fixed left/right physical target records \(s_1,u_1\);
- fixed complete word value \(g_*\);
- \(K^{\delta-o(1)}\) partner center-pairs \(f\);
- \(K^{\delta-o(1)}\) distinct exact scores \(S_f\);
- an intrinsic group value
  \[
  a_f
  \]
  which determines both fixed-target one-port labels.

Thus define the physical incidence set
\[
\boxed{
\Gamma
=
\{(S_f,a_f):f\in\mathcal F\}
\subset
\mathbf Z\times G_q.
}
\tag{16}
\]

Both coordinate projections have subpower physical fibres on the generic branch once the appropriate other data are fixed, but no theorem yet forces \(\Gamma\) itself onto a one-dimensional exact carrier or gives expansion in \(a\).

This is the genuine remaining absolute-shift object.

---

## 6. Relation to the low-doubling inverse

C01/C03 now also prove that the terminal no-saving star forces common translated low-doubling one-port directions across a near-linear partner family.

The fixed-edge extraction makes one sample
\[
a_f
\]
of that correlation geometry intrinsic to \(f\).

Therefore the next useful theorem should connect the broad exact-score set
\[
\{S_f\}
\]
to the already-forced low-doubling label geometry.

Two concrete sufficient statements are:

### Exact carrier
A power-sized subset of \(\Gamma\) lies on one bounded-degree characteristic-zero curve in exact root coordinates.  C02's terminal cross-prime theorem then pays it.

### Expansion
The image of a broad exact-score set under the fixed-target intrinsic label map cannot remain inside subpower-many translates of the common approximate direction \(H_L/H_R\) unless the exact carrier alternative holds.

Either is a genuine new theorem.  Recomputing the rank-six determinant is not.

---

## 7. Critical determinant locus

C01's rank theorem has one bounded-degree critical determinant
\[
\mathfrak D=0.
\]

If a power-sized portion of the fixed-edge family lies in this locus **and** one further output state is fixed so that a one-dimensional exact component is extracted, C02's terminal curve threshold pays it.

But the determinant equation by itself is a hypersurface in the six center variables; it must not be called a paid curve without the remaining fixed outputs.

So the safe split is:

1. full-rank part: fixed \((S,T,a,g_*)\) has bounded fibre;
2. critical part: retain \(\mathfrak D=0\) as an explicit bounded-degree condition and combine it with the fixed terminal outputs before invoking exact-carrier payment.

---

## 8. Verdict

**CLOSED / DO NOT RECOMPUTE:** C04 checkpoint 89's proposed six-by-six Jacobian.  C01 already proves the exact characteristic-zero rank-six statement.

**STRONGER PHYSICAL FACT:** fixed exact score \(S\) and repeated translation \(T_*\) already determine the partner center pair up to \(M^{o(1)}\).

**LIVE TERMINAL OBJECT:** the power-sized exact-score / intrinsic-shift incidence
\[
\Gamma=\{(S_f,a_f)\}.
\]

**NEXT:** prove exact-carrier extraction or fixed-power group expansion for \(\Gamma\) using synchronized companion/CRT structure and the common low-doubling port directions.
