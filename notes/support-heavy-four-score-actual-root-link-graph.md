# The same heavy quartet-score layers have large energy along literal head chords

Let \(A\) be any set of \(n\) actual integers of height at most \(M\),
\(f\) a fixed integral cubic, and \(T\) the original eighth moment.
Write \(L=M^{o(1)}\), with polynomial height relative to \(n\) when
using power exponents. Let \(B=f(A)\), and let \(S\) be a genuine dyadic
set of exact four-root scores (same sign on one shore). A consequence
of a fixed-power excess on the original physical stock is
\[
 \sum_{\substack{c\in B-B\\c\ne0}}r_{S-S}(c)^2
     \ \gg\ L^{-1}|S|^2 n^{1+\delta}
       \quad\text{for some such actual }S,
 \qquad T\ge n^{5+\delta}.
 \tag{1}
\]
All the shifts contributing to this necessity are exact differences of
two true root scores. No high Fourier-angle hypothesis, named prime,
or arithmetic template is involved. This is distinct from the
[fixed opposite-pivot rich triple-pair supply](https://github.com/Su-long-ai/math/blob/d370007fba62fee2c904cd9a5700f7d3445b71e7/checkpoints/original-shared-pivot-private-affine-frame-obstruction.md):
here one *unchanged* true triple can be completed by **either** of two
persistent raw heads to **two rich four-root mother levels**, not two
different rich three-root levels at a fixed pivot difference.

Equivalently, an absolute upper
\[
 \sum_{c\in (B-B)\setminus\{0\}}r_{S-S}(c)^2\le Ln|S|^2
 \tag{2}
\]
for the actual heavy level dyads would close the target. The theorem
only gives a direct test/receiver using this *actual cross-level*
statistic. It does not prove (2) on arbitrary sparse inputs.

## 1. Clean original stock and the true cross-layer graph

By a fixed rational shift/scale one may use a centered cubic to
state the exceptional binary sum. For all ordinary score differences
\(d\ne0\), a physical ordered pair of roots of score difference \(d\)
has at most \(L\) representations: use
\(f(x)-f(y)=(x-y)Q(x,y)\), then the nonzero divisor \(x-y\)
makes the remaining univariate polynomial a genuine quadratic.
A pair sum has the same property outside its single central score,
by \(P(u)+P(v)=(u+v)(u^2-uv+v^2+\kappa)\) after centering.
At the exceptional target there are \(O_f(n)\) actual pairs
by degree. A score itself has \(O_f(1)\) raw preimages.

It follows that every \(r_3(z)\) is at most \(Ln\): fix a root
and read the binary sum; the exceptional two-root value arises for at
most \(O_f(1)\) choices of the fixed root. Also \(r_4(s)\le Ln^2\)
by summing over its first root. Call a quartet or triple clean when
it has distinct raw roots and no centered-exceptional same-sign pair.
In a fixed score layer, a clean triple containing any specified
physical root has only \(L\) possibilities. The nonclean quartet
count over all scores is \(O_f(n^3)\), since any repeated raw root
or exceptional binary pair costs \(O_f(n)\) before the other two
roots are selected. Thus pairs of same-score quartets with either
nonclean side cost \(Ln^5\) in the original octet stock, using
the pointwise \(r_4(s)\le Ln^2\) before any dyad choices.
This is a physical deletion, not changing the surviving multiplicities.

When \(T/n^5\) exceeds the subpower budgets, select an actual
dyad \(S\) in the cleaned quartet scores with \(R\le r_4^\circ(s)<2R\)
and \(\mathcal T=R^2|S|\gg T/L\). Thus \(R\gg T/(Ln^4)\).
Write \(W=R|S|=\mathcal T/R\); this is the original one-shore
mass up to its constant dyadic factors. In each such layer, discarding
heads whose residual clean triple score \(z\) has
\(r_3^\circ(z)<R/(2n)\) costs at most \(R/2\) completions.
Dyad the remaining triple scores over all these vertices together:
some actual set \(Z\) of scores \(H\le r_3^\circ(z)<2H\)
retains \(\gg W/L\) clean quartets through their first physical head,
with \(R/(Ln)\le H\le Ln\) and \(|Z|\le n^3/H\).

Construct the simple graph \(Z\times A\) with edge \(z\sim x\)
exactly when \(z+f(x)\in S\). It has \(e\gg W/(LH)\) edges,
as each edge represents at most \(2H\) clean rows in the preceding
count. Conversely an edge in this graph, for \(H\gg L\), is physically
valid: among the \(H\) clean triples at \(z\), forbid the root \(x\)
and the bounded number of possible values of a new exceptional
partner of \(x\). This removes \(O_f(L)\) triple choices.
There is no independence assumption between \(S,Z\) or the heads.

## 2. Cross-layer cap and directional energy on the same levels

Let \(d(z)\) be the graph's degree on the triple-score side.
The same dyad satisfies
\[
  H^2|Z|\le \min(Hn^3,T_6),\qquad
  T_6=\sum_z r_3(z)^2\le T_4^{1/2}T^{1/2}\ll Ln\sqrt T .
\]
Put \(D=\min(Hn^3,T_6)\). By Cauchy, and subtracting at most a bounded number of equal-score
neighbours per actual \(x\), the number of genuine wedges
\((z,x,y)\) with different scores \(f(x)\ne f(y)\) is
\[
 U\gg e^2/|Z| \gg W^2/(L D),
 \tag{3}
\]
provided \(W\gg Ln^3\), using \(e/|Z|\gg W/(Ln^3)\) to
remove the diagonal wedges before using the stronger \(T_6\) bound;
below this size
\(\mathcal T=RW\ll Ln^5\) already. Each wedge lands at
the **literal original** integer levels \(s=z+f(x)\),
\(s+c=z+f(y)\), where \(c=f(y)-f(x)\).
Counting with the binary divisor bound gives
\[
 U \le L\sum_{c\in (B-B)\setminus\{0\}} r_{S-S}(c).
 \tag{4}
\]
Cauchy over the at most \(n^2\) score shifts in (4) and (3) yields
\[
 \mathcal E_B(S):=
 \sum_{c\in (B-B)\setminus\{0\}}r_{S-S}(c)^2
 \gg \frac{W^4}{L n^2 D^2}
 = |S|^2\frac{\mathcal T^2}{L n^2 D^2}.
 \tag{5}
\]
Since \(D\le Ln\sqrt T\) and \(\mathcal T\gg T/L\), this gives
\(\mathcal E_B(S)\gg |S|^2T/(Ln^4)\), proving (1).
For a fixed dyad, the price is
\[
 \mathcal T \ll L n^5+
           L nD \frac{\sqrt{\mathcal E_B(S)}}{|S|}.
\]
In a dominant dyad this yields \(T\ll Ln^5+
Ln^4\,\mathcal E_B(S)/|S|^2\), proving the sufficient threshold (2).
Using only \(D\le Hn^3\) would give the weaker
\(n^{2\delta-o(1)}\) rather than \(n^{1+\delta-o(1)}\) in (1).

A second sufficient criterion is that all pairs of distinct-score
physical heads have at most \(J\) common \(z\) in the actual graph.
Indeed \(U\le n^2J\) gives \(\mathcal T\ll Ln^5+Ln^3\sqrt{DJ}\)
using \(R\le Ln^2\). In a dominant dyad the actual converse
under a power excess forces
\(J\gg T^{3/2}/(Ln^7)\ge n^{1/2+3\delta/2-o(1)}\).
Thus \(J\le n^{1/2+o(1)}\) already suffices at the fifth scale. This can be tested
without replacing the shifted score set by a chosen AP. Similarly
one can bound \(\mathcal T\) via the restricted sum in (4) if that
directional first moment, not its maximum, is available.

## 3. Many different shifts and original private ladders

After discarding ordered raw head pairs with fewer than
\(W^2/(L D n^2)\) common \(z\)'s (making the constant in the lower
cutoff small) a positive proportion of \(U\) remains. A single
ordered pair has at most \(|S|\) common \(z\)'s, one for each
left mother level. Thus there are at least
\[
 \frac{W^2}{L D |S|}
   = \frac{\mathcal T}{L D}\ge n^{3/2+\delta/2-o(1)}
\]
different paired heads after an additional \(L\) cost for their
distinct score shifts. At *each* such pair there are
\(n^{1/2+3\delta/2-o(1)}\) or more common scores \(z\).

For fixed such heads \(x,y\), choose
\(k=n^{\delta-o(1)}\) different origins \(z_j\) with associated
actual clean triples. Each successive origin has boundedly many
conflicts with each earlier origin from demanding that all levels
\(z_j+f(x), z_j+f(y)\) be distinct. Once the origin is chosen,
avoiding all earlier raw roots and the two persistent heads removes
at most \(O(kL)\) of the \(H\) available triples. Since
\(H\ge R/(Ln)\) and \(R\ge n^{1+\delta-o(1)}\), \(k\) with a
sufficient subpower loss makes the greedy choice work. The resulting
three-root sets are jointly private. Use the same unchanged triple
with either genuine head; the two mother levels are both in \(S\).
At each of the \(2k\) actual mother levels one can additionally take
a distinct clean quartet, jointly private with the persistent heads,
all the selected triples and all other extra quartets. Forbidding
one physical root costs at most \(Ln\) quartets at any of these
levels, against at least \(R\) available. This greedy step pays
only on the chosen actual levels and does not presume that arbitrary
level pairs share a genuine triple. In particular, \(k=2\) gives a
true geometric rectangle of four distinct integer scores with many
alternative completions; there is no claimed independence of the
persistent two heads.

## 4. A compactness consequence near the very highest multiplicities

As \(E(S)\ge\mathcal E_B(S)\), (5) on a dominant dyad also gives
\[
 E(S)/|S|^3\gg R^2/(Ln^4).
\]
Thus if \(R\ge n^{2-\eta}\), the standard Balog–Szemerédi–Gowers
theorem gives a genuine \(S'\subset S\) of size
\(\ge L^{-1}|S|\,n^{-O(\eta)}\) and doubling at most \(Ln^{O(\eta)}\).
This is a score-layer inverse, independent of angular amplitude.
It is not fixed-rank containment on its own. It retains genuine
binary-score data as follows. Each of the \(S'\) levels has at least
\(R\) original clean quartets; average their first two actual raw
roots over at most \(n^2\) possibilities. A resulting fixed physical
prefix has a true binary-score population in a single translate of
\(S'\) of cardinality at least \(R|S'|/(Ln^2)\), by binary divisors
on its two remaining slots. For near-maximal \(R=n^{2-o(1)}\) this
is a density \(n^{-o(1)}\) of \(S'\) itself, not a near-full
\(n^2\) dictionary at arbitrary \(\delta\). No small-rank cover or
an all-sparse upper is inferred from this consequence.

## 5. The same sixth budget reads a square-root-size actual root slice

Let \(S_0\subset S\) be any subpopulation of levels and set
\(W_0=R|S_0|\). Redo the triple dyad selection for this set, so the
actual dominant \(H_0\ge R/(Ln)\) is retained. On that graph,
\[
 \max_{z\in Z_0}d(z)\ge \frac{e_0}{|Z_0|}
 \gg \frac{W_0 H_0}{L T_6}
 \gg \frac{R^2|S_0|}{L n T_6}.
 \tag{6}
\]
The graph for \(S_0\) therefore supplies a *single actual triple score*
\(z\) whose translate \(S_0-z\) contains that many distinct original
raw roots' cubic scores (up to the bounded score multiplicity).
This is not the pigeonhole bound \(W_0/n^3\) from a single average
over all three-root records. One gains by using the same physical
sixth moment and the already necessary \(H_0\ge R/(Ln)\).
There are at least \(e_0/(2n)\) such \(z\)'s at half the average
degree, since the full graph's \(Z_0\)-degrees are at most \(n\).
For \(S_0=S\) dominant the bound in (6) is
\(\gg \sqrt T/(Ln^2)\), i.e. \(n^{(1+\delta)/2-o(1)}\).
For a subset \(S_0\) it loses only its true density \(|S_0|/|S|\).

Consequently, if the same \(S_0\) sits in a supplied fixed-rank
integer progression of rank \(r\) and volume \(V\), the
[actual cubic GAP occupancy theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-fixed-rank-cubic-score-prime-quotient.md)
applied to \(S_0-z\) forces
\[
 V^{r/(2r+1)}\gg \frac{R^2|S_0|}{L n T_6}.
 \tag{7}
\]
This includes nonproper coefficient boxes. For example, if all of the
dominant dyad fits in rank \(r\) at its own volume up to a subpower
and \(R=n^\rho,\ T=n^{5+\delta}\), then necessarily
\[
                 \rho\le 2-\frac{1+\delta}{4r}+o(1).
\]
Thus a sufficiently high dyad cannot occur in that actual host for
any fixed rank, without an amplitude condition. In the high-\(R\)
Balog–Szemerédi–Gowers branch of §4, if its output \(S'\) is
further supplied such a box with
\(V\le |S|n^{O(\eta)}\), the square-root-size read (6) beats the
occupancy exponent by \((1+\delta)/(2(2r+1))-O_r(\eta)\).
The small-doubling conclusion of §4 alone does not supply fixed
rank or this volume, so it does not close the general branch.

## 6. An unconditional upper on genuinely top coefficients

The polylogarithmic/subpower losses can be avoided in the additive
inverse itself by taking **all** triple scores at once. This closes a
real branch without asking for a supplied host. Fix constants \(c,b>0\).
If
\[
  \sum_{\{s:\ r_4(s)\ge c\,T_4\}} r_4(s)^2 \ge b\,T,
  \tag{8}
\]
on the original uncleaned stock, then
\[
                    T \ll_{c,b,f,\epsilon} M^\epsilon n^4.
  \tag{9}
\]
The threshold is a fixed fraction of the alphabet's **own fourth
moment** \(T_4=\int|F|^4\), not a bare assertion that some scores exceed
\(n^{1+\delta}\).

Indeed \(r_4(s)\le T_4\) by Fourier extraction and the triangle
inequality. From the finitely many dyads between \(cT_4\) and \(T_4\)
choose \(S\) with \(r_4(s)\asymp R\), \(\mathcal T=R^2|S|\gg_{c,b}T\).
Here do **not** delete exceptional or repeated-root quartets:
the requested bound is \(n^4\), and no cleaning is needed for this
argument. The raw binary and triple pointwise bounds above
(\(r_3(z)\le Ln\), \(T_4\le Ln^2\)) are valid before cleaning.

For every true triple score \(z\), take
\(d(z)=|\{u\in B:z+u\in S\}|\) with **distinct scores** as head labels.
Every label has between one and three physical preimages, so
\(\sum_z r_3(z)d(z)\asymp W=R|S|\) with absolute factors.
Cauchy gives \(\sum_z d(z)^2\ge W^2/(C T_6)\), and
\(\sum_z d(z)\le n|S|\) exactly. If the latter cannot be absorbed
into half of the former, then \(\mathcal T\ll nT_6\), so
\(T\ll_{c,b}n^2T_4\ll Ln^4\) already.
Otherwise the nonzero sum of the same physical wedges satisfies
\[
 W^2/(C T_6)\le \sum_{c'\ne0}r_{B-B}(c')\,r_{S-S}(c')
              \le \sqrt{T_4 E(S)} .
\]
The last inequality uses the actual fourth moment, not an
\(L\)-bounded pointwise difference multiplicity. Since
\(T_6^2\le T_4 T\), it follows that
\[
 \frac{E(S)}{|S|^3}
   \gg \frac{\mathcal T}{T}\left(\frac{R}{T_4}\right)^2
   \gg_{c,b}1 .
\]
Thus ordinary Balog–Szemerédi–Gowers and Freiman's theorem in
\(\mathbb Z\) give \(S_0\subset S\), \(|S_0|\gg_{c,b}|S|\), contained
in an integer GAP of fixed rank \(r=O_{c,b}(1)\) and
volume \(O_{c,b}(|S|)\). This use of constant-doubling Freiman does not
invoke polynomial Freiman–Ruzsa over the integers.

Apply the proof of (6) to that **same** \(S_0\) without cleaning:
a physical true triple score \(z\) gives at least
\(\sqrt T/(Ln^2)\) distinct raw roots in the translate
\(S_0-z\). (Only \(r_3\le Ln\), its sixth-square norm,
and the lower dyad \(r_4(s)\ge R\) enter.) The fixed-rank occupancy
theorem then gives with \(a=r/(2r+1)<1/2\)
\[
 \frac{\sqrt T}{Ln^2}
  \ll_{c,b} |S|^{a}\le C_{c,b}(T/R^2)^a
  \ll_{c,b}(T/n^4)^a ,
\]
since \(R\ge cT_4/2\gg_c n^2\). Hence
\((T/n^4)^{1/2-a}\ll L\), proving (9); the fixed power of \(L\)
is absorbed into \(M^\epsilon\). Thus any fixed-power eighth excess
must lie at \(o(T_4)\) coefficient height in the sense of (8).
An \(n^{-o(1)}\) fraction of \(T_4\) is not a fixed constant and
does not permit this rank/volume step. The generic middle
multiplicities remain open.

## 7. Boundary of currently available upper estimates

The ordinary sixth moment alone gives
\(T_6\ge \mathcal T/n^2\), and by interpolation
\(T_6\le L n\sqrt T\). It improves the cross-layer lower through
\(D\) above, but does not give the complementary upper in (2).
[Hughes–Wooley, §§2 and 4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=12)
prove the actual sparse fourth and eighth restriction bounds;
the eighth has an additional raw-interval height \(M\) factor.
Their two-coordinate tenth bound also has that raw-height factor
(Theorem 2.1 and (2.3)), and imposing a second moment condition
first does not supply it on the original stock.
The \(13/4\) sixth estimate in [Maynard, §3.4](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70554)
is the smooth complete-height bound in Vaughan's method, not an
\(n^{13/4}\) theorem for an arbitrary sparse set of \(n\) roots.
Even ambient \(M^{13/4}\) would give \(n^{13/2}\) at critical height.
For the pure positive case [the discussion in
*The sums and differences of four \(k\)-th powers*](https://arxiv.org/pdf/0912.1527#page=3)
records Hooley's pointwise \(s^{11/18+\epsilon}\) upper for four
positive cubes; at \(s\asymp M^3,\ M\asymp n^2\) this is
\(n^{11/3+o(1)}\), weaker here than the binary-divisor \(Ln^2\) cap.
None is an all-sparse upper for the score-dependent directional
energy or the many-head middle links. This is a concrete missing
estimate, not a further amplitude selection or a new endpoint model.
