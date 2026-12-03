# B09/A02 — weighted pair-state companion-root refinement

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED weighted refinement of the fixed-center pair-state bound; exact role no-go for the tempting fixed-outer Jacobian shortcut. Scalar eighth remains OPEN.

This note starts from C04 checkpoint 38 / C08 checkpoint 22.  There the two
full center records (r,ar r) are fixed, a first two-port outer pair
(x=(s,u)) is fixed, and the second walk has one apparently free physical
companion root.  The resulting unweighted pair-state degree is
[
nM^{o(1)},
]
which gives
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)},nJ_t^4.
]

The factor (n) is obtained only after forgetting the original reciprocal
row weights on the free outer record.  If those weights are retained, the
same argument gives a sharper rooted-load bound.

No denominator is frozen, no variable is replaced, and every record keeps
its original weight (1/N_g).

---

## 1. Exact fixed-level weights and rooted loads

At one fixed exact nonzero level (t), put
[
m_R:=rac1{N_{g(R)}},
qquad
A_t:=sum_R m_R,
qquad
J_t:=sum_R m_R^2.
	ag{1}
]

For a physical root (ain A), use the already-integrated rooted
reciprocal-row load
[
oxed{
L_a(t):=
sum_{substack{R\ ain V(R)}}m_R .
}
	ag{2}
]
C03 denotes the same quantity by (A_a(t)).  Put
[
B_t:=sum_a L_a(t)^2
	ag{3}
]
and introduce the intermediate rooted moment
[
oxed{
R_{3/2}(t):=sum_a L_a(t)^{3/2}.
}
	ag{4}
]

Since every retained four-root record contains only (O(1)) physical roots,
[
sum_a L_a(t)ll A_t.
	ag{5}
]
Hence Cauchy gives
[
oxed{
R_{3/2}(t)^2
ll A_tB_t.
}
	ag{6}
]

---

## 2. The true pair-state graph

Fix the two center records
[
r,ar r.
]
As in checkpoint 38, write
[
x=(s,u),qquad y=(ar s,ar u)
]
for the two ordered outer-pair states.

The relation (xsim y) retains exactly the physical conditions of
checkpoint 38:

1. the same ordered graph boundary
   [
   (a_x,b_x)=(a_y,b_y);
   ]
2. the genuine one-character four-word B09 holonomy;
3. the original exact level (t);
4. all endpoint-disjoint, cross-code, A02/B03, exact-lift and role
   restrictions.

Give the two pair states the exact weights
[
F(x)=m_sm_u,
qquad
G(y)=m_{ar s}m_{ar u}.
	ag{7}
]

For fixed centers, the outer-record part of the character-averaged
four-word trace is
[
mathcal T_{r,ar r}
=
sum_{xsim y}F(x)G(y).
	ag{8}
]

---

## 3. Weighted forward degree: the free root costs a rooted load, not (n)

Fix
[
x=(s,u).
]
Then (x) fixes the common ordered boundary
[
(a,b):=(a_x,b_x)
]
and fixes the required product of the two second-walk B09 quotient phases.

Checkpoint 38 chooses (ar s) first.  Its crossed target chord has the
form
[
(a,v),qquad vin A.
]
The unweighted argument counts at most (n) possibilities for (v).

For the weighted argument, do not count (v).  Sum the actual record
weights.

Every admissible (ar s) contains the physical boundary root (a).
Therefore, after the fixed finite role/orientation refinement,
[
sum_{ar s:,a(ar r,ar s)=a}m_{ar s}
le
O(1)L_a(t).
	ag{9}
]

Once (ar s) is fixed, the four-word holonomy prescribes the quotient
phase of the fourth transition.  The right boundary root is already (b).
Checkpoint 33's fixed-source/fixed-boundary/fixed-quotient theorem, together
with fixed-(t) provenance, leaves only
[
M^{o(1)}
]
possible (ar u)'s.  Since (m_{ar u}le1),
[
sum_{substack{ar u:\(x,(ar s,ar u))	ext{ survives}}}
m_{ar u}
le M^{o(1)}.
	ag{10}
]

Combining (9)--(10),
[
oxed{
sum_{y:,xsim y}G(y)
le
M^{o(1)}L_a(t).
}
	ag{11}
]

By the cyclic/reversed checkpoint-33 theorem, one may instead choose
(ar u) first from the right boundary and then close (ar s).
Therefore the same neighbor set also satisfies
[
oxed{
sum_{y:,xsim y}G(y)
le
M^{o(1)}L_b(t).
}
	ag{12}
]

Thus
[
oxed{
sum_{y:,xsim y}G(y)
le
M^{o(1)}
min(L_a,L_b)
le
M^{o(1)}sqrt{L_aL_b}.
}
	ag{13}
]

This is the weighted replacement for the unweighted degree
(nM^{o(1)}).

---

## 4. Sum the first walk without losing its two physical boundaries

Insert (13) into (8):
[
mathcal T_{r,ar r}
le
M^{o(1)}
sum_{(s,u)}
m_sm_u
sqrt{L_{a(r,s)}L_{b(r,u)}}.
	ag{14}
]

The role map is deterministic after the fixed finite refinement:
(a(r,s)) is one actual root of (s), and (b(r,u)) is one actual root
of (u).  Enlarging the admissible outer-pair set to the full Cartesian
product only increases the right side, so
[
mathcal T_{r,ar r}
le
M^{o(1)}
left(
sum_s m_ssqrt{L_{a(r,s)}}
ight)
left(
sum_u m_usqrt{L_{b(r,u)}}
ight).
	ag{15}
]

Group the first factor by its selected boundary root.  For every root (a),
[
sum_{s:,a(r,s)=a}m_s
le O(1)L_a(t).
]
Hence
[
sum_s m_ssqrt{L_{a(r,s)}}
ll
sum_a L_a(t)^{3/2}
=
R_{3/2}(t).
	ag{16}
]
The same argument applies to the second port.  Consequently
[
oxed{
mathcal T_{r,ar r}
ll
M^{o(1)}R_{3/2}(t)^2.
}
	ag{17}
]

This uses both actual boundary roots.  No ambient root count remains.

---

## 5. Sum the two centers

The exact four-word weight contains the repeated-center factor
[
m_r^2m_{ar r}^2.
]
Therefore
[
sum_{r,ar r}m_r^2m_{ar r}^2
=
J_t^2.
	ag{18}
]

Multiplying (17) by (18) gives the new character-retained upper
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_t^2R_{3/2}(t)^2.
}
	ag{19}
]

Using (6),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
A_tB_tJ_t^2.
}
	ag{20}
]

With the exact C05 scalar record masses
[
b_R=n^{-2}m_R,
]
the degree-eight word again contributes the common factor (n^{-16}):
[
oxed{
mathbb E_chi|M_{chi,mathrm{sc}}|_{HS}^2
ll
M^{o(1)}
n^{-16}J_t^2R_{3/2}(t)^2.
}
	ag{21}
]

---

## 6. Combined current four-word upper

The new bound is simultaneous with checkpoints 37 and 38:
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}J_t^2
min!left{
R_{3/2}(t)^2,,
A_t^2J_t,,
nJ_t^2
ight}.
}
	ag{22}
]

One may also retain C03's positive two-port estimate
[
Theta_{m all}ll B_t^2J_t^2
]
as an independent upper on the unsigned carrier when its hypotheses match.
The point of (22) is different: it is inside the genuine one-character
four-word relation and preserves the physical holonomy.

The new branch wins over checkpoint 38 whenever
[
R_{3/2}(t)^2
<
nJ_t^2,
	ag{23}
]
and wins over checkpoint 37 whenever
[
R_{3/2}(t)^2
<
A_t^2J_t.
	ag{24}
]

Thus a branch on which the new estimate gives no power improvement over the
(nJ_t^4) pair-state bound must satisfy the concrete rooted-load inverse
condition
[
oxed{
R_{3/2}(t)
ge
n^{1/2-o(1)}J_t.
}
	ag{25}
]
By (6), this further forces
[
oxed{
A_tB_t
ge
n^{1-o(1)}J_t^2.
}
	ag{26}
]

So the old abstract phrase "one free companion root" can be replaced by a
specific weighted obstruction: unusually large rooted reciprocal
(ell^{3/2}) mass on the same hard level.

---

## 7. Insert the signed lower amplification

Checkpoint 35 gives
[
mathbb E_chi|M_chi|_{HS}^2
gg
Gamma^2/n^2,
]
where, up to the existing (M^{o(1)}) constants,
[
Gamma
=
rac{mathbb E_chi|mathcal S_chi|^2}{n^2}
-
D_t.
]

Combining with (19),
[
Gamma_+^2
ll
M^{o(1)}
n^2J_t^2R_{3/2}(t)^2.
	ag{27}
]
Equivalently,
[
oxed{
mathbb E_chi|mathcal S_chi|^2
ll
M^{o(1)}
n^2
left(
D_t+nJ_tR_{3/2}(t)
ight).
}
	ag{28}
]

Using (6),
[
oxed{
mathbb E_chi|mathcal S_chi|^2
ll
M^{o(1)}
n^2
left(
D_t+nJ_tsqrt{A_tB_t}
ight).
}
	ag{29}
]

On the jointly selected hard level the existing ledger gives
[
A_tle D_tn^{-1-delta+o(1)},qquad
B_tle D_tn^{-delta+o(1)},qquad
J_tle D_tn^{-1-delta+o(1)}.
	ag{30}
]
Therefore the second term in the parentheses in (29) is at most
[
D_t^2n^{-1/2-2delta+o(1)}.
	ag{31}
]

This is the same worst-case exponent reached by checkpoint 38.  Thus (19)
is a **strict structural refinement but not, by itself, a new worst-case
closure**.  It shows exactly what must saturate if the (nJ_t^4) endpoint
is genuinely sharp.

---

## 8. Role audit: why the fixed-outer center Jacobian cannot simply remove this root

The current mainline fixed-outer theorem studies
[
(X,j_1,j_2)mapsto(C,Z,Q)
]
with the two actual target chords fixed and the **center moving**.

Checkpoint 38 is the transposed situation:

- the two center records (r,ar r) are already fixed;
- the free parameter is one companion root in the first **outer record** of
  the second walk.

Therefore the implication
[
	ext{generic fixed-outer center fibre }O(1)
Longrightarrow
degmathcal G_{r,ar r}=M^{o(1)}
]
is not licensed.  It exchanges the moving and fixed tensor roles.

A legitimate use of the fixed-outer Jacobian would require a new physical
re-pairing theorem showing that the varying companion root becomes one of
the three center variables while the same two target chords, native score,
graph voltage and literal B09 quotient remain fixed on the **same atoms**.
No such re-pairing is currently proved, and introducing it by renaming roots
would violate the projection-order guardrail.

The weighted proof above avoids that shortcut entirely.

---

## 9. Exact successor

The pair-state (n)-loss has now split into two branches.

### Rooted-load light branch

If for some fixed (eta>0)
[
R_{3/2}(t)^2
le
n^{1-eta}J_t^2,
]
then (19) improves checkpoint 38 by (n^{-eta}) immediately, with every
original row weight and the one physical B09 character intact.

### Rooted-load heavy branch

Otherwise (25)--(26) hold.  The next theorem should attack the same physical
hard level with the already-paid shared-root/harmonic machinery:

1. classify near-saturation of
   [
   R_{3/2}(t)^2ll A_tB_t;
   ]
2. combine it with the hard-level inequalities (30);
3. test whether the resulting root-heavy records force a paid repeated-root
   sector, a harmonic-row theta, or a fixed-outer modular carrier.

This is narrower than searching for another single-edge B09/A02 fibre
theorem: the only surviving companion-root obstruction is now an explicit
weighted root-load concentration.

---

## 10. Verdict

**PROVED**

[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}J_t^2R_{3/2}(t)^2
ll
M^{o(1)}A_tB_tJ_t^2.
}
]

**PROVED ROLE NO-GO**

The fixed-outer ((C,Z,Q)) center Jacobian does not directly control the
checkpoint-38 free outer companion root because the moving/fixed tensor roles
are reversed.

**OPEN**

The worst-case hard-level exponent is unchanged.  A surviving extremal branch
must now have
[
R_{3/2}(t)ge n^{1/2-o(1)}J_t
]
and hence
[
A_tB_tge n^{1-o(1)}J_t^2.
]

That weighted rooted-load inverse is the next B09/A02-compatible target.
