# C02 checkpoint — joint-holonomy prefix synthesis has exact copy norm beta*mu

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED operator form of the fixed-edge book bound. Scalar eighth remains OPEN pending final insertion into the scalar/trace normalization.

The abstract prefix-load dichotomy was originally used to separate:
- a low-load edge-disjoint branch;
- a high-load fixed-crossed-edge book.

After the joint voltage + physical one-character selector is imposed, C02's reverse closing theorem already gives a uniform fixed-edge book bound

L_hol(e) <= M^{o(1)} beta^2 mu^2.

This checkpoint observes that this is exactly the operator norm needed to collapse prefix occurrences back to physical closing edges.

No greedy packing is required on the genuine joint-holonomy subfamily.

## 1. Joint-holonomy word family

Let C_hol be a family of decorated physical two-port four-edge words satisfying the genuine selectors

H_zeta(C)=0,
H_nu(C)=1.

Give each physical transition e a nonnegative edge weight w(e) with

w(e)<=beta,
sum_e w(e)=mu.

Give a word the product weight

W(C)=prod_{e in C} w(e).

Choose one deterministic edge position as the closing-edge role.

Write

cl(C)=e

for the selected physical closing edge.

## 2. Fixed-edge book load

For one physical closing edge e define

L_hol(e)
=
sum_{C in C_hol: cl(C)=e} W(C).

C02's cyclic joint-holonomy closing theorem proves

boxed:
L_hol(e)
<=
M^{o(1)} w(e) beta mu^2
<=
M^{o(1)} beta^2 mu^2.

The proof is physical:
fix e and any two of the other edge positions; joint voltage and quotient holonomy plus the original exact level leave only M^{o(1)} completions of the last edge.

## 3. Occurrence-to-edge synthesis operator

Let H_occ = l2(C_hol) be the Hilbert space with one orthonormal basis vector delta_C for every physical word occurrence.

Let H_edge = l2(E) be the physical closing-edge Hilbert space.

Define

S delta_C
=
sqrt(W(C)) delta_{cl(C)}.

Then for two distinct physical edges e!=e',

(SS*)_{e,e'}=0,

because one word occurrence has exactly one selected closing edge.

For the diagonal,

(SS*)_{e,e}
=
sum_{C:cl(C)=e} W(C)
=
L_hol(e).

Therefore

boxed:
SS* = diag( L_hol(e) ).

In particular,

boxed:
||S||_{2->2}^2
=
max_e L_hol(e)
<=
M^{o(1)} beta^2 mu^2,

and hence

boxed:
||S||_{2->2}
<=
M^{o(1)} beta mu.

This is an exact prefix-copy norm, not a counting proxy.

## 4. The adjoint is the physical prefix decoration map

The adjoint satisfies

S* delta_e
=
sum_{C:cl(C)=e}
sqrt(W(C)) delta_C.

Thus

||S* delta_e||_2^2
=
L_hol(e).

So retaining the complete prefix/word occurrence as an external Hilbert decoration and later collapsing it back to the physical closing edge costs exactly sqrt(L_hol(e)) on that edge.

There is no additional factor equal to:
- the number of prefixes;
- the number of target rows;
- the number of voltage values;
- or the number of exact levels.

All of those copies are already charged by the physical product weights inside L_hol(e).

## 5. Relation to the old prefix-load dichotomy

Before spectral selection, one only knows

sum_e L(e)<=4 Theta,

and a fixed edge may carry a power-large positive book.

After imposing both genuine selectors, the reverse closing theorem gives the pointwise bound on every e.

Therefore the old low/high prefix-load dichotomy is no longer needed at the operator level inside the legitimate joint-holonomy trace.

It remains useful only for proving existence/structure before the selectors are inserted.

## 6. Actual scalar transition weights

For the decorated exact-t covariance transition e=(q,s), C05's normalization gives the true scalar edge mass

w(e)
=
b_q b_s
=
1/(n^4 N_{g(q)}N_{g(s)}).

Thus on any retained edge family

beta
=
max_e w(e),

mu
=
sum_e w(e).

If one works in a dyadic original-row block N_g~G, N_h~H, then

beta
<=
n^{-4}/(GH),

while

mu
=
n^{-4} D_{G,H}

for the corresponding weighted covariance mass D_{G,H}.

Hence the prefix synthesis norm becomes

boxed:
||S||
<=
M^{o(1)}
n^{-8}
D_{G,H}/(GH).

The formula is homogeneous and keeps the true reciprocal-row normalization.

Globally one should sum dyadic blocks only through the operator structure; the displayed bound is not a claim that block norms may be added positively.

## 7. Why this matters for C05 row-global voltage Plancherel

C05's true-voltage/shared-character transform is valid for arbitrary Hilbert-valued closing-edge coefficients.

Therefore the full prefix occurrence vector may first be synthesized by S into the physical edge coefficient, or equivalently kept as an external Hilbert coordinate and collapsed afterward.

The only cost of this placement is the proved factor

M^{o(1)} beta mu.

Thus the sentence

"prefix/closing-edge replication remains"

can now be replaced, on the genuine joint-holonomy trace, by the explicit norm inequality above.

What remains is a normalization/intertwining question:
compare this beta*mu copy factor together with the row-global voltage/character transform against the actual amplified scalar lower bound, without reusing the projector normalization twice.

## 8. Scope

This theorem does NOT:
- supply an extra p^{-1};
- improve the C08 joint Plancherel normalization;
- say the full positive common-boundary family has small prefix load;
- or close the scalar eighth.

It only proves that after the genuine voltage and character selectors are present, prefix synthesis has no hidden combinatorial power loss.

## 9. Successor

Insert the exact copy norm

||S|| <= M^{o(1)} beta mu

into the scalar-normalized joint-holonomy operator ledger.

If the resulting exponent still misses target, the remaining loss is no longer:
- row replication;
- target-row replication;
- closing-edge replication;
- or prefix multiplicity.

It is then a genuine global mass/exponent issue in the selected joint-holonomy carrier.
