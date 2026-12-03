# C08 checkpoint — repeated-T fixed-target star is exact-score indexed outside four exceptional base scores

**Status: PROVED arithmetic reduction of the CP84 absolute base-state freedom. Scalar eighth remains OPEN only on the score–absolute-shift coupling or the finite exceptional-score branch.**

C04 checkpoint 84 identifies the correct algebraic obstruction after both physical
targets are fixed.  For one center record on the exact nonzero level (h), the
absolute state

[
Psi(r)=(S(r),Z(r),Q(r))
]

is generically finite, but a fixed relative state
[
(T,H,
u)
]
still leaves a three-dimensional absolute base state.

On the **physical integer-root set**, however, the exact pair-score divisor
theorem collapses almost all of that algebraic freedom.

Fix the repeated-translation terminal branch of C04 checkpoints 79/83:

[
T(f)=T_*
e0,
qquad
f=(r,r'),
]

with both center records on the same fixed exact nonzero level (h), both
physical outer target pairs fixed, and the usual root-private / fixed-p-row /
CRT provenance retained.

Put

[
S=S(r),
qquad
S(r')=S+T_*.
]

Let (S_0) be the unique exceptional exact pair score from the binary cubic
two-sum theorem, i.e.

[
Lambda(S_0)=0
]

when that value is integral and physically attained.

Then outside the four-value set

[
oxed{
mathcal E_{h,T_*}
=
{S_0, S_0+h, S_0-T_*, S_0+h-T_*},
}
	ag{1}
]

a fixed base score (S) leaves only

[
oxed{M^{o(1)}}
	ag{2}
]

physical partner center-pairs (f=(r,r')).

Thus the CP84 three-dimensional absolute base-state freedom is, on the clean
integer carrier, already reduced to a **single exact integer parameter (S)**.

The live repeated-(T_*) problem is therefore not to recover ((Z,Q)) after
(S) is known.  It is only to control how the partner-dependent absolute
shift/base label (a_f) varies with this exact score parameter (S).

---

## 1. Exact pair-score fibre

For an exact integer pair score (U), C02 proves

[
r(U)
=
#{(x,w)in A^2:P(x)+P(w)=U}
le M^{o(1)}
	ag{3}
]

unless (U=S_0).

There is at most one exceptional value (S_0).

For a center record (r) on exact level (h), write its alternate same-sign
pairs as (U_r,V_r).  Then

[
T(U_r)-T(V_r)=h.
	ag{4}
]

If the upper score is

[
T(U_r)=S,
]

the lower score is

[
T(V_r)=S-h.
]

Hence, before any row / root-private / target restrictions,

[
#{r:S(r)=S, t(r)=h}
le
r(S),r(S-h).
	ag{5}
]

Therefore

[
oxed{
S
otin{S_0,S_0+h}
Longrightarrow
#{r:S(r)=S, t(r)=h}
le M^{o(1)}.
}
	ag{6}
]

Every live physical restriction only thins this set.

---

## 2. Apply the same bound to the translated center

On the repeated-(T_*) branch,

[
S(r')=S+T_*.
]

The same argument gives

[
oxed{
S
otin{S_0-T_*,S_0+h-T_*}
Longrightarrow
#{r':S(r')=S+T_*, t(r')=h}
le M^{o(1)}.
}
	ag{7}
]

If (S) avoids all four values in (1), both endpoint center-record menus are
subpower.

Consequently

[
oxed{
#{(r,r'):
S(r)=S, S(r')=S+T_*,t(r)=t(r')=h}
le M^{o(1)}.
}
	ag{8}
]

The fixed native shift, fixed p-rows, root privacy, fixed targets and fixed
word labels only reduce (8).

This proves (2).

---

## 3. Consequence for the terminal star

Suppose the repeated-(T_*) fixed-target star contains

[
L=K^{1-eta-o(1)}
]

partner center-pairs.

Partition them by the exact base score (S).

On the clean part (S
otinmathcal E_{h,T_*}), equation (8) gives subpower
multiplicity per (S).

Hence one of two things happens.

### Clean-score branch

A power-sized part of the star avoids (mathcal E_{h,T_*}).  Then the star
uses

[
oxed{
K^{1-eta-o(1)}
}
	ag{9}
]

distinct exact base scores (S), up to the usual subpower factor.

Thus the physical absolute state is genuinely broad in the one remaining
integer coordinate.

### Exceptional-score branch

A power-sized part of the star is supported on the four values in (1).

Then after a constant pigeonhole one fixed exceptional base score occurs on
a power-sized substar.

This is an explicit zero-sum binary-cubic branch, not generic CP84 base-state
freedom, and should be attacked separately using the factorization
[
Lambda(S_0)=0.
]

No other base-score concentration is possible.

---

## 4. Why this sharpens CP84

CP84 proves that relative data alone leave the absolute state
[
(S,Z,Q)
]
free algebraically.

Equation (8) says that on the physical integer-root support:

> once the exact score (S) is fixed, the full center pair is already
> subpower-determined, outside four explicit exceptional values.

Therefore there is no need to prove a separate physical fibre theorem for

[
Slongmapsto(Z,Q)
]

on the clean branch.

The true missing arrow is only

[
oxed{
S
longleftrightarrow
a_f
}
	ag{10}
]

inside the repeated-(T_*) fixed-target star.

More precisely, any theorem giving a subpower menu of (S)-values for one
fixed heavy absolute shift (a_f), or conversely a bounded-degree
characteristic-zero relation between (S) and (a_f), would immediately
combine with (8) to recover the partner center pair at subpower cost.

---

## 5. Exceptional score geometry

Under affine depression,

[
X=3au+b,qquad Y=3av+b,
]

the exact pair-score equation is

[
X^3+kappa X+Y^3+kappa Y=Lambda(S).
]

At the exceptional score,

[
Lambda(S_0)=0,
]

so

[
oxed{
(X+Y)(X^2-XY+Y^2+kappa)=0.
}
	ag{11}
]

Hence the exceptional branch is a finite union of explicit low-degree
components:

1. the signed-reflection line
   [
   X+Y=0;
   ]
2. the quadratic component
   [
   X^2-XY+Y^2+kappa=0.
   ]

The canonical signed-root-injective cleanup already excludes many
line-component realizations, but this checkpoint does not claim the entire
exceptional branch is paid.

What matters here is that it is now an explicit finite algebraic branch,
rather than hidden inside the generic three-dimensional base-state family.

---

## 6. Updated verifier ledger

- fixed targets + fixed relative ((T,H,
u)) alone determine the partner:
  **FALSE** (CP84);
- one clean exact base score (S) determines a fixed-level center record up
  to (M^{o(1)}): **PROVED**;
- one clean (S) and repeated (T_*) determine the center pair
  ((r,r')) up to (M^{o(1)}): **PROVED**;
- number of exceptional base scores for the center pair: **at most 4**;
- generic repeated-(T_*) residual:
  **exact-score parameter (S) versus absolute shift (a_f)**;
- exceptional residual:
  **explicit line/conic zero-sum pair-score geometry**.

No global `STATUS.md` or `HANDOFF.md` edit is made.
