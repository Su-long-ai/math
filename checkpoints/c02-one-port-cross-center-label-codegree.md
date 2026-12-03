# C02 checkpoint — one-port cross-center label incidence gains one factor n

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED one-port cross-center codegree / Gram saving. Scalar eighth remains OPEN pending two-port tensor placement.

The remaining near-uniform obstruction is cross-source / cross-center coherence.
C07 checkpoint 09 removes target-boundary replication for one fixed source, but it does not control how different centers can reuse the same physical port labels.

This checkpoint proves the exact first operator saving in that direction.

For one physical port, retain as output coordinates

(boundary root a, voltage zeta, quotient phase theta).

For distinct live source chords, the corresponding fixed-boundary label curves have only O_P(1) common points. Summing over the n possible physical boundaries gives cross-source codegree n M^{o(1)}.

Consequently, on a dyadic center/neighbor block with about n^2 source centers and n^2 neighbor records, the one-port incidence operator has squared norm n^{3+o(1)}, one full factor n below the trivial n^4 scale.

The same theorem holds for the second port. If both savings can be retained through the exact X D Y center-state factorization, they multiply to the missing n^2=p scale from C08 checkpoint 25.

## 1. Fixed-boundary label curves

Fix a live source chord c and a physical graph boundary root a.

Let the moving target chord be d=(a,v). Its physical port label is

L_c,a(v) = ( zeta(c,d), theta(c,d) )

in G_a x G_m.

C02/C07 prove:
- the single-port map v -> L_c,a(v) is birational onto a bounded-degree curve on the live chart;
- the quotient phase is nonconstant;
- the pole-cancelled / reflected exceptional common-component lanes are removed after the valid prime-pool refinement.

Call the resulting irreducible label curve Gamma_{c,a}.

## 2. Two distinct source curves at the same boundary have no common component

Take two live source chords c1,c2 and the same boundary a.

Suppose Gamma_{c1,a} and Gamma_{c2,a} share a component.

By birationality, this produces exactly the kind of translated/common label-curve identity classified in the C02 two-port alignment analysis, specialized to equal physical boundaries and zero relative label:
H=0, nu=1.

The voltage coefficient comparison gives the alignment condition

3(a-a)=4(j1-j2),

hence

j1=j2.

With equal gaps and equal boundary, finite-pole residue equality gives equal source score.

For the depressed cubic, fixed gap j and score determine the source midpoint up to sign. Therefore either:
1. c2=c1 as an oriented chord; or
2. c2 is the reflected/reversed source from the equal-gap branch.

The identical source is not a distinct source curve.

The reflected branch was checked in C02 checkpoint
c02-port-alignment-bounded-source-codegree.md:
the quotient-phase ratio has nonzero derivative on every live noncancelled denominator-safe chart. Hence it cannot give an identical label curve.

The double pole-cancelled lane is excluded by the C07 no-cost prime refinement
p congruent 263 mod 348.

Therefore

boxed:
distinct live source chords c1,c2
=> Gamma_{c1,a} and Gamma_{c2,a} have no common component.

Since their degrees are O_P(1), Bezout gives

boxed:
#(Gamma_{c1,a} intersect Gamma_{c2,a}) = O_P(1).

Restoring fixed-t target-record provenance costs only M^{o(1)}.

## 3. Source-chord duplication among center records is only subpower

At one fixed nonzero original level t, fixing a selected physical source chord leaves only M^{o(1)} full original records / center decorations by the already-integrated selected-chord provenance theorem.

Thus rows of the port incidence operator may be indexed by full center records rather than bare source chords at only M^{o(1)} extra codegree.

## 4. Dyadic one-port incidence matrix

Fix:
- a dyadic center-record mass class m_r asymp alpha;
- a dyadic neighbor-record mass class m_s asymp beta;
- one physical port role.

Let R_alpha be the number of active center records in the first class, and R_beta the number of active neighbor records in the second.

Define the unweighted incidence matrix T with:
- rows = active center records r in the alpha class;
- columns = triples (a,Z,Q), where a is a physical boundary root and (Z,Q) is a live physical port label;
- T(r;a,Z,Q) = number of beta-class neighbor records s producing that boundary and label from the chosen source port of r.

Fixed-source global label fibre from C07 checkpoint 09 gives

T(r;a,Z,Q) <= M^{o(1)}.

We may split this multiplicity into subpower 0-1 colors, so it suffices to estimate one simple incidence layer.

## 5. Row degree

For one center r, each beta-class neighbor record contributes to only O(1) deterministic port/boundary orientations.

Hence

deg(r) <= O(1) R_beta.

So the diagonal entries of T T^* are at most

M^{o(1)} R_beta.

## 6. Pairwise row codegree

Take two distinct center rows r,r'.

For a fixed physical boundary a, Section 2 gives only O_P(1) common live label points between their source-port curves, up to M^{o(1)} fixed-t provenance.

There are at most n possible physical boundary roots.

Therefore

boxed:
codeg(r,r') <= n M^{o(1)}.

This remains true after all endpoint-disjoint, cross-code, A02/B03 and exact-lift restrictions, since they only delete incidences.

## 7. Gram / spectral bound

The Gram matrix G=T T^* has:
- diagonal <= M^{o(1)} R_beta;
- every off-diagonal entry <= n M^{o(1)}.

By the row-sum Schur bound,

||T||_{2->2}^2
=
||G||_{2->2}
<=
M^{o(1)} ( R_beta + n R_alpha ).

Thus

boxed:
||T||_{2->2}^2
<=
M^{o(1)}(R_beta+nR_alpha).

For the true weighted one-port incidence operator
T_w = alpha beta T,

boxed:
||T_w||_{2->2}^2
<=
M^{o(1)} alpha^2 beta^2
(R_beta+nR_alpha).

The reversed orientation gives the symmetric estimate with alpha/beta roles interchanged when useful.

## 8. Near-uniform scale

On the near-uniform active branch, dyadicization can select broad classes with

R_alpha, R_beta <= n^{2+o(1)}.

In the extremal broad case

R_alpha asymp R_beta asymp n^2,

the theorem gives

||T||^2 <= n^{3+o(1)},

whereas the completely coherent row/column bound is n^{4+o(1)}.

So one genuine physical port gains

boxed:
n^{-1+o(1)}

at the squared-operator scale.

The second physical port satisfies the same theorem independently.

Therefore the exact product of the two port savings has the scale

boxed:
n^{-2+o(1)} = p^{-1+o(1)},

which is precisely the irreducible missing factor identified by C08 checkpoint 25.

## 9. Why this does not yet claim closure

The two port incidence operators are not independent scalar matrices.
They are composed through the same full center record and the cross-code sign matrix D:

K_{xi,chi}=X_{xi,chi} D Y_{xi,chi}.

The theorem above is a label-space incidence norm before Fourier evaluation. To claim the product n^{-2}, one must prove that the two port Gram savings can be inserted on opposite sides of D without:
- summing the center coordinate too early;
- replacing the same physical (xi,chi) by independent frequencies;
- or paying a new source-copy factor.

This is now a pure operator-typing problem; the one-port arithmetic codegree is proved.

## 10. Successor

Build the vector-valued label analysis maps

T_1 : center state -> (boundary_1,Z_1,Q_1),
T_2 : center state -> (boundary_2,Z_2,Q_2),

with the exact reciprocal-row square-root weights and the C03 cross-code state retained.

Use the present Gram bound on each side and test whether the physical relative-label Fourier synthesis is a norm-one contraction between the two label spaces.

If yes, the two n^{-1} one-port gains multiply and close the near-uniform branch at the required p^{-1} scale.

If not, isolate the exact center/cross-code copy norm that prevents multiplication; no further local port fibre theorem is required.
