# A short-chord expansion target and a shifted progression obstruction

**Conditional on the critical near-sixth low-fold model; the unrestricted scalar moment remains open.** The chord stock is produced from the original integer roots. The arithmetic receiver below excludes a specified family of translated progressions; it does not infer such progressions from a doubling hypothesis.

Let \(f\) be a fixed integral cubic, \(M=n^{2+o(1)}\), and let the \(n\) true roots \(X\) occupy one fixed comparable same-sign shell of height \(M\). Suppose \(Y=f(X)\) has \(|kY|\le n^{2+o(1)}\) at every fixed order. The supply and shell convention are those of [the critical all-grid theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-critical-all-grids-and-raw-square-lifting.md); its raw square-multiplicity estimate is used below. Factors denoted \(L\) are \(n^{o(1)}\). One may thin to a subpower fraction of the original roots with separation at least \(n\): its graph of raw gaps \(\le n\) has \(O(Ln)\) edges by Cauchy and the all-grid estimate at pitch one. The greedy/turán independent set has \(\gg n/L\) roots. Relabel this size by \(n\); critical height and the fixed-fold model are unchanged and separation is still at least the new \(n\).

## 1. A genuinely stronger short stock would contradict the model

Let \(W=M^2\), and take the fixed \(\nu>0\) in the scalar consequence of [the inverse-cubic window theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-inverse-cubic-window-entropy-transport.md). Write \(H_0=\{\lfloor f(x)/W\rfloor:x\in X\}\). Fix small \(\beta,\lambda>0\) with \(\beta+\lambda<\nu\), and put \(P=n^\beta\). At every fixed order \(k\),
\[
 \sup_{u\in\mathbb R}|(kY-kY)\cap[u,u+PW]|
                  < n^{1-\lambda}                                      \tag{1}
\]
for all sufficiently large \(n\) in the hypothesized model.

Indeed, suppose \(B\) is the stock in such a window, and \(H_\beta=\{\lfloor f(x)/(PW)\rfloor:x\in X\}\). Choose one true sum from \(2Y\) per occupied coarse bin \(\lfloor (y_1+y_2)/(PW)\rfloor\); the bin-index set has size \(\gg |2H_\beta|\) since the two input floors differ from the sum floor by at most one. Pick one of a fixed number of colors of these bin indices so that the resulting translates of \(B\) are disjoint. They belong to \((k+2)Y-kY\), whose size is \(n^{2+o(1)}\) by Plünnecke–Ruzsa in the fixed-fold model (one may first apply it to \(2Y\), which has size \(n^{2-o(1)}\) by the divisor energy estimate). Thus \(|2H_\beta|\le n^{1+\lambda+o(1)}\). A fine bin \(H_0\) corresponding to one coarse bin lies in an interval of \(O(P)\) consecutive integers. Consequently \(|2H_0|\ll P|2H_\beta|\le n^{1+\beta+\lambda+o(1)}\). The inverse-cubic scalar estimate gives \(T_8(X)\le n^{6-\nu}\), whereas Cauchy on actual fourfold sums yields \(T_8(X)\ge n^8/|4Y|=n^{6-o(1)}\), contradictory.

## 2. Supply and a uniform fixed-fold expansion target

Use primes \(p\asymp P\). Partition true \(x\)'s into cells of fixed \(x\bmod p\) inside intervals of length \(C p M/n\), for an adequate fixed \(C\). There are \(O(Mp/(C p M/n)+p)=O(n/C+p)\) cells; adjacent roots in each cell supply at least a fixed multiple of \(n\) genuine chords at this prime. Each same physical pair occurs for only \(O_\beta(1)\) of the primes, since all divide its nonzero raw difference of height \(O(M)\). Every nonzero score difference \(f(x)-f(y)\) represents \(L\) physical chords at most, by fixing its nonzero integer divisor \(x-y\) and solving the remaining quadratic. On the fixed shell \(f\) is injective for large \(n\). Thus their genuine distinct score stock \(U\subset Y-Y\) has
\[
 |U|\ge n^{1+\beta-o(1)},\qquad
 U\subset[-O_f(PM^3/n),\,O_f(PM^3/n)].
\]
Each member comes from an actual pair of raw gap at most \(H=C'PM/n=n^{1+\beta+o(1)}\). Define the unmarked short chord pool by this raw threshold \(H\), so \(U\) is a substock.

For every fixed \(j\), if \(|jU|\ge n^{2-\lambda/2}\), partition its physical interval into \(O_j(M/n)=n^{1+o(1)}\) windows of width \(PW\). One window then violates (1). Thus near-sixth saturation forces the uniform saving
\[
                      |jU|<n^{2-\lambda/2} \quad(j\text{ fixed}).       \tag{2}
\]
A lower bound of order \(n^{2-o(1)}\) in a single fixed fold of this particular true short chord stock would therefore contradict the model. This does not assert that lower bound.

## 3. A stronger centered count for genuine short chords

Let \(q\ge1\), \(T\ge1\), and count ordered actual nonzero chords with raw gap at most \(2H\) and score difference in \(q[-T,T]\). Expanding constants by the fixed affine change for a nonmonic cubic is harmless, so use \(f(x)=x^3+\kappa x\) as in [the centered chord theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-centered-cubic-chord-progression-upper.md). Write
\[
 f(x)-f(y)=hV,\quad h=x-y\ne0,\quad
 V=x^2+xy+y^2+\kappa\ne0.
\]
Split \(q=q_1q_2\) with \(q_1\mid h,\ q_2\mid V\) (one can take \(q_1=\gcd(q,|h|)\)); there are \(L\) possible splits. Put \(a=h/q_1,\ b=V/q_2\), so \(0<|ab|\le T\). For \(0<|a|\le A\) apply Cauchy to the **raw multiplicities** \(m_{q_1a}\):
\[
 \sum_{\substack{0<|a|\le A\\ |q_1a|\le2H}} m_{q_1a}
       \le L\sqrt{A\max(n,2H/q_1)}
       \le L\sqrt{A nP}.
\]
For larger \(a\), \(|b|\le T/A\). Fixing \(b\) fixes the shifted Eisenstein norm \(x^2+xy+y^2=q_2b-\kappa\), with \(L\) representations (zero and impossible negative values cause no loss). Balancing the two contributions, with real \(A=(T^2/(nP))^{1/3}\) and empty small-\(a\) range if \(A<1\), gives
\[
 D_{\rm cen}(q,T)\ \le L(TnP)^{1/3}.                              \tag{3}
\]
The scale is uniform in \(q,T\); if there is any nonzero chord then \(q\) is of polynomial height. No assumption about distribution of modulus \(q\) is needed.

## 4. Arbitrary translates; no assumption on the center

Let \(R=c+q[0,T]\) be an arbitrary true translated progression, and \(E(R)\) the number of physical short chords with score in \(R\). For each source \(x\) let \(d_x\) be the number of its short targets in \(R\). The targets of any two distinct such edges make a genuine chord of raw gap at most \(2H\) and score difference in \(q[-T,T]\). A fixed ordered target pair has only \(LP\) common sources, because they are all roots at distance \(O(H)\) of either target and the root separation is \(\ge n\). Hence
\[
 \frac{E(R)^2}{n}-E(R)
     \le \sum_x d_x(d_x-1)
     \le LP\,D_{\rm cen}(q,T).
\]
Combining with (3) gives, for \(T\le n^{2-\eta}\), \(0\le\eta\le2\),
\[
                        E(R)\le n+L n^{1+2\beta/3-\eta/6}.           \tag{4}
\]
The occupied score count is no larger. Compared with the supplied stock \(n^{1+\beta-o(1)}\) this saves a fixed power, allowing a union of \(n^{\min(\beta,\,\beta/3+\eta/6)-\epsilon}\) arbitrary translated progressions of this index length. The domination by the \(n\) term in (4) has been included. Formulas (3)–(4) count actual physical pairs and preserve the score difference, rather than dividing a \(p\)-marked score by a variable prime and comparing the resulting quotient as if it were a score.

The unproved step is a fixed-fold expansion lower for \(U\), or a sufficiently rich cover by a class that can be excluded. The estimate above excludes large rank-one concentration, but not a balanced many-axis locally lifted section. No finite calculation is used as proof.
