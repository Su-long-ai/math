# Native numerator lifts of a fixed rational can be priced across a true prime bank

**An unconditional receiver for an indicated moving numerator, not a supply result or a proof of the main theorem.** Let \(P\asymp n\), \(M\asymp P^2\), \(A\subset[1,M]\), \(n=|A|\), and \(f\) a fixed integral cubic. Write \(F\), \(T\), \(H\) and \(r_4(t)\) as in the [reciprocal lag bound](support-astra63-cross-prime-reciprocal-lag-upper.md). There is no high raw shell or amplitude hypothesis in this note.

Take a fixed reduced rational \(u/v\) of polynomial height, specifically \(|u|\le P^J\) for fixed \(J\), and
\[
 v=wq_*,\qquad (w,q_*)=1,\qquad w\le P^{1-\gamma},\qquad
 P^{2-\omega}\le q_*\le P^{2-\sigma},
\]
where \(\gamma>0\) and \(0<\sigma\le\omega<1\) are fixed. In §1, \(q_*\) is squarefree and each of its prime divisors exceeds \(P^\zeta\) for fixed \(\zeta>0\). This includes a single prime \(q_*\) of size nearly \(P^2\). Section 2 gives also the case \(q_*=\ell^2\) for a prime \(\ell\) in the corresponding range. For each genuine prime \(p\sim P\) not dividing \(v\), let \(a_p\bmod p^3\) be the actual \(p^3\)-lift satisfying \(a_p v\equiv u\bmod p^3\). It is primitive if additionally \(p\nmid u\); we may omit the finitely many other primes. The numerator need not be close to a fixed integer, nor does its real phase agree with the real number \(u/(v p^3)\) alone.

For any common real physical \(d_0\), in the squarefree case we prove
\[
 \boxed{\displaystyle
 \sum_{\substack{p\sim P\\p\nmid uv}} H(d_0+a_p/p^3)
       \ll_{f,J,\gamma,\omega,\sigma,\zeta}
       P n^5 P^\omega (\log(3M))^2+ P^{1-\kappa}T
 }\tag{1}
\]
for some fixed \(\kappa>0\). In the square case add \(P\sqrt{T\, M^{o(1)} n^5P^{\omega/2}}\) (and harmless lower terms). In particular, at genuine excess \(T\ge n^{5+\delta}\) a bank with \(\omega<\delta\) cannot supply \(H(d_0+a_p/p^3)\ge T/n^{o(1)}\) at a positive subpower fraction of all its primes. This does not identify the actual supplied central numerator with a \(p\)-adic lift of **any** fixed such rational.

## 1. Reciprocity and real differencing

For each integer \(m\in(P,2P]\) with \((m,v)=1\) define \(a_m v\equiv u\bmod m^3\), and write \(a_m v-u=j_m m^3\) with \(j_m\) an integer. Then
\[
      a_m/m^3 = \frac{u}{v m^3}+\frac{j_m}{v}\pmod1,\qquad
      j_m\equiv -u\overline m^{\,3}\pmod v .
\]
Here bars denote genuine modular inverses. Thus the original lag \(t\)'s phase on the bank is the product
\[
         e\!\left(\frac{t u}{v m^3}\right)
              e_v(-tu\,\overline m^{\,3}).
\tag{2}
\]
We show a uniform power saving for the sum of (2) over integers \(P<m\le2P\), \((m,v)=1\), whenever \(q_*\nmid t\) and \(|t|\ll_f P^6\). Both factors in (2) are kept; dropping the first is not a valid approximation at these heights.

Choose \(H_0=\lfloor P^\xi\rfloor\) with \(0<\xi<\min(\gamma/2,\zeta/2)\), and a fixed positive integer \(k\) sufficiently large in terms of \(J,\gamma\). Use \(k\) Weyl differencing steps with actual shifts \(w h_i\), \(1\le h_i\le H_0\). This is the ordinary repeated van der Corput inequality applied on zero-extended integer intervals with shifts along the subgroup \(w\mathbb Z\); \(k w H_0=o(P)\). In normalized form it bounds the \(2^k\)-th power of the average by
\[
 O_k\left(\frac1{H_0}+
 \frac1{H_0^k}\sum_{h_1,\dots,h_k}
  \left|P^{-1}\sum_{m\in I_{\mathbf h}}\Delta^{\times}_{w h_k}
                   \cdots\Delta^{\times}_{w h_1}B(m)\right|\right).
\tag{3}
\]
Here \(B\) is (2) with the unit cutoff, \(\Delta_s^\times B(m)=B(m+s)\overline{B(m)}\), and \(I_{\mathbf h}\) consists of integer \(m\) whose positively shifted arguments stay in \((P,2P]\). For completeness, the elementary averaging over \(H_0\) shifts of a zero-extended sum and Cauchy gives the \(k=1\) normalized inequality (the support length grows only to \(P+wH_0\)); raising to successive squares and applying Cauchy to the shift averages proves (3).

Under these differences the CRT modulo-\(w\) exponential factor cancels on its unit support, because every actual argument is congruent to \(m\bmod w\). Its unit cutoff is \(\mathbf1_{(m,w)=1}\). The remaining arithmetic part has modulus
\(s=q_*/(q_*,t)\), with \(P^\zeta<s\le P^{2-\sigma}\). This is the effective conductor of the \(q_*\) factor, since \((u,v)=1\). For all but \(O_k(1/H_0)\) of the shift tuples, the \(2^k\) integer subset sums of the \(h_i\)'s are pairwise distinct. Indeed each nonzero signed relation among them determines one \(h_i\) once the others are fixed. For large \(P\), the good subset sums are distinct modulo every prime dividing \(q_*\), since their diameter is \(kH_0<P^\zeta\); multiplication by \(w\) preserves distinctness there. For every prime \(\ell\mid s\), the differenced rational phase modulo \(\ell\) is a unit multiple of
\(\sum_{\nu\in\{0,1\}^k}(-1)^{k-|\nu|}(x+w\nu\cdot\mathbf h)^{-3}\).
Its poles have genuine order three at the \(2^k\) distinct positions. A linear additive twist used in completion cannot remove such a pole. The [additive Weil bound for rational functions, e.g. Kowalski, Theorem C.6.4](https://people.math.ethz.ch/~kowalski/probabilistic-number-theory.pdf) thus gives \(O_k(\sqrt\ell)\) for every completed Fourier coefficient at each prime; an Artin–Schreier difference plus a constant can only have pole orders divisible by \(\ell>3\). The CRT product bound modulo \(s\) is \(O_{k,\zeta}(\sqrt s)\), since the number of rough prime factors is bounded.

The unit cutoff at the removed primes dividing \(q_*/s\) excludes at most \(2^k\) residue classes per such prime. Expanding these finitely many cutoffs and using divisor inclusion-exclusion on \((m,w)=1\) gives \(\tau(w)O_{k,\zeta}(1)\) terms, each supported on a progression of step coprime to \(s\). On such a progression any incomplete partial sum of the arithmetic factor is \(\ll_{k,\zeta} P/\sqrt s+\sqrt s\log s\): use full periods and finite Fourier completion of the last period, with unchanged completion constants after the affine invertible change. Thus each unweighted partial sum after accounting for all unit restrictions is \(O(P^{1-c_1})\) for fixed \(c_1>0\), by \(P^\zeta<s\le P^{2-\sigma}\) and the subpower divisor bound.

For \(\phi(x)=tu/(v x^3)\), the total variation of the real differentiated phase \(\Delta_{w h_k}\cdots\Delta_{w h_1}\phi\) on the true interval is
\[
 \ll_k \frac{|tu|}{v P^3}\left(\frac{wH_0}{P}\right)^k
 \ll_{f,k}P^{1+J+\omega}\, P^{-k\gamma/2}.
\]
It is \(O(1)\) by choice of \(k\). Partial summation now costs only a fixed constant on each progression for the remaining factor \(e(\Delta_{w h_k}\cdots\Delta_{w h_1}\phi(m))\). The bad shifts in (3) use the trivial bound one, and this gives the promised uniform \(O(P^{1-\kappa})\).

To prove (1), expand the original \(H\) at (2) with the fixed factor \(e(d_0t)\). In the exceptional \(q_*\mid t\) stock, fix three actual raw roots of a true signed quartet. The last root's \(f\)-value modulo \(q_*\) is fixed; there are at most \(3^{\omega(q_*)}\) possible raw residue classes by CRT (each rough prime is large enough that the cubic is nonzero). Thus the unweighted quartet count is \(\ll n^3(1+M/q_*)\). Use \(r_4(t)\le T_4\ll_f n^2(\log(3M))^2\) to obtain
\(\sum_{q_*\mid t}r_4(t)^2\ll_f n^5P^\omega(\log(3M))^2\).
Trivially summing the phases over \(m\) costs \(P\) there. The complementary oscillatory coefficients have total mass no more than \(T\). Finally restrict the integer bank to the primes using the ordinary real \(H(d)\ge0\) pointwise. No prime exponential-sum estimate is needed.

## 2. A genuine prime-square component

Take \(q_*=\ell^2\) prime-square in the same size range, leaving \((w,\ell)=1\) and all other constraints unchanged. For \(\ell^2\nmid t\), the effective arithmetic modulus \(s\) is \(\ell\) or \(\ell^2\), with a unit coefficient. At \(s=\ell\), the previous proof applies. At \(s=\ell^2\), for each complete sum with an additive twist expand \(m=x+\ell y\) at a unit \(x\bmod\ell\) not among the shifted poles; the high digit \(y\) then has a linear phase, and its sum is zero unless the derivative of the entire twisted rational phase vanishes modulo \(\ell\). The derivative still has poles of order four, with nonzero leading coefficients for large \(\ell\), so it is not the zero rational function even after the linear twist. It can vanish at only \(O_k(1)\) values \(x\bmod\ell\). This gives a complete bound \(O_k(\ell)=O_k(\sqrt s)\), without claiming nondegenerate *quadratic* stationary points. Consequently the same integer-bank cancellation holds.

For the exceptional \(\ell^2\mid t\) mass first restrict the alphabet to \(A_{\mathrm{reg}}=\{x\in A:f'(x)\not\equiv0\bmod\ell\}\). Each specified \(f\)-residue modulo \(\ell^2\) has at most three such raw residues by one Hensel step. Hence the same exceptional-stock bound as in §1 holds for \(H_{\mathrm{reg}}\). The other roots \(A_{\mathrm{bad}}\) occupy at most two classes modulo \(\ell\), each an AP of length \(O(1+M/\ell)\). The true raw sumset version of [Hughes–Wooley, §4](https://doi.org/10.1093/imrn/rnab113) ([explicit AP argument here](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md#3-两个整数计数及八阶矩的局部上界)) charges \(T_{\mathrm{bad}}\ll_{f,\epsilon}M^\epsilon n^4(1+M/\ell)\ll M^\epsilon n^5P^{\omega/2}\), using the triangle inequality for the at most two classes. This is a bound for genuine integer equality at the original heights, not for a mod-\(\ell^2\) surrogate. At every \(d\),
\[
 H(d)\le64\left(H_{\mathrm{reg}}(d)+2\sqrt{T_{\mathrm{reg}}T_{\mathrm{bad}}}
                                      +T_{\mathrm{bad}}\right)
\]
by \((u+v)^4\le8(u^4+v^4)\) and Cauchy. Since \(T_{\mathrm{reg}},T_{\mathrm{bad}}\le T\) by positive counting, this proves the stated error for the full true \(H\) and leaves a power gap at the putative excess.

## 3. Scope and exact limiting example

One denominator \(u/v\) is fixed throughout the integer and prime scans, but its lifted actual numerator \(a_p\) moves with \(p\), usually over the entire range \(0,\dots,p^3-1\). Nothing asserts that a supplied prescribed native winner or signed central signal has this algebraic family. A genuinely common predeclared same-key PSD partition as in [the reciprocal physical note, §3](support-astra63-cross-prime-reciprocal-lag-upper.md#3-distinct-owner-classes-with-no-cardinality-penalty-when-the-actual-pair-law-permits-it) can use distinct \(u_C/v_C\)'s without a menu-count loss in the squarefree case: the low-stock bound is then required after summing the class-specific exceptional modes, not automatically inherited from a common \(q_*\). If \(q_*\) is common to all classes, that bound is immediate by coefficient domination; if it varies by class, no such sum was proved here.

The coprime decomposition of \(v\) matters. At the fifth-scale pure cube activation \(A=D\,[c n,n]\) with \(D\asymp n\), take \(u=1,v=D^3\). At each prime \(p\asymp C n\) not dividing \(D\), the genuine \(a_p\equiv \overline{D}^{\,3}\pmod {p^3}\) gives \(H_A(a_p/p^3)=H_{[c n,n]}(1/p^3)\), by integer dilation of the physical torus. This is at least a fixed fraction of the true \(T\) for \(C\) sufficiently large: every true rescaled lag is \(O(n^3)\) and the cosine is positive and bounded away from zero. When \(D\) is itself prime of size \(P\), having \(v\) be the cube \(D^3\) cannot be factored into the posited coprime factors with a near-critical large component of order \(P^{2-\sigma}\); the disallowed shared factor would leave no admissible shift length. More generally the forbidden support of true lags all divisible by a large common cube is exactly why nearly unrestricted uniform projections in the rational parameter cannot be assumed.

## 4. Nonlinear one-body tags on the same exact matched shores

The arithmetic bound in §1 works more generally for a polynomial-height **true integer numerator difference**, not only \(tu\) for one selected integer lag. In particular let \(S(X)=\sum_i f(X_i)\) and \(\beta(X)=f(X_1)+f(X_2)\) for actual positive four-root shores. Fix one common denominator \(v=wq_*\) as in the squarefree case, write \(a_m(U/v)\) for the genuine residue satisfying \(v a_m\equiv U\bmod m^3\), and let
\(U(X)=\psi_{S(X)}(\beta(X))\)
with predeclared integer polynomials \(\psi_S\) of bounded degree and polynomial-height values on the real scores. Assume that for each actual \(S\) these are nonconstant modulo every prime factor of \(q_*\); for instance all may be monic of the same fixed degree. Let \(z_X\) be any predeclared complex weights \(|z_X|\le1\). Set
\[
 G_m=\sum_S\left|\sum_{X:S(X)=S} z_X e(a_m(U(X)/v)/m^3)\right|^2 .
\]
Allowing nonprimitive lifted numerators in this definition causes no issue. On expanding \(G_m\), the original actual edge \(X,Y\) uses (2) with \(tu\) replaced by the true integer \(U(X)-U(Y)\); this exact substitution is valid by linearity of the modular lift at a fixed denominator. Its remaining weight \(z_X\overline{z_Y}\) is independent of \(m\), and its absolute value is at most one. Although individual coefficients in this expansion can be signed or complex, \(G_m\ge0\) on the real integer bank by the displayed Gram square.

The exceptional edges have \(U(X)\equiv U(Y)\bmod q_*\). For fixed \(X\), each allowed \(\beta(Y)\bmod q_*\) lies in a list of \(O_d(1)\) classes: at each prime it lies in a level set of the fixed nonconstant \(\psi_S\), and the number of rough factors is bounded. For one such class, fix the actual \(y_1\) in at most \(n\) ways; \(f(y_2)\bmod q_*\) is then specified and gives \(O_f(1+M/q_*)\) possible \(y_2\) as in §1. The complementary pair has a **true fixed integer sum of two \(f\)-values**, so has \(O_{f,\epsilon}(M^\epsilon)\) choices by the signed divisor identity on positive raw roots (the zero-factor fixed sum gives only \(O_f(1)\) possibilities). All four source roots are genuine, so there are at most \(n^4\) of them. Consequently the exceptional edges cost \(O_{f,d,\epsilon}(M^\epsilon n^5P^\omega)\). The exact phase expansion and Gram positivity therefore give
\[
                   \sum_{\substack{p\sim P\\p\nmid v}}G_p
             \ll_{f,d,J,\epsilon} P M^\epsilon n^5P^\omega+P^{1-\kappa}T.
\]
This permits genuinely nonlinear **one-shore** parameters and arbitrary fixed real phases inside the weights, without equal owner keys or a count of realized tag values. It does not permit an arbitrary pair-dependent tag whose edge transform no longer has a Gram-square identity.

If an old prime \(p_0\asymp P_0\) is fixed and one retains the old original \(\beta_{12}(X)\bmod p_0\) mark, refine the outside Gram sum by that mark. Keep \(v,\psi_S\) fixed before the choice of \(p_0\). At each old prime the exact \(\beta_{12}(X)=\beta_{12}(Y)\) mass is always at most \(T_4^2\). Every other true exceptional edge counted above is eligible at only \(O_f(1)\) old primes by divisors of its nonzero actual marked difference. Hence at a typical old prime the exceptional mass is
\(O(M^\epsilon(n^4+n^5P^\omega/P_0))\) with arbitrary fixed small additional subpower slack. Its true full marked mass \(W_{p_0}\ge T/p_0\); the corollary bounds the **same** old marked \(G_p\) across genuine fresh prime lifts by \(P\) times that exceptional count plus \(P^{1-\kappa}W_{p_0}\). For \(P_0\asymp n^{1+\beta}\), \(\beta,\omega<\delta\) at \(T\ge n^{5+\delta}\), both errors are power-small relative to \(P W_{p_0}\). The weight may depend on the now fixed old prime but not on a new denominator. No such supply of strong nonlinear tagged signals at the indicated new lifts is proved.

[Finite GitHub Actions regression](https://github.com/Su-long-ai/math/actions/runs/48989512608/job/150680570823): exact CRT conductor identities were checked at five combinations; the actual prime-square completion at ℓ=41 agrees with the linear high-digit stationary filtering to within \(6.73\cdot10^{-14}\). Three original-real (H) scans with 4,555 actual lag values each match the reciprocal phase expansion to within \(4.66\cdot10^{-10}\). These are finite identities, not a numerical measure of the asymptotic saving.
