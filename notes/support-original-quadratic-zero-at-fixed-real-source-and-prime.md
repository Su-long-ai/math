# Original χ(H′I) can cancel at one fixed true four-root source, even after the true target bit

The [complete lag-bin zero example](https://github.com/Su-long-ai/math/blob/927602233651b39aefc3d00e979a1b75670cd485/notes/support-original-quadratic-sign-exactly-zero-complete-native-lags.md) did not establish cancellation *within* a fixed original source. Here is an independent exact construction with that stronger property. At arbitrarily large native primes the entire nonzero-lag, eight-distinct, finite-unit target stock of one original source \(E\) at that \(p\) has exactly two targets, both in the same true \(\chi_p(ks)\) class, with identical old weights \(+1\). Their \(\chi_p(H'I)\)'s are \(+1,-1\). Consequently even an arbitrary \((E,p)\)-scalar gauge, or the original true target-bit cut, cannot produce a nonzero value of this one source's quadratic diagnostic. The source has only two eligible targets: **this is not a counterexample to a thick-stock global surplus or to the scalar theorem, which remains open**. In particular it does not prescribe general old signed weights.

Use \(f(z)=z^3\) and the identities
\[
  D=3367=15^3-2^3=16^3-9^3=34^3-33^3,\qquad
  C=728=9^3-1^3=12^3-10^3 .
\]
For a positive integer \(s\) use the ten-point palette
\(\{9,1,12,10,15s,2s,16s,9s,34s,33s\}\), fixing the original physical four slots
\(E=(a,y;A,Y)=(9,1;2s,15s)\). Take \(p\mid t=C-Ds^3\), \(p\nmid CD\); thus \(s^3\equiv C/D=8/37\bmod p\). The four constant objects have score residues \(z^3\), and the six scaled objects with coefficient \(z\) have residues \(z^3 C/D\). These ten rational numbers and their negatives are all distinct, hence their reductions remain distinct outside finitely many primes. Over the rationals every ordered score difference \(+C\) from this list is one of just five:
\[
     (9,1),\ (12,10),\ (15s,2s),\ (16s,9s),\ (34s,33s).
\]
Here the notation is by the associated *physical* palette elements; for scaled pairs the exact cube difference is \(Ds^3\), but the indicated rational **residue model** has difference \(C\). The [reproducible exact certificate](https://github.com/Su-long-ai/math/blob/9d10aa72c44062d621bed7405b872602efbe08c3/experiments/check_original_same_source_quadratic_zero.js) verifies all 100 ordered differences after clearing \(D\), and the five negatives are precisely the reversals. For sufficiently large \(p\), no other modular differences of the required sizes appear.

A live same-source upper mate at \(p\) requires \(f(b)-f(v)\equiv C\); a lower mate requires \(f(B)-f(V)\equiv-C\). The constant upper \((9,1)\) or lower scaled \((2s,15s)\) would reuse that row's source; either constant upper pair also gives zero integer lag, and so does every reversed scaled lower pair. The scaled upper pair \((15s,2s)\) and reversed constant lower pair \((1,9)\) reuse roots on the opposite source. It follows that the *only* possible fully distinct nonzero exact lag matches at the fixed original \(E,p\), even before specifying the integer lag, are
\[
 (b,v)=(16s,9s)\ \text{or}\ (34s,33s),\qquad (B,V)=(10,12).
\]
Both have exactly \(t=C-Ds^3\) on both physical lag quartets.

At \(p_0=47,\ s=14\) the actual integer lag is \(-9238320\), all ten signed cubic scores are distinct from each other and their opposites, and the complete original target check gives the following readings in the [literal native normalization](https://github.com/Su-long-ai/math/blob/de3800d46d259d273ee464dd8f5a9d542304f071/notes/support-actual-native-single-word-incidence-and-literal-pair-price.md):

| upper mate | lower mate | \(H'\) | \(I\) | \(\chi_{47}(H'I)\) | \(\chi_{47}(ks)\) |
|---|---|---:|---:|---:|---:|
| \((224,126)\) | \((10,12)\) | 39 | 41 | \(+1\) | \(-1\) |
| \((476,462)\) | \((10,12)\) | 14 | 43 | \(-1\) | \(-1\) |

In the notation \(\chi_p(ks)\) the \(s\) *in that legacy bit* denotes the lower gap \(B-V\), not the free integer dilation \(s\) of this construction. The test computes the true bit as \(\chi_p((b-v)(B-V))\). Since on the live chart \(\chi_p(H'I)=\chi_p(ks)\chi_p(H'H_c)\), the relative sign cancels in precisely the same class as well.

**Realization at arbitrarily large original primes.** Put \(K=\mathbf Q(\theta)\), \(\theta^3=C/D=8/37\) (a nonrational cube root), and evaluate the two rational native word pairs and the two true bit arguments at \(s=\theta\) in \(K\). The known linear root \(\theta\equiv14\bmod47\) is simple and determines a degree-one prime ideal \(\mathfrak p_0\) of \(K\) (the cubic order after clearing \(37\) is unramified there, or use Hensel). All word numerators, denominators, and the signed-score differences are nonzero there by the table/certificate. Form the finite multiquadratic extension of **\(K\)** adjoining the square roots of the two values \(H'I\) and the two true bit arguments. They are units at the chosen odd \(\mathfrak p_0\), so this relative extension is unramified there. Its Frobenius has precisely the recorded four signs; no independence assumption on these squareclasses is needed. By [Chebotarev's density theorem, in its number-field prime-ideal form](https://www.jmilne.org/math/CourseNotes/ANT.pdf) (Theorem 8.31), this element recurs at positive density in the prime ideals of \(K\). Prime ideals of residue degree greater than one over \(\mathbf Q\) have density zero: those of norm at most \(x\) lie over rational primes at most \(\sqrt x\), with at most \([K:\mathbf Q]\) above each. Hence this same Frobenius occurs for infinitely many degree-one primes, over unbounded rational \(p\). This argument does **not** require the normal closure over \(\mathbf Q\) to be unramified at every place above 47.

At one of these prime ideals reduce \(\theta\) into \(\mathbf F_p\) and take an ordinary integer representative \(s\) in \([p,2p)\). Excluding finitely many bad primes for the rational score comparison and other nonzero fixed factors, the two true measured signs and common target bit agree with the table. The integer lag is nonzero and divisible by that very \(p\). All roots are positive, and the largest is \(34s<68p\); no super-polynomial raw-height lift is needed. Thus the actual source obstruction survives large \(p\) and an \(E\)- or \((E,p)\)-dependent scalar rotation. Its ten-point size and its fixed two-completion fibre prevent any conclusion about the unrestricted eighth moment.
