# Adversarial verifier — Janzer good private cycles carry a constant fraction of the positive weighted Schatten moment on one dyadic heavy block

**Status:** proved the weighted private-to-complete ratio needed by the twisted
trace lower.

On the actual dyadic conflict-clean heavy graph used in the quantitative
private-cycle extraction, Janzer's bad-walk estimate removes at most half of
the closed-walk homomorphisms.  Since all edge weights in the block are
comparable within a factor two, the genuine simple induced/private cycles
carry a fixed (k)-dependent positive fraction of the complete weighted
closed-walk Schatten moment.

Thus in the notation of
`adversarial-verifier-private-principal-to-complete-twisted-trace.md`,
[
ho=W_{m priv}/W
]
may be taken (hogg_k1), not merely (n^{-o(1)}).

---

## 1. Dyadic conflict-clean graph

Fix one heavy exact level and one dyadic reciprocal-row block.

After the simple-edge and conflict-colouring preparation, every retained edge
has weight
[
wle b_e<2w.
	ag{1}
]

Apply the minimum-degree splitting from the quantitative cycle theorem.
Every split edge is in bijection with one original physical edge and keeps
the same weight.

Let (H) be the number of labelled alternating (2k)-cycle homomorphisms
in the split graph.

The adjacency spectral argument gives
[
Hgg_k D^{2k}.
]

When
[
Dge C_k n^{1/k},
]
Janzer's estimate gives
[
oxed{
H_{m bad}le H/2.
}
	ag{2}
]

Hence
[
oxed{
H_{m good}ge H/2.
}
	ag{3}
]

Every good walk projects injectively to a simple original cycle with all
physical root/label conflicts removed.

These are exactly the genuine private/rainbow cycles used by the positive
long extraction.

---

## 2. Complete positive weighted trace on the split graph

Let
[
W_{m walk}
]
be the complete weighted alternating closed-walk moment:
[
W_{m walk}
=
sum_{	ext{closed }2k	ext{-walks}}
prod_{ein C}b_e.
]

By the positive edge-state Schatten identity,
[
W_{m walk}
=
operatorname{tr}(P_RP_L)^k
]
on the split graph.

Since every edge weight is (<2w),
[
oxed{
W_{m walk}
le
(2w)^{2k}H.
}
	ag{4}
]

---

## 3. Weighted good/private cycle moment

Let
[
W_{m priv}
=
sum_{	ext{good private cycles}}
prod_{ein C}b_e.
]

Every good cycle uses (2k) edges of weight at least (w), so by (3)
[
W_{m priv}
ge
w^{2k}H_{m good}
ge
rac12w^{2k}H.
	ag{5}
]

Combining (4)--(5),
[
oxed{
rac{W_{m priv}}{W_{m walk}}
ge
2^{-(2k+1)}.
}
	ag{6}
]

Thus one may take
[
oxed{
hoge c_k:=2^{-(2k+1)}.
}
	ag{7}
]

The precise constant is irrelevant; the key point is that it is independent
of (n,M,p).

---

## 4. No hidden multiplicity from the split graph

Projection of a good split walk to the original physical graph is injective
for ordered walks because each original edge has exactly one split lift.

Therefore (5) is a genuine lower for distinct ordered private physical cycles,
not a homomorphism multiplicity counted many times.

Cyclic rotation/orientation conventions cost only another fixed
(O_k(1)) factor if one fixes a canonical starting shore.

So (7) survives every standard bounded role/orientation refinement.

---

## 5. Consequence for the nonprincipal twisted trace threshold

The private-to-complete Fourier bridge requires
[
sigmaho^2>rac1{p-1},
]
where (sigma) is the weighted density of private cycle pairs satisfying the
all-cell principal condition.

Using (7), it is enough that
[
oxed{
sigma
>
rac{2^{4k+2}}{p-1}.
}
	ag{8}
]

For fixed (k) and root-scale
[
pasymp n,
]
this is simply
[
oxed{
sigmagg_k n^{-1}.
}
	ag{9}
]

So there is no extra polynomial leakage from enlarging the private cycle
family to the complete positive Schatten trace.

The only remaining lower-side question is whether the actual residual
all-cell principal pair density beats its random (1/(p-1)) scale by the
needed fixed constant/fixed power.

---

## 6. Verifier verdict

**PROVED**

On every heavy dyadic block where the quantitative private-cycle theorem is
invoked,
[
W_{m priv}gg_k W_{m walk}.
]

Therefore the direct twisted-trace route does not lose a power when replacing
the private simple-cycle source by the complete closed-walk family.
