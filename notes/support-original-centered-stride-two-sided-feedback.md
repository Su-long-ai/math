# Centered same-band stride feedback and an actual row-adaptive D–D receiver

**The unrestricted eighth moment is open.** This audits the [centered physical chord count](https://github.com/Su-long-ai/math/commit/4a4bc1097ce475fea73b025e689f1539a22ccbb8) and improves its use on *two actual sides of the original scalar band*. It also prices arbitrary early translated AP predictions separately on each genuine chord in a true \(D\)–\(D\) pair. It does not force such AP forecasts from excess, does not remove the extra \(P\) when comparing to a single \(T/P\) native bank, and does not turn a shifted residue into divisor allocation.

## 1. Independent check of the physical origin count

For a fixed depressed cubic \(f(x)=x^3+\kappa x\), write \(j=x-y\ne0\), \(W=x^2+xy+y^2+\kappa\) and \(d=f(x)-f(y)=jW\). For \(q\ge1\) and \(H\ge1\), each nonzero \(d\) with \(q\mid d,\ |d|\le qH\) admits a positive factor split \(q=q_1q_2,\ j=q_1 a,\ W=q_2 b\), \(|ab|\le H\). Both \(a,b\) are nonzero, of either sign. If the stock is nonempty then \(q\ll_f M^3\); for larger strides it is empty. The divisor split thus costs \(L=M^{o(1)}\) even though the caller can name an arbitrary integer stride.

For \(|a|\le H^{1/3}\) fix its true \(j\). The remaining polynomial is the genuine integral quadratic \(W_j(x)=3x^2-3jx+j^2+\kappa\), not an unconstrained parity relaxation. Its output lies in an ordinary \(q_2\)-AP of index length \(O(H/|a|)\). One can use [Bourgain–Demeter, Theorem 0.1](https://arxiv.org/pdf/1811.11919), or simply fix one integer hit \(x_0\) and factor
\[
         W_j(x)-W_j(x_0)=(x-x_0)\,3(x+x_0-j).
\]
Allocating the two factors of \(q_2\) and noting the quotient product is \(O(H/|a|)\) bounds either of the linear quotients by \(O(\sqrt{H/|a|})\); the exact zero difference has at most two roots. Thus summation gives \(L H^{1/2}\sum_{1\le|a|\le H^{1/3}} |a|^{-1/2}\ll L H^{2/3}\). For \(|a|>H^{1/3}\), there are \(O(H^{2/3})\) signed \(b\)'s; each fixes \(W\) and hence the positive definite binary norm \(x^2+xy+y^2=W-\kappa\), with \(L\) actual roots by the fixed Eisenstein norm count. Negative \(W\) is allowed, a negative norm yields none, and the zero norm gives only \(x=y=0\). This proves
\[
 C(q,H)=\#\{(x,y):0<|f(x)-f(y)|\le qH,\ q\mid f(x)-f(y)\}
                         \ll L H^{2/3}.
\]
For a fixed nonmonic cubic, the exact integral change \(x'=3a_3x+a_2\) multiplies score differences and the stride by \(27a_3^2\); the index \(H\) is unchanged and ignoring the affine raw sublattice can only enlarge the upper. Negative strides are replaced by their absolute value and \(H<1\) is empty.

## 2. Feedback using the same spectrum on both sides, but one diagonal

Use the true original even band \(\Omega\), measure \(\mu\), where \(|F|\ge V\), and \(c_t=\mu^{-1}\widehat{1_\Omega}(t)\). Write \(r_d=\#\{(x,y)\in A^2:f(x)-f(y)=d\}\), so \(r_0\ll n\) and \(r_d\ll L\) for \(d\ne0\). Put \(K(\theta)=\mathcal F_{2H}(q\theta)\); write its nonnegative multiplier as \(w_d=(1-|d|/(2qH))_+\) on \(q\mid d\), zero otherwise. The single central quantity is
\[
 S=\sum_d w_d|c_d|^2,\qquad R=\sum_{d\ne0}w_dr_d^2\ll L H^{2/3}.
\]
Nonnegativity of \(K\) and \(1_\Omega\le |F|^2/V^2\) give the exact estimate
\[
 \mu S=\frac1\mu\langle 1_\Omega,K*1_\Omega\rangle
  \le \frac1{\mu V^2}\langle1_\Omega,K*|F|^2\rangle
  \le\frac1{V^2}\bigl(r_0+\sqrt{R S}\bigr).
\]
Thus
\[
                  \mu S\ll L\left(\frac n{V^2}
                          +\frac{H^{2/3}}{\mu V^4}\right).          \tag{1}
\]
It is important to keep the genuine scalar \(S\) in the first Cauchy bound and solve the resulting quadratic inequality. Replacing both \(1_\Omega\)'s pointwise by \(|F|^2/V^2\) would instead give an \(n^2\) diagonal, and subtracting that diagonal pointwise is not valid.

For any translated score AP \(\mathcal I=t_0+q[0,H)\), nonnegative Fourier majorization of its indicator by the shifted Fejér multiplier, followed by dropping the center phase inside the true positive double integral, bounds \(\sum_{\mathcal I}|c_t|^2\le 2 S\). Also keeping the direct first-power bound gives the uniform result
\[
 \boxed{\quad \mu\sum_{t\in\mathcal I}|c_t|^2
    \ll L\,\frac{n+H^{2/3}\min(1,1/(\mu V^2))}{V^2}.\quad}           \tag{2}
\]
A genuine finite comb of total measure \(\ell\) obtains the simpler one-sided estimate \(\int_U |F|^2\ll L(n\ell+\ell^{1/3})\): summing its exact \(q\) shifts leaves \(q\mid d\), then the \(j\)-th dyadic shell costs \(L\ell 2^{-j}(2^j/\ell)^{2/3}\). Neither translated statement purports to bound the **primal** count of arbitrary translated binary polynomial values by \(H^{2/3}\). Only the analytic kernel loses the center phase.

The same feedback works on fixed-rank proper GAPs by a product of positive Fejér kernels; the centered multiplier has bounded multiplicity in a bounded dilation of a proper box. It gives \(L(n/V^2+C_{\rm box}/(\mu V^4))\) for \(\mu\sum_{\mathcal P}|c_t|^2\), with \(C_{\rm box}\) the actual count of nonzero chords in the **centered** dilated score box. The special \(H^{2/3}\) input above concerns its one-dimensional origin case.

## 3. Apply it to genuine row-adaptive chord pairs on the original eight roots

Let \(D\) be the original positive physical chord dyad, \(m\) its number of actual ordered chords, \(\tau\le c_d\le2\tau\) on its supports, \(m\tau\asymp_L V^2\). Give each true source chord \(e=(x,y)\) its own translated score AP for the other actual chord score \(d'\), of arbitrary stride and center and length at most \(H\). These choices may use the entire origin chord, not only its score. By (2) and \(r_d\le L\) for the nonzero dyad, the absolute number of forecasted actual other chords per source is at most
\[
                     B\ll \frac L{\tau^2}
                       \left(\frac n{\mu V^2}
                         +\frac{H^{2/3}}{\mu^2 V^4}\right);         \tag{3}
\]
take the better of this and its first-power version if \(\mu V^2<1\). If \(B_t\) counts the flagged **actual chord pairs** for exact lag \(t=d-d'\), and \(A_t\) counts all genuine pairs in \(D\), then
\[
 \sum_t B_t\le mB,\quad 0\le B_t\le A_t\le Lm,\quad
 \sum_t A_t^2\le T,\quad
 \boxed{\ \sum_t B_t A_t\ll L\sqrt{T m^2 B}.\ }                     \tag{4}
\]
This is the same physical unrestricted eight-root scalar count with a mask on one shore, not a newly averaged native operator. Two independent flagged shores may instead directly use the corresponding \(\ell^2\) bounds. A \(J\)-element AP menu per source multiplies \(B\) by \(J\).

Writing \(T=n^{5+\delta}\), \(V=n^v\), \(H=n^h\), \(\mu\asymp_L T/V^8\), and using \(m\le n^2\), (3) gives
\[
 \frac{m^2B}{T}\ll L\left(n^{2v-1-2\delta}
                         +n^{2h/3+8v-7-3\delta}\right).
\]
Hence (4) is power-small provided \(\delta>v-1/2\) and \(2h/3+8v<7+3\delta\) with margins. Near the least-amplitude exponent \(v=(3+\delta)/4\) this becomes \(\delta>1/3\) and \(h<3(1+\delta)/2\). The first-power alternative under the same normalization only gives the long-window condition \(h<3/4+9\delta/4\). This improvement is for arbitrary row-dependent translated windows/strides; a typical superlinear prime's direct score-residue collision bound can already have row degree \(Ln\) and must not be claimed as a new special case.

As a separate completely physical specialization, if \(t=d-d'\) recuts as \(u-v\) of two true crossed chord scores, \(q\mid t,\ q\mid u\), and \(|t|,|u|\le qH\), then \(q\mid v,\ |v|\le 2qH\). With \(u,v\ne0\) both crossed chords together have only \(L H^{4/3}\) four-root choices at this fixed \(q\), and the original opposite lag costs at most \(Ln^2\). These are extra hypotheses on genuinely recorded crossings; after full score-injective cleanup at a prime they may be vacuous, and they are not true on the unrestricted \(D\)–\(D\).

## Independent real regression

At [GitHub Actions 48555734981](https://github.com/Su-long-ai/math/actions/runs/48555734981), job 149184337117 on [330f0d6e](https://github.com/Su-long-ai/math/commit/330f0d6e2c0157b848c6d012ab6e28fc75344104), the full weighted suite passed. The origin count was checked on 560 true pure/nonpure stride/window panels with 24,734 ordered actual allocations, 884 negative cofactors, 9,736 odd-parity instances, 18 translated comb integrals and 81 shifted AP band comparisons. The centered feedback itself passed 27 true Fejér spectral panels. The adaptive \(D\)–\(D\) mask checked 522 positive physical dyad chord rows and counted 421,965 exact eight-root products, retaining the original two-side score multiplicities. No asymptotic savings are inferred from finite sample comparisons.
