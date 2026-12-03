# General private necklaces: every turn is a two-book hollow corner

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED exact local interface for every (2\ell), (\ell\ge3). The global code budget remains OPEN.

This note keeps the exact objects from the original induced-necklace
reduction and the endpoint-private long-cycle branch.  Its purpose is to put
the missing-corner condition and the two rooted-book conditions into one
local arithmetic object.

## 1. A true induced turn is an L with a globally missing fourth corner

Write the normalized cross mark at row (i), column (j) as

[
c_{ij}=t-X_i+Y_j=z-h_i+g_j .
]

For one diagonal cycle edge put

[
c_i:=c_{ii}=t-X_i+Y_i.
]

Let the consecutive true shore secants be

[
H_i:=X_{i+1}-X_i=P(a_{i+1})-P(a_i),
]

[
G_i:=Y_i-Y_{i-1}=P(b_i)-P(b_{i-1}).
]

Then the three adjacent cycle marks are exactly

[
c_i,qquad c_i-H_i,qquad c_i-G_i,                       	ag{1}
]

because they correspond respectively to

[
X_iY_i,qquad X_{i+1}Y_i,qquad X_iY_{i-1}.
]

The fourth cross mark is

[
c_i-H_i-G_i=t-X_{i+1}+Y_{i-1}.                           	ag{2}
]

For (\ell\ge3), column (i-1) is neither of the two cycle columns
incident to row (i+1).  Therefore inducedness in the **full original**
difference graph gives

[
oxed{
c_i, c_i-H_i, c_i-G_i\in V,qquad
c_i-H_i-G_i\notin V .
}                                                        	ag{3}
]

The last mark is also nonzero by the original cross-grid preparation.  No
working-subgraph deletion is being reinterpreted as a hole.

For (\ell=2), the indices (i-1) and (i+1) coincide, so the fourth
position is again a cycle edge.  This is exactly why the short (C_4) branch
must remain separate.

## 2. The same center mark belongs to two genuine rooted proper books

Use the rooted proper book

[
\mathcal B(a',a)
]

from
`support-general-private-necklace-rooted-book-trace.md`: its marks (d)
satisfy

[
d=P(u)-P(v),qquad
d-{P(a')-P(a)}=P(u')-P(v')
]

with the two anchor roots and the four witness roots pairwise distinct.

On the endpoint-private necklace, the witnesses on the two edges through
(Y_i) are private from the anchor pair (a_i,a_{i+1}), hence

[
oxed{c_i\in\mathcal B(a_{i+1},a_i).}                 	ag{4}
]

Likewise the two edges through (X_i) use private witnesses away from
(b_{i-1},b_i), so

[
oxed{c_i\in\mathcal B(b_i,b_{i-1}).}                 	ag{5}
]

Thus every true long-necklace turn carries one **two-book hollow corner**:
the same actual integer mark lies in both rooted proper books, while its
double translate is genuinely absent from all original cubic differences.

Define the corresponding exact intersection set

[
\mathcal H(a',a;b',b)
:=
\left\{
c\in
\mathcal B(a',a)\cap\mathcal B(b',b):
c-H-G\notin V
\right\},                                               	ag{6}
]

where

[
H=P(a')-P(a),qquad G=P(b')-P(b).
]

Then every retained necklace satisfies

[
oxed{
c_i\in
\mathcal H(a_{i+1},a_i;b_i,b_{i-1})
}
                                                               	ag{7}
]

at all (\ell) turns.

## 3. Exact reconstruction from the two root rosters and one hollow center

If both actual root rosters

[
(a_0,\ldots,a_{\ell-1}),qquad
(b_0,\ldots,b_{\ell-1})
]

are fixed, they determine every (h_i) and (g_i).  One mark

[
c_0=z
]

then determines every cross mark by

[
c_{ij}=c_0-h_i+g_j.                                      	ag{8}
]

Hence it determines the complete normalized code.

Consequently, after choosing canonical private lifts,

[
\boxed{
\mathcal I^{\rm priv}_\ell(U)
\le
C_\ell
\sum_{\mathbf a,\mathbf b}
\left|
\mathcal H(a_1,a_0;b_0,b_{\ell-1})
\right|.
}
                                                               	ag{9}
]

This bound is intentionally not claimed to be target-scale: the apparent
(n^{2\ell}) roster freedom is real in the sparse hard regime.  Equation
(9) is instead the exact local place where the roster freedom, both rooted
books, and a genuine missing corner meet.

## 4. Weighted aggregate identity and why a naive hollow-corner count is circular

Let (r(v)) be the original ordered nonzero difference multiplicity and put

[
A_c:=\sum_H r(H)\,1_V(c-H).                            	ag{10}
]

For a fixed actual root (a), summing over the other root simply contributes
the corresponding (r(H)); therefore the number of rooted anchor pairs
whose unweighted book can contain a given (c) is at most (A_c).

Since (1_V(x)\le r(x)),

[
A_c
\le
\sum_Hr(H)r(c-H)
=R_c.                                                     	ag{11}
]

It follows that the total number of four-anchor / center configurations
satisfying the three represented corners, even **before** imposing
properness and the missing fourth corner, obeys

[
\boxed{
\sum_{a',a,b',b}
\#\{c:c,c-H,c-G\in V\}
\le
\sum_c A_c^2
\le
\sum_cR_c^2.
}
                                                               	ag{12}
]

This is a useful audit.  A proposed proof that merely replaces every long
necklace by one unweighted hollow L and then invokes (12) has made no
progress: its right-hand side is the original unresolved scalar energy.

Therefore the missing condition

[
c-H-G\notin V                                             	ag{13}
]

or the compatibility of **several** consecutive hollow turns must be used
quantitatively.  The local three-corner incidence alone is not a fifth-scale
terminal.

## 5. Compatibility of consecutive turns is exact, not probabilistic

The center marks themselves obey

[
c_{i+1}
=t-X_{i+1}+Y_{i+1}
=c_i-H_i+G_{i+1}.                                        	ag{14}
]

Thus a necklace is a cyclic walk through the hollow intersections (6) with
the deterministic transition (14).  Given (c_0) and the two shore secant
streams, every later center is fixed; there is no independent choice of one
book-intersection mark at each turn.

This is the correct next object to count:

[
\boxed{
c_i\in\mathcal H(a_{i+1},a_i;b_i,b_{i-1}),qquad
c_{i+1}=c_i-H_i+G_{i+1}
}
                                                               	ag{15}
]

around the whole cycle.

It retains, simultaneously:

- the actual integer root rosters;
- the actual endpoint-private difference witnesses;
- all full-support missing corners;
- both common translated rosters;
- and, through the rooted-book domination
  (B_{a',a}\le R_{P(a')-P(a)}), the original scalar weights.

## 6. Successor

There are now two non-equivalent regimes.

1. **High (U) / high-book regime.**  Use the two-shore cyclic-product
   reduction from the rooted-book trace together with (15).  The desired
   gain must come from incompatibility between many high rooted-book
   alternatives and the missing double translates.
2. **Lower hard dyads.**  When
   (K_\ell(U)=n^{3-\ell}(U/n)^{2\ell-2}<1), the pure book-product
   pruning is vacuous because every used book has integer size at least one.
   Here the genuine finite-group raw-moment word from
   `support-general-private-necklace-a02-turn-and-moment-word.md`
   is the stronger retained structure.

A useful next theorem would therefore be a **hollow two-book transition
bound**: after fixing the incoming rooted anchor pairs and one physical
center, show that the number of compatible outgoing rooted pairs satisfying
(13)--(15) is smaller than the unrestricted graph degree by a fixed power,
or else force a paid short private rectangle / coherent switched scalar.

No such transition saving is asserted here.
