# Narrow phase-concentration veto at a genuine excess level

**Unconditional necessary restriction, not a scalar moment upper bound.** The uniform [physical Fourier gap](original-level-physical-fourier-gap.md) controls frequencies with a nearly unit transform under a real sampling measure. The argument here also controls frequencies that place only a prescribed fixed fraction of that measure in an arbitrarily centered narrow phase band. It uses the [uniform convex cubic occupancy](original-all-sublog-rank-and-fixed-near-unit-width.md#1-the-sharp-rank-range-for-this-argument), with exactly one lattice chart of actual integer score readings per sample. It does not supply such concentration from the unrestricted original excess.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_*}\) for fixed \(C_*\), and let \(f\) be the fixed cubic. Suppose a real probability measure \(\mu\) has a density with
\[
                            \|\mu\|_2^2\le L C
\]
on the circle, where \(L=n^{o(1)}\), \(C\ge1\) is polynomial in \(n\). One may instead use a probability \((\mu_j)\) on a translated \(D\)-grid with \(D\sum_j\mu_j^2\le LC\), where \(D\) exceeds a fixed bound for \(\max|f(x)-f(y)|\); see the end of §1. Write \(\|t\|\) for distance to the nearest integer.

For every fixed \(0<\tau\le1\) and \(\eta>0\), one can choose a fixed \(\varepsilon>0\) such that, uniformly over every real \(\mu\) as above and every integer \(R\),
\[
 \boxed{\ 
 \#\Big\{x\in A:\sup_{c\in\mathbb T}
             \mu\{\theta:\| (R+f(x))\theta-c\|\le\varepsilon\}\ge\tau
       \Big\}\ll_{f,C_*,\eta,\tau}n^{\eta+o(1)}C^{1/3}.\ }                 \tag{1}
\]
Each root may choose its own center \(c\) and those choices need not be disclosed before \(\mu\). The same argument yields the quantitative estimate (4) below, e.g. in a polynomially narrow band at a sufficiently small polynomial fraction of mass. A proof of a fixed \(\tau\) is not a conclusion that intermediate-amplitude \(|F|\) supplies it.

## 1. Expected size of one sampled chart

For independent actual \(\theta_0,\ldots,\theta_r\) drawn from \(\mu\), define the symmetric convex integer chart
\[
 P_{\boldsymbol\theta}=
 \{t\in[-H_0,H_0]\cap\mathbb Z:
                 \|t(\theta_i-\theta_0)\|\le2\varepsilon\ (1\le i\le r)\},
 \qquad H_0=\max(2,O_f(M^3))\ge\max_x|f(x)| .
\]
It is a projection to the first coordinate of
\[
   \{(t,t(\theta_1-\theta_0)-m_1,\dots,t(\theta_r-\theta_0)-m_r):
                                      t,m_i\in\mathbb Z\}
\]
intersected with a rectangular symmetric body. Thus it has rank at most \(r+1\), and its size counts readings, not lifts.

Fix a nonnegative trigonometric majorant \(B_\rho\ge1_{\{\|u\|\le\rho\}}\) for \(\rho=2\varepsilon\), with mean at most \(C_1\rho\), total Fourier \(\ell^1\) norm at most \(C_2\), and support \(|h|\le C_2/\rho\). For example take \((\pi^2/(4J))K_J\) with the standard normalized Fejér kernel \(K_J\) and \(J=\lfloor1/(4\rho)\rfloor\ge2\); the small-arc lower bound gives the majorant, and all Fourier coefficients are nonnegative, so its \(\ell^1\) norm is its value at zero.

A nonzero Fourier mode of the product majorant is
\[
       \omega_{\boldsymbol h}=\sum_{i=1}^r h_i(\theta_i-\theta_0),\qquad
                           \boldsymbol h\in\mathbb Z^r\setminus\{0\}.
\]
It involves at least two independent nonzero operands among \(\theta_0,\ldots,\theta_r\): if there is exactly one nonzero \(h_i\), then its opposite coefficient at \(\theta_0\) is nonzero too. Pushforward by a nonzero integer multiplication on the circle does not increase the density \(L^2\) norm (average over the fibres and apply Jensen). Convolving two such densities gives an \(L^\infty\) bound \(LC\), by Cauchy; convolving any remaining probabilities does not increase it. In particular for the actual Dirichlet kernel \(D_{H_0}\),
\[
          \mathbb E |D_{H_0}(\omega_{\boldsymbol h})|
                                \ll LC\log(3M).
\]
Sum the constant term and the absolute nonzero terms of the majorant to obtain
\[
              \mathbb E|P_{\boldsymbol\theta}|
                 \ll M^3(C_3\varepsilon)^r + C_2^r LC\log(3M).           \tag{2}
\]
There is no loss \(C^r\); the convolution uses two independent actual samples before taking expectation.

For a grid, the translate cancels from \(\omega_{\boldsymbol h}\). Pushforward by multiplication with \(h\ne0\) multiplies the squared density \(L^2\) norm, measured against uniform on the full grid, by at most \(\gcd(h,D)\le |h|\) via fibre-wise Cauchy. For at least two nonzero \(h_i\) choose those two bounded coefficients; with just one, use it and its opposite on \(\theta_0\). For fixed \(\varepsilon\) this changes the above density roof by a fixed \(\varepsilon\)-dependent factor (not a factor at every sample). The discrete mean of the absolute Dirichlet kernel is \(O(\log(3M)+H_0/D)\), so (2) persists when \(D\gg_f M^3\), or with \(H_0\) replaced by any true physical score-difference bound after centering the score interval at a fixed \(f(x_*)\). For a polynomially shrinking \(\varepsilon\), the same estimate without this factor holds if every nonzero mode, including the summed coefficient at \(\theta_0\), is a unit modulo \(D\); otherwise allow its explicit \(\gcd\) factor. This separate grid assertion is not needed for the continuous theorem.

## 2. Per-root caps and the concentration count

Let \(X\) be the roots in (1). For each \(x\in X\), choose one center of probability at least \(\tau/2\). The probability that all \(r+1\) samples land in this same phase arc for this root is at least \((\tau/2)^{r+1}\). On that event all \(r\) phase differences from \(\theta_0\) lie in the arc of radius \(2\varepsilon\). For a fixed sample, the successful \(x\)'s therefore have their readings \(R+f(x)\) in the translate \(t\in R+[-H_0,H_0]\) of the chart body with the same difference coordinates. By the uniform convex occupancy theorem, their number is
\[
                          \ll M^{\epsilon_0}|P_{\boldsymbol\theta}|^{1/3}
                                                                          \tag{3}
\]
provided \(r+1\le c_{f,\epsilon_0}\log M\). Explicitly the successful lattice vector has first coordinate \(t=R+f(x)\) and others \(t(\theta_i-\theta_0)-m_i\); the body is translated by \((R,0,\ldots,0)\). The bound is independent of \(R\), since this is a translated address body with the same centered readings. Take expectations, using Jensen for the power \(1/3\), and divide by the per-root success probability:
\[
 |X|\ll (2/\tau)^{r+1}M^{\epsilon_0}
         \big(M^3(C_3\varepsilon)^r+C_2^r LC\log(3M)\big)^{1/3}.          \tag{4}
\]
To obtain (1), choose \(\epsilon_0\) sufficiently small in terms of \(\eta,C_*\), then choose the fixed \(\varepsilon\) sufficiently small in terms of \(f,C_*,\eta,\tau\). With \(r=\lceil 4\log(3M)/\log(1/(C_3\varepsilon))\rceil\), the rank fraction is as small as necessary, the first term in parentheses is bounded, and the combined factors \((2/\tau)^{r+1}C_2^{r/3}\) cost at most \(n^{\eta/2}\). Fixed bounded \(M\) is harmless. Alternatively, for \(\varepsilon=n^{-\gamma}\), \(\tau=n^{-\sigma}\), choose a fixed \(r\) with \(r\gamma>3C_*\). Then the additional power loss is at most \(n^{(r+1)\sigma+o(1)}\) in the continuous estimate. This last version compares genuinely narrow physical bands, not a fixed-frequency modulo substitution.

## 3. The original wave

In the notation of [the uniform physical Fourier gap](original-level-physical-fourier-gap.md), let \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T\ge n^{5+\delta}\), let \(V\le n\) be the actual level height and \(C=V^8/T\), and let \(G\) be any square-integrable wave supported where \(|F|\ge V/L\). Define the genuine integer frequency set
\[
 \mathcal Q_{\mu,\varepsilon,\tau}=
 \{H\in\mathbb Z:\sup_c\mu\{\theta:\|H\theta-c\|\le\varepsilon\}\ge\tau\}.
\]
Strip exactly one root by setting \(G_3=G/F\) on that support. Applying Cauchy to the finite convolution \(\widehat G(H)=\sum_x\widehat G_3(H-f(x))\), then (1) for the translated rows and real Parseval, gives
\[
 \begin{split}
 \sum_{H\in\mathcal Q_{\mu,\varepsilon,\tau}}
                |\widehat G(H)|^2
 &\ll n^{1+\eta+o(1)} C^{1/3} V^{-2}\,\|G\|_2^2\\
 &\le n^{-\delta/3+\eta+o(1)}\,\|G\|_2^2 .                              \tag{5}
 \end{split}
\]
The exact exponent in the first line is \((n^3V^2/T)^{1/3}n^{\eta+o(1)}\). This includes arbitrary wave phases, support cuts and a real sampling measure chosen after the input, and can be applied with a real translate of the high set. It rules out substantial energy on frequencies that are in an arbitrarily narrow angular band for even a fixed small fraction \(\tau\) of the sampled level. It does not assert that a Fourier coefficient merely larger than a fixed small constant has such a narrow cap of that fixed probability. No independent resampling of the original cubic moments or replacement of integer scores by residues is made.


## 4. Arbitrary angular rephasing before choosing the roots

The same conclusion holds if the phase tests everywhere are
\[
                   \| (R+f(x))\theta-\chi(\theta)-c_x\|\le\varepsilon
\]
for an arbitrary common measurable angular rephasing \(\chi:\mathbb T\to\mathbb T\). In particular \(\chi\) may be the actual argument of a high Weyl sum, or any choice made after seeing \(\mu\) and \(F\). For each sample subtract \(\theta_0\)'s phase **including** \(\chi(\theta_0)\). The successful addresses then lie in the same rectangular symmetric body translated by the vector whose angular coordinates are \(\chi(\theta_i)-\chi(\theta_0)\). Its **centered** integer reading count is unchanged and is still what (2) bounds. There is no claim of independence between the rephasing values and the sampled angles. The arbitrary per-root centers \(c_x\) cancel, while common angular rephasings only translate the address body. The Fourier wave bound (5) likewise uses the rephased cap set.

For example, a near-unit Fourier coefficient in the rephased measure immediately produces a cap with positive fixed probability: if \(\left|\int e(H\theta-\chi(\theta))\,d\mu\right|\ge1-u\), choose its argument as center and use \(1-\cos(2\pi t)\ge8\|t\|^2\). Conversely, the cap count proof permits arbitrary behaviour on the other \(1-\tau\) fraction, so it is not just the un-rephased almost-invariance assertion. A power-small bias above a uniform arc large enough for the original level, as opposed to cap concentration, still has no automatic implication of this type.
