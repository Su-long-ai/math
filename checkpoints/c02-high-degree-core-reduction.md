# C02 checkpoint — degree-core pruning makes B/J concentration genuinely high-reuse

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED weighted core reduction. Scalar eighth remains OPEN.

The active-support tightening removes isolated fixed-t records, but an active record could still have only negligible covariance degree. This is too weak for the concentrated B/J branches.

At the C08 hard level the endpoint-disjoint covariance graph has very large average weighted degree:

D_t/A_t >= n^{1+delta-o(1)}.

Therefore one may delete every record whose weighted endpoint-disjoint covariance degree is below n^{1+delta/2}; this loses only n^{-delta/2+o(1)} of D_t.

All subsequent two-port/common-boundary arguments may be restarted on the surviving degree core.

Consequently any B or J concentration which remains on the core is carried by records each having superlinear weighted endpoint-disjoint neighbor mass.

## 1. Weighted covariance graph

Fix the selected hard nonzero level t.

Let q range over the fixed-t records and give q its true weight

m_q = 1/N_{g(q)}.

Let q ~ s mean:
- different original rows;
- endpoint-disjoint physical records;
- the live covariance relation used in D_t.

Define the weighted degree

d(q) = sum_{s: s~q} m_s.

Up to the harmless ordered/unordered convention,

D_t = sum_q m_q d(q).

Also

A_t = sum_q m_q.

The hard-level inverse gives

D_t >= n^{1+delta-o(1)} A_t.

## 2. Delete low-degree records

Put

Lambda = n^{1+delta/2}.

Let

L = {q : d(q)<Lambda},
H = {q : d(q)>=Lambda}.

The directed edge mass starting at L is

sum_{q in L} m_q d(q)
<=
Lambda sum_{q in L}m_q
<=
Lambda A_t.

By the hard-level inequality,

Lambda A_t
<=
n^{-delta/2+o(1)} D_t.

Because the graph is symmetric, deleting L removes at most twice this amount of ordered edge mass. Therefore the induced high-degree core satisfies

boxed:
D_t^H >= (1-n^{-delta/2+o(1)}) D_t.

In particular

D_t^H asymp D_t

at every fixed-power level.

## 3. The hard inverse survives on the core

Let

A_t^H = sum_{q in H}m_q.

Since A_t^H<=A_t and D_t^H asymp D_t,

D_t^H
>=
n^{1+delta-o(1)} A_t^H.

Hence

A_t^H >= n^{1+delta-o(1)}

whenever one uses the same elementary D<=A^2 bound on the induced core.

Likewise

D_t^H >= n^{2+2delta-o(1)}.

So the degree pruning does not destroy the hard exact-level regime.

Every surviving record now has

boxed:
d_H(q) >= n^{1+delta/2-o(1)}

after a harmless second pruning if necessary.

Indeed the first induced restriction can lower degrees by at most the deleted edge mass; iterating the standard weighted core deletion at threshold Lambda/2 terminates with at least a fixed fraction of D_t and minimum weighted degree Lambda/2.

We henceforth absorb this fixed factor.

## 4. Restart all positive two-port quantities on the core

Define

J_t^H = sum_{q in H}m_q^2,

A_x^H(t)=sum_{q in H, x in V(q)}m_q,

B_t^H=sum_x(A_x^H(t))^2.

Every C03/C08/C02 positive upper remains valid after restricting all record variables to H, because the restrictions only delete atoms.

Every common-boundary lower can be restarted from D_t^H instead of D_t, losing only a constant/subpower factor.

Thus the relevant concentration split may be made on the degree core itself:

near-uniform:
B_t^H <= n^epsilon D_t^H/n,
J_t^H <= n^epsilon D_t^H/n^2;

concentrated:
one of these fails.

No low-degree record can now explain the concentration.

## 5. Consequence of B concentration on the degree core

Assume

B_t^H >= n^epsilon D_t^H/n.

Since

sum_x A_x^H(t) <= 4 A_t^H,

some physical root x satisfies

A_x^H(t)
>=
c B_t^H/A_t^H.

Using

D_t^H >= n^{1+delta-o(1)}A_t^H,

we get

boxed:
A_x^H(t)
>=
n^{epsilon+delta-o(1)}.

This recovers the heavy-root conclusion, now with the much stronger property that every record in its support has weighted covariance degree at least

n^{1+delta/2-o(1)}.

Therefore the endpoint-disjoint covariance mass incident to the rooted family obeys

sum_{q in H, x in V(q)} m_q d_H(q)
>=
n^{1+delta/2-o(1)} A_x^H(t)

>=
boxed:
n^{1+epsilon+3delta/2-o(1)}.

This is a genuine high-reuse rooted family, not a collection of barely-active records.

## 6. Consequence of J concentration on the degree core

If instead

J_t^H >= n^epsilon D_t^H/n^2,

then the excess second mass is carried entirely by records with

d_H(q) >= n^{1+delta/2-o(1)}.

Dyadically localizing by row population N_g shows that some genuinely participating small-row class carries both:
- polynomial J mass;
- superlinear weighted covariance degree per record.

Thus the concentrated-J no-go from the previous checkpoint is sharpened:
the remaining physical obstruction is not merely many tiny rows, but many tiny-row records which each see a superlinear amount of endpoint-disjoint mass.

This is exactly the regime in which a row-level signed phase or cross-row cycle theorem must act.

## 7. Rooted two-port wedge mass available in the B branch

For one rooted center q in the degree core, let d=d_H(q).

The fixed-center same-code neighbor fibre is M^{o(1)}, while d is polynomially superlinear. Therefore after the C02 cross-code deletion and a balanced two-port split, the retained cross-code two-port neighbor-pair mass is

M^{-o(1)} d^2

at the neighbor-weight level.

Including the repeated center factor m_q^2, the rooted walk mass contributed by q is

M^{-o(1)} m_q^2 d(q)^2.

For the heavy root x, let Q_x be the core records containing x. The fixed-root exact-t theorem gives

#Q_x <= n M^{o(1)}.

Cauchy yields

sum_{q in Q_x} m_q^2 d(q)^2
>=
( sum_{q in Q_x}m_qd(q) )^2 / #Q_x.

Using Section 5,

boxed:
P_x
>=
n^{1+2epsilon+3delta-o(1)}.

So active B concentration forces polynomial common-physical-root two-port walk mass after all low-degree and same-code artefacts are removed.

This is not yet a common-boundary theta: an additional n^2 boundary-pair pigeonhole would be too expensive for small delta. The point is instead that the next theorem may work directly on a Hilbert-valued common-anchor walk family.

## 8. What this closes

The following fake explanations are removed:
- isolated fixed-t records;
- records with only one negligible bad neighbor;
- B concentration carried entirely by low-degree rooted stars;
- J concentration carried entirely by irrelevant tiny rows.

After the degree-core reduction, every concentrated branch is genuinely coupled to the endpoint-disjoint scalar excess.

## 9. Successor

B-concentrated core:
use the heavy physical root x and the polynomial rooted walk mass P_x directly, retaining C02/B03 exact codes and physical voltage/phase. Do not first pigeonhole an ordered boundary pair.

J-concentrated core:
use the same minimum-degree property inside the small-row dyadic block and attack row-level coherence before positivity.

Near-uniform core:
the simultaneous two-port center-pencil / p^{-1} orthogonality problem remains unchanged.

No global STATUS/HANDOFF edit is made.
