# General private necklaces: central-edge cancellation gives an eight-root coboundary

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED exact eight-root interface and no-go. A short-menu supplier is still missing.

This note records a tempting strengthening of the hollow-turn picture and
the precise reason it is not, by itself, a new holonomy.

## 1. Cancel the central edge at one turn

Use the diagonal cycle edge

[
D_i=(X_i,Y_i)
]

and the two neighbouring off-diagonal cycle edges

[
O_{i-1}=(X_i,Y_{i-1}),
qquad
O_i=(X_{i+1},Y_i).
]

Write their actual complementary witness chords, oriented to represent the
edge marks, as

[
O_j:quad P(u_j)-P(v_j).
]

The central witness pair of (D_i) is not needed below.

Let the actual shore anchor increments be

[
H_i=P(a_{i+1})-P(a_i),
qquad
G_i=P(b_i)-P(b_{i-1}).
]

Since

[
operatorname{mark}(D_i)-operatorname{mark}(O_i)=H_i,
]

[
operatorname{mark}(D_i)-operatorname{mark}(O_{i-1})=G_i,
]

subtracting cancels the central edge and gives

[
oxed{
H_i-G_i
=
{P(u_{i-1})-P(v_{i-1})}
-
{P(u_i)-P(v_i)}.
}
                                                               	ag{1}
]

Thus the eight actual roots

[
a_{i+1},a_i,b_i,b_{i-1},
u_{i-1},v_{i-1},u_i,v_i
]

form a genuine signed cubic equality.  On the endpoint-private branch they
are pairwise distinct.

Define its lower-moment defects

[
K_i
=
(a_{i+1}-a_i)-(b_i-b_{i-1})
-{(u_{i-1}-v_{i-1})-(u_i-v_i)},
                                                               	ag{2}
]

[
L_i
=
(a_{i+1}^2-a_i^2)-(b_i^2-b_{i-1}^2)
-{(u_{i-1}^2-v_{i-1}^2)-(u_i^2-v_i^2)}.
                                                               	ag{3}
]

For a fixed pair ((K_i,L_i)), (1)--(3) are an inhomogeneous
degree-((1,2,3)) moment-curve fibre on eight roots.  By the (p=8)
Bourgain--Demeter--Guth estimate already used in
`support-induced-necklace-witness-half-moment-transfer.md`, the total
number of such eight-root records is

[
oxed{
\ll M^{o(1)}n^4
}
                                                               	ag{4}
]

uniformly in the fixed defect pair.  Equivalently, any subpower menu of
((K,L))-values is a legitimate sharp local terminal.

The two-dimensional Lai--Wu (L^8) estimate is therefore not needed once
both lower moments are fixed; its relevance is precisely the branch where
the ordinary/quadratic displacement has not been localized.

## 2. The defects are differences of four-root edge tags

For one off-diagonal four-root edge record (O_i), define its actual raw
lower-moment tag

[
\Theta_i
=
\left(
a_{i+1}-b_i-u_i+v_i, 
a_{i+1}^2-b_i^2-u_i^2+v_i^2
\right),                                                 	ag{5}
]

with signs matched to the same fixed-level four-root convention used
elsewhere in the repository.

A direct subtraction gives, up to the harmless global sign convention,

[
oxed{
(K_i,L_i)=\Theta_i-\Theta_{i-1}.
}
                                                               	ag{6}
]

All (O_i) lie on the same exact cubic level (t).

Therefore

[
\sum_i(K_i,L_i)=0                                       	ag{7}
]

holds **identically** by telescoping.  It is not a new arithmetic equation
created by inducedness, privacy, or the missing corners.

This is the same coboundary warning as for the natural rooted-turn code:
local finite fibres do not multiply around a closed necklace.

## 3. Relation to the existing Schur terminal

Equation (6) puts the long-necklace turn directly in the scope of
`support-original-scalar-moving-modular-moment-schur-cut.md`.

That result pays fifth scale when the relation between two actual
same-(t) record tags belongs to a bounded / short-list Schur menu.  Here
the relation is exactly the turn difference ((K_i,L_i)).

Consequently a valid successor would be any theorem showing that, on a
target-scale share of the private long necklaces, at least one chosen turn
has

[
(K_i,L_i)
]

in a prefix-measurable (M^{o(1)})-size menu.  The eight-root bound (4)
would then pay that local branch without inventing a new prime or a
surrogate record.

## 4. Why global fixed-word exactification is not enough by itself

The post-extraction fixed-word lemma can freeze the **sum** of selected
witness moments exactly in entropy-rich regimes.  But (7) shows that for
the turn differences in (6), the global sum is already zero for every
cycle.

Thus exactifying that particular total does not shorten the menu of an
individual ((K_i,L_i)).  A proof that says

> the defect word closes, hence each turn is controlled by the (p=8)
> moment estimate

is invalid; it has multiplied local fibres across a coboundary.

The large-word lemma remains useful for non-telescoping witness totals and
for variable-horizontal formulations, but the central-edge-cancelled
eight-root defects require an actual **menu compression** or a multi-turn
operator estimate.

## 5. Successor

The cleanest remaining interface is now:

1. keep the sequence of exact same-(t) edge tags (Theta_i);
2. retain the full missing-corner and translated-roster conditions;
3. prove either
   - a short-menu theorem for one difference
     (Theta_i-Theta_{i-1}), or
   - a spectral / entropy bound for cyclic tag sequences which is stronger
     than multiplying the pointwise (M^{o(1)}n^4) fibres.

The ordinary-defect conflict extraction from the paid-(C_4) branch can
already force the (Theta_i)'s to be separated from a predeclared small
menu.  Therefore the second alternative is the genuinely new one on the
hard residual.
