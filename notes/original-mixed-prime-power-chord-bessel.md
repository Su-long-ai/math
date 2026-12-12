# Mixed-depth prime-power dilates of the original centered cubic intensity

**New unconditional square-family Bessel bound.** For fixed integral cubic \(f\), actual \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), put \(r_d=\#\{(x,y):f(x)-f(y)=d\}\) and \(Z(t)=|\sum_{x\in X}e(tf(x))|^2-r_0\). For **all distinct prime powers** \(q=p^k,\ k\ge1\), and finite complex coefficients, we have
\[
 \left\|\sum_q c_qZ(q\,\cdot)\right\|_2^2
 \ll L E_{\rm raw}(X)\sum_q|c_q|^2,\qquad L=M^{o(1)}.             \tag{1}
\]
Here \(E_{\rm raw}=\sum_h|\{(x,y):x-y=h\}|^2\). On the subfamily of **all even exponents** \(q=p^{2m}\), with the exponents allowed to vary independently, the right side improves to \(L n^2\sum |c_q|^2\) without a raw hypothesis. This extends the [prime-square theorem](https://github.com/Su-long-ai/math/blob/2f376754/checkpoints/original-cubic-intensity-prime-square-bessel.md) and the [first-power estimate](https://github.com/Su-long-ai/math/blob/14891034/checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md); in particular even superlinear first powers are paid on a genuine near-Sidon raw core. Distinct exponents of the same native prime are accounted for, not counted as coprime.

## Exact chord arithmetic

Write
\[
 a_s=\sum_{p,k\ge1}r_{p^k s}\quad(s\ne0).
\]
Then \(\sum_s a_s\ll L n^2\) by prime-power divisors of the actual nonzero score differences. We show
\[
                   \sum_s a_s^2\ll L E_{\rm raw};
 \qquad \sum_s (a_s^{\rm even})^2\ll Ln^2 .                       \tag{2}
\]
Use the integral depressed variable \(u=3ax+b\), \(f(x)=ax^3+bx^2+cx+e\), and \(\kappa=9ac-3b^2\) as in the prime-square proof, so the true scaled equation is
\[
 (u-v)(u^2+uv+v^2+\kappa)=p^k s',\quad s'=27a^2s.
\]
The primes dividing \(6s'\) cost \(L\) pointwise for fixed \(s\) across all exponents by the original fixed-score divisor estimate \(r_d\ll L\) for \(d\ne0\). All live exponents contributing to a quotient are \(O(\log M)\). Otherwise write \(u-v=t p^j\) where \(t\) is a signed divisor of \(s'\), \(p\nmid t\), and \(0\le j\le k\).

* If \(j=k\), then
  \[
       (t p^k)^2+3(u+v)^2=4s'/t-4\kappa.
  \]
  Once \(s,t\) are fixed, the positive-definite norm has \(L\) representations. The exact integer \(p^k\) is recovered from the first coordinate without multiplying the bound by the number of exponents.
* If \(0<j<k\), both actual roots satisfy \(3u^2+\kappa\equiv3v^2+\kappa\equiv0\bmod p\), since the difference quotient is divisible by \(p\) and \(u\equiv v\bmod p\). Omit the at most two exact integer zeros of \(3u^2+\kappa\): all chords involving them have total marked mass \(Ln\) across \(p,k,s\), costing at most \(Ln^2\) in squared norm. For the remaining critical roots let \(n_p\) be their true count with \(p\mid3u^2+\kappa\). On each fixed \(p,k\), the quotient vector contributed by this branch has \(\ell^1\le n_p^2\) and \(\ell^\infty\le L\) by the actual nonzero score bound. Its \(\ell^2\) norm is at most \(Ln_p\). Each fixed actual root with nonzero derivative polynomial has only \(O(\log M)\) prime divisors, so \(\sum_p n_p\le Ln\). The \(\ell^2\) triangle inequality over \(p,k\) (again only \(O(\log M)\) exponents per prime on the physical support) pays at most \(Ln^2\) for this whole branch.
* If \(j=0\), fix the signed raw gap \(t\) and let \(a_{s,t}\) be its quotient vector. For a fixed \(s,t\), each actual raw pair contributes at most once, since its score reading divided by \(s\) fixes \(p^k\). For all \(s\) together each pair contributes \(\le L\) times. Writing \(b_t\) for the ordinary raw multiplicity of gap \(t\) in the depressed variables, \(\sum_s a_{s,t}^2\le L b_t^2\). Cauchy over the \(L\) signed divisors \(t\mid s'\) therefore bounds the whole branch by \(L\sum_t b_t^2\le L E_{\rm raw}\).
* For **even** \(k\) the last branch can instead be counted independently of raw energy. With \(k=2m\), the exact equation is
  \[
        3(u+v)^2-(4s'/t)(p^m)^2=-t^2-4\kappa .
  \]
  For a nonzero right-hand side use the fixed quadratic norm from the prime-square proof (scale by 3, factor if the discriminant is square; otherwise factor the ideal of the fixed norm in the quadratic field and bound unit exponents in the polynomial-height box). The integer \(p^m\) uniquely recovers its prime and exponent. If \(t^2=-4\kappa\), only boundedly many actual raw gaps \(t\) are possible; \(u+v\ne0\) and \(p^m\mid u+v\) since \(p\nmid6s'\). These \(O(n)\) actual closed-gap pairs carry at most \(L\) prime-power names apiece. Their entire mass is \(Ln\), with squared norm \(Ln^2\).

These estimates prove (2), including fixed derivative zeros, alternate signs and degenerate zero norm. No claim of a uniform subpower bound per odd quotient is needed or made.

## Actual dilation Gram and same-band price

For different underlying primes and any \(k,j\), the exact mixed Gram entry is \(\sum_{s\ne0}r_{p^ks}r_{q^js}\). The sum of all these entries is at most the appropriate squared norm from (2). For the same \(p\), two powers with exponents differing by \(\ell\) give \(\sum_d r_d r_{p^\ell d}\). This vanishes if \(p^\ell>C_fM^3\). Every row has at most \(O(\log M)\) nonzero same-prime entries, each at most \(Ln^2\) by the nonzero binary energy and Cauchy–Schwarz. The absolute row-sum estimate proves (1), including arbitrary coefficients and arbitrarily high powers with their same-prime block kept.

Let \(\Omega\) be one fixed measurable actual \(|F|\ge V\) band, measure \(\mu>0\), with \(\alpha V^2\ge2r_0\). The number of live \((p,k)\) for which the **same actual set** satisfies \(|\Omega\cap[p^k]^{-1}\Omega|\ge\alpha\mu\) is at most
\[
                  \frac{L E_{\rm raw}}{\alpha^2\mu V^4},                    \tag{3}
\]
or \(Ln^2/(\alpha^2\mu V^4)\) on the unrestricted mixed even family. Use duality on (1) with \(1_\Omega\), as in the prime-square theorem. At a true near-six raw near-Sidon core, \(\mu=n^{-2+o(1)}\), \(V=n^{1-o(1)}\), this gives only \(n^{o(1)}\) live deep powers for any subpower overlap fraction, including odd and superlinear powers. It does not supply an original-to-dilated overlap.

The same quotient ledger gives the exact [four reciprocal rescaled octet upper](https://github.com/Su-long-ai/math/blob/14891034/checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md) for arbitrary coprime prime powers in place of primes, using \(E_{\rm raw}\) in place of the old \(n^2+nP\) factor (or \(n^2\) on the unrestricted even family). More explicitly, for any bank of \(K\) powers, sum the true integral \(\int\prod_{i=1}^4 |F((D/q_i)t)|^2\,dt\), \(D=\prod_iq_i\), over ordered selections with pairwise distinct underlying primes. It is bounded by
\[
 L\{K^4 n^4+(K^2n^2+Kn^3+n^4)E_{\rm raw}\},
\]
with \(n^2\) replacing \(E_{\rm raw}\) on the even family. Haar and coprimality force each actual \(d_i=q_i s_i\); the same \(\ell^1/\ell^2\) bounds give the four-, three-, and two-nonzero-leg terms. No such forced divisibility is asserted for powers of the same prime in this reciprocal application.


For completeness the union of **all even powers** and the **odd powers \(q\le n\)** has the unconditional \(Ln^2\) bound. On a dyad \(q\asymp Q\) the \(j=0\) square-congruence selector from the [one-chord quotient core](https://github.com/Su-long-ai/math/blob/92311df9b01ae1110825080c9fc842b51a4e2159/notes/support-native-one-chord-quotient-core-veto.md) applies verbatim to the integer \(q\) in place of its ordinary prime: after fixing \(t\mid s'\) the equation is \(3(u+v)^2+t^2+4\kappa=(4s'/t)q\), the short square-congruence estimate is identical, and each actual nonzero score has only subpower-many such integer divisors. The \(j=0\) discarded mass is thus \(Ln(1+Q/B)\) for quotient cap \(L(1+B)\). The same dyadic summation of the [first-power argument](https://github.com/Su-long-ai/math/blob/14891034/checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md) gives \(L(n^2+nQ)\) on that bank, with the other branches here already paid by \(Ln^2\). Sum the quotient vectors dyadically for \(q\le n\), then add the independently paid even family. This extra union statement needs no bound on \(E_{\rm raw}\). 


## Arbitrary base shifts and a measured dilation-expansion corollary

All Bessel assertions permit independently chosen real origins \(\sigma_{p,k}\), replacing \(Z(p^k t)\) by \(Z(p^kt+\sigma_{p,k})\). In the exact Gram every Fourier coefficient only picks up a unit complex phase; absolute Gram entries remain majorized by the unshifted positive ones. The same is true when the test is a measurable subset of the original band. In particular (3) holds with
\[
               |\Omega\cap[p^k\cdot+\sigma_{p,k}]^{-1}\Omega|
                         \ge \alpha\mu
\]
for choices of \(\sigma_{p,k}\) made after seeing \(\Omega\). Choosing one shift per power is free; arbitrary source-dependent choices within a fixed power are not.

For any finite bank of live \(q\), let \(U_q\) be the measure of the true support of \(\sigma\mapsto|\Omega\cap[q\cdot+\sigma]^{-1}\Omega|\), or any upper bound for it such as outer measure \(|\Omega-q\Omega|\). The overlap integrates to \(\mu^2\), so an adaptive origin has overlap \(\gg\mu^2/U_q\). On powers with \(U_q\ll \mu V^2/r_0\) (sufficiently small absolute constant), the same duality gives
\[
            \sum_q \frac{1}{U_q^2}\ll
                 \frac{L E_{\rm raw}}{\mu^3V^4}
\]
or \(Ln^2\) in the numerator on the unrestricted even family. This is a genuine expansion cost for the **same** actual level set under independently selected deep dilations. It supplies no lower on the number of powers with small \(U_q\).
