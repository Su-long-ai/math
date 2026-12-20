# Repeated physical roots and thin physical edges in a true two-axis trace

20 December 2026 UTC. **Positive payments in a four-word trace, not
a bound on the remaining trace or a proof of S01.** Both axis
multiplicity masks stay in the argument. The thin test may use any
actual physical corner of either adjacent word.

## 1. The actual matrix

Fix a real height \(H\), a finite actual root inventory in \([1,H]\),
and nonnegative weights \(f\) supported on that inventory. Write
\[
 m=\max f,\qquad N=\sum_x f(x),\qquad
 r(d)=\sum_x f(x)f(x+d),\quad
 s(v)=\sum_x f(x)f(v-x),\quad
 E=\sum_d r(d)^2=\sum_v s(v)^2 .
\]
Take actual positive-axis menus \(D_h,D_k\) with
\(r(h)\ge R_h>0\) and \(r(k)\ge R_k>0\), respectively. The two
menus are not interchanged. At the entry \((h,k)\) retain actual
words
\[
 (x,x+h,x+k,x+h+k),\qquad
 \gcd\bigl(x(x+k),(x+h)(x+h+k)\bigr)=1 ,
\]
with all four roots in the inventory. Any additional positive
word restriction is allowed. Write \(M_{h,k}\) for their total
weight, weighting each word by the product of its four \(f\)'s.
The coprime condition, with \(h,k>0\), rules out the middle
repetition \(h=k\). No assumption of symmetry or positive
semidefiniteness is made on \(M\).

If \(C=\sum_{h,k}M_{h,k}\), then
\[
 C\le \sqrt{|D_h||D_k|}\,\|M\|_{\rm op}
       \le \frac{E}{R_hR_k}\,\|M\|_{\rm op},\qquad
 \|M\|_{\rm op}^{4}\le \mathcal T:=\operatorname{tr}((MM^{\mathsf T})^2).
 \tag{1}
\]
The positive expansion of \(\mathcal T\) is over actual words in
the four successive cells
\((h,k),(h,k'),(h',k'),(h',k)\). It uses the two true values on
each axis, with equality of the two values permitted.

## 2. Physical corners and the thin-edge bound

For each cell select a physical corner, with its two bits fixed
for that cell. If its value is \(u\), its two incident corners are
\(u+\sigma h_i\) and \(u+\tau k_i\), with
\(\sigma,\tau\in\{-1,1\}\) given by the selected role. The original
base \(x\) is determined when the role, \(u,h_i,k_i\) are given.
In an upper bound drop just the opposite corner weight at cost
\(m\) for each cell. Then drop its opposite-corner restriction
and any other remaining word restrictions positively. For that
fixed four-role choice this allows the four axis variables to
be summed independently into the alternating kernels
\[
 K_D^{\epsilon,\epsilon'}(u,v)
   =\sum_{d\in D} f(u+\epsilon d)f(v+\epsilon'd).
 \tag{2}
\]
The anchor measure is still \(f(u)\) for each occurrence. The
four omitted weights cost \(m^4\), and the kernels retain the
full **original** masked axis \(D\), not a new unmasked menu.

For either sign pair, with \(r(d)\ge R_D\) on \(D\), the weighted
row and column sums of (2) are at most
\(m\sum_{d\in D}r(d)\le mE/R_D\). Its weighted total is
\(\sum_{d\in D}r(d)^2\le E\). Also its pointwise bound is the
actual two-root count \(r(u-v)\) for matching signs and
\(s(u+v)\) for opposite signs: extend the shared shift in (2)
to all integer values. This uses true **integer** differences
or sums, with no modular alias. When appropriate the nonzero
difference condition can be imposed; the unconditional caps
include the zero difference.

Call an edge thin with threshold \(T_h\) (respectively \(T_k\))
if this *actual* difference or sum count for the selected
physical corners is at most \(T_h\) (respectively \(T_k\)).
For a specified thin \(h\)-edge, bound its kernel by \(T_h\).
The remaining path has a central \(h'\)-axis kernel between two
\(k\)-axis kernels. First sum its two outer endpoints and then
its actual middle edge. The symmetric argument applies for a
thin \(k\)-edge. Consequently the totals of rectangles having
such an edge, allowing **any** physical corner choice on its
two cells, are
\[
 \mathcal T_{\mathrm{thin},h}\ll m^6 T_h E^3/R_k^2,
 \qquad
 \mathcal T_{\mathrm{thin},k}\ll m^6 T_k E^3/R_h^2 .
 \tag{3}
\]
One takes the finite union over the edges and fixed physical
roles. In particular, the bound uses \(E/R_k\) on the two
outer \(k\)-kernels, not an unrestricted row cap in two
independent stocks.

## 3. Repeated physical roots

A repetition between any two cells is a repeated anchor after
a suitable fixed role selection. In the positive relaxation
above every kernel is at most \(mN\), and has weighted total
at most \(E\). For the full real bounds \(G(u,v)=r(u-v)\)
or \(s(u+v)\) one has
\(\sum_{u,v}f(u)f(v)G(u,v)=E\). For any combination of the
two kinds,
\[
 \sum_w f(w) G_1(u,w) G_2(v,w)\le m E
 \tag{4}
\]
by Cauchy and the two full energy identities.

If exactly three anchors are distinct and the repeated pair
is adjacent, the equal-anchor edge costs \(mN\), the doubled
anchor costs an extra \(m\), the two-edge inner sum costs
\(mE\) by (4), and the remaining distinct edge has total at
most \(E\). If the repeated pair is opposite, the two
inner sums cost \((mE)^2\), the doubled anchor costs \(m\),
and its remaining measure sums to \(N\). Including the initial
\(m^4\) costs \(m^7NE^2\) in both cases.

If exactly two anchors are distinct, there is at least one
edge between them. Keep its total \(E\), bound the other three
kernels by \(mN\), and charge \(m^2\) for the duplicate anchor
factors. This costs \(m^9N^3E\). If all four anchors agree, the
four kernel bounds, the duplicate factors, and the single
remaining anchor sum give \(m^{11}N^5\). Thus the entire
repetition part satisfies
\[
 \mathcal T_{\mathrm{rep}}\ll m^7NE^2+m^9N^3E+m^{11}N^5 .
 \tag{5}
\]
There are only a bounded number of choices of the repeated
cells and physical roles. The relaxation bounds actual terms;
it does not identify its arbitrary kernel points with words.

## 4. At the frozen squarefree weight

Here is one strict exponent check. Freeze \(L=\log V\),
\(y\ll L^{3/2}\), and \(V^{c_0}\le H\le V\) for fixed \(c_0>0\).
Take \(t=L^{-.067}\) and
\(f(n)=t^{\omega(n)}\) on an actual subset of the **fixed
allowed** squarefree stock in \([cH,H]\) for fixed \(c>0\).
This is not an extra weight on a stock already sampled at
time \(t\). Squarefreeness gives \(m\le H^{-.044666\ldots+o(1)}\)
since \(n\le y^{\omega(n)}\) on these actual macro roots.
For \(j=1,2\), weighted Rankin with
\(\alpha_j=(1-2j(.067))/3\) gives
\(\sum f^j\le H^{\alpha_j+o(1)}\): the frozen Euler log at that
exponent is \(O(L/\log L)\).
Hence \(N\le H^{.288666\ldots+o(1)}\), and the positive
convolution bound \(E\le(\sum f)^2\sum f^2\) gives
\(E\le H^{.821333\ldots+o(1)}\).

For example take genuine weighted dyads near
\(R_h=H^{.22}\), \(R_k=H^{.23}\). To get a fixed-power
improvement on \(C/E\) by (1) requires the **full** trace
to be strictly below \(H^{1.80}\) in exponent. Formula (5)
gives exponents at most \(1.618666\ldots,1.285333\ldots,.952\)
for its terms. Formula (3) pays
\[
                 T_h\le H^{.064-\epsilon},\qquad
                 T_k\le H^{.044-\epsilon}
\]
for any fixed \(\epsilon>0\). The dyad assumptions here are
on the actual \(r\) formed with \(f\), not on the unweighted
row counts. This numerical check does not assert that the
dyads are large or that an original word has a short gap.

For an actual cross-coprime squarefree word let \(g_+,g_-\)
be the within-shore gcds. Its actual annealed union weight
is the four-slot product weight times
\(t^{-\omega(g_+g_-)}\). Thus the same powered estimates
apply termwise to the literal union trace on any retained
gate with \(\omega(g_+g_-)\log L=o(\log H)\) uniformly
(for example with \(\log(g_+g_-)\le L^\nu\), fixed \(\nu<1\)).
There are just four word factors in each trace term. This
comparison is an upper and is not a claim about unconditional
large-gcd words or independent endpoint survival.

After subtracting these positive pieces, all sixteen actual
roots of the remaining trace rectangles are distinct, and
every adjacent physical corner choice gives a thick true
sum or difference on the indicated axis. Nothing here forces
the trace, or the original numerator, into the paid pieces.
This is a different four-word trace on genuine difference
axes from the [normalized marked walk](polylog-friable-energy-native-quotient-spectral-cycles.md):
there are no fixed missing labels, degree normalization,
or inferred cycles in (1)–(5). It also differs from the
[one-word cubic truncation](polylog-friable-energy-cubic-threshold-truncation.md).
The remaining thick trace and S01 are open.

For a finite check of the complementary geometry, take the
complete squarefree stock in \([512,2048]\) with prime cutoff
\(101\) and \(f=1\). The four cells with
\((h,h',k,k')=(2,61,88,24)\) can use the roots
\[
 (1157,1159,1245,1247),\ (1309,1311,1333,1335),\
 (1302,1363,1326,1387),\ (1185,1246,1273,1334)
\]
in base, \(h\)-neighbor, \(k\)-neighbor, opposite order.
Their sixteen values are distinct and each cell has the
required strict coprimality. In this same finite stock the
smallest of the \(4\cdot4\cdot4\) adjacent-corner profile
counts is \(52\). This only checks that the residual
configuration is not excluded by a literal identity.

## 5. Several physical thin edges, retaining actual far cells

Now in addition use genuine two-sided dyads
\(r(h)\asymp R_h,\ r(k)\asymp R_k\) on the two masks.
This strengthens (3); it never substitutes an unproved
smaller envelope for \(E\).

For a specified thin edge on the \(h\) axis, call its adjacent
cells **near**, and the two on \(h'\) **far**. Fix the physical
corner roles of the near cells. Drop only their two opposite
weights, at cost \(m^2\). Their common \(h\)-kernel is at most
\(T\) on the selected real thin test, so sum out \(h\).
The far cells do not use \(h\); each keeps all four actual
roots and its own original gate. Summing each near anchor
together with its incident \(k\) or \(k'\) factor now gives
exactly \(r(k)\) or \(r(k')\), irrespective of the signs.
The far cells therefore return the original entries of \(M\),
at the same height and axes. With only a fixed finite role
factor the resulting bound is
\[
 \mathcal T_{\mathrm{thin},h}
 \ll m^2 T \sum_{h'\in D_h}
             \left(\sum_{k\in D_k} r(k)M_{h',k}\right)^2
 \ll m^2 T R_h^2R_k^2 C .                                    \tag{6}
\]
Here the true near \(h\)-fibre satisfies
\(\sum_k M_{h,k}\le r(h)^2\); the far row in (6) uses the
same bound at \(h'\). Interchanging which two cells are near
proves the same estimate for a thin \(k\)-edge, with no axis
symmetry assumption on the individual coprimality gate.
One can take \(T=mN\) without a thin restriction, since
\(r,s\le mN\), giving the unconditional trace upper
\[
                   \mathcal T\ll m^3 N R_h^2 R_k^2 C .        \tag{7}
\]
One can also pay equal axis entries separately. With
\(F\asymp m^2\min(R_h,R_k)\) as a uniform cell upper bound,
the exact \(h=h'\) term is
\(\sum_h(\sum_k M_{h,k}^2)^2\ll F^2 R_h^2 C\); for \(k=k'\)
the right-hand side instead uses \(R_k^2\). These bounds keep
actual cell weights even when all sixteen roots are distinct.

There is a further gain when several edge tests use a
**consistent choice of one physical corner per cell**. In
particular two tests sharing a cell may not use different
corners of that cell. For adjacent thin \(h,k\) edges, drop
the three opposite weights at their three incident cells.
The fourth cell stays exact. The two thin tests sum out \(h,k\).
The shared near anchor now sums to \(N\), and the other two
near anchors give \(r(h'),r(k')\) by their surviving
neighbors. Keeping the exact far cell gives
\[
 \mathcal T_{\mathrm{adjacent\ thin}}
          \ll m^3 N\,T_1T_2 R_hR_k C .                        \tag{8}
\]
Two opposite thin edges instead give
\(m^4 T_1T_2 E^2\) by the two disjoint remaining kernel totals.
For three or four thin edges the respective bounds are
\[
  m^4 E N^2\prod_{i=1}^{3} T_i,\qquad
  m^4 N^4\prod_{i=1}^{4} T_i .                               \tag{9}
\]
For the first of (9), the one surviving kernel has weighted
total at most \(E\) and the other two anchors are free.
All these operations sum only actual labels and drop weights
positively. A zero address is not treated as thin unless its
actual profile passes the stated threshold.

At the sample of §4, (7) gives exponent \(1.876\), still
above \(1.80\). Formula (6) pays either single edge at
\(T\le H^{.168-\epsilon}\); the equal-axis terms give exponents
\(1.522666\ldots,1.542666\ldots\). Writing
\(T_i=H^{\tau_i}\), the strictly payable sums in (8)–(9)
are respectively \(.374\) for adjacent edges, \(.336\) for
opposite edges, \(.580\) for three edges, and \(.824\) for
four. For instance two adjacent tests at \(.18,.18\), sharing
a consistent role, contribute strictly below \(H^{1.80}\)
even though neither passes the single-edge threshold. Three
at \(.19\) or four at \(.205\) are further sufficient
patterns. Each numerical threshold uses the original
\(E\le H^{.821333\ldots+o(1)}\) and \(C\le E\).
These are relative trace payments: under that envelope the
absolute \(H^{.748}\) target via (1) would instead require
trace exponent below \(1.506666\ldots\). We neither force any
of the simultaneous patterns nor bound the entire residual
thick trace by the relative threshold.

## 6. Intrinsic cyclotomic content in actual trace cells

This is a different sufficient payment from a thin edge. For a true
cell use the integer word
\[
 (x,a,b,v)=(x,x+k,x+h,x+h+k),\quad S=x+v=a+b,
 \qquad \gcd(xa,bv)=1 .
\]
In particular both opposite pairs are coprime and \(h\ne k\).
Fix an integer order cutoff \(U\ll(\log\log H)^d\), \(0<d<1/2\).
Let \(G_-\) be the product of actual primes \(p\mid xv\) such that
\(a,b\) are units and \(a/b\bmod p\) has order \(1\le j\le U\),
\(j\ne2\). Define \(G_+\) on the actual primes \(p\mid ab\) with
the unit ratio \(x/v\) in the same order set, and \(G=G_-G_+\).
The two parts are disjoint. Exactly one root of the divisible
diagonal contains the prime, so \(p\nmid S\); the other diagonal
has two units, so this excludes \(p=2\) as well. A ratio of
order \(2\) would instead give \(p\mid S\), and is empty here
(ratio \(-1\) would not recover a residue for \(x\)).
Order \(1\) alone is the radical of the
[opposite-diagonal content](polylog-friable-energy-opposite-diagonal-content.md);
the higher orders can be added to the same modulus, not to an
independent-menu factor.

Write \(P_U(X,Y)=\prod_{1\le j\le U,\ j\ne2}\Phi_j(X,Y)\)
with homogeneous cyclotomic polynomials. With actual \(a,b\)
fixed, \(G_-\mid P_U(a,b)\) and \(G_+\mid ab\), giving
\(H^{o(1)}\) possible modulus pairs. In fact the first
nonzero integer has log size \(O(U^2\log H)\), for which the
divisor bound is \(H^{o(1)}\). For \(p\mid G_-\),
\(x\equiv0\) or \(S\bmod p\). For \(p\mid G_+\), if
\(\zeta=x/v\bmod p\) is the true root of unity, then
\[
                 x\equiv S\zeta/(1+\zeta)\pmod p .
\]
There are at most \(O(U^2)\) possible \(\zeta\) per prime.
CRT gives \(H^{o(1)}\) classes of modulus \(G\):
each actual \(G\le H^4\) has \(\omega(G)\ll\log H/\log\log H\).

There is also recovery at the **same fixed physical axes** \(h,k\),
without fixing either midroot. On a prime of \(G_-\) the ratio
\(a/b\) is \(k/h\) or its inverse by setting \(x\) or \(v\)
to zero; on a prime of \(G_+\), \(x/v\) is \(-k/h\) or
its inverse. Eligible primes are units on \(hk\).
Thus \(G_-\mid P_U(h,k)\), \(G_+\mid P_U(h,-k)\);
both values are nonzero by \(h,k>0,\ h\ne k\).
For fixed actual axes each prime again gives at most two
starting residues (the root slot it divides). All estimates
use the same bank: in any nonunit progression \(x\equiv c\bmod G\)
divide by \(\gcd(c,G)\), which divides the actual friable root,
so interval length and modulus scale together. The elementary
unit-progression greedy-divisor cap from the opposite-diagonal
note then counts \(H^{o(1)}(1+H/G)^{1/3}\) possible starts.

Let \(B_\gamma\) be the positive submatrix of \(M\) counting
only words with \(G\ge H^\gamma\). Put \(e=\min(\gamma,1)\).
Under the sample assumptions of §4, fixing the two actual
midroots first or fixing the two axes first gives, respectively,
\[
 C_\gamma=\sum_{h,k}(B_\gamma)_{hk}\ll H^{.821333\ldots-e/3+o(1)},
 \qquad
 F_\gamma=\sup_{h,k}(B_\gamma)_{hk}\ll H^{.154666\ldots-e/3+o(1)} .
\]
Here the unweighted midroot menu is \(H^{2/3+o(1)}\),
and all four weights are bounded by \(m^4\) in each
true summand. A single word can therefore meet the absolute
\(.748\) budget when \(e>.22\), including the literal union
version only under the within-shore correction of §4.
There is also a relative **word** estimate on these same dyads:
\[
 \frac{C_\gamma}{E}\ll
 \frac{\|B_\gamma\|_{\mathrm{HS}}}{R_hR_k}
 \le \frac{\sqrt{F_\gamma C_\gamma}}{R_hR_k}
 \ll H^{.038-e/3+o(1)} .
\]
This uses the actual axis cardinalities bounded by \(E/R_h^2\)
and \(E/R_k^2\). Thus \(e>.114\) pays this gated word mass
relatively; it does not imply that a trace with only one
restricted cell meets the trace threshold.

For the trace, the unrestricted cell bound is instead
\(F\ll m^2\min(R_h,R_k)\), and Schur gives
\(\|M\|_{\rm op}\ll R_hR_k\). The general Schur--Frobenius
bound is \(\mathcal T\ll F C R_h^2R_k^2
\le H^{1.852+o(1)}\).
A specified insertion of \(B_\gamma\) in one of the four cells
is bounded by
\[
 \big\langle B_\gamma, MM^{\mathsf T}M\big\rangle
       \ll C_\gamma F R_h^2R_k^2
       \ll H^{1.852-e/3+o(1)} ,
\]
because the middle cell costs \(F\) and the remaining row and
column totals cost \(R_h^2\) and \(R_k^2\) at the actual labels.
Two specified insertions, adjacent or opposite, cost at most
\[
 (F_{\gamma_1} C_{\gamma_1}F_{\gamma_2} C_{\gamma_2})^{1/2}
       R_h^2R_k^2
       \ll H^{1.876-(e_1+e_2)/3+o(1)}
\]
by cyclic Schatten Hölder with exponents \(2,2,\infty,\infty\);
the Hilbert--Schmidt square of each restricted matrix is
at most its cell cap times its mass. Thus a single
\(e>.156\), or two with \(e_1+e_2>.228\), pays the relative
\(1.80\) target with a fixed positive margin. The original
\(C_\perp\) gate is only restricted, and all-16-distinct
terms are included by positivity. These are not whole-trace
bounds: no insertion is forced. The absolute trace target
at the real energy envelope is still \(1.506666\ldots\).

For a finite check, take the same complete squarefree stock as
in §4's example and the fixed test menu \(U=5\).
With axes \((h,h',k,k')=(162,222,10,264)\) four actual
cells in cyclic order are
\[
 (517,527,679,689),\ (553,817,715,979),\
 (671,935,893,1157),\ (1111,1121,1333,1343)
\]
in \((x,a,b,v)\) order. The sixteen values are distinct.
The order-\(1\) products are all \(1\), and \(G\) is
\(77,65,5,11\), respectively. This only shows the new
intrinsic condition is different and arithmetically nonempty.

## 7. A joint repeated-prime bound for the eight-root collision

For any positive submatrix \(M\) above, put
\(\mathcal L=\sum_{h,k}M_{hk}^2\). This is the actual
collision of two complete \(C_\perp\) words sharing the
same \(h,k\). The axis cardinalities in (1) also give
\(C/E\ll\mathcal L^{1/2}/(R_hR_k)\), without the
16-root trace. At the sample in §4 the baseline
\(\mathcal L\le F C\ll m^2N^2 R_h^2=H^{.928+o(1)}\)
uses \(C\ll N^2R_h\) directly, not a smaller assumed
energy envelope. The relative target is
\(\mathcal L\ll H^{.900-\epsilon}\). A shared root across
copies fixes their actual origin displacement \(d\)
from \(h,k\), costing \(O(Cm^4)\) for all coincidences.
Within each strict word the four roots are already distinct.

For the eight distinct roots arrange the **four actual
primitive \(h\)-books** by their starts
\(x,x+k,x+d,x+k+d\) (each book at start \(u\)
consists of \(u,u+h\)). Primitivity comes from the two
original \(C_\perp\) gates. Let \(\Omega\) be the product of
primes occurring in at least two books, and \(\Omega_{\ge3}\)
the product for at least three. These are actual primes
repeated among the eight roots: no prime repeats inside
one primitive book.

There are three pair partitions of the four books, each
with two orientations. For an orientation fix the two
anchor books and let \(\Gamma\) be the product of primes
that occur in the unknown half and repeat somewhere among
the eight roots.

* In either adjacent partition the unknown two books are
  a joint translate of the anchors. A repeated prime
  meeting the anchors divides their physical root product.
  One repeated only within the unknown half divides one
  of the known nonzero differences \(v-u+jh\),
  \(j=-1,0,1\), where \(u,v\) are the anchor starts in
  consistent order. Eight-root distinctness keeps these
  differences nonzero.
* For the opposite-diagonal partition, fix the actual
  anchor starts \(u,v\). The unknown starts are
  \(z,u+v-z\), by the true equal sum of starts. Any repeated
  prime confined to this unknown half divides one of the
  **positive known sums** \(u+v+jh\), \(j=0,1,2\).
  Cross-half repeats still divide the actual anchor product.
  This uses no new coprimality between the two books of
  either diagonal, and does not divide by \(2\).

In all cases \(\Gamma\) is a divisor of a nonzero
polynomial-height integer fixed by the anchors. Choosing
one genuine divisible unknown slot per prime of \(\Gamma\)
costs only \(4^{\omega(\Gamma)}=H^{o(1)}\). Its coefficient
in the scalar start coordinate is \(1\) or \(-1\); CRT
therefore puts that actual coordinate in one progression.
It may be chosen as one of the unknown physical roots.
The nonunit normalization and same-stock cap in §6 apply.
The other three roots are forced, and the resulting
labelled books restore \(x,h,k,d\) in the original gates.
Enlargement drops restrictions only on a positive upper.
The total anchor weight for **each** orientation is at most
\(\sum_{h\in D_h}r(h)^2\ll N^2 R_h\); there is no second
menu for the true axes. Thus for \(\Gamma\ge H^\gamma\)
the original eight-root collision mass is at most
\[
 H^{o(1)}N^2R_hm^4(1+H/H^\gamma)^{1/3}
      \ll H^{.952-\min(\gamma,1)/3+o(1)} .
\]

A prime in exactly two books straddles two of the three
partitions, so occurs in both orientations of those two
and in only one orientation of the third. A prime in at
least three books straddles all three. Consequently the
product of the six genuine moduli is **exactly**
\(\Omega^5\Omega_{\ge3}\). With a fixed positive margin,
\[
       5\log_H\Omega+\log_H\Omega_{\ge3}>.936
\]
pays the actual \(.900\) target: some orientation has
\(\log_H\Gamma>.156\). In particular \(\log_H\Omega>.1872\)
suffices; the two adjacent partitions alone would only
give the uniform \(.208\) threshold by this argument.
This combines overlap primes across two same-axis words
and three partitions, not the old
[three-pair lcm](polylog-friable-energy-red-blue-mixed-cubic-overlap.md)
or the [one-cube near-relation](polylog-friable-energy-weighted-cube-near-relations.md)
restriction. No large \(\Omega\) is forced.

For a finite check in the complete squarefree stock of
\([640,2304]\) with cutoff \(113\), take \(h=122,k=986,d=308\).
The four labelled \(h\)-books are
\((777,899),(1763,1885),(1085,1207),(2071,2193)\).
Both original gates hold. Here \(\Omega=69002745\) and
\(\Omega_{\ge3}=1\); the largest diagonal-oriented modulus
is \(23000915\), against \(4058985\) for the adjacent
partitions. This only checks that the partitions really
differ on genuine words. The entire calculation is for
the product of the two actual word weights. Applying §4's
correction separately to each word does not justify a
single literal eight-root union weight when primes are
shared **between** the two copies.

## 8. Forced rank at long private prefixes

This section is a reduction of the remaining §7 collisions, not
an upper bound for either of the two resulting ranks. Remove the
parts with some oriented \(\Gamma\ge H^{.157}\); §7 pays these
with fixed slack in the sample. For each root in the complement,
every prime that it shares with any other root belongs to
\(\Gamma\) in an orientation leaving its book unanchored.
Thus each true squarefree macro root has private radical at
least \(H^{.843-o(1)}\).

Write the original labelled cube as \(X=(x,h,k,d)\), with
vertex forms \(L_\epsilon(X)=x+\epsilon_1 h+\epsilon_2 k+
\epsilon_3 d\) for \(\epsilon\in\{0,1\}^3\).
In a fixed prime order take the genuine private prefix
\(q_\epsilon\) at the first crossing of \(H^{.84}\).
The eight labels are pairwise coprime. Their product
\(D\ge H^{6.72}\); the overshoot is at most the frozen \(y\)
at each vertex. For this exact label tuple let \(P\) be the
linear span of the \(O(H)\)-short integer vectors satisfying
\(q_\epsilon\mid L_\epsilon\) for every \(\epsilon\), taking
the short box large enough to contain the actual cube.
The span is homogeneous, not a translated slice. The actual
cube retains the same \(h,k\), both original gates and its
original weight. Only one positive cube is needed below;
other short vectors used to witness rank need not be positive
or friable.

The full congruence lattice has index \(D\) by integer CRT
(the start coefficient is \(1\) in every form), so four
independent short vectors are impossible. In any positive rank
\(j\), write \(B_j\) for the sup norm of the primitive Plücker
vector of \(P\). For \(p\mid q_\epsilon\), call \(p\)
automatic if \(L_\epsilon\) vanishes on the saturated lattice
\(P\cap\mathbb Z^4\) modulo \(p\). Let \(A\) be the product of
automatic primes and \(F=D/A\). Each other prime is an index
\(p\) restriction on that lattice, and CRT there gives exact
index \(F\). The \(j\) true short independent vectors give
\(B_j F\ll H^j\).

If \(j=3\), take the primitive normal
\(\nu=(\nu_0,\nu_1,\nu_2,\nu_3)\) of height \(B_3\).
At an automatic prime \(\nu\bmod p\) is proportional to
\((1,\epsilon_1,\epsilon_2,\epsilon_3)\), so
\(A\mid\nu_i(\nu_i-\nu_0)\) for \(i=1,2,3\).
At least one of these three integers is nonzero: otherwise
the primitive normal is, up to sign, a vertex form and
vanishes on a genuine positive root of our cube.
Hence \(A\ll B_3^2\), while \(B_3\ll H^3\) and
\(A\gg D B_3/H^3\). This would give \(D\ll H^6\),
a contradiction. Thus **the remaining short span has rank at
most two**, with no prescribed normal-height window.

In rank two change to the centered coordinates
\((S,h,k,d)=(2x+h+k+d,h,k,d)\). Use \(B_2\) for the
height of the primitive saturated wedge in these coordinates.
Discard the prime \(2\) from the label product for the
centered calculation only, a factor at most two. Its odd
part has the same congruences in centered coordinates.
The eight forms there are \(S+s\cdot(h,k,d)\), \(s_i=\pm1\),
twice the physical endpoints. Relative to a primitive
centered wedge \(w\), write
\[
       a=(w_{01},w_{02},w_{03}),\qquad
       b=(w_{23},w_{31},w_{12}),\qquad a\cdot b=0.
\]
For an automatic odd prime the relevant sign form annihilates
the plane, and contraction with \(w\) gives \(a=s\times b\)
modulo that prime. In particular it divides the integer
\[
       K=a_1a_2a_3+a_1b_2b_3+a_2b_3b_1+a_3b_1b_2 .
\]
Indeed put \(c_i=s_i b_i\) and \(\sigma=\prod s_i\), so
\(a_i=\sigma s_i(c_k-c_j)\) cyclically; expansion cancels
the resulting cubic. Now \(B_2\ll H^2\), and the product of
odd automatic primes is \(\gg D B_2/H^2\) by the two actual
short independent vectors. This exceeds \(O(B_2^3)\); thus
**\(K=0\) is an exact integer relation**, stronger than
the Plücker equation alone.

For distinct cyclic \(i,j,k\), the same automatic odd
product divides
\[
       Q_i=(a_i^2-(b_j+b_k)^2)(a_i^2-(b_j-b_k)^2).
\]
Not all \(Q_i\) vanish. If \(b=0\), a nonzero \(a_i\)
gives \(Q_i=a_i^4\). Otherwise \(a\cdot b=0\) gives a real
affine line of solutions \(s\) of \(a=s\times b\).
If \(Q_i=0\) and \((b_j,b_k)\ne(0,0)\), the projection
of this line meets a sign corner in coordinates \(j,k\).
On the common line parameter this means the two closed
interval conditions \(|s_j|,|s_k|\le1\) intersect.
With at least two live coordinates of \(b\), all three
pairs intersect and the intervals have a common point.
With just one live coordinate the other two constant
coordinates are forced to signs, with the live coordinate
free. Thus three zero \(Q_i\)'s would give \(s\in[-1,1]^3\)
annihilating the plane. Its form is a convex combination
of the eight centered vertex forms, all strictly positive
on the one actual cube, impossible. Consequently
\(A\ll B_2^4\) in centered coordinates (after the factor
at \(2\)), and
\[
                     B_2^3\gg D/H^2,\qquad
                     B_2\gg H^{1.573333\ldots}.
\]
This forces a cubic and a genuine height restriction in
rank two. A rank-one span contains at most one actual cube
with these labels: its cube vector is primitive by one
primitive \(h\)-book, and positivity fixes the ray's sign.
This is not a count of the admissible rays or planes, and
does not yet give a bound for the remaining collision mass.

## 9. Full private labels: counting a second short direction

This section counts genuine eight-root collisions in the low-overlap
region of §7. It does not estimate all short planes of §8. In
particular the modulus here uses each **full** private radical, not
its \(.84\) prefix. For each word \(X=(x,h,k,d)\) let
\(n_s=L_s(X)\) be its eight actual squarefree roots, where
\(s\in\{\pm1\}^3\) labels the vertices and
\[
  2L_s(X)=2x+h+k+d+s_1h+s_2k+s_3d.
\]
Assume, as in the preceding receiver, \(cH\le n_s\le H\) with
fixed \(c>0\), the two original \(C_\perp\) gates, and
\(\Gamma<H^{.157}\) for all six orientations of §7. The eight
weights remain the original product \(\prod_s f(n_s)\).

Write \(n_s=q_s m_s\), where \(q_s\) contains exactly the primes in
that slot and no other one, and \(m_s\) contains the rest. Let
\(\Omega_j\) be the product of the primes occurring in exactly \(j\)
slots, and \(a_j=\log_H\Omega_j\). One primitive \(h\)-book cannot
use the same prime in both endpoints, so \(j\le4\). The identity
for the six \(\Gamma\)'s in §7 and actual squarefreeness give
\[
  5a_2+6a_3+6a_4\le .942,\qquad
  \Omega=\Omega_2\Omega_3\Omega_4,\qquad
  \prod_s m_s=\Omega_2^2\Omega_3^3\Omega_4^4.
\]
Fix the \(\Omega_j\) and the incidence of their primes in the eight
slots. This fixes the \(m_s\), without recording any \(q_s\).
On dyads for the three \(\Omega_j\), the frozen smooth count gives
\(H^{(a_2+a_3+a_4)/3+o(1)}\) choices, uniformly using the dyadic
exponents up to \(O(1/\log H)\). There are only polylogarithmically
many dyad triples. Assigning the actual slots costs at most
\(256^{\omega(\Omega)}=H^{o(1)}\).

**Short-direction bound.** For fixed \(\zeta\ge0\), count only words
whose full lattice
\[
    \Lambda_{\rm priv}(X)
      =\{Z\in\mathbb Z^4: q_s\mid L_s(Z)\ \text{for every }s\}
\]
has a vector \(Y\) independent of \(X\) with
\(\|Y\|_\infty\ll H^{1+\zeta}\). Equivalently here this is a bound,
up to fixed constants, on its second successive minimum. There is
no positivity, smoothness, or weight assumption on \(Y\). The
total original weighted collision mass of these words is at most
\[
 H^{\,o(1)}\left(H^{.323+8\zeta}
                    +H^{1249/1500+6\zeta}\right).
\]
At \(\zeta=.01\) the larger exponent is \(1339/1500=.892666\ldots\),
strictly below the relative \(.900\) receiver by \(11/1500\).
This counts the entire branch with an independent \(O(H)\)-short
vector for the full labels, as well as the stated larger range.

To prove the bound, put \(\eta_s=L_s(Y)/q_s\in\mathbb Z\) and
\(r_s=\eta_s/m_s=L_s(Y)/n_s\). The true macro-height gives
\(|\eta_s|\ll H^\zeta m_s\), including signs and zero. Let
\(v_s=(1,s_1,s_2,s_3)^T,\ \chi(s)=s_1s_2s_3\), and set
\[
           G(r)=\tfrac18\sum_s \chi(s)r_s v_s v_s^T.
\]
In the space of real functions on the eight vertices, the
orthogonal complement of the affine functions is their product
with \(\chi\). Thus a coefficient vector \(u\) belongs to
\(W=\ker G(r)\) exactly when \(s\mapsto r_s v_s^T u\) is affine.
In particular the centered coefficient vector of \(X\) is in
\(W\), since this product gives the twice-evaluated roots of
\(Y\). We do not assume the coefficient vector of \(Y\) is in \(W\).

The seven distinct entries of \(G\) are the seven nonconstant
Walsh coefficients of \(r\). Rank zero would make \(r\) constant,
contrary to independence. All four diagonal entries coincide.
A nonzero real symmetric matrix of rank one with this property
must be proportional to \(v_s v_s^T\) for one of the eight \(s\):
its common diagonal is nonzero and all four coordinates of a
spanning vector have the same absolute value. This would force a
vertex of \(X\) to vanish. Rank four is also impossible. These
ranks refer to \(G\), not to the short-vector span of the lattice.

If the rank is three, record all eight \(\eta_s\). At fixed \(r\)
the kernel is a line, and contains at most one positive primitive
actual cube. Indeed \(X\) in the original integer coordinates is
primitive by a genuine primitive \(h\)-book, and \(L_s(X)>0\)
fixes the sign. The menu has exponent at most
\[
  (a_2+a_3+a_4)/3+2a_2+3a_3+4a_4+8\zeta
                      \le .680333\ldots+8\zeta.
\]

If the rank is two, every vertex functional restricts nontrivially
to the two-dimensional \(W\), by the same actual positive \(X\).
A proportionality class of restrictions has size at most four:
a nonzero vector in its common kernel is a nonzero affine
function on the cube vanishing at all those vertices. Such a
function has at most four zeros, by pairing signs along a
nonzero slope (or is a nonzero constant). There is consequently
a pair \(i,j\) of independent restrictions with
\(m_i m_j\ge(\prod_s m_s)^{1/4}\). For example, list the
proportionality classes contiguously and pair positions \(j\)
and \(j+4\), \(1\le j\le4\); all pairs cross classes and the
product of the four pair products is \(\prod_s m_s\).

Record this pair of indices and only the other six \(\eta_s\).
There is at most one rank-two completion for a certified pair.
Indeed, any changed omitted entry adds a nonzero scalar multiple
of \(v_i v_i^T\) or \(v_j v_j^T\). The two vectors are independent
modulo \(\operatorname{range}G=W^\perp\), by the certification.
Writing \(G=B C B^T\) with \(B\) full column rank and \(C\)
invertible, adjoining the changed vectors to \(B\) gives a
full-column-rank matrix with an invertible block-diagonal middle
matrix. The rank increases by exactly the number of changes,
regardless of signs. Hence the six entries determine \(r\) in
this branch. Their menu after counting the repeated primes costs
at most
\[
 H^{(a_2+a_3+a_4)/3+(3/4)(2a_2+3a_3+4a_4)+6\zeta+o(1)}
       \le H^{.523333\ldots+6\zeta+o(1)} .
\]
At fixed \(r\), two independent vertex evaluations determine
\(X\) in \(W\). They are two genuine smooth roots in the original
height range, so this costs at most \(H^{2/3+o(1)}\), with no
auxiliary-root stock. Finally the eight genuine weights cost
\(H^{-8(.044666\ldots)+o(1)}\) in both branches, as in §4.
These are positive upper counts: a deterministic choice of one
eligible \(Y\) for each \(X\) suffices, and no multiplicity of
witnesses is needed.

The residual low-overlap words can still have no independent
vector up to \(H^{1.01}\) in their full private lattice. Rank two
for the shorter prefixes of §8 does not imply membership in
this paid range. This argument does not bound the remaining eight-root collision
mass at the required exponent. This is
not an absolute four-root energy bound or a proof of S01.

## 10. Mixed same-\(k\) and cross-face repeated primes

Keep the two original faces, each consisting of two \(k\)-books
separated by the same actual \(h\). On either face the original
\(C_\perp\) gate allows a prime on at most one \(h\)-shore. A
prime present twice on one face thus divides the same actual
\(k\). Its occurrences on the other face are then either zero
or two. Hence no prime occurs in exactly three slots.

For a genuine all-distinct collision, let \(Q\) be the product of
the primes dividing \(k\) that occur in at least one actual
root, and \(R\) be the product of the primes occurring in both
faces. Put \(G=\Omega_4\). Exact slot incidence gives
\[
 \gcd(Q,R)=G,\qquad \operatorname{lcm}(Q,R)=\Omega,\qquad
                  QR=\Omega G=\Omega_2\Omega_4^2.
\]
For instance, a prime occurring twice in the same face belongs to
\(Q\), while any other repeated prime belongs to \(R\). These
products and all subsequent splits are squarefree.

**Mixed payment.** For any fixed \(0<\gamma<1\), the portion with
\(QR\ge H^\gamma\) has weighted mass
\[
                         \ll H^{.976-\gamma/3+o(1)} .
\]
Thus \(\gamma>.228\) pays this branch of the relative \(.900\)
receiver, without requiring any independent lattice direction.

Fix the actual \(Q\), and fix its first-face owner product \(A\):
these are the primes of \(Q\) appearing on the first face,
counted once each. Split \(A=ab\) into its two \(k\)-books. There
are \(H^{o(1)}\) such splits for fixed \(Q\). For fixed \(k\), the
first book, after division by \(a\), has at most
\(\Psi(H/a;y)\) choices. Sum the second book over \(Q\mid k\)
before making this pointwise bound for the first. After division
by \(b\) its two genuine roots are smooth up to \(H/b\) and in
the same unit class modulo \(Q/b\): a prime in \(Q/b\) either
belongs to the other shore or is absent from this face. Choose
the first normalized root, then count the second in the true AP
of index length \(O(1+H/Q)\). The first-face weighted cap, with
the same \(k\) recovered from this book and \(h\) recovered from
the two books, is therefore
\[
      m^4\,H^{1+o(1)}(AQ)^{-1/3}.
\]
Here \(Q\le k\le H\). The uniform AP cap for \(J\) available
indices is \(H^{o(1)}(1+J)^{1/3}\) in the fixed frozen palette:
in a unit class one can bin the roots smaller than \(J\)
directly, and each larger smooth root has a smooth divisor
between \(J\) and \(yJ\), coprime to the step. For each such
divisor at most \(O(1)\) of the \(J\) indices qualify. Rankin
gives the stated cap, with \(J\) bounded below by one. In a
nonunit class one first divides the common gcd of residue
and step, retaining smoothness of candidate roots and exactly
the same index span.

Once the first actual face is fixed, \(R\) is a divisor of its
literal four-root product, a menu of \(H^{o(1)}\) possibilities.
Let \(B\mid Q\) be the second-face owner product. The relations
\(AB=QG\) and \(\gcd(B,R)=G\) follow from the same slot
incidence. Record one actual second-face slot for each prime
in \(B\cup R\), at cost \(H^{o(1)}\); this prescribes a CRT
class for its base \(x'\) at the *same* \(h,k\), of modulus
\[
                       \operatorname{lcm}(B,R)=QR/A.
\]
Compatible choices give just one class; all others can be
discarded. The AP bound, also when \(QR/A>H\), is at most
\(m^4 H^{o(1)} (1+HA/(QR))^{1/3}\) including the other three
root weights. Since \(QR\ge H^\gamma\) and \(\gamma<1\), this
is at most \(m^4 H^{(1-\gamma)/3+o(1)}A^{1/3}\). Multiplying
cancels \(A\). The only global menu is the actual smooth \(Q\),
summed with \(Q^{-1/3}\); the frozen Euler product
\(\prod_{p\le y}(1+p^{-1/3})=H^{o(1)}\) suffices. Finally
\(m^8\le H^{-.357333\ldots+o(1)}\) yields the claimed exponent.
There is no second global \(R\) menu.

For comparison, if only four-slot primes were used, the
condition would be \(G\ge H^{\gamma/2}\). The mixed bound can
apply when neither that test nor the original maximum-\(\Gamma\)
test of §7 applies. In an enlarged finite palette at
\(H=3{,}200{,}000{,}000,\ y=100{,}000\), the true word with
\[
 (x,h,k,d)=(1543525530,308547421,197835876,491985900)
\]
has precisely the repeated primes \(2,3\) in four slots and
\(5\) in two slots. It gives \(Q=6,\ R=30,\ G=6,\ \max\Gamma=30\)
and \(QR=180\), so it meets \(QR>H^{.229}\) with
\(\max\Gamma<H^{.156}\) and \(G<H^{.114}\). All eight roots are
distinct and squarefree, and both original gates hold. This
finite enlarged-palette check illustrates only the arithmetic
distinction, not coverage at the natural cutoff.

**Interaction with §9.** After paying \(QR\ge H^{.229}\) and the
high-\(\Gamma\) branch of §7, we have \(a_3=0\),
\(a_2+2a_4\le .229\), and \(5a_2+6a_4\le .942\).
The base six-entry ratio-menu exponent is now bounded by
\[
 \tfrac{11}{6}a_2+\tfrac{10}{3}a_4
   =\tfrac1{12}(5a_2+6a_4)+\tfrac{17}{12}(a_2+2a_4)
   \le .402916\ldots.
\]
For the eight-entry menu the analogous coefficients are
\(1/12,23/12\), giving \(.517416\ldots\). With the same original
weights the resulting exponents are at most
\(.71225+6\zeta\) and \(.160083\ldots+8\zeta\), respectively.
Thus in this residual region \(\zeta=.03\) also pays the
short-direction branch (its exponent is at most \(.89225\)).
Neither argument bounds the remaining low-overlap words whose
full private lattice has no independent auxiliary vector of
this size. In particular there is still no main S01 proof.
