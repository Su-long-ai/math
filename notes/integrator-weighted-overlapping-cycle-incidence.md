# Main integrator — weighted overlapping-cycle incidence removes the cross-word copy loss

**Status: PROVED exact weighted incidence normalization.**  The construction keeps the **complete overlapping weighted (2k)-cycle family**; it does not pass to an edge-disjoint packing and therefore does not incur the fixed-power cycle-moment loss isolated in `integrator-edge-disjoint-packing-cycle-moment-normalization-correction.md`.  The unrestricted scalar eighth remains OPEN pending insertion into the final centered/B09 ledger.

The previous copy-map formulation used the unweighted incidence
[
elongmapsto{C:ein C},
]
whose norm is controlled by the raw number of cycles through one physical edge.  That is the wrong normalization for the actual scalar source.

The scalar cycle source already carries one physical atom
[
oxed{
b_e=rac1{n^2N_{g(e)}}le n^{-2}
}
	ag{1}
]
on **every** edge.

For a cycle (C), write
[
oxed{
B_C=prod_{ein C}b_e.
}
	ag{2}
]

The correct incidence from one distinguished physical edge to the whole cycle carries the square root of the weights of the **other** (2k-1) edges.  Then composing two such incidences with the physical all-(delta) kernel inserts the distinguished edge weights exactly once and produces (sqrt{B_CB_{C'}}) on a pair of cycles.

This is the normalization needed by the weighted cycle moment.

---

## 1. Complete overlapping cycle family

Use the genuine row-normalized cycle source from
`notes/integrator-row-normalized-weighted-cycle-extraction.md`.

After the simple-edge reduction and finite conflict thinning, let
[
mathscr C_{2k}
]
be the complete retained family of genuine simple physical (2k)-cycles at one exact level.  Different cycles may overlap arbitrarily.

Every cycle keeps:

- its actual physical graph edges;
- the original (N_g^{-1}) row weights;
- the bank-first root-injective mark when working on that carrier;
- every deterministic root/privacy/rainbow mask already imposed.

Canonically orient every cycle and write
[
C=(e_0(C),ldots,e_{2k-1}(C)).
	ag{3}
]

No edge-disjoint thinning is performed.

---

## 2. Weighted position-incidence map

Fix a position (j).

Let (mathcal H_{m phys}) be the physical edge/Gram-state Hilbert space and
[
mathcal H_{m cyc}=ell^2(mathscr C_{2k})otimesmathcal H_{m aux}
]
the cycle Hilbert space, where (mathcal H_{m aux}) contains any nondistinguished B09, graph-gap, carry, role or exact-lift data as contractions/unitaries.

Define
[
oxed{
(J_jf)(C)
=
left(
prod_{r
e j} b_{e_r(C)}
ight)^{1/2}
U_{C,j}f(e_j(C)),
}
	ag{4}
]
where
[
|U_{C,j}|le1.
]

Equivalently,
[
(J_jf)(C)
=
left(rac{B_C}{b_{e_j(C)}}ight)^{1/2}
U_{C,j}f(e_j(C)).
	ag{5}
]

This map is defined on the **full overlapping cycle family**, across all cubic increment words.

---

## 3. Exact copy-load formula

Because (J_j) only reads the physical state (e_j(C)),
[
J_j^*J_j
]
is block diagonal in the physical edge coordinate.

For one edge (e),
[
oxed{
|(J_j^*J_j)_e|
le
L_j(e)
:=
sum_{substack{Cinmathscr C_{2k}\e_j(C)=e}}
prod_{r
e j} b_{e_r(C)}.
}
	ag{6}
]

Hence
[
oxed{
|J_j|^2
le
sup_e L_j(e).
}
	ag{7}
]

So the dangerous raw prefix multiplicity has been replaced by the **weighted rooted cycle load**.

---

## 4. Crude graph counting already makes the weighted load contractive

The simple physical graph has at most (n) choices for the next graph-root vertex at every step.

After one oriented edge (e) is fixed, a simple (2k)-cycle is determined by at most (2k-2) further free graph vertices before the last closing edge is checked.

Therefore
[
oxed{
#{Cinmathscr C_{2k}:e_j(C)=e}
le n^{2k-2}.
}
	ag{8}
]

Every other edge atom satisfies
[
b_fle n^{-2}.
	ag{9}
]

Thus
[
L_j(e)
le
n^{2k-2}(n^{-2})^{2k-1}
=
oxed{n^{-2k}}.
	ag{10}
]

Consequently
[
oxed{
|J_j|
le n^{-k}.
}
	ag{11}
]

The exact exponent is much stronger than needed.  What matters is that the complete overlapping cycle incidence is a contraction with large room.

No almost-regularity, word concentration or edge-disjointness is used in (10).

---

## 5. Composition with the physical all-delta kernel inserts every atom exactly once

Let
[
K_{ij}^{m phys}
]
be one root-injective full-frequency physical block between positions (j) and (i).

Its kernel contains the true distinguished-edge scalar atoms symmetrically:
[
K_{ij}^{m phys}(e,e')
=
1_{esim e'},u_{e,e'},sqrt{b_eb_{e'}},
qquad
|u_{e,e'}|le1,
	ag{12}
]
and main already proves
[
|K_{ij}^{m phys}|
ll_P n^{-1}.
	ag{13}
]

Consider
[
oxed{
K_{ij}^{m cyc}
=
J_iK_{ij}^{m phys}J_j^*.
}
	ag{14}
]

For one contributing pair of cycles (C,C'), the scalar weight supplied by (4) and (12) is
[
left(rac{B_C}{b_{e_i(C)}}ight)^{1/2}
sqrt{b_{e_i(C)}b_{e_j(C')}}
left(rac{B_{C'}}{b_{e_j(C')}}ight)^{1/2}.
]

All distinguished atoms cancel exactly, leaving
[
oxed{
sqrt{B_CB_{C'}}.
}
	ag{15}
]

Therefore:

- no edge atom is omitted;
- no edge atom is counted twice;
- the whole overlapping cycle family is retained;
- the cycle weights are exactly those of the scalar source.

This is the key normalization identity.

---

## 6. Operator bound

By (11) and (13),
[
|K_{ij}^{m cyc}|
le
|J_i|,
|K_{ij}^{m phys}|,
|J_j|
ll_P
n^{-k},n^{-1},n^{-k}.
]

Hence
[
oxed{
|K_{ij}^{m cyc}|
ll_P n^{-2k-1}.
}
	ag{16}
]

Again the numerical power is not intended as an additional independent analytic saving; most of it is simply the scalar mass of the nondistinguished cycle edges that has now been placed in the incidence maps rather than in the chain vector.

The invariant statement is:

> the weighted cycle lift introduces **no positive-power copy loss**.

Any bounded sum over cycle positions retains this property.

---

## 7. Exact preservation of the weighted cycle moment

Let
[
mathbf 1_{m cyc}
]
denote the unit coefficient on every cycle before the scalar weight is inserted.

The natural weighted cycle vector is
[
F(C)=B_C^{1/2}.
	ag{17}
]

Its norm is
[
oxed{
|F|_2^2
=
sum_{Cinmathscr C_{2k}}B_C.
}
	ag{18}
]

By the row-normalized weighted cycle theorem,
[
oxed{
|F|_2^2
ge
M^{-o(1)}
n^{-4k}
left(rac{A_t}{n}ight)^{2k}.
}
	ag{19}
]

No cycle has been discarded in passing from (19) to the weighted incidence representation.

This is exactly where the edge-disjoint packing failed: it retained most edge (L^1) mass but only a fixed-power-small fraction of (18).  The weighted incidence map retains (18) identically.

---

## 8. B09, graph-gap and carry decorations remain lawful

All nondistinguished physical phases may be placed inside the contractions
[
U_{C,j}
]
or the Hilbert block
[
u_{e,e'}
]
in (12).

Their moduli are at most one, so neither (6) nor (13) changes.

In particular one may retain:

- the literal one-character B09 phase;
- the alternating one-chain holonomy;
- graph-gap Fourier phases;
- exact carry phases;
- endpoint/private/hole masks;
- fixed physical role labels.

Thus the weighted incidence is compatible with the same proof order already audited for the Hilbert-valued all-(delta) theorem.

---

## 9. Relation to fixed-word copy control

The fixed-word theorem
[
|J_{mathbf D}|le M^{o(1)}
]
used **unweighted** physical incidence and exploited arithmetic rigidity of one cubic word.

The present theorem is different and global:

- it allows all words simultaneously;
- it allows arbitrary overlap between cycles;
- it uses the actual scalar weights of the nondistinguished edges;
- it needs no arithmetic word rigidity.

So it removes the cross-word copy obstruction at the correct scalar normalization rather than by a word pigeonhole.

---

## 10. Relation to the edge-disjoint-packing correction

The correction
`notes/integrator-edge-disjoint-packing-cycle-moment-normalization-correction.md`
remains valid.

That note showed that the **unweighted** edge-disjoint packing can lose a fixed power of the cycle-product moment.

Nothing here contradicts it.

The present construction does not delete cycles.  Instead it changes the incidence normalization from
[
a_{e,C}=1
]
to
[
oxed{
|a_{e_j(C),C}|^2
=
prod_{r
e j}b_{e_r(C)}.
}
	ag{20}
]

Equation (15) proves that this is exactly the normalization compatible with the physical distinguished-edge kernel.

---

## 11. What this does and does not close

**Closed here:**

- the global cross-word physical-state (	o) overlapping-cycle copy norm;
- the fixed-power loss from replacing the full cycle moment by an edge-disjoint family;
- the bookkeeping question of where the nondistinguished reciprocal-row/scalar atoms belong.

**Still to be checked in the main scalar contradiction:**

- the exact centered/B09 quadratic form in which (K_{ij}^{m cyc}) is inserted;
- that the lower supplied by the hypothetical scalar excess and the upper from the physical Schur block are compared in the same moment order;
- no second (1/p) or (1/n) is counted independently after the weights have been moved into (J_j).

Thus this theorem repairs the cross-word normalization gate but does not by itself announce the unrestricted scalar eighth.

**Main scalar eighth remains OPEN.**


---

## 12. Equivalent weighted-Hilbert formulation (preferred normalization)

The cleanest way to read Sections 2--7 is as a change of Hilbert measure.

Define the physical weighted space
[
oxed{
mathsf H_E
=
ell^2(E,b),
qquad
|f|_{mathsf H_E}^2
=
sum_e b_e|f(e)|^2,
}
	ag{21}
]
and the complete overlapping-cycle weighted space
[
oxed{
mathsf H_C
=
ell^2(mathscr C_{2k},B),
qquad
|F|_{mathsf H_C}^2
=
sum_C B_C|F(C)|^2.
}
	ag{22}
]

In these weighted spaces the position incidence needs **no explicit scalar
coefficient**:
[
oxed{
(mathsf P_j f)(C)
=
U_{C,j}f(e_j(C)).
}
	ag{23}
]

Indeed
[
|mathsf P_j f|_{mathsf H_C}^2
le
sum_e
|f(e)|^2
sum_{C:e_j(C)=e}B_C.
]
Therefore
[
oxed{
|mathsf P_j|^2
le
sup_e
rac1{b_e}
sum_{C:e_j(C)=e}B_C
=
sup_e
sum_{C:e_j(C)=e}
prod_{r
e j}b_{e_r(C)}.
}
	ag{24}
]

This is exactly the rooted weighted load (6).

Conjugating (23) by the unitary maps
[
f(e)mapsto b_e^{1/2}f(e),
qquad
F(C)mapsto B_C^{1/2}F(C)
]
gives the counting-space incidence (4).  Thus (4) is not an extra weighting
choice; it is simply the matrix of the ordinary physical incidence between
the natural weighted Hilbert spaces.

Likewise the physical all-(delta) kernel
[
sqrt{b_eb_{e'}},1_{esim e'}u_{e,e'}
]
on counting (ell^2(E)) is unitarily equivalent to the integral operator
[
(mathsf Kf)(e)
=
sum_{e'}1_{esim e'}u_{e,e'},b_{e'}f(e')
	ag{25}
]
on (mathsf H_E), with the same
[
|mathsf K|ll n^{-1}.
]

Hence
[
oxed{
mathsf K_{ij}^{m cyc}
=
mathsf P_imathsf Kmathsf P_j^*
}
	ag{26}
]
acts directly on (mathsf H_C) and has
[
|mathsf K_{ij}^{m cyc}|
le
|mathsf P_i|,|mathsf K|,|mathsf P_j|.
	ag{27}
]

Most importantly, the constant chain vector
[
mathbf 1_Cequiv1
]
has norm
[
oxed{
|mathbf 1_C|_{mathsf H_C}^2
=
sum_CB_C,
}
	ag{28}
]
which is **exactly** the full weighted cycle moment from the extraction
theorem.

So there is no moment-order mismatch caused by the incidence normalization:
the complete cycle moment is the native (ell^2(B)) mass of the chain
space itself.

This weighted-space formulation supersedes any ambiguous reading of Section
7 in which (B_C^{1/2}) is inserted a second time into an already weighted
chain vector.

---

## 13. Uniform rooted-load bound with only the physical root count

For completeness, (24) needs no almost-regular hypothesis.

After one oriented simple graph edge is fixed, a simple (2k)-cycle has at
most (2k-2) further free graph vertices.  Each lies in the physical
(n)-point root set (up to the fixed bipartite role copy), so
[
#{C:e_j(C)=e}le C_k n^{2k-2}.
]
Since every nondistinguished atom is at most (n^{-2}),
[
rac1{b_e}sum_{C:e_j=e}B_C
le
C_k n^{2k-2}n^{-2(2k-1)}
=
C_k n^{-2k}.
]
Therefore
[
oxed{
|mathsf P_j|
ll_k n^{-k}.
}
	ag{29}
]

The small size in (29) should not be advertised as a new independent
(n^{-k}) analytic saving: it contains the actual scalar normalization of
the other (2k-1) edges.  Its role is to prove that the overlapping-cycle
lift is contractive and loses no positive power.

---

## 14. Correct remaining scalar check

With (21)--(29), the former **cross-word copy/moment normalization** problem
is removed.

The remaining check is narrower and purely structural:

> verify that the centered scalar/B09 contribution to be contradicted is
> represented by a bounded sum of quadratic/trace forms on
> (mathsf H_C=ell^2(mathscr C_{2k},B)) whose physical edge block is the
> already-proved all-(delta) / two-port operator.

If that identification is made, (27)--(28) compares the upper and the
weighted cycle lower in the same moment order without any word localization,
edge-disjoint thinning, or fractional packing.

No second formal (1/p), (1/n), or (n^{-k}) factor may be counted after
this identification.


---

## 15. Same-cycle matrix elements reproduce B_C exactly

There is a useful direct check of the moment order.

Take one retained cycle (C) and two physical positions (i,j).  In the
counting-space realization, the two weighted incidence coefficients are
[
left(rac{B_C}{b_{e_i(C)}}ight)^{1/2},
qquad
left(rac{B_C}{b_{e_j(C)}}ight)^{1/2}.
]

The physical block contributes
[
sqrt{b_{e_i(C)}b_{e_j(C)}}.
]

Therefore the scalar coefficient of the same-cycle matrix element is
[
oxed{
left(rac{B_C}{b_i}ight)^{1/2}
sqrt{b_ib_j}
left(rac{B_C}{b_j}ight)^{1/2}
=
B_C.
}
	ag{30}
]

So a same-cycle physical relation is weighted by the original cycle product
**exactly once**.

For two different cycles (C,C'), the identical computation gives
[
oxed{sqrt{B_CB_{C'}}.}
	ag{31}
]

Equations (30)--(31) are the precise reason the weighted Hilbert formulation
matches both:

- the one-cycle moment lower (sum_CB_C);
- the two-cycle/covariance quadratic forms naturally produced by the
  physical Schur/B09 operator.

No extra Cauchy step is needed merely to translate between edge atoms and
cycle atoms.

What may still require a separate argument is positivity/coherence of the
specific centered physical block being paired.  That is an operator
structure issue, not a cycle-weight normalization issue.
