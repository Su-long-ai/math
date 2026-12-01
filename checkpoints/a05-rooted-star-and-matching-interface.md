# A05 checkpoint — exact rooted stars force a transversal/matching reformulation

**OPEN:** no near-linear hereditary good core has been proved for the genuine counterexample branch.

## NEW OBSTRUCTION

For pure cubes,
[
(9s^4)^3-(9s^4-3s)^3-(9s^3-1)^3=1.
]
With one additional root (X), the four-distinct records
[
(X, 9s^4-3s, 9s^3-1, 9s^4)
]
all lie on the same nonzero (+--+) scalar level (X^3+1).

Their rooted degree is linear in the number of supplied triples, while
[
h_s=X-9s^3+3s+1,
]
[
q_s=X^2-81s^6+54s^5+18s^3-9s^2-1,
]
and
[
R_s=3s(-X+9s^3-1)(-X+9s^4-3s)(9s^4-9s^3+1)
]
are all eventually injective in (s).

Therefore broad (h,q,R) support does not imply small rooted degree.

At critical height one may take (pequiv2pmod3), (M=p-1), (X=p-1), and (sll M^{1/4}).  Then (pmid X^3+1), cubing is injective mod (p), and the marked star has degree (gg M^{1/4}asymp n^{1/2}) after padding to (nasympsqrt M).  Thus even the first-prime mark plus broad labels does not give a tiny rooted degree.

## CORRECT REFORMULATION

For each scalar level (t), let (mathcal H_t) be its four-uniform hypergraph of genuine four-distinct physical records.

For any threshold (D), remove
[
X_t(D)={x:deg_{mathcal H_t}(x)>D}.
]
Then
[
|X_t(D)|le rac{4|mathcal H_t|}{D}. 	ag{1}
]
On the remaining hypergraph the maximum vertex degree is at most (D).  If it still has (E') edges and (
u_t) is its matching number, a maximal matching covers all edges, so
[
E'le 4D
u_t,qquad
oxed{
u_tge E'/(4D).} 	ag{2}
]

Thus every heavy scalar level has an exact dichotomy:

* its mass is concentrated on a cheaply removable rooted star set; or
* after star pruning it contains a quantitatively large family of pairwise endpoint-disjoint records.

The second branch is strictly stronger arithmetic input than ordinary label broadness.  Fixed-resultant multiplicity then also gives nearly as many distinct resultants inside such a matching.

## IMPACT

A05 should no longer target a uniform pointwise bound for
[
d_t(x).
]
That target is false in the relevant label-only form.

The new high-yield target is a **multi-level transversal / endpoint-disjoint matching theorem**.  If the heavy levels can be simultaneously pierced while retaining a near-linear physical set, the selector enlarges.  If not, one must obtain many endpoint-disjoint same-level records and feed them to A04/A08/resultant arithmetic.

## FILES

* `notes/a05-rooted-star-broad-label-obstruction.md`
* `experiments/a05_rooted_star_obstruction.py`
* earlier deterministic selector checkpoint and exposure note.

## NEXT

Quantify the endpoint-disjoint branch under the actual first-prime heavy-mass thresholds, and test whether existing off-diagonal resultant cuts already bound the matching number below the level needed to obstruct a near-linear transversal.
