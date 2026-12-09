# A forced low-doubling real phase set from a near-top scalar excess

**Unrestricted cubic eighth moment remains OPEN.** This produces a *new unconditional physical high set* in the same real-circle cubic sum, starting with a high level that might be very far from the near-\(n^6\) situation. Its actual doubling becomes sub-power even when the first binary-dual-energy argument gives only a power-size doubling constant. It does not assert that the resulting set fits a bounded-rank, balanced progression.

Fix an integral cubic \(P\), a fixed \(C_0\), and \(A\subset[1,M]\) with \(|A|=n\) and \(n\le M\le n^{C_0}\). Fix any nonnegative unary weights \(0\le w_x\le1\) and write \(F(\theta)=\sum_{x\in A}w_x e(\theta P(x))\). These exact same weights are kept throughout. Suppose
\[
 \bigl|\{\theta:|F(\theta)|\ge a_0 n\}\bigr|\ge\mu_0\ge n^{-3},
 \qquad 0<a_0\le1 .
\]
For each integer \(J\ge1\) with \(2^J\log(2/a_0)\le\log n\), set
\[
 {\cal L}=\frac{\log n}{J}+2^J\log(2/a_0)+\log\log(3n).
\]
Then there exists a real measurable set \(E_*\) with
\[
 |E_*|\ge\mu_0\exp(-O({\cal L})),\qquad
 |F(\theta)|\ge n\exp(-O({\cal L}))\ \ (\theta\in E_*),\qquad
 |E_*-E_*|\le |E_*|\exp(O({\cal L})).                     \tag{1}
\]
Differences are in the original circle; ordinary sum doubling also has this form. Constants depend only on \(P,C_0\). The displayed amplitude is a shortened version of the explicit \(a_j n/2\) for some \(j<J\), where \(a_{j+1}=a_j^2/2\).

If \(a_0\ge\exp[-(\log n)^c]\) for a fixed \(c<1\), take \(J=\lfloor(1-c)\log_2\log n/2\rfloor\) for sufficiently large \(n\). Then \({\cal L}=O_c(\log n/\log\log n)\). In particular if the initial level has \(\mu_0 a_0^8n^8\ge n^{5+\delta}\), the new low-doubling set still contributes \(\ge n^{5+\delta-o(1)}\) to the **same** true moment. Its measure relative to \(\mu_0\) can be sub-power small, and the set need not be a subset of the initial level. It is not an auxiliary spectral line or a new arithmetic prime divisibility mark.

## 1. Real differences and conditioning at every step

Take an integer \(N\gg_P n^{10}(1+\max_{x\le M}|P(x)|)\), so no exact fourth-moment alias occurs. Some translate \(\beta+\mathbf Z/N\) has at least \(\mu_0 N\) initial high points by averaging over \(\beta\). Work on the finite group \(G=\mathbf Z/N\), with Haar mass \(1/N\), normalized convolution, and \(\widetilde f(u)=f(-u)\). Let \(f_0\) be the uniform probability density on those high indices. After the first differencing use the actual unshifted grid; each later \(f_j\) is a positive probability density supported on \(|F(u/N)|\ge a_j n\).

For any such density \(f_j\), with \(\beta\) included just at \(j=0\), expand the actual squared polynomial. Its integral against \(f_j\) is at least \(a_j^2n^2\); after taking absolute values, this gives \(\sum_t r(t)|\widehat f_j(t)|\ge a_j^2n^2\), where \(r(t)=\sum_{P(x)-P(y)=t\bmod N}w_xw_y\) is the actual nonnegative ordered score-difference mass, including the true zero score. Since \(\sum r=(\sum_xw_x)^2\le n^2\), Cauchy–Schwarz gives
\[
 \int_G |F(u/N)|^2\,(f_j*\widetilde f_j)(u)\,du
       =\sum_t r(t)|\widehat f_j(t)|^2\ge a_j^4n^2.       \tag{2}
\]
The shift has canceled; the exact finite score support and the same fixed unary weights are unchanged. This is not true with arbitrary complex phases in the weights: then the first differencing step may be used only on the associated nonnegative modulus weights (unless a common scalar frequency translation removes all phases), or with an independent proof in that signed model. Nor does this give a free transfer for a nonseparable octet mask. Write \(G_{j+1}=\{u:|F(u/N)|\ge a_j^2 n/2\}\) and \(B_j=\int_{G_{j+1}}(f_j*\widetilde f_j)\). The pointwise \(|F|\le n\) and (2) give \(B_j\ge3a_j^4/4\). Take \(f_{j+1}=1_{G_{j+1}}(f_j*\widetilde f_j)/B_j\). This **cuts before the next step**: all support at the eventual nonflattening step is high in the actual real polynomial, not some low-amplitude component of an unconditioned difference law.

The recurrence \(a_j=2(a_0/2)^{2^j}\) gives
\[
 \|f_j\|_\infty\le\mu_0^{-1}\exp(O(2^j\log(2/a_0))).
\]
By Cauchy–Schwarz and the true binary divisor fourth moment,
\(\|f_J\|_2\gg_{P,\epsilon} M^{-\epsilon}a_J^2 n\), while
\(\|f_0\|_2\le\mu_0^{-1/2}\le n^{3/2}\).
Choose a fixed small \(\epsilon\) and telescope the \(J\) consecutive ratios. For some \(0\le j<J\),
\[
 \|f_j*\widetilde f_j\|_2
      \ \ge\ B_j\|f_{j+1}\|_2
      \ \ge\ \exp(-O({\cal L}))\|f_j\|_2.                \tag{3}
\]
The binary divisor bound used here follows from the factor \(x-y\) of a nonzero \(P(x)-P(y)\), the nonconstant quadratic at each nonzero gap, and the \(O_P(n)\) exact-zero ordered pairs. Shifted samples have the same true fourth orthogonality. The ambient \(N\) is only grid resolution, not an added input conductor.

## 2. Obtaining a large subset of the *high* input (weighted BSG ledger)

Put \(f=f_j\), \(K=\exp(O({\cal L}))\) as in (3). The polynomial upper bound for \(\|f\|_\infty\) and deletion of values below \(n^{-D}\) for a sufficiently large fixed \(D\) let us use \(L=O(\log n)\) dyadic ranges. The discarded density has \(L^1,L^2\) norms \(\le n^{-D}\), so its convolution error is negligible in (3) by Young's inequality and \(\|f\|_2\ge1\). Write \(f_i=1_B f\) on one such band \(t\le f<2t\). Parseval and Cauchy give
\(\|f_i*\widetilde f_h\|_2\le \|f_i*\widetilde f_i\|_2^{1/2}\|f_h*\widetilde f_h\|_2^{1/2}\).
Thus some band satisfies
\[
  \|f_i*\widetilde f_i\|_2\gg \|f\|_2/(K L^2).
\]
Young first implies \(\|f_i\|_1\gg1/(KL^2)\), so \(|B|/N\gg \mu_0\exp(-O({\cal L}))\) by the actual \(L^\infty\) bound. Next, with \(b=|B|/N\), \(t^2 b^{3/2}\le\|f_i\|_1\|f_i\|_2\le\|f\|_2\). By positivity of this band,
\(\|1_B*\widetilde{1_B}\|_2\ge(4t^2)^{-1}\|f_i*\widetilde f_i\|_2\).
In counting normalization this is the genuine ordinary additive energy
\[
 E(B)\gg (K L^2)^{-2}|B|^3.
\]
Now apply polynomial Balog–Szemerédi–Gowers, for example [Gowers (2001), Proposition 7.3](https://www.cs.umd.edu/~gasarch/TOPICS/vdw/sz-thm-gowers-proof.pdf#page=40). Its integer formulation suffices: lift representatives to \([0,N-1]\); each sum residue has at most two integer sum values, so integer energy is at least half modular energy. It gives \(B'\subset B\) with \(|B'|\ge |B|\exp(-O({\cal L}))\) and \(|B'-B'|\le |B'|\exp(O({\cal L}))\), including modulo \(N\). One may alternatively deduce genuine sum doubling by standard Plünnecke inequalities. Because **the input to BSG** is supported on the cut high level, there is no claim that a low-doubling subset extracted from an arbitrary, *uncut* convolution still meets that level.

Thicken the surviving grid points (using \(\beta\) if \(j=0\)) into disjoint real cells of length \(1/N\). Since \(\|F'\|_\infty\ll_P n\max |P|\), the amplitude remains at least \(a_j n/2\) throughout the cells for the chosen \(N\) and the displayed range of \(J\). The real difference set is covered by intervals of length \(2/N\) at the actual modular differences. This proves (1).

## 3. Current obstruction

At the first high level alone the usual Fourier-dual energy yields a relative energy \(\gg M^{-\epsilon}\mu_0 a_0^8 n^2\), only \(n^{-1+\delta-o(1)}\) at the target comparison. Filtered iteration improves this to a sub-power loss for near-top heights, and preserves the full-circle excess. It does not by itself force the much stronger balanced proper carrier in the [all-amplitude result](support-all-amplitude-balanced-real-carrier.md). Ordinary inverse theorems can lose a super-power amount at \(K=\exp(O(\log n/\log\log n))\); polynomial bounds for bounded torsion do not apply uniformly to a fine cyclic grid of growing period. Also the squaring recurrence does not support \(J\to\infty\) if \(a_0=n^{-c}\) for a fixed \(c>0\). The hardest \(n^{3/4}\)-to-near-top transition survives. The [direct near-unit score inverse](support-near-unit-cubic-inverse-littlewood-offord.md) is independent and does not require this reduction.


## 4. Small doubling alone cannot supply the required fixed-rank carrier

Here is an abstract real-circle obstruction at the **same measure and resolution**. It is not a high set of any specified cubic polynomial. Fix \(0<\delta<1\), a large fine-resolution exponent \(C\), and an arbitrary fixed comparison constant \(D_0>0\). Put
\[
 d=\lfloor\sqrt{\log\log n}\rfloor,\quad
 L=\lfloor n^{(3-\delta)/(d+1)}\rfloor,\quad k=L,\quad B_1=kL .
\]
Choose a large integer \(T\asymp n^{6+C}/(kB_1^d)\), let \(B_0=kT\), and take \(N\) prime between \(B_0B_1^d\) and \(2B_0B_1^d\). Form the true union of intervals
\[
 E=N^{-1}\left\{u+B_0\sum_{i=1}^d x_i B_1^{i-1}:
                      0\le u<T,\quad 0\le x_i<L,\quad x_i\in\mathbf Z\right\}
 \subset\mathbf T .
\]
Thus \(N\asymp n^{6+C}\) and \(|E|=TL^d/N\asymp n^{-3+\delta}\). There is no carry in any \(k\)-fold sum in these **mixed** real-and-integer coordinates (the largest real sum is below \(B_0\), the largest digit sum below \(B_1\), and all sums are below \(N\)). This gives ordinary real sum doubling \(|E+E|/|E|\le2^{d+1}\). Difference doubling obeys the same bound by the centered difference coordinates, or by standard Ruzsa inequalities.

In contrast let \(G\) be any rank-at-most-\(r\) progression of circle points, each thickened by the same real interval of length \(h\). Here \(r\) is any fixed integer, the steps and grid are unrestricted, and the nominal measure of \(G\) is \(h\prod_i L_i\). Put \(\varepsilon=\exp(-D_0\log n/\log\log n)\). There cannot be
\[
              |E\cap G|\ge\varepsilon |E|,
                    \qquad h\prod_i L_i\le\varepsilon^{-1}|E|.      \tag{4}
\]
In particular this remains true if \(G\) is allowed to use a finer or differently translated grid.

To prove it take a compact subset \(E'\subset E\cap G\) of measure at least \(\varepsilon|E|/2\). In the above no-carry coordinates lift \(E'\) to the box \([0,T)\times[0,L)^d\) in \(\mathbb R\times\mathbb Z^d\), with Lebesgue times counting measure (multiply by \(N\) to undo the normalization). Compress each real fibre into an interval starting at zero of the same length; by the one-dimensional Brunn–Minkowski inequality this does not increase the measure of the \(k\)-fold sum. Indeed, above each projected integer sum, the compressed sum is a union of nested intervals, while every original summand tuple has a real sum of measure at least the sum of its fibre lengths. Next compress each discrete coordinate fibre into an initial integer interval of the same cardinality. Above each fixed sum of the other coordinates the same argument uses \(|A_1+\cdots+A_k|\ge\sum |A_i|-(k-1)\) on \(\mathbf Z\). A coordinate already compressed remains downward closed: fibre inclusions as that coordinate decreases are preserved by left-justifying the other fibres. These operations preserve actual measure, produce a downset \(D\) in the box, and never increase the \(k\)-sum measure.

Discard the faces with a zero discrete coordinate, of total measure at most \(dTL^{d-1}\). This is \(o(\varepsilon TL^d)\). For each remaining digit vector \(x\), its real fibre of length \(t_x\) supplies in \(kD\) the product of a real interval of length \(kt_x\) and the integer block \(kx-\{0,\ldots,k-1\}^d\), by downward closure of the fibres at \(x\) and at every smaller digit vector. These blocks are disjoint for different \(x\). The no-carry identification therefore proves \(|kE'|\ge (1-o(1))k^{d+1}|E'|\). On the other hand \(kG\) has at most \(k^r\prod L_i\) centers with intervals of length \(kh\), hence \(|kE'|\le k^{r+1}\varepsilon^{-1}|E|\). This would give \(k^{d-r}\le O(\varepsilon^{-2})\), whereas \(\log(k^{d-r})=(3-\delta-o(1))\log n\). This contradiction proves (4). A union of \(\exp(O(\log n/\log\log n))\) such fixed-rank carriers with that cost scale also cannot cover a fraction \(\exp(-O(\log n/\log\log n))\) of \(E\), by selecting one carrier and adjusting the fixed comparison constant.

Thus any path from (1) to the balanced-carrier price needs an additional condition involving the **actual cubic** frequencies, not just a sharper application of inverse theory with the displayed ordinary doubling. This does not exclude inverse theorems with growing rank or a proof that true cubic high levels cannot realize the digit obstruction.
