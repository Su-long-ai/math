# C07 checkpoint 06 — rooted exact-level counting gives pair degree (n^{1+o(1)}) and a stronger two-port trace

**Status: PROVED pair-codegree bound + Schur upgrade.**  
Issue: #28. Branch: `research/c07-external-theorems`.

C07 checkpoint 05 showed that C04 checkpoint 37's
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}A_t^2J_t^3
]
is the sharp endpoint of the four three-coordinate completion theorems alone.
It also identified the exact stronger input: a two-sided codegree bound for the
fixed-center outer-pair graph.

That input is already available at the natural scale.

For one fixed exact nonzero level (t) and one physical boundary root (x),
the number of original same-(t) records containing (x) is
[
oxed{n,M^{o(1)}}.
]
Combining this rooted exact-level count with C04 checkpoint 33 gives
[
oxed{L_+,L_-le n^{1+o(1)}}
]
for the two outer-pair states at fixed center records and fixed common
boundary.  Therefore the pair-state Schur estimate from checkpoint 05 yields
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)},n,J_t^4.
}
	ag{1}
]

On the current hard level (A_tge n^{5/3-o(1)}), this improves the
Loomis--Whitney upper bound by at least (n^{-2/3+o(1)}), using only
(J_tle A_t).

No new character, voltage, prefix coordinate or row flattening is introduced.

---

## 1. Rooted exact-level record count

Use A05's notation.  For one good first prime (p),
[
mathcal C_p={c=(u,v)},
qquad
omega(c)=P(u)-P(v),
]
and the row classes
[
mathcal R_g={c:omega(c)equiv gpmod p}
]
partition the physical chord family.

For a nonzero exact integer level (t), a record is an ordered pair
[
(c,c')inmathcal R_g^2,
qquad
omega(c)-omega(c')=t.
]

For a physical root (x), put
[
D_t(x)
=
#{(c,c'):omega(c)-omega(c')=t, 
xin V(c)cup V(c')},
	ag{2}
]
summed over all rows (g).

We claim
[
oxed{D_t(x)le n,M^{o(1)}.}
	ag{3}
]

### 1.1 Choose the chord containing the fixed root

Suppose first that (xin V(c)).  Since (c) is an ordered physical chord,
choosing its other endpoint and its orientation gives at most
[
O(n)
	ag{4}
]
possibilities for (c).  The row (g) is then determined because the rows
partition (mathcal C_p).

The case (xin V(c')) is symmetric and only changes the fixed role constant.

### 1.2 The exact nonzero level leaves divisor-many partners

Once (c) is fixed, (c'=(u,v)) must satisfy the exact integer equation
[
oxed{
P(u)-P(v)=omega(c)-t=:L.
}
	ag{5}
]

For the depressed cubic
[
P_kappa(X)=X^3+kappa X,
]
[
P_kappa(u)-P_kappa(v)
=
(u-v)igl(u^2+uv+v^2+kappaigr).
	ag{6}
]

If (L
e0), the integer gap (d=u-v) is a signed divisor of (L).
The physical coordinates have polynomial height, so
[
	au(|L|)=M^{o(1)}.
]
For one prescribed (d), putting (u=v+d) into the second factor in (6)
gives a quadratic equation in (v), hence only (O(1)) possibilities.
Therefore
[
oxed{
#{c':omega(c')=omega(c)-t}le M^{o(1)}.
}
	ag{7}
]

If (L=0), injectivity/monotonicity of the retained positive cubic tail
forces (u=v); the cleaned physical chord family excludes that diagonal.
Thus the zero target does not create a large exceptional fibre.

Combining (4) and (7), and doubling for the two record positions, proves
(3).

This is the rooted pointwise version of the standard exact partner estimate
behind
[
C_g(t)le M^{o(1)}N_g.
]
It is compatible with A05's weaker all-(t) normalized identity
[
sum_{g,t} D_{g,t}(x)/N_gll n;
]
here the fixed exact level buys the divisor bound before the row weights are
summed.

---

## 2. Translate the rooted count to the genuine two-port outer-pair graph

Fix the two center records
[
r,ar r
]
in the C04/C08 genuine common-boundary two-port word.

Fix one outer-pair state
[
u=(s_1,s_2).
]
This fixes the first walk and therefore its ordered graph boundary
[
(a,b)
]
together with the first two decorated crossed transitions
[
e_1,e_2.
]

An opposite outer-pair state
[
v=(s_3,s_4)
]
must:

1. use the same fixed center (ar r);
2. use the same ordered graph boundary ((a,b));
3. stay on the same exact nonzero original level (t);
4. satisfy the genuine one-character holonomy relation.

Choose (s_3) first.  In the deterministic port convention, its corresponding
crossed transition has one prescribed physical graph-boundary root, either
(a) or (b).  This is exactly the same boundary-root incidence used in
C08 checkpoint 21, where
[
sum_{s:a(r,s)=a}rac1{N_{g(s)}}ll A_a(t).
]

Ignoring weights and retaining only the fixed exact level, Section 1 gives
[
oxed{
#{s_3:	ext{eligible at the prescribed boundary root and level }t}
le n,M^{o(1)}.
}
	ag{8}
]

Once (s_3) is fixed, the third decorated edge (e_3) is fixed up to the
existing (M^{o(1)}) provenance/role decorations.

C04 checkpoint 33 then applies:
[
e_1,e_2,e_3
quad+quad
H_
u=1
quadLongrightarrowquad
M^{o(1)}
	ext{ possibilities for }e_4.
]
Its fixed-(t) provenance step gives only (M^{o(1)}) original records
(s_4) above those closing decorated edges.

Consequently
[
oxed{
deg(u)le n^{1+o(1)}.
}
	ag{9}
]

The cyclic/reversed CP33 theorem gives the identical bound after interchanging
the two walks:
[
oxed{
deg(v)le n^{1+o(1)}.
}
	ag{10}
]

Thus the pair-state bipartite graph from checkpoint 05 satisfies
[
oxed{
L_+,L_-le n^{1+o(1)}.
}
	ag{11}
]

Endpoint-disjointness, A02/B03 codes, exact lifts and all other cleanups only
delete pair edges and therefore preserve (11).

---

## 3. Pair-state Schur gives the new outer bound

For fixed centers define
[
F(s_1,s_2)=m_{s_1}m_{s_2},
qquad
G(s_3,s_4)=m_{s_3}m_{s_4},
qquad
m_q=rac1{N_{g(q)}}.
]

Checkpoint 05 proved for pair degrees (L_+,L_-):
[
sum_{usim v}F(u)G(v)
le
sqrt{L_+L_-},
|F|_2|G|_2.
	ag{12}
]

Since
[
|F|_2^2
=
left(sum_qm_q^2ight)^2
=J_t^2,
]
and similarly for (G),
(11)--(12) give
[
oxed{
sum_{usim v}F(u)G(v)
ll
M^{o(1)},n,J_t^2.
}
	ag{13}
]

Now sum the two center weights
[
m_r^2m_{ar r}^2.
]
Their total is
[
J_t^2.
]
Hence
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)},n,J_t^4.
}
	ag{14}
]

This is the desired pair-codegree upgrade.

---

## 4. It is strictly stronger than CP37 on every current hard level

CP37 gives
[
U_{m LW}=A_t^2J_t^3.
]
The new pair bound is
[
U_{m pair}=nJ_t^4.
]

Their ratio is
[
rac{U_{m pair}}{U_{m LW}}
=
rac{nJ_t}{A_t^2}.
	ag{15}
]

Because every record mass satisfies
[
0<m_q=1/N_{g(q)}le1,
]
we have
[
J_t=sum_qm_q^2lesum_qm_q=A_t.
	ag{16}
]
Therefore
[
oxed{
rac{U_{m pair}}{U_{m LW}}
le
rac n{A_t}.
}
	ag{17}
]

The current one-character dichotomy has already paid every level with
[
A_tle n^{5/3+o(1)}.
]
A surviving hard level therefore has
[
A_tge n^{5/3-o(1)}.
]
Thus
[
oxed{
U_{m pair}
le
n^{-2/3+o(1)}U_{m LW}.
}
	ag{18}
]

So the pair codegree supplies a genuine additional fixed-power gain; it is
not merely a reformulation of CP37.

---

## 5. Combination with the signed lower amplification

C04 checkpoint 35 gives
[
mathbb E_chi|M_chi|_{HS}^2
gg
Gamma^2/n^2,
	ag{19}
]
where, up to the common (M^{o(1)}) fixed-level/code constants,
[
Gamma
=
rac{mathbb E_chi|mathcal S_chi|^2}{n^2}
-
D_t.
	ag{20}
]

Insert (14):
[
Gamma_+^2
ll
M^{o(1)},n^3J_t^4.
	ag{21}
]
Hence
[
oxed{
Gamma_+
ll
M^{o(1)},n^{3/2}J_t^2.
}
	ag{22}
]

Equivalently, restoring the fixed subpower constants from checkpoint 35,
[
oxed{
mathbb E_chi|mathcal S_chi|^2
ll
M^{o(1)}
left(
n^2D_t+n^{7/2}J_t^2
ight).
}
	ag{23}
]

On the jointly selected hard level C04 checkpoint 36 records
[
J_t
le
D_t,n^{-1-delta+o(1)}.
	ag{24}
]
Thus the second term in (23) becomes
[
oxed{
n^{7/2}J_t^2
le
D_t^2,n^{3/2-2delta+o(1)}.
}
	ag{25}
]

This checkpoint does not claim that (23)--(25) alone finish the scalar
theorem; the exact scalar lower bound still has to be compared in the
integrator ledger.  What is proved is the missing pair-codegree upper bound
and its fixed-power improvement over every three-coordinate-completion
estimate.

---

## 6. Why the (n)-degree is the natural next boundary

The rooted count (3) is sharp at the level of generic information:
there are (O(n)) physical chords through a fixed root, and the exact
nonzero score difference only gives a subpower partner count for each.

Therefore a further improvement from
[
Lle n^{1+o(1)}
]
to sublinear (L) cannot come from the binary cubic-difference theorem
alone.  It would need one more genuine pair-level label—e.g. a voltage,
turn code, or a second fixed boundary/code relation.

This is exactly consistent with checkpoint 05's additive-quasigroup stress
model: pair degree is the true next degree of freedom.

---

## 7. Successor

Two high-value successors remain.

1. **Integrator exponent check.** Insert (23) into the exact hard-level
   scalar lower ledger.  If the extra (n^{-2/3+o(1)}) gain already
   contradicts the selected hard level, close the one-character two-port
   branch immediately.
2. **If one more gain is needed**, refine the rooted choice of (s_3) by
   one existing genuine pair-level coordinate (weighted voltage or B03/C02
   turn code).  Any power saving over the (O(n)) boundary-root menu
   improves (14) linearly.

No global `STATUS.md` or `HANDOFF.md` edit is made.
