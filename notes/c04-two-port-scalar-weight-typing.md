# C04 checkpoint 36 — exact scalar weight typing for the two-port one-character trace

**Issue:** #25  
**Branch:** `research/c04-codegree-transfer`  
**Status:** PROVED normalization correction and structured weighted upper bound. Scalar eighth remains OPEN.

Checkpoints 34--35 proved that the physical B09 character can be retained through
the Cartesian/two-port/common-boundary construction.  Before inserting scalar
exponents, one more typing distinction is essential.

C05 checkpoint 12 assigns a **record-vertex mass**
[
b_q=rac1{n^2N_{g(q)}}.
	ag{1}
]
For one endpoint-disjoint covariance atom ((q,s)), the normalized scalar
atom mass is the **product**
[
a(q,s)=b_qb_s
=rac{n^{-4}}{N_{g(q)}N_{g(s)}}.
	ag{2}
]

The weight (w(e)) in C04 checkpoint 34 is attached to one two-port
transition, i.e. to one original covariance atom after the deterministic role
map.  Therefore (w(e)) is of type (2), not of type (1).

Consequently it is invalid to substitute
[
eta=n^{-2},qquad mu=A_t/n^2
]
directly into checkpoint 34's edge-weight inequality
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}etamu^3.
]
Those are vertex-mass parameters.

This checkpoint gives the correct scalar ledger and then uses the repeated
center-record structure of a two-port word to recover a stronger bound than
the naive edge-mass substitution.

## 1. Unnormalized record masses

It is cleaner to remove the common outer (n^{-2}) from every vertex and
work first with
[
m_q:=rac1{N_{g(q)}}.
	ag{3}
]

On one fixed exact nonzero level (t), put
[
A_t:=sum_q m_q
=sum_grac{C_g(t)}{N_g},
	ag{4}
]
and
[
J_t:=sum_q m_q^2
=sum_grac{C_g(t)}{N_g^2}.
	ag{5}
]

C01 has already proved the exact global budget for (J_t), and the jointly
selected hard level satisfies
[
J_tle D_t,n^{-1-delta+o(1)}.
	ag{6}
]

The normalized C05 vertex mass is simply
[
b_q=n^{-2}m_q.
	ag{7}
]

## 2. One atom edge versus one record vertex

An original endpoint-disjoint atom ((q,s)) has unnormalized reciprocal-row
weight
[
oxed{
w(q,s)=m_qm_s=rac1{N_{g(q)}N_{g(s)}}.
}
	ag{8}
]

After the C05 scalar normalization,
[
oxed{
w_{m sc}(q,s)=n^{-4}w(q,s)=b_qb_s.
}
	ag{9}
]

Thus the naive checkpoint-34 edge parameters are
[
eta_{m edge}le1,qquad
mu_{m edge}
=
sum_{(q,s)in E}m_qm_s
=
D_t
	ag{10}
]
on the full endpoint-disjoint hard cell, up to the already-fixed finite
orientation/support refinements.

Equivalently, in normalized scalar units,
[
eta_{m edge,sc}le n^{-4},
qquad
mu_{m edge,sc}=n^{-4}D_t.
	ag{11}
]

Using only checkpoint 34 would therefore give
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}D_t^3
	ag{12}
]
in unnormalized units, or (n^{-16}) times (12) in scalar units.

This is homogeneous and does not create a new (n^{-2}) saving.

## 3. Exact repeated-center weight of a two-port four-word

The true two-port structure is stronger than treating the four atom edges as
four unrelated transition weights.

A two-port walk has a center record (r) and two outer records (s,u).
Its exact unnormalized weight is
[
w(r,s)w(r,u)
=
m_r^2m_sm_u.
	ag{13}
]

A common-boundary pair of two-port walks, centered at (r) and (ar r),
has four atom transitions and exact weight
[
oxed{
m_r^2m_{ar r}^2
m_sm_um_{ar s}m_{ar u}.
}
	ag{14}
]

This repeated-center factor must be retained in the one-character trace.

## 4. Checkpoint 33 plus the repeated-center factor

Use the genuine common-boundary word ordering
[
(e_1,e_2,e_3,e_4)
]
so that the first two edges have center (r), and the last two have center
(ar r).

Checkpoint 33 says that, after fixing (e_1,e_2,e_3) and the physical
one-character holonomy, there are only (M^{o(1)}) possibilities for the
fourth decorated edge.

Because the first three decorated edges already fix
[
r, s, u, ar r, ar s
]
up to the same subpower provenance multiplicity, the total missing outer
record mass is bounded by
[
M^{o(1)}max_q m_q
le M^{o(1)}.
	ag{15}
]

Therefore the full character-averaged two-port trace is bounded by
[
egin{aligned}
mathbb E_chi|M_chi|_{HS}^2
&ll
M^{o(1)}
sum_{r,ar r,s,u,ar s}
m_r^2m_{ar r}^2m_sm_um_{ar s}\
&=
M^{o(1)}
left(sum_rm_r^2ight)^2
left(sum_sm_sight)^3.
end{aligned}
]

Hence
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}J_t^2A_t^3.
}
	ag{16}
]

This is strictly sharper than the naive (D_t^3) bound whenever the exact
two-port row load is small.

Restoring scalar normalization multiplies every four-edge word by (n^{-16}):
[
oxed{
mathbb E_chi|M_{chi,m sc}|_{HS}^2
ll
M^{o(1)}n^{-16}J_t^2A_t^3.
}
	ag{17}
]

## 5. Corrected combination with the signed lower amplification

Checkpoint 35 was written in unnormalized reciprocal-row units.  Its
cross-code/common-boundary lower bound is
[
mathbb E_chi|M_chi|_{HS}^2
gg
rac{Gamma^2}{n^2},
	ag{18}
]
where
[
Gamma
=
rac{mathbb E_chi|mathcal S_chi|^2}{D_0n^2}
-
K D_t.
	ag{19}
]
Here (D_0,K=M^{o(1)}) are the fixed-level and fixed-code fibre constants,
and the positive mass (S_+) of checkpoint 35 is exactly (D_t), up to the
fixed finite role convention.

Combining (16) and (18) gives the correctly typed inequality
[
oxed{
Gamma_+^2
ll
M^{o(1)},n^2J_t^2A_t^3.
}
	ag{20}
]

Equivalently,
[
oxed{
mathbb E_chi|mathcal S_chi|^2
le
M^{o(1)}n^2
left(
D_t+nJ_tA_t^{3/2}
ight).
}
	ag{21}
]

The same identity in normalized scalar units is obtained by multiplying both
sides at the appropriate homogeneous degree; no extra power appears.

## 6. Insert the jointly selected hard-level ledger

On the C01/C08 hard level,
[
J_tle D_tn^{-1-delta+o(1)}.
	ag{22}
]

Thus (21) becomes
[
oxed{
mathbb E_chi|mathcal S_chi|^2
le
M^{o(1)}
left(
n^2D_t
+
n^{2-delta}D_tA_t^{3/2}
ight).
}
	ag{23}
]

This is a genuine improvement over an unstructured four-edge estimate, but
it does **not** by itself contradict the known positive hard-level bounds.
In particular the second term can dominate on the surviving large-(A_t)
branch.

So checkpoint 33 removes the local fourth-edge multiplicity, but the final
global obstruction is now explicitly the factor
[
oxed{
J_tA_t^{3/2}.
}
	ag{24}
]

## 7. Why the tempting (n^{-2}mu^3) substitution was false

C01's five-thirds dichotomy uses an ordinary weighted chord-matrix fourth
trace with vertex masses
[
b_qle n^{-2},
qquad
sum_qb_q=A_t/n^2.
]

There each (S_4) rectangle has the usual repeated matrix vertices, so its
weight is naturally a product of four vertex masses.

The two-port common-boundary amplification is a different tensor:
its basic input is an **atom edge** ((q,s)), and a two-port walk already
contains two such atoms.

Therefore one cannot identify
[
	ext{ordinary chord-matrix }S_4
quad	ext{with}quad
	ext{two-port common-boundary }HS^2
]
at the level of the weight parameters.  This is the normalization version of
C03's earlier tensor-realignment warning.

Checkpoint 34 remains correct as an abstract edge-weight theorem.  The
incorrect step would have been substituting the C05 **vertex** parameters
into its **edge** parameters.

## 8. Highest-value successor

The next gain must use more than one-edge closing multiplicity.

There are two concrete possibilities.

1. **Use the full repeated-center weighted hypergraph.**  Checkpoint 33 is
   cyclic/reversal symmetric.  Prove a weighted four-word inequality that
   uses bounded three-edge completion in all four positions and replaces the
   crude final-record cap in (15) by an (ell^2) record mass.  Any such
   upgrade should replace at least part of (A_t^3) by (J_t)-type mass.

2. **Return to the ordinary C05 vertex-mass trace before two-port
   amplification.**  Construct a direct signed intertwiner from the scalar
   Mellin covariance to the CP33 one-character closing relation without
   squaring atom edges first.  This would allow the true
   (eta=n^{-2},mu=A_t/n^2) atom cap to act at the correct degree.

The first route is now the cleaner C04 successor because all local
three-edge completion theorems are already available.

## 9. Verdict

**CORRECTED:** C05 record-vertex masses cannot be inserted as checkpoint-34
transition weights.

**PROVED:** with exact scalar typing, the one-character two-port upper bound
is
[
M^{o(1)}J_t^2A_t^3
]
before the common (n^{-16}) scalar factor.

**LIVE OBSTRUCTION:** improve the weighted four-word summation beyond the
one-coordinate cap, using the symmetric CP33 completion theorem and the
repeated-center (J_t) structure.
