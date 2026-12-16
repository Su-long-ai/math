# Retain the actual fourth cofactor before real-angle averaging

2026-12-16 UTC. Partial signed/positive receiver work. The singleton
sector and the off-parent source are still open.

## 1. Sharper same-\(q\) repeated-short count

Use the original private \(q\asymp Q=X^\nu\), the true
short \(u_i\asymp W_s=X^\sigma\) and long \(v_i\asymp V=X/W_s\)
from the [Type III factorial note](polylog-friable-energy-inverse-score-cyclic-rank.md#4-rank-two-factorial-control-for-genuine-marked-triples).
For two distinct primitive true short triples write \(C=u\times u'\)
and \(\delta=(q,C_1,C_2,C_3)\). After choosing \(v_1\),
the cross product's adjugate fixes \(v_2\bmod q/\delta\)
as before. Then the first literal original congruence
fixes \(v_3\bmod q\), not merely mod \(q/\delta\), because
the actual \(u_3\) is a \(q\)-unit. Thus the true AP count is
\[
 V^{1/3+o(1)}(1+V\delta/Q)^{1/3}(1+V/Q)^{1/3}.
\]
The genuine \(q\)-bank with this divisor contributes
\(X^{o(1)}(Q/\delta)^{1/3}\), and the \(\delta\)-factor cancels
against \(1+V\delta/Q\). The complete ordered factorial
count is
\[
 X^{o(1)}W_s^2V^{1/3}Q^{1/3}(1+V/Q)^{2/3}.
\]
For \(V\ge Q\), the exponent is \(1-\nu/3+\sigma\).
No ST or squarefree modulus assumption is needed in this
version. It still does not count a singleton cell.

## 2. Preserve \(w\) as a frequency projection, not as an independent lift

Write the fourth root \(q w\) with actual \(w\asymp W=X/Q\).
If \(r_3(h)\) denotes the same actual three-root score stock,
take the physical projection
\[
   G_w(\theta)=\sum_{h>0,\ w\mid h}r_3(h)e(\theta h).
\]
One may retain only the genuine fourth-root dyadic interval
for \(h\). With the true allowed fourth row \(\mathcal Q_w\),
orthogonality gives \(E\) with its chosen positive multiplicity by
\(\sum_w\int G_w(\theta)\overline{F_{w\mathcal Q_w}(\theta)}\,d\theta\).
Every positive \(h\) has only divisor-many actual \(w\);
thus \(\sum_w\|G_w\|_2^2\ll X^{o(1)}I_6\)
with the corresponding true three-score squared mass.
The \(h=0\) coefficient must be removed before this assertion.

Both factors are \(1/w\)-periodic. For a pair of actual
\(q,q'\) and short angular cutoff of width \(1/W\), put
\(g=(q-q',w)\) and \(h_1=w/g\).
The common-grid average over shifts \(j/w\) is zero unless
\(\|h_1(q-q')\theta\|\ll h_1/W\), and is
\(\ll 1/W+g/w\ll 1/h_1\) there.
One can use any nonnegative \(1/w\)-periodic weight for this
positive estimate. If excluding paid arcs, average the indicator
and cutoff together over the orbit; when their intersection
is nonempty, use an unpaid representative to bound the entire
positive orbit sum. Do not assume the unpaid set itself
is invariant. Independently shifting the two ends rotates
away the gcd, but also dilutes the protected same-bin
coherence by the same factor \(1/w\); it is a different test.

## 3. A two-scale lattice cap outside the already paid hyperbolic arcs

Take \(D_0=X^{7/12+\epsilon}\), exclude
\(|\theta-b/r|\le1/(rD_0)\) for reduced \(r\le cD_0\)
as in the [real arc removal](polylog-friable-energy-real-ramanujan-arcs.md).
Choose \(\nu\) with
\(2\nu-1>7/12+\epsilon\) and \(2(1-\nu)<7/12+\epsilon\),
strictly. For fixed genuine \(q,w,g\mid w\), \((q,g)=1\),
the count of actual smooth \(q'\asymp Q,\ q'\ne q\),
with \(q'\equiv q\bmod g\) and
\(\|w\theta (q'-q)/g\|\ll1/g\), is
\[
                      \ll X^{o(1)}(Q/g^2)^{1/3}.
\]
No rational approximation of \(\theta\) at scale \(Q\) is
assumed. Put \(t=(q'-q)/g\) and use the real lattice
\((t,w\theta t-n)\), of determinant one. Its box area is
\(D=O(Q/g^2)\). Choose a genuine divisor \(m\) of \(q'\)
crossing \(C Q/g^2\) for a sufficiently large constant;
\((m,g)=1\), hence \(t\) belongs to one class mod \(m\).
The translated lattice in the box has index \(m\) and
points on one line. If the line has full length \(L\),
its step \(j\asymp M\) is divisible by \(m\) and satisfies
\(M\ll Q/(gL)\), \(|w\theta j-n|\ll1/(gL)\).
With \(G=(j,n)\), its primitive step would give
\[
 r\le w M/G,\qquad
       r|\theta-b/r|\ll1/(gLG)
\]
after reduction. On the unpaid angles
\(G\ll D_0/(gL)\): otherwise both \(r<cD_0\) and
the radius test hold, since \(D_0^2\gg QW\).
In particular \(G\ll (Q/g^2)/L\), from \(g\le W\)
and \(D_0\ll Q/W\).

The slope \(n/j\) thus has denominator about \(M/G\)
and a smooth part at least \(m/G\), in a short interval
of width \(O(1/(gLM))\). Its genuine prefix at scale
\(\max(1,M/(g L G^2))\) gives \(O(1)\) candidates per
prefix by Farey spacing. Recover \(m\) by its divisor
part on that denominator and genuinely smooth missing
part dividing the cancelled \(G\). This costs at most
\(X^{o(1)}(D/L)^{1/3}\) marks in the dyadic bins.
The actual \(q'/m\) progressions have length \(L\) and
pay \(X^{o(1)}L^{1/3}\). The bounded-line and bounded-area
cases are covered by the Rankin or one-line bound,
not an assumed equidistribution in rotation cells.

There is a cleaner aggregate with the real common mark gcd
\(d=(q,q')\) fixed. Put \(q=d x,q'=d x'\), \(Q'=Q/d\),
\(h_1=w/g\). The box for \(x'-x\) and the error of the
rotation \(d h_1\theta\) has area \(Q'h_1/W\).
The same rational short-step exclusion now gives
\(G\ll h_1D_0/(WL)\), since the prospective reduced
denominator is at most \(O(d h_1 M/G)\) and
\(D_0^2\gg QW\). In the slope catalog this bounds
the prefix-one term; the nontrivial-prefix term uses
\(M\ll Q'/L\). The point count at fixed \(x,h_1\) is
\[
 X^{o(1)}\{1+\max(Q',D_0)h_1/W\}^{1/3}.
\]
For a given actual nonzero \(x'-x\), find \(g\mid(x'-x)\)
at only divisor cost: \(g\perp d\) by the genuine \(q,w\) unit
assumption. Weight by \(1/h_1\). The \(y\)-smooth
\(h_1\)-sum of \(h_1^{-2/3}\) is subpower, or gives a
\(H_1^{-1/3}\) saving on a tail \(h_1\ge H_1\).
Summing the smooth \(d\)'s in a dyad gives a weighted census
at most
\[
 X^{o(1)}Q^{1/3}\max(Q/d,D_0)^{1/3}W^{-1/3}.
\]
If \(d\ge W\), this is at most
\(X^{o(1)}Q^{2/3}W^{-2/3}\). For \(d<W\), the same
bound holds upon imposing \(g\ll d\), by the \(h_1\)-tail
saving. This removes the common-dilation family even
when \(d\asymp W\). The true residual \(g\gg d,\ d<W\)
can still have an extra \(W^{1/3}\) cost in this upper.

## 4. A genuine same-long-frame cross-\(q\) subtotal

For two actual distinct primitive short triples \(u,u'\)
with the **same** long \(v\), write the two exact original
relations as \(u\cdot v=q w\), \(u'\cdot v=q'w'\)
(the sign of the third coordinate may be folded into \(v\)).
For fixed \(u,u',q,q',w,w'\), the actual \(v\)'s lie on one
affine integer line of primitive direction their normalized
cross product \(n\). Project to its largest coordinate:
the true AP length is \(O(1+V/\|n\|_\infty)\).
Under \(W_s^2\ll V\) this is at most its second term up to
constants. Over genuine short witnesses the ST richness
bound used in the factorial note gives dyad direction count
\(\ll X^{o(1)}\min(W_s^2,W_s^{4/3}R^3,
W_s^{4/3}R+W_s^{5/3})\) at primitive normal height \(R\).
Summing with weight \(R^{-1/3}\) costs
\(X^{o(1)}W_s^{16/9}\). Thus multiplying a genuine
fourth-label pair census by \(V^{1/3}W_s^{16/9}\)
is legitimate for these actual fixed-frame comparisons.

For example \(\nu=.798,\sigma=.01\) pays three concrete
sectors below \(3/4\): the same-\(q\) factorial sector
from §1; high-shared original-\(q\)-gcd cross-\(q\)
neighbors by the cyclic large-gcd packet in the previous
note; and same-\(w\), low-shared-\(q\)-gcd neighbors
in the ordinary angular average. In the last case the
interval overlap bound for the pair is
\(O(W^{-2}+(q,q')/(QW))\) for specified two bins,
and taking the union over \(W\) bins costs \(O(W^{-1})\)
under \((q,q')\le Q/W\). One then gets exponent
\((4\nu-1)/3+13\sigma/9<3/4\).
The grid-invariant period in §2 pays the stronger genuine
same-\(w\) high-common-\(q\)-gcd case on the unpaid arcs by §3.
These are subtotals, **not** energy bounds. No argument
forces the genuine energy excess to contain enough
off-parent comparisons with all three long labels
identical. No fixed winning-angle density is assumed.


## 5. Pay the whole same-\(w\) frame comparison by using both moving roots

For the same genuine affine line of §4, its integer direction is
\(n=(u\times u')/\gcd(u\times u')\), \(\|n\|_\infty\ll W_s^2\).
At least two coordinates \(i,j\) move: a vector with only one
nonzero coordinate cannot be perpendicular to the actual nonzero
short triple. Choose such \(i,j\). On the true line
\[
                        n_j v_i-n_i v_j=C .
\]
If \(C=0\), the two actual long roots have gcd
\(\gg V/W_s^2\), since their primitive ratio has both terms at
most \(O(W_s^2)\). This is absent in a true private-palette
chart, or under the usual pair-gcd deletion on that physical
word. If \(C\ne0\), the already proved
[uniform fixed affine short-root estimate](polylog-friable-energy-smooth-gap-pairs.md#fixed-affine-readings-with-a-genuinely-shorter-root)
applies to the two genuinely smooth moving coordinates.
Their heights are \(V=X^{1-\sigma}\ge X^{1/2}\), all coefficients
and the intercept have fixed polynomial height, and one of these
coordinates fixes the point on the whole line. Thus the true
line cost is \(V^{1/3-\eta_0}X^{o(1)}\) for a uniform
\(\eta_0>0\), independent of the small choice of \(\sigma\).
Do not insert the old ST normal-height weight: simply pay the
\(W_s^{2+o(1)}\) possible ordered short triples.

In the actual common-grid aggregate in §3, retain the general
\(\max(Q/d,D_0)\) bound (not the stronger first estimate at
\(2\nu-1>\log_X D_0\)). It is always \(O(Q)\) at
\(\nu=3/4+4\sigma\) with \(\sigma\) small. After the actual
\(d\) and \(h_1\) sums under the same orbit weight, the angular
label census is \(X^{o(1)}Q^{2/3}W^{-1/3}\). Multiplying
by \(W_s^2 V^{1/3-\eta_0}\) gives exponent
\[
                \nu+\tfrac53\sigma-(1-\sigma)\eta_0 .
\]
For instance choose \(\sigma<\eta_0/12\), also small enough
for the other fixed scale inequalities. Then the whole
\(q\ne q'\) common-\(w\), same-long-frame angular subtotal
saves a fixed power below \(3/4\), even in the low-shared,
short-line angular sector. The \(2\nu-1>\log_X D_0\) assumption
is not needed here; the general lattice argument uses
\(D_0^2\gg QW\), the actual orbit representative, and
\(W\ll D_0\). The separate same-\(q\) repeated-short
bound of §1 then has exponent \(3/4-\sigma/3\).

There is also a simple true-rank restriction on any fixed same
\(w\), same literal \(v\) frame: all its short witnesses span
at most a rational two-plane if \(w\gg W_s^3\) and some fixed
moving long coordinate is a \(w\)-unit. Three independent
short rows would give an integer determinant \(\Delta\ne0\)
of size \(O(W_s^3)\), with \(\Delta v=0\bmod w\) by the
adjugate, forcing \(w\mid\Delta\). For three distinct fourth
cofactors the same argument only gives the restriction on
their **common gcd** (under its true unit condition).

One can count distinct raw fourth roots \(x=q w,x'=q'w'\)
even at unequal \(w,w'\) under a different, plain angle
**average**: the actual weight
\({\bf1}_{\|(x-x')\theta\|\le C/W}\) has Haar mean \(O(1/W)\)
for each nonzero integer difference, regardless of the gcd.
The two roots have at most \(X^{2/3+o(1)}\) choices, with
subpower true split multiplicities. The same affine line
bound gives \(X^{\nu+5\sigma/3-(1-\sigma)\eta_0+o(1)}\)
for this comparison average. It is not a pointwise bound
at the original winning angle, or the same-\(w\) projection
with its genuine periodic weight. It says nothing about
coincident raw roots; those may instead use a canonical
fourth factor where a fixed private chart permits one.

None of these statements supplies the positive off-parent
comparisons with three identical long labels. The singleton
sector and the genuinely weighted cross-\(w\) transfer are
still open.
