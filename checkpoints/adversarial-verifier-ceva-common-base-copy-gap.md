# Adversarial verifier — the score-Hilbert Ceva tensor has a missing common-base copy map

**Audited main:** `12bc04f54e42b51418499ab4cfe4924426a74e94`, `notes/integrator-c4-hilbert-pgl2-one-power-gap.md`.

**Status:** the label-only PGL2 spectrum and the exact score parametrization survive. The claimed simultaneous pair of statements

[
N_{m Cev}
=
langle U,(mathcal A_{m Cev}otimes I_{ell^2(mathbf Z^3)})Vangle
	ag{1}
]

and

[
|V|_2^2ll M^{o(1)}n^4
	ag{2}
]

is not currently justified. The companion triple does not physically carry the common base score (h). To realize (1), it must be copied over the compatible (h)-fibres, and that copy multiplicity is exactly the score direction the earlier Ceva checkpoint said was forgotten.

No claim is made that the C4 theorem is false. The correction is that the new Hilbert placement has not yet removed the common-base normalization problem.

---

## 1. Exact score variables are asymmetric

A physical score-gradient (K_4) is parametrized by

[
d_{01}=h,qquad
d_{02}=h+r,qquad
d_{03}=h+s,
]

[
d_{12}=r,qquad
d_{13}=s,qquad
d_{23}=s-r.
	ag{3}
]

The star side therefore genuinely reads the full triple

[
q=(h,r,s).
	ag{4}
]

The companion side reads only

[
(r,s,s-r).
	ag{5}
]

In particular the physical companion triple contains no value from which (h) can be recovered.

This is exactly the old map

[
(h,h+r,h+s)longmapsto(r,s,s-r)
	ag{6}
]

whose fibre is the common additive base (h).

---

## 2. The literal physical count

Let

[
U_{h,r,s}(g)
]

be the physical star count at exact scores ((h,h+r,h+s)) and star Cayley triple (g).

Let

[
V_{r,s}(k)
]

be the physical companion count at exact scores ((r,s,s-r)) and companion Cayley triple (k).

Then the genuine Ceva count has the form

[
oxed{
N_{m Cev}
=
sum_{r,s}
sum_h
leftlangle
U_{h,r,s},
mathcal A_{m Cev}V_{r,s}
ightangle.
}
	ag{7}
]

There is no (h) on the right physical state.

Equation (7) is the exact typing.

---

## 3. What is required to turn (7) into a tensor product

To write (7) as a matrix coefficient on the common coordinate

[
q=(h,r,s),
]

one must define the lifted companion vector

[
oxed{
widetilde V(h,r,s;k)
=
V_{r,s}(k)
}
	ag{8}
]

for every (h)-slice retained on the star side.

Then, and only then,

[
N_{m Cev}
=
leftlangle
U,
(mathcal A_{m Cev}otimes I_q)widetilde V
ightangle.
	ag{9}
]

But its norm is

[
oxed{
|widetilde V|_2^2
=
sum_{r,s}
m(r,s)
sum_k|V_{r,s}(k)|^2,
}
	ag{10}
]

where

[
m(r,s)
=
#{h:	ext{the }(h,r,s)	ext{ score slice is retained}}.
	ag{11}
]

The main estimate

[
sum_{r,s,k}|V_{r,s}(k)|^2
ll
M^{o(1)}n^4
	ag{12}
]

counts every physical companion triple once.

Equation (10) counts it once **per compatible common-base slice**.

Those are different norms.

---

## 4. Minimal exact copy countermodel

The issue already appears with one companion state.

Fix one pair ((r,s)), one companion label (k_0), and suppose

[
V_{r,s}(k_0)=1.
]

Take (L) distinct base scores

[
h_1,ldots,h_L
]

and for each (j) one star label (g_j) with

[
mathcal A_{m Cev}(g_j,k_0)=1.
]

Put

[
U_{h_j,r,s}(g_j)=1.
]

Then the physical count (7) equals

[
N_{m Cev}=L.
	ag{13}
]

To reproduce it by (9), the companion coefficient must satisfy

[
widetilde V(h_j,r,s;k_0)=1
qquad(1le jle L).
]

Therefore

[
oxed{
|widetilde V|_2^2=L,
qquad
|widetilde V|_2=sqrt L.
}
	ag{14}
]

The unlifted physical companion norm is only (1).

So the common-coordinate tensorization has a genuine copy operator of norm

[
sqrt L.
	ag{15}
]

This is a typing countermodel. It does not assert that an arbitrary (L)-slice fixture is realized by one cubic root set; it shows that any proof of a zero-cost tensor lift must supply a physical theorem bounding the actual (h)-multiplicity.

---

## 5. The previous repository frontier already identified this fibre

The PGL2 spectrum checkpoint states explicitly that

[
(h,h+r,h+s)mapsto(r,s,s-r)
]

forgets the common base score (h), and that this is the remaining translation/startup direction.

The later six-frequency switch factorization makes the same rank defect explicit: the star score-frequency matrix has null direction

[
(1,1,1),
]

again exactly the common (h)-shift.

Thus the new Hilbert note cannot remove this direction merely by *declaring* (h) to be a common Hilbert coordinate. A common coordinate must be physically present on both shores or copied, and copying has a norm.

---

## 6. Corrected centered bound with an (h)-multiplicity parameter

Let

[
L_h
=
sup_{r,s}m(r,s).
	ag{16}
]

From (10) and the physical companion norm (12),

[
|widetilde V|_2
le
L_h^{1/2}M^{o(1)}n^2.
	ag{17}
]

The star norm remains

[
|U|_2ll n^3.
]

Hence the PGL2 centered spectrum gives only

[
oxed{
|N_{m Cev}^{m ctr}|
ll
M^{o(1)}
p,n^5,L_h^{1/2}.
}
	ag{18}
]

At (pasymp n),

[
|N_{m Cev}^{m ctr}|
ll
M^{o(1)}n^6L_h^{1/2}.
	ag{19}
]

Without a nontrivial bound on (L_h), this is not the claimed (n^6) ledger.

The crude score-support bound allows

[
L_hle |P(A)-P(A)|le n^2,
]

which would make the direct tensor estimate as large as (M^{o(1)}n^7).

This is only a worst-case typing bound, not a claim that the physical branch attains (n^7).

---

## 7. Why fixed exact score-row thinness does not pay the copy

For fixed ((h,r,s)), every one of the six exact nonzero score rows has only (M^{o(1)}) root-pair lifts.

That proves

[
U_{h,r,s}(g),,V_{r,s}(k)
le M^{o(1)}
]

per cell.

It does **not** bound the number of different (h)'s for which the same companion triple ((r,s,k)) can be paired with some physical star triple.

The latter is a support/fibre question across exact score rows, not a fixed-row multiplicity question.

So divisor-thinness cannot be cited as the missing zero-cost lift.

---

## 8. The three switch weights are the natural repair, not a free afterthought

The latest C4 branch has the more precise six-frequency identity in which the three actual switched levels

[
t_0,t_1,t_2
]

are retained before the (h)-sum.

That factorization identifies the switch frequencies as the only variables seeing the missing common score direction.

This is consistent with the present audit:

- **unweighted PGL2 + declared score Hilbert coordinate:** copy gap remains;
- **switch-weighted six-frequency contraction:** (h) is coupled before synthesis and may genuinely be controlled.

Therefore the six-frequency route is not merely a refinement of the Hilbert tensor note. It is the type-correct place where the common-base fibre can potentially be paid.

---

## 9. Valid replacement statements

The (n^6) centered ledger becomes legal if one proves any one of:

### A. Bounded common-base fibre

[
m(r,s)le M^{o(1)}
]

on the retained companion mass.

Then (17) has no polynomial copy loss.

### B. Weighted Bessel in the (h)-fibre

Prove directly that the copy map

[
V_{r,s}mapsto
igl(V_{r,s}igr)_{hin H_{r,s}}
]

is accompanied by orthogonal/signed switch weights whose square sum cancels (m(r,s)).

This must occur before absolute values.

### C. Use the full six-frequency switch contraction

Retain the three switch weights and score-closure frequencies exactly as in the current C4 branch and prove the centered estimate there.

No zero-cost replication of (V) is then asserted.

### D. Arithmetic inverse for broad (h)-support

If (m(r,s)) is polynomially large, force an already-paid characteristic-zero carrier / high-book switch structure.

---

## 10. Verifier verdict

**SURVIVES**

- ordered distinct Cayley triples (=PGL_2(mathbf F_p));
- degree (p^2) Ceva graph;
- nonprincipal singular values (le p);
- exact score parametrization by ((h,r,s));
- fixed exact score-row divisor thinness;
- principal-mode fifth-scale bound when evaluated in a correctly typed representation.

**NOT YET VALID AS STATED**

[
oxed{
	ext{companion }V	ext{ has norm }M^{o(1)}n^2
	ext{ after tensoring by }q=(h,r,s)
}
]

without paying the common-base replication.

**LIVE P0**

Control the (h)-copy fibre with the actual three switch weights / six-frequency contraction, or prove an arithmetic inverse for broad common-base support.

The private (C_4) theorem remains open.
