# Original middle amplitude forces a low-energy real phase set

**Unrestricted scalar cubic eighth moment OPEN.** A true high set has small additive energy at the lower end of the middle band. This strengthens the earlier [doubling-only obstruction](support-original-interval-comb-cover-forcing.md#3-an-unconditional-expansion-obstruction-for-the-true-middle-high-set). It is an upper on actual *phase* energy, not on the eighth energy of the cubic root values.

Let \(F_A(\theta)=\sum_{x\in A}w_xe(\theta P(x))\), \(A\subset[1,M]\), \(n=|A|\), fixed \(P\) cubic, and \(|w_x|\le1\). Let \(S\) be any measurable actual high set \(|F_A|\ge V>0\), \(a=|S|>0\), with normalized circle Haar measure. Set \(f=\mathbf1_S\) and
\[
       E_j(S)=\sum_{d\in\mathbb Z}|\widehat f(d)|^{2j}, \qquad E_1=a .
\]
Let \(L=M^{o(1)}\) bound the number of physical representations of every nonzero \(P(x)-P(y)\). This divisor bound uses \(x-y\) and the remaining nonzero-score quadratic equation, regardless of the input weights. The zero score has \(O_P(n)\) actual representations.

For all integers \(j\ge2\) one has
\[
 \boxed{\quad E_j(S)\ll_P \frac{n a^{2j-1}}{V^2}
                            + \frac{L^2}{V^4}E_{j-1}(S).\quad}       \tag{1}
\]
In particular
\[
 \frac{E_2(S)}{a^3}\ll_P \frac{n}{V^2}
                                      +\left(\frac{L}{aV^2}\right)^2.
                                                                    \tag{2}
\]
These are true circle convolution energies, or equivalently the actual finite cyclic-grid analogues when the original score differences do not alias.

For the proof use the nonnegative genuine convolution \(h_j=f^{*j}*\widetilde f^{*(j-1)}\) with \(\widetilde f(t)=f(-t)\). Exactly \(\int f h_j=E_j(S)\), so
\[
 \begin{aligned}
   V^2 E_j(S) &\le \int f\,h_j |F_A|^2
      \le \int h_j |F_A|^2\\
      &\ll_P n a^{2j-1}+L\sum_d|\widehat f(d)|^{2j-1}\\
      &\le O_P(n a^{2j-1})+L\sqrt{E_j(S)E_{j-1}(S)}.
 \end{aligned}
\]
Only the true final phase set restriction is dropped, before Fourier expansion, by positivity. The second line uses the literal coefficients \(\widehat h_j(d)=\widehat f(d)|\widehat f(d)|^{2j-2}\) and the nonzero *physical* binary score multiplicity cap. Zero is kept separately. Absorption proves (1) without higher root moment bounds or a smoothing interval. This is the circle analogue of the energy argument in [Guth–Maynard, arXiv:2405.20552v2, Lemma 11.4](https://arxiv.org/pdf/2405.20552v2#page=39); the cubic divisor bound plus exact Haar Parseval here replaces their sampling bounds for log-ratios. Their complementary low-additive-energy estimate needs different Poisson and multiplicative estimates for the logarithmic phase, so it is **not** a consequence of (1).

If \(M\le n^{C_0}\), \(aV^8\ge n^{5+\delta-o(1)}\), and \(V=n^{3/4+\eta}\), then (2) gives the unconditional, same-weight upper
\[
                  E_2(S)/a^3
                    \le n^{-\min(1/2+2\eta,\;1+2\delta-12\eta)+o(1)} .
\]
The bound is useful as a power saving at least when \(\eta<1/12\), in the band where a mere abstract low-doubling extraction retaining the original mass was already ruled out. In this same range (1) also gives, for any fixed \(j\), the normalized recurrence
\[
            e_j \ll_P n/V^2+(L/(aV^2))^2 e_{j-1},
                       \qquad e_j=E_j/a^{2j-1},\ e_1=1.
\]
Choose \(j\) sufficiently large depending on the fixed margins to bring its normalized upper down to \(O_P(n/V^2)\). This asserts that ordinary higher additive energy also cannot simply concentrate on a model of almost maximal additive closure in the true lower-middle band.

For comparison, the usual **actual true chord** Cauchy lower is
\(E_2(S)/a^3\gg_P aV^8/(L^2n^6)\) when \(V^2\gg n\): expand \(\int f|F|^2\), remove the zero physical score, first use \(\sum |r(d)|^2\ll Ln^2\), then use at most \(n^2\) actual nonzero chord values. Thus when \(aV^4=n^{2-o(1)}\), the second term of (2) matches the physical lower scale \(V^4/n^4\) up to subpower. The full upper matches it only for \(V\ge n^{5/6-o(1)}\); below that band the retained diagonal scale \(n/V^2\) is larger. Neither is a contradiction: the lower exploits the original cubic differences, and these energy identities do not yet give a signed or complete minor upper that beats it. In particular it is not legitimate to discard the \(na^{2j-1}\) diagonal energy in (1) by claiming \(h_j\) is supported where \(|F_A|\ge V\).


A direct comparison with the genuine off-package statistic is useful. For any fixed mask of actual nonzero ordered chords, let \(L_0(t)\) be its physical Fourier word (coefficients of modulus \(\le1\) per chord). Its squared \(L^2\)-norm is \(\ll Ln^2\) by binary divisor multiplicity. With \(\nu=f/a\), Cauchy on the same real difference measure gives
\[
 \left|\int L_0(\nu*\widetilde \nu)\right|
     \ll_P L^{1/2} n
          \left(\left(\frac{n}{aV^2}\right)^{1/2}
                        + \frac{L}{a^{3/2}V^2}\right).
\]
This may be compared with the original off-package lower \(V^4/n^2\) once that mask is supplied. In a near-fourth-saturated band the second term is at exactly that physical scale up to subpower, and the first term loses a factor \(n^{1/4-3\eta+o(1)}\) below \(V=n^{5/6}\). No off-package contradiction follows from this unsigned Cauchy estimate alone. The zero-score subtraction in the physical chord word does not delete the diagonal \(n a^{2j-1}\) in the phase energy argument; these are different places in the proof.
