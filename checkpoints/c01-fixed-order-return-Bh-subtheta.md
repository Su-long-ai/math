# C01 checkpoint — fixed-order theta admits polynomial B_h thinning, excluding every bounded-length return identity

**Status: PROVED combinatorial/formal-group strengthening of the fixed-order return fan. Scalar eighth remains OPEN.**

C01 checkpoint `8759ee5` extracts a directed-Sidon subtheta from C08 checkpoint 38.  The same idea extends to every fixed bounded return length.

Let
[
mathcal T={F_i}
]
be C08 checkpoint 38's common-boundary theta.  For one fixed
[
2le mle17
]
all arms have the same Laurent coefficients below order (m), while
[
a_i:=c_m(F_i)
]
are pairwise distinct.  Its size is
[
L=n^{gamma/16-o(1)}.
]

Fix any integer
[
hge2
]
independent of (n).  Then there is a subtheta
[
mathcal S_hsubsetmathcal T
]
with
[
oxed{
|mathcal S_h|
ge
L^{1/(2h-1)}/O_h(1)
=
n^{gamma/[16(2h-1)]-o(1)}
}
	ag{1}
]
such that every additive relation
[
a_{i_1}+cdots+a_{i_h}
=
a_{j_1}+cdots+a_{j_h}
	ag{2}
]
inside (mathcal S_h) is trivial at the multiset level:
[
oxed{
{i_1,ldots,i_h}_{m mult}
=
{j_1,ldots,j_h}_{m mult}.
}
	ag{3}
]

More generally the same conclusion holds for relations with at most (h)
terms on each side after padding by a fixed dummy term; equivalently every
reduced signed relation of total length at most (2h) is nonzero.

Because the order-(m) coefficient is additive on the filtered
tangent-to-identity quotient, (3) implies:

> every reduced alternating composition of at most (2h) selected arm
> germs has a nonzero order-(m) Laurent coefficient.

Hence no nontrivial exact return identity of bounded length (2h) survives
on (mathcal S_h).

This turns the branch-B obstruction from "possibly coherent bounded-length
return identities" into a genuinely long-range/signed problem.

---

## 1. Additivity of the first active return coordinate

For
[
F(W)=W+sum_{jge2}c_j(F)W^{-j}
]
write
[
mathcal G_{ge m}
=
{F:c_2(F)=cdots=c_{m-1}(F)=0}.
]

As in checkpoint `8759ee5`,
[
c_m(Fcirc G)=c_m(F)+c_m(G),
qquad
c_m(F^{-1})=-c_m(F)
	ag{4}
]
for
[
F,Ginmathcal G_{ge m}.
]

All checkpoint-38 arms share the same lower prefix.  Fix one reference arm
(F_0) and put
[
R_i=F_0^{-1}circ F_i.
]
Then
[
R_iinmathcal G_{ge m},
qquad
c_m(R_i)=a_i-a_0.
	ag{5}
]

For an arbitrary signed word
[
mathcal W
=
R_{i_1}^{arepsilon_1}
circcdotscirc
R_{i_s}^{arepsilon_s},
qquad
arepsilon_
uin{pm1},
]
equation (4) gives
[
oxed{
c_m(mathcal W)
=
sum_{
u=1}^sarepsilon_
u(a_{i_
u}-a_0).
}
	ag{6}
]

Whenever
[
sum_
uarepsilon_
u=0,
]
the anchor (a_0) cancels and
[
c_m(mathcal W)
=
sum_
uarepsilon_
u a_{i_
u}.
	ag{7}
]

Every closed alternating theta word has exactly this balanced-sign form.

---

## 2. Greedy B_h extraction in (mathbf F_p)

Let
[
A={a_i:iinmathcal T}subsetmathbf F_p,
qquad
|A|=L.
]

The first-prime pool has
[
p=n^{2+o(1)}.
]
Since (h) is fixed, for all sufficiently large (n),
[
p>h,
]
so every nonzero integer
[
1le |q|le h
]
is invertible modulo (p).

We greedily construct
[
B_k={b_1,ldots,b_k}subset A
]
with no nontrivial equal (h)-term sums.

Assume (B_k) already has that property and consider adding
[
xin Asetminus B_k.
]

If adding (x) creates a first nontrivial relation, collect all occurrences
of (x) on the two sides.  After cancellation it has the form
[
q x
=
sum_{
u=1}^{r}epsilon_
u b_{j_
u},
	ag{8}
]
where

- (1le |q|le h);
- (epsilon_
uin{pm1,ldots,pm h});
- the total number of old entries used, counting multiplicity, is at most
  [
  2h-1.
  ]

For one fixed combinatorial pattern and one ordered choice of those old
entries, (8) determines **at most one** value of (x), because (q) is
invertible modulo (p).

The number of combinatorial patterns depends only on (h).  Therefore the
number of forbidden (x)-values is at most
[
C_h k^{2h-1}
	ag{9}
]
for an absolute constant (C_h).

Hence the greedy process continues whenever
[
C_h k^{2h-1}+k<L.
]

Thus
[
oxed{
kge c_hL^{1/(2h-1)}
}
	ag{10}
]
for some fixed (c_h>0).

The resulting set (B) satisfies
[
oxed{
b_{i_1}+cdots+b_{i_h}
=
b_{j_1}+cdots+b_{j_h}
Longrightarrow
{i_1,ldots,i_h}_{m mult}
=
{j_1,ldots,j_h}_{m mult}.
}
	ag{11}
]

This is a deterministic (B_h)-type subset theorem at the exponent needed
here.  No ambient sum-product theorem is used.

---

## 3. Pullback to a physical subtheta

Retain the arms whose order-(m) coefficients lie in (B).  Denote them
by
[
mathcal S_h.
]

By (10),
[
|mathcal S_h|
ge
n^{gamma/[16(2h-1)]-o(1)}.
]

All checkpoint-38 physical properties survive:

- one common ordered graph boundary;
- pairwise internal-root privacy;
- one common exact alternating-level pattern;
- one common Laurent prefix below order (m).

Consider any balanced signed word in selected arms
[
mathcal W
=
F_{i_1}^{epsilon_1}
circcdotscirc
F_{i_s}^{epsilon_s},
qquad
sle2h,
qquad
sum_{
u=1}^sepsilon_
u=0.
	ag{12}
]

Cancel any identical arm appearing once with each sign.  If the word is
still nonempty, its order-(m) coefficient is a nontrivial signed relation
among at most (h) selected (a_i)'s on each side.

Pad the shorter side, if necessary, by the same selected coefficient on both
sides.  Equation (11) then forbids equality.

Therefore
[
oxed{
mathcal W 	ext{reduced and nonempty}
Longrightarrow
c_m(mathcal W)
e0.
}
	ag{13}
]

In particular
[
oxed{
mathcal W
emathrm{id}
}
	ag{14}
]
as an exact formal return germ.

---

## 4. Consequence for bounded physical theta cycles

Any physical closed word obtained by alternating between the two common
boundary roots and using at most (2h) selected arms produces a balanced
signed composition of the corresponding arm germs.

After immediate backtracking / identical-arm cancellations are removed, a
nontrivial word is reduced in the sense of Section 3.

Hence every such nontrivial closed word has
[
c_m
e0
]
and therefore cannot have exact identity return.

Thus
[
oxed{
	ext{all exact-return identities of length }le2h
	ext{ on }mathcal S_h
	ext{ are the trivial cancellation identities.}
}
	ag{15}
]

Since (h) is any fixed integer, this may be matched to any fixed cycle
length chosen elsewhere in the Janzer/trace argument, at only a fixed-power
loss in the theta exponent.

---

## 5. Quantitative relation to checkpoint 8759ee5

For
[
h=2,
]
(10) gives
[
|mathcal S_2|
ge
L^{1/3}/O(1),
]
which recovers the directed-Sidon scale
[
n^{gamma/48-o(1)}
]
from checkpoint `8759ee5`.

The present statement is strictly stronger for later bounded-length return
arguments: it prevents not only collisions between two-arm return colours,
but **every nontrivial balanced identity involving a fixed bounded number of
arms**.

---

## 6. What is now removed from branch B

A later branch-B proof no longer needs to classify bounded-length exact
identity components of the formal return group.

For any fixed target length, thin once to (mathcal S_h).  Then:

- exact identity is impossible except by literal arm cancellation;
- low-order coherent return relations cannot form a polynomial family;
- every surviving obstruction must either
  1. use unbounded/scale-growing word length,
  2. exploit amplitudes across many distinct nonzero order-(m) values, or
  3. arise before the fixed-order theta extraction.

This is exactly the type of deterministic positive invariant needed after
the physical one-character route reaches its trivial-mode barrier.

---

## 7. Successor

The highest-value remaining branch-B question is no longer an algebraic
identity classification.

It is a **broad-colour weighted trace problem**:

> exploit the fact that a polynomial-size physical theta has no nontrivial
> bounded-length return identities and has a broad exact order-(m)
> coordinate, while retaining the original reciprocal-row weights.

Possible next interfaces are:

1. a weighted trace/large-sieve estimate in the physical (c_m) coordinate;
2. a comparison of (c_m) with an existing B04 cofactor/resultant quantity;
3. a transfer of the (B_h) property into the clean supercycle branch so
   that bounded return coherence is excluded there as well.

No global `STATUS.md` or `HANDOFF.md` edit is made.
