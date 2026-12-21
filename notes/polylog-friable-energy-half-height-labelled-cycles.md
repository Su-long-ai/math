# True half-height label cycles with a large shared residual gcd

21 December 2026 UTC. **A fixed-power payment for an auxiliary
eight-root count in the squarefree clock, not for all source words.**
No numerical smooth-energy saving is used.

## The genuine count

Freeze \(V\), \(L=\log V\), \(y\le C L^{3/2}\),
\(V^{a_0}\le H\le V\), and the actual Bernoulli palette
\(B=B(L^{-b})\), where \(a_0>0\) is fixed and
\(.0669\le b\le.0671\). Write \(s=2b/3\), \(\alpha=1/3-s\),
\(M=\sqrt H\), and use the original \(Q_B(H),X_B,\lambda=.748\).
Retain actual squarefree roots in \([H^{1-\zeta},H]\).

Fix the true positive difference \(h\) and any one partition of the
primes into two colors. A genuine book has a lower root in one color
and an upper root in the other. For every root choose one divisor
in \((M,yM]\) by a fixed rule. Such a divisor exists by a prime-factor
prefix. At label \((q,p)\) a book satisfies
\(x\equiv0\bmod q,\ x+h\equiv0\bmod p\).
The labels are coprime across colors and \(qp>H\); a cell therefore
contains at most one real book. A nondegenerate four-cycle has two
different lower labels \(q_1,q_2\), two different upper labels
\(p_1,p_2\), and four real books \((x_{ij},x_{ij}+h)\) in these
cells. The rule choosing one label per root makes all eight roots
distinct. All cross-shore gcd conditions hold in their original
orientation. For the upper bound one may count each labeled
configuration independently of any choice of coloring, retaining
the true cross-shore coprimality.

Write \(d_q=(q_1,q_2)\), \(d_p=(p_1,p_2)\). Let \(G_*\) be the
largest of the four actual aligned residual gcds
\[
 \gcd(x_{i1}/q_i,x_{i2}/q_i),\qquad
 \gcd((x_{1j}+h)/p_j,(x_{2j}+h)/p_j),\qquad i,j=1,2.
\]
For the product \(P\) of the eight real roots put
\[
 {\cal R}=\frac{P}{\operatorname{rad}(P)q_1q_2p_1p_2d_qd_p}.
\]
This is an integer. A prime in one same-color label occurs
at least twice; a prime common to both labels of that color occurs
four times, and the two labels and their gcd account for its three
repetitions. Thus \({\cal R}\) is the actual remaining repeat product.
In particular, if every remaining repetition is accounted for by
the four aligned residual gcds, then \({\cal R}\le G_*^4\).
No such condition is imposed on other cycles.

## Two counts of the same anchor

In fixed dyads \(G_*\asymp G,\ {\cal R}\asymp R\), use the
side attaining \(G_*\), at constant multiplicity. Suppose first
it is the lower row \(q_1\). The upper-column case interchanges
the colors and uses the signed shift \(-h\) for the congruence
only. It does not replace the physical difference by another axis.
Write \(x_{11}=q_1u,\ x_{11}+h=p_1v,\ x_{12}=q_1z\).
The subsequent real upper endpoint at label \(p_2\) implies
\[
 z-u\equiv -p_1q_1^{-1}v\pmod {p_2}.
\]
The sign is immaterial for the count. A fixed valid anchor \(u,v\)
recovers the actual \(h=p_1v-q_1u\), and the four fixed cells
then recover all books. The congruence only enlarges the true count.

Fix the four labels and the actual \(g=(u,z)\asymp G\).
The two divided variables \(u/g,z/g\) are complete smooth
integers at height at most \(M/g\); \(g\) is a unit modulo \(p_2\).
The following are alternative bounds on the **same** configuration
count:
\[
 V^{o(1)}H^{1/3}G^{-2/3}d_p^{1/3},
 \qquad
 V^{o(1)}H^{1/3}G^{-1/2}d_p^{1/6}.
\]
For the first, choose the two divided variables; the congruence
puts \(v\) in one true residue class modulo \(p_2/d_p\).
Its physical index length in \([1,M]\) is \(O(d_p)\), so the
[consecutive-index smooth bound](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
gives \(V^{o(1)}d_p^{1/3}\) options, also for a nonunit residue.
For the second, fold the genuine difference sequence of the two
short stocks modulo \(p_2\); since its physical width is at most
\(2M/g\), its squared norm is \(O(E(\mathcal S(M/g;y)))\).
The trivial energy bound \(\Psi(M/g,y)^3\) suffices, even at
microscopic \(M/g\). The residue image of \(v\) has squared norm
at most \(V^{o(1)}d_p^{1/3}H^{1/6}\), by its maximum true
progression size times its size. Apply Cauchy to this actual
congruence. The frozen Rankin losses are uniform; no external
saving exponent enters.

Give the second bound weight \(\nu=.27\) in a geometric mean
of the bounds. A dyadic \(g\)-menu costs \(V^{o(1)}G^{1/3}\);
there is **no menu for the other three residual gcds**. For
fixed \(d_p\), the pair of \(p\)-labels costs at most
\(V^{o(1)}H^{1/3}d_p^{-2/3}\), and summing an actual \(d_p\)
dyad restores only \(V^{o(1)}d_p^{1/3}\). The two \(q\)-labels
have the analogous menu. The literal palette probability for
these eight roots is \(t^{\omega(\operatorname{rad}P)}\)
where \(t=L^{-b}\) and here \(\omega(n)\) denotes the number
of distinct prime factors. It is at most
\[
 V^{o(1)}H^{-6s+8s\zeta}(d_qd_pR)^s .
\]
Indeed \(P\ge H^{8(1-\zeta)}\), \(q_1q_2p_1p_2\le H^2y^4\),
and the actual union is read by \(\operatorname{rad}(P)\).
A fixed constant in \(y\le C L^{3/2}\) costs only \(V^{o(1)}\).
No repeated prime is charged twice. The resulting \(d_p,d_q\)
powers are respectively \(s-.27/6<0\) and \(s-1/3<0\)
(or reversed for the upper-column case). Summing them gives
the absolute annealed bound
\[
 {\bf E}_t W_{G,R}(H)
 \ll V^{o(1)} H^{1-6s+8s\zeta}G^{-1/3+.27/6}R^s . \tag{1}
\]

## A strict relative use on the real high-energy sample

For \(G_*\ge H^{.075}\) and \({\cal R}\le H^\epsilon G_*^4\),
(1) gives an absolute exponent at most
\[
 1-6s-.075(1/3-.27/6-4s)+8s\zeta+s\epsilon .
\]
With true \(\rho=.2415,\ e=.8187\), the cycle-receiver exponent
\(e+2\rho-2\alpha\) is \(.724233333\ldots\) at \(b=.0669\),
where the displayed exponent without macro slack is
\(.724155\). The gap is increasing in \(b\) on the stated band.
This is a fixed exponent margin of \(.000078333\ldots\).
For instance, fix \(\zeta=10^{-5},\,\epsilon=10^{-4}\), then
fix the Rankin-event loss \(\xi\) and all endpoint slacks so
that their sum with \(8s\zeta+s\epsilon\) is strictly below
that margin. Only then take the asymptotic limit.

The receiver uses the same genuine stock. On the usual good
sparse Rankin event the number of labels in either shore is
at most \(H^{\alpha/2+\xi}\), for arbitrarily small fixed \(\xi>0\).
This follows by applying Markov to the single Euler product
for \(B\) and using \(H\ge V^{a_0}\); it is simultaneous in \(H\).
For a real \(h\)-row with \(r_h\ge H^\rho\) actual
colored macro books, the bipartite label graph is simple.
Twice counting common neighbors gives
\(\gg r_h^4 H^{-2\alpha-O(\xi)}\) ordered nondegenerate
four-cycles: the correction from repeated intermediate vertices
is smaller because \(\rho>3\alpha/4\) with fixed slack.
Any source counted from pairs in this actual row has size at
most \(r_h^2\) up to a constant. Thus the cycle term to be
returned to an original pair comparison is
\(H^{2\alpha-2\rho+O(\xi)}W_{G,R}(H)\), not just \(W_{G,R}(H)\).
The rank exception is charged only on the original source.

On the **same actual lower gate** \(Q_B(H)\ge H^e\), the
preceding absolute saving for this rescaled cycle term transfers
by the
[finite terminal comparison](polylog-friable-energy-sparse-fixed-shape-stars.md#absolute-bounds-on-an-actual-high-q_b-bin-up-to-the-ceiling).
In particular apply the pointwise lower bounds \(X_B\ge1\) and
\(X_B\ge Q_B(H)H^{-\lambda}(1-(H/V)^\lambda)/\lambda\)
to the same integrand before taking its expectation. The
integral of the resulting minimum has fixed-power saving on
the true macro height range. No average denominator or
positive interval above \(V\) is used. The estimate is valid
for actual colored sources; the auxiliary upper is independent
of the choice of coloring. It can remove this cycle term
in the original comparison, but does not force this term to
supply the four-cycle lower bound.

This is not the old same-\((k,S)\) comparison of two words
sharing two physical axes. Here four books share just the
physical \(h\); repetition of labels connects different true
start positions and does not require their alternating sum
to vanish. Nor does the
[one-pair tail](polylog-friable-energy-sparse-fixed-shape-stars.md#a-quantitative-power-moment-for-the-original-gcd-tail)
alone pay this cycle receiver: at a shared factor of exponent
\(.575\) its sample saving is \(.252\cdot.575\), while
completing the paid pair can still cost one label
\(H^{\alpha/2+o(1)}\); the required returned-cycle saving at
this sample is about \(.0943\). Equation (1) instead uses the
two real divided roots and the affine progression for their
common anchor. Cycles with smaller \(G_*\) or a larger
unpaid literal repeat product remain open in this comparison.
For a finite check of the arithmetic gate only, take \(H=4096\),
\(h=317\), lower labels \(67,83\) and upper labels \(318,82\).
In row order the lower roots are \(1273,2881,1909,913\);
the upper roots are \(1590,3198,2226,1230\). They are squarefree
with disjoint prime supports across shores and are all smooth at the
frozen cutoff for \(V=2^{30}\). The four residual gcds are
\(1,1,1,3\), and \({\cal R}=45\le3^4\). The alternating sum of
the lower starts is \(-2604\). This is not a macro-root or
near-critical-clock example. S01 is not proved.


## Reverse-direction support: recover a true label from the difference

There is a different payment when the extra gcd is between lower
roots in a common upper-label column, or between upper roots in
a common lower-label row. Define the true maximum in this direction by
\[
 G_{\mathrm{rev},*}=\max\left\{
 \frac{\gcd(x_{1j},x_{2j})}{d_q},\
 \frac{\gcd(x_{i1}+h,x_{i2}+h)}{d_p}:i,j=1,2\right\}.
\]
The division removes the actual common lower or upper label, as
appropriate. This is not \(G_*\): the paired lower roots in a column
have different \(q\)-labels, and a repeat may connect one such label
to the other root's cofactor.

For \(G_{\mathrm{rev},*}\asymp G,\ {\cal R}\asymp R\), with all
other hypotheses unchanged, the upper bound is
\[
 {\bf E}_t W^{\rm rev}_{G,R}(H)
 \ll V^{o(1)}H^{1-6s+8s\zeta}G^{-1/3}R^s . \tag{2}
\]
Choose the direction and the column attaining the maximum, say the
column with actual upper label \(p_1\). Fix its exact excess \(g\asymp G\)
and \(d_q\). Start with the two actual smooth integers
\(a=x_{11}/(g d_q)\), \(c=x_{21}/(g d_q)\), each at height
at most \(H/(g d_q)\). They are distinct. The nonzero physical
difference of their unscaled roots is divisible by \(p_1\), since the
same two roots after shifting by \(h\) both have that label.
Cross-shore coprimality makes \(p_1\) a unit modulo \(g d_q\),
so \(p_1\mid a-c\). Thus \(p_1\) has divisor-many genuine choices;
\(q_1,q_2\) likewise come from the recovered unscaled lower roots.
Return one actual upper cofactor \(v=(x_{11}+h)/p_1\le M\).
This recovers \(h=p_1v-x_{11}\), not a difference in a proxy stock.
Record \(d_p\mid p_1\) with divisor-many choices, and choose \(p_2\)
from the actual smooth multiples of \(d_p\) up to \(yM\).
The other two cells are unique by the original CRT. For the other
color use the same computation with the signed shift only in the
algebra.

The divided-root pair costs \(V^{o(1)}H^{2/3}(g d_q)^{-2/3}\).
The returned cofactor costs \(V^{o(1)}H^{1/6}\), and the last
label costs \(V^{o(1)}H^{1/6}d_p^{-1/3}\). The actual \(g,d_q\)
dyadic menus give back only \(G^{1/3}d_q^{1/3}\), up to the
frozen loss. There is no second full menu for \(d_p\), already
a divisor of the restored label. Use the same single literal union
weight as in (1); both label-gcd exponents are now \(s-1/3<0\).
This proves (2) without a smooth-energy input. It is the true
\(p_1\)-divisor recovery, not another bound for a single marked pair
followed by independent sampling of its neighbors.

For \(G_{\mathrm{rev},*}\ge H^{.054}\) and
\({\cal R}\le H^\epsilon G_{\mathrm{rev},*}^4\), the worst
endpoint is again \(b=.0669\). The exponent from (2) before
macro slack is \(.7240336\), compared with
\(.724233333\ldots\) for the same receiver with \(\rho=.2415\)
and actual \(Q_B(H)\ge H^{.8187}\). Fix the same macro and residual
slacks before taking the limit. The rescaling by the real row
lower bound and the original finite \(X_B\) comparison are
exactly as above. This removes only this auxiliary term.

For arithmetic separation, take \(H=2048,\ h=883\) and
\[
 (x_{11},x_{12},x_{21},x_{22})=(219,511,915,183),\qquad
 (x_{11}+h,x_{12}+h,x_{21}+h,x_{22}+h)=(1102,1394,1798,1066).
\]
Use the real labels \((q_1,q_2)=(73,183)\) and
\((p_1,p_2)=(58,82)\). The eight roots are squarefree and
have disjoint prime supports across shores, with \(y\) allowed
by \(V=2^{27}\). The four aligned residual gcds are all \(1\);
\(G_{\mathrm{rev},*}=3\) and \({\cal R}=3\).
The factor \(3\) in the lower first column is in \(q_2\)
and in the other row's cofactor \(219/73\).
This finite fixture distinguishes the arithmetic gates only,
not their macro or near-critical mass. The common complement and
S01 are open.
