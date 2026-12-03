# C08 checkpoint — weighted six-state prefix dichotomy for the return theta

**Status: PROVED weighted active-prefix reduction on the nondegenerate (D_c
e0) branch. Scalar eighth remains OPEN.**

C01's weighted (B_h) theorem removes the weighted/unweighted mismatch
**after** a common first-return colour/order has been selected.

The remaining gap was the preceding prefix-tree step: an unweighted large
family of distinct jets need not imply that one fixed-order branch carries
much of an arbitrary reciprocal-row (ell^2) mass.

The normalized six-state
[
mathfrak S=(C,E,Z,X,Y,T)
]
reduces this problem to six genuine physical levels.

This checkpoint proves an exact weighted dichotomy.

Let (mathcal A) be a family of physical common-boundary arms on the
nondegenerate hard theta, all with one fixed source root/boundary state.
Give each arm an arbitrary nonnegative mass
[
omega(a)ge0.
]
Put
[
W=sum_{ainmathcal A}omega(a).
]

Group arms by the complete normalized state
[
mathfrak S(a)inmathbf F_p^6.
]

For any real (Rge2), exactly one of the following useful alternatives
holds.

### Concentrated full-state branch
There is one complete six-state cell (s) with
[
oxed{
W_s
:=
sum_{mathfrak S(a)=s}omega(a)
>
W R^{-6}.
}
	ag{1}
]

### Broad fixed-order branch
There is a prefix node at one of the six active orders
[
2,5,8,10,11,13
]
with mass
[
oxed{
W_{m node}>W R^{-5},
}
	ag{2}
]
whose next active coordinate has at least
[
oxed{R}
	ag{3}
]
distinct child values, and every child carries at most
[
oxed{
W_{m node}/R.
}
	ag{4}
]

All arms below different children have the same lower normalized
coordinates and first differ at that one active order.

Thus the broad branch is already a **weighted fixed-order return family**,
which is exactly the input needed for the later weighted (B_h)/Sidon
partition.

---

## 1. Six-level state tree

Use the exact active coordinate order
[
C, E, Z, X, Y, T.
	ag{5}
]

By the triangular (J_{13}leftrightarrowmathfrak S) theorem, the first
different coordinate in (5) is equivalent to the first different Laurent
order
[
2, 5, 8, 10, 11, 13.
	ag{6}
]

Construct the rooted tree whose depth-(j) nodes are the prefixes of length
(j) in (5).

Give every node the total mass of its descendant arms.

---

## 2. Greedy heavy-child path

Start at the root, of mass (W).

At each node, choose one child of maximal mass.

Suppose that at every one of the six levels the chosen child has mass
strictly larger than
[
rac1R
]
times its parent.

After six steps one reaches a complete six-state cell of mass
[
>
W R^{-6}.
]

This is the concentrated branch (1).

Therefore, if (1) fails, then along the greedy path there is a **first**
node (v) for which the heaviest child has mass at most
[
W(v)/R.
	ag{7}
]

---

## 3. The first failed heavy step is broad and still heavy

Suppose (v) occurs after (j-1) successful heavy steps.

Every preceding greedy step retained more than a factor (R^{-1}), so
[
W(v)
>
W R^{-(j-1)}.
]

Since
[
jle6,
]
[
oxed{
W(v)>W R^{-5}.
}
	ag{8}
]

By (7), every child of (v) has mass at most
[
W(v)/R.
]

Since the children sum to (W(v)), there must be at least (R) nonzero
children.

Thus (v) satisfies (2)--(4).

Its depth determines one fixed active order in (6).  All arms in (v)
share the lower normalized coordinates.  Two arms in different children
have distinct current coordinate, hence their relative return has exactly
that first nonzero order.

This proves the dichotomy.

---

## 4. Insert the physical full-state fibre

The order-13 decoder plus normalized-state equivalence gives, for a fixed
source root,
[
oxed{
#{a:mathfrak S(a)=s}
le M^{o(1)}.
}
	ag{9}
]

Suppose moreover every individual arm has physical mass at most
[
omega(a)leeta.
]

Then every complete state cell satisfies
[
oxed{
W_sle M^{o(1)}eta.
}
	ag{10}
]

Therefore the concentrated alternative (1) is impossible whenever
[
oxed{
W R^{-6}
>
M^{o(1)}eta.
}
	ag{11}
]

Equivalently, if
[
W/eta=n^{	heta-o(1)}
]
for some fixed (	heta>0), one may choose
[
R=n^{	heta/6-o(1)}
]
and force the broad fixed-order branch.

The forced node then has
[
R=n^{	heta/6-o(1)}
]
distinct return colours and mass
[
oxed{
W_{m node}
>
W,n^{-5	heta/6-o(1)}.
}
	ag{12}
]

This is the exact weighted cost of reaching one active return order from a
heavy physical theta using only the full-state fibre cap.

---

## 5. Interface to the weighted B_h theorem

Inside the broad node, let the distinct next-coordinate values be
[
a_1,ldots,a_N,
qquad Nge R.
]

For each colour define its child mass
[
Omega_i
=
sum_{substack{a	ext{ below }v\
	ext{next state coordinate}=a_i}}
omega(a).
]

Then
[
sum_iOmega_i=W_{m node},
qquad
Omega_ile W_{m node}/R.
]

C01's weighted (B_h) partition theorem applies directly to the colour set
with the nonnegative weights (Omega_i).

For (h=2), a directed-Sidon block retains at least
[
c,N^{-2/3}W_{m node}
]
of the node mass.

The present checkpoint supplies the previously missing input that the
**node itself** already has a quantified fraction of the original physical
mass.

No equal-weight assumption is used.

---

## 6. Why six active levels matter

The old raw tree had twelve coordinates
[
c_2,c_3,ldots,c_{13}.
]

Running the same weighted greedy argument there would produce

- full-cell threshold (W R^{-12});
- broad-node mass only (W R^{-11}).

The active-state compression improves these to
[
oxed{
R^{-6}quad	ext{and}quad R^{-5}.
}
]

Thus the formal return hierarchy has a direct quantitative payoff even
before any new spectral estimate is used.

---

## 7. What remains

This checkpoint does **not** by itself prove that the resulting
(B_h)-block is scalar-target scale.

The remaining work is now explicit:

1. insert the actual physical arm-mass cap (eta) supplied by the
   harmonic-row / reciprocal-row construction;
2. optimize (R) against the fixed-power excess exponent;
3. use the appropriate physical treatment for the selected active order:
   - (m=2): existing genuine voltage frequency;
   - (m=5): determinant-derived second voltage / fixed-edge book;
   - (m=8): Heisenberg central return;
   - (m=10): third additive voltage (X);
   - (m=11): central (Y);
   - (m=13): central (T).

The weighted prefix problem itself is no longer an unquantified step on
(D_c
e0).

No global `STATUS.md` or `HANDOFF.md` edit is made.
