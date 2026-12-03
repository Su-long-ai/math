# General private necklaces: exact derivative scalar-convolution ledger

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED weighted reduction and a sharp no-go boundary. The unrestricted code budget remains OPEN.

This note combines the cyclic hole derivative
[
delta_i=H_{i+1}-G_i
]
with the **original** scalar autocorrelation weights
[
R_delta=sum_x r(x)r(x-delta).
]
It gives a second exact upper for the same derivative word.  Unlike the
root-roster compression, this one prices each derivative by the real number
of original root-secant pairs that realize it.

The two bounds can be taken pointwise by a minimum.

## 1. Original secant representations attached to one derivative

Keep the actual private necklace notation
[
H_i=P(a_{i+1})-P(a_i),qquad
G_i=P(b_i)-P(b_{i-1}),
]
and
[
delta_i=H_{i+1}-G_i.
	ag{1}
]

Let
[
r(v)
=
#{(x,y)in A^2:P(x)-P(y)=v},
qquad v
e0,
]
with (r(0)=0).  The original scalar weight can be written exactly as
[
oxed{
R_delta
=
sum_H r(H)r(H-delta).
}
	ag{2}
]
This is the same (R)-weight used by the scalar reduction.

For a fixed exact (delta_i), the actual ordered root pair
[
(a_{i+2},a_{i+1})
]
is one of the (r(H_{i+1})) representations of (H_{i+1}), while
[
(b_i,b_{i-1})
]
is one of the (r(G_i)) representations of
[
G_i=H_{i+1}-delta_i.
]
Therefore, after forgetting the compatibility with neighbouring shore edges,
the number of possible ordered root-pair choices at position (i) is at most
[
oxed{R_{delta_i}.}
	ag{3}
]

Forgetting that adjacent secants must share their physical shore roots only
enlarges the count, so the product of the factors (3) is a legal upper.

## 2. Exact weighted zero-sum upper

Use the same canonical actual shore lifts as in the cyclic derivative
compression note.

Fix one derivative word
[
oldsymboldelta
=
(delta_0,ldots,delta_{ell-1})
]
with
[
sum_idelta_i=0.
	ag{4}
]
Choose independently, for every (i),

- one ordered actual root pair representing (H_{i+1});
- one ordered actual root pair representing
  (G_i=H_{i+1}-delta_i).

By (2), the total number of such independent choices is at most
[
prod_iR_{delta_i}.
	ag{5}
]
Every genuine root roster occurring in a private necklace is one of these
choices.  The compatibility conditions that consecutive pairs share the
correct (a)- or (b)-root only delete tuples.

Once the numerical (H)- and (G)-streams are known, the normalized
(h)- and (g)-rosters are fixed.  One represented center
[
z=d_0in V
]
then fixes the whole normalized code, and
[
|V|le n^2.
	ag{6}
]

Hence for any exact derivative set (mathcal D),
[
oxed{
mathcal I_{ell,mathcal D}^{m priv}(U)
le
n^2
sum_{substack{
delta_0,ldots,delta_{ell-1}inmathcal D\
delta_0+cdots+delta_{ell-1}=0}}
prod_{i=0}^{ell-1}R_{delta_i}.
}
	ag{7}
]
No divisor-model weight has replaced the original scalar weights.

The hard condition (R_tasymp U), endpoint privacy, all genuine cycle-edge
representations and all full-support holes only reduce the left side.

## 3. Pointwise minimum with the actual-root-roster encoding

For the same fixed derivative word, the cyclic compression note gives the
independent upper
[
#{	ext{codes with this }oldsymboldelta}
le n^{ell+2},
	ag{8}
]
because one canonical actual (X)-root roster has at most (n^ell)
choices and (z) has at most (n^2).

Combining (5)--(8) before summing over derivative words yields
[
oxed{
mathcal I_{ell,mathcal D}^{m priv}(U)
le
n^2
sum_{substack{
oldsymboldeltainmathcal D^ell\
sum_idelta_i=0}}
min!left(
n^ell,,
prod_iR_{delta_i}
ight).
}
	ag{9}
]

Thus the broad derivative residual has two genuinely different escape
mechanisms:

1. many exact zero-sum derivative words; and
2. large products of the **original** scalar weights along those words.

A proof may exploit either one; it need not pay both by the same estimate.

## 4. The unrestricted scalar-convolution form

If the derivative restriction is removed from (7), the weighted sum is the
zero coefficient of the (ell)-fold additive convolution of (R):
[
oxed{
sum_{delta_0+cdots+delta_{ell-1}=0}
prod_iR_{delta_i}
=
(R^{*ell})(0).
}
	ag{10}
]

There is an exact Fourier interpretation.  Put
[
S(alpha)=sum_{ain A}e(alpha P(a)).
]
Since
[
widehat r(alpha)=|S(alpha)|^2
]
and
[
R=r*widetilde r,
]
we have
[
widehat R(alpha)=|S(alpha)|^4.
	ag{11}
]
Therefore
[
oxed{
(R^{*ell})(0)
=
int_{mathbb T}|S(alpha)|^{4ell},dalpha.
}
	ag{12}
]

This identity is useful as an audit: after all shore-root compatibility,
translated-roster geometry and missing corners are discarded, the derivative
weight problem is exactly a **one-phase cubic (4ell)-moment**.

## 5. Why the pure scalar-convolution route is not the desired closure

Equation (12) does not retain:

- the two actual cyclic root rosters;
- the simultaneous high rooted-book products;
- the hollow conditions
  [
  c_i-H_i-G_i
otin V;
  ]
- the deterministic center transitions;
- endpoint-private witness placement.

Consequently a proof that applies a generic upper to (12) and stops has
thrown away the new structure.  At the relevant critical ranges, the
one-phase cubic moment is much larger than
[
n^3(U/n)^{2ell-2}
]
for the long branch.

So (7) is a **ledger**, not a terminal.

The useful form is the truncated/minimum expression (9), where the physical
high-book/hollow information can still be inserted before summing the
derivative words.

## 6. A precise surviving inverse statement

Let (mathcal F) be any surviving private-code family after the already-paid
book-light and compressed-small-derivative sectors are removed.

For every derivative word used by (mathcal F), define
[
W(oldsymboldelta)
=
prod_iR_{delta_i}.
]
Then (9) shows that a super-budget family cannot be explained simultaneously
by

- a small exact zero-sum derivative family; and
- uniformly small scalar products (W(oldsymboldelta)).

Equivalently, after dyadic pigeonholing, any genuine excess produces a
subfamily with a common derivative-weight scale
[
W(oldsymboldelta)asymp W
]
and enough distinct exact zero-sum words that
[
n^2
sum_{oldsymboldelta}
min(n^ell,W)
]
is itself super-budget.

This is the correct point to combine with the two-shore high-book product,
rather than replacing (R_{delta_i}) by a new abstract weight.

## 7. Successor

The next useful theorem should be a **restricted convolution / cycle
compatibility saving**:

> On zero-sum derivative words
> [
> delta_i=H_{i+1}-G_i
> ]
> for which both physical shore cycles have high rooted-book products and
> every turn is a genuine hollow two-book corner, prove a power saving over
> the unrestricted convolution ledger (7), or force a paid short private
> rectangle / bounded-degree characteristic-zero carrier.

The key point is that (12) identifies exactly what must *not* be forgotten:
without the physical root-cycle compatibility and holes, the problem reduces
to an already-too-large one-dimensional cubic moment.
