# The small-native transpose lower has a forced ambient term

This clarifies the exact normalization of the [real whole-bin nonprincipal transpose lower](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md). Its lower is genuine; nevertheless a single additive complete-field marginal component already has the same negative order. A centered matching upper cannot be compared to the uncentered lower as if their pointwise means agreed. All statements here concern the literal horizontal additive word, or the one fully recut rational compound on which the separate source proves a constant unit-part sign.

Fix \(q>3\) and \(\xi\ne0\). On \(\Gamma=\mathbb F_q^+\times(\mathbb F_q^\times)^2\) consider the actual open-gap kernel
\[
 A_\xi(E,F)=1_{j\ne r,\ k\ne s}\,
 e_q\!\left(\xi(g-G)\frac{jk-rs}{(j-r)(k-s)}\right).
\]
There is **no deletion at \(jk=rs\)** in this full kernel. Use \(u=r/j,v=s/k\) and \(X=(1+u)/(1-u),Y=(1+v)/(1-v)\), so the rational factor multiplying \(g-G\) is \((X+Y)/2\). Fourier in the additive \(g\)-coordinate gives the exact eigenvalues (up to a sign convention on \(\eta\))
\[
  \lambda_{\eta,\chi,\psi}=
 q\sum_{\substack{X+Y=2\eta/\xi\\X,Y\ne\pm1}}
 \chi\!\left(\frac{X-1}{X+1}\right)
 \psi\!\left(\frac{Y-1}{Y+1}\right).                                  \tag{1}
\]
For \(\eta\ne0\) and at least one nonprincipal multiplicative character, the complete one-variable sum is \(O(\sqrt q)\) by Weil: at \(2\eta/\xi=\pm2\) just one pair of marks coincides and a nonprincipal factor retains a private Kummer divisor. For \(\eta=0\), \(Y=-X\), so the sum equals \(q-2\) if \(\chi=\psi\) and \(-1\) otherwise. If both multiplicative characters are principal and \(\eta\ne0\), the sum is \(q-4\), except at the two collision values where it is \(q-3\).

Let \(P_g\) and \(P_{jk}\) be the orthogonal projections to genuine functions of the \(g\) label and of the \(jk\) label, including the constant; let \(P_0\) be the constant projection. In the unnormalized physical counting norm, (1) therefore gives
\[
 A_\xi=q(q-4)P_g+q(q-2)(P_{jk}-P_0)+R_\xi,\qquad
                  \|R_\xi\|_{2\to2}\ll q^{3/2}.                        \tag{2}
\]

In a true positive transpose product bin of the linked source, compare against the same actual physical \(F^\top\): the two shores are disjoint in \(g\) by the head/tail screens, and disjoint in actual gap product \(jk\) because the receiver has \(P_F-ab\), where \(a,b\) are units and the untransposed source bin is \(P_E=P_F\). Consequently both conditional expectations \(P_g,P_{jk}\) pair to **exactly zero** across these shores. If the shores carry true nonnegative weights of sums \(W_1,W_2\), pushed forward to the field triples with squared atom masses \(C_1,C_2\), (2) gives
\[
 \sum_{E,F}w_Ew_F e_q(\xi H(E,F^\top))=
 -\frac{q-2}{(q-1)^2}W_1W_2+O(q^{3/2}\sqrt{C_1C_2}).                 \tag{3}
\]
In particular the leading term is negative and about \(W_1W_2/q\), which is the size of the source's nonprincipal lower after its actual bin normalization. The generic error estimate is **not** necessarily small for the thin true \((P,\Sigma)\) bins; no such smallness is used to identify the leading term.

Even more directly, exactly averaging over \(\xi\ne0\) yields the kernel \(q/(q-1)1_{H=0}-1/(q-1)\) on the live chart. Since the true screened products never have \(H=0\), this gives their exact \(-1/(q-1)\) average. Subtracting the complete-field average in (1) cancels all \(\eta=0\) product modes and leaves only \(O(q^{3/2})\) operator norm, uniformly in \(\xi\ne0\). Its restriction to these true screened pairs is exactly the centered kernel
\[
 e_q(\xi H(E,F^\top))+1/(q-1).
\]
The separate rational three-word unit-part sign of the linked source is constant \(-1\) after its unary gauges; multiplying the same field entries by that sign changes signs, not the distinction between centered and uncentered words. This is not an upper for a general single unreversed Mellin kernel or for zero-extended native character on its nonunits. It pinpoints a forced baseline that must be retained in any comparison with this particular source.
