# C08 checkpoint — the D_c=0 branch has an exact mu_3 grading and only six active J17 coordinates

**Status: PROVED exact pure-cube/degenerate grading and six-state prefix compression. Scalar eighth remains OPEN only at physical/operator placement.**

The nondegenerate branch
[
D_c=3ac-b^2
e0
]
now has an exact six-state compression through order 13.

The special branch
[
D_c=0
]
had retained the older order-17 decoder and a raw 16-level prefix tree.

This checkpoint closes that formal gap.

For (D_c=0), every all-unity B04 edge germ and every finite physical
composition/inverse is exactly (mu_3)-equivariant:
[
oxed{
F(zeta W)=zeta F(W)
qquad
(zeta^3=1).
}
	ag{1}
]

Therefore its Laurent expansion
[
F(W)
=
W+sum_{mge2}c_mW^{-m}
]
satisfies
[
oxed{
c_m=0
quad	ext{unless}quad
mequiv2pmod3.
}
	ag{2}
]

Through order 17 the only active coordinates are exactly
[
oxed{
c_2, c_5, c_8, c_{11}, c_{14}, c_{17}.
}
	ag{3}
]

The existing (D_c=0) order-17 decoder already has full rank in precisely
these six coordinates.  Hence the full raw prefix (J_{17}) is equivalent
to the six-state
[
oxed{
mathfrak S_0=(c_2,c_5,c_8,c_{11},c_{14},c_{17}).
}
	ag{4}
]

Consequences:

1. an unweighted (L=n^{gamma-o(1)}) germ-rainbow theta contains a
   fixed-first-order subtheta of size
   [
   oxed{n^{gamma/6-o(1)}}
   ]
   rather than the old (n^{gamma/16-o(1)});

2. inside a genuine fixed-total-voltage (H_*), fixed-edge book,
   (c_2) is constant, so only five active coordinates remain and a
   weighted book of mass (n^{ho-o(1)}) forces a fixed-order fan of
   mass and colour count
   [
   oxed{n^{ho/5-o(1)}}.
   ]

Thus the weighted fixed-order extraction exponent (ho/5) is now
uniform across both (D_c
e0) and (D_c=0).

---

## 1. The D_c=0 edge equation

For one all-unity edge the exact Laurent increment
[
Delta(W)=F(W)-W
]
satisfies
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D_c)Delta
=
3K.
]

At
[
D_c=0
]
this is
[
oxed{
A_2Delta^3
+3A_1WDelta^2
+3BW^2Delta
=
3K.
}
	ag{5}
]

There is a unique formal solution with
[
Delta(W)=O(W^{-2}).
]

---

## 2. Exact mu_3 equivariance of one edge

Work temporarily over an algebraic closure and let
[
zeta^3=1.
]

If (Delta(W)) solves (5), then put
[
widetildeDelta(W)
=
zetaDelta(W/zeta).
]

Equivalently, evaluate (5) at ((zeta W,zetaDelta)).

Every term is unchanged because
[
(zetaDelta)^3=Delta^3,
]
[
(zeta W)(zetaDelta)^2
=
zeta^3WDelta^2
=
WDelta^2,
]
and
[
(zeta W)^2(zetaDelta)
=
zeta^3W^2Delta
=
W^2Delta.
]

Thus (zetaDelta(W)) is the unique (O(W^{-2})) solution at input
(zeta W). Hence
[
oxed{
Delta(zeta W)=zetaDelta(W),
}
	ag{6}
]
so
[
oxed{
F(zeta W)=zeta F(W).
}
	ag{7}
]

Although the retained primes satisfy (pequiv2pmod3), so a nontrivial
(zeta) need not lie in the base residue field, the argument is an
identity after scalar extension.  Coefficient vanishing over the extension
descends to the base field.

---

## 3. Laurent support is 2 mod 3

Expand
[
Delta(W)=sum_{mge2}c_mW^{-m}.
]

Equation (6) gives
[
sum_m c_mzeta^{-m}W^{-m}
=
zetasum_m c_mW^{-m}.
]

For a primitive cube root (zeta), if (c_m
e0), then
[
zeta^{-m}=zeta,
]
so
[
zeta^{m+1}=1.
]

Therefore
[
m+1equiv0pmod3,
]
or
[
oxed{
mequiv2pmod3.
}
	ag{8}
]

This proves (2) for one edge.

---

## 4. Composition and inversion preserve the grading

If
[
F(zeta W)=zeta F(W),
qquad
G(zeta W)=zeta G(W),
]
then
[
(Fcirc G)(zeta W)
=
F(zeta G(W))
=
zeta F(G(W)).
]

Thus composition preserves (mu_3)-equivariance.

Likewise, from
[
F(zeta W)=zeta F(W)
]
one gets
[
F^{-1}(zeta W)=zeta F^{-1}(W).
]

Therefore every finite physical path word built from all-unity edges and
inverse traversals satisfies (1), and hence (2).

No path-length or alternating-sign assumption is needed for the grading
itself.

---

## 5. Exact active J17 coordinates

Through order 17, the integers (mge2) satisfying
[
mequiv2pmod3
]
are exactly
[
2,5,8,11,14,17.
]

Thus
[
oxed{
J_{17}
=
(c_2,0,0,c_5,0,0,c_8,0,0,c_{11},0,0,c_{14},0,0,c_{17}).
}
	ag{9}
]

So fixing the six active values (3) is literally equivalent to fixing the
complete (J_{17}) prefix.

---

## 6. Physical fibre

The existing special-branch decoder proves that after the standard
bounded-degree avoidance thinning,

> fixed source graph root + fixed (J_{17}) has only (M^{o(1)})
> physical alternating three-edge paths.

By (9),
[
oxed{
	ext{fixed source}
+
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
Longrightarrow
M^{o(1)}
	ext{ physical paths}.
}
	ag{10}
]

So the six active raw coefficients are a legitimate deterministic full
path state on (D_c=0).

---

## 7. Six-level unweighted prefix tree

Take (L) distinct (J_{17})-states.

Since the passive coordinates vanish identically, build the prefix tree only
in
[
c_2,c_5,c_8,c_{11},c_{14},c_{17}.
]

If every node had fewer than (L^{1/6}) children, the tree would have fewer
than (L) leaves.

Therefore some node has at least
[
L^{1/6}
]
children.

Taking one arm from each child gives one common first differing order
[
min{2,5,8,11,14,17}
]
and pairwise distinct (c_m)-values.

Hence
[
oxed{
L=n^{gamma-o(1)}
Longrightarrow
L_{m fixed order}
ge
n^{gamma/6-o(1)}.
}
	ag{11}
]

---

## 8. Fixed-H fixed-edge weighted book

Now suppose the return book already lies on one genuine fixed total
first-voltage value (H_*) and one fixed closing edge (e_*).

The first path coordinate
[
c_2
]
is additive and is determined by
[
H_*-arepsilon c_2(e_*).
]

Therefore all book prefixes have one common (c_2).

The remaining full state has only five coordinates
[
oxed{
c_5,c_8,c_{11},c_{14},c_{17}.
}
	ag{12}
]

Each book word has physical weight at most one, and every full five-state
cell has (M^{o(1)}) physical paths by (10).

The same weighted heavy-child argument as in the nondegenerate branch gives:

if
[
L(e_*)ge n^{ho-o(1)},
]
then the concentrated full-state alternative is impossible at threshold
[
R=n^{ho/5-arepsilon},
]
and there is a broad fixed-order node with

[
oxed{
N_{m colours}ge n^{ho/5-o(1)}
}
	ag{13}
]
and
[
oxed{
W_{m node}ge n^{ho/5-o(1)}.
}
	ag{14}
]

The selected order belongs to
[
oxed{
min{5,8,11,14,17}.
}
	ag{15}
]

---

## 9. Uniform extraction ledger across D_c branches

The return-prefix extraction is now:

### Nondegenerate branch (D_c
e0)
Active state
[
(C,E,Z,X,Y,T),
]
first orders
[
2,5,8,10,11,13.
]

### Special branch (D_c=0)
Active state
[
(c_2,c_5,c_8,c_{11},c_{14},c_{17}),
]
first orders
[
2,5,8,11,14,17.
]

In both cases:

- six active coordinates for an arbitrary theta;
- five active coordinates after fixing total first voltage and the closing
  edge;
- fixed full state has (M^{o(1)}) physical fibre;
- high-load fixed-H book exponent is (ho/5).

So there is no remaining 12/16-level passive-prefix loss in either branch.

---

## 10. What remains on D_c=0

This checkpoint classifies the **support grading**, not the normalized
group laws at orders 11,14,17.

For fixed-first-order (B_h) extraction that is enough: on a filtered
tangent-to-identity quotient, the first nonzero Laurent coefficient is
additive.

If later operator work needs a physical normalized path coordinate for
(c_{14}) or (c_{17}), that requires a separate group-law
identification.

No new projector is introduced here.

No global `STATUS.md` or `HANDOFF.md` edit is made.
