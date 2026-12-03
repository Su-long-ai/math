# C01 checkpoint — maximal-excess self-bootstrap rules out the sharp pointwise-linear multi-carry branch

**Status: PROVED branch closure, conditional only on the already-integrated A01/A05 maximal-band reductions.**  
The unrestricted scalar eighth remains OPEN because the superlinear single-carry branch is not addressed here.

This checkpoint combines two existing results that had not been put on the
same dyadic two-row block:

1. A01's maximal-excess self-bootstrap
   \[
   \mathcal E_R
   \ll
   n^{1+\delta_*+o(1)}R^{-2};
   \]
2. A05's endpoint-disjoint cross-row support extraction and
   fixed-chord multi-carry pigeonhole.

On the **pointwise-linear** branch
\[
R_p(t)\le n^{1+o(1)}
\]
the two estimates are incompatible.

The conclusion is:

\[
\boxed{
\text{A maximal-excess counterexample cannot survive in the
sharp pointwise-linear multi-carry branch.}
}
\]

Thus the live maximal-band residual must contain a genuinely
**superlinear single exact carry**.

## 1. Maximal excess and the endpoint-disjoint residual

Assume for contradiction that the scalar eighth has maximal excess
\[
E_8(P,A)=n^{5+\delta_*+o(1)},
\qquad
\delta_*>0.
\tag{1}
\]

Choose a Fourier band realizing this maximal excess up to \(n^{o(1)}\).
After the already-paid same-row, shared-root, endpoint-feature, and
exceptional pieces are removed, A05's cross-row reduction leaves
endpoint-disjoint normalized covariance
\[
\mathcal C_{\rm disj}
=
\sum_{p,t\ne0}
\frac1{n^4}
\sum_{g\ne h}
Q_{p,t}(g,h)
\ge
n^{1+\delta_*/2-o(1)}.
\tag{2}
\]

Here
\[
0\le
Q_{p,t}(g,h)
\le
\frac{C_g(t)C_h(t)}{N_gN_h}
\le
D^2,
\qquad D=M^{o(1)}.
\tag{3}
\]

We now work in A05's **pointwise-linear alternative**
\[
\boxed{
R_p(t)
:=
\#\{g:C_g(t)>0\}
\le n^{1+o(1)}
}
\tag{4}
\]
on the dominant layer.  Any fixed-power violation of (4) belongs to the
superlinear single-carry branch and is outside this checkpoint.

## 2. Dyadically localize both row sizes

Partition every active row by
\[
G\le N_g<2G,
\qquad
H\le N_h<2H
\]
with dyadic \(G,H\).

There are only \(n^{o(1)}\) ordered pairs of dyadic scales, so for some
\((G,H)\)
\[
\boxed{
\mathcal C_{G,H}
:=
\sum_{p,t}
\frac1{n^4}
\sum_{\substack{g:N_g\asymp G\\
h:N_h\asymp H\\
g\ne h}}
Q_{p,t}(g,h)
\ge
n^{1+\delta_*/2-o(1)}.
}
\tag{5}
\]

This is an **ordered** block.  No symmetry between \(G\) and \(H\) is
assumed.

## 3. Self-bootstrap gives the product upper bound \(GH\le n^{\delta_*/2+o(1)}\)

Define the positive row-normalized functions
\[
W_{p,G}(t)
=
\frac1{n^2}
\sum_{g:N_g\asymp G}
\frac{C_g(t)}{N_g},
\tag{6}
\]
and analogously \(W_{p,H}(t)\).

By positivity and (3),
\[
\mathcal C_{G,H}
\le
\sum_{p,t}
W_{p,G}(t)W_{p,H}(t).
\tag{7}
\]

Cauchy in \((p,t)\) gives
\[
\mathcal C_{G,H}
\le
\mathcal E_G^{1/2}\mathcal E_H^{1/2},
\qquad
\mathcal E_G:=\sum_{p,t}W_{p,G}(t)^2.
\tag{8}
\]

A01's global-eighth self-bootstrap, applied to the same maximal band,
gives
\[
\mathcal E_G
\ll
\frac{E_8(P,A)}{n^4G^2}
\le
\frac{n^{1+\delta_*+o(1)}}{G^2},
\tag{9}
\]
and
\[
\mathcal E_H
\le
\frac{n^{1+\delta_*+o(1)}}{H^2}.
\tag{10}
\]

Therefore
\[
\boxed{
\mathcal C_{G,H}
\le
\frac{n^{1+\delta_*+o(1)}}{GH}.
}
\tag{11}
\]

Comparing (5) and (11),
\[
\boxed{
GH\le n^{\delta_*/2+o(1)}.
}
\tag{12}
\]

Notice that this is the correct asymmetric form.  One must **not**
separately assert \(G,H\le n^{\delta_*/4}\) without further input.

## 4. The same block has enormous row-pair support

For fixed \((p,t)\), let
\[
e^{G,H}_{p}(t)
=
\#\Bigl\{
(g,h):
N_g\asymp G,\ N_h\asymp H,\ g\ne h,\
Q_{p,t}(g,h)>0
\Bigr\}.
\tag{13}
\]

Using the pointwise upper \(Q\le D^2\),
\[
n^4\mathcal C_{G,H}
\le
D^2
\sum_{p,t}e^{G,H}_{p}(t).
\]
Thus (5) implies
\[
\boxed{
\sum_{p,t}e^{G,H}_{p}(t)
\ge
n^{5+\delta_*/2-o(1)}.
}
\tag{14}
\]

There are at most
\[
n^{2+o(1)}
\]
genuine first primes in the fixed-ratio band.  Hence one prime \(p_*\)
satisfies
\[
\boxed{
\sum_t e^{G,H}_{p_*}(t)
\ge
n^{3+\delta_*/2-o(1)}.
}
\tag{15}
\]

For every supported ordered row pair
\[
(t,g,h)
\]
choose one endpoint-disjoint witness pair
\[
(r_{t,g,h},s_{t,g,h}),
\]
with \(r\) in the \(G\)-row \(g\) and \(s\) in the \(H\)-row \(h\).

## 5. Popular chord on the \(G\)-side forces \(G\ge n^{\delta_*/2-o(1)}\)

Every selected \(G\)-side record \(r_{t,g,h}\) contains two physical
directed chords.

Count its two chord occurrences over all selected row-pair edges in
(15).  There are
\[
\gg n^{3+\delta_*/2-o(1)}
\]
such incidences, while the entire physical directed-chord family has at
most
\[
n^{2+o(1)}
\]
members.

Therefore some fixed physical chord
\[
c_G^*
\]
occurs in at least
\[
\boxed{
n^{1+\delta_*/2-o(1)}
}
\tag{16}
\]
selected \(G\)-side record incidences.

The chord \(c_G^*\) belongs to one fixed score row \(g_*\), whose size is
\[
N_{g_*}\asymp G.
\]

For one fixed exact carry \(t\), the selected incidences containing
\(c_G^*\) can use only row-pair edges
\[
(g_*,h).
\]
Because there is only one chosen witness per ordered row pair and because
of the pointwise-linear hypothesis (4), their number is at most
\[
R_{p_*}(t)
\le n^{1+o(1)}.
\tag{17}
\]

Hence (16) meets at least
\[
\boxed{
n^{\delta_*/2-o(1)}
}
\tag{18}
\]
distinct exact carries.

For each distinct carry, the other chord paired with \(c_G^*\) in the
same \(G\)-row is distinct, up to the harmless two orientations
(\(t\leftrightarrow-t\)).  Therefore
\[
N_{g_*}
\ge
n^{\delta_*/2-o(1)}.
\]
Since \(N_{g_*}<2G\),
\[
\boxed{
G\ge n^{\delta_*/2-o(1)}.
}
\tag{19}
\]

No binary-score divisor estimate is needed in this step.

## 6. The same argument on the \(H\)-side forces \(H\ge n^{\delta_*/2-o(1)}\)

Repeat the identical incidence count using the two physical chords in
each selected \(H\)-side record \(s_{t,g,h}\).

Again there are
\[
\gg n^{3+\delta_*/2-o(1)}
\]
chord incidences and at most \(n^{2+o(1)}\) physical directed chords, so
some chord \(c_H^*\) occurs
\[
n^{1+\delta_*/2-o(1)}
\]
times.

For one fixed \(t\), its score row \(h_*\) can be paired with at most
\(R_{p_*}(t)\le n^{1+o(1)}\) different \(G\)-rows.  Hence \(c_H^*\) also
meets at least
\[
n^{\delta_*/2-o(1)}
\]
different exact carries, requiring that its own row have at least that
many distinct partner chords.

Therefore
\[
\boxed{
H\ge n^{\delta_*/2-o(1)}.
}
\tag{20}
\]

## 7. Contradiction

Equations (19)--(20) give
\[
\boxed{
GH\ge n^{\delta_*-o(1)}.
}
\tag{21}
\]

But the self-bootstrap upper (12) gives
\[
GH\le n^{\delta_*/2+o(1)}.
\tag{22}
\]

Since \(\delta_*>0\) is fixed on a genuine maximal-excess sequence,
(21) and (22) are incompatible for sufficiently large \(n\).

Thus the pointwise-linear assumption (4) cannot support the maximal
excess.

\[
\boxed{
\text{SHARP-LINEAR MULTI-CARRY BRANCH CLOSED.}
}
\tag{23}
\]

## 8. What survives

A maximal-excess counterexample must therefore enter the complementary
A05 branch:

\[
\boxed{
\exists(p,t)\quad
R_p(t)\ge n^{1+\theta}
}
\tag{24}
\]
for some fixed positive-power excess \(\theta>0\) on a surviving
subsequence / dyadic layer (equivalently, it cannot remain
\(n^{1+o(1)}\) pointwise on all dominant carries).

This is exactly A05's **superlinear single-carry** regime, where the
existing machinery supplies:
- a dense endpoint-disjoint active-row graph;
- a popular physical four-root record with polynomially many partner
  rows;
- distinct exact switching frequencies;
- rainbow cycle / primitive-conductor structure.

The previous C01 work on all-\(t\) fan-load, phase/lift spread, and
cross-carry root reuse is no longer needed for the maximal-band
pointwise-linear branch.  It remains useful as an audit/control for
nonmaximal bands and for possible successor arguments inside the
superlinear cell.

## 9. Audit notes

The proof relies only on:
1. the existing endpoint-disjoint lower bound (2);
2. \(Q_{p,t}(g,h)\le M^{o(1)}\);
3. at most \(n^{2+o(1)}\) first primes in the band;
4. the pointwise-linear row-count hypothesis;
5. A01's maximal-excess self-bootstrap (9)--(10);
6. the physical directed-chord population \(O(n^2)\).

It does **not** use:
- the retracted C04 canonical-pair-code codegree specialization;
- the retracted \(24^2\) conditional scaled-Gram application;
- phase support cardinality;
- exact-\(t\) as a free Hilbert coordinate.

No global STATUS/HANDOFF file is edited.
