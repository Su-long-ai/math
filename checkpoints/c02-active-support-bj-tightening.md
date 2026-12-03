# C02 checkpoint — all two-port collision loads may be restricted to the active endpoint-disjoint record support

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED support tightening. Scalar eighth remains OPEN.

The current concentration dichotomy uses

B_t = sum_x A_x(t)^2,
J_t = sum_q m_q^2,
m_q=1/N_{g(q)}.

A potential weakness is that these sums include fixed-t records which never occur in the endpoint-disjoint covariance residual. Such isolated records can make J_t or B_t large without participating in the scalar obstruction.

They are irrelevant.

Every positive two-port walk and every joint (H,nu) word uses only records incident to the endpoint-disjoint fixed-t covariance graph. Therefore every C03/C08/C02 upper may be sharpened by replacing B_t,J_t with their active-support versions.

## 1. Active record support

Let G_t be the weighted graph whose vertices are fixed-t original records q and whose edges are the live endpoint-disjoint covariance atoms used in D_t.

Write

V_t^* = { q : q has at least one edge in G_t }.

Define

A_t^* = sum_{q in V_t^*} m_q,

J_t^* = sum_{q in V_t^*} m_q^2.

For a physical root x put

A_x^*(t) = sum_{q in V_t^*, x in V(q)} m_q,

and

B_t^* = sum_x (A_x^*(t))^2.

Clearly

A_t^* <= A_t,
J_t^* <= J_t,
B_t^* <= B_t.

The endpoint-disjoint mass D_t is unchanged, because every endpoint of every edge defining D_t already lies in V_t^*.

## 2. Every retained two-port atom is active

A two-port walk has center r and outer records s,u and is the product of two live covariance atoms

(r,s),
(r,u).

Hence r,s,u all belong to V_t^*.

Likewise every four-edge common-boundary word and every pair of words contributing to the C08 joint collision use only active records.

Therefore deleting all q outside V_t^* changes neither

- the positive walk mass,
- the common-boundary word mass,
- the physical joint (H,nu) distribution,
- nor its collision energy.

It only decreases the ambient positive majorants.

## 3. C03 two-port Hilbert–Schmidt bound with active loads

For an active center r, the port boundary distribution is

L_r(a)
=
m_r
sum_{s in V_t^*, a(r,s)=a}
m_s.

Since every such boundary root a lies in the active outer record s,

sum_{s in V_t^*, a(r,s)=a} m_s
<= O(1) A_a^*(t).

Thus

L_r(a) <= O(1) m_r A_a^*(t).

Squaring and summing only over active centers gives

sum_{r,a} L_r(a)^2
<=
O(1)
( sum_{r in V_t^*} m_r^2 )
( sum_a (A_a^*(t))^2 )

=
O(1) J_t^* B_t^*.

The same argument holds on the second port and after cross-code refinement.

Hence the exact C03 positive two-port carrier improves to

Theta_all
<=
M^{o(1)} (B_t^*)^2 (J_t^*)^2.

## 4. Joint pair-state collision upper also localizes

Every use of J_t in the C02 fixed-center pair-state Schur proof comes from

- L2 mass of active outer pair states;
- the repeated center factor.

Both sums may be taken over V_t^*.

Therefore the live joint collision upper becomes

E_{H,nu}^{live}
<=
M^{o(1)}
(B_t^*)^2 (J_t^*)^6.

The same replacement applies to the one-port spectral upper and every intermediate bound obtained by deleting positive terms.

Thus an apparent concentration caused only by isolated fixed-t records is completely irrelevant.

## 5. Incidence floors survive on the active support

This tightening does not evade the genuine C08 incidence barrier.

Every active record has four physical endpoints, so

sum_x A_x^*(t) = 4 A_t^*

up to the fixed role convention.

Cauchy over at most n physical roots gives

B_t^*
>=
c (A_t^*)^2/n.

Also the endpoint-disjoint edge mass is bounded by the full square of active record mass:

D_t <= (A_t^*)^2.

Therefore

boxed:
B_t^* >= c D_t/n.

For J_t^*, the active record count R_t^* is at most the total fixed-t record count, hence

R_t^* <= M^{o(1)} n^2

by the fixed-translation partner theorem.

Cauchy on V_t^* gives

(A_t^*)^2 <= R_t^* J_t^*
<= M^{o(1)} n^2 J_t^*.

Using D_t <= (A_t^*)^2,

boxed:
J_t^* >= M^{-o(1)} D_t/n^2.

Thus the floors from C08 checkpoint 25 remain exactly valid after irrelevant records are deleted.

## 6. Consequence for the concentration dichotomy

The correct split is now intrinsic to the obstruction itself.

Near-uniform active branch:

B_t^* <= n^epsilon D_t/n,
J_t^* <= n^epsilon D_t/n^2.

Concentrated active branch:

B_t^* > n^epsilon D_t/n
or
J_t^* > n^epsilon D_t/n^2.

In the concentrated branch, the excess load cannot come from dormant rows or isolated records: it is carried by records that actually participate in endpoint-disjoint bad covariance atoms.

This makes the structural successor substantially sharper.

## 7. Heavy-root consequence on the active B branch

If

B_t^* >= n^epsilon D_t/n,

then

max_x A_x^*(t)
>=
B_t^*/(sum_x A_x^*(t))
>=
c B_t^*/A_t^*.

The hard-level relation

D_t >= n^{1+delta-o(1)} A_t

also implies the same with A_t^* <= A_t:

A_t^* <= D_t n^{-1-delta+o(1)}.

Hence some physical root x satisfies

boxed:
A_x^*(t)
>=
n^{epsilon+delta-o(1)}.

So active B-concentration forces polynomial reciprocal-row mass through one genuine physical root, and every record in that mass has at least one endpoint-disjoint covariance neighbor.

This is stronger than an arbitrary shared-root concentration statement.

## 8. Successor

Use active loads from now on.

The two live structural branches are:

1. near-uniform active J: apply the new center-retained two-port walk-label delocalization and prove its center/boundary operator intertwining;

2. active B-concentration: exploit the heavy root x with A_x^*(t)>=n^{epsilon+delta-o(1)} together with the fact that every rooted record has an endpoint-disjoint covariance neighbor.

For active J-concentration, dyadically localize the genuinely participating small rows; no isolated-record explanation remains.

Do not use the untrimmed J_t or B_t in future concentration arguments.
