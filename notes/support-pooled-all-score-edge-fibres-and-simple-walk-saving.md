# All-score four-word fibres and a power-saving simple pooled walk trace

**Unrestricted scalar cubic eighth moment OPEN.** This complements the [one-H-seed full pooled Schatten bound](https://github.com/Su-long-ai/math/blob/4357426faede940369f01d7605cd75997f0dfe7f/notes/support-pooled-shallow-terminal-walks-h-index-vandermonde.md). The new point is a **whole-edge** receiver with no score-residue fixed: at a specified genuine large prime and true fixed \(C\), one four-word datum reads at most \(O(n)\) actual edges over all \(G\bmod p\). With independent bounded-independence seeds on all three literal Mellin words, this prices the signed trace of **simple** pooled walks below the unrestricted physical-diagonal-scale moment. It does not supply a positive nonself contribution to those same traces.

## 1. One whole-edge receiver across all native scores

Keep exactly the canonical words and sign conventions of the same bank:
\[
 B=C(jk-rs),\qquad H=\frac{B}{(j-r)(k-s)},\qquad
 I=B(j-r)(k-s)ks,
\]
and the full genuine alternate rational \(H'\). Fix \(C\ne0\bmod p\) and one tuple \((h',i,h,b)\) with \(ihb\ne0\); we try to reconstruct actual edges on any native common score \(a\), with upper score \(a\), lower score \(a-C\) on both physical shores. This allows \(a\) to vary; in the bank, assigned nonzero lags already make that common \(a\) genuine at each individual edge. The given words read
\[
 D=b/h=(j-r)(k-s),\qquad K=i/(bD)=ks,\qquad N=b/C=jk-rs .
\]
All are units. Set \(d=j-r,\ e=k-s,\ u=j+r,\ v=k+s,\ t=dv\). The exact first-digit identities are
\[
 t^2=D^2+4K d^2,\qquad
 e=D/d,\quad v=t/d,\quad u=(2N-t)d/D,\quad
 jr=\frac{d^2}{4D^2}\{(2N-t)^2-D^2\}.
\tag{1}
\]
Fix the geometrically integral base conic in \((d,t)\) over an algebraic closure, off the vanishing gaps. In its function field \(jr\) is not a square. Indeed the double cover of the \(t\)-line is ramified only over \(t=\pm D\); the two roots \(t=2N\pm D\) of the braced factor are distinct and cannot both equal those two branch values because \(N\ne0\) and \(p>3\). At an unramified point over one of the other roots its order is one. In contrast \(ks=K\) is a nonzero constant square in the algebraically closed constant field.

Let \(a\) vary, and adjoin the four actual midpoint roots. For example the upper source midpoint \(x_{\mathrm m}\) has \(12j x_{\mathrm m}^2=4a-j^3-4\kappa j\), and likewise for \(r,k,s\) with their appropriate \(a\) or \(a-C\). These are monic quadratics after inverting the gaps, finite over the conic times the \(a\)-line. At \(a=\infty\), on any geometric sign choice, the four middle coordinates have leading coefficients
\[
 \alpha=\pm(3j)^{-1/2},\quad \beta=\pm(3r)^{-1/2},\quad
 \gamma=\pm(3k)^{-1/2},\quad \delta=\pm(3s)^{-1/2}
\]
times \(\sqrt a\). The leading coefficient of the **full** \(H'\) at order \(a^{3/2}\) is
\[
(\alpha^3-\beta^3-\gamma^3+\delta^3)
 \frac{(\alpha-\gamma)+(\beta-\delta)}
      {(\alpha-\gamma)-(\beta-\delta)}.
\]
For the quotient, take the leading coefficients of both actual ordinary vertical differences: the numerator is the difference of their two squares, and the denominator their squared difference. None of the three displayed factors vanishes identically over the generic gap conic on any choice of signs. An identity \(\alpha\pm\beta=\gamma\pm\delta\), after squaring, would make the nonzero term \(\pm2/(3\sqrt{jr})\) belong to the base field, since the target cross term depends only on the constant \(K\); this contradicts (1). An identity \(\alpha^3-\beta^3=\gamma^3-\delta^3\) gives the identical contradiction with \((jr)^{-3/2}\). This works even if some midpoint quadratic splits on the finite component, and does not select a preferred real sign branch.

Every surface component of the finite raw lift dominates the base conic times the \(a\)-line, and hence has this nonconstant phase. More formally, finite morphisms preserve dimension of irreducible closed images; any component not dominant in the two-dimensional base already has dimension at most one. Therefore the additional equation \(H'=h'\), clearing only on the literal live chart, gives dimension at most one. The whole construction has bounded degree/complexity: (1), four score cubics and the fixed degree-five additive equation suffice after bounded-degree elimination or adding boundedly many reciprocal coordinates. After affine Bézout there are only boundedly many curves or isolated points of bounded degree. On each curve choose **one** nonconstant actual raw coordinate; every fixed value has boundedly many points by intersection with a noncontaining hyperplane. In the actual root dictionary this coordinate has at most \(2n\) available signed residues, and raw residue injectivity means each complete state reads at most one actual edge in the fixed oriented chart. Thus the whole prescribed four-word fibre is \(O(n)\) original edges uniformly, over any collection of native score residues at this \(p,C\). This is distinct from the earlier at-most-45 receiver where one whole endpoint and a single native score plane are already given.

## 2. A power-saving simple trace on the original bank

For any fixed \(h\ge2\), use the same four shared numerical seeds as in the bank, now taking each of the three Mellin seeds to be independently Vandermonde-indexed with \(h\)-wise independence as in the cited H-only note. These are just polynomial-height numerical generators of tame indices; no seed modulus divides a prescribed physical lag. The additive integer is unchanged. At a monomial of at most \(h\) distinct colors, the local three tame indices are now jointly independent in the ideal comparison; finite-period and seed-field errors are negligible by that note's polynomial interval sizes. The old mixed mode, dyad, known true assigned \(p\) and all original edge weights remain unchanged. This is **not** an assertion for the H-only seeding law or for three linear integer indices shared modulo \(p-1\).

We may use all **cyclically nonbacktracking** closed alternating \(2h\)-walks: no two consecutive edges are immediate reversals of the same physical edge, including at the join of the walk. In particular every simple walk (distinct vertices on each shore) is allowed. The same bound applies to any fixed subcollection with further ordinary privacy restrictions. The proof of adjacency exclusion only needs absence of an immediate backtrack. In a single original old box of size \(O(U)\) on either shore, the averaged contribution of singleton colors is zero by the nonzero physical additive port. If the number \(c\) of colors is at most \(h-1\), the earlier walk upper, which spends at most \(LR\) for a middle appearance of an already named prime, is
\[
              L U^{c+1} R^{2h-2c}
                  \ \le\ L U^{h+1}(R^2/U).
\tag{2}
\]
The remaining case has exactly \(h\) colors, each occurring twice. Their signs in a four-word match may agree or disagree; the two literal tuples then multiply to the assigned unit label, or one equals the other in unshifted coordinates. The receiver of §1 works in either case, including when the two edges of one color lie in **different** native score bins.

Without a tame-order mask, adjacent appearances of the same color are impossible on a simple contributing walk: they have opposite signs and share one actual endpoint. The three Mellin coordinates are injective with a fixed signed physical endpoint in **both** directions. Forward, \(k-s,ks\) are read and \(jk-rs\) distinguishes the two candidates \((k,s),(-s,-k)\) since \(j-r\ne0\). Reverse, at fixed \(k,s\), the same \(D\) fixes \(j-r\), and \(N\) fixes \(j+r\) linearly. The known endpoint fixes its actual native scores, and the signed midpoint chart then reads the raw row. Thus adjacency would repeat the other endpoint.

Traverse a pattern with no adjacent equal matches starting at a genuine vertex. At the **first closing appearance** of an already named color \(p\), the previous step was an opening step of a different prime, and the earlier \(p\) edge had already been read before that previous step. The previous step's new vertex is one endpoint of a \(p\)-edge whose whole four-word tuple is already prescribed. Instead of spending \(U\) options for that opening vertex, §1 leaves only \(Ln\) options, over all its otherwise admissible native scores. The ordinary last-edge receiver still applies at the next step, and the opening prime is still named by the actual edge itself. This saves \(n/U\) in the leading \(U^{h+1}\) budget, without any arbitrary new edge tests or independently sampled rosters.

If retaining the original index-dependent cutoff on tame orders, let \(s_{\rm bad}=P^{-\epsilon+o(1)}\) upper bound its bad probability at any physical prime. Its Fourier \(\ell^1\) on the local three indices is subpower as in the previous note. For **no adjacent equal-color** patterns, fix all proof-only Fourier shifts; the same first-closing proof uses the shifted three literal readings, and pays the mask by \(\ell^1\) as before. For an **adjacent equal-color** pattern rotate that pair to start the walk. On its distinct third vertex at least one tame shift must be nonzero by the preceding injectivity. For each possible third vertex the shift vector at this twice-used color is uniquely prescribed and its Fourier coefficient has magnitude \(\le s_{\rm bad}\): at a nonzero shift the good-mask coefficient is the negative of the bad-mask coefficient. There are at most \(LR\) actual third vertices. Charge \(L s_{\rm bad}R\) for this closure instead of unit cost, sum all other masks by their \(\ell^1\) norms and continue the same traversal. There is no assumption that those masks are independent before the local finite comparison.

In particular the sum of the **absolute values of the averaged simple monomials** per box, before the common weight dyad factor, is
\[
 L U^{h+1}\left(\frac{R^2}{U}+\frac{n}{U}+s_{\rm bad}R\right),
\tag{3}
\]
plus negligible numerical-seed and interval errors. The last term can be omitted without the mask; with the mask take the already available scale hierarchy \(e\ll\epsilon\) so it too is a fixed power saving. Since \(U>n^{1+c}\), this removes a genuine power in the **simple portion** of the pooled trace. Original weighted sums follow by the original dyad and summing the same boxes. Non-simple backtracking walks still give the natural diagonal and are not claimed to pay this smaller bound. The following doubled calculation, rather than the signed expectation alone, gives a genuinely small simple trace at a suitable common realization.

## 3. A power-saving L² bound at one common realization

Let \(Y_B\) be the signed simple portion of the \(2h\)-trace at box \(B\), or its cyclically nonbacktracking portion. Use the same four public numerical seeds with all three tame polynomials now of degree at most \(2h-1\), i.e. independence for at most \(2h\) distinct physical colors. The seed field and additive range are again polynomial-height (fixed \(h\)); take the period/error thresholds from the previous notes with moment order \(4h\). This still alters no original physical prime or weight. The absolute whole-trace upper and physical-diagonal lower remain from the previous arguments.

Open \(\mathbf E|Y_B|^2\) into two conjugate closed walks. Singleton primes again die. If there are \(c<2h\) colors, the same traversal of the first and then second walk (with two free starts) uses at most \(L U^{c+2}R^{4h-2c}\) steps in the count, saving \(R^2/U\) from \(U^{2h+2}\). If \(c=2h\), each color occurs exactly twice over both walks. If some color repeats within the first walk, apply exactly the preceding first-closing proof *in that walk*, or rotate a same-color adjacent pair first and pay \(s_{\rm bad}R\). The argument still works if the first closing is the final step of the first walk: its predecessor is a first occurrence, and the whole-edge receiver constrains that predecessor's chosen vertex before the final step. If the first walk has all distinct colors, the second uses the very same colors, also once each. At the **start of the second walk**, its first edge's color already has its four literal match readings prescribed by the first walk (and the fixed Fourier shift, if any). Thus its opening actual vertex already costs \(O(n)\) by the all-score receiver, instead of a second free \(U\). Handle all later steps as before. Fixed extra admissible masks or fixed bounded edge backgrounds can be absorbed termwise; only the stated tame-order masks depend on the numerical seeds.

It follows that
\[
 \mathbf E |Y_B|^2\ \ll_h\ 
  L U^{2h+2}\left(R^2/U+n/U+s_{\rm bad}R\right)
\]
plus the negligible seed and interval errors. The same dyad normalization and Minkowski give a power-saving bound in \(L^2\) on the summed original-weight nonbacktracking (in particular simple) trace. Markov allows the **same** successful realization as the original diagonal lower, with unchanged old \(\psi_0\) and the same retained prime components, to have a genuinely power-small nonbacktracking statistic relative to its natural full trace scale. No inference from a signed expectation is needed. What is still absent is a positive arithmetic lower on this same nonbacktracking statistic large enough to compete with the saving.

[Exact regression](../experiments/check_support_pooled_all_score_edge_receiver.js) starts with a true six-edge closed cubic walk at three distinctly attached physical primes and 24 private roots. Across six tests of the whole score fibre there are 635 complete field lifts, with maxima 123 and genuinely varying score residues in all six; these complete-field lifts are separate from the actual integer fixture. This checks the all-score algebra, not the asserted asymptotic care of prime names or a positive simple-walk surplus.
