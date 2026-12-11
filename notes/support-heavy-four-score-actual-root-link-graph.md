# The same heavy quartet-score layers have large energy along literal head chords

Let \(A\) be any set of \(n\) actual integers of height at most \(M\),
\(f\) a fixed integral cubic, and \(T\) the original eighth moment.
Write \(L=M^{o(1)}\), with polynomial height relative to \(n\) when
using power exponents. Let \(B=f(A)\), and let \(S\) be a genuine dyadic
set of exact four-root scores (same sign on one shore). A consequence
of a fixed-power excess on the original physical stock is
\[
 \sum_{\substack{c\in B-B\\c\ne0}}r_{S-S}(c)^2
     \ \gg\ L^{-1}|S|^2 n^{2\delta}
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
 \sum_{c\in (B-B)\setminus\{0\}}r_{S-S}(c)^2\le L|S|^2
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
By Cauchy, and subtracting at most a bounded number of equal-score
neighbours per actual \(x\), the number of genuine wedges
\((z,x,y)\) with different scores \(f(x)\ne f(y)\) is
\[
 U\gg e^2/|Z| \gg W^2/(L H n^3),
 \tag{3}
\]
provided \(W\gg Ln^3\); below this size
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
 \gg \frac{W^4}{L H^2 n^8}
 = |S|^2\frac{\mathcal T^2}{L H^2 n^8}.
 \tag{5}
\]
Since \(H\le Ln\), this proves (1). For a fixed dyad, rearranging
(5) gives the explicit price
\[
 \mathcal T \ll L n^5+
           L Hn^4 \frac{\sqrt{\mathcal E_B(S)}}{|S|}.
\]
The formulation with \(H\) records that *true* triple-layer weight,
not the raw pointwise bound inserted prematurely.

A second sufficient criterion is that all pairs of distinct-score
physical heads have at most \(J\) common \(z\) in the actual graph.
Indeed this gives \(U\le n^2J\) and hence
\(\mathcal T\ll Ln^5(1+\sqrt J)\); the actual converse under a
power excess forces \(J\ge n^{2\delta-o(1)}\). This can be tested
without replacing the shifted score set by a chosen AP. Similarly
one can bound \(\mathcal T\) via the restricted sum in (4) if that
directional first moment, not its maximum, is available.

## 3. Many different shifts and original private ladders

After discarding ordered raw head pairs with fewer than
\(W^2/(L H n^5)\) common \(z\)'s (making the constant in the lower
cutoff small) a positive proportion of \(U\) remains. A single
ordered pair has at most \(|S|\) common \(z\)'s, one for each
left mother level. Thus there are at least
\[
 \frac{W^2}{L H n^3|S|}
   = \frac{\mathcal T}{L H n^3}\ge n^{1+\delta-o(1)}
\]
different paired heads after an additional \(L\) cost for their
distinct score shifts. At *each* such pair there are
\(n^{2\delta-o(1)}\) or more common scores \(z\).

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

## 4. Boundary of currently available upper estimates

The ordinary sixth moment alone gives only
\(T_6\ge \mathcal T/n^2\), and by interpolation
\(T_6\le L n\sqrt T\). Neither controls the particular
off-diagonal shift energy in (5).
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
