# A factorial list price and conditional entropy for the actual prime tags

**Unrestricted fixed-cubic eighth moment OPEN.** This sharpens just the positive dictionary part of the [prime-only biclique checkpoint](https://github.com/Su-long-ai/math/blob/dd3aa2c0/checkpoints/original-prime-only-biclique-decoder-and-positive-tag-price.md) on its original singly assigned diffuse bank. The lists and tags may be fitted after seeing the entire data, but the same source's stock of authorized tags is fixed across its targets. No bound is claimed for independently transmitting a new unrestricted source tag on each edge, for all source rosters without the diffuse scale, or for the unknown optimum of the scalar theorem.

Keep its \(N\) old boxes of sizes at most \(2U\), the actual bank \(P=U/R\) with \(P\) superlinear by a fixed power, dyadic source and target weights \(w_E,w_F\asymp w_0\), and original marked positive mass \(W\gg NU^2w_0^2/L\). Here \(M\le n^{C_0}\) with fixed \(C_0\), \(L=M^{o(1)}\) may change, and the actual prime labels are a single assignment \(p(E,F)\) dividing the original nonzero exact score lag. Given a source \(E,p\), the number of actually assigned targets is at most \(LR\). Every fixed exact \(G\) has at most \(L\) true rows at the fixed old exact \(C\). As in the main checkpoint, for different exact \(G(E),G(E')\), there are at most \(LR\) full physical targets \(F\) at which the two actual assigned primes agree: each such prime divides \(G(E)-G(E')\ne0\), giving a bounded number of names of this superlinear size, and each name has its physical incident capacity. None of this assumes a random assignment.

## 1. Count nonself agreements before summing the diagonal

In a given old box, tag class \(t\) contains \(z_t\) actual physical sources. Its lookup sees the full physical target row \(F\) and supplies a list \(L_{t,F}\) of candidate prime names. Retain only distinct list entries, and write \(B_t=\sum_F |L_{t,F}|\) for the ordinary actual list-slot budget in that class. The genuine hits are incidences with \(p(E,F)\in L_{t,F}\). We do not change any physical edge or its assignment.

Among the sources sharing an exact \(G\) in this tag class, choose for this **upper-bound calculation only** one source with the most hits. The whole class's hits are at most \(L\) times the representative hits, by the true exact-score fibre bound. The existence of this representative depends only on the already fitted lookup and makes no independence assertion. Let \(c_{F,p}\) count the hit representatives in the allowed cells, \(H_t=\sum_{F,p}c_{F,p}\). Every ordered pair counted by \(c_{F,p}(c_{F,p}-1)\) has different exact \(G\). Therefore
\[
 \frac{H_t^2}{B_t}-H_t
 \le\sum_{F,p}c_{F,p}(c_{F,p}-1)
 \ll Lz_t^2R.
\]
For \(B_t=0\) there are no hits. Otherwise the inequality gives \(H_t\ll B_t+Lz_t\sqrt{RB_t}\) (if \(H_t>B_t\), use \((H_t-B_t)^2\le H_t(H_t-B_t)\)). Thus the original hit count for this class is at most
\[
                         L\bigl(B_t+z_t\sqrt{RB_t}\bigr).       \tag{1}
\]
The diagonal is the **actual hit count** \(H_t\), not the unrestricted \(z_tU\) that produces a square-root loss in the tag count. This is why the factorial version is stronger.

Allow at most \(S\) distinct tags per box and at most \(b\) authorized tags on each source, with arbitrary memberships and an arbitrary choice among them per edge. Count tag hits with multiplicity, which upper bounds any such actual edge selection. If each returned list has size at most \(d\), then \(B_t\le2dU\), \(\sum_tz_t\le2bU\), and (1) after summing boxes and restoring the original weights gives
\[
 \boxed{\ \frac{W_{\rm hit}}{W}
       \ll L\left(\frac{dS}{U}+b\sqrt{\frac{dR}{U}}\right).\ }   \tag{2}
\]
In particular for one tag per source, the former square-root dependence on \(dS/U\) becomes linear. The \(S\) term does not incur any factor of \(b\). With genuinely nonuniform lists one may use \(\sum_t(B_t+z_t\sqrt{RB_t})\) as it stands, or upper bound its second term by \(\sqrt{R(\sum_tB_t)(\sum_tz_t^2)}\) in each box. The reverse-direction assertion follows from the same true pair agreement on the transposed physical bank. These are positive counts; static phases or a fitted complex sign cannot improve the number of hits.

## 2. Weighted conditional entropy, including multiple authorized tags

Let a real marked edge be sampled with its original probability \(w_Ew_F/W\); write \(\Pi=p(E,F)\). Let \(Y\) consist of its old box, the full true target row, and the source's reported tag. For \(b>1\) even allow the reported tag to depend on the **actual edge** and its assignment, as long as it is one of the same at most \(b\) tags preauthorized for that source in the fitted data. For every observed \(Y\) return the \(d\) primes with greatest conditional probability, breaking ties deterministically and padding if needed. This is an allowed table in (2). It follows that
\[
 \mathbb P[\Pi\text{ is among its posterior top }d]
   \ll L\left(dS/U+b\sqrt{dR/U}\right).
\]
In particular put \(K_*=\min(U/S,U/(b^2R))\). For any **fixed** \(\epsilon>0\) with \(n^{-\epsilon}K_*\ge2\), set \(d=\lfloor n^{-\epsilon}K_*\rfloor\). The right hand side is \(O(L n^{-\epsilon/2})=o(1)\), because the polynomial-height bound changes \(M^{o(1)}\) to \(n^{o(1)}\). The margin \(\epsilon\) must be fixed before taking \(n\) large; a bare “subpower” choice \(d=K_*n^{-o(1)}\) with unspecified loss would not justify this. Outside this \(o(1)\) genuine edge mass the actual conditional point probability is at most \(1/(d+1)\). Therefore, using the same logarithm base throughout,
\[
 H(\Pi\mid Y)
 \ \ge\ \bigl(1-O(Ln^{-\epsilon/2})\bigr)\log(d+1)
 \ \ge\ \bigl(1-O(Ln^{-\epsilon/2})\bigr)
                   \bigl(\log K_*-\epsilon\log n\bigr).         \tag{3}
\]
If this margin is too small only the ordinary nonnegative entropy bound is asserted. This is a size-biased statement in the **original** edge distribution (including the observed box), not a uniform lower for every source, every target, or every realized tag. For example if \(b=1,S\asymp P\) and \(R=n^e\) with \(R\ll P\), choosing any fixed \(0<\epsilon<e\) leaves at least \((e-\epsilon-o(1))\log n\) conditional prime entropy despite the full opposite row and the large trained alphabet. No efficient fitting algorithm is required by this conclusion. Nor does the conclusion supply such tags, a small absolute name menu, or the unrestricted \(n^5\) count.

[Actual regression](../experiments/check_support_prime_factorial_tag_entropy.py) uses original cubic rows and actual assigned divisors to exercise the factorial and posterior conditions with both one and multiple authorized tags.
