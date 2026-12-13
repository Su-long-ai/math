# Exact modular extensions supply simultaneous physical retunes

**Unconditional under the near-six fixed-fold model stated below.** This is a real angular recurrence supplier from exact modular interpolation, not a conclusion about a chosen isolated center. It connects to the [stretched-log angular veto](original-angular-return-stretched-log-veto.md), whose quantitative loss is too large for general subpower entropy. The unrestricted scalar eighth moment remains open.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_*}\), \(f\) a fixed integral cubic, \(S=f(A)\), \(F(t)=\sum_{x\in A}e(tf(x))\), and \(T=\int|F|^8\). In the application assume \(T=n^{6-o(1)}\) and \(|kS|\le n^{2+o(1)}\) for every fixed \(k\ge2\). All signed fixed-fold sumsets with at least two terms have the same upper bound by Plünnecke--Ruzsa applied to \(2S\), whose size is \(n^{2+o(1)}\) by the cubic binary divisor bound. As usual, any finite collection of fixed folds can be handled at once. We never assume this size bound through a logarithmically growing number of folds.

## 1. Exact interpolation on one good physical grid

We record the exact extension observation of the secant-algebra line in the convenient orientation used here. Let \(Y\) be a finite set of true integer frequencies, \(m\ge2\), and let \(D\) satisfy
\((mY-mY)\cap D\mathbb Z=\{0\}\). Then for **every** fixed real \(s\) there are coefficients \(c_b\), \(b\bmod D\), such that
\[
        1=\sum_{b\bmod D} c_b e((s+b/D)y)\quad(y\in Y),
        \qquad
        \sum_b|c_b|\le |mY|^{1/(2m)}.                              \tag{1}
\]
Indeed for arbitrary complex coefficients \(a_y\) on \(Y\), write \(P(t)=\sum a_y e(ty)\). The \(m\)-fold true convolution of the coefficients has support in \(mY\), so \(|P(0)|^{2m}\le |mY|\int |P|^{2m}\) by Cauchy--Schwarz. The exact average of \(|P(s+b/D)|^{2m}\) over \(b\) equals the same integral, since there are no nonzero aliases; hence \(|P(0)|\le |mY|^{1/(2m)}\max_b|P(s+b/D)|\). The complex finite-dimensional dual norm, or Hahn--Banach, is exactly (1). The coefficients may depend on \(s\), but are common across all actual frequencies \(y\).

If \(|Y|\), \(|mY|\), and \(|mY-mY|\) are \(n^{2+o(1)}\) and all labels have polynomial height, typical primes \(D=n^{2+o(1)}\) can be chosen with the indicated alias exclusion. To see it, take a dyad of size \(\gg |mY-mY|\, n^{o(1)}\), with the subpower slack larger than a square logarithm; each nonzero label difference has \(O_{C_*}(1)\) prime divisors in the dyad and hence excludes only that many choices. One may require several fixed-fold supports to be alias-free at the same \(D\). Given any fixed exponent loss, choose \(m\) sufficiently large before the asymptotics to make \(|mY|^{1/(2m)}\) that small a power; the usual diagonal choice gives \(n^{o(1)}\) coefficients and moduli when every fixed-fold bound is available.

There is also a quantitative approximate variant when this is more useful. For \(0<\epsilon<1\), put \(U=|Y|\) and \(L_\epsilon=(|mY|/(\epsilon^2 U))^{1/(2m-2)}\). Exact grid second and \(2m\)-th moments yield
\[
 |P(0)|\le \epsilon \sqrt U\left(\sum_y|a_y|^2\right)^{1/2}
                + L_\epsilon\max_b |P(s+b/D)|.
\]
In fact when the first term is smaller than \(|P(0)|\), interpolate the grid \(2m\)-th mean with its second mean and its maximum, using the true Cauchy bound above. Dual separation then gives an \(\ell^1\le L_\epsilon\) coefficient choice in (1) with normalized \(L^2(Y)\) rather than pointwise error at most \(\epsilon\). If a test probability on \(Y\) has density bounded by \(L\) relative to uniform in \(L^2(Y)\), the error in its expected weighted test is at most \(L\epsilon\), even with arbitrary unit phase weights. This variant is not needed for the qualitative exact statements below.

## 2. Many physical phase constraints, one common retuning

Let \(\nu\) be any positive probability with finite actual integer support \(W\), and use \(\chi(t)=\sum_y\nu(y)e(ty)\). Take any fixed offsets \(t_1,\ldots,t_k\) with \(\min_j|\chi(t_j)|\ge\tau>0\). Apply (1) on \(Y=kW\) for the **same** real center \(s\), and write \(A_0\) for the bound on the coefficient sum. At \(y=\sum_j y_j\), multiply by \(\prod_j e(-t_jy_j)\) and average the independent \(y_j\sim\nu\). Exact factorization yields
\[
 \prod_j\chi(-t_j)
      =\sum_{b\bmod D}c_b\prod_j\chi(s+b/D-t_j).                  \tag{2}
\]
Since every factor has modulus at most one, for every \(s\) some **one** \(b\) satisfies
\[
                  |\chi(s+b/D-t_j)|\ge \tau^k/A_0
                  \quad (1\le j\le k).                          \tag{3}
\]
Thus all offsets share a physical angle, not separately retuned high outputs.

More generally let distinct good grids \(D_i\) retune prescribed real centers \(s_i\) to \(t_i=s_i+b_i/D_i\). For any fixed matrix of integer coefficients \(a_{\ell i}\) and fixed physical offsets \(r_\ell\), apply (1) on the true support of \(\sum_\ell a_{\ell i}y_\ell\) for each \(i\), multiply the identities, then multiply by \(\prod_\ell e(-r_\ell y_\ell)\) and average independent \(y_\ell\sim\nu\). One obtains
\[
 \prod_\ell\chi(-r_\ell)=
 \sum_{(b_i)}\big(\prod_i c_{i,b_i}\big)
       \prod_\ell \chi\!\left(\sum_i a_{\ell i}t_i-r_\ell\right).
\]
If all left factors are sizeable, one tuple of corrections makes all right factors sizeable on the **same** real angle list. This includes finite genuine box configurations and actual common-boundary pairs. There is no assertion for a growing number of linear forms without checking the actual fold and coefficient cost.

## 3. From the same retune to a real additive return

In the near-six model, define two positive probabilities on the true physical score labels:
\[
 \nu_2(y)=\frac{\#\{(x_1,x_2)\in A^2:f(x_1)+f(x_2)=y\}}{n^2},
 \qquad \nu_H(d)=C_4(d)^2/T ,
\]
where \(C_4=\widehat{|F|^4}\) is the exact signed two-plus-two count. Then
\(\widehat{\nu_2}(-t)=F(t)^2/n^2\) and
\(\widehat{\nu_H}(-t)=H(t)/T\), where \(H(t)=\int|F(v)|^4|F(v+t)|^4\,dv\) is the original real autocorrelation. Use \(\nu=\nu_2*\nu_H\), on a fixed signed fold of \(S\), so \(|\chi(t)|\ge\rho\) implies both \(|F(t)|\ge n\sqrt\rho\) and \(H(t)\ge \rho T\) at that same physical \(t\). Fix a common \(D,A_0\ge1\) valid for the support and its doubled support in (1), and put
\[
       E_{\rm in}=\{|\chi|\ge A_0^{-1}\},
       \qquad E_{\rm out}=\{|\chi|\ge A_0^{-2}\}.
\]
The one-offset \(t_1=0\) instance projects \(E_{\rm in}\) onto the entire circle modulo the grid subgroup \(D^{-1}\mathbb Z/\mathbb Z\); in particular \(|E_{\rm in}|\ge1/D\). For **every** \(d\in E_{\rm in}\) use offsets \(0,d\) in (3). Now \(E_{\rm out}\cap(E_{\rm out}+d)\) projects onto the entire same quotient, so its actual Lebesgue measure is at least \(1/D\). Indeed, integrate over \(0\le s<1/D\) the indicator sum at the \(D\) true translates of \(s\), which is pointwise at least one. The Markov bound from the original eighth moment is
\[
                 |E_{\rm out}|\le A_0^8 T/n^8 .
\]
Thus the **actual** same-\(E_{\rm out}\) return obeys
\[
 \begin{aligned}
 \Pr_{t_1,t_2,t_3\sim{\rm unif}(E_{\rm out})}
        [t_1+t_2-t_3\in E_{\rm out}]
 &=\frac{\int |E_{\rm out}\cap(E_{\rm out}+d)|^2\,dd}
             {|E_{\rm out}|^3}\\
 &\ge \frac{|E_{\rm in}|}{D^2 |E_{\rm out}|^3}
 \ge \left(\frac{n^8}{D A_0^8 T}\right)^3 .                     \tag{4}
 \end{aligned}
\]
Every chosen angle satisfies both the original \(F\) and \(H\) thresholds; (4) is not a claim about correlation only after a quotient.

The [stretched-log angular veto](original-angular-return-stretched-log-veto.md) applies to \(E_{\rm out}\), because its \(F\)-height is at least \(n/A_0\), and its measure is at least \(1/D\). In the near-six model the size requirement there is met up to subpower factors. Hence (4) rules out this combination when the logarithmic loss \(\log(D A_0^8 T/n^8)\) is \(o((\log n)^{1/4})\). A merely \(n^{o(1)}\) loss is not sufficient for this comparison.


The source of the exponent \(A_0^8\) in (4) is the chosen \(F\) threshold. If one replaces the first factor by \(\nu_2^{*r}\) for a fixed \(r\), the same argument retains \(H\ge T/A_0^2\) and instead gives \(F\)-height \(n/A_0^{1/r}\); the factor in (4) is \(A_0^{8/r}\) on this larger true fold. The denominator cost \(D\) must still be paid. Current main's [single-log-log angular dispersion, §3](original-physical-winner-eighth-and-angular-dispersion.md#3-angular-return-without-heredity-any-amplitude) strengthens the angular comparison: logarithmic losses \(o(\log n/\log\log n)\) suffice there, but still not arbitrary \(o(\log n)\).

A separate interface to [the strong physical winner bound, §1](original-physical-winner-eighth-and-angular-dispersion.md#1-a-strong-norm-bound-not-just-a-measure-bound-for-near-unit-winners) is available if a **smaller** marked score support is supplied. For nonnegative \(W_d\le C_4(d)^2\), let \(M_W=\sum W_d>0\) and \(H_W(t)=\sum W_d e(dt)\). Apply (1) on its true support with a good grid \(D\) and coefficient bound \(A_0\), then test by \(W/M_W\). Every real \(s\) has a grid translate with \(|H_W|\ge M_W/A_0\), so its measure is at least \(1/D\). On the hereditary input and with the notation of that bound this implies
\[
      D^{-1}\ll_p (A_0T/M_W)^8 K(nT_6/T)^{8-p}.
\]
For instance with the legitimate hereditary choice \(p=5\), \(M_W\ge T/L\) and \(\Gamma=n^6/T\), it requires \(D\gtrsim n^2/(L A_0^8\sqrt{\Gamma})\) up to the displayed subpower/logarithmic factors. This tests actual mass concentrated on a much smaller physical support, not a newly supplied such concentration. At \(D\asymp_L n^2\) it does not improve the whole-spectrum count.


## 4. The logarithmic-fold boundary

There is an independent simple boundary if many more true folds stay small. Suppose for some integer \(m\ge C_u\log n\), of polynomial size, \(|mS-mS|\le n^{3-\eta}\) for a fixed \(\eta>0\), and take a good \(D\le n^{3-\eta/2}\) by the divisor argument. Then every real \(s\) has a grid translate with
\[
        |F(s+b/D)|\ge n\,|mS|^{-1/(2m)}\ge (1-u)n
\]
if \(C_u\) is sufficiently large, by the same exact \(2m\)-th moment and Cauchy--Schwarz using unweighted root coefficients. Full projection now forces \(\ge1/D\) near-unit measure, contradicting the [fixed near-unit window theorem](original-all-sublog-rank-and-fixed-near-unit-width.md) with height loss smaller than \(\eta/2\). Thus the fixed-fold low-growth model, if one tries to extend it through a logarithmic length with a fixed power gap below three, fails. The original fixed-fold hypotheses alone do not imply small support at that length.


A weighted entropy version uses no exact alias exclusion. Let \(w\) be a probability on the true dyad readings \(2S\), with \(H(w)\ge(2-o(1))\log n\), and put \(\lambda_w=\sum_y w(y)^2\). In particular \(\lambda_w\ge n^{-2}\). For polynomially bounded \(m\ge2\), the true differences of \(w^{*m}\) have polynomial height; for primes \(D\) in a dyad \(n^{3-\eta}\) their nonzero alias mass is \(O(\log n/D)\) on average by divisor counting with the actual probability weights. The same holds for the true differences of \(w\). Since \(\|w^{*m}\|_2^2\ge\exp(-H(w^{*m}))\), whenever \(H(w^{*m})\le(3-2\eta)\log n\) and \(0<\eta<1/2\), a common good \(D\) gives, at every real \(s\),
\[
 {\mathbb E}_{b\bmod D}|\widehat w(s+b/D)|^{2m}
           \ge\tfrac12\exp(-H(w^{*m})),\qquad
 {\mathbb E}_{b\bmod D}|\widehat w(s+b/D)|^2
           \le 2\lambda_w .
\]
Thus
\[
 \max_b |\widehat w(s+b/D)|
       \ge \exp\!\left(-\frac{H(w^{*m})+\log\lambda_w+\log4}{2m-2}\right).
                                                                    \tag{5}
\]
The near-unit theorem for this weighted dyad wave is the same sampling argument as for actual roots. If \(\widehat w\) is within a sufficiently small fixed \(u\) of unit modulus on a set \(E\), sample from the real set \(E\), and use \(w\times w\) for the law of a true dyad-score difference when constructing the convex phase chart. Markov captures, say, \(3/4\) of this weight in the whole chart, whose reading count is \(O_u(1/|E|)\) by exactly the same exceptional-integer Parseval calculation. One actual dyad anchor then leaves \(\ge3/4\) of the \(w\)-mass in a translate. For any fixed \(\epsilon'>0\), the atoms exceeding \(n^{-2+\epsilon'}\) have \(o(1)\) weight: otherwise the binary entropy decomposition on at most \(n^{2-\epsilon'}\) such labels and at most \(n^2\) total labels contradicts the entropy hypothesis. Thus the chart contains at least \(n^{2-\epsilon'}/2\) distinct real dyad readings. Choose one actual pair representing each reading and fix a common second slot in at least \(n^{1-\epsilon'}/2\) of them. The cubic occupancy theorem now bounds \(|E|\ll n^{-3+4\epsilon'}\) by choosing \(u\) and the occupancy loss sufficiently small. Take \(4\epsilon'<\eta\); then (5) and full coset projection prohibit
\[
 H(w^{*m})+\log\lambda_w+\log4
                      \le (2m-2)\log(1/(1-u)).
\]
In particular a sufficiently diffuse dyad distribution must grow at least linearly in this entropy sense until it reaches the indicated third-scale threshold.

If a high-entropy \(w\) has a few heavy atoms, remove those above \(n^{-2+\epsilon'}\) to obtain a normalized light distribution \(w_\ell\) of mass fraction \(p=1-o(1)\) before normalization. The entropy of its fixed-size convolution still compares to that of the original law without conditioning on the exponentially unlikely event that all draws are light: splitting the \(m\) i.i.d. draws into light and heavy, condition only on the binomial number \(J\) of light draws. Entropy grows under adding an independent variable, so
\[
 H(w^{*m})\ \ge\ {\mathbb E}_{J} H(w_\ell^{*J})
      \ \ge\ (1-o(1))H(w_\ell^{*\lfloor m/2\rfloor}),
\]
for \(m\to\infty\), by monotonicity and \(\Pr[J\ge m/2]\to1\). This means a prospective entropy supplier through length \(C\log n\) can use high-entropy, not necessarily exactly flat, weights. The existing fixed-fold support bounds do not yet supply this entropy control through that growing length.


**Next falsifiable test.** Use the full projection condition \(E_{\rm out}\cap(E_{\rm out}+d)\) for every actual \(d\in E_{\rm in}\), at many independent good grids, to either reduce the subpower angular almost-period cost or create an actual large common chart with the quantitative density needed by the physical Fourier gap. A large collection of different full projections is not yet an affine or low-rank chart.
