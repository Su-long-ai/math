# Private exact-length necklaces: unrestricted fixed-word pigeonhole after extraction

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED. This strictly enlarges the usable finite-group range when a fixed residue word, rather than the identity word, is sufficient.

The existing long-necklace note proves an identity-word refinement by inserting
characters **before** deleting non-induced / non-private closed walks.  To
keep a (J^{-1}) principal term after those deletions it therefore requires
the bad-walk fraction to be (o(J^{-1})), leading to the displayed small
group restriction.

For several arithmetic successors in the present branch, the identity
element is unnecessary.  A residue class depending on the fixed scalar
(t) is enough.  In that setting one should reverse the order of operations:
first extract the actual good cycles, and only then pigeonhole their genuine
word.

## 1. Fixed-word lemma with no structural group-size restriction

Fix one of the typical hard scalars after all graph-theoretic work has
already been completed.  Let (mathscr C_t) be the set of actual
length-(2k) cycles which are simultaneously

- injective;
- induced in the full original score graph;
- endpoint-private with the selected true integer witnesses;
- compatible with every already imposed ordinary-defect conflict condition.

The paid-(C_4) long-cycle theorem gives

[
|mathscr C_t|
\gg_k M^{-o(1)}d^{2k},
qquad d=U/n.                                             	ag{1}
]

Now let (mathcal B) be **any finite abelian group** of size (J), and
assign to each selected true edge any genuine label
(phi_einmathcal B).  For a cycle (C), let

[
W(C)=
\phi_{e_0}-\phi_{e_1}+\cdots-\phi_{e_{2k-1}}
\in\mathcal B.                                         	ag{2}
]

Partition (mathscr C_t) by the value of (W(C)).  Pure pigeonhole gives
some (w_tinmathcal B) for which

[
oxed{
\#\{C\in\mathscr C_t:W(C)=w_t\}
\ge
J^{-1}|mathscr C_t|
\gg_k
J^{-1}M^{-o(1)}d^{2k}.
}
                                                               	ag{3}
]

There is **no** condition such as (J\le n^{\delta/64}) in (3).  If the
right side is below one, the quantitative statement is of course no longer
useful, but the lemma itself remains true.

The price is that (w_t) is not prescribed in advance and may depend on the
scalar (t).  No claim is made that (w_t=0).

## 2. Why this does not contradict the earlier identity-word proof

The earlier character argument asks for the **identity** word.  Its
unweighted bad closed walks can all concentrate in that one word class, so
they must be smaller than the (J^{-1}) principal term before subtraction.

Here every bad walk has already been removed.  We do not ask which word
survives.  One of the at most (J) classes of actual private induced cycles
must contain its fair pigeonhole share.  Thus the large-(J) statement is a
different quantifier order, not a better estimate for the identity class.

Whenever the successor is uniform in the residue (w_t), the latter order
is strictly preferable.

## 3. Large-modulus raw-moment version

Take

[
phi_e
=
(u-v, u^2-v^2)
\pmod q
in(\mathbf Z/q\mathbf Z)^2
]

from the actual selected complementary witness roots.  Then (J=q^2), and
(3) gives a residue pair

[
(s_{1,t},s_{2,t})\pmod q
]

such that

[
\sum_j(-1)^j(u_j-v_j)
\equiv s_{1,t}\pmod q,
]

[
\sum_j(-1)^j(u_j^2-v_j^2)
\equiv s_{2,t}\pmod q                                  	ag{4}
]

on at least

[
oxed{
q^{-2}M^{-o(1)}d^{2k}
}
                                                               	ag{5}
]

actual private induced cycles at that (t).

The exact cubic witness relation still holds independently:

[
\sum_j(-1)^j
{P(u_j)-P(v_j)}=0.                                     	ag{6}
]

Unlike the old identity-word statement, (q) in (4)--(5) may be chosen as
large as the intended arithmetic terminal can afford.

## 4. Exactification when the cycle entropy pays for the modulus

Every alternating first witness moment has absolute size (O_k(M)), and
the second has absolute size (O_k(M^2)).  Therefore if

[
q>C_k M^2,                                                	ag{7}
]

then a fixed residue pair in (4) determines the **exact integer** values of
both alternating moments on that word class.

Thus whenever

[
d^{2k}\gg M^{4+\eta}                                   	ag{8}
]

for a fixed margin (eta>0), choose (q\asymp_k M^2).
Equation (5) still leaves

[
M^{-4-o(1)}d^{2k}
]

cycles per typical scalar, and on all of them the first, second and cubic
alternating witness moments are fixed exact integers.

This does not by itself count those cycles; it supplies a real exact-moment
branch in any scale regime satisfying (8).  In particular it shows that the
small-modulus restriction in the old group-word note should not be carried
into successors that only need a fixed residue class.

## 5. Horizontal-defect version

The same observation applies to the Lai--Wu defect cycle.  Label an edge by
its actual witness ordinary/quadratic chord moments.  After the good cycles
are extracted, one may choose a fixed residue word with arbitrary (q).
Consequently the cyclic defect totals

[
\sum_iD_i,qquad \sum_iE_i
]

may be frozen modulo (q), and in the entropy range (8) frozen as exact
integers, without requiring the word to be zero.

A variable-horizontal successor should therefore be stated uniformly in the
two total defect values.  Requiring them to vanish would unnecessarily
reintroduce the old small-(J) bottleneck.

## 6. Remaining gap

Exactifying only the **global** first and second witness moments does not
determine the individual turn defects, and a direct high-moment VMVT bound
still loses too much in the sparse-degree regime.  The useful next step is
to combine this fixed-total branch with either

1. a multi-turn Lai--Wu / finite-difference estimate, or
2. a block decomposition in which the rest of the private cycle predicts a
   short block's horizontal defect total.

The lemma above removes group-size entropy as an artificial obstruction to
either approach.
