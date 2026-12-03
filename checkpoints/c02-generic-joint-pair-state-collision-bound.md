# C02 checkpoint — generic joint ((H,
u)) pair-state Schur bound gives (B_t^2J_t^6)

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED generic joint-collision upper. Scalar eighth remains OPEN.

This checkpoint inserts main's
`notes/integrator-two-port-voltage-phase-label-curve.md`
into the exact C07 pair-state Schur criterion and then into C08's genuine
joint ((H,
u)) collision energy.

The conclusion is:

[
oxed{
mathcal E^{m gen}_{H,
u}
ll
M^{o(1)}B_t^2J_t^6,
}
	ag{1}
]

where (mathcal E^{m gen}_{H,
u}) denotes the contribution from
two-port words whose two constituent port-label curves avoid the explicit
alignment / pole-cancellation / non-birational exceptional locus of the
integrator theorem.

No character lower bound is assumed.  This works directly on C08's positive
joint collision object.

---

## 1. Fixed-level record weights

Fix the same genuine first prime and exact nonzero level (t).

For an original record (q), write
[
m_q=rac1{N_{g(q)}}.
]

Use
[
J_t=sum_qm_q^2
]
and the rooted/shared-boundary load
[
B_t=sum_xA_x(t)^2,
qquad
A_x(t)=sum_{q:xin V(q)}m_q.
]

The exact two-port center/neighbor walk weight is
[
m_r^2m_sm_u
]
before the common scalar factor (n^{-4}), and a four-edge common-boundary
word with centers (r,ar r) and outer records (s_1,ldots,s_4) has
weight
[
m_r^2m_{ar r}^2prod_{i=1}^4m_{s_i}.
	ag{2}
]

---

## 2. The fixed-center pair states are exactly two two-port walks

Fix the two full center records
[
r,ar r
]
and a common ordered boundary pair
[
(a,b).
]

Group the four outer records into C07's physical pair states
[
u=(s_1,s_2),
qquad
v=(s_3,s_4).
]

Thus (u) is the two-port walk through center (r), and (v) is the
opposite two-port walk through center (ar r).

Each walk has its genuine physical label
[
(Z,Q)
=
(	ext{multi-level voltage},	ext{one-character quotient phase}).
]

For a four-edge word (C=(u,v)), the word invariants are
[
H(C)=epsilon_1Z(u)+epsilon_2Z(v),
]
[

u(C)=Q(u)^{epsilon_1}Q(v)^{epsilon_2},
	ag{3}
]
with the fixed orientation signs from the physical two-port construction.

Therefore, once
[
u,quad H_0,quad
u_0
]
are fixed, the required label of the opposite walk (v) is uniquely
prescribed:
[
(Z(v),Q(v))
=
T_{H_0,
u_0}(Z(u),Q(u)).
	ag{4}
]

This is precisely the transformation (T_{Z,Q}) in the integrator
two-port voltage-phase label-curve theorem.

---

## 3. Generic pair degree is subpower

For center (ar r) and the two already-fixed graph boundaries
((a,b)), the two source chords are fixed physical ports of (ar r).

Main's label-curve theorem proves that, away from its explicit exceptional
locus
[
mathfrak E
=
{mathcal R_1mathcal R_2mathcal B_1mathcal B_2=0}
cup
{	ext{port alignment}},
	ag{5}
]
the fixed two-port walk label fibre satisfies
[
oxed{
#{v:(Z(v),Q(v))=(Z_0,Q_0)}
le M^{o(1)}.
}
	ag{6}
]

Combining (4) and (6), every fixed left pair state (u) has at most
(M^{o(1)}) opposite states (v) in one prescribed joint cell
[
(H,
u)=(H_0,
u_0).
]

The same theorem is symmetric after reversing the two walks, so
[
oxed{
deg_+(u),deg_-(v)le M^{o(1)}
}
	ag{7}
]
for the fixed-center generic pair-state graph.

This is exactly the missing physical hypothesis in C07 checkpoint 05; it
is stronger than the unconditional (nM^{o(1)}) degree obtained by
choosing a third neighbor and applying one-edge closing.

---

## 4. Pair-state Schur gives (J_t^2) outer mass in one joint cell

Give pair states the product weights
[
F(s_1,s_2)=m_{s_1}m_{s_2},
qquad
G(s_3,s_4)=m_{s_3}m_{s_4}.
]

Then
[
|F|_2^2
=
sum_{s_1,s_2}m_{s_1}^2m_{s_2}^2
=
J_t^2,
]
and similarly
[
|G|_2^2=J_t^2.
]

Applying Schur to the generic pair-state adjacency relation in one fixed
((H_0,
u_0)) cell and using (7),
[
oxed{
sum_{substack{usim v\
(H,
u)=(H_0,
u_0)}}
F(u)G(v)
ll
M^{o(1)}J_t^2.
}
	ag{8}
]

Now sum the repeated center weights:
[
sum_{r,ar r}m_r^2m_{ar r}^2=J_t^2.
]

Hence the total positive mass of one generic joint word cell is
[
oxed{
M^{m gen}_{H_0,
u_0}
ll
M^{o(1)}J_t^4.
}
	ag{9}
]

All exact port/code/root restrictions only thin this mass.

---

## 5. Total generic word mass is bounded by the positive two-port carrier

C03's exact two-port Hilbert--Schmidt load theorem gives
[
Theta_{m all}
ll
B_t^2J_t^2.
	ag{10}
]

The generic words form a subfamily, so
[
sum_{H,
u}M^{m gen}_{H,
u}
le
Theta_{m all}
ll
B_t^2J_t^2.
	ag{11}
]

Therefore
[
egin{aligned}
mathcal E^{m gen}_{H,
u}
&=
sum_{H,
u}
left(M^{m gen}_{H,
u}ight)^2\
&le
left(max_{H,
u}M^{m gen}_{H,
u}ight)
sum_{H,
u}M^{m gen}_{H,
u}\
&ll
M^{o(1)}
J_t^4
cdot
B_t^2J_t^2.
end{aligned}
]

Thus
[
oxed{
mathcal E^{m gen}_{H,
u}
ll
M^{o(1)}B_t^2J_t^6.
}
	ag{12}
]

This is a direct positive joint-collision bound; no CP35 signed lower or
principal-character argument enters.

---

## 6. Comparison with the current C08 same-frequency upper

C08's one-port joint spectral estimate, combined with a positive bound on
the opposite port, gives
[
mathcal E_{H,
u}
ll
M^{o(1)}A_tB_t^3J_t^4.
	ag{13}
]

The new generic estimate (12) has ratio
[
rac{B_t^2J_t^6}{A_tB_t^3J_t^4}
=
rac{J_t^2}{A_tB_t}.
	ag{14}
]

It is therefore strictly stronger whenever
[
J_t^2ll A_tB_t.
]

Independently, compared with the character-only C07 pair-state bound
[
nJ_t^4
]
for the full two-port trace, the present theorem uses the genuine voltage
coordinate to reduce the generic **fixed joint-cell** pair degree from
(nM^{o(1)}) to (M^{o(1)}).

The hard-level ledger
[
B_tle D_tn^{-delta+o(1)},
qquad
J_tle D_tn^{-1-delta+o(1)}
]
does not by itself make (12) contradict C08's lower bound for every small
(delta).  The remaining issue is now entirely the exceptional locus
(5) plus the residual global exponent gap.

---

## 7. Exceptional locus to charge next

The generic theorem leaves only the explicit conditions from main:

### Pole-cancellation
For one source chord (c) with gap (j), boundary (a),
[
mathcal R(c,a)
=
3a^2j-3aj^2-g+j^3+jkappa=0.
	ag{15}
]
For fixed live source (j
e0), this is a genuine quadratic in (a).
Hence:
[
oxed{
	ext{at most two boundary residues per fixed source chord}
}
	ag{16}
]
lie on this exception.

### Port alignment
On the physical orientation over the retained
(pequiv11pmod{12}) prime pool,
[
oxed{
3(a_1-a_2)=4(j_1-j_2).
}
	ag{17}
]
For fixed center/source ports this forces one exact boundary translation
between (a_1) and (a_2).

### Non-birational single-port locus
[
mathcal B(c,a)=0
	ag{18}
]
is a proper bounded-degree algebraic condition in source/boundary
parameters.  Main currently records it abstractly through the finite
coefficient identities defining the possible quadratic factorization of
the label curve.

Thus the only branch not yet charged is a finite/bounded-degree family of
physical source--boundary incidences.  No generic joint-label fibre remains.

---

## 8. Successor

Charge (15)--(18) with the actual reciprocal-row weights.

The first two have particularly direct targets:

1. (mathcal R=0): at most two graph boundaries per fixed source port;
   insert this before summing center records.
2. alignment (17): a fixed-translation matching between the two graph
   boundaries; use the rooted boundary distributions and Cauchy/Plancherel,
   rather than counting all (n^2) boundary pairs.

For (mathcal B=0), either extract the defining bounded-degree polynomial
explicitly and apply the A05/B03 hypersurface palette, or prove that only a
bounded set of source chords can make it identically zero as a function of
the boundary.

No further generic voltage/phase elimination is needed.
