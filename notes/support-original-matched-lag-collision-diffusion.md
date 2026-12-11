# The original matched-lag collision scale and its fifth-scale diffusive endpoint

**Scope.** This is an upper receiver for actual finite-grid high autocorrelation displacements, an obstruction to improving its collision parameter by scalar lower-moment interpolation, and a sharp genuine cubic endpoint at growing convolution depth. It does not supply the missing detuned peak upper at heights \(H/T=n^{-o(1)}\) bounded away from one. The unrestricted eighth moment remains open.

Write
\[
 r(t)=\widehat{|F|^4}(t),\quad T=\sum_t r(t)^2,\quad
 W=n^8/T,\quad \mu(t)=r(t)^2/T,\quad
 S_m=\|\mu^{*m}\|_2^{-2}.
\]
Thus \(t=f(x_1)+f(x_2)-f(x_3)-f(x_4)\) is an exact original four-root lag, including zero. The genuinely untrimmed overlap
\[
 H(d)=\int |F(\theta)|^4 |F(\theta+d)|^4d\theta
\]
satisfies \(H(d)/T=\widehat\mu(d)\in[0,1]\). Any masked physical high-band overlap is bounded by this same \(H\), which is not a native quotient average at one lift.

## 1. A finite-grid receiver for the full integer law

Let \(\mathcal J\) be any bank of \(K\) distinct moduli comparable to \(Y\), and \(D\) the maximum number of these moduli dividing a nonzero integer of magnitude at most \(O_f(mM^3)\). For any \(0<\kappa\le1\),
\[
 \frac1K\sum_{J\in\mathcal J}
 \#\{a\bmod J:(a,J)=1,\ H(a/J)\ge\kappa T\}
 \ll \kappa^{-2m}\left(\frac{Y}{S_m}+\frac{YD}{K}\right). \tag{1}
\]
Indeed, on all numerators (which gives an upper on units), orthogonality gives
\[
 \sum_{a\bmod J}(H(a/J)/T)^{2m}
 =J\sum_{J\mid v}\mu^{*2m}(v).
\]
Exactly \(v=0\) contributes \(J/S_m\), by symmetry; every other integer name contributes to at most \(D\) moduli, before summing its probability. There is no identification of the \(v=0\) integer collision with the \(t=0\) atom of the original one-step law. Nor is there any cancellation claim for the nonzero aliases.

For distinct products of two primes from disjoint polynomial dyads, \(K\asymp Y/(\log P\log Q)\), \(Y=PQ\), and \(D=O(1)\) if \(m,M\) have polynomial height in \(n\) and both prime sizes are fixed positive powers. Thus proving \(S_m\ge W n^\epsilon\) for some *fixed* \(m\), at \(Y\gg W n^\eta\), would give a power saving compared with the genuine [squarefree physical grid](../checkpoints/original-squarefree-cross-prime-physical-grid.md)'s natural \(Y/W\) winner count at \(\kappa=n^{-o(1)}\). This upper counts arbitrary winners, hence also detuned winners. For a prime-cube bank \(K\asymp P/\log P\) and \(Y=P^3\), the nonzero term is instead \(O(P^2\log P)\); replacing it by a logarithm would incorrectly count numerical order as number of distinct moduli.

The [Madiman–Melbourne–Roberto min-entropy power inequality, Theorem 4.9](https://arxiv.org/pdf/2103.00896#page=12) gives
\[
 S_m\gg S_k\sqrt{m/k}\quad(m\ge2k,\ S_k\ge2).
\tag{2}
\]
In fact the symmetric probability \(\mu^{*2k}\) has maximum atom \(1/S_k\): Cauchy–Schwarz makes the origin maximal. Apply the theorem to \(\lfloor m/k\rfloor\) independent draws of that law; the remaining convolution contracts the maximum, and the atom of the resulting \(\mu^{*2m}\) at zero is exactly \(1/S_m\). Since their min-entropy power is the inverse square of the greatest atom minus one, (2) follows without a logarithm. This yields a near-unit quantitative tail on the original full physical overlap, rather than only an exact period test:
\[
 \frac1K\sum_{J\in\mathcal J}
 \#\{a\bmod J:(a,J)=1,\ H(a/J)\ge(1-\varepsilon)T\}
 \ll \frac{Y\sqrt\varepsilon}{S_1}+\frac{YD}{K}
\tag{3}
\]
for \(n^{-O(1)}\le\varepsilon\le1/4\), using \(m=\lceil1/\varepsilon\rceil\).
In the dense squarefree bank this beats \(Y/W\) if \(\sqrt\varepsilon\ll S_1/W\) and \(Y/W\) has fixed power slack. It does not by itself consume peaks at a small fixed ratio or at ratio \(n^{-o(1)}\).

## 2. Scalar lower moments hit the threshold, not above it

For \(4<s<8\), Hausdorff–Young applied to the original \(|F|^4\) gives
\(\|r\|_{s/(s-4)}\le T_s^{4/s}\), where \(T_s=\int|F|^s\). Therefore with \(\theta=(8-s)/s\),
\[
 \|\mu\|_{1/(1-\theta)}\le T_s^{8/s}/T.
\]
Interpolate with \(\|\mu\|_1=1\) to \(1/(1-1/(2m))\), then use Young for \(m\) convolution factors. For \(m\ge s/[2(8-s)]\) the result is
\[
 S_m\ge\left(\frac{T^s}{T_s^8}\right)^{1/(8-s)}.
\tag{4}
\]
The right hand side can never exceed \(W\): the pointwise \(|F|\le n\) implies \(T_s\ge T/n^{8-s}\). This blocks an attempt to deduce the strict gain for (1) from this route even if the lower scalar moment reached its best possible value given \(T\). It does not rule out a stronger genuinely arithmetic bound on the matched histogram.

## 3. Genuine cubic endpoint: the full diffusive scale and peak inventory

Take the full positive-density \(R\)-smooth cube input \(B\subset[1,X]\) from [Brüdern–Wooley, Theorem 2, p. 2](https://www.math.purdue.edu/~twooley/publ/2001%20wpsc.pdf#page=2), with \(R=X^{\eta/2}\) fixed as in their theorem. At \(s=31/4\) the theorem gives \(T_s\ll X^{19/4}\), without a subpower loss. The same theorem at eight gives \(T\ll X^5\); Cauchy on the \(O(X^3)\) actual four-sum values gives \(T\gg X^5\). Here \(n\asymp X,\ W\asymp X^3\). Formula (4) gives \(S_{16}\gg X^3\). For all \(m\ge16\), monotonicity and (2) then give \(S_m\gg X^3\sqrt m\), with a uniform constant. Conversely \(\mu^{*m}\) has fixed mass in an interval of length \(O(X^3\sqrt m)\) by variance, so Cauchy gives
\[
                       S_m\asymp X^3\sqrt m\qquad(m\ge16).
\tag{5}
\]
No restriction on \(m\)'s growth is used for the undilated family. In contrast \(r(0)\ge n^2\) from the genuine two-slot permutations, so \(S_1\le T^2/r(0)^4\ll X^2\). The fourth-squared law is not of width \(W\) before convolution. Both facts concern the **full** law, not after newly deleting zero.

For every integer \(J\) and \(m\ge64\), not only typical denominators, its full near-unit winner count is
\[
 \#\{a\bmod J:H(a/J)\ge(1-1/m)T\}
                    \ll 1+\frac{J}{X^3\sqrt m}.
\tag{6}
\]
To prove it let \(b=\mu^{*m}\). By symmetry, Cauchy, contraction for an odd last draw and (5), \(\|b\|_\infty\ll(X^3\sqrt m)^{-1}\). In \((b*b)(v)\), at least one of the two sums has magnitude \(\ge |v|/2\). Therefore
\[
 (b*b)(v)\le 2\|b\|_\infty \Pr(|Z_m|\ge |v|/2)
 \ll (X^3\sqrt m)^{-1}\exp(-c v^2/(mX^6)),
\]
where \(Z_m\) is the sum of \(m\) independent real original \(\mu\)-lags, and Hoeffding uses the centered support \([-2X^3,2X^3]\) of each draw. Summing at \(v=jJ\) and using the exact finite-grid moment proves (6), **including wrap aliases**. Conversely, the elementary \(1-\cos u\le u^2/2\) bounds the deficit by \(C X^6\|d\|^2\). If \(J\gg X^3\sqrt m\), the interval \(1\le a\le cJ/(X^3\sqrt m)\) therefore gives \(\gg J/(X^3\sqrt m)\) genuinely different **unit** winners for each \(J=p^3\) and each \(J=pq\) (distinct primes); by integer counting a fixed proportion of this initial segment is coprime to one or two prime factors. No claim about typical modulus statistics is needed for the endpoint. The same proof with \(H\ge\kappa T\), for any fixed \(0<\kappa<1\), and fixed \(m=64\) gives the matching scale \(J/X^3\) whenever \(J\gg X^3\).

The genuine primitive critical-height input \(A=bB\cup\{bX+1\}\), \(b\asymp X\) integral, has the same assertions (5)–(6) for \(64\le m\le X\), in (6) at \((b,J)=1\). Indeed cubing gives \(g=b^3\). In a true zero-score octet the positive/negative imbalance of the extra letter is \(0\bmod g\) and has size at most four, hence is exactly zero when \(g>4\). The extra-octet mass is exactly \(\sum_{j=1}^4 {4\choose j}^2 T_{8-2j}(B)\), with \(T_0=1\). To price it, the elementary \(T_4\ll X^{2+o(1)}\) and the smooth \(T_{31/4}\ll X^{19/4}\) give \(T_6\ll X^{52/15+o(1)}\). This uses interpolation of **this** fixed smooth sum, not an all-input sixth bound. All lower moments are bounded by \(O(1)+T_6\). Consequently
\[
       \mu_A=\alpha(g\cdot\mu_B)+(1-\alpha)\nu,\qquad
       1-\alpha=O(X^{-23/15+o(1)}),
\]
with \(\nu\) a genuine nonnegative symmetric law and \(g\cdot\mu_B\) the actual dilation of its lag labels. For fixed depth \(k=16\), the \(\ell^2\) contraction and the probability of seeing any noncore increment give
\(\|\mu_A^{*k}\|_2\le\|\mu_B^{*k}\|_2+k(1-\alpha)\ll X^{-3/2}\). Then (2) applies at all depths. In the other direction the contribution from \(2m\) independent core draws alone is \(\alpha^{2m}/S_m(B)\), comparable to \(1/S_m(B)\) up to \(m\le X\). For (6), \(1-\widehat\mu_A(d)\ge\alpha(1-\widehat\mu_B(gd))\), and \(a\mapsto ga\bmod J\) is an actual permutation on units. The converse follows from \(1-\widehat\mu_A(d)\le (1-\widehat\mu_B(gd))+2(1-\alpha)\). Since \(m(1-\alpha)=o(1)\), the same physical unit lower holds by choosing a slightly shorter normalized window. The raw gcd is one, since \(1\in B\) and \((b,bX+1)=1\).

The dense rich direction \(g=b^3\) is present in this construction. As in the [prior physical endpoint](https://github.com/Su-long-ai/math/blob/940e8ffefb9e18faf320db82155862615f495c4a/notes/support-native-joint-high-angle-spacing-and-endpoint.md), the explicitly produced waves lie in that direction, and cannot be presented as detuned excess winners. The new endpoint concerns the exact collision scale, its diffusion with growing \(m\), and a matching upper and lower for the true reduced grid inventory without replacing the matched law by an interval distribution. The finite integer regression checks exact coefficients, including nonzero wrap aliases, and the padded law identity. It is not a numerical substitute for any asymptotic bound.
