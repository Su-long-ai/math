# C02 checkpoint — fixed-center opposite-pair codegree upgrades the two-port trace to (B_tJ_t^3)

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED weighted two-coordinate/codegree upgrade. Scalar eighth remains OPEN.

This checkpoint attacks the exact successor left by C04 checkpoint 37.

C04 has already proved that for a genuine fixed-(t) two-port
common-boundary four-word, after fixing the two center records, any three of
the four outer records determine the fourth up to (M^{o(1)}).  The weighted
Loomis--Whitney consequence was
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}A_t^2J_t^3.
]

The remaining requested input was a genuine **two-coordinate codegree**
statement.

There is one, and the correct quantity on the free side is not (A_t^2) but
the already-defined rooted/shared-boundary load
[
B_t=sum_x A_x(t)^2.
]

The resulting bound is
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}B_tJ_t^3.
}
	ag{1}
]

On the jointly selected C08 hard level,
[
B_tle n^{-delta+o(1)}D_tle n^{-delta+o(1)}A_t^2,
]
so (1) improves checkpoint 37 by at least a fixed factor
[
n^{-delta+o(1)}.
]

No additive voltage, second character, ordinary-chord realignment, or
row-pair direct sum is used.

---

## 1. Fixed-level weights

Fix the same good first prime and exact nonzero original scalar level (t).

For every original four-root record (q), put
[
m_q=rac1{N_{g(q)}}.
]

Use
[
A_t=sum_qm_q,
qquad
J_t=sum_qm_q^2.
]

For a physical root (x), let
[
A_x(t)=sum_{q:xin V(q)}m_q,
]
and
[
B_t=sum_xA_x(t)^2.
]

Every endpoint-disjoint / code / orientation restriction below only thins
these positive sums.

---

## 2. Four outer records around two fixed centers

Fix two full center records
[
r,ar r
]
in the genuine two-port construction.

Use the C04 checkpoint-33 ordering
[
e_1=(c_1,d_1),quad
e_2=(c_2,d_2),quad
e_3=(ar c_2,ar d_2),quad
e_4=(ar c_1,ar d_1).
]

The first and fourth transitions share one physical graph boundary (a);
the second and third share the other boundary (b).

Let their original outer records be
[
s_1,s_2,s_3,s_4
]
respectively.

Thus
[
(s_1,s_4)
]
is the left/common-(a) outer pair, while
[
(s_2,s_3)
]
is the right/common-(b) outer pair.

The exact four-word weight, with the two centers fixed, is
[
m_{s_1}m_{s_2}m_{s_3}m_{s_4}.
]

Multiplying later by the center factor
[
m_r^2m_{ar r}^2
]
recovers the true repeated-center two-port weight.

---

## 3. Fixing one boundary pair makes the opposite-pair graph subpower-degree

Fix the centers (r,ar r), and fix one admissible left pair
[
(s_1,s_4).
]

The transitions (e_1,e_4), their common boundary (a), and their physical
one-character quotient phases are now fixed.

The one-character holonomy condition
[
prod_{i=1}^4
u(e_i)^{epsilon_i}=1
]
therefore prescribes, for the right pair,
[

u(e_2)^{epsilon_2}
u(e_3)^{epsilon_3}=C
	ag{2}
]
for one fixed nonzero (C).

Let (mathcal G_{s_1,s_4}) be the bipartite compatibility graph whose left
vertices are possible (s_2), whose right vertices are possible (s_3),
and whose edges are the physical common-(b) completions satisfying (2).

### Fix (s_2)

Once (s_2) is fixed:

1. its deterministic crossed transition (e_2) is fixed;
2. in particular the common graph boundary root (b) and (
u(e_2)) are
   fixed;
3. equation (2) fixes the required value (
u(e_3));
4. the source port (ar c_2) of (e_3) is fixed by the center (ar r);
5. main's fixed-source + fixed-boundary quotient-phase theorem gives at most
   (2) physical target companions for (e_3);
6. the fixed original exact level (t) gives only (M^{o(1)}) full
   neighbor-record provenances above one selected crossed target chord.

Hence
[
oxed{
deg_{mathcal G}(s_2)le M^{o(1)}.
}
	ag{3}
]

The same argument with the roles reversed fixes (s_3), reads the same
boundary (b) from it, uses (2) to prescribe (
u(e_2)), and gives
[
oxed{
deg_{mathcal G}(s_3)le M^{o(1)}.
}
	ag{4}
]

Thus the opposite-pair relation is a genuinely bounded-degree graph in
**both** directions.  This is stronger than a one-sided fourth-edge
completion statement.

---

## 4. Reciprocal-row weighted mass of the opposite pair is (J_t)-scale

Let
[
K=M^{o(1)}
]
bound both degrees in (3)--(4).

Then
[
egin{aligned}
sum_{(s_2,s_3)in E(mathcal G)}
m_{s_2}m_{s_3}
&le
rac12
sum_{(s_2,s_3)in E(mathcal G)}
igl(m_{s_2}^2+m_{s_3}^2igr)\
&le
rac K2
left(
sum_{s_2}m_{s_2}^2+
sum_{s_3}m_{s_3}^2
ight)\
&le
oxed{M^{o(1)}J_t.}
end{aligned}
	ag{5}
]

This is the requested fixed-center two-outer-pair codegree bound.

It uses the actual reciprocal row weights.  Replacing (m_q) by a uniform
cap would lose exactly the gain in (5).

---

## 5. The free common-boundary pair costs (B_t), not (A_t^2)

Now sum the fixed left pair ((s_1,s_4)).

For the fixed center (r), define the positive port-1 boundary load
[
L_r(a)
=
sum_{substack{s_1:\
	ext{port-1 crossed edge from }r	ext{ has boundary }a}}
m_{s_1}.
]

Define (L_{ar r}(a)) analogously for the fourth transition.

The rooted two-port load theorem already used by C03/C08 gives
[
L_r(a)ll A_a(t),
qquad
L_{ar r}(a)ll A_a(t),
	ag{6}
]
up to the fixed finite role/orientation multiplicity.

Therefore the total reciprocal-row mass of admissible left pairs sharing a
physical boundary is
[
egin{aligned}
sum_{substack{s_1,s_4\
partial(e_1)=partial(e_4)}}
m_{s_1}m_{s_4}
&=
sum_a L_r(a)L_{ar r}(a)\
&ll
sum_aA_a(t)^2\
&=
oxed{B_t.}
end{aligned}
	ag{7}
]

This is exactly where common physical boundary information improves the
(A_t^2) free-pair cost.

---

## 6. Fixed-center four-outer mass

For every fixed admissible left pair, (5) bounds the full compatible right
pair mass by (M^{o(1)}J_t).

Summing the left pair with (7),
[
oxed{
sum_{substack{
(s_1,s_2,s_3,s_4)\
	ext{common boundaries}\
H_
u=1}}
m_{s_1}m_{s_2}m_{s_3}m_{s_4}
ll
M^{o(1)}B_tJ_t
}
	ag{8}
]
for every fixed center pair (r,ar r).

All cross-code signs and unit physical phases may be discarded in this
upper bound after the genuine character orthogonality has imposed
(H_
u=1).

---

## 7. Sum the two center records

The exact repeated-center factor is
[
m_r^2m_{ar r}^2.
]

Hence
[
sum_{r,ar r}m_r^2m_{ar r}^2
=
J_t^2.
	ag{9}
]

Combining (8)--(9) yields the global character-averaged two-port trace
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}B_tJ_t^3.
}
	ag{10}
]

Restoring C05 scalar masses (b_q=n^{-2}m_q) gives the homogeneous form
[
oxed{
mathbb E_chi|M_{chi,mathrm{sc}}|_{HS}^2
ll
M^{o(1)}n^{-16}B_tJ_t^3,
}
	ag{11}
]
where (B_t,J_t) in (11) are the unnormalized reciprocal-row quantities
defined above.

---

## 8. Comparison with C04 checkpoint 37

Checkpoint 37 gives
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}A_t^2J_t^3.
	ag{12}
]

Since every record contributes to only four endpoint buckets,
[
sum_xA_x(t)=4A_t,
]
and therefore
[
B_t
=
sum_xA_x(t)^2
le
16A_t^2.
	ag{13}
]

So (10) is never worse than (12), up to an absolute factor.

More importantly, on the jointly selected C08 hard level,
[
B_tle n^{-delta+o(1)}D_t
le n^{-delta+o(1)}A_t^2.
	ag{14}
]

Thus
[
oxed{
B_tJ_t^3
le
n^{-delta+o(1)}A_t^2J_t^3.
}
	ag{15}
]

The two-coordinate/common-boundary codegree therefore saves a genuine fixed
power beyond all information in symmetric three-edge completion alone.

---

## 9. Signed lower-amplification consequence

C04 checkpoint 35 gives
[
mathbb E_chi|M_chi|_{HS}^2
gg
Gamma^2/n^2,
]
where, up to subpowers,
[
Gamma
=
rac{mathbb E_chi|mathcal S_chi|^2}{n^2}
-
D_t.
]

Combining with (10),
[
oxed{
Gamma_+^2
ll
M^{o(1)}n^2B_tJ_t^3.
}
	ag{16}
]

Equivalently,
[
oxed{
mathbb E_chi|mathcal S_chi|^2
ll
M^{o(1)}n^2
left(
D_t+nB_t^{1/2}J_t^{3/2}
ight).
}
	ag{17}
]

Using the hard-level bounds
[
B_tle n^{-delta+o(1)}D_t,
qquad
J_tle D_t,n^{-1-delta+o(1)},
]
the second term inside the parentheses satisfies
[
nB_t^{1/2}J_t^{3/2}
le
D_t^2,n^{-1/2-2delta+o(1)}.
	ag{18}
]

Thus the only remaining quantitative question on this signed branch is
whether the scalar lower bound for
(mathbb E_chi|mathcal S_chi|^2) beats the explicit right side of
(17)--(18).  No fixed-center pair-codegree, common-boundary load, or
fourth-edge multiplicity remains hidden.

---

## 10. Scope and successor

This checkpoint does **not** claim scalar closure.

It proves the exact two-coordinate successor requested by C04 checkpoint 37:

- fixed one boundary pair;
- opposite-pair compatibility graph has (M^{o(1)}) degree on both sides;
- its reciprocal-row weighted mass is (J_t)-scale;
- the free common-boundary pair is charged to the already-paid
  shared-root load (B_t);
- the full two-port trace is (B_tJ_t^3).

The highest-value successor is now to compare (17) with the precise
hard-level scalar/Mellin lower bound.  If the exponents still do not close,
the remaining gap is global scalar-to-Mellin mass, not two-port incidence.
