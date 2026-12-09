# Sparse mid-amplitude cubic TT*: delete the genuine complete-kernel major arcs and the low kernel

This is a **forced signed signal on the same high set**, not a hypothesis that the high set or its difference set has a prescribed carrier. The complete kernel below is only the positive Fourier majorant in the dual calculation; it is not an assertion about pointwise unweighted completion of the sparse sum. The remaining signed minor operator is not bounded here.

Fix an integral cubic \(P\) with leading coefficient \(A_3\ne0\), \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n\), and
\[
F(\alpha)=\sum_{x\in A}e(\alpha P(x)),\qquad
\Omega=\{V\le |F|<2V\},\quad \mu=|\Omega|>0,\quad
T=\int_\Omega |F|^8.
\]
Take a smooth real nonnegative \(w\) supported on \([-2,2]\), \(w\ge1\) on \([-1,1]\). Define
\[
 K_M(t)=\sum_{x\in\mathbb Z}w(x/M)e(tP(x)),\qquad
 \phi(\alpha)=\frac{\mathbf1_\Omega(\alpha)}{\mu}\frac{F(\alpha)}{|F(\alpha)|},
 \qquad \lambda=\frac{V^2}{n}.
\]
Only values on \(\Omega\) enter the phase. Then exactly
\[
 \Re\iint K_M(\alpha-\beta)\phi(\beta)\overline{\phi(\alpha)}
             \,d\alpha\,d\beta
  =\sum_x w(x/M)|\widehat\phi(P(x))|^2\ge \lambda.                 \tag{1}
\]
Indeed \(\int F\overline{\phi}\ge V\) and Cauchy on the \(n\) actual terms costs only \(n\), even with repeated scores.

## 1. Integrated complete-kernel bound

For \(1\le Q\le M,\ U\ge1\), write
\[
\mathfrak M(Q,U)=
 \bigcup_{q\le Q}\ \bigcup_{(a,q)=1}
 \big\{t:\|t-a/q\|\le U/(qM^2)\big\}\subset\mathbb T .
\]
In the power ranges below (where each interval has length less than one), for any fixed \(\varepsilon>0\) and \(N\ge2\),
\[
 \int_{\mathfrak M(Q,U)} |K_M(t)|\,dt
  \ll_{P,w,N,\varepsilon}
         M^{-4/3}U^{5/3}Q^{5/6+\varepsilon}
          +U(Q/M)^{N+1}.                                         \tag{2}
\]
Neither sparsity nor the distribution of \(\Omega\) is used in (2).

**Complete sums, including twists.** Let \(S(q,a,h)=\sum_{x\bmod q}e((aP(x)+hx)/q)\) with \((a,q)=1\). For \(p\nmid6 A_3\), translation modulo \(p^e\) clears the quadratic coefficient, leaving a unit cubic coefficient and arbitrary linear term \(b\). If \(b\) is a unit, the derivative has only simple roots (or none) modulo \(p\). For \(e=2r\), split \(x=x_0+p^r z\): the \(z\)-sum localizes \(x_0\) to at most two derivative roots modulo \(p^r\), giving \(2p^r\). For \(e=2r+1,\ r\ge1\), the same split with \(z\bmod p^{r+1}\) first enforces the derivative condition modulo \(p^r\), and then gives a quadratic Gauss sum of modulus \(p\) times \(p^r\) at each such root. For \(e=1\) use the ordinary cubic Weil bound \(2\sqrt p\). If \(p\mid b\) and \(e\ge2\), the last-digit summation restricts \(x\) to \(p\mid x\). At \(e=2\) the sum is then \(p\) in absolute value. For \(e\ge3\), substitute \(x=pz\). If \(v_p(b)=1\), the resulting polynomial after division by \(p^2\) has reduction linear with nonzero slope, and its complete sum modulo \(p^{e-2}\) vanishes (directly at modulus \(p\), or by the last digit). If \(v_p(b)\ge2\), the substitution reduces the exponent by three and supplies the multiplicity \(p^2\). These steps give a multiplicative uniform majorant \(|S(q,a,h)|/q\le v(q)\):
\[
 v(p^{3u})=p^{-u},\quad
 v(p^{3u+1})=2p^{-u-1/2},\quad
 v(p^{3u+2})=p^{-u-1}
 \quad (p\nmid6A_3),
\]
and use \(v(p^e)=1\) for the finite bad primes. CRT preserves the unit leading coefficient at the good primes; no restriction on \(h\) is needed. This proof also covers arbitrary fixed lower coefficients of \(P\). For related primary background on cubic complete sums with a linear twist see [Heath-Brown, (1)](https://arxiv.org/pdf/0905.1869).

Write \(q=bcd^3\) with \(b\) supported on the fixed bad primes, \(c\) cube-free and \(cd\) supported on the good ones (shared primes between \(c,d\) are allowed). Then \(q^{1/3}v(q)\le b^{1/3}2^{\omega(c)}c^{-1/6}\). Summing first on \(c\) gives
\[
 \sum_{q\le Q}q^{1/3}v(q)\ll_{\varepsilon,P}Q^{5/6+\varepsilon}
       \sum_{b\ {\rm bad\!-\!supported}}b^{-1/2}\sum_{d\ge1}d^{-5/2}
 \ll_{\varepsilon,P} Q^{5/6+\varepsilon}.                         \tag{3}
\]

**Smooth Poisson.** For \(t=a/q+\theta\), Poisson in the raw classes gives
\[
 K_M(t)=q^{-1}\sum_{h\in\mathbb Z} S(q,a,h) I_h(\theta),\qquad
 I_h(\theta)=\int_{\mathbb R}w(x/M)e(\theta P(x)-hx/q)\,dx
\]
(up to the immaterial sign convention for \(h\)). Uniformly in \(h\),
\[
 |I_h(\theta)|\ll_{P,w}\min\{M,|\theta|^{-1/3}\}.
\]
For example, split where the absolute first derivative of the phase is at most \(|\theta|^{1/3}\). Its length is \(O_P(|\theta|^{-1/3})\) by the sublevel estimate for a quadratic of leading coefficient \(3\theta A_3\). On each complementary monotone first-derivative piece integration by parts with the smooth bounded-variation amplitude gives the same bound. For \(|h|\ge C_P(1+qM^2|\theta|)\), after scaling the raw integral to a fixed interval, nonstationary integration by parts gives \(O_{N,P,w}(M(q/(M|h|))^N)\): the first derivative there is \(\gg M|h|/q\) and all higher derivatives are bounded by a constant times this scale. Thus
\[
 |K_M(t)|\ll_{P,w,N}
 v(q)(1+qM^2|\theta|)\min\{M,|\theta|^{-1/3}\}
       +M(q/M)^N .
\]
Use \(\tau=U/(qM^2)\), integrate, and sum at most \(q\) numerators for each \(q\). The first term contributes at most a constant times
\(M^{-4/3}(U^{2/3}+U^{5/3})\sum_{q\le Q}q^{1/3}v(q)\).
The error contributes \(O(U(Q/M)^{N+1})\). This proves (2), with no disjointness assumption.

## 2. The forced original weighted minor kernel

For every measurable function \(G\) supported in the difference variable,
\[
 \iint |G(\alpha-\beta)\phi(\beta)\overline{\phi(\alpha)}|
                   \,d\alpha\,d\beta
 \le \mu^{-1}\int_{\mathbb T}|G(t)|\,dt.
\]
This just uses \(|\phi|=\mathbf1_\Omega/\mu\), whose self-difference density is at most \(\mu^{-1}\). Thus (2) pays the exact complex weighted portion of (1) in all the major arcs, including the complete kernel's near-self strip at \(q=1\). A separate deletion of \(|K_M|<\lambda/4\) costs at most \(\lambda/4\), by \(\|\phi\|_1=1\). In particular if
\[
 \mu^{-1}\big(M^{-4/3}U^{5/3}Q^{5/6+\varepsilon}
              +U(Q/M)^{N+1}\big)=o(\lambda),
\]
then for the original phase \(\phi\) and the original actual \(\Omega\),
\[
 \Re\iint_{\substack{\alpha-\beta\notin\mathfrak M(Q,U)\\
                 |K_M(\alpha-\beta)|\ge \lambda/4}}
      K_M(\alpha-\beta)\phi(\beta)\overline{\phi(\alpha)}
                      \,d\alpha\,d\beta\ \ge (3/4-o(1))\lambda.       \tag{4}
\]
This is a genuine signed lower, not a lower of the absolute-value kernel and not a nonprincipal lower at an original lag prime.

For \(M\asymp n^2,\ V\asymp n^{3/4+\eta},\ T\ge n^{5+\delta}\) and \(Q=M^{1-\sigma}, U=M^\rho\), the first major error divided by \(\lambda\) is at most
\[
 n^{-1/2+6\eta-\delta-5\sigma/3+10\rho/3+O(\varepsilon)} .
\]
The remaining error can be made negligible by choosing \(N\) fixed sufficiently large depending on \(\sigma,\rho\). In the near-fourth-saturation regime \(\delta\approx 4\eta\), any fixed \(0<\sigma<1\), \(0\le\rho<\sigma/2\) gives a power margin for sufficiently close \(\delta\) to \(4\eta\) (as \(V\le n\), \(\eta\le1/4\)). More generally the displayed strictly negative exponent is the sufficient condition.

For every small fixed \(\epsilon_0>0\) one can take \(\sigma=2\epsilon_0,\rho=0\). On the complement of \(\mathfrak M(M^{1-2\epsilon_0},1)\) the classical Weyl inequality gives \(|K_M(t)|\ll M^{3/4+\epsilon_0}\). In detail use Dirichlet at scale \(M^{2+2\epsilon_0}\); if its denominator is at most \(M^{1-2\epsilon_0}\) the approximation lies in the removed arcs. Otherwise \(q^{-1},q/M^3\ll M^{-1+2\epsilon_0}\). For fixed \(A_3\), reducing the fraction for \(A_3t\) changes \(q\) by a bounded factor; equivalently first approximate \(A_3t\) and use an enlarged bounded factor in the Dirichlet scale, which does not affect this power margin. The standard bound \(M^{1+\varepsilon}(q^{-1}+M^{-1}+q/M^3)^{1/4}\) is uniform in the lower coefficients; apply it to partial sums and then partial summation for \(w\). The Weyl exponent in the pure case is reviewed in [Heath-Brown, §1](https://arxiv.org/pdf/0905.1869). Consequently (4) forces at least \(\gg \lambda M^{-3/4-\epsilon_0}\) of the actual \(\Omega\times\Omega\) probability to lie in its **moderate complete-kernel, non-major** support. It does not give a contradiction: a pointwise \(M^{3/4+\epsilon_0}\) minor bound is much larger than \(\lambda\) at critical sparse height. The missing input must constrain this coherent signed form, rather than just prune the classical major arcs.

### Why this is different from the quadratic saturation witness

For the genuine quadratic example in [the companion note](support-mid-amplitude-cubic-rational-comb-fourth-saturation.md), all pairs of points from the specified high arcs at \(Q_2\asymp n^{1/2-2\eta}\) have differences within \(O(n^{-2})\) of a reduced rational of denominator \(q\le4Q_2^2\). The raw completion length of that example is \(n\), so they all lie in its degree-adapted major family \(|\theta|\le 1/(qn)\), \(q\ll n^{1-4\eta}\). In particular a cutoff relative to its actual raw height with any fixed \(\sigma<4\eta\) deletes the entire witnessed pair measure. This comparison only uses the measured high arcs, not a claim about every large value of the quadratic sum. The cubic conclusion (4) is therefore a restriction beyond thin exact binary chords alone. It is separate from the old two-center lag-necklace TT* in [2f62605c](https://github.com/Su-long-ai/math/commit/2f62605cded41d5b74809a8fe0b391814316d379), which is an arithmetic-level correlation before choosing a circle high set.


## 3. An independent centered-square signal on the same actual high set

There is also a genuine **above-self** statement for a different, unsigned two-point test. Put \(\nu=|\phi|=\mathbf1_\Omega/\mu\), set \(w_x=w(x/M)\), and subtract the complete, exact zero-score contribution
\[
 B_0=\sum_{P(x)=P(y)}w_xw_y=\int_{\mathbb T}|K_M(t)|^2dt\asymp_w M .
\]
This includes repeated scores at genuinely different raw roots. Positivity of the Fourier coefficients gives
\[
 \iint (|K_M(\alpha-\beta)|^2-B_0)\nu(\alpha)\nu(\beta)
      \,d\alpha\,d\beta
 =\sum_{P(x)\ne P(y)}w_xw_y
      |\widehat\nu(P(x)-P(y))|^2.                                \tag{5}
\]
The physical chords \(x,y\in A\) form a sub-sum. Their coefficient sum (before Cauchy) is the real number
\(\int |F|^2\nu-\#\{(x,y)\in A^2:P(x)=P(y)\}\ge V^2-3n\).
There are at most \(n^2\) ordered chords. Cauchy gives from (5)
\[
 \iint (|K_M|^2-B_0)(\alpha-\beta)\nu(\alpha)\nu(\beta)
 \,d\alpha\,d\beta\ \ge\ (V^2-3n)^2/n^2                         \tag{6}
\]
provided \(V^2\ge3n\). This is the needed true chord rank correlation: the lower is after deleting the complete zero-score floor, not the complete floor itself.

The same Poisson proof can pay **the squared** major piece. From the uniform bound in §1 and \(\int_0^\tau (1+qM^2\theta)^2\theta^{-2/3}d\theta\ll M^{-2/3}q^{-1/3}U^{7/3}\), after counting numerators,
\[
 \int_{\mathfrak M(Q,U)} |K_M(t)|^2dt
 \ll_{\varepsilon,P,w,N} M^{-2/3}U^{7/3}Q^{2/3+\varepsilon}
                       +UQ(Q/M)^{2N}.                           \tag{7}
\]
Here the moment of the local factors is
\(\sum_{q\le Q}q^{2/3}v(q)^2\ll_{\varepsilon,P}Q^{2/3+\varepsilon}\):
with \(q=bcd^3\) as in §1 the summand is bounded by
\(b^{2/3}4^{\omega(c)}c^{-1/3}\).
Summing on \(c\) yields
\(Q^{2/3+\varepsilon}\sum_b b^{-\varepsilon}\sum_d d^{-2-3\varepsilon}\), which is finite since \(b\) uses a fixed finite prime set. For the Poisson tail, its square is \(O(M^2(q/M)^{2N})\) and total width at that \(q\) is \(O(U/M^2)\).

The centered kernel on the deleted major arcs is bounded **above** by \(|K_M|^2\), so subtracting its contribution cannot cost more than \(\mu^{-1}\) times (7). At \(M\asymp n^2,\ V\asymp n^{3/4+\eta},\ T\ge n^{5+\delta}\), the first such cost divided by \(\lambda^2\) is
\[
 n^{4\eta-\delta-4\sigma/3+14\rho/3+O(\varepsilon)}.
\]
Hence on the near-fourth-saturation band with fixed \(0\le\rho<2\sigma/7\) and \(\delta\) sufficiently close to \(4\eta\), both major costs are \(o(\lambda^2)\), taking \(N\) large. In particular
\[
 \iint_{\substack{\alpha-\beta\notin\mathfrak M(Q,U)\\
             |K_M(\alpha-\beta)|^2\ge B_0+\lambda^2/4}}
 (|K_M(\alpha-\beta)|^2-B_0)\nu(\alpha)\nu(\beta)
                 \,d\alpha\,d\beta\ \ge(3/4-o(1))\lambda^2.       \tag{8}
\]
For the last cutoff, the complementary centered integrand is at most \(\lambda^2/4\), irrespective of its sign. In the Weyl complement from §2 this forces actual pair probability \(\gg \lambda^2 M^{-3/2-2\epsilon_0}\) above the *complete* square-root floor. No assertion is made that the pairs giving (4) and (8) coincide or that (8) is a signed lower for an original native phase. It identifies a second genuine non-major constraint that any successful arithmetic upper at this band must address.


### A limit of positive iteration: the fourth complete kernel has another time self

The preceding squared-kernel argument does not automatically iterate to \(|K_M|^4\) with only its exact frequency-space zero removed. Here is an actual-band check, not a hypothetical dense set. Pick sufficiently small fixed \(c>0\), put \(r=cV/(nM^3)\), and let \(\widetilde\Omega=\Omega+[-r,r]\). The pointwise derivative of the original \(F\) is \(O_P(nM^3)\), so \(\widetilde\Omega\subset\{V/2\le|F|\le 3V\}\). Write \(\widetilde\mu=|\widetilde\Omega|\), \(\widetilde\nu=\mathbf1_{\widetilde\Omega}/\widetilde\mu\). The binary-divisor fourth-moment bound gives \(\widetilde\mu\ll L n^2/V^4\), \(L=M^{o(1)}\), and \(\mu\ge T/(2V)^8\). On \(|t|\le r\) the actual difference density of \(\widetilde\nu\times\widetilde\nu\) is at least \(\mu/\widetilde\mu^2\gg T/(L^2n^4)\), since \(x\) and \(x+t\) are in \(\widetilde\Omega\) for every \(x\in\Omega\). Also \(|K_M(t)|\gg M\) there, by positivity of \(w\) and the bound on the phase variation. The exact fourth-frequency constant \(B_4=\int|K_M|^4\ll L M^2\) follows from the full interval's same fixed-cubic binary-divisor bound; it is negligible relative to \(M^4\) on this strip. Therefore the centered fourth **complete** kernel has positive time-self contribution
\[
 \iint_{|\alpha-\beta|\le r}
 (|K_M(\alpha-\beta)|^4-B_4)\widetilde\nu(\alpha)\widetilde\nu(\beta)
 \,d\alpha\,d\beta
 \gg \frac{T}{L^2 n^4}\frac{V}{n}M.                              \tag{9}
\]
For \(\delta\) near \(4\eta,\ M\asymp n^2\) this exceeds the \(\lambda^4\)-scale by \(n^{3/4+\delta-7\eta-o(1)}\); at exact power saturation it is \(n^{3/4-3\eta-o(1)}\), positive for \(\eta<1/4\). Formula (9) is explicitly for the unavoidable-band-width thickening just defined, not a claim that arbitrary unthickened dyadic boundaries have that overlap.

Deleting a near-time diagonal in the **physical** \(n^4\)-term kernel causes very little: uniformly in the phase frequency, the sum over a disjoint partition into arcs \(J\) of length at most \(r\) of \(|\widehat{\nu\,\mathbf1_J}(d)|^2\) is at most \(r/\mu\) for normalized \(\nu\) on the unthickened original band. But the resulting Fourier term \(|\widehat\nu(d)|^2-\sum_J|\widehat{\nu\,\mathbf1_J}(d)|^2\) need not be nonnegative. It is therefore not legal to pass that *post-diagonal* expression to the complete coefficient majorant frequency by frequency. This identifies an actual remaining subtraction/cancellation requirement, not an obstruction to all future fourth-kernel arguments.
