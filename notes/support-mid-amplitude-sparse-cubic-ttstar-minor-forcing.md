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
 v(p^{3u+2})=2p^{-u-1}
 \quad (p\nmid6A_3),
\]
and use \(v(p^e)=1\) for the finite bad primes. The factor 2 for \(e\equiv2\pmod3\) is required: for \(P(x)=x^3-3x\), grouping mod \(p\) gives the exact \(S(p^2,1,0)=p[e(-2/p^2)+e(2/p^2)]\), whose modulus at \(p=5\) is \(10\cos(4\pi/25)>5\). CRT preserves the unit leading coefficient at the good primes; no restriction on \(h\) is needed. This proof also covers arbitrary fixed lower coefficients of \(P\). For related primary background on cubic complete sums with a linear twist see [Heath-Brown, (1)](https://arxiv.org/pdf/0905.1869).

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


## 4. True long-chord Fourier modes and an adaptive pair-distance deletion

The above-constant statement (8) can be sharpened to an above-**local-background** statement. It also survives a genuinely wider distance deletion, with intervals or rational combs chosen even after seeing the actual \(\Omega\).

**Physical frequency supply.** For a fixed cubic \(P\), any real interval \(I\) of length \(Y\ge1\) contains the score differences of at most
\[
                         O_P(n+Y^{2/3})                           \tag{10}
\]
ordered actual chords. Translate the raw origin to the inflection point. If the larger raw radius exceeds \(C_P\sqrt Y\), fixing the smaller endpoint leaves \(O_P(1)\) possibilities on each of the two monotone large tails (each score gap is \(\gg_P Y\)); this costs \(O_P(n)\). If both radii are \(O_P(Y^{1/3})\), there are \(O_P(Y^{2/3})\) pairs. Otherwise put the larger radius in a dyadic shell \(R\) between \(Y^{1/3}\) and \(O_P(\sqrt Y)\). There are \(O_P(R)\) smaller raw endpoints, and for each the interval condition leaves \(O_P(1+Y/R^2)\) possible larger endpoints. The dyadic sum of \(R+Y/R\) is \(O_P(Y^{2/3})\). This argument is independent of the center of \(I\). If the interval center is allowed to depend on the source endpoint \(x\), the separate bound \(O_P(nY^{1/3})\) follows by fixing \(x\) and using the cubic inverse length bound on each of finitely many monotone intervals. The latter inverse bound holds uniformly since the sublevel set of a fixed-leading-coefficient cubic, over any interval of values of length \(Y\), has length \(O_P(Y^{1/3})\) (alternatively split off \(O_P(Y^{1/3})\) central radius and use the tail derivatives). Further, a raw gap \(|x-y|\le H\) occurs in at most \(n(2H+1)\) ordered pairs.

Let \(r_A(d)\) be the number of actual ordered chords with score difference \(d\ne0\), and \(L\ge1\) a fixed-cubic \(M^{o(1)}\) upper bound for these multiplicities. The actual probability \(\nu=\mathbf1_\Omega/\mu\) from §3 satisfies
\[
 \sum_{d\ne0}r_A(d)|\widehat\nu(d)|^2\le L/\mu.
\]
Thus an arbitrary selected set of \(m\) physical nonzero chords can contribute at most \((mL/\mu)^{1/2}\) to the absolute value of the *linear* chord sum \(\sum_{x,y} \widehat\nu(P(x)-P(y))=\int |F|^2\nu\). Write \(m_0=\mu V^4/L\). Near fourth saturation \(m_0\ge n^{2+\delta-4\eta-o(1)}\). Discard any \(m=o(m_0)\) physical chords without losing the leading bound \(V^2\), as well as the \(O(n)\) zero-score chords. In particular, for fixed small \(\xi>0\), take real cutoffs
\[
                   Y=m_0^{3/2}n^{-\xi},\qquad H=(m_0/n)n^{-\xi}.
\]
When \(m_0\gg n^{1+c}\) for a fixed \(c>0\), (10) and the raw gap count allow discarding simultaneously \(|d|\le Y\) and \(|x-y|\le H\). Up to rounding, Cauchy on the surviving true chords gives at least \((1-o(1))\lambda^2\) of squared Fourier bias **from exactly those two long coordinates**. In the near-saturation regime these frequency scales can be \(n^{3-O(\xi)-o(1)}\) and \(n^{1-O(\xi)-o(1)}\), respectively. Even without the fine near-saturation condition, simply taking \(Y=V^3n^{-\xi}\) and \(H=\lambda n^{-\xi}\) pays the discarded chords by the bound 1 per coefficient.

There is also genuine density of positive-real biased chords: deleting all edges with \(\Re\widehat\nu(d)< V^2/(4n^2)\) cannot remove more than \(V^2/4\) from the linear sum. The remaining edges therefore number \(\gg m_0\) by the same Cauchy bound. In particular near saturation an arbitrary power-thin arithmetic menu of original chords cannot carry the linear correlation; this is a statement about actual edge counts and Fourier coefficients, not a new positive native sign. The quadratic witness in §2 has \(|d|\le n^2\) on *every* physical chord, so it does not satisfy this long-score conclusion. The improvement in (10) specifically uses the degree-three derivative.

**Keep the original minor cut with the score smoothing.** Let \(\mathcal F_Y\) be the integral-one circle Fejér kernel of integer order \(\lfloor Y\rfloor\), and set
\[
 C_Y(t)=|K_M(t)|^2-(\mathcal F_Y*|K_M|^2)(t).
\]
Its exact chord multiplier is \(1-(1-|d|/\lfloor Y\rfloor)_+\), which is nonnegative, kills \(d=0\), and equals 1 on the physical long scores. Thus the original \(\nu\times\nu\) gives \(\iint C_Y(\alpha-\beta)\nu(\alpha)\nu(\beta)\ge(1-o(1))\lambda^2\) with the physical long-raw-gap, long-score contribution proved above. The smoothing is positive, so pointwise \(C_Y\le |K_M|^2\): the major-arc **upper cost** from §3 is unchanged. After major deletion and deletion of \(C_Y<\lambda^2/4\) the same actual pair law retains \(\ge(3/4-o(1))\lambda^2\). At retained pairs the full cubic squared kernel exceeds its local smoothed complete background, not just its global constant \(B_0\).

For a separate version that actually suppresses short raw differences in the complete kernel, put \(K_M(t,z)=\sum_x w_xe(tP(x)+zx)\), subtract \(\int_{\mathbb T}\mathcal F_H(z)|K_M(t,z)|^2dz\) from \(|K_M(t)|^2\), and subtract the residual nonnegative \(d=0\) coefficient. The latter is a bounded \(P\)-dependent term: for \(x\ne y\), \(P(x)=P(y)\) is a quadratic equation with definite quadratic leading part in \((x,y)\), hence has only finitely many integer pairs. This separate score-centered, raw-filtered kernel is also bounded above by \(|K_M|^2\). The physical long-long score proved from the same linear sum supplies its lower; positivity likewise pays its major deletion. No simultaneous sharp cutoff of the two kinds in the complete coefficients is claimed. The two positive subtractions cannot simply be multiplied as tests on the same pair.

**Adaptive real distance erasers.** If \(q\ge1\) has all prime factors prime to \(A_3\), \(r(q)=\prod_{p^e\parallel q}p^{\lceil e/3\rceil}\), \(B(q)=3^{\omega(q)}\), and
\[
 \mathcal C=\bigcup_{a\bmod q}\big(\beta+a/q+I\big),\qquad
 |I|=\tau,\quad \Delta=q\tau ,
\]
then for arbitrary \(\beta,I\) one has
\[
 \int_{\mathcal C}|K_M(t)|^2dt
 \ll_{P,w}(1+\log M)^2 B(q)
       \left[M\Delta+\frac{q\tau^{1/3}}{r(q)^{2/3}}\right].        \tag{11}
\]
This applies to the physical pair-difference variable, with no dependence of the bound on the relation of the comb to \(\Omega\). To prove it, complete the \(q\) translates and use exact score orthogonality. Each score fiber has at most \(B(q)\) raw residue classes modulo \(r(q)\): at \(p^e\), one of the three roots over \(\overline{\mathbb Q_p}\) is within \(p^{-e/3}\) of any actual solution, and two integers in this same ball agree modulo \(p^{\lceil e/3\rceil}\). On a dyadic raw shell of radius \(R\) larger than a fixed constant around the inflection point, scores in each class on the same monotone side are separated by \(\gg_P r(q)R^2\). The separated-frequency interval estimate (Gaussian majorant and bounded absolute row sums) gives \(O_{P,w}(B(q)[R\Delta+q/(r(q)R)])\) for the shell after multiplying the folded integral by \(q\). There are \(O(1+\log M)\) shells. A central block of radius \(R_0\) costs \(O_{P,w}(\Delta R_0^2)\) by its pointwise bound. Take \(R_0\asymp(r(q)\tau)^{-1/3}\) in the intermediate regime; if \(R_0>M\), the whole pointwise bound \(O(M^2\Delta)\) is at most the second term of (11), and if \(R_0\) is bounded, use a fixed central block with the extra tail cost \(O(q/r(q))=O(\Delta)\). Cauchy across shells (and summing the resulting geometric series, or using the stated log allowance) proves (11).

Because the original difference density is at most \(\mu^{-1}\) and \(C_Y\le|K_M|^2\), one may **also erase any collection of these combs** if the sum of their right sides in (11) is \(o(\mu\lambda^2)\). No positive contribution of the erased combs is needed. For squarefree \(q\) the bracket is \(M\Delta+\Delta^{1/3}\); in particular a single arbitrary-centered interval (\(q=1\)) of width \(M^{-1-\epsilon}\), or a collection of \(M^{c_\epsilon}\) such intervals for sufficiently small fixed \(c_\epsilon>0\), can be erased at near saturation (with a fixed margin in \(\delta-4\eta\)). These are much wider time-distance deletions than the \(q=1\) classical major resolution \(M^{-2}\). This gives a quantitative multiple-distance condition: at a partition into intervals of this width no bounded or sufficiently slowly power-growing number of bins can carry the required positive minor statistic. Arbitrary centers and overlapping intervals are allowed, since the upper is integrated positively. It does not allow removal of an arbitrary set of positive measure, nor supply the needed signed upper on the remaining minor kernel.


**An original-level oscillation consequence.** Let \(G=\nu*\widetilde\nu\) for \(\widetilde\nu(t)=\nu(-t)\). Exactly
\[
 G(t)=\frac1\mu-\frac{|\Omega\triangle(\Omega+t)|}{2\mu^2}.
\]
The true long-score Fourier energy from above is at least \((1-o(1))\lambda^2/L\) in the unweighted \(d\)-frequencies, using \(r_A(d)\le L\). Consequently
\[
 \int \mathcal F_Y(t)|\Omega\triangle(\Omega+t)|\,dt
   =2\mu^2\sum_d(1-\widehat{\mathcal F_Y}(d))|\widehat\nu(d)|^2
   \gg \rho\mu,\qquad \rho=\frac{\mu\lambda^2}{L}.
\]
The Fejér tails give \(\int_{\|t\|\ge a/Y}\mathcal F_Y(t)dt\ll a^{-1}\). Thus there is an actual shift \(\|t\|\ll1/(\rho Y)\) that changes at least \(c\rho\mu\) of the set. If \(\Omega\) is a union of \(J\) intervals, then its symmetric difference with a shift is at most \(2J\|t\|\); the first absolute Fejér moment is \(O(\log Y/Y)\). It follows that \(J\gg \rho\mu Y/\log Y\). This applies to the actual dyadic set, with a departure through either edge of its amplitude window. For a fractionally saturated band one has \(\rho=n^{-o(1)}\), and (10) gives \(\gg n^{2-4\eta-o(1)}\) components. The quadratic witness is a collection of only \(\asymp n^{1-4\eta}\) measured arcs and has no physical chord of the required frequency.

## 5. A least-score-height counterexample forces modes near its actual score height

This is an additional, conditional induction reduction to the **same fixed cubic**, not a transfer to arbitrary new cubic coefficients. Set \(B(A)=\max(2,\operatorname{diam}P(A))\), an integer. Suppose \(A\) is a least-\(B(A)\) counterexample to \(T(A)\le C_0 B(A)^\epsilon |A|^5\), with fixed \(C_0,\epsilon>0\). Put \(B=B(A)\) and take one actual dyad with
\[
                         T\ \gg\ T(A)/\log(2n).
\]
In particular \(T\gg C_0 B^\epsilon n^5/\log(2n)\). Such a dyad exists by the layer split down to a fixed amplitude; a smaller-amplitude contribution is \(O(n^2)\) by binary fourth-moment control, and can be ignored when choosing a counterexample dyad. The argument below only uses the displayed bound on the chosen true dyad; the final hard-frequency and leakage improvement additionally uses near-fourth saturation so \(L/(\mu\lambda^2)=n^{o(1)}\).

For integer \(X\) with \(2\le X<B\), partition the **actual score axis** into half-open intervals of length \(X\) with common shift \(b\), and write \(A_j(b)\) for the original roots in those intervals. By minimality, every nonempty block satisfies
\[
 \int|F_{A_j(b)}|^8\le C_0 X^\epsilon |A_j(b)|^5.
\]
There is no change of polynomial and no artificial score dilation. For \(\nu=\mathbf1_\Omega/\mu\) Hölder and the mass partition give, uniformly in the real shift \(b\),
\[
 \begin{aligned}
 \int \nu(\alpha)\sum_j |F_{A_j(b)}(\alpha)|^2\,d\alpha
  &\le \mu^{-1/4}C_0^{1/4}X^{\epsilon/4}
             \sum_j |A_j(b)|^{5/4}\\
  &\le \mu^{-1/4}C_0^{1/4}X^{\epsilon/4} n^{5/4}
   \ll V^2 \left(\frac{C_0 X^\epsilon n^5}{T}\right)^{1/4}.      \tag{12}
 \end{aligned}
\]
The last comparison uses \(\mu V^8\le T\le 2^8\mu V^8\). Averaging the actual shifted partitions over \(b\in[0,X]\) gives chord multiplier \((1-|d|/X)_+\) exactly, hence the measured lowpass \(\int\nu(\mathcal F_X*|F|^2)\) satisfies (12). More generally, for **any real center \(c\)**, put target score intervals at shift \(b+c\) and use two-shore Cauchy on the paired blocks before averaging. The absolute value of the signed linear Fourier sum with tent multiplier \((1-|d-c|/X)_+\) is bounded by the same (12); no arbitrary post-chord sign mask is permitted in this translated assertion.

Take \(X=\lfloor Bn^{-u}\rfloor\), fixed \(u>0\) with \(X\ge2\). Then the ratio in (12) is \(o(1)\) by the genuine \(T\) lower. Thus the weighted true physical sum after subtracting the lowpass is at least \((1-o(1))V^2\). As in §4 this proves \(\iint C_X(t)\nu(\alpha)\nu(\beta)\ge(1-o(1))\lambda^2\), with the exact major/distance erasers unchanged due \(C_X\le|K_M|^2\). On the near-saturation branch, for any fixed \(v>0\) the contribution of \(|d|<Y=X n^{-v}\) to that weighted physical linear sum is at most \(n^{-v}n\sqrt{L/\mu}=o(V^2)\). Hence the physical squared signal is supported on actual scores \(|d|\ge Bn^{-u-v+o(1)}\), and \(C_Y\) preserves it in the actual minor test. The oscillation consequence above now gives
\[
                           J\gg \rho\mu B n^{-u-v}/\log B .
\]
For a fixed cubic, if the largest raw magnitude \(M\) is large compared to its fixed critical coordinates and \(n\ge2\), then \(c_P M^2 n\le B\le C_P M^3\): either the score span is already \(\gg_P M^3\), or all roots are in one far monotone tail with derivative \(\gg_P M^2\) and span at least \(n-1\) in the raw coordinate. Thus the forced frequency scale is far above \(n^3\) at critical raw height \(M\asymp n^2\). Minimizing score span is natural because the fixed-cubic height on arbitrary integer root sets is polynomially equivalent to it: one can reduce an original \(M^\eta\) violation to a \(B^\epsilon\) violation by reducing the exponent, and conversely \(B\ll_P M^3\). This does not assert that the dyad selected by \(T\) is automatically near-saturating.

There is also true phase dispersion across many early score bins at this same minimal counterexample. With the above \(X\), fix any one shift \(b\); by (12), for all but \(O(n^{-u\epsilon/8+o(1)})\) of the actual \(\nu\) mass, \(\sum_j|F_{A_j(b)}(\alpha)|^2\le V^2 n^{-u\epsilon/8}\). Orient by the original \(F(\alpha)/|F(\alpha)|\). If there are \(J_0\) occupied bins, bin terms with oriented real part less than \(V/(2J_0)\) contribute at most \(V/2\). The other actual bin terms contribute at least \(V/2\); Cauchy then forces \(\gg n^{u\epsilon/8}\) of them at each such actual \(\alpha\). Thus the amplitude is not supplied by one local cluster even with an optimally chosen fixed score tiling. None of these statements treats the different shifted partitions or their Fourier phases as independent.
