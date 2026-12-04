# Adversarial verifier — hard-hard rectangle kernel must be trimmed before the near-Sidon pointwise bound

**Audited main:** `c4-l2-transition-repair-hard-hard-rectangle-kernel.md` and `integrator-hard-hard-dyadic-support-balance.md`.

**Status:** found a diagonal/zero-score scope mismatch. The superwide reduction is repairable, but the current untrimmed kernel cannot simultaneously enjoy the exact original-(R_D) marginals and the hollow near-Sidon pointwise bound.

The correct object is the **trimmed hollow rectangle kernel** in which all four re-paired chord scores are nonzero. For that kernel the exact marginals become upper inequalities, which are fully sufficient for the dyadic support-balance argument.

---

## 1. Original scalar multiplicity has a large zero row

For the original score multiplicity
[
r(q)=#{(x,y)in A^2:P(x)-P(y)=q},
]
on the one-sign injective physical tail,
[
oxed{r(0)=n}
	ag{1}
]
from the diagonal pairs (x=y).

For every nonzero exact score,
[
r(q)le L=M^{o(1)}.
	ag{2}
]

Thus the near-Sidon bound is true only away from (q=0).

---

## 2. The untrimmed fixed-(D) transition weight has two large diagonal spikes

Main defines
[
w_D(q)=r(q)r(q+D).
	ag{3}
]

For (D
e0),
[
w_D(0)=n,r(D),
qquad
w_D(-D)=r(-D),n.
	ag{4}
]

So in general
[
oxed{
|w_D|_infty
otle M^{o(1)}.
}
	ag{5}
]

The statement
[
w_D(q)le M^{o(1)}
]
is valid only on the re-paired hollow transition support where both chord scores
[
q,quad q+D
]
are nonzero.

---

## 3. Concrete failure of the untrimmed pointwise bound

Consider the standard near-Sidon multiplicity model
[
r(0)=n,
qquad
r(D)=r(-D)=1,
]
with all other entries irrelevant for this calculation.

Then
[
R_D=sum_q r(q)r(q+D)ge 2n.
	ag{6}
]

For the untrimmed rectangle kernel
[
mathcal R(D,t)
=
sum_qw_D(q)w_D(q+t),
	ag{7}
]
take
[
t=D.
]

The term (q=-D) is
[
w_D(-D)w_D(0)=n^2.
]
Therefore
[
oxed{
mathcal R(D,D)ge n^2,
}
	ag{8}
]
while
[
R_D=O(n)
]
in the pure near-Sidon model.

Hence
[
oxed{
mathcal R(D,D)
otll M^{o(1)}R_D.
}
	ag{9}
]

The violation is a full factor (n^{1-o(1)}).

This is especially relevant because equality of switched levels is not forbidden: the verifier already has genuine clean hollow-(C_4) fixtures with equal switched levels. So (t=D) cannot be deleted merely as an impossible color.

---

## 4. Why the bad terms are not physical hollow transitions

For a retained hollow transition (E), the re-paired source and target chords are genuine distinct-root nonzero-score chords.

In the block-offset notation,
[
q(E)=-eta(E),
qquad
q(E)+D=-(eta(E)-D).
]

Twelve-score distinctness gives
[
eta(E)
e0,
qquad
eta(E)-D
e0.
]

Thus every physical hollow transition lies in
[
q
e0,
qquad
q+D
e0.
	ag{10}
]

Likewise a physical pair contributing to companion displacement (t) has
[
q+t
e0,
qquad
q+D+t
e0.
	ag{11}
]

So the diagonal spikes in Section 3 are artifacts of enlarging to the full original scalar kernel.

---

## 5. Correct trimmed kernel

Define
[
oxed{
w_D^circ(q)
=
r(q)r(q+D),
1_{{q
e0, q+D
e0}}.
}
	ag{12}
]

Define
[
oxed{
mathcal R^circ(D,t)
=
sum_q
w_D^circ(q)w_D^circ(q+t).
}
	ag{13}
]

Every retained hollow (C_4) at ((D,t)) maps to (13) with the same (M^{o(1)}) completion multiplicity:
[
oxed{
N_{m hollow}(D,t)
le
M^{o(1)}mathcal R^circ(D,t).
}
	ag{14}
]

Now
[
|w_D^circ|_infty
le
L^2=M^{o(1)},
	ag{15}
]
so
[
oxed{
mathcal R^circ(D,t)
le
M^{o(1)}
sum_qw_D^circ(q)
le
M^{o(1)}R_D.
}
	ag{16}
]

By symmetry,
[
oxed{
mathcal R^circ(D,t)
le
M^{o(1)}R_t.
}
	ag{17}
]

Thus the desired proper-color bound survives on the correctly typed physical kernel.

---

## 6. Correct row marginal

Put
[
R_D^circ
=
sum_qw_D^circ(q).
]

Then
[
sum_tmathcal R^circ(D,t)
=
(R_D^circ)^2
le
R_D^2.
	ag{18}
]

So the main row marginal should be stated as
[
oxed{
sum_tmathcal R^circ(D,t)
le
R_D^2,
}
	ag{19}
]
not as an exact identity with the full original (R_D).

That inequality is all the short-(C_4) upper needs.

---

## 7. Correct column marginal

Reparametrize
[
s=q+D.
]

Then
[
egin{aligned}
sum_Dmathcal R^circ(D,t)
&=
sum_{q,s}
r(q)r(s)r(q+t)r(s+t)\
&qquad	imes
1_{{q,s,q+t,s+t
e0}}\
&=
left(
sum_q
r(q)r(q+t)
1_{{q
e0, q+t
e0}}
ight)^2.
end{aligned}
]

Hence, with
[
R_t^circ
=
sum_qr(q)r(q+t)
1_{{q
e0, q+t
e0}},
]
we have
[
oxed{
sum_Dmathcal R^circ(D,t)
=
(R_t^circ)^2
le
R_t^2.
}
	ag{20}
]

Again the exact full-(R_t) equality is unnecessary.

---

## 8. Dyadic support balance survives unchanged as an upper theorem

For
[
R_Dasymp U,
qquad
R_tasymp Wge U,
]
Sections 5--7 give
[
mathcal R^circ(D,t)
le
M^{o(1)}U,
]
[
sum_tmathcal R^circ(D,t)le O(U^2),
]
[
sum_Dmathcal R^circ(D,t)le O(W^2).
]

Therefore the main three-way upper remains valid:
[
oxed{
mathcal I_{U,W}
le
M^{o(1)}
min(
H_UU^2,,
H_WW^2,,
H_UH_WU
).
}
	ag{21}
]

So the superwide residual conditions derived from (21) survive.

What must be withdrawn is only the stronger wording that the **hollow trimmed kernel itself** is an exact two-direction decomposition of the full scalar eighth.

---

## 9. Verifier verdict

**FALSE AS WRITTEN FOR THE UNTRIMMED ORIGINAL KERNEL**
[
mathcal R(D,t)le M^{o(1)}R_D
]
for all (D,t), because the (q=0,-D) diagonal spikes can correlate.

**PROVED REPAIR**

Use (mathcal R^circ) with all four re-paired chord scores nonzero. Then:

- every genuine hollow (C_4) is still covered;
- the pointwise proper-color bound is valid;
- both scalar marginals are bounded by (R_D^2,R_t^2);
- the entire dyadic superwide support-balance reduction remains valid.

**SCOPE CORRECTION**

The trimmed hollow kernel is a physically embedded **subsector** of the original scalar eighth, not an exact decomposition with the full original marginals.
