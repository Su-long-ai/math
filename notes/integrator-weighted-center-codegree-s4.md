# Integrator checkpoint — weighted off-diagonal S4 insertion from aggregate center codegree

**Status: PROVED abstract weighted HBL/Schatten lemma; conditional physical insertion. No scalar-eighth closure is claimed.**

The current edge-uniform frontier has two facts that must be used together:

1. C01 proves that, away from one bounded-degree Jacobian critical locus, two independent physical outer/walk states have only
   [
   D=M^{o(1)}
   ]
   common physical centers.
2. C08 correctly warns that the outer/code states are HBL coordinates, not a free Hilbert direct sum.

The correct way to use (1) is therefore not orthogonalization. It is a direct weighted fourth-trace estimate.

## 1. Abstract incidence matrix

Let (mathcal R) be the set of physical centers and (mathcal A) any set of fully decorated outer/walk states. Let
[
X=(x_{r,a})_{rinmathcal R, ainmathcal A}
]
be an arbitrary complex matrix supported on the physical compatibility relation.

Assume the **off-diagonal center codegree**
[
oxed{
#{r:x_{r,a}x_{r,b}
e0}le D
qquad(a
e b).
}
	ag{1}
]

Put
[
d_r=sum_a|x_{r,a}|^2.
	ag{2}
]

Then the off-diagonal part of the column Gram fourth trace obeys
[
oxed{
sum_{a
e b}
left|
sum_roverline{x_{r,a}}x_{r,b}
ight|^2
le
Dsum_r d_r^2.
}
	ag{3}
]

### Proof

For fixed (a
e b), Cauchy only over common physical centers gives
[
left|
sum_roverline{x_{r,a}}x_{r,b}
ight|^2
le
D
sum_r|x_{r,a}|^2|x_{r,b}|^2.
]
Summing (a
e b),
[
egin{aligned}
sum_{a
e b}
left|
sum_roverline{x_{r,a}}x_{r,b}
ight|^2
&le
Dsum_r
sum_{a
e b}|x_{r,a}|^2|x_{r,b}|^2\
&le
Dsum_r
left(sum_a|x_{r,a}|^2ight)^2.
end{aligned}
]
This proves (3).

No sign, positivity, orthogonality, or row regularity is used.

## 2. Exact S4 decomposition

Since
[
|X|_{S_4}^4
=
sum_{a,b}
left|
sum_roverline{x_{r,a}}x_{r,b}
ight|^2,
]
(3) gives
[
oxed{
|X|_{S_4}^4
le
sum_aleft(sum_r|x_{r,a}|^2ight)^2
+
Dsum_r d_r^2.
}
	ag{4}
]

The first term is the column diagonal. In the current Fourier-group formulation this is exactly the trivial-pairing sector already isolated by C01's group-parallelogram fourth-moment identity. Thus the new information is the second term.

## 3. Physical interpretation

Take (a) to be a **fully decorated physical outer/walk state**, retaining:
- ordered physical boundary/port data;
- the genuine additive walk label (Z);
- the genuine multiplicative quotient label (Q);
- deterministic C02/B03 code and role data;
- exact level/lift provenance.

Take (r) to be the actual center record. Absorb the original reciprocal-row weights into the coefficient:
[
x_{r,a}=sqrt{w_r},c_{r,a},
]
or equivalently into the center measure. The lemma is invariant under this bookkeeping choice.

On the generic locus of C01's two-outer-state Jacobian theorem,
[
D=M^{o(1)}.
]
Therefore
[
oxed{
	ext{generic shared-center off-diagonal }S_4
ll
M^{o(1)}
sum_r d_r^2.
}
	ag{5}
]

This is the desired HBL use of the center codegree: the outer/code coordinate stays deterministic, and no copy map over boundaries or code values appears.

## 4. Why this does not solve the whole cross-boundary problem

A physical lift of one nontrivial group parallelogram
[
ell_1ell_2=ell_3ell_4
]
can have several center-incidence patterns.

Equation (5) directly controls the sectors in which the fourth-trace expansion produces **two distinct outer states incident to the same physical center**, because those are exactly the off-diagonal Gram terms of (X^*X).

It does **not** automatically control a lift in which the four physical states use four unrelated centers and only their projected group labels form a parallelogram. There is then no common center on which to apply (1).

Thus the correct global split is:

### Shared-center sector
Use (3) with C01's generic
[
D=M^{o(1)}.
]
The only remaining local subcase is the explicit Jacobian critical locus
[
Xi_kappa^{(2)}=0.
]

### All-distinct-center sector
Route the genuine off-diagonal rectangle mass to the physical rectangle/path machinery:
- C04 refined (C_4)/codegree carrier;
- C08 common-boundary theta or dense supergraph compression;
- exact B04/B09 return/holonomy coordinates.

Do not ask for another single-state center fibre.

## 5. Weighted target that remains

The generic shared-center sector is closed once the physical center load satisfies the target estimate
[
oxed{
sum_r d_r^2
le
	ext{current edge-uniform target scale}.
}
	ag{6}
]

In the current notation this should be identified with the already-existing covariance-edge collision statistic ((K_t), (J_t), or the corresponding dyadic row block) **before** any boundary forgetting.

The next normalization task is therefore mechanical and falsifiable:

1. write the actual C07/C08 two-port coefficient as (x_{r,a});
2. compute (d_r=sum_a|x_{r,a}|^2) with the original (1/N_g) factors;
3. compare (sum_r d_r^2) to the existing edge-(L^2) statistic;
4. if the comparison is target-safe, the generic shared-center cross-boundary coherence is paid;
5. if not, the first excess factor is the new exact blocker.

## 6. Exceptional locus

The only generic-codegree failure is the bounded-degree critical hypersurface
[
Xi_kappa^{(2)}=0
]
from C01.

It must be kept separate from (3). Acceptable closure routes are:
- show its weighted fixed-(t) center mass is (M^{o(1)})-thin;
- factor it into already-paid pole/alignment/shared-root lanes;
- or use B03/C02 hypersurface avoidance on a root-private path/theta carrier.

## 7. Consequence for the current frontier

This removes one conceptual ambiguity:

> **aggregate center codegree is already enough for a weighted HBL/S4 insertion on every shared-center off-diagonal sector; no orthogonal direct-sum theorem is needed.**

The two genuinely live tasks are now:
1. identify (sum_r d_r^2) with the existing physical edge-(L^2) budget and pay (Xi_kappa^{(2)}=0);
2. handle all-distinct-center spectral parallelograms by the C04/C08 physical cycle route.

No new pointwise companion-fibre theorem is required.
