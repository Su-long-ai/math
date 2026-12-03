# C02 checkpoint — positive scalar mass does not by itself activate the Mellin signed amplification

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED normalization/no-go audit. The new (B_tJ_t^3) upper bound remains valid, but it cannot be contradicted from positive (D_t) alone through C04 checkpoint 35.

## 1. The signed-amplification threshold

C04 checkpoint 35 defines, up to the fixed subpower partner/code constants,
[
Gamma
=
rac{mathbb E_chi|mathcal S_chi|^2}{D_0n^2}
-
K_0D_t,
qquad D_0,K_0=M^{o(1)}.
	ag{1}
]

A nontrivial signed cross-code carrier is obtained only when
[
Gamma>0.
]

Thus a sufficient scale is
[
oxed{
mathbb E_chi|mathcal S_chi|^2
gg
M^{o(1)}n^2D_t.
}
	ag{2}
]

The C02 fixed-center codegree theorem then gives the improved upper
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}B_tJ_t^3,
]
but (2) is still the required lower-side entrance condition.

## 2. What character orthogonality alone can force

Suppose, in the most favorable possible version, that the principal
character already recovers the full positive endpoint-disjoint mass:
[
|mathcal S_{mathbf 1}|asymp D_t.
	ag{3}
]

This is stronger than what one may assume if additional unit physical
phases remain, so any obstruction under (3) is a fortiori an obstruction
without it.

Averaging over the (p-1) multiplicative characters gives only
[
oxed{
mathbb E_chi|mathcal S_chi|^2
ge
rac{|mathcal S_{mathbf 1}|^2}{p-1}
asymp
rac{D_t^2}{p}.
}
	ag{4}
]

At the genuine first-prime scale
[
p=n^{2+o(1)},
]
this is
[
oxed{
mathbb E_chi|mathcal S_chi|^2
gtrsim
D_t^2n^{-2-o(1)}.
}
	ag{5}
]

Equivalently, if one first groups positive atom mass by the physical
one-character phase (
u), Cauchy across the (p-1) possible phase cells
gives exactly the same scale.  There is no second independent character.

## 3. The principal/Parseval lower cannot beat the same-code subtraction

To make (5) exceed the threshold (2) by a fixed power, one would need
[
D_t^2n^{-2}
gg
n^2D_t,
]
hence
[
oxed{
D_tgg n^4.
}
	ag{6}
]

But the fixed-level positive quantities satisfy
[
D_tle A_t^2.
	ag{7}
]

Also
[
sum_tA_tle n^2,
]
so in particular
[
A_tle n^2
]
for every (t).  Therefore
[
oxed{
D_tle n^4.
}
	ag{8}
]

Consequently the principal-character / uniform-phase Cauchy lower can at
best touch the formal boundary of the CP35 threshold.  It can never give
the fixed-power margin needed on a scalar-failure branch:
[
oxed{
rac{D_t^2/p}{n^2D_t}
le
n^{o(1)}rac{D_t}{n^4}
le n^{o(1)}.
}
	ag{9}
]

On the actual jointly selected hard level, where only the lower estimate
[
D_tge n^{2+2delta-o(1)}
]
is known, (5) can be much smaller than (2).

## 4. Broad centered-residue support does not repair this lower bound

A03 proves that the surviving assigned-prime centered label is broad in
exact (W_square) / defect coordinates, and formulates the remaining
analytic target as **cancellation** of the nonprincipal Mellin forms.

Those theorems do not imply a lower bound of the form (2).

Indeed, broad distribution of positive mass over many multiplicative phase
cells tends to make
[
sum_
u M_
u^2
]
smaller, not larger.  Character Plancherel converts that cell energy
exactly into
[
mathbb E_chi|mathcal S_chi|^2.
]

Thus no support-dispersion theorem may be reversed into the missing
nonprincipal-energy lower without an additional inverse statement.

## 5. Exact missing lemma for the CP35 route

To use the new C02 upper
[
B_tJ_t^3
]
as a direct contradiction to scalar failure through checkpoint 35, one
needs an independent theorem forcing
[
oxed{
mathbb E_{chi}
|mathcal S_chi|^2
ge
n^{2+eta-o(1)}D_t
}
	ag{10}
]
for some fixed (eta>0), or an equivalent lower bound after subtracting
the same-code diagonal.

In particular it is not enough to know only
- the positive endpoint-disjoint mass (D_t);
- the principal character;
- broad support of (W_square);
- the number of active rows.

A03 currently treats the nonprincipal forms as an **upper/cancellation**
problem, not as a forced lower-energy consequence of (D_t).

## 6. Why the C08 joint ((H,
u)) route avoids this no-go

C08 checkpoint 18 does not try to infer nonprincipal character energy from
one positive covariance sum.

It first constructs actual positive common-boundary word mass
[
Theta=sum_Cw(C),
]
then partitions those **physical words themselves** by their two genuine
invariants
[
(H(C),
u(C)).
]

Therefore
[
mathcal E_{H,
u}
=
sum_{H,
u}M_{H,
u}^2
ge
rac{Theta^2}{p(p-1)}
	ag{11}
]
is a legitimate positive Cauchy lower on a real partition, and the hard
level gives
[
mathcal E_{H,
u}ge n^{16delta-o(1)}.
	ag{12}
]

This lower bound does **not** require (Gamma>0) in (1).

Hence the current globally sound successor after the C02
(B_tJ_t^3) theorem is the C08 joint-collision/same-frequency operator
route, not an attempt to derive CP35's signed lower from (D_t) alone.

## 7. Verdict

**PROVED:** positive scalar endpoint-disjoint mass by itself cannot supply
the character-energy threshold required by C04 checkpoint 35 with any fixed
power margin.

**RETAINED:** the C02 fixed-center codegree upper
[
B_tJ_t^3
]
is valid and useful whenever a signed lower is independently available.

**PIVOT:** use the genuine C08 joint ((H,
u)) collision lower, whose
positive word-level construction legally retains both spectral coordinates
before any cancellation is invoked.

The next C02 successor is therefore to feed the fixed-center
two-coordinate codegree into the C08 same-frequency two-port product, or
prove a separate joint-collision upper with the true (B_t,J_t) weights.
