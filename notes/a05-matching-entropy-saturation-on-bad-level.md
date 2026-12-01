# A05 — on a fixed-power bad level, logarithmic matching entropy is equivalent to level size

**Status.** This is a strategic refinement of the matching-entropy bridge.  The entropy formulation is genuinely weaker than a pointwise fixed-level bound in general, but **not** on the fixed-power superlinear levels forced by the current high branch.

Let (mathcal E_t) be the family of genuine four-distinct records on one fixed nonzero scalar level (t), and put
[
m=|mathcal E_t|.
]
For a physical root (x), let (d_t(x)) count records containing (x), in any role.

The standard rooted completion bound gives
[
oxed{max_x d_t(x)ll_{P,eta}M^eta n.} 	ag{1}
]
Indeed, after fixing (x) and one additional root, the last two roots solve a binary cubic sum/difference equation with divisor-size multiplicity.

Let (L=O(log M)), as in the A05 coloring theorem.

## 1. Almost every logarithmic tuple is a matching on a power-superlinear level

Build an ordered endpoint-disjoint (L)-tuple greedily.

After choosing (k) records, at most (4k) physical roots have been used.  Each used root lies in at most (C_P M^eta n) records.  Therefore the number of records forbidden for the next slot is at most
[
C_P' k M^eta n. 	ag{2}
]
Hence the number (mathfrak M_L(t)) of ordered (L)-matchings on this one level satisfies
[
oxed{
mathfrak M_L(t)
ge
prod_{k=0}^{L-1}
left(m-C_P'kM^eta night).
} 	ag{3}
]

Suppose
[
mge n^{1+gamma} 	ag{4}
]
for some fixed (gamma>0).  Choose the harmless divisor exponent so that (M^eta=n^{o(1)}) is much smaller than (n^gamma/L).  Then uniformly for (0le k<L),
[
rac{C_P'kM^eta n}{m}
le n^{-gamma+o(1)}log M=o(1). 	ag{5}
]
Consequently
[
oxed{
mathfrak M_L(t)
=
m^Lexp(-o(L))
=
m^{L}N^{o(L)}.
} 	ag{6}
]
In particular, if (m=n^{1+gamma+o(1)}),
[
rac{log mathfrak M_L(t)}{Llog n}
ge
1+gamma-o(1). 	ag{7}
]

The reverse upper bound (mathfrak M_L(t)le m^L) is trivial, so on every fixed-power superlinear level
[
oxed{
rac{log mathfrak M_L(t)}{Llog n}
=
rac{log m}{log n}+o(1).
} 	ag{8}
]

Thus logarithmic matching entropy does not buy a power saving over the raw level cardinality once (m/n) is a fixed power.

## 2. Apply to the current fixed-ratio high branch

The current same-first-prime / same-level reduction forces a cell, and hence an underlying scalar level, with
[
mge n^{1+delta/2-o(1)}. 	ag{9}
]
For any fixed (arepsilon>0), after the usual exponent trimming one may take
[
mge n^{1+delta/2-arepsilon}. 	ag{10}
]
Then (7) gives
[
oxed{
Gamma_L
:=
rac{logmathfrak M_L}{Llog n}
ge
1+delta/2-arepsilon-o(1).
} 	ag{11}
]

But the A05 coloring bridge closes the fixed-ratio high branch only from
[
Gamma_L<1+delta/2
]
with a fixed margin.

Therefore the entropy route cannot bypass the canonical bad level: **the high branch itself saturates the entropy threshold as soon as the superlinear cell exists.**

Any proof of a strict entropy saving below (1+delta/2) would necessarily, perhaps implicitly, prove that the forced (n^{1+delta/2-o(1)}) level cannot exist.

## 3. What remains genuinely weaker

The matching-entropy formulation is still useful in regimes where all individual levels are only
[
n^{1+o(1)}
]
but there are many of them, or when one seeks subpower refinements.  It can also ignore a small number of levels whose excess above (n) is only (n^{o(1)}).

It is **not** a distinct power-saving route for the present fixed-(delta) high branch.

This sharpens the strategic hierarchy:

1. generic A05 optimum remains (n^{3/4+o(1)});
2. the matching-coloring theorem is the correct generic mechanism;
3. on the current high branch, however, the forced superlinear same-prime level makes the entropy exponent saturate the closure threshold;
4. therefore A05 must now attack the arithmetic of that canonical level (or the signed first-prime mechanism producing it), rather than count logarithmic matchings abstractly.

## 4. Interface with the latest A05 reductions

The canonical bad-level and star-or-matching notes already give a much sharper normal form for the forced level:

* one exact nonzero (t_0);
* one actual first prime (p_0);
* (mge n^{1+delta/2-o(1)});
* either rich rainbow sunflowers tied to reused physical roots, or an amplified endpoint-disjoint matching;
* after cleaning, wide separation in (A,B,C,R,Omega), strong non-tangency and nonzero A03 pair code.

Those are now the correct objects to attack.  A generic matching-entropy estimate should no longer be treated as an easier substitute.
