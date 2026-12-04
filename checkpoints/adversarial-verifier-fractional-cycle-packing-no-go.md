# Adversarial verifier — an ℓ2 fractional cycle packing cannot universally preserve the full weighted cycle moment

**Audited main correction:** `b9466349b285600937c5234ea402cdbbc2f77766`.

**Status:** proved a sharp no-go for the proposed generic “weighted fractional packing” exit.  Without additional structure, an ℓ2 edge-load bound and preservation of a subpower fraction of the full overlapping (2k)-cycle product moment are incompatible on dense graphs.

This leaves word concentration or a direct overlapping-cycle trace/Schatten theorem as the genuinely different exits.

---

## 1. Fractional copy coefficients

Let (mathcal C_{2k}) be a family of (2k)-cycles in a graph with edge set (E).

Suppose each cycle (C) receives a coefficient (a_C), and require the physical edge-to-cycle copy map to have squared norm at most (L):
[
oxed{
sup_{ein E}
sum_{C
i e}|a_C|^2
le L.
}
	ag{1}
]

Put
[
x_C=|a_C|^2.
]

Summing (1) over all edges gives
[
sum_{ein E}sum_{C
i e}x_C
le L|E|.
]

Every (2k)-cycle contributes to exactly (2k) edge sums, so
[
oxed{
sum_Cx_C
le
rac{L|E|}{2k}.
}
	ag{2}
]

This bound is purely combinatorial.

---

## 2. Uniform dyadic weights

Assume every physical edge has the same weight
[
w_e=w.
]

The full weighted cycle moment is
[
mathcal M_{m full}
=
w^{2k}#mathcal C_{2k}.
	ag{3}
]

The fractionally retained ℓ2-compatible moment is
[
mathcal M_{m frac}
=
w^{2k}sum_Cx_C.
	ag{4}
]

By (2),
[
oxed{
mathcal M_{m frac}
le
rac{L|E|}{2k}w^{2k}.
}
	ag{5}
]

---

## 3. Complete bipartite sharpness

Take
[
G=K_{d,d}.
]

Then
[
|E|=d^2,
]
while for fixed (k)
[
#mathcal C_{2k}asymp_k d^{2k}.
	ag{6}
]

Therefore
[
mathcal M_{m full}
asymp_k
d^{2k}w^{2k},
]
whereas every fractional family satisfying (1) obeys
[
mathcal M_{m frac}
ll_k
Ld^2w^{2k}.
]

Hence
[
oxed{
rac{mathcal M_{m frac}}{mathcal M_{m full}}
ll_k
L,d^{,2-2k}.
}
	ag{7}
]

If
[
d=n^eta
]
and
[
L=M^{o(1)},
]
then for every (kge2)
[
rac{mathcal M_{m frac}}{mathcal M_{m full}}
le
n^{-(2k-2)eta+o(1)}.
	ag{8}
]

So a subpower ℓ2 copy norm forces a polynomial loss of the overlapping cycle moment.

---

## 4. Same obstruction in main's (m)-edge notation

For a graph with
[
m=|E|
]
and the extremal dense-cycle scale
[
#C_{2k}asymp (m/n)^{2k}
]
up to the usual fixed-(k) factors, (5) gives
[
rac{mathcal M_{m frac}}{mathcal M_{m full}}
lesssim
L,
rac{m}
{(m/n)^{2k}}
=
oxed{
L,rac{n^{2k}}{m^{2k-1}}.
}
	ag{9}
]

This is exactly the normalization loss isolated by main for an edge-disjoint packing, now with a general ℓ2 fractional edge capacity (L).

Thus replacing integral packing by fractional packing does not remove the exponent obstruction in the absence of extra structure.

---

## 5. Consequence for the long cross-word gate

The following universal target is false:
[
oxed{
sup_esum_{C
i e}|a_C|^2=M^{o(1)}
quad	ext{and}quad
sum_C|a_C|^2prod_{ein C}w_e
ge
M^{-o(1)}
sum_Cprod_{ein C}w_e.
}
]

A dense graph can force a fixed-power tradeoff between the two sides.

Therefore main's proposed exit D requires a **special private-necklace structural theorem** beyond generic cycle density; it cannot follow from weighted fractional matching alone.

---

## 6. What remains genuinely different

Two exits are not covered by this no-go.

### A. Exact-word concentration / orthogonal word structure

If the full cycle moment is carried by only (M^{o(1)}) exact cubic words, the fixed-word copy theorem may be summed without a large copy norm.

### B. Direct complete-overlap trace

If the entire overlapping cycle moment can be written directly as a Schatten/trace expression on the physical state space, the high incidence multiplicity may be absorbed algebraically rather than represented by a copy map.

This is not a fractional packing and is not constrained by (2) in the same way.

---

## 7. Verifier verdict

**NO-GO**

Generic ℓ2 fractional cycle packing does not preserve the full overlapping weighted (2k)-cycle moment at subpower loss.

**LIVE**

Exploit exact-word concentration or prove a direct overlapping-cycle operator trace using the actual private-necklace structure.
