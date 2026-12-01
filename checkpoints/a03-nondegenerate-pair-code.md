# A03 checkpoint 2 — nondegenerate two-coordinate code for resultant differences

## CLAIM

PROVED.

For every same-scalar ordered pair of marked four-distinct records define

X=3aq+2bh,
C_t(h)=3a^2h^4+(12ac-4b^2)h^2-12ath,

u=C_t(h)-C_t(h'),
v=X^2-X'^2.

Then

36a^2(R-R')=u+v.

Moreover:

1. the entire u=0 branch is O(M^eta n^5);
2. the entire v=0 branch is O(M^eta n^5);
3. if uv != 0, every fixed (t,u,v) has only O(M^eta) actual record-pair lifts.

Hence after a fifth-scale deletion the map

(r,r') -> (t,u,v)

is divisor-injective, with both coordinates nonzero.

## PROOF

For u=0, at fixed t,h the equation C_t(H)=C_t(h) is quartic in H
with nonzero leading coefficient.  The equality graph therefore has maximum
degree at most four.  Its weighted pair mass is at most four times
sum_{t,h}m_{t,h}^2, already O(M^eta n^5).

For v=0, X'=+/-X.  The transformed square defect X is the four-point
defect of Q(z)=3az^2+2bz; P and Q have nonzero Wronskian.  The existing
uniform two-phase sixth moment plus the trivial n^2 factor gives
O(M^eta n^5).

For u != 0, h-h' divides u and after fixing that signed divisor,
C_t(h)-C_t(h-d)=u is cubic in h with nonzero leading coefficient
12a^2d.  Thus (h,h') has divisor-many choices.  For v != 0,
(X-X')(X+X')=v gives divisor-many (X,X').  Fixed h,X determines q,
and a fixed (t,h,q) cell is divisor-sized.

## IMPACT

The additive residual is no longer an arbitrary resultant-set energy problem.
It is the diagonal projection of an almost-simple true lattice pair set:

36a^2 Delta = u+v,  with uv != 0,

where almost every surviving actual record pair occupies its own (u,v) point
up to subpower multiplicity.

Therefore any high exact resultant-difference fibre must consist of many
distinct nonzero code points on one diagonal u+v=constant.  Local repeated
labels and the two obvious coordinate degeneracies cannot carry it.

This matches A08's obstruction: pointwise separated-resultant conditions are
insufficient, so the remaining issue is genuinely global same-level diagonal
occupancy.

## FILES

- notes/a03-nondegenerate-pair-code.md
- experiments/a03_pair_code_checks.py
- this checkpoint

The exact finite regression passed for coefficient triples
(1,0,0), (2,-3,5), and (-1,4,2) on A={1,...,6}.

## NEXT

Attack the nonzero diagonal fibres u+v=d.

On one fixed diagonal, uv=u(d-u) is two-to-one in u.  Thus L distinct code
points force at least L/2 distinct nonzero products uv.  Expand

uv=(h-h')D_t(h,h')(X-X')(X+X').

The next discriminator is whether this four-factor product diversity can be
controlled using actual-root provenance, existing divisor/resultant cuts, or
A04's rank-four bilinear rectangle kernel.  If no such control exists, record
an exact high-diagonal countermodel and pass to the strongest surviving
incidence formulation.
