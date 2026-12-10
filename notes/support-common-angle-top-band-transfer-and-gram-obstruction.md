# One forced scalar angle, two conditioned angles, and a genuine common-angle Gram obstruction

This companion to the [global rank classification](https://github.com/Su-long-ai/math/blob/85780af79c/checkpoints/original-global-common-angle-rank-classification.md) uses the same original octets and five-raw-root columns. It records how much of the classification can be imposed with an actual angle chosen by the scalar spectrum, and why counting or separating near-maximal spectral peaks does not supply two-angle conditioning. There is no claim of an example with \(T>n^{5+\delta}\), or of the unrestricted upper.

## 1. A one-sided transfer that really survives a forced angle

Use the fixed physical weights and let their total variation be \(U\). After the same fixed exceptional-root/pair deletions (cost \(Ln^5\)), a five-anchor role gives a column of variation \(m_C\) in the actual score coordinates \(f(u),f(v)\), as in the global rank classification. There are at most \(n^5\) columns, so
\[
                    \sum_C \sqrt{m_C}\ \le n^{5/2}\sqrt U.              \tag{1}
\]
It is not necessary here to discard the small columns first. A mode at a fixed value of \(\alpha\) is a weighted one-variable Fourier transform in \(\beta\). The \(\alpha\) factor only changes phases of its actual physical weights; Parseval in \(\beta\) does not require \(\alpha\) to be Haar.

For the affine pure-cube case the original rank-one integer-fibre bound yields, for every nonzero residual \(\beta\) reading,
\[
              \|\Psi_{C,D}(\alpha,\cdot)\|_{L^2(\mathbb T)}
                                  \ll L\sqrt{m_C}
                   \quad\text{uniformly for every fixed }\alpha.       \tag{2}
\]
Indeed a prescribed exact frequency in that reading has at most \(L\) actual triples, and their weights, with the \(\alpha\) phases included, have absolute value at most one. Cauchy in each fibre and Parseval give (2). If the eight \(\beta\) signed-normalized coefficients are not all equal, a mixed-sign triple has nonconstant \(\beta\) points and hence nonzero reading after eliminating its opposite-sign score. In particular this includes **every rank-two mode**.

For a general cubic there is a useful one-sided \(L^4\) version for any mode admitting a mixed-sign triple with precisely two equal \(\beta\) signed-normalized coefficients. The actual residual reading is then a nonzero multiple of a **single** remaining cubic score, possibly plus the fixed anchor constant. A cross-sign equality cancels one of the two surviving coefficients; an equality on the same sign shore makes them equal and the sum is the third physical score plus the fixed constant. The deleted exceptional binary levels and the ordinary nonzero binary divisor bound give at most \(L\) actual completions at any prescribed value of this single score. Thus the collapsed complex coefficient vector has \(\ell^2\) norm \(\ll L\sqrt{m_C}\), and the same weighted scalar \(\Lambda(4)\) estimate as in the global rank proof applies. In this class
\[
             \|\Psi_{C,D}(\alpha,\cdot)\|_{L^4(\mathbb T)}
                         \ll L\sqrt{m_C}\qquad(\alpha\ \mathrm{arbitrary}). \tag{3}
\]
This does not cover all nonpure rank-two modes. For any such mode whose other-column coefficient matrix has full rank, with both angles Haar the original planar bound gives \(\|\Psi_{C,D}\|_4\ll L\sqrt{m_C}\).

These estimates give simultaneous versions without a union over the labels of the five physical anchors. Bound the full coefficient by the sum of the absolute column coefficients, then use Minkowski together with (1); the already fixed anchors only contribute unit constant phases there. For each of finitely many slot roles there are \(O(R^4)\) local matrices (\(R\) bounds either global coefficient), and one bounds the maximum by the \(\ell^p\) sum of these tests before integrating. Consequently:

* For **any prescribed** first angle \(\alpha\), in particular any actual high value of the original scalar sum, and any measurable choice set \(B\) for the second angle of measure \(\mu>0\), in the pure case there exists a common \(\beta\in B\) on which all the modes of (2) satisfy
  \[
             |\mathcal F_D(\alpha,\beta)|
                        \ll L n^5+ L R^2 n^{5/2}\sqrt U\,\mu^{-1/2}.
  \]
  In particular \(B=\mathbb T\) gives genuine uniform rank-two mixing with **one actual forced angle**, not two independent Haar angles. It does not cover the pure rank-one modes with constant \(\beta\) reading when \(\alpha\) is fixed, nor guarantee both angles in the same thin band.
* For (3) the simultaneous bound is \(Ln^5+LRn^{5/2}\sqrt U\,\mu^{-1/4}\), still with no penalty for how the actual first angle was acquired.
* For arbitrary full-rank modes and any joint measurable condition \(E\subset\mathbb T^2\) of measure \(\nu>0\), two-angle Haar \(L^4\) and Hölder give \(Ln^5+LRn^{5/2}\sqrt U\,\nu^{-1/4}\) at some common pair in \(E\). Thus \(U\ge n^{5+\delta}\) only gives power gain here if \(\nu\) beats \(R^4 n^{-2\delta}\) by a power. For both angles on a band of measure \(\mu\), this means \(\mu\) must beat \(R^2 n^{-\delta}\). The trivial density lower supplied by a true dyadic moment band is only \(\mu\gg T/(L V^8)\), at worst \(n^{-3+\delta-o(1)}\) if \(V\) is near \(n\). This is a different quantitative demand.

These are normalized genuine conditional averages. None says that the scalar moment forces a sufficiently **thick** dyadic band, and none replaces the still unknown bound on the original coherent signed mode.

**Entire forced first-band law, still one free angle.** One can choose one common \(\beta\) for most of an arbitrary probability law of \(\alpha\), not just for one \(\alpha\). Integrate the pointwise-in-\(\alpha\) estimate (2) (or (3)) against this law. Physical weights may now depend measurably on \(\alpha\) provided they are fixed before the free \(\beta\) and have variation uniformly at least \(n^{5+\delta}\); normalize the estimates by that variation before averaging. For example take the true scalar-band law proportional to \({\bf1}_{\Omega}(\alpha)|F_A(\alpha)|^8\,d\alpha\). In the pure case with \(R=n^{\delta/50}\) the normalized squared maximal coefficient for the modes of (2) has expectation \(\ll L(R^4 n^{-\delta}+n^{-2\delta})\), so one fixed \(\beta\) works with tolerance \(n^{-\delta/50}\) on all but a power-small mass of that actual band law. There is still a penalty if the free angle must also lie in a prescribed thin set.

**Tilted slice for an individual mode.** Even in the nonpure case, for any one full-rank mixed triple select a primitive integer vector \(\ell\) along either nonzero column of its local coefficient matrix (the difference of two signed-normalized points). Force the actual scalar reading \(\ell\cdot(\alpha,\beta)=\theta\), with arbitrary \(\theta\) in the genuine high band. The connected Haar fibre of this primitive linear map freezes that first column and leaves the other an integral nonzero multiple of the free one-dimensional angle. Therefore the actual coefficient collapses to a single cubic score with a fixed phase on its other coordinate, and (3) applies in this fibre. This works simultaneously for any fixed \(\ell\) on modes admitting an appropriate mixed-sign triple with two coefficient points differing along \(\ell\); it does not select a single slice independent of all later modes. Quantitatively for a fixed direction such a projection collision imposes one nontrivial linear equation on the sixteen bounded integer coefficients (after choosing the two slots). Its total count is \(O(R^{15})\), versus order \(R^{16}\) full-rank modes. A bounded set of tilted slices therefore does not cover the original later-mode window by this argument.

## 2. What a frequency-common Gram estimate would need to check

For a true column and a probability measure \(\rho\) on the requested angle pair, write \(K_{z,z'}=\widehat\rho(D(z-z'))\), with \(z=(f(u),f(v))\) the actual planar score label and \(D\) the appropriate coefficient matrix (or its transpose under the alternate convention). The conditional mean square is exactly the quadratic form of this Gram matrix on the collapsed **actual** weights. In the full-rank Haar case both-angle \(K\) is the identity on distinct labels. For a non-Haar common law, a replacement sufficient for the same argument is an upper for its off-diagonal form, or for the actual row sums \(\sum_{z'\ne z}|\widehat\rho(D(z-z'))|\). Showing merely that \(E\) lies in many separated short arcs or contains many different rational numerators does not estimate these entries: the relevant distances are at the **actual score-difference frequencies**, not in the raw circle. The following genuine calibration makes all those entries large, on a band which contributes a fixed fraction of the true scalar eighth moment.

## 3. Critical-height primitive cubic alphabet with a concentrated top-band Gram

Let \(f(x)=x^3\) and set
\[
       A=\{d j:1\le |j|\le N\}\cup\{1\},\qquad d=N,
       \qquad n=2N+1,\quad M=N^2 .
\]
Even the gcd of raw differences is one, but the core has true score lattice \(d^3\mathbb Z\). Denote by \(F_A(\theta)\) the original sum and let \(\Omega=\{\theta: |F_A(\theta)|\ge (1-\epsilon)n\}\) for sufficiently small fixed \(\epsilon>0\). This is a true top-amplitude band of the very same \(F_A\), not a window introduced by a modified kernel.

### Elementary top-band inverse

Put \(\phi=d^3\theta\) and \(S_N(\phi)=\sum_{j=1}^N e(\phi j^3)\). If \(\theta\in\Omega\), then \(|2\Re S_N(\phi)+e(\theta)|\ge(1-\epsilon)(2N+1)\), hence \(|S_N(\phi)|\ge(1-O(\epsilon))N\). Choose a unit \(\zeta\) with \(\sum_{j\le N}|e(\phi j^3)-\zeta|^2\ll\epsilon N\). For a large fixed \(c_1\), all but \(N/16\) of the \(j\)'s have discrepancy at most \(c_1\sqrt\epsilon\). For every integer \(1\le h\le N/8\) there is a progression \(j,j+h,j+2h,j+3h\subset[1,N]\) of four good terms: the four excluded translates cannot cover the valid starting interval. Their third multiplicative difference cancels \(\zeta\), and yields
\[
                         \|6\phi h^3\|\le \gamma,\qquad
                         \gamma=O(\sqrt\epsilon).
\]
Take \(a\in\mathbb Z\) and \(v=6\phi-a\in[-1/2,1/2]\). Then \(|v|\le\gamma\) by \(h=1\). If \(|v|\lfloor N/8\rfloor^3>\gamma\), take the first \(h\) crossing \(\gamma\). It is at least two, and \(\gamma<|v|h^3\le8\gamma<1/2\) when \(\epsilon\) is sufficiently small, contradicting the actual distance bound. Therefore \(v=O(\sqrt\epsilon\,N^{-3})\). If \(6\nmid a\), congruence \(j^3\equiv j\bmod 6\) gives \(S_N(a/6)=O(1)\). Moving from \(a/6\) by \(v/6\) changes this sum by only \(O(\sqrt\epsilon N)\), contradicting the near-maximal value when \(\epsilon\) is fixed sufficiently small. Altogether
\[
               \|d^3\theta\|\ll \sqrt\epsilon\,N^{-3}\quad(\theta\in\Omega).
\]
Conversely \(\|d^3\theta\|\le c_2\sqrt\epsilon N^{-3}\) lies in the top band for a sufficiently small fixed \(c_2\) and large \(N\), by taking real parts termwise and allowing a bounded error from the lone primitive raw root. Thus \(\Omega\) contains and is contained in unions of \(d^3\) disjoint arcs about \(a/d^3\) of the indicated comparable widths, and \(|\Omega|\asymp_\epsilon N^{-3}\). There are genuinely \(\asymp N^3\) separated peaks at raw resolution \(M^{-3}\).

The full scalar eighth moment here is \(\asymp N^5\), and the top band itself contributes \(\asymp_\epsilon N^5\). For the upper one can use the primary [Brüdern–Wooley, §2, (2.5) and (2.8)](https://www.math.purdue.edu/~twooley/publ/5cubes3.pdf): the classical minor-arc eighth bound in (2.8) is \(O(N^5)\), while (2.5) integrates on the major arcs to \(O(N^5\sum_q q\psi(q)^8)=O(N^5)\), using \(\psi(q)\ll q^{-1/3+\varepsilon}\). Dilation preserves Haar moments and Minkowski adds the two signs and the lone bounded term. The top-band lower follows from its width and amplitude. In the original octet count the records involving the lone primitive root are \(O(\int |F_A|^7)=O(N^{35/8})=o(T)\); this uses only the original exact coefficient and probability Hölder. Hence the example is at the real fifth-power endpoint, not a counterexample above it.

### Actual common-angle failure

For every \(\alpha,\beta\in\Omega\), the fixed rank-two global mode reading \(\alpha x_1^3+\beta x_2^3\) on two plus slots has real part \(\ge cT\) on the full original unit weight, for a fixed \(c>0\) and large \(N\). In fact each original core-only tuple has both phases within \(O(\sqrt\epsilon)\) of \(1\) because its scores are in the same \(d^3\)-lattice, and the noncore records were just paid. The signed-normalized coefficient points include \(0,(1,0),(0,1)\), so this is a genuine full-rank mode from the original classification, not its exempt coherent signed mode. Many separated peaks have therefore given no power saving in the same common-angle Gram.

There is even a heavy **physical mixed-sign three-root column** showing the failure at the local stage. Let \(N=6m^4\) and use Mahler's identity (see [Maynard, §1](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.70554))
\[
 H_m(r)=(9r^4,\ 3m^3r-9r^4,\ m^4-9mr^3),\qquad \sum H_m(r)_i^3=m^{12}.
\]
For \(r\) in a sufficiently short fixed positive subinterval of \((0,m/4)\), all entries are strictly positive and the three ranges are disjoint. In the original two positive and one negative free slots use \((u,v,b)=d(H_m(r)_1,H_m(r)_2,-H_m(r)_3)\). The fixed positive heads are \(d(6m^4,-m^4)\); the fixed negative heads are \(d(3m^4,4m^4,5m^4)\). The identity \(3^3+4^3+5^3-6^3-(-1)^3=1\) verifies the fixed mixed-sign equality \(u^3+v^3-b^3=d^3m^{12}\) on these same eight physical slots. No raw roots are repeated or reflected within each tuple, and the free planar labels are all distinct. There are \(\gg m\asymp N^{1/4}\) true rows in this one column. For the local reading \(\alpha f(u)+\beta f(v)\), every entry of the normalized Gram on \(\Omega\times\Omega\) has real part \(\ge c\), so its norm is \(\gg m\); on joint Haar it is exactly the identity. This is a genuine conditional lower on the Gram cost of order the entire column size, not just a failure of some concentration inequality.

The example leaves open whether a true fixed-power excess has a subset of the required high spectrum with better conditioning. A workable replacement must put at least one angle off the coherent scalar band, prove a thickness criterion for the exact law in use, or directly control the Fourier coefficients of that band at its **common actual score differences**.


## 4. Physical rational-angle regression

The [immutable regression](https://github.com/Su-long-ai/math/blob/f5b7b0ca1c90dfcb5d5d50af0a88f41d455aad5e/experiments/support_common_angle_top_band_gram.js) passed in [GitHub Actions job 149410600929](https://github.com/Su-long-ai/math/actions/runs/48618668497/job/149410600929). It uses the actual primitive alphabet above at \(N=d=393216\), \(M=154618822656\), keeping the lone raw root in the scalar amplitude. It checks 21 actual high angles around seven distinct rational centers (441 pairs), with minimum normalized scalar amplitude \(0.9999523\). On five exact eight-root completions of the displayed five-anchor column, the actual full-rank mixed coefficient normalized by row count has real part at least \(0.9999999992\) over those pairs, and the real common-angle Gram entries are all at least \(0.9999999974\). Raw equality, the exact rational phase reduction at the integer cube score, and the finite third-difference identities use BigInt; only the evaluated trigonometric values are numerical. The endpoint density and conditional-transfer bounds above are analytic, not extrapolated from those sampled angles.
