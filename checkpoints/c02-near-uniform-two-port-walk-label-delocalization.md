# C02 checkpoint — near-uniform two-port walk labels have a genuine n^{-2} collision saving

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED structural delocalization on the exact C02 two-port walk family. Scalar eighth remains OPEN pending placement inside the full word collision operator.

C08 checkpoint 28 corrects the previous triangle-monodromy proposal: the missing p^{-1} saving must act on the actual two-port walk object, not on a clean three-chord object.

This checkpoint supplies exactly such a saving.

Let W be the genuine retained two-port walks at one fixed hard level t. Keep as part of the cell label

- the full center record r,
- the ordered graph boundary (a,b),
- the physical walk voltage Z(W),
- the physical one-character phase Q(W).

On the near-uniform J_t branch, the weighted collision energy of these cells is smaller than the square of total walk mass by n^{-2+o(1)}.

The mechanism is physical:
(1) fixed center + boundary + (Z,Q) has subpower walk fibre;
(2) every walk atom has true weight m_r^2 m_s m_u;
(3) J_t controls the largest possible atom;
(4) the Cartesian-gluing lower bound supplies enough total walk mass.

No Fourier normalization is used.

## 1. Exact walk measure

At the fixed exact level t, put

m_q = 1/N_{g(q)},
J_t = sum_q m_q^2.

A retained two-port walk W through center r and outer records s,u has exact positive weight

omega(W) = m_r^2 m_s m_u.

This is the unnormalized form of the original reciprocal-row weight
1/(N_r^2 N_s N_u).

Let

P = sum_{W in W} omega(W)

be the total retained cross-code two-port walk mass after the deterministic port split.

C04 checkpoint 12 plus the C02 Cartesian-to-physical port split give, on the supercritical hard level,

P >= M^{-o(1)} D_t^2/n^2.

Indeed the same-code subtraction is lower order because D_t is power-supercritical, and the deterministic/random port split retains a fixed fraction of the cross-code Cartesian mass.

## 2. Fixed state + fixed walk label has subpower fibre

For a walk W define its state-label tuple

Lambda(W) = (r, a, b, Z(W), Q(W)).

The full center r fixes the two source ports. The ordered graph boundary fixes the two crossed target first endpoints.

The integrated two-port voltage/phase label-curve theorem, together with the no-cost first-prime refinement eliminating the remaining antipodal/pole-cancelled resonance, gives

# { W : Lambda(W)=lambda } <= M^{o(1)}

for every live tuple lambda.

The zero/constant-phase and denominator-degenerate lanes are already separated in the global proof and are not included in the live carrier here.

## 3. Weighted cell collision is controlled by the atomic L2 mass

For one cell lambda, Cauchy inside the subpower fibre gives

( sum_{W:Lambda(W)=lambda} omega(W) )^2
<=
M^{o(1)}
sum_{W:Lambda(W)=lambda} omega(W)^2.

Summing all state-label cells,

C_walk
:=
sum_lambda
( sum_{W:Lambda(W)=lambda} omega(W) )^2

satisfies

C_walk
<=
M^{o(1)}
sum_W omega(W)^2.

This is an actual collision theorem on physical walk atoms.

## 4. J_t bounds every walk atom

Since

J_t = sum_q m_q^2,

every individual fixed-level record mass obeys

m_q <= J_t^{1/2}.

A walk weight contains four record-mass factors, counting the center twice:

omega(W)=m_r^2 m_s m_u.

Therefore

omega(W)
<=
(J_t^{1/2})^4
=
J_t^2.

Hence

sum_W omega(W)^2
<=
(max_W omega(W))
sum_W omega(W)
<=
J_t^2 P.

Combining with the previous section,

C_walk
<=
M^{o(1)} J_t^2 P.

## 5. Near-uniform J_t gives exactly the missing p^{-1} scale

Assume the near-uniform record-load condition

J_t
<=
n^epsilon D_t/n^2.

Then

J_t^2
<=
n^{2epsilon} D_t^2/n^4.

Using

P >= M^{-o(1)} D_t^2/n^2,

we obtain

J_t^2/P
<=
n^{-2+2epsilon+o(1)}.

Therefore

C_walk
<=
M^{o(1)}
J_t^2 P
<=
n^{-2+2epsilon+o(1)} P^2.

Thus

boxed:
C_walk / P^2 <= n^{-2+2epsilon+o(1)}.

At the first-prime scale p=n^{2+o(1)}, this is exactly a genuine p^{-1+o(1)} collision saving.

No assumption on B_t is required for this structural walk-label delocalization. Only the near-uniform J_t branch is used.

## 6. Why this is the correctly typed replacement for the triangle proposal

C08 checkpoint 28 observes that a common-boundary C4 has repeated graph endpoints, so the clean-triangle monodromy theorem cannot be inserted directly.

The present theorem uses the native C02 object itself:

a -> x -> b,

with full center x-record retained.

The label (Z,Q) is exactly the walk half-invariant used in C08 checkpoint 20:

H(C)=Z(W)-Z(W'),
nu(C)=Q(W)Q(W')^{-1}.

Thus no third independent chord is introduced.

The n^{-2} comes from the effective number of weighted physical walk atoms after the fixed-center label fibre is imposed, not from additive Fourier normalization.

## 7. What is still not automatic

The physical word collision energy sums over different centers before producing the final relative label (H,nu).

The theorem above retains r as an orthogonal state. Therefore one must still prove that this center-retained walk-label collision can be inserted into

K_{xi,chi}=X_{xi,chi} D Y_{xi,chi}

before center synthesis, without recreating a power-sized center replication.

Equivalently, the missing typing statement is a vector-valued Young/Schur inequality for the center-indexed walk measures

mu_{r,a,b}(Z,Q)

which preserves the n^{-2} collision gain when the relative-label correlations are composed through D.

So the saving is proved on the correct physical atoms, but the final intertwining with the C08 Schatten-fourth collision remains to be established.

## 8. Concentrated branch

If instead

J_t > n^epsilon D_t/n^2,

then the record measure is already power-concentrated above its incidence floor.

This is the complementary structural branch identified by C08 checkpoint 25. It should be attacked using small-row / high-record-weight structure, not by weakening the walk-label theorem.

## 9. Verdict

PROVED:
On the near-uniform J_t branch, the actual center-retained two-port walk labels satisfy a physical p^{-1}-scale collision delocalization:

sum_{r,a,b,Z,Q} mu_{r,a,b}(Z,Q)^2
<=
n^{-2+2epsilon+o(1)}
( sum_{r,a,b,Z,Q} mu_{r,a,b}(Z,Q) )^2.

NEXT:
Intertwine this center-retained delocalization with the exact two-port center-state factorization before center synthesis. If successful, it supplies precisely the irreducible n^{-2} factor required by C08 checkpoint 25 on the near-uniform branch.
