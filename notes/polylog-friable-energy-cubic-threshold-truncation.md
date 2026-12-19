# Cubic-threshold truncation of the strict same-difference count

19 December 2026 UTC. **A relative truncation on the genuine
positive stock, not an improved absolute power bound. S01 remains
open.** At a fixed normalized near-target height, one ordinary
difference axis can be bounded above by the cube-root energy scale
(and a quantified stretched-exponential smaller factor in §5). The remaining intermediate
rows are not paid by this argument.

## 1. The unweighted receiver

Freeze \(y\le C(\log V)^{3/2}\), an actual prime palette, and an
actual height \(V^{c_0}\le H\le V\), with \(c_0>0\) fixed.
Let \(A\) be any subset of the genuine smooth integers through
\(H\), \(N=|A|\), and
\[
 r(h)=\#\{x:x,x-h\in A\},\qquad
 Q=\sum_{h\ne0}r(h)(r(h)-1).
\]
Thus \(Q\) counts the ordered genuine words
\((x,x-h,x-k,x-h-k)\in A^4\) with both literal \(h,k\ne0\).
The full energy is \(Q+2N^2-N\). Put
\(D_T=\{h\ne0:r(h)\ge T\}\), and let \(Q_{\rm hh}(T,S)\)
count the strict words with \(h\in D_T,\ k\in D_S\).

For \(T,S\ge2\),
\[
 Q_{\rm hh}(T,S)\le
             4Q^2\min\{T^{-1}S^{-2},T^{-2}S^{-1}\}.         \tag{1}
\]
Indeed \(|D_T|\le2Q/T^2\) and \(\sum_{D_T}r(h)\le2Q/T\)
by the actual strict row squares. For fixed \(h,k\) each
first witness gives at most one word, which bounds the cell
by \(r(h)\), and by \(r(k)\) after axis exchange. Summing the
two choices gives (1). Taking \(T=\max(2,(16Q)^{1/3})\)
and exchanging the **two real axes** in this uncolored stock gives
\[
                Q\le \frac83\sum_{h\ne0,\ 0<r(h)<T}r(h)(r(h)-1).    \tag{2}
\]
All diagonals were removed before counting either menu.

For every fixed \(c>0,\gamma>0\), there is the stronger
uniform relative statement
\[
 Q\ge H^\gamma,\quad T=cQ^{1/3}
       \quad\Longrightarrow\quad Q_{\rm hh}(T,T)=o(Q).
                                                                    \tag{3}
\]
In particular \(Q\le(2+o(1))\sum_{h\ne0,\ 0<r(h)<cQ^{1/3}}r(h)(r(h)-1)\)
for each fixed \(c\). A diagonal choice makes \(c\) tend to zero
arbitrarily slowly in this statement; no explicit decay rate or
fixed power is claimed.

## 2. A genuinely rich shift intersection would contradict a proper box cap

Suppose that \(Q_{\rm hh}(T,T)\ge\delta Q\) for a fixed
\(\delta>0\). Use (1) to delete the words with \(r(h)>LT\)
or \(r(k)>LT\) for a sufficiently large fixed \(L=L(c,\delta)\).
Their combined cost is at most \(8Q/(c^3L^2)\).
At least \(\delta Q/2\) original words remain with both
axes in the same band \([T,LT]\), which contains \(O_c(T)\)
actual nonzero gaps.

For a fixed actual \(h\), put \(P_h=A\cap(A+h)\).
The cell count at \((h,k)\) is exactly \(r_{P_h}(k)\).
Some \(h\) in the remaining band therefore gives
\(\sum_{k\ {\rm in\ band}} r_{P_h}(k)\gg_{c,\delta}T^2\).
Cauchy over the genuine band gives
\[
 E(P_h)=\sum_k r_{P_h}(k)^2\gg_{c,\delta}T^3
                             \gg_{c,\delta}|P_h|^3.          \tag{4}
\]
In particular the set with near-cubic energy is one actual
shift intersection of smooth roots, not an auxiliary set
of difference labels.

Apply [Reiher--Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5)
to extract \(A'\subset P_h\) of size \(\asymp_{c,\delta}T\)
with \(|A'-A'|\ll_{c,\delta}|A'|\).
Applying [Sanders, Theorem 11.3](https://msp.org/apde/2012/5-3/apde-v5-n3-p05-p.pdf)
to \(A'\) and \(-A'\) in \(\mathbb Z\) gives a proper
symmetric progression \(P\subset 2A'-2A'\) of fixed rank
and size \(\gg_{c,\delta}|A'|\); the finite subgroup is
trivial. By Plünnecke, \(|A'+P|\le|3A'-2A'|\ll_{c,\delta}|A'|\),
and \(|P|\ll_{c,\delta}|A'|\) as well.
Take a maximal disjoint collection of actual translates \(a+P\)
with \(a\in A'\). This covers \(A'\) by \(O_{c,\delta}(1)\)
translates of \(P-P\). We do not assume \(P-P\) is proper:
its doubled coordinate box is covered by at most \(2^r\)
translates of the original rank-\(r\) box, each proper.
Some single box in the resulting cover has size \(O_{c,\delta}(T)\)
and contains \(\gg_{c,\delta}T\) actual smooth roots.

Since \(P\subset 2A'-2A'\subset[-2H,2H]\), each active
step is a difference of two actual elements of \(P\) and
has magnitude \(O(H)\); the selected translates also have
polynomial-height corners and side lengths. The rank and
doubling constants are fixed once \(c,\delta\) are fixed.
The [proper smooth box cap](polylog-friable-energy-proper-box-short-flag-recursion.md)
now bounds the true intersection by \(H^{o(1)}T^{\alpha_r}=o(T)\)
because \(\alpha_r<1\) for fixed \(r\), and \(T\gg H^{\gamma/3}\).
This contradiction proves (3), uniformly over the stated
frozen palettes and subsets. It uses no bound uniform in a
growing rank.

## 3. Separate colored statement and exact scales

Let \(0\le f\le F,\ 0\le g\le G\) be two fixed nonnegative
weights on actual smooth roots, and \(W=FG>0\).
Use the strict colored count
\[
 Q_{f,g}=\sum_{h,k\ne0}\sum_x
                  f(x)g(x-h) f(x-k)g(x-h-k).
\]
Write \(r_{f,g}(h)=\sum_x f(x)g(x-h)\) and
\[
              R_h=r_{f,g}(h),\qquad
              S_k=\sqrt{r_{f,f}(k)\,r_{g,g}(k)} .
\]
On the \(h\)-axis the row mass is \(R_h^2\) less its true
\(k=0\) term, which is at most \(W R_h\).
On the \(k\)-axis the row mass is \(S_k^2\) less the true
\(h=0\) term. The latter is at most \(W S_k\), by
Cauchy on the two self-pair weights. The weight of an individual
cell \((h,k)\) is at most \(W R_h\), by capping the second
witness. It is also at most \(W S_k\): bound first by
\(G^2r_{f,f}(k)\), and then by \(F^2r_{g,g}(k)\), and take
their geometric mean. Consequently (1) applies with
\(4W Q_{f,g}^2\) in the numerator for \(T,S\ge2W\), using
the respective colored scales.

For the stronger statement normalize to \(f,g\le1\).
Assume \(Q_{f,g}\ge H^\gamma\) in that normalization.
The same two fixed bands, and the same argument above
through (4), now give near-cubic **weighted** energy for
\(w_h(x)=f(x)g(x-h)\) at one real \(h\), with
\(\|w_h\|_1\asymp_{c,\delta}T\), \(T=cQ_{f,g}^{1/3}\),
and \(0\le w_h\le1\). To get a true set, delete weights
below a sufficiently small fixed \(\eta>0\). Their fourth
norm to the fourth power is at most
\(\|w_h\|_1^2\sum_{w_h(x)<\eta} w_h(x)^2
 \le\eta\|w_h\|_1^3\) by the sup norm and Parseval.
Thus Minkowski retains energy \(\gg_{c,\delta}T^3\) on
the remaining weights. Their genuine support has size
\(O_{c,\delta}(T)\) and at least this much unweighted
energy. Apply the same proper-box contradiction to that support.

Restoring \(F,G\), the hypothesis is \(Q_{f,g}/W^2\ge H^\gamma\),
and the same two-axis threshold is \(T=c(WQ_{f,g})^{1/3}\).
The colored mass simultaneously above threshold on both axes
is \(o(Q_{f,g})\). It leaves **either** a small \(R_h\) on the
original difference axis **or** a small \(S_k\) on the transposed
axis. These two colored axes cannot simply be exchanged.
The assertion is conditional on the actual normalized mass;
it does not assert a bound for either surviving branch. The
color supports and all word weights stay fixed throughout a
count, as needed, for example, for the genuine positive
[cross-coprime comparison](polylog-friable-energy-cross-coprime-reduction.md).

## 4. Relation to the \(3/4\) threshold

The threshold in (2) or (3) is initially **endogenous**.
For an arbitrary stock with genuinely larger \(Q\), it
cannot simply be replaced by \(H^{1/4}\).
To test ordinary failure at a fixed height \(H\) and
\(2/3<\beta<3/4\), use the actual
[first cutoff crossing](polylog-friable-energy-critical-cutoff-angular-layer.md#calibrate-at-the-same-height).
If the full stock crosses \(H^\beta\), adjoin its actual
primes in order and keep the first crossing stock. Its energy
is \(H^{\beta+o(1)}\), because the new \(p^j\) pieces have
the exact old \(p\)-free stocks at \(H/p^j\) and Minkowski
bounds the jump by \(O((\log H)^4)\). The cutoff is then
frozen for this argument. The diagonal \(2N^2-N\) costs
\(H^{2/3+o(1)}\), so \(Q=H^{\beta+o(1)}\).
There is no root sampling and no claim of an extremal envelope
at smaller heights. Alternatively any already proved uniform
upper exponent \(\beta_0\) bounds the threshold by
\(H^{\beta_0/3+o(1)}\).

On the same near-critical ordinary stock,
\(r(h)\le H^{\beta-2/3-\varepsilon}\) costs at most
\(H^{\beta-\varepsilon+o(1)}\) by the positive pair first
moment \(N^2\). Thus it suffices to estimate a genuine
intermediate layer up to the cube-root scale, with a
nonquantified smaller factor as in (3). This does not
control that layer or supply a fixed power saving there.

## 5. Quantitative asymmetric truncation

The fixed-rank argument above can be made quantitative using a
different, elementary box bound. Fix \(0<a<1/8\), \(\gamma>0\),
write \(L=\log H\) and \(Z=L^a\), and keep exactly the same frozen
smoothness range and actual stock. Constants and the lower bound on \(H\)
may depend on \(a,\gamma,C,c_0\). For every genuine smooth subset
\(B\subset[1,H]\) with \(M=|B|\ge H^\gamma\), uniformly for large \(H\),
\[
                          E(B)\le M^3e^{-Z}.                  \tag{5}
\]
Here \(E(B)\) includes its usual diagonals. The statement is a
stretched-exponential relative saving, not a fixed power of \(H\).

**Uniform line cap.** For any arithmetic progression of \(J_*\)
consecutive indices and nonzero integer step, its positive smooth
values number at most
\[
              J_*^{3/4}\exp\!\big(O(L^{3/8})\big).            \tag{6}
\]
If there is a smooth value, the gcd of offset and step is smooth;
divide it out. Every remaining value is a unit modulo the reduced
step. Pay the divided values below \(J_*\) by Rankin, and for every
other actual value take a smooth divisor in \([J_*,yJ_*]\) by
multiplying its prime factors up to the first crossing. It is a unit
modulo the step and gives at most one index. Thus Rankin at \(3/4\)
bounds both menus: \(\log\prod_{p\le y}(1-p^{-3/4})^{-1}
\ll y^{1/4}\ll L^{3/8}\), and \(y^{3/4}\) also fits the exponential
factor. This is uniform in the actual offset and step, including
negative offsets or steps, and counts only the positive values.

**Proof of (5).** If \(E(B)\ge M^3/K\), \(K=e^Z\),
[Reiher--Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5)
with its parameter \(1/4\) gives \(B'\subset B\),
\(M'=|B'|\gg K^{-1/2}M\), and \(|B'-B'|\le K_0M'\) with
\(K_0\ll K^4\). Use the torsion-free
[Sanders, Theorem 11.3](https://msp.org/apde/2012/5-3/apde-v5-n3-p05-p.pdf)
on \(B',-B'\). It gives a proper symmetric integer progression
\(P\subset 2B'-2B'\) of rank \(d=O(\log^4(2K_0))\) and size
\[
              J=|P|\ge M'\exp\!\big(-O(\log^4(2K_0)
                                          \log(2\log(2K_0)))\big).
\]
In particular \(d\ll L^{4a}\) and \(\log J\ge\gamma L/2\);
\(J>1\) and \(d\ge1\). Plünnecke--Ruzsa gives
\(|B'+P|\le|3B'-2B'|\le K_0^5 M'\). A maximal disjoint family
of translates \(b+P\), \(b\in B'\), has at most \(K_0^5 M'/J\)
members and gives a cover of \(B'\) by that many translates of
\(P-P\). In the proper index box for \(P\), each side difference
is covered by two translated intervals of the original side
length. Hence \(P-P\) is covered by at most \(2^d\) translates
of the original proper box (it need not itself be proper).

Slice each such box along its longest side, of length
\(J_*\ge J^{1/d}\). There are \(J/J_*\) genuine arithmetic
progressions, and the active step is nonzero by properness.
By (6), the cover forces
\[
     M' \ll M' K_0^5 2^d \exp\!\big(O(L^{3/8})\big)J^{-1/(4d)}.
\]
The saving in the logarithm is \(\gg_\gamma L^{1-4a}\), whereas
the costs are \(O(L^a+L^{4a}+L^{3/8})\). Since \(a<1/8\), this
is impossible for large \(H\). No growing-rank assertion from the
[proper-box recursion](polylog-friable-energy-proper-box-short-flag-recursion.md)
is needed.

**Same-row and two-axis consequences.** If \(r(h)\ge H^\gamma\)
and \(B_h\) is any actual menu of nonzero second gaps, then
\[
 \sum_{k\in B_h} r_{P_h}(k)
     \le \sqrt{|B_h|E(P_h)}
     \le r(h)^2e^{-Z/4}\qquad
                  (|B_h|\le r(h)e^{Z/2}).                  \tag{7}
\]
The choice may depend on the true row; Cauchy is within that row.
For the plain strict count, those words with both axes macroscopic
and
\[
             \min(r(h),r(k))\max(r(h),r(k))^2
                                \ge 2Qe^{-Z/2}              \tag{8}
\]
have mass \(O(Qe^{-Z/4})\). In the orientation \(r(h)\le r(k)\),
the allowed \(k\)'s are an actual menu of size at most
\(r(h)e^{Z/2}\) by \(\sum_{k:r(k)\ge2}r(k)^2\le2Q\).
Sum (7) over actual \(h\), and use the literal axis symmetry for
the other orientation. Thus no dyadic count is required. This
also quantifies the symmetric threshold by
\((2Qe^{-Z/2})^{1/3}\) when it is macroscopic. On a first-cutoff
stock of §4, non-macroscopic axes with \(r<H^\gamma\) cost
\(O(N^2H^\gamma)=o(Q)\) with a fixed power margin when
\(\gamma<\beta-2/3\). The truncation is still relative to the
actual \(Q\). For example, near \(\beta=.75\), the dyad exponents
\((.22,.245)\) give \(.22+2(.245)=.71\) and are not paid.

**Colored range.** More generally let \(0\le w\le1\) on genuine
smooth roots, with total weight \(m=\sum_x w(x)\ge H^\gamma\).
Apply (5), with \(\gamma/2\), to the level sets
\(B_t=\{w\ge t\}\) of size at least \(H^{\gamma/2}\). For smaller
levels use \(\|\widehat{1_{B_t}}\|_4\le H^{3\gamma/8}\).
Minkowski for the layer integral, followed by
\(\int_0^1 |B_t|^{3/4}\,dt\le m^{3/4}\), gives
\(E(w)\ll m^3e^{-Z}\). Here weighted energy is the fourth Fourier
norm to the fourth power, or equivalently the squared
autocorrelation norm.

Keep \(F,G,W,R_h,S_k\) and let \(Q_c=Q_{f,g}>0\) as in §3.
For \(R_h\ge WH^\gamma\), use the actual row weight
\(w_h(x)=f(x)g(x-h)/W\) of mass \(R_h/W\). Given \(h\), the
nonzero \(k\)'s with \(S_k\ge2W\) and
\(R_h S_k^2\ge2WQ_c e^{-Z/2}\) number at most
\((R_h/W)e^{Z/2}\). This is because the strict contribution at
each \(k\) is at least \(S_k^2/2\). Equation (7) for the normalized
weights and \(\sum_{h:R_h\ge2W}R_h^2\le2Q_c\) now give a total
\(O(Q_c e^{-Z/4})\) in this orientation.

In the reverse orientation use the two genuine weights
\(u_k(x)=f(x)f(x-k)/F^2\) and \(v_k(x)=g(x)g(x-k)/G^2\).
Their mass product is \((S_k/W)^2\), and the cell is
\(W^2 r_{u_k,v_k}(h)\). Its correlation norm obeys
\(\|r_{u_k,v_k}\|_2\le(E(u_k)E(v_k))^{1/4}\) by Fourier
Cauchy. If \(S_k\ge WH^\gamma\), at least one of the two
normalized masses is \(\ge H^\gamma\); use (5) with weights
on that one and the trivial cubic energy on the other.
Thus a menu of at most \((S_k/W)e^{Z/4}\) true \(h\)'s
costs \(O(S_k^2 e^{-Z/8})\) at \(k\). In particular the
conditions \(R_h\ge2W\) and
\(S_kR_h^2\ge2WQ_c e^{-Z/4}\) give total
\(O(Q_c e^{-Z/8})\) in this reverse orientation. When *both*
normalized masses are macroscopic, the menu can instead have
\((S_k/W)e^{Z/2}\) entries with cost \(O(S_k^2e^{-Z/4})\).
The colored axes were not exchanged. In all cases only actual
strict differences enter the menu; no progress at a fixed power
below \(3/4\) follows for the remaining stock.
