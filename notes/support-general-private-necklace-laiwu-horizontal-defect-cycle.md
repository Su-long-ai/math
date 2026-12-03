# General private necklaces: horizontal-defect cycle for the Lai--Wu interface

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED exact defect identities and a legal modular closure. A Lai--Wu wheel estimate is OPEN.

The November 2026 Lai--Wu (L^8) improvement for the cubic curve
((m,m^3)) gains information only while the ordinary chord coordinate is
retained.  It cannot be applied after projecting a rooted proper book to its
cubic vertical mark.

A private long necklace has exactly the missing horizontal coordinate.  The
new point here is that its horizontal mismatches are not independent: they
form a cyclic defect word whose total is the same alternating raw witness
moment already available from the exact-length finite-group refinement.

## 1. Physical chord coordinates at one X-turn

Work with (P(x)=x^3+\kappa x) after the fixed integral normalization.

At the (i)-th (X)-shore turn the two cycle edge marks through (Y_i)
are

[
d_i=t-X_i+Y_i,
qquad
d_i-H_i=t-X_{i+1}+Y_i,
]

where

[
H_i=P(a_{i+1})-P(a_i).
]

Keep their actual endpoint-private witness roots:

[
d_i=P(u_i)-P(v_i),
qquad
d_i-H_i=P(u_i')-P(v_i').
]

Define the ordinary and quadratic chord increments

[
\lambda_i=u_i-v_i,qquad
\lambda_i'=u_i'-v_i',
]

[
\mu_i=u_i^2-v_i^2,qquad
\mu_i'=u_i'^2-v_i'^2.
]

The actual anchor chord has lower moments

[
j_i=a_{i+1}-a_i,
qquad
q_i=a_{i+1}^2-a_i^2.
]

Now define the two turn defects

[
D_i:=j_i-(\lambda_i-\lambda_i'),                       	ag{1}
]

[
E_i:=q_i-(\mu_i-\mu_i').                               	ag{2}
]

The cubic coordinate has **zero defect exactly**:

[
P(a_{i+1})-P(a_i)
=
{P(u_i)-P(v_i)}
-
{P(u_i')-P(v_i')}
=
H_i.                                                       	ag{3}
]

Thus two genuine witness chord points have the prescribed vertical
difference (H_i); only their ordinary/quadratic horizontal data can fail
to match the actual anchor chord.

This is the precise variable-horizontal obstruction already isolated in the
short (C_4) branch.

## 2. The horizontal defects telescope globally

Sum the true anchor increments around the (X)-root roster:

[
\sum_i j_i=0,
qquad
\sum_i q_i=0.                                            	ag{4}
]

Therefore

[
oxed{
\sum_iD_i
=
-\sum_i(\lambda_i-\lambda_i'),
}
                                                               	ag{5}
]

[
oxed{
\sum_iE_i
=
-\sum_i(\mu_i-\mu_i').
}
                                                               	ag{6}
]

Order the (2\ell) cycle edges alternately as the two edges in these
turns.  Then the right sides of (5)--(6) are exactly the alternating first
and second raw moments of the selected complementary witness chords.

So the apparent per-turn horizontal mismatch has a genuine cyclic
conservation law.  It is not a list of unrelated projection losses.

## 3. Legal finite-group closure on the paid-C4 long branch

On the paid-(C_4), fixed-power hard branch, the existing exact-(2k)
private-cycle theorem permits any genuine edge label in a finite abelian
group of size at most (n^{\delta/64}).

Choose an odd modulus (q) with

[
q^2\le n^{\delta/64}
]

and label each actual cycle edge by its selected witness moments

[
\phi_e=(u-v, u^2-v^2)\pmod q.
]

The group-word refinement retains a (q^{-2}M^{-o(1)}) share of the private
cycles on which the alternating word is zero.  Equations (5)--(6) therefore
become

[
oxed{
\sum_iD_i\equiv0\pmod q,
qquad
\sum_iE_i\equiv0\pmod q.
}
                                                               	ag{7}
]

All roots here are the original integer roots.  The missing cross corners,
both translated rosters, endpoint privacy and original (R_t)-dyad are
unchanged.

## 4. Relation to the cubic chord curve

For the pure cubic coordinate, a physical root chord can be represented as

[
(\lambda,k)
=
(u-v, P(u)-P(v)).
]

At the (i)-th turn the two witness chord points are

[
C_i=(\lambda_i,d_i),
qquad
C_i'=(\lambda_i',d_i-H_i),
]

and hence

[
C_i-C_i'
=
(\lambda_i-\lambda_i',H_i)
=
(j_i-D_i,H_i).                                           	ag{8}
]

The actual anchor chord is

[
A_i=(j_i,H_i).                                           	ag{9}
]

Thus (D_i) is exactly the horizontal displacement error between the
witness-chord difference and the actual anchor chord.

Lai--Wu's divisor-many same-column mechanism applies only after such a
horizontal coordinate has been retained/localized.  Summing (D_i) out at
each turn returns the shifted cubic-sixth / rooted-book barrier.  Equation
(7) is new information at the long-cycle level: those projection errors
must close globally modulo a legal modulus.

## 5. What (7) does and does not buy

It is **not** legitimate to replace (7) by the individual equations
(D_i=E_i=0), nor to call a small modulus an exact integer closure.
Likewise a single congruence on the sum does not by itself make each
horizontal displacement lie in a subpower menu.

What (7) does supply is a lawful interface for a multi-turn finite-difference
argument:

- every turn has exact cubic vertical displacement (H_i);
- the horizontal mismatches (D_i) form a closed modular word;
- the quadratic mismatches (E_i) form a second closed modular word;
- the same private cycle also carries all two-book hollow corners and the
  scalar high-(R) clique constraints from the preceding notes.

This is stronger than the short-(C_4) setting, where only a bounded number
of turns are available.

## 6. Successor: a variable-horizontal wheel estimate

The next nonredundant theorem should keep the chord points
((\lambda,P(u)-P(v))) until after several consecutive turns have been
combined.  A sufficient form would give a power saving for private cycles
whose defects obey (7), unless a positive share of the (D_i)'s falls into
a subpower menu.  In that exceptional menu branch the existing
fixed-horizontal / primitive-rectangle machinery already applies.

Equivalently, one can seek a Lai--Wu style finite-difference estimate for
the private cubic wheel moment from
`support-general-private-necklace-high-fibre-triangle-ledger.md`, with the
horizontal edge errors (D_i) retained and only the **global** modular
closure (7) imposed.

The 2026 (L^8) theorem itself does not state this wheel estimate, so no
power saving is claimed here.  The contribution of this note is the exact
type-correct bridge needed to attempt such an adaptation without discarding
the ordinary chord coordinate.
