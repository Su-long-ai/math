# C01 checkpoint — two complementary outer-port relative labels still leave exactly one absolute-score freedom

**Status: PROVED characteristic-zero rank theorem for an exact pair of outer records. Scalar eighth remains OPEN at absolute-score control / global incidence.**

The latest discrete-derivative reduction raises a natural concern.

A single one-port label sees only one selected positive-negative chord of an
outer four-root record.  Perhaps the apparent one-dimensional freedom is
only an artefact of forgetting the complementary outer chord.

This checkpoint shows that it is not.

Take two genuine outer records

\[
R=(a,b;c,d),\qquad
R'=(A,B;C,D),
\]

and retain **both complementary positive-negative target chords**

\[
(a,c),\quad (b,d)
\]

for \(R\), and

\[
(A,C),\quad (B,D)
\]

for \(R'\).

Fix two source-port pairs for two center states \(e_0,f\).  On the first
outer chord use source ports \(p_1(e_0),p_1(f)\); on the complementary outer
chord use \(p_2(e_0),p_2(f)\).

Let

\[
P_\kappa(X)=X^3+\kappa X.
\]

Define the exact record level

\[
h(R)=P_\kappa(a)+P_\kappa(b)-P_\kappa(c)-P_\kappa(d),
\]

the upper exact pair score

\[
S(R)=P_\kappa(a)+P_\kappa(b),
\]

and the literal upper-score translation

\[
T=S(R')-S(R).
\]

For one source chord \(p\) and one target chord \(q\), write

\[
F_p(q)=(\zeta_p(q),\theta_p(q))
\in \mathbf G_a\times\mathbf G_m
\]

for the genuine physical B04 voltage / B09 quotient-phase one-port map.

Now form the seven-coordinate **relative outer-pair map**

\[
\Phi(R,R')
=
\left(
h(R),h(R'),T,\,
\Delta\zeta_1,\Theta_1,\,
\Delta\zeta_2,\Theta_2
\right),
\tag{1}
\]

where

\[
\Delta\zeta_1
=
\zeta_{p_1(f)}(A,C)-\zeta_{p_1(e_0)}(a,c),
\]

\[
\Theta_1
=
\frac{\theta_{p_1(f)}(A,C)}
     {\theta_{p_1(e_0)}(a,c)},
\]

and similarly

\[
\Delta\zeta_2
=
\zeta_{p_2(f)}(B,D)-\zeta_{p_2(e_0)}(b,d),
\]

\[
\Theta_2
=
\frac{\theta_{p_2(f)}(B,D)}
     {\theta_{p_2(e_0)}(b,d)}.
\]

Then for **every fixed rational \(\kappa\)**,

\[
\boxed{
\operatorname{rank} d\Phi = 7
}
\tag{2}
\]

on a Zariski-open set.

Augment by the absolute upper score \(S(R)\):

\[
\widetilde\Phi(R,R')
=
\bigl(S(R),\Phi(R,R')\bigr).
\tag{3}
\]

Then

\[
\boxed{
\operatorname{rank} d\widetilde\Phi = 8
}
\tag{4}
\]

generically for every fixed rational cubic.

Consequently

\[
\boxed{
h(R),h(R'),T,
\text{ both complementary relative one-port labels fixed}
}
\]

still leave generically one characteristic-zero algebraic parameter, while

\[
\boxed{
S(R)
+
h(R),h(R'),T
+
\text{ both relative labels}
}
\]

give a zero-dimensional bounded-degree fibre.

So the "one missing absolute score" phenomenon is not caused by forgetting
the complementary target chord.  It persists after **all four outer roots
are seen by the two physical ports**.

---

## 1. Exact one-port formulas

For source chord

\[
p=(x,y)
\]

and target chord

\[
q=(z,w),
\]

put

\[
j=x-y,\qquad r=z-w,
\]

and

\[
Q_\kappa(u,v)=u^2+uv+v^2+\kappa.
\]

The physical voltage is

\[
\zeta_p(q)
=
\left[
P_\kappa(x)-P_\kappa(y)
-
P_\kappa(z)+P_\kappa(w)
\right]
\frac{r}{j-r}.
\tag{5}
\]

The two B09 factors are

\[
\lambda_p(q)
=
\frac{Q_\kappa(z,w)}{Q_\kappa(x,y)}
-
\frac rj,
\tag{6}
\]

\[
\mu_p(q)
=
\frac{Q_\kappa(w,y)}{Q_\kappa(z,x)}
-
\frac{w-y}{z-x},
\tag{7}
\]

and

\[
\theta_p(q)
=
\lambda_p(q)/\mu_p(q).
\tag{8}
\]

Thus every coordinate of \(\Phi,\widetilde\Phi\) is a bounded-degree
rational function of the eight outer-root variables.

---

## 2. Rank eight is enough

The source space has eight coordinates

\[
(a,b,c,d,A,B,C,D).
\]

The map \(\Phi\) has seven outputs, so

\[
\operatorname{rank}d\Phi\le7.
\]

If \(\widetilde\Phi\) has rank eight at one point, deleting its first output
row can reduce rank by at most one.  Hence at every full-rank point of
\(\widetilde\Phi\),

\[
\operatorname{rank}d\Phi=7.
\]

Therefore it suffices to prove that the \(8\times8\) Jacobian determinant

\[
\mathfrak D_\kappa
=
\det
\frac{\partial\widetilde\Phi}
{\partial(a,b,c,d,A,B,C,D)}
\tag{9}
\]

is not identically zero for any rational \(\kappa\).

---

## 3. Two exact witnesses cover every rational cubic

The exact symbolic regression

experiments/c01_outer_pair_two_port_absolute_score_rank.py

computes (9) over \(\mathbf Q(\kappa)\).

### Witness I

Use fixed source ports

\[
p_1(e_0)=(5,2),\quad p_1(f)=(7,3),
\]

\[
p_2(e_0)=(11,6),\quad p_2(f)=(13,8),
\]

and evaluate the outer roots at

\[
(a,b,c,d,A,B,C,D)
=
(17,19,23,29,31,37,41,43).
\]

The determinant has the form

\[
\mathfrak D_1(\kappa)=N_1(\kappa)/D_1(\kappa),
\]

with

\[
\deg N_1=19,\qquad \deg D_1=14.
\]

### Witness II

Use

\[
p_1(e_0)=(4,1),\quad p_1(f)=(9,5),
\]

\[
p_2(e_0)=(12,7),\quad p_2(f)=(16,10),
\]

and evaluate at

\[
(a,b,c,d,A,B,C,D)
=
(14,18,21,27,32,35,40,46).
\]

Again

\[
\mathfrak D_2(\kappa)=N_2(\kappa)/D_2(\kappa),
\]

with

\[
\deg N_2=19,\qquad \deg D_2=14.
\]

Exact Euclidean division gives simultaneously

\[
\boxed{
\gcd(N_1,N_2)=1,
}
\tag{10}
\]

\[
\boxed{
\gcd(D_1,D_2)=1,
}
\tag{11}
\]

\[
\boxed{
\gcd(D_1,N_2)=1,
\qquad
\gcd(D_2,N_1)=1.
}
\tag{12}
\]

Hence for every rational specialization \(\kappa=\kappa_0\), at least one
witness is defined and has nonzero determinant.

This proves (4), hence (2), for every fixed rational depressed cubic.
Finite-field reduction loses only the fixed finite set of primes dividing
the exact witness resultants / coefficient denominators.

---

## 4. Generic fibre statement

After denominators are cleared, all equations have bounded degree depending
only on the fixed cubic and finite role choice.

Therefore on the full-rank open set,

\[
\boxed{
S(R),h(R),h(R'),T,
\Delta\zeta_1,\Theta_1,\Delta\zeta_2,\Theta_2
\text{ fixed}
}
\]

implies

\[
\boxed{
O_P(1)
}
\tag{13}
\]

residue pairs \((R,R')\).

Restoring literal integer lifts and the already-used fixed-score binary cubic
fibres costs only \(M^{o(1)}\).

Without \(S(R)\), the generic fibre is one-dimensional:

\[
\boxed{
h(R),h(R'),T,
\Delta\zeta_1,\Theta_1,\Delta\zeta_2,\Theta_2
\text{ fixed}
\Longrightarrow
\text{one characteristic-zero algebraic curve generically.}
}
\tag{14}
\]

---

## 5. Relation to the synchronized-strip P0

On the synchronized strip,

\[
h(R)=h(R')=h
\]

is already fixed.

A canonical exact lift translation fixes the literal score translation
\(T\), together with its CRT wrap/lift provenance.

Thus even if a future refinement manages to retain **both complementary
one-port relative labels for the same outer-record pair**, the local
algebraic state is still only

\[
7/8
\]

determined.

The missing parameter can be chosen to be the absolute exact upper score

\[
S(R).
\]

This matches the independent center-pair fixed-target rank theorem and the
uniform exact pair-score fibre theorem: in both orientations, the terminal
local ambiguity is exactly one absolute score.

---

## 6. What this rules out

The following proposed shortcut is false as a local-dimension strategy:

> "keep the companion port as well as the first port; then the exact
> translation plus two relative labels should recover both outer records."

Generically it does not.  One absolute score remains.

Likewise, the canonical lift jump / CRT wrap is not a ninth local equation:
once \(T\) is fixed, it is arithmetic provenance for that exact translation.

So further progress must be global/arithmetic:

1. force concentration of the absolute score \(S\), where the uniform
   \(M^{o(1)}\) score fibre pays it; or
2. show that a power-rich one-dimensional fibre in (14) is a bounded-degree
   exact carrier, already paid by the cross-prime / Bombieri--Pila ledger; or
3. exploit integer/divisor structure along (14) to get subpower physical
   points without first fixing \(S\).

---

## 7. Exact successor

The current discrete-derivative theorem supplies many exact CRT
parallelograms.  If both companion relative labels can be retained on a
power-rich subfamily, apply the present theorem **before** any additional
Cauchy step.

The only remaining local coordinate to control is then

\[
S(R).
\]

Do not add more relative labels in search of another rank improvement:
both complementary target chords already see all four outer roots and still
leave exactly this one absolute parameter.

No global STATUS.md / HANDOFF.md edit is made.
