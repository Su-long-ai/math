# An unconditional ordinary-defect supplier: own large prime on BOTH quartets, a shared smaller cubic mark, and a large transverse mark

This is a different positive source from the [two large **cubic** axes](original-superlinear-two-axis-ambient-exactification.md). It actually marks integral **first moments** of the two original quartets separately. It does not assume a guessed ordinary residue at a cubic-native prime.

Use true directed chords \(e=(a,b)\) on the strict, one-sign injective depressed cubic tail, \(g(e)=f(a)-f(b)\), \(d(e)=a-b\), \(a\ne b\); \(f(z)=z^3+\kappa z\), height \(M\le n^{O(1)}\), \(L=M^{o(1)}\). A row \(R=(e,i)\) has \(t=g(e)-g(i)\) and its **actual integer ordinary defect** \(m=d(e)-d(i)\). An opposite row \(R'=(b',j')\) has that same exact \(t\) and its own \(m'\). Both integer \(m,m'\) are \(O(M)\).

**Theorem.** If the original positive eighth count is at least \(n^{5+\delta-o(1)}\), choose fixed \(\beta,\sigma>0\) with \(2\beta<\delta\) and \(\beta+\sigma<\delta\). There remain \(n^{5+\delta-o(1)}\) genuine ordered eight-root pairs on one hard dyad carrying
\[
 \boxed{\quad p_R\mid m\ne0,\quad p_{R'}\mid m'\ne0,\quad
         p_R,p_{R'}\asymp P=n^{1+\beta},\qquad
         \ell\mid t\ne0,\quad \ell\asymp n^\sigma. \quad}        \tag{1}
\]
The ordinary primes may coincide, or may differ. No single ordinary prime is postulated to divide both defects. Each of the four actual raw endpoints of a row may be required to be ambient raw/score-isolated at **its own** ordinary mark. All marks attach at divisor cost. At \(M\asymp n^2\) each row's true \(m\) is therefore a large prime times a (signed) cofactor of size \(O(n^{1-\beta})\), and each \(|m|\ge n^{1+\beta-o(1)}\). Both occur on the very same true \(t\) and not on separately counted thin subfamilies. Mark sizes and factors are not supplied before their physical witnesses.

There is also room for a fourth, transverse cubic-axis mark: for any fixed \(0<\eta<\delta\) one may on that hard \(\ell,t\) dyad require \(Q\asymp U n^{-\eta}\) dividing \(g(e)-g(b')\ne0\), where \(U\ge n^{1+\delta-o(1)}\) is the actual marked-row size on this source. It may be drawn in a bank disjoint from the other scales and avoiding the divisors of \(t\). All eight roots may be required to be ambient raw/score-isolated at \(Q\). This *small shared cubic* \(\ell\) plus *large transverse cubic* \(Q\) is not the two-superlinear-cubic-prime theorem: in particular there is no full-\(A\) injection claimed at \(\ell<n\). The shared cubic prime can also be omitted if only the own two ordinary marks are needed.

## 1. An external foliation fact and the two independent exact-diagonal costs

[Shin, *Iterated-sumset spectra*, v1, Lemma 5.7, equations (96)–(102)](https://arxiv.org/html/2609.01690v1#S5.SS2) gives the moving-linear-coefficient foliation with full diameter factor \(O(M)\), not \(O(n)\). The coefficient-free zero-ordinary-defect identity in its proof is applicable here. It also follows directly: if \(m=0\) write \(e=(a,b), i=(x,y)\), so \(y=b+x-a\). Then
\[
            t=3(a-b)(a-x)(b+x).
\]
A nonzero \(t\) gives only \(L\) such full true quartets by divisor factorization and linear recovery. At all \(t\), the total number with \(m=0\) is \(O(n^3)\) by exposing three roots. Writing \(r_t\) for all rows and \(r_{t,0}\) for the \(m=0\) subset, we obtain
\[
 \sum_{t\ne0}r_{t,0}r_t\le Ln^4,\qquad
 \sum_{t\ne0}r_{t,0}^2\le Ln^3.                              \tag{2}
\]
The second estimate is indispensable: without it two freely named ordinary primes on exact defective rows could swamp the source. Conversely \(t=0\) itself has \(\le Ln^2\) ordered chord pairs from the usual **cubic score** difference divisor bound; this is a *different* diagonal, removed before squaring. None of these steps replaces the sparse cardinality by the interval length.

## 2. Positive two-label Fourier partition, with the shared mark left outside the square

Choose an original scalar band \(B\) of amplitude \(|F(\alpha)|\asymp\lambda n\), carrying \(|B|\lambda^8 n^8\ge n^{5+\delta-o(1)}\). The fourth moment bound \(Ln^2\) gives \(\lambda^4\ge n^{-1+\delta-o(1)}\). The full nonzero chord polynomial on \(B\) is \(C=|F|^2-n\), of size \(\gg\lambda^2 n^2\).

For ordinary primes \(p\asymp P\), first mask true physical chords so that both endpoints are unique raw and cubic scores up to sign in the entire \(A\) at \(p\). Each specified endpoint forbids \(\le Ln\) primes by integer attachments, negligible in this bank. Equalize the mask's inclusion marginal to a fixed positive number independently of the true chord as in [the first-band proof](original-superlinear-first-band-and-two-prime-rings.md); no assumption bounds the number of exact repeated **ordinary gaps**. Use all ordinary and all shared-cubic primes in fixed proportional banks of their displayed sizes; each contains its scale divided by \(L\) primes. For each \((p,\ell)\), put the retained chords in actual joint classes \((d(e)\bmod p,\ g(e)\bmod\ell)\). There are at most \(p\ell\) classes. Let \(W_{p,\ell}(\alpha)\) be the sum of the squared absolute values of the chord polynomials in these classes. Then
\[
 W_{p,\ell}(\alpha)\ge |C_p(\alpha)|^2/(p\ell).
\]
Summing over both real banks and using Jensen on \(C_p\) gives a bank/coin-summed lower \(\gg \lambda^4 n^4/L\) pointwise on \(B\). Freeze masks after integrating there. These are raw unpadded squared polynomials, not the reciprocal-row CP20 kernel.

In the Fourier expansion of \(W_{p,\ell}\), a term has the unchanged true \(t\) with \(\ell\mid t\), and its true quartet has \(p\mid m\). Per \((p,\ell)\) the constant \(t=0\) has coefficient \(\le Ln^2\). The whole zero-level subtraction costs at most \(L P n^\sigma n^2=n^{3+\beta+\sigma+o(1)}\), strictly below the displayed band scale \(n^{3+\delta-o(1)}\). Call the resulting Fourier polynomial \(W_{p,\ell}^*\). It need not be pointwise nonnegative; only its integrated lower on the original band is used. After **first summing over all ordinary and shared-cubic names** we square that band lower and extend the squared norm to the circle by Parseval. If \(r_{p,\ell}(t)\) counts the corresponding actual rows, this gives
\[
 \sum_{t\ne0}\left(\sum_{\ell\mid t}\sum_{p}r_{p,\ell}(t)\right)^2
       \ge |B|\lambda^8 n^8/L\ \ge n^{5+\delta-o(1)}.
\]
Each nonzero \(t\) carries only \(L\) possible \(\ell\)'s; Cauchy in **that** mark only pays \(L\). The positive output is
\[
 \sum_{\ell,t\ne0:\ell\mid t}
               \left(\sum_{p}r_{p,\ell}(t)\right)^2
             \ge n^{5+\delta-o(1)}.                             \tag{3}
\]
Inside the square the two different quartets choose their own \(p,p'\). It would be false to pull the \(p\)-sum outside as if \(p\mid t\). This is exactly why (3) supplies two ordinary marks instead of silently making them the same prime.

## 3. Exact arms, marks, transverse extension and limits

In (3) the part with exactly one \(m=0\) costs at most \(LP n^4\) by (2), since the other nonzero \(m'\) and the common nonzero \(t\) have divisor-many marks. The part with both \(m=m'=0\) costs at most \(LP^2 n^3\), using the second, sharper half of (2) off \(t=0\). Both are negligible by the hypotheses. This handles the genuine additive diagonal, rather than requiring the raw-gap rows to be uniformly thin. Remaining marks on each original eight-root pair have total multiplicity \(L\); repeated physical roots, bad exact binary scores and other standard privacy exceptions have their ordinary unmarked \(Ln^5\) cost. In particular one may dyadize the number of retained rows at \(\ell,t\), including the own \(p\) tag: their total first moment is \(\le Ln^4\). A true hard band \(U\ge n^{1+\delta-o(1)}\) retains fixed-power excess. Non-product pair masks were not used in the positive extraction.

On that genuine hard band keep all the old tags and partition the actual rows once more by **upper cubic score** modulo \(Q\asymp U n^{-\eta}\). Near-all \(Q\)'s for each row have its four endpoints ambient raw/score-isolated, since \(Q\gg n\). Summing row Cauchy over the whole bank gives \(U^2/L\). Free \(Q\) on exact equality of the two upper scores costs at most \(L Q U\): one upper exact cubic score and \(t\) fix both true binary chords of the companion, and its nonzero ordinary defect has only \(L\) marks. Hence the surviving \(Q\) divides the real nonzero transverse score difference and the four-mark tuples are still original positive data. No signed phase value has been asserted.

On a single quartet write \(e=(a,b), i=(x,y)\); at its new \(p\) the truth of \(m\equiv0\) gives \(y\equiv b+x-a\) and hence
\[
 t\equiv3(a-b)(a-x)(b+x)\pmod p.
\]
On a private signed-isolated quartet and \(p>3\), the three factors are units (up to the permitted fixed exclusions), so \(p\nmid t\) there. In particular this is not the previously paid [one common large prime power in both defects](prime-power-scalar-and-ordinary-defect.md). If \(m\) or its small cofactor is to be read by some decoder from a different quartet/prefix, (1) has not given the name or the cofactor for free.

[Exact regression](../experiments/original-ordinary-row-two-primes.js): one full pair with actual \(t=85188509\) has separate ordinary defects \(257,653\), both primes. A different \(307\mid t\) and the transverse prime \(35281657\mid h\) are genuine, and both four-root rows are ambient signed raw/score isolated at their respective ordinary primes in the full 29-root dictionary. These numerical scales are illustrative, not the asymptotic bank prescription. The three-factor foliation is also checked over all nonzero cases in a small integer interval.