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

## 6. An unconditional upper on a truly high coefficient tail

Here is a stronger weighted, no-dyad version with no supplied host.
Fix constants \(c,b>0\). Suppose the original uncleaned stock satisfies
\[
 \sum_{\{s:\ r_4(s)\ge R_0\}}r_4(s)^2\ge bT,
 \qquad R_0\ge c\,T_6\sqrt{T_4/T}.
 \tag{8}
\]
Then
\[
                    T\ll_{c,b,f,\epsilon} M^\epsilon n^4.
 \tag{9}
\]
In particular this applies to a fixed fraction of the eighth mass with
\(r_4(s)\ge c T_4\), by \(T_6^2\le T_4T\). If \(T_6\) is close
to its minimum \(T/n^2\), the cutoff in (8) is appreciably lower.
An \(n^{-o(1)}\) fraction of this cutoff is not a fixed constant;
no statement about the general \(n^{1+\delta}\) coefficient range
is implied.

**No-loss weighted link.** For any set \(S\) of exact levels put
\(w(s)=r_4(s){\bf1}_S(s)\), \(U=\sum w(s)^2\) and
\(D_z=\sum_{u\in B}w(z+u)\), with \(B\) the distinct physical head
scores. Each score has at most three physical raw heads, hence
\[
 \sum_z r_3(z)D_z \ge U/3,\qquad
 \sum_{z:r_3(z)>0}D_z^2\ge U^2/(9T_6).
 \tag{10}
\]
On the same true triple support, put
\(d_z=|\{u\in B:z+u\in S\}|\).
Cauchy in each row gives
\(D_z^2\le d_z\sum_{u\in B}w(z+u)^2\).
Summing its second factor over \(z\) gives at most \(nU\).
Consequently the translate \(S-z\) of these very levels contains
at least \(U/(9nT_6)\) distinct actual root scores for **some
true triple score** \(z\). This is the weighted version of (6),
requiring no dyad and no \(L\) loss. It is an unconditional
receiver if the actual \(S\) lies inside an independently supplied
small host.

For the high tail \(S\) of (8), \(U\ge bT\). The total diagonal
term in \(\sum_z D_z^2\) is at most \(nU\). If this does not get
absorbed by half of \(U^2/(9T_6)\), (9) already follows from
\(T\ll_b nT_6\le C_b n\sqrt{T_4T}\) and \(T_4\ll Ln^2\).
Otherwise the nonzero wedges in (10), extending \(z\) to all
integers on the upper side, give
\[
 U^2/(C T_6)\le
  \sum_{c'\ne0} r_{B-B}(c')\,(w*\widetilde w)(c')
     \le \sqrt{T_4}\,\|w*\widetilde w\|_2 .
 \tag{11}
\]
Here tilde reverses the integer argument. This uses the true fourth
moment, not a subpower pointwise multiplicity bound. Since
\(\|w\|_1\le U/R_0\), the probability measure \(\mu=w/\|w\|_1\)
has \(\|\mu*\widetilde\mu\|_2\gg_{b,c}\|\mu\|_2\).
Indeed the squared ratio is \(\gg U R_0^2/(T_4T_6^2)\).

**Actual positive mass in a fixed-rank score host.**
Symmetrize \(\mu\) by \(\nu=(\mu+\widetilde\mu)/2\). Positivity gives
\(\nu*\nu\ge(\mu*\widetilde\mu)/2\) and
\(\|\mu\|_2/\sqrt2\le\|\nu\|_2\le\|\mu\|_2\).
Apply [Tao, Weighted Balog–Szemerédi–Gowers, Lemma 4.0.19](https://terrytao.wordpress.com/wp-content/uploads/2021/05/expander-book.pdf#page=100)
in \(\mathbb Z\). It gives a bounded-doubling approximate group of
size \(O_{b,c}(\|\mu\|_2^{-2})\) whose translate or reflection carries
a fixed positive \(\mu\)-mass. Ordinary fixed-doubling Freiman in
\(\mathbb Z\) now gives a fixed-rank proper GAP \(\mathcal P\) of volume
\[
 V\ll_{b,c}\|\mu\|_2^{-2}\le C_{b,c} U/R_0^2
       \ll_{b,c} (T/T_6)^2/T_4 .
\]
This use of constant-doubling Freiman is not polynomial Freiman–Ruzsa
over the integers. In the actual set \(S_0=S\cap\mathcal P\),
Cauchy and the fixed \(\mu\)-mass give
\(\sum_{s\in S_0} r_4(s)^2\gg_{b,c} U\), since
\(|\mathcal P|\ll_{b,c}\|w\|_1^2/U\).

Put \(Y=T/(nT_6)\). The no-loss root read from (10) on this *same*
\(S_0\) gives \(\gg_{b,c}Y\) actual roots' scores inside one
translate of \(\mathcal P\). But \(T_4\gg n^2\), so \(V\ll_{b,c}Y^2\).
For the fixed rank \(r\), cubic GAP occupancy gives at most
\(L Y^{2r/(2r+1)}\) roots. This forces \(Y\le L\) (absorbing a fixed
power into the height loss). Finally
\(Y\ge\sqrt T/(Ln^2)\) by sixth-moment interpolation, proving (9).
All weights are original nonnegative \(r_4\) or their exact
squares; neither a new Fourier band nor a known score interval is
required for this particular branch.

## 7. A many-row receiver on the actual differences of heavy levels

The [arbitrary-period binary window theorem](https://github.com/Su-long-ai/math/blob/aa6a4259/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#remove-the-squarefree-restriction-for-every-fixed-cubic)
also applies to \(f(x)-f(y)\) instead of \(f(x)+f(y)\), with the same
\(L(n+V^{2/3})\) bound for a length-\(V\) AP. In the derivative
argument, the fixed inner target is \(f(x)-b\) and the fixed outer
residue is \(b+f(y)\); the real bound uses the same absolute
slope. In the pure case one can instead replace \(y\) by \(-y\)
and enlarge the input by its reflection. There is no change to the
period or the true score-difference label.

Suppose that \(S-S\), or merely the actual linked shifts from the
graph in §2, is covered by \(J\) APs of total length at most \(K|S|\).
Steps may differ and need not be squarefree. The binary theorem
and concavity give \(\ll L[nJ+J^{1/3}(K|S|)^{2/3}]\) distinct
true shift labels at most. But §3 supplies
\(\gg \mathcal T/(L T_6)\gg\sqrt T/(Ln)\) distinct such labels
on a dominant dyad. Thus
\[
 \frac{\sqrt T}{n}
     \ll L\{nJ+J^{1/3}(K|S|)^{2/3}\}.
\]
Using \(|S|\ll T/R^2\), we obtain the explicit alternative
\[
 \sqrt T\ll L n^2J
 \quad\text{or}\quad
 R\ll L n^{3/4}J^{1/4}K^{1/2}T^{1/8}.
 \tag{12}
\]
This uses the true **difference levels**, rather than replacing the
quartet-score population by a whole GAP before counting it.

For a supplied rank-\(r\) coefficient box containing \(S\) with
volume \(O_r(|S|)\), slice its difference box along a longest axis.
The difference box is the union of \(O_r(J)\) APs with total length
\(O_r(|S|)\), where \(J\) is the product of the short side lengths.
Properness is unnecessary. If \(T=n^{5+\delta}\), \(J=n^j\),
\(R=n^\rho\), a strict margin in
\[
 j<(1+\delta)/2,\qquad \rho>(11+\delta)/8+j/4
\]
therefore excludes that dominant dyad. This can beat the fixed-rank
occupancy threshold of §5 for decidedly unbalanced ranks two or
higher. At a balanced rank-two box with \(R\) near \(n^2\), the
short-side product is already at the first inequality's boundary;
no improvement on that boundary is claimed.

For a nondegenerate depressed cubic the same audited local proof
gives the finer \(L(n+V^{2/3}q^{-1/3})\) count. If all actual steps
in the supplied cover are at least \(Q_0\), the second alternative
of (12) improves to
\[
 R\ll L n^{3/4}J^{1/4}K^{1/2}T^{1/8}Q_0^{-1/4}.
\]
For \(Q_0=n^\zeta\) the strict second threshold is now
\(\rho>(11+\delta)/8+j/4-\zeta/4\). In particular a genuinely
superlong integer step near \(n^2\) can make this receiver useful
even at the smallest heavy multiplicities, when the other
short sides meet the first strict inequality. The \(q^{-1/3}\)
refinement does not apply to arbitrary raw-dilated pure-cube data;
for pure cubics only use (12) without further arithmetic control.

More generally, if \(S\) is a union of \(J_0\) length-balanced or
unbalanced APs of a *common step*, with total length \(O(|S|)\), its
difference set is covered by \(J_0^2\) APs of aggregate length
\(O(J_0|S|)\), simply by comparing each pair of original rows.
In the near-maximal multiplicity range \(R=n^{2-o(1)}\), (12)
then excludes \(J_0<n^{(1+\delta)/4-\epsilon}\).
For \(\delta<1/3\), this can allow more AP rows than the
\(J_0<n^{\delta-\epsilon}\) bound provided by the direct union
receiver on \(S\). No such AP cover is supplied by BSG for general
data; above we only pay an actually supplied cross-level cover.

## 8. Boundary of currently available upper estimates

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


**Verified physical regression for §§1–3.**
[GitHub Actions 48827853823, job 150133884597](https://github.com/Su-long-ai/math/actions/runs/48827853823/job/150133884597)
checks the full clean triple and quartet weight comparison, actual
integer wedge count, and two-rung ladders with 24 distinct raw roots.
It reads \(1{,}109{,}351\) genuine distinct-score wedges on 58 positive
pure roots and \(2{,}171{,}877\) on 59 signed nonpure roots. For example,
the positive heads \(30,36\) have 956 common triple-score origins
in the selected actual finite dyads. These are finite checks of the
physical graph, not power-excess samples or evidence for the missing
general cross-layer upper.
