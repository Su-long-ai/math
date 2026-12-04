# CP92 translated companion word is generically only a codimension-two cut

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** proved local-geometry no-go for the current type-correct CP92
successor. The translated companion-word equality is a genuine
characteristic-zero condition, but on the formal four-record
fixed-score-translation family it is generically exactly a two-scalar cut.
Thus no local elimination/resultant which forgets synchronized-strip
sampling can pay a near-linear physical CP92 family.

This continues C04 checkpoint 92 and C02's translated-companion-word
non-tautology checkpoint.

Let
\[
P_\kappa(x)=x^3+\kappa x,
\qquad h\ne0
\]
be fixed.

Fix one live physical center-pair \(f\), one finite role choice, and four
literal upper pair scores
\[
S_0,\qquad
S_L=S_0+T_L,\qquad
S_T=S_0+T_0,\qquad
S_{TR}=S_0+T_0+T_R .
\]

For \(i\in\{0,L,T,TR\}\), let \(V_i\) be the variety of full ordered
four-root records
\[
R_i=(a_i,a_i^+;v_i,v_i^+)
\]
satisfying
\[
P_\kappa(a_i)+P_\kappa(a_i^+)=S_i,
\]
\[
P_\kappa(v_i)+P_\kappa(v_i^+)=S_i-h.
\tag{1}
\]

Use the selected physical target chord
\[
d_i=(a_i,v_i).
\]

The CP92 complete word equation is
\[
\boxed{
\ell_f(R_L)\rho_f(R_{TR})
=
\ell_f(R_0)\rho_f(R_T)
}
\tag{2}
\]
in
\[
G=\mathbf G_a\times\mathbf G_m .
\]

## 1. Each fixed-score full-record variety is two-dimensional

For one fixed score \(S_i\), equations (1) split into one binary cubic
equation in \((a_i,a_i^+)\) and one binary cubic equation in
\((v_i,v_i^+)\).

Thus
\[
\dim V_i=2
\]
on every live irreducible component.

Moreover the projection
\[
\pi_i:V_i\to\mathbf A^2,
\qquad
R_i\mapsto(a_i,v_i)
\tag{3}
\]
is dominant and generically finite: once \(a_i\) is prescribed,
\(a_i^+\) is a root of
\[
P_\kappa(X)=S_i-P_\kappa(a_i),
\]
and once \(v_i\) is prescribed, \(v_i^+\) is a root of
\[
P_\kappa(X)=S_i-h-P_\kappa(v_i).
\]
Each has degree three.

Hence the selected crossed target chord \((a_i,v_i)\) remains two genuine
algebraic degrees of freedom even after both exact binary pair scores are
fixed.

Consequently the formal four-record fixed-score family
\[
\mathcal V
=
V_0\times V_L\times V_T\times V_{TR}
\tag{4}
\]
has
\[
\boxed{\dim\mathcal V=8.}
\tag{5}
\]

Root privacy and the standard nonzero-denominator restrictions only remove
proper closed subsets and do not change this dimension.

## 2. One physical relative one-port label is generically finite in the target chord

For the fixed live center-pair \(f\), the integrated all-boundary theorem
gives a bounded target-chord fibre for one prescribed live relative label
\(g\in G\), after the already-separated finite exceptional lanes.

Equivalently, on every live target component,
\[
\ell_f:\mathbf A^2\dashrightarrow G
\tag{6}
\]
is dominant and generically finite. In particular
\[
\operatorname{rank}d\ell_f=2
\]
on a nonempty Zariski-open set.

The same statement holds for the right-port map \(\rho_f\).

Composing (6) with the finite dominant projection (3) shows that, on a
nonempty open subset of \(V_L\),
\[
R_L\mapsto\ell_f(R_L)
\tag{7}
\]
also has differential rank two.

## 3. The CP92 word equality has generic rank two

Hold
\[
R_0,\quad R_T,\quad R_{TR}
\]
fixed at live generic points.

Then (2) is equivalent to prescribing the single group value
\[
\ell_f(R_L)
=
\ell_f(R_0)\rho_f(R_T)\rho_f(R_{TR})^{-1}.
\tag{8}
\]

By Section 2, the two scalar coordinates of (8) have rank two with respect
to the two local coordinates on \(V_L\) on a nonempty open set.

Therefore the full word-difference map
\[
\mathcal W:
\mathcal V\dashrightarrow G,
\qquad
\mathcal W
=
\ell_f(R_L)\rho_f(R_{TR})
\bigl(\ell_f(R_0)\rho_f(R_T)\bigr)^{-1}
\tag{9}
\]
has generic differential rank exactly two.

Hence the identity fibre
\[
\mathcal X
=
\{\mathcal W=1_G\}
\tag{10}
\]
has, on every live component meeting this open set,
\[
\boxed{
\dim\mathcal X=8-2=6.
}
\tag{11}
\]

C02's explicit integral witness proves independently that (10) is proper;
the present argument strengthens that fact by identifying the generic
codimension.

## 4. Allowing the base score to vary makes the ambient family even larger

In the actual CP92 synchronized family the base exact score \(S\) varies
while
\[
T_L,\quad T_0,\quad T_R,\quad h
\]
are fixed.

Introduce \(S\) as one parameter and impose
\[
S_i=S+\text{the corresponding fixed translation}.
\]
The resulting formal four-record translation family has dimension
\[
\boxed{9}
\tag{12}
\]
and the translated word equality generically leaves dimension
\[
\boxed{7.}
\tag{13}
\]

Thus even polynomially many distinct exact base scores on the word-equality
locus do not, by ambient dimension alone, force a curve or a finite
characteristic-zero fibre.

## 5. Consequence: the sparse synchronized strip is essential data

CP92 does not sample arbitrary points of the varieties above.

It samples one sparse physical synchronized strip
\[
\mathcal B=\{R_S:S\in\Gamma\},
\qquad |\Gamma|=K,
\]
with:

- injective exact score map \(R\mapsto S(R)\);
- fixed original p-rows;
- distinct q-columns;
- canonical CRT lift sequence;
- root privacy;
- the low-doubling / popular-translation structure inherited from the
  preceding inverse.

The actual near-linear CP92 family is therefore
\[
\boxed{
\mathcal X
\cap
\bigl(
\mathcal B^4
\bigr)
}
\tag{14}
\]
along the fixed translation pattern, not a generic algebraic fibre of
\(\mathcal X\).

Equation (11) proves that forgetting the strip and retaining only the exact
score equations plus the complete word equality loses far too much
information.

In particular the following continuation is invalid:

> clear denominators in (2), take the two resulting characteristic-zero
> equations, and pay every rich family by a generic curve theorem.

The formal identity locus is six-dimensional.

## 6. Correct successor

Any successful payment of the CP92 branch must use at least one genuinely
global strip input before the last elimination. Lawful possibilities are:

1. **strip-incidence theorem:** prove that a synchronized exact-\(h\) strip
   meets the translated word correspondence in at most
   \(K^{1-\delta}\) bases unless its lift graph lies on a paid exact
   carrier;
2. **lift-structure inverse:** a near-linear set of bases satisfying (2)
   forces a bounded-complexity relation for the canonical lift sequence;
3. **multi-edge closure:** combine several CP92 rectangles sharing physical
   strip edges so that the target variables are no longer independent and
   the resulting closed system becomes curve/finitely-fibred;
4. **operator route:** retain the genuine left/right roles and prove a
   typed trace/Schatten saving directly, without first collapsing to one
   CP92 rectangle.

The first three are incidence/closure problems. None is another local
one-word resultant.

## 7. Relation to global prime/secant pricing

The global secant/projector problem is already closed on the upper side.
Complete-projector Haar gives strong pair decoupling, but the separate
center-star contraction checkpoint proves that it does not manufacture the
missing centerwise positive coherence.

The present no-go is the analogous statement at the final type-correct
four-record word:

\[
\boxed{
\text{local word geometry alone is too large;}
\quad
\text{the remaining gain must come from global strip closure.}
\]

This places the highest-value successor directly on the incidence-closure
line rather than on further prime-menu/projector refinements.

**Global prime/secant code pricing: CLOSED.**  
**Single-CP92 local elimination: CLOSED AS A NO-GO.**  
**Scalar eighth: OPEN on synchronized-strip multi-edge incidence/closure.**
