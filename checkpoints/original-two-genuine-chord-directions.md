# Two genuine chord axes in the same original octet, including mixed high tails

**Proved supply under bottom saturation.** We do not assume that the
actual triple counts are flat. We get two simultaneous *integer*
chord directions on a proper original octet, not two predicted
third-intersection parameters. The inventory can still lose a power.
No old prime, central real displacement or signed averaging is
required for this supply, and none is claimed as part of it.

## 1. Statement

Use the monotone-shell notation of the
[bottom-amplitude note](../notes/support-astra63-bottom-amplitude-true-chord-supply.md).
In particular \(S=f(A)\) is the set of \(n\) distinct actual integral
cubic scores at polynomial height, \(F(\theta)=\sum_{s\in S}e(s\theta)\),
\(T_j=\int|F|^j,\ T=T_8\), and \(L=n^{o(1)}\) changes between uses.
Write
\[
 R(z)=r_{S+S}(z),\quad r(v)=r_{S-S}(v),\quad D=(S-S)\setminus\{0\},
 \qquad \lambda=\sqrt T/n^2,\qquad g=n/\lambda.
\]
For a large positive shell \(R\le L\) by the binary sum divisor bound:
for \(f(x)=ax^3+bx^2+cx+d\) put \(u=3ax+b\). After a fixed
rescaling and translation the two-score equation is
\((u+v)(u^2-uv+v^2+\kappa)=C_z\) in the two transformed roots.
Both factors are nonzero for large comparable roots; each divisor
choice leaves a quadratic. Similarly \(r(v)\le L\) off zero.
In particular \(T_4\le Ln^2,\ T\le Ln^6\), and \(g\ge1/L\).
Reflection handles negative shells.

Assume
\[
       T\ge n^{5+\delta}\quad(\delta>0\ \text{fixed}),\qquad
       T_6\ge n^3\lambda/L .                                           \tag{1}
\]
The opposite sixth bound holds by Cauchy. For example (1) follows if
an amplitude band \(|F|\asymp V\) carrying \(T/L\) has
\(V^4\le LT/n^2\). In particular \(\lambda^2/n\ge n^\delta\).

Count ordered octets grouped as four ordered pairs of scores
\(z_{ij}\) (the **sum** of the two entries in that pair). We require
eight distinct roots and
\[
 z_{11}+z_{22}=z_{12}+z_{21},\quad
 h=z_{21}-z_{11}\in D,\quad k=z_{12}-z_{11}\in D,\quad h\ne\pm k.
\]
Then their number is at least
\[
               \boxed{\quad T g^{-2/3}/L.\quad}                       \tag{2}
\]
In particular when \(T=n^{5+\delta+o(1)}\) this is
\(n^{14/3+4\delta/3-o(1)}\), above the fifth power if \(\delta>1/4\).
For a substantial dyad at ordinary triple height \(\lambda L\) on
**either** sign below, the stronger bound \(T/L\) holds. In fact one may impose that **all twelve roots** (including
the four witnessing the two chords) are distinct. The choices
of witnesses cost at most \(L\) in multiplicity.

## 2. A dyad of each sign from the very same sixth solutions

For \(\sigma=\pm 1\) put \(R_\sigma(t)=\sum_{x\in S}R(t-\sigma x)\).
Both have squared sum \(T_6\). On the true sixth ledger write
\[
    u+x=v+y,\quad u,v\in S+S,\quad x,y\in S,\qquad
    t=u+x=v+y,\quad w=u-y=v-x .
\]
The weight is \(R(u)R(v)\). Above any \(t\) the weight sums to
\(R_+(t)^2\), and above any \(w\) it sums to \(R_-(w)^2\). Choose
dyadic sets \(P=\{d\le R_+<2d\}\), \(Q=\{e\le R_-<2e\}\) whose
**joint** mass is at least \(n^3\lambda/L\). There are only
\(O(\log^2 n)\) choices. Since each triple measure has total \(n^3\)
and individual values at most \(Ln\), one has
\[
                   \lambda/L\le d,e\le Ln.                           \tag{3}
\]

We will count ordered nondegenerate rectangles in three different
ways. In every case their four corner labels \(z_{ij}\) are in
\(S+S\), with weight \(\prod R(z_{ij})\), and form an actual original
octet. A row difference and column difference are nonzero chords.
Given the octet, they recover the two ordered endpoint pairs up to
\(L\) choices; the common centre or anchor is then forced. Thus each
of the three bounds can be used for the same output count up to
\(L\); we need not assert disjointness or that a single rectangle is
in all three indexing schemes.

## 3. Same-sign links

Fix either sign, let \(b=d\) or \(e\) accordingly and let \(P_b\)
be its selected dyad. At every integer \(y\) use the nonnegative
symmetric matrix
\[
        B_y(a,c)=R(y-\sigma a-\sigma c),\qquad a,c\in S.
\]
Its row degree is \(R_\sigma(y-\sigma a)\). Keep the indices \(a\)
with row degree in \([b,2b)\); write \(k_y\) for their number, \(h_y\)
for the sum of their **full** degrees, and \(m_y\) for the sum of
the entries with both indices kept. We have
\[
 b k_y\le h_y,\qquad
 \sum_y h_y=n\sum_{t\in P_b} R_\sigma(t)\le n T_6/b,\qquad
 \sum_y h_y^2\le T.                                                    \tag{4}
\]
Indeed the full matrix sum counts the four scores with two plus
and two sign-\(\sigma\) entries; its squared sum equals \(T\) by
orthogonality for either sign. Further
\[
 \sum_y m_y=\sum_z R(z)
       |\{x\in S:z+\sigma x\in P_b\}|^2
 \ \ge\ \frac1{n^2}\left(\sum_{t\in P_b}R_\sigma(t)\right)^2
 \ \ge\ \frac{n^4\lambda^2}{L b^2}.                                  \tag{5}
\]
The two marked endpoints here are independent after the common
pair is fixed. No ordinary-graph triangle removal is involved.

The weighted rectangle count, with initially unrestricted repetitions,
is at least \(\sum_{y:k_y>0}(m_y/k_y)^4\), by Cauchy twice on the
selected submatrices (or their constant-vector Rayleigh quotients).
By (4), (5) and Hölder this is at least
\[
 \frac{b^4(\sum_y m_y)^4}{(\sum_y h_y^{4/3})^3}
 \ \ge\ \frac{b^4(\sum_y m_y)^4}{(\sum_y h_y)^2\sum_y h_y^2}
 \ \ge\ \frac T L(\lambda/b)^2.                                     \tag{6}
\]
The cost of equal row indices, even without selection, is
\(\sum_{y,a}(\sum_c B_y(a,c)^2)^2\le L n T_6\); the same holds for
equal columns. We will subtract these from the largest of the
three lower bounds at the end.

## 4. Mixed signs, anchored at a genuine pair score

For \(u\in S+S\) set
\[
       A_u=\{x\in S:u+x\in P\},\qquad B_u'=\{y\in S:u-y\in Q\}.
\]
Join \(x\in A_u\) to \(y\in B_u'\) when \(u+x-y\in S+S\).
The joint sixth mass in §2 is the sum of these edge counts weighted
by \(R(u)R(u+x-y)\).

We need a **per-pair** bound, not just bounds on the total incidence.
For any \(Z\subset S+S\), the sixth mass on \(u\in Z\) is at most
\[
                 \sqrt T\Big(\sum_{z\in Z}R(z)^2\Big)^{1/2}
                        \le L\sqrt{T|Z|}.                             \tag{7}
\]
This is Cauchy on the true Fourier integral with the first two
slots restricted; the other four factors have modulus product
\(|F|^4\). On the full sixth ledger with this \(u\) the mass is
\(R(u)\sum_x R_+(u+x)=R(u)\sum_y R_-(u-y)\). Hence either
\(d|A_u|\) or \(e|B_u'|\) is bounded by that mass. Delete those
\(u\)'s whose mass exceeds \(L' n\lambda\), with \(L'=n^{o(1)}\)
chosen sufficiently large. Their number is at most
\(T_6/(L'n\lambda)\), so (7) makes the deleted mass smaller than
half the selected joint mass. Here and in this proof subpower
factors can be enlarged by any fixed power.

Consequently at least \(n^2/L\) different actual \(u\)'s have
\[
       E_u\ge n\lambda/L,\qquad |A_u|\le L n\lambda/d,\qquad
       |B_u'|\le L n\lambda/e,                                       \tag{8}
\]
where \(E_u\) is the **unweighted** edge count. Indeed the weights
cost only \(L\), each retained \(u\) costs at most \(Ln\lambda\), and
there are at most \(n^2\) of them. In particular \(de\le L n\lambda\).

For one such \(u\), let \(N_{xx'}\) be common-neighbour counts.
Over \(x\ne x'\) their sum is at least
\(E_u^2/|B_u'|-E_u\ge n\lambda e/L\), since \(E_u/|B_u'|\ge e/L\).
The mean, even using \(|A_u|^2\) in the denominator, is at least
\(d^2 e/(Ln\lambda)\ge \lambda^2/(Ln)\), which tends to infinity
by (1). Cauchy now gives
\[
          \sum_{x\ne x'} N_{xx'}(N_{xx'}-1)\ge d^2e^2/L.
\]
These are distinct-row, distinct-column rectangles with corner
labels \(u+x_i-y_j\). By §2 and (8) the contribution is therefore
at least
\[
                   n^2 d^2e^2/L=(T/L)(de/(n\lambda))^2.              \tag{9}
\]
This time the anchor \(u\) itself is a true pair score. Dropping
that restriction before establishing (8) would miss this bound.

## 5. Optimization, properness and limits

Put \(a=d/\lambda,\ b=e/\lambda\). The largest of the three multipliers
in (6), (9) is at least their geometric mean:
\[
             \max\{a^{-2},b^{-2},(ab/g)^2\}\ge g^{-2/3}.
\]
Rows and columns with equal indices in (6) cost \(O(LnT_6)\) in total.
Any repeated root in an original output octet costs \(O(nT_6)\)
after fixing the two slots: opposite signs cancel, and for the same
sign use \(|F(2\theta)|\le n\) with the other six factors.
Both costs are \(o(Tg^{-2/3}/L)\) for any fixed losses absorbed in
\(L\), since \(\lambda/g^{2/3}\) grows by a fixed power. Finally
\(h=\pm k\) repeats an opposite corner score. Either repetition costs
at most \(T_4^2\), by \(\sum R(z)^2=T_4\) and
\(\sup_t(R*R)(t)\le T_4\). For the stronger twelve-root conclusion,
choose witnesses \(a_1-a_2=h,\ c_1-c_2=k\), so that
\(z_{ij}=y-a_i-c_j\) for a common \(y\).
Alongside the original octet there are two more actual octets
\[
 z_{11}+a_1+c_1=z_{22}+a_2+c_2,\qquad
 z_{12}+a_1+c_2=z_{21}+a_2+c_1.
\]
Every pair of the twelve slots occurs together in at least one of
these three octets. Either new octet gives \(y\) and the four
witness scores, hence both missing corner sums, with at most
\(L\) remaining binary choices. The first octet also lifts with
multiplicity at most \(L\), since both axes are nonzero. Thus
any repeated slot in the entire twelve-root configuration costs
\(O(LnT_6)\), not the crude \(O(Ln^5)\). This proves (2).

[Finite controls](../experiments/original_two_chord_directions.py)
check the two sign counts, the exact mixed ledger, actual output
multiplicities, and proper versus repeated axes on genuine fifth-scale
interval examples. For \(x^3\) on \([1,16]\) there are 969,728
two-axis outputs before excluding repetitions, but **none** after
requiring both properness and distinct unsigned axes. On \([1,40]\)
there are 111,488 after those exclusions out of 142,064,824 original
octets. These controls do not test a supposed super-fifth input.
The powers in (2) are a lower supply, not the needed upper bound.

## 6. Independent or identical true prime marks on the witness roots

The following further argument from the analytic check gives
simultaneous divisibility even on the **raw integer roots**
witnessing the two score chords. Set \(D_0=Tg^{-2/3}\). For
independent typical primes \(p\asymp P,\ q\asymp Q\) with
\[
 (P+Q)nT_6+PQn^4 \le n^{-\eta}D_0\qquad(\eta>0),
\]
there are at least \(D_0/(L P Q)\) proper different-axis octets as
in §1 for which the raw root difference witnessing \(h\) is
divisible by \(p\) and that witnessing \(k\) by \(q\).
For \(T=n^{5+\delta+o(1)}\) and fixed \(\epsilon>0\) one may, for
example, use both scales up to \(n^{1/6+5\delta/6-\epsilon}\). The
marks can instead be on the two score chords. One may also take **the same** typical prime on both axes,
\(P=Q\), under this displayed budget. All four real pair scores
then coincide modulo that prime. This is not the original prime of
size \(n\) for general \(\delta\).

Use the complete link family \(G_y(a,c)=R(y-a-c)\) at all centres.
Every rectangle in §1 lifts to such a link: choose \(a_1-a_2=h\)
and \(c_1-c_2=k\), then \(y=z_{11}+a_1+c_1\). Hence this unmarked
sum is at least \(D_0/L\). In its unrestricted rectangle sum insert
the weight
\[
 p\,1_{a_1\equiv_* a_2\ (p)}\ q\,1_{c_1\equiv_* c_2\ (q)},
\]
where \(\equiv_*\) compares the actual raw preimages. This cannot
decrease the sum: for fixed columns the row sum changes from
\((\sum_a v_a)^2\) to \(p\sum_{i\bmod p}(\sum_{a\mapsto i}v_a)^2\)
with \(v_a=G_y(a,c_1)G_y(a,c_2)\); apply Cauchy and then the same
reasoning to columns, keeping nonnegative row weights.

For equal row labels but unequal columns, average over \(q\).
The nonzero integer difference has at most \(L\) prime factors, so
the mean weighted cost is at most \(LP n T_6\), by §3. Similarly
equal columns but unequal rows cost \(LQ n T_6\). Both equal cost
\(LPQn^4\), since \(\sum_{y,a,c}G_y(a,c)^4\le L n^4\).
On distinct rows and columns any improper twelve-root lift or repeated
unsigned axis costs only a further \(L\) on average by independent
divisor bounds on the two **nonzero** differences, using the
multiplicity and costs in §§2 and 5. Markov thus removes all the
bad weighted terms for a typical pair of primes. Divide by the
weights and by the at-most-\(L\) lift multiplicity to conclude.
For the **same** prime, the single-diagonal estimates still hold by
averaging over that prime: among the two weights one is at most
\(O(P)\), and the other uses a nonzero difference. Likewise on
distinct rows and columns the improper or repeated-axis outputs
now cost at most \(LP(n T_6+T_4^2)\), using just one nonzero
difference. This is still covered by the stated budget since
\(T_4^2\le L n T_6\). The same proof applies to score residues.
For preassigned primes (or any two fixed colourings with \(P,Q\)
colours), the crude worst-case condition
\(PQ n T_6\le n^{-\eta}D_0\) also suffices without averaging, by
charging the full product weight on all discarded terms.

For a next test, examine the **same** original rectangles in which
both integer differences between adjacent binary scores are actual
nonzero one-root score differences. Estimate their count using
both directions jointly, without replacing either by an arbitrary
pair-sum difference or assuming the two witnesses were predictable
from one shore. Even solving this particular receiver would still
leave higher amplitude bands outside (1).