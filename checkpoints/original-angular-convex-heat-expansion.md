# Physical angular expansion against a supplied full-sublog convex chart

**Proved with a supplied displacement chart, not a chart-supply statement.**
It strengthens the given-progression expansion in
[§3 of the stretched-log return veto](https://github.com/Su-long-ai/math/blob/e8600af7268fa927dd0bb68c0aeecd723f878531/checkpoints/original-angular-return-stretched-log-veto.md#3-two-concrete-interfaces-for-a-supplied-real-comb). It replaces the loss from shrinking every coordinate by a logarithmic factor with a loss exponential only in rank, and permits nonproper real convex progressions. Unlike the stretched-log inverse result in that note, this does not turn an arbitrary small-doubling bright set into a chart.

Let \(n=|A|\), \(A\subset[-M,M]\cap\mathbb Z\), \(M\le n^{C_*}\) for fixed \(C_*\), \(f\) a fixed integral cubic, \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), and \(T=\int_{\mathbb T}|F|^8\ge n^{5+\delta}\) with fixed \(\delta>0\). Take \(0<V\le n\), \(C=V^8/T\), \(L=n^{o(1)}\), and a nonempty set \(B\subset\mathbb Z/D\) of actual bright teeth \(|F(b/D)|\ge V/L\). Assume \(D>\operatorname{diam} f(A)\), or that the intervals of length \(1/(10D)\) about the teeth all remain in \(|F|\ge V/(2L)\). In the intended fine-grid application both are available. Suppose
\[
 S=\phi(K\cap\mathbb Z^r)\subset\mathbb Z/D,\qquad
   r=o(\log n),\qquad D/|S|\le L C n^\sigma,                     \tag{1}
\]
where \(\phi\) is a group homomorphism, \(K\subset\mathbb R^r\) is a compact symmetric convex body, and \(0\le \sigma<\delta\) is fixed. Both translations of \(S\) and any lattice coordinates for the addresses give the same claim. No injectivity, root conditions at the displacement teeth, or lower bound on \(|B|\) is used. Then
\[
                   |B+S|\ \ge\ |B|\,n^{(\delta-\sigma)/3-o(1)}. \tag{2}
\]
In particular, a translate of such an \(S\) cannot contain bright teeth of relative density \(n^{-o(1)}\). Indeed, put \(B\) equal to that intersection and use \(|B+S|\le|\phi(2K\cap\mathbb Z^r)|\le4^r|S|\). The claim applies to a real phase offset \(F(b/D+\theta_0)\) as well.

## 1. The primal Gaussian uses the physical image size

It suffices to treat \(r\ge1\) and \(K\) full-dimensional. Degenerate compact convex address bodies can first be slightly thickened without changing their lattice points: in any bounded neighborhood there are only finitely many lattice points outside \(K\). For rank zero one can use a rank-one trivial map on the singleton address body; no extra loss is material.

By Milman's ellipsoid theorem choose a centered ellipsoid \(E=A_0\mathbb B_2^r\) with both \(N(K,E),N(E,K)\le \exp(O(r))\) for ordinary real covering numbers by translates. This follows from [Pisier, *A new approach to results of V. Milman*, the entropy form (0.4), p. 117](https://gdz.sub.uni-goettingen.de/download/pdf/PPN243919689_0393.pdf#page=122), using both directions of the norm comparison there. Do not replace this by John's ellipsoid: a scale factor growing with \(r\) would reintroduce the rank loss. Write \(\|x\|_E=\|A_0^{-1}x\|_2\), set
\[
 w(k)=e^{-\pi r\|k\|_E^2},\quad
 Z=\sum_{k\in\mathbb Z^r}w(k),\quad
 \Gamma=\ker\phi,\quad Z_\Gamma=\sum_{\lambda\in\Gamma}w(\lambda),
 \quad R=Z/Z_\Gamma .
\]
The kernel has full *lattice rank*, since it contains \(D\mathbb Z^r\), but its index can be any divisor of \(D\); no surjectivity is assumed. The pushforward of \(w/Z\) is a probability \(\mu\) on the physical cyclic group. For every \(k\in\mathbb Z^r\) the two fibre estimates are
\[
 \sum_{\lambda\in\Gamma}w(k+\lambda)\ge w(k) Z_\Gamma,\qquad
 \sum_{\lambda\in\Gamma}w(k+\lambda)^{1/2}\le 2^{r/2} Z_\Gamma.   \tag{3}
\]
For the first, pair \(\lambda\) with \(-\lambda\); after factoring \(w(k)\), the paired cross term is a hyperbolic cosine at least one. For the second, Poisson summation on \(\Gamma\) shows the shifted square-root theta sum is at most its value unshifted (all dual coefficients are positive). The zero-shift square-root theta is at most \(2^{r/2}\) times the original one: in the dual sum, scaling the exponent in the primal by \(1/2\) doubles the dual exponent and contributes \(2^{r/2}\) in the prefactor. This applies also when many addresses represent the same residue.

Choose one lattice address for each \(s\in S\) and cover the addresses by translates of \(E\). Some translate contains addresses for a set \(S_0\subset S\), \(|S_0|\ge e^{-O(r)}|S|\). Subtract one such address for \(s_0\); all resulting addresses are in \(2E\). By (3),
\(\mu(s-s_0)\ge e^{-4\pi r}/R\) for \(s\in S_0\). Summing gives \(R\ge e^{-O(r)}|S|\).

For the reverse estimate, for every \(t\ge1\) cover \(tE\) by at most \((2t+1)^r\) translates of \(E\) by volume packing, then each by \(e^{O(r)}\) translates of \(K\). Each translate of \(K\) containing a lattice point has no more physical readings than \(2K\), by subtracting one such point. Moreover
\[
          |\phi(2K\cap\mathbb Z^r)|\le4^r|\phi(K\cap\mathbb Z^r)|.
\]
Within each mod-four **address** class in \(2K\), subtract one lattice address and divide by four. The resulting addresses are in \(K\); if two resulting physical readings coincide, so do their original readings. Thus this inequality holds even with nontrivial kernel/torsion. Consequently the number of physical readings in \(tE\) is at most \(e^{O(r)}(2t+1)^r |S|\). For any fibre its unnormalized weight outside \(jE\) is at most \(e^{-\pi r j^2/2}2^{r/2}Z_\Gamma\), by the second bound in (3). Sum over unit radial shells \(j\le\|k\|_E<j+1\), counting only their distinct readings. The sum of \((2j+3)^r e^{-\pi r j^2/2}\) is \(e^{O(r)}\), uniformly for \(r\ge1\). We have proved
\[
       R=e^{O(r)}|S|\text{ up to reciprocal factors},\qquad
                          \mu(S_0-s_0)\ge e^{-O(r)} .           \tag{4}
\]

## 2. A physical Fourier chart for every real superlevel of the multiplier

Choose integer representatives \(b_i\) for \(\phi(e_i)\), and put \(b=(b_i)_{i=1}^r\), \(Q=A_0^{\mathsf T}/\sqrt r\), and \(\xi_h=hb/D\). Poisson summation on the original address lattice gives
\[
 W(h)=\widehat\mu(h)
   =\frac{\sum_{z\in\mathbb Z^r}\exp(-\pi\|Q(\xi_h-z)\|_2^2)}
          {\sum_{z\in\mathbb Z^r}\exp(-\pi\|Qz\|_2^2)},\qquad
    0<W(h)\le1,\qquad \sum_{h\bmod D}W(h)=D/R.                  \tag{5}
\]
The last identity is orthogonality at the zero *physical* reading; its preimage is \(\Gamma\). With \(d_h=\min_z\|Q(\xi_h-z)\|_2\) this gives
\[
              e^{-\pi d_h^2}\le W(h)\le 2^{r/2}e^{-\pi d_h^2/2}.\tag{6}
\]
For the lower bound, translate by a minimizing \(z\) and pair opposite integer shifts as in (3). For the upper bound, pull the factor \(e^{-\pi d_h^2/2}\) out of the sum. The remaining shifted theta with half exponent is at most its zero-shift value by positivity of its dual coefficients, and Poisson scaling gives the factor \(2^{r/2}\) exactly as in (3).

Use one physical integer representative per residue in \([-D/2,D/2]\); either endpoint convention is allowed. For every \(0<t\le1\), define the *whole* chart
\[
 {\cal Q}_t=\left\{h\in\mathbb Z:\ |h|\le D/2,\quad
              d_h^2\le \frac2\pi\log(2^{r/2}/t)\right\}.
\]
Its addresses belong to the full rank-\((r+1)\) lattice
\[
          (h,hb/D-z)\in\mathbb R^{r+1},\qquad
                          h\in\mathbb Z,\ z\in\mathbb Z^r ,
\]
intersected with the product of a symmetric real interval and a real ellipsoid, and are read out by the integer-valued first coordinate. This is a genuine convex progression of physical **integer** frequencies, not a finite-field model. The choice of integer representatives \(b_i\) changes none of it. By the two directions of (6) and (5),
\[
 \{\,h\text{ represented}:W(h)>t\,\}\subset{\cal Q}_t,\qquad
 |{\cal Q}_t|\le 2^{r+1}t^{-2}\,D/R.                             \tag{7}
\]
Indeed at every frequency of the whole chart the lower bound is \(W(h)\ge 2^{-r}t^2\). The factor two pays for both endpoints if \(D\) is even.

## 3. Transfer to true bright teeth and pay all multiplier scales

Let \(m_B\) be uniform probability on \(B\). The lower bound is a finite positive support argument. The mass of \(m_B*\mu\) on \(B+S_0-s_0\) is at least \(\mu(S_0-s_0)\); all omitted terms are nonnegative. Hence by Cauchy--Schwarz and finite Parseval,
\[
 \frac{\sum_{h\bmod D}W(h)^2|\widehat m_B(h)|^2}{D/|B|}
  =|B|\|m_B*\mu\|_{\ell^2}^2
                     \ \ge\ e^{-O(r)}|B|/|B+S|.                \tag{8}
\]
All norms here use counting and finite transforms are unnormalized sums of probability weights.

For the upper bound, put disjoint intervals of a common length \(\ell\le1/(10D)\) about the actual teeth; choose \(\ell>0\) small enough that these intervals all remain in \(|F|\ge V/(2L)\), using continuity (or the derivative bound). Let \(G\) be their indicator on the real circle. For \(|h|\le D/2\) the identity
\[
 |\widehat G(h)|^2
 = (|B|\ell)^2|\widehat m_B(h)|^2
         \left(\frac{\sin(\pi \ell h)}{\pi\ell h}\right)^2
 \asymp (|B|\ell)^2|\widehat m_B(h)|^2
\]
holds with absolute constants, including \(h=0\) by continuity. Since \(\|G\|_2^2=|B|\ell\), the comparison between normalized frequency energies incurs a factor \(1/(D\ell)\) if \(\ell\) is chosen arbitrarily short. **To remove this factor, the calculation is performed on a translated fine grid with the original modulus copied as a period**, as follows.

Choose any integer \(m\) large enough and subdivide the circle at length \(1/(mD)\); a tooth of \(B\) occupies an interval of length \(\ell=1/(mD)\), and \(m\) can be arbitrarily large. For \(G\) as above use not just the central period, but one centered integer period modulo \(mD\). Its frequencies split into \(O(m)\) consecutive translates of the represented period mod \(D\); \(W\) and \(\widehat m_B\) repeat exactly in absolute value. Instead of spending the physical estimate once per period, one may restrict the theorem to the fine-brightness hypothesis \(|F|\ge V/(2L)\) on intervals of length \(1/(10D)\) about \(B\), which is precisely the use at arbitrary fine grids in the stretched-log argument. Under that hypothesis take \(\ell=1/(10D)\) and the comparison costs only an absolute constant. The completely unrestricted \(D\) theorem (2) also follows, by the direct discrete variant below.

For the fine-brightness hypothesis, apply the [one-slot stripping estimate, §2](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-level-physical-fourier-gap.md#2-strip-one-actual-slot-before-counting-the-physical-frequencies) to each entire chart \({\cal Q}_t\). The [uniform small-rank occupancy theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#1-the-sharp-rank-range-for-this-argument) is uniform in its strides, shape and cardinality, so the resulting \(n^{o(1)}\) is independent of \(t\), even at very small \(t\). Divide by \(\|G\|_2^2\), use (4), (7) and (1), and bound the resulting energy by
\[
 \frac{n^{1+o(1)}}{V^2}|{\cal Q}_t|^{1/3}
 \ \ll\ t^{-2/3}n^{o(1)} n^{\sigma/3}(n^3V^2/T)^{1/3}
 \ \le\ t^{-2/3}n^{-(\delta-\sigma)/3+o(1)}.                    \tag{9}
\]
The layer-cake identity \(W(h)^2=\int_0^1 2t\,1_{\{W(h)>t\}}\,dt\) and \(\int_0^1 2t^{1/3}\,dt=3/2\) now give the same bound without \(t^{-2/3}\) for the quotient on the left of (8). The argument does not pay for the number of angular scales; it retains the same \(W\) and the same actual bright teeth throughout.

**Direct discrete variant.** If \(D>\operatorname{diam}f(A)\), the finite identity for \(G=1_B\) and \(G_3=G/F\) gives exactly the same stripping estimate as on the circle, with \(R\) ranging mod \(D\). For a fixed represented \(R\), each \(x\) satisfying \(R+f(x)\bmod D\in{\cal Q}_t\bmod D\) has \(f(x)\) in a union of at most two translates of \({\cal Q}_t\): choose \(R\) and \(f(A)\) in integer intervals of lengths \(D\) and \(<D\) respectively, then \(R\) is frozen and at most two lift shifts occur. The occupancy theorem handles each translate uniformly. Hence (9) is valid on the finite group, with no angular thickness, whenever \(D>\operatorname{diam}f(A)\). For smaller \(D\) arbitrary point-sampled bright teeth can alias: the claimed expansion is not asserted unless there is the fine-brightness hypothesis above. In the intended original application \(D\) is arbitrarily large, so either proof suffices.

Combining (8) and (9) proves (2) in the stated physical regimes, since \(e^{O(r)}=n^{o(1)}\). This is a mathematical proof, not inference from a finite experiment.

**Remaining gap.** The moment excess and the genuine one-chord return only produce a potentially much weaker return probability and, in its near-six regime, a small-doubling true set. Neither alone supplies the common real convex chart required by (1). The present result avoids near-invariance and its \(K^{-1/2}\) threshold once the chart is supplied; it does not prove the unrestricted eighth-moment bound.
