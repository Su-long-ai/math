# C01 checkpoint — weighted Sidon thinning and the exact square-root mass-loss barrier

**Status: PROVED weighted sharpening of the hereditary anti-Sidon no-go. Scalar eighth remains OPEN.**

This checkpoint strengthens
`checkpoints/c01-critical-book-hereditary-sidon-thinning-no-go.md`
by retaining the genuine positive physical weights.

The conclusion is deliberately quantitative:

> on every dyadic-weight clean critical book with (m) distinct joint
> labels, one can keep a root-private physical subbook with **weighted
> relative-label energy at the natural Sidon scale**, while retaining a
> fraction (m^{-1/2+o(1)}) of that dyadic block's (ell^2) vertex mass.

The square-root loss is the unavoidable generic cost of hereditary thinning.
Thus a whole-book weighted anti-Sidon argument can survive only if it uses
coherence that is destroyed by deleting all but a square-root fraction of the
label support.

---

## 1. Weighted setup

Let
[
Omega
]
be a genuine fixed-level / fixed-center / fixed-boundary physical two-port
book after every live support restriction.

Let
[
ell(omega)in G
=
mathbf F_p	imesmathbf F_p^	imes
]
be the actual joint physical label
[
(Z,Q).
]

Work on one dyadic physical-weight block
[
Omega_eta
=
{omega:etale w_omega<2eta}.
	ag{1}
]

After choosing one representative from each nonempty label fibre, write
[
SsubsetOmega_eta,
qquad
m=|S|.
	ag{2}
]

The known walk-label fibre theorem gives
[
mge |Omega_eta|/M^{o(1)}.
	ag{3}
]

Assume the clean-core non-core-root conflict degree on (S) is
[
Deltale M^{o(1)}sqrt m.
	ag{4}
]

As in the previous checkpoint, (4) is exactly the scale supplied by the
critical repeated-root / clean-core split.

---

## 2. Root-private Sidon thinning

Apply the previous Bernoulli/conflict thinning lemma to (S).

There is a conflict-free physical subbook
[
Asubset S
]
with
[
oxed{
|A|ge m^{1/2-o(1)}
}
	ag{5}
]
and unweighted group energy
[
oxed{
E_G(ell(A))
le m^{1+o(1)}
=
|A|^{2+o(1)}.
}
	ag{6}
]

Every exact-level, center, boundary, role, provenance and endpoint condition
survives because only walks are deleted.

---

## 3. Weighted group energy is at the natural (ell^2)-Sidon scale

Define the weighted relative-label energy
[
mathcal E_w(A)
=
sum_{substack{a,b,c,din A\
ell(a)ell(b)^{-1}=
ell(c)ell(d)^{-1}}}
w_aw_bw_cw_d.
	ag{7}
]

Because all weights lie in one dyadic block,
[
etale w_omega<2eta.
]
Therefore (6) gives
[
mathcal E_w(A)
le
(2eta)^4
E_G(ell(A))
le
M^{o(1)}eta^4 |A|^2.
	ag{8}
]

On the other hand the retained physical (ell^2) vertex mass is
[
Q_A
:=
sum_{omegain A}w_omega^2
ge
eta^2|A|.
	ag{9}
]

Hence
[
oxed{
mathcal E_w(A)
le
M^{o(1)}Q_A^2.
}
	ag{10}
]

This is exactly the weighted Sidon benchmark.

No normalization has been inserted or refunded: (w_omega) is whatever
positive physical walk weight the current two-port construction already
assigns.

---

## 4. Exact retained (ell^2) mass

For the complete dyadic block put
[
Q_eta
=
sum_{omegain S}w_omega^2.
	ag{11}
]

Since
[
eta^2m
le
Q_eta
<
4eta^2m,
	ag{12}
]
and
[
Q_A
ge
eta^2m^{1/2-o(1)},
]
we obtain
[
oxed{
Q_A
ge
m^{-1/2-o(1)}Q_eta.
}
	ag{13}
]

Conversely, for a worst-case unstructured label set this square-root support
loss cannot be improved by a hereditary argument: a set of (m) labels may
have group energy as large as (asymp m^3), while a generic
(m^{1/2})-subset has energy (asymp m).  Requiring a Sidon-scale
subfamily of size (m^{1/2+eta}) is false in general groups.

Thus (13) identifies the correct generic mass price of support-only
anti-Sidon thinning.

---

## 5. Critical exponent form

On the current clean fixed-center/fixed-boundary critical book one has,
up to the live slack,
[
m
ge
n^{2-2arepsilon-o(1)}.
	ag{14}
]

Then (5) gives
[
|A|
ge
n^{1-arepsilon-o(1)},
	ag{15}
]
while (13) becomes
[
oxed{
Q_A
ge
n^{-1+arepsilon-o(1)}Q_eta.
}
	ag{16}
]

At the same time
[
oxed{
mathcal E_w(A)
le
M^{o(1)}Q_A^2.
}
	ag{17}
]

So the clean critical book always contains a genuine root-private physical
subbook which is weighted-Sidon and which retains the precise
(n^{-1+arepsilon}) square-root fraction of one dyadic block's
(ell^2) mass.

---

## 6. Consequence for proposed weighted anti-Sidon closures

Suppose a proposed argument tries to prove a power gain
[
mathcal E_w(B)
ge
n^eta
left(sum_{omegain B}w_omega^2ight)^2
	ag{18}
]
for **every** physical synchronized subbook (B) carrying at least a
specified fraction of the hard carrier.

Equation (17) disproves (18) whenever the admissible mass threshold is at
most the square-root retention scale (16).

Therefore a weighted anti-Sidon route can still be viable only if its lower
hypothesis is genuinely non-hereditary, for example:

1. it applies to the **entire** coherent critical book before support
   deletion;
2. it requires more than
   (n^{-1+arepsilon+o(1)}) of the relevant dyadic (ell^2) mass;
3. it uses a signed phase relation which is destroyed by arbitrary thinning;
4. it routes the complementary lost mass to a separate concentration branch.

This is an exact quantitative acceptance gate, not merely a qualitative
warning.

---

## 7. Weighted concentration dichotomy

Let the full book be decomposed into (O(log M)) dyadic weight blocks.

If one block carries a fraction
[
alpha
]
of the total (ell^2) walk mass, then the construction above yields a
root-private weighted-Sidon subbook carrying at least
[
oxed{
alpha,m^{-1/2-o(1)}
}
	ag{19}
]
of the full (ell^2) mass.

Hence if a future scalar inverse requires that **every** weighted-Sidon
subbook carry less than (n^{-sigma}) of the full mass, every significant
dyadic block must satisfy
[
m
ge
n^{2sigma-o(1)}.
	ag{20}
]

Thus failure of weighted Sidon thinning to retain enough mass is itself a
quantified **support-delocalization** statement.  It does not disappear for
free.

At the current square-scale book, (20) is saturated near
(sigma=1-arepsilon).

---

## 8. Strategic consequence

The physical anti-Sidon question is now sharply split.

### Support-only / hereditary version

Closed negatively by (10): impossible on the clean-core carrier.

### Whole-book weighted version

Still open.  But it must exploit cross-subbook coherence across roughly the
square-root number of Sidon pieces, or else the thinning above defeats it.

That is the same structural phenomenon already seen in the dual-prime
projection-order problem:

[
	ext{good local square energy}
quad
otRightarrowquad
	ext{good coherent synthesis}.
]

The next C01 calculation should therefore target the **synthesis between
weighted Sidon pieces / port curves**, not another individual relative-label
fibre.

No global `STATUS.md` or `HANDOFF.md` edit is made.
