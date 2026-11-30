# Rational-grid phase transfer at the n^5 scale for the eighth moment

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and let \(P\) be a fixed
integer cubic. Set
\[
 F(\beta)=\sum_{x\in A}e(\beta P(x)),\qquad
 W(\beta)=|F(\beta)|^8,\qquad T=\int_{\mathbb T}W.
\]
No auxiliary congruence on a chosen tuple is imposed. The following
estimates locate the real-frequency mass of any hypothetical
\(T\ge n^{5+\delta}\) at \(M\asymp n^2\). They do not estimate its total
mass.

## 1. Uniformly shifted rational grids

Write
\[
 W(\beta)=\sum_{|t|\le C_P M^3}c(t)e(t\beta).
\]
Here \(c(t)\ge0\) counts exact signed defects of eight actual roots,
\(c(0)=T\), and \(\sum_t c(t)=n^8\). With
\[
 D(q)=\sum_{\substack{t\ne0\\q\mid t}}c(t)
\]
one has the exact identity and bound
\[
 \frac1q\sum_{j=0}^{q-1}W(\theta+j/q)-T
   =\sum_{\substack{t\ne0\\q\mid t}}c(t)e(t\theta),
 \qquad
 \sup_\theta\left|\frac1q\sum_jW(\theta+j/q)-T\right|=D(q).
 \tag{1}
\]
The maximum is attained at \(\theta=0\) by positivity of the integer
defect coefficients. For any set \(\mathcal Q\) of distinct positive
denominators,
\[
 \sum_{q\in\mathcal Q}D(q)
   \le \sum_{t\ne0}c(t)\tau(|t|)
   \ll_{P,\eta}M^\eta n^8.                                    \tag{2}
\]
There are no independence assumptions on the choices of shifts.
For instance, with \(M\asymp n^2\), \(T\ge n^{5+\delta}\), and
\(Q\asymp n^3\), all but
\[
 O_{P,\eta}(n^{3-\delta+2\eta+\xi})
\]
denominators in \([Q,2Q]\) have relative error at most \(n^{-\xi}\) in
(1), simultaneously for every \(\theta\). This is also a vanishing
fraction of the primes in the band for \(0<\xi+2\eta<\delta\).
The argument does not assert a seventh- or eighth-moment upper bound
on those finite cyclic models: their genuine zero defects already
have mass \(T\).

There is an ordinary Fourier large-value consequence. Repeat (1)–(2)
for \(W_4=|F|^4\), whose exact mean is
\(E_4\ll_{P,\eta}M^\eta n^2\) by nonzero binary differences (with the
zero difference costing \(O_P(n)\) in the original pair count).
For all but \(O(M^\eta n^2)\) denominators, its normalized sample is
\(O(M^\eta n^2)\) uniformly in the shift. On such a good denominator
also satisfying the eighth estimate, the part on which
\(|F|\le n^{3/4+\delta/8}\) contributes at most
\(O(M^\eta n^{5+\delta/2})\) to the eighth sample, uniformly in
\(\theta\). Consequently every shifted grid has a dyadic range
\(\lambda<|F|\le2\lambda\) above this threshold on which it has
\[
 \gg_P \frac{q\,n^{5+\delta}}{\lambda^8\log(2n)}
\]
points; the dyadic range may depend on the shift and the denominator.
At \(q\asymp n^3\) this is at least
\(\gg n^\delta/\log(2n)\) points even for \(\lambda\asymp n\).
This excludes an explanation where only a bounded number of peaks is
seen by an affine critical grid, but leaves the actual magnitude of
the transferred cyclic moment open.

## 2. Smooth or sharp filled arcs, including reduced numerators

For each \(q\sim Q\) allow a nonnegative integrable periodic window
\(\psi_q\) with \(\int\psi_q\le C\Delta\); it need not have
nonnegative Fourier transform. Allow its center to shift by
\(\theta_q\) independently for each denominator.
For complete grids or reduced grids put
\[
 \Psi(\beta)=\sum_{q\in\mathcal Q}\sum_{a\bmod q}^{(*)}
        \psi_q(\beta-\theta_q-a/q),
 \qquad \mathcal Q\subseteq[Q,2Q].
\]
The two meanings of \((*)\) are respectively all residues and residues
coprime to \(q\). Given \(t\ne0\), the complete grid coefficient is
bounded by \(C\Delta q\,1_{q\mid t}\); the reduced grid uses the
Ramanujan sum bounded by \((q,t)\). In the latter case,
\[
 \sum_{q\in[Q,2Q]}(q,t)
   =\sum_{d\mid t}\varphi(d)\#\{q\in[Q,2Q]:d\mid q\}
   \ll Q\tau(|t|).
\]
Here \(d\le2Q\) in all terms, so the number of multiples is
\(O(Q/d)\). In both cases
\(|\widehat\Psi(t)|\ll_{P,\eta}M^\eta Q\Delta\) for each nonzero
\(t\) in the actual defect range. Testing against the finite
trigonometric polynomial \(W\) therefore gives
\[
 \left|\int W\Psi-T\int\Psi\right|
    \ll_{P,\eta}M^\eta n^8 Q\Delta.                         \tag{3}
\]
This is a weighted correlation bound, without replacing \(W\) by a
pointwise model and without assuming its shape.

For any fixed \(Q\le n^3\) and \(\Delta\ll n^{-6}\), (3) has
absolute error \(O(M^\eta n^5)\). If the weight is a disjoint union
of arcs, the leading term is exactly \(T\) times its Lebesgue length;
otherwise it is the total weighted length with overlap. For a union
one always has the **upper** bound from the sum weight. For example
take the union
\[
 \mathcal M(Q_0)=
 \bigcup_{q\le Q_0}\bigcup_{\substack{a\bmod q\\(a,q)=1}}
 \left\{\beta:\left\|\beta-\frac aq\right\|
             \le \frac{Q_0}{q M^3}\right\}.
\]
Using dyadic \(q\)-blocks in (3) gives
\[
 \int_{\mathcal M(Q_0)}W
 \ll_P \frac{Q_0^2}{M^3}T
      +O_{P,\eta}\left(M^\eta \frac{Q_0n^8}{M^3}
                         \log(2Q_0)\right).                \tag{4}
\]
At \(M\asymp n^2\) and \(Q_0\le n^{3-\rho}\), the terms are
\(O(n^{-2\rho}T)\) and \(O(M^\eta n^{5-\rho}\log n)\).
Thus these standard rational arcs are negligible in a
\(T\ge n^{5+\delta}\) hypothetical counterexample. Arbitrarily
translated arcs and arbitrary subfamilies of denominators still
satisfy (3). The denominator scale here is the natural critical
grid \(q\asymp n^3\), not the \(q\asymp n\) label grids in the
parabolic-bank Hölder approach.

### Several translated grids per denominator; smaller amplitudes

There is no requirement to use only one translation per \(q\).
Allow a family \(\psi_{q,j}\), with centers
\(\theta_{q,j}\) arbitrary even after \(A\) is known, and let
\[
 w_q=\sum_j\int\psi_{q,j},\qquad
 \mu=\int\Psi,\qquad L_\infty=\max_q q w_q.
\]
For complete grids \(\mu=\sum_q qw_q\). With reduced grids the
corresponding value is \(\sum_q\varphi(q)w_q\).
For complete grids the contribution from a nonzero \(t\)
is at most \(L_\infty\tau(|t|)\); for reduced grids in one dyadic
denominator band the same bound up to constants follows from
the Ramanujan bound, using \(q\asymp Q\).
Summing dyadic bands if needed,
\[
 \int_{\bigcup\mathrm{arcs}} W
 \le \int W\Psi
 \le \mu T+O_{P,\eta}(M^\eta n^8 L_\infty),               \tag{5}
\]
with at most a logarithmic factor in the error for reduced grids;
here choose \(\psi_{q,j}\) to majorize the arc indicators. In
particular for \(T\ge n^{5+\delta}\), any family of this type with
\(\mu=o(1)\) and \(L_\infty\le n^{-3+o(1)}\) captures \(o(T)\)
if the divisor exponent is chosen small enough.
This includes arbitrary translations of all \(q\asymp n^a\)
grids of radius \(n^{-3-a+o(1)}\) for a fixed \(0<a<3\), with
\(n^{o(1)}\) translations per denominator. If there is one common
translation and the reduced fractions are in a single band,
their distinct centers are separated by \(\gg Q^{-2}\); with
sufficiently narrow arcs they are disjoint and the weighted identity
then controls the union from below as well. With different shifts,
(5) is only an upper bound for the union, not a lower bound.

At a dyadic amplitude at most \(2\lambda\), it is sometimes better
to test a lower moment \(E_{2j}=\int |F|^{2j}\). The identical
coefficient argument gives
\[
 \int_{\mathrm{union}\cap\{|F|\le2\lambda\}}W
 \ll (2\lambda)^{8-2j}
       \bigl(\mu E_{2j}+M^\eta n^{2j} L_\infty\bigr),
 \quad j=1,2,3,4.                                         \tag{6}
\]
Here and below logs from reduced grids may be absorbed in \(M^\eta\).
For example \(E_2\le3n\) by bounded polynomial multiplicity,
and \(E_4\ll M^\eta n^2\) by the exact nonzero-difference bound.
In one band \(q\asymp Q\), \(\mu\ll Q L_\infty\), so
\[
 \begin{array}{c|c}
  \text{range}&\text{sufficient inventory for an }O(M^\eta n^5)
            \text{ cutoff at amplitude }\lambda\\ \hline
  Q\le n & L_\infty\le n^3/\lambda^6\\
  Q\le n^2 & L_\infty\le n/\lambda^4.
 \end{array}
\]
For one width per denominator at \(\lambda\asymp n^{3/4}\),
this allows radii \(n^{-5/2}\) at \(Q\asymp n\), and \(n^{-4}\)
at \(Q\asymp n^2\). Both exceed the full-amplitude widths in (5).

### Stronger cutoff in a dyadic root block

Suppose now \(A\subset [X,2X]\), where \(X\) is sufficiently large
in terms of \(P\). The mean value theorem gives
\(|P(x)-P(y)|\gg_P X^2|x-y|\) for distinct roots.
Take one arc radius \(\Delta\) per grid in a band \(q\asymp Q\).
A constant multiple of the height-one Fejér kernel with
degree \(H-1\), where \(H\asymp1/\Delta\) with sufficiently small
implied constant, majorizes one arc, has mean \(O(\Delta)\),
and has frequency support \(|t|\ll 1/\Delta\).
For \(\Delta\) bounded below by an absolute small constant take its
positive constant majorant (the inequalities then remain valid
by enlarging constants). Thus in the \(j=1\) estimate,
only pairs with \(0<|P(x)-P(y)|\ll1/\Delta\) enter the divisor
error. Their number is
\[
 \ll_P n\min\{n,\,1/(\Delta X^2)\};
\]
there is no \(+1\) because \(x\ne y\) are integers and the
difference is centered at zero. We obtain the translated bound
\[
 \int_{\mathrm{union}\cap\{|F|\le2\lambda\}}W
  \ll_{P,\eta} M^\eta\lambda^6
       \left(n Q^2\Delta+n Q\min\{n\Delta,X^{-2}\}\right).
                                                               \tag{7}
\]
The union may overlap and the \(q\)-dependent shift is arbitrary.
One may replace the pair count by the actual number of nonzero
near pairs of \(A\); this is relevant to root counts in short
intervals. For instance, if \(X\asymp n^2\) and
\(Q\le n^2\), even at \(\lambda=n\) we can use
\(\Delta\ll n^{-2}/Q^2\) in (7) and obtain \(O(M^\eta n^5)\).
This widens (5) when \(Q<n\). At the same amplitude and a
general block with \(X\ge n\sqrt Q\), the formula
\(\Delta\ll n^{-2}/Q^2\) remains valid. As a scope check, for
a dyadic root block with a hypothetical \(T\gg n^{5+\delta}\),
the basic \(T\ll M^\eta Xn^4\) bound already necessitates
\(X\gg n^{1+\delta}M^{-\eta}\), so this covers at least a small
power range of low denominators even before assuming \(X\asymp n^2\).

### Localized moments and the true parabolic multiplier

The same estimate works jointly with a prescribed real-frequency
localization. Let \(g\) be a trigonometric polynomial supported in
\([-M^C,M^C]\), with \(\|\widehat g\|_1\le L\); it need not be positive.
Then
\[
 \left|\int gW\Psi-\left(\int gW\right)\left(\int\Psi\right)\right|
 \ll_{P,C,\eta} M^\eta L n^8 Q\Delta.                    \tag{8}
\]
Indeed the real frequencies of \(gW\) still have polynomial height,
and its coefficient mass is at most \(L n^8\). Height-one Fejér
windows, at any center and inverse-polynomial resolution, have
\(L=1\). More explicitly, \(g(\beta)=H^{-2}|\sum_{j=0}^{H-1}
e(j(\beta-\beta_0))|^2\) has \(\|\widehat g\|_1=1\).
For a fixed such window shape one can take the *same* good
denominators in the discrete version of (8) for all its center
translations: the absolute convolution of coefficients is independent
of the center.

This also allows the actual parabolic-bank integrand. With
\[
 F_*(\alpha,\beta)=\sum_{x\in A}e(\alpha x+\beta P(x)),
 \qquad
 G(\alpha,\beta)=\sum_{u,v\in A}
   e\!\left(\alpha\Phi(P(u)+P(v))+\beta(P(u)+P(v))\right)
\]
write \(W_\alpha(\beta)=|F_*(h\alpha,\beta)|^4|G(\alpha,\beta)|^2\)
for an arbitrary integer \(h\), and any integer-valued \(\Phi\).
Each \(\beta\)-coefficient of \(W_\alpha\) is a sum of unimodular
weights on a subset of the actual eight-root scalar defects;
its absolute value is bounded by the corresponding coefficient of
\(W_0=W\). Thus the right side of (8) is valid **uniformly in
\(\alpha\)**, and the \(D(q)\) in (1) bound the deviations of all
\(W_\alpha\) sampled on a common good grid. The same conclusion
holds for prescribed signs inside either pair and for any positive
average in \(\alpha\) with total mass one. This realizes a conditional
\(\beta\)-sampling statement for the true nonlinear multipliers, not
just two separately estimated norms. It still does not remove the
\(\alpha=0\) term of a modular \(\alpha\)-average, which contributes
\(T/p\) times the corresponding mask mean. A proof confined to
bounding nonzero modes cannot use (8) to turn that identity into an
upper bound for \(T\).

## 3. A precise transfer-compatible obstruction

The preceding property alone cannot resolve the complementary
phases, even if supplemented by the binary nonzero-difference
bound, the moment cutoff in Section 1, and polynomial ambient
height. For odd primes \(n\), take
\[
 B_0=\{\,2ni+(i^2\bmod n):0\le i<n\,\}.
\]
Represent the least residues by \(0,\ldots,n-1\).
An equality of two sums first recovers the equality of the two
ordinary index sums (no carry between two such pairs); modulo \(n\)
it then recovers the sum of squares, hence product and unordered
pair. Thus \(B_0\) is a Sidon set. Its nonzero ordered differences
have multiplicity one. The fourfold sums span an integer interval
of length \(O(n^2)\), so \(E_8(B_0)\gg n^6\) by Cauchy–Schwarz,
while \(E_4(B_0)=2n^2-n\).

Choose a power of two \(d\asymp n^4\), and put
\(B=1+dB_0\). This preserves all the energy and binary
multiplicities while giving maximum \(O(n^6)\), the same height
scale as cubes with roots up to \(M\asymp n^2\). Every nonzero
eight-slot defect of \(B\) is \(d\) times an integer of size
\(O(n^2)\). Accordingly, **every odd prime** \(q\asymp n^3\) has
no nonzero aliases at all in (1), and every affine grid samples
the large eighth norm exactly. This is an artificial frequency
set, not a set of true polynomial values and not a counterexample
to the cubic conjecture. It shows why the grid transfer must
be combined with a genuinely cubic estimate on widespread
phases (or on some positive-density family of the sampled rows).

## 4. What known inputs give in this regime

[Hughes–Wooley, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf)
gives \(M^{1+\eta}n^4\) for the eighth norm and sharp dense-scale
weighted bounds above moment eight; at \(M\asymp n^2\) the latter
do not improve a cutoff \(|F|\le n\). The epsilon-removal argument
of [Henriot–Hughes, Section 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC6411130/)
uses the ambient cubic kernel, whose usual truncated level
threshold in the cubic application is
\(M^{3/8}\|1_A\|_2\), above \(n\) at \(M\asymp n^2\).
That estimate does not convert (3) into a minor-arc bound for a
sparse arbitrary \(A\). The polynomial-image estimates of
[Kerr–Mohammadi–Shparlinski, Theorems 1.1–1.3](https://arxiv.org/abs/2306.10677)
are for fourth energy of full interval images (or its mixed
version with one entire image). At \(q\asymp n^3\), interval
length \(M\asymp n^2\), their bounds do not beat the \(O(M^\eta n^2)\)
fourth sampling already available by divisor averaging, let
alone the required eighth bound for arbitrary sparse subsets.

The next concrete missing input is an upper bound
\[
  \frac1{|\mathcal P|}\sum_{p\in\mathcal P}
   \frac1p\sum_{a\bmod p}\left|
     \sum_{x\in A}e\!\left(\frac{aP(x)}p\right)\right|^8
   \ll M^\eta n^5
\]
for some family of \(|\mathcal P|\gg n^{3-o(1)}\) distinct
denominators of polynomial height, or an equivalent averaged
bound on a positive-density part of the real-frequency masks.
At \(p\asymp n^3\) the collapsed absolute alias error is already
at the target scale, so proving a genuinely smaller upper bound
for the cyclic models, rather than estimating that error
again, is the issue.
