# B09/A02 q-projective constant sector — ordinary-label gate

**Branch:** \`research/b09-a02-q-projective-ordinary-label-20261204\`  
**Base:** main \`d6cc75fe2f5623a3ac7c427f5b0d48741d3dec01\`  
**Status:** PROVED exact ordinary-label parametrization + role-mismatch/projector guardrails. The unrestricted scalar eighth remains OPEN.

This continues the transverse-q branch and corrects one tempting overreach: two q-marked canonical parallel chains share a **cubic increment word**, not a full \((J,\widetilde Q,d)\) transition word. Only the cubic displacement is automatically constant.

## 1. q-marked parallel chains

Let
\[
c_r=(x_r,y_r),\qquad c'_r=(x'_r,y'_r),
\]
with
\[
J_r=x_r-y_r,\qquad J'_r=x'_r-y'_r,
\]
and
\[
d_r=P(x_r)-P(y_r),\qquad d'_r=P(x'_r)-P(y'_r).
\]
They share the exact cubic increment word
\[
D_r=d_{r+1}-d_r=d'_{r+1}-d'_r\ne0,
\]
so
\[
\boxed{d'_r-d_r=\Delta}
\tag{1}
\]
for every \(r\).

On the transverse root-scale mark \(q\asymp n\),
\[
q\mid\Delta,\qquad q\nmid D_r,\qquad q\nmid d_rd'_r.
\tag{2}
\]

Writing
\[
C_r=x_r^2+x_ry_r+y_r^2+\kappa,
\]
we have \(d_r=J_rC_r\), and the score alignment gives
\[
\boxed{
\tau_r:=\frac{J'_r}{J_r}
=
\frac{C_r}{C'_r}\in\mathbf F_q^\times.
}
\tag{3}
\]
For the genuine one-chord B09 invariant
\[
\Lambda(c)=C_\kappa(c)/J(c),
\]
\[
\boxed{
\Lambda(c'_r)/\Lambda(c_r)=\tau_r^{-2}.
}
\tag{4}
\]

## 2. Projectively constant means constant square

The B09-\(\Lambda\) coordinate sees only \(\tau_r^2\). The correct constant sector is
\[
\boxed{\tau_r^2=\tau^2\quad\forall r.}
\tag{5}
\]
After fixing one of the finitely many two-torsion sign patterns
\[
\varepsilon_r\in\{\pm1\},
\]
this is
\[
\boxed{J'_r=\varepsilon_r\tau J_r\pmod q.}
\tag{6}
\]

Thus constant \(\tau\) is too small a sector; sign flips are a genuine gauge.

## 3. One true ordinary transition determines the q-projective scalar

Define
\[
A_r=J_{r+1}-J_r,\qquad A'_r=J'_{r+1}-J'_r.
\tag{7}
\]
Then
\[
A'_r
=
\tau(\varepsilon_{r+1}J_{r+1}-\varepsilon_rJ_r),
\]
hence
\[
\boxed{
A'_r-A_r
=
\tau(\varepsilon_{r+1}J_{r+1}-\varepsilon_rJ_r)
-(J_{r+1}-J_r).
}
\tag{8}
\]

Fix the source chain, the sign pattern, one position \(r\), and one residue
\[
B_r=A'_r-A_r.
\]
If
\[
\boxed{
\varepsilon_{r+1}J_{r+1}-\varepsilon_rJ_r\ne0,
}
\tag{9}
\]
then
\[
\boxed{
\tau=
\frac{B_r+(J_{r+1}-J_r)}
{\varepsilon_{r+1}J_{r+1}-\varepsilon_rJ_r}
\pmod q.
}
\tag{10}
\]

Therefore
\[
\boxed{
\text{source + sign pattern + one nondegenerate relative ordinary label}
\Longrightarrow O(1)\text{ values of }\tau.
}
\tag{11}
\]

The one remaining q-sized freedom in the projectively constant sector is therefore a genuine ordinary chord-gap transition coordinate.

## 4. Exact exceptional lane: signed-gap collision

Equation (9) fails precisely when
\[
\varepsilon_{r+1}J_{r+1}=\varepsilon_rJ_r,
\]
hence
\[
\boxed{J_{r+1}=J_r\quad\text{or}\quad J_{r+1}=-J_r}
\tag{12}
\]
after the chosen sign convention.

This is a bounded-menu physical signed-gap relation, not an arbitrary exceptional surface. No global negligibility is claimed here.

## 5. Do not promote cubic parallelism to full-label translation

The natural witness tag is
\[
\Xi_r=(J_r,\widetilde Q_r,d_r),
\qquad
\widetilde Q_r=x_r^2-y_r^2.
\]
The supplier fixes only the cubic coordinates of the transition word:
\[
d_{r+1}-d_r=d'_{r+1}-d'_r.
\]
It does **not** give
\[
\Xi_{r+1}-\Xi_r=\Xi'_{r+1}-\Xi'_r.
\]
So \(J'_r-J_r\) and \(\widetilde Q'_r-\widetilde Q_r\) may vary with \(r\). Only (1) is automatically constant.

## 6. A02 moving denominator is the wrong coordinate

The literal A02 same-level rectangle uses pair vertices
\[
U=(x,w),\qquad V=(y,z)
\]
and the pair sums
\[
s(U)=x+w,\qquad S(V)=y+z.
\]
Its moving denominator is
\[
2(a-b),
\qquad
a=s(U_1)-s(U_0),\quad b=S(V_0)-S(V_1).
\tag{13}
\]
The recovered scalar phase is a difference of the true record coordinate \(C(e)=T(U)\).

This is not the ordinary chord-gap transition
\[
A_r=J_{r+1}-J_r,\qquad J=x-y.
\tag{14}
\]
They are different physical coordinates at different tensor levels.

Thus the q-projective \(\tau\)-menu cannot be paid by simply reusing the A02 moving-denominator Fourier synthesis. That would replace variables.

Moreover, on the true fixed-level scalar source the recovered additive A02 phase is already a diagonal unitary gauge, so even a formal identification would not create a fresh saving.

## 7. Existing graph-gap Fourier is closer, but is not a free post-hoc projector

The repository does have a legal additive closed-word coordinate built from actual chord gaps. However, on a parallel ladder cell the full natural raw-state curl already satisfies the exact integer identity
\[
\boxed{L+\Omega'-L'-\Omega=0}
\tag{15}
\]
in \(\Xi=(J,\widetilde Q,d)\).

Hence every additive character of a linear functional of the raw state has trivial holonomy after the ladder has been collapsed to one cell.

A graph-gap Fourier phase is useful only while the physical closed-word edges remain **separate operator factors**. Attaching a target-dependent cycle after collapse makes the distinguished phase cancel pointwise against the auxiliary phase, exactly as in the established attached-cycle projector no-go.

Therefore
\[
\boxed{
\text{ordinary }J\text{ parameter in (8)}
\not\Rightarrow
\text{a free second additive projector}.
}
\tag{16}
\]

## 8. Relation to the current all-delta / closed-word gate

On the bank-first root-injective carrier, main already proves
\[
\|K_{\rm all-\delta}\|_{2\to2}\ll n^{-1}
\]
for arbitrary contraction-valued Hilbert decorations. Literal B09 phases, opposite transitions, graph-gap phases, exact carry and deterministic masks may therefore remain as norm-one blocks **once each physical state is embedded exactly once**.

The only remaining non-isometry is the physical-state to closed-word-prefix incidence/copy map, or equivalently the need for a direct cyclic trace formulation avoiding that copy.

The q-projective split fits this frontier:

- projectively varying: a genuine q-projective B09-\(\Lambda\) transition phase survives;
- projectively constant and ordinary-nondegenerate: one true ordinary transition determines \(\tau\);
- signed-gap collision: the only place the ordinary coordinate fails to read \(\tau\).

None of these is a moving-denominator problem.

## 9. Compatibility with latest crossed source-mu inversion

Main \`d6cc75fe...\` proves that on the short \(C_4\) carrier the two crossed source-horizontal \(\mu\)-values recover the opposite source connector with bounded ambiguity, and that
\[
(t_0,h,M_1,M_2)
\Longrightarrow
M^{o(1)}
\]
complete hollow-\(C_4\) states.

This reinforces the same typing rule: use genuine connector/gap/cofactor coordinates before introducing another spectral projection. A one-dimensional q-projective scalar is not an A02 denominator merely because both are one-dimensional.

## 10. Exact successor

For a q-marked pair in the rich p-B09 exceptional family, split into:

1. **projectively varying:** some
   \[
   \Omega_r=
   \frac{\Lambda(c'_{r+1})\Lambda(c_r)}
   {\Lambda(c_{r+1})\Lambda(c'_r)}
   \ne1;
   \]
2. **projectively constant, ordinary-nondegenerate:** (10) reads \(\tau\) from one real ordinary transition;
3. **signed-gap collision:** the coefficient in (10) vanishes.

A lawful closure must either put case 2 on a common, non-target-dependent closed-word carrier so the existing graph-gap/B09 block contraction sees the ordinary transition **before** collapse, or prove that failure forces case 3 on many positions/chains and classify that recurrence.

**Main scalar theorem remains OPEN.**
