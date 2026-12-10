# Independent audit: unmasked native square-power Haar Gram and a pure Eisenstein extension

**The unrestricted cubic eighth moment is open.** The estimate here is for simultaneous dilations of the original score polynomial, on the actual scalar circle and with the actual nonzero physical chord multiplicities. No degrees or cofactor depths are preclipped. It gives an absolute exceptional-prime bound on the same original \(\Omega\), not a joint positive lower for an old finite-field phase.

Let \(f\) be a fixed cubic on the true integer alphabet \(A\), \(n=|A|\), of physical height \(M\le n^{C_0}\). Put \(r_d=\#\{(x,y)\in A^2:f(x)-f(y)=d\}\), \(Z=|F|^2-r_0\), \(r_0\ll n\) and \(r_d\ll L=M^{o(1)}\) for \(d\ne0\) by the actual cubic divisor factorization. In the formulas the bank can include all primes for which the relevant frequency support is nonempty, or any finite subset.

## 1. Unmasked, per-prime adaptive even powers

For each prime \(p\), independently choose any \(h_p\ge1\) and put \(P_p=p^{2h_p}\) and
\[
                         a_s=\sum_p r_{P_p s},\qquad s\ne0 .
\]
One has \(\|a\|_1\ll Ln^2,\ \|a\|_2\ll Ln\), with \(L\) uniform in the adaptive exponents. The first estimate follows by summing true nonzero chords and charging the divisor count of their actual nonzero score. For the second depress the cubic to \(f(x)=x^3+\kappa x\). The integral fixed affine change multiplies all differences by the same fixed \(27a_3^2\), so the general fixed-cubic score equation simply replaces \(s\) by the corresponding integer multiple; it can be bounded upstairs without a prime exception.

In the depressed chart write \(j=x-y,\ X=x+y,\ W=x^2+xy+y^2+\kappa\), so \(jW=P_p s\). Isolate the at most two fixed exceptional gaps \(j^2+4\kappa=0\). Their total marked nonzero mass over all \(s,p\) is \(Ln\), since each such gap has at most \(n\) actual pairs and each pair's actual nonzero score has \(L\) prime divisors. This part may be large at one \(s\): for \(f(x)=x^3-x\) and the true \(x=p+1,\ y=p-1\), \(j=2\) and \(d=6p^2\). Thus the fixed-gap deletion in the **proof of the unmasked norm**, not in the actual stock, is essential.

Similarly separate any actual integer root of \(f'\) (finitely many): its incident nonzero chords give \(Ln\) total marked mass. If \(p\mid j,W\), both physical roots have \(p\mid f'\) by reducing the exact integral chord quotient modulo \(p\) at \(x\equiv y\). After excluding the finitely many actual critical roots, let \(n_p=\#\{x\in A: f'(x)\ne0,\ p\mid f'(x)\}\); \(\sum_p n_p\ll Ln\) by divisors of these genuine fixed nonzero integers. At fixed \(p\), the bad vector has \(\ell^1\le n_p^2\), pointwise bound \(L\) from true nonzero score fibres, and hence \(\ell^2\ll L n_p\). Minkowski across \(p\) pays this entire unmasked branch by \(Ln\), not merely its average.

For the remaining terms with \(s\ne0\), if \(p\mid j\) and \(p\nmid W\), then \(P_p\mid j\) and \(W\mid s\); fix the divisor \(W\), take the true Eisenstein norm fibre for \(x,y\), and the actual prime \(p\) is read from \(d/s=P_p\). If \(p\nmid j\), \(j\mid s\) and
\[
                  3X^2-4(s/j)(p^{h_p})^2=-j^2-4\kappa\ne0.
\]
Fix \(j\), then use the polynomial-height quadratic norm (split divisor or Pell/imaginary norm) uniformly in its true coefficients. The second coordinate \(p^{h_p}\le M^{O(1)}\) for actual solutions, and determines its prime base even when \(h_p\) varies. Each \(s\) thus has at most \(L\) regular true terms, so \(\|a^{\rm reg}\|_2^2\le L\|a^{\rm reg}\|_1\ll Ln^2\). Combining all parts proves the claim.

## 2. Exact Gram, maximum over real phase origins, and exceptional primes

For distinct \(p,q\) the Gram kernel follows exactly from Haar on the integer frequencies and \(\gcd(P_p,P_q)=1\):
\[
 \langle Z(P_p\cdot),Z(P_q\cdot)\rangle
             =\sum_{s\ne0} r_{P_q s}r_{P_p s}\ge0.
\]
The sum of all offdiagonal entries is at most \(\|a\|_2^2\), while the diagonal is \(\sum_{d\ne0}r_d^2\ll Ln^2\). Consequently the absolute row bound gives, for arbitrary complex coefficients \(b_p\),
\[
        \left\|\sum_p b_p Z(P_p\cdot)\right\|_2^2
                                 \ll L n^2\sum_p|b_p|^2.             \tag{1}
\]
Moreover each prime may take any individually selected circle translate \(\rho_p\) and any individually selected raw-root weights \(|u_p(x)|\le1\) on the genuine \(A\). Replace \(Z(P_p\theta)\) by the nonzero-score part of
\[
                  \left|\sum_x u_p(x)e(f(x)(P_p\theta+\rho_p))\right|^2 .
\]
Its nonzero score coefficients before dilation are bounded entrywise in modulus by \(r_d\). Thus both its diagonal norm and its absolute cross-prime Gram are bounded by the same unmasked envelope; no additional term, and no positivity of these weighted coefficients, is required.

For any fixed measurable \(\Omega\) of measure \(\mu>0\), Bessel from (1) gives
\[
                \sum_p|\mathbb E_\Omega Z(P_p\theta)|^2
                                      \ll \frac{Ln^2}{\mu}.          \tag{2}
\]
Finite restrictions and choice of a near-maximizer per prime show that this also bounds the sum of individual suprema of the squared absolute means over **all** allowed \(h_p,\rho_p,u_p\). In particular no logarithmic loss from the number of powers is needed. On a dominant original band with \(T\asymp_L\mu V^8\), the number of primes at which one of these absolute means can be at least \(\varepsilon V^2\) is \(\ll L\varepsilon^{-2} n^2 V^4/T\le L\varepsilon^{-2} n^{1-\delta}\) when \(T=n^{5+\delta}\). This is an *absolute exceptional-prime* statement; the observed mean is a true dilation reading \(\sum_d r_d c_{P_p d}\), not the Fourier mass sum \(\sum_{P_p\mid t}|c_t|^2\). It does not require a sign assumption on the original band. When \(V^2\gg n\), it also restricts actual high second mass for independently translated native dilates, rather than just their zero-score-subtracted part.


**Novelty boundary: bare Bessel is considerably easier.** In fact (1) and (2) with their \(Ln^2\) constant alone hold simultaneously over **all pairs \((p,e)\), \(e\ge1\)**, including nonpure and odd exponents, by exact frequency multiplicity. Let \(D=\max\{1,|d|:r_d\ne0\}=M^{O(1)}\). If a nonzero output frequency \(u=p^e d=q^k d'\) has two different prime bases, then \(p^e\mid d'\) and \(q^k\mid d\), hence \(|u|\le D^2\), and there are at most \(O(\log(2D))\) possible prime-power labels by divisors of \(u\). Otherwise there is only one prime base \(p\), with at most \(1+\log_p D\) possible exponents since the actual nonzero \(d=u/p^e\) lies in the original score box. Apply Cauchy in each actual output Fourier fibre and sum. This also handles all per-prime/unit raw weights and translated phases above. The substantive arithmetic distinction of §1 is the **total ordered offdiagonal Gram sum** \(\sum_{p\ne q}K_{p,q}\ll Ln^2\) for one chosen allowed exponent per prime; mere bounded overlap does not imply this. For instance a formal coefficient support of the scores \(\{\pm p^2:p\text{ in a bank of }N\text{ primes}\}\), with unit multiplicity, has \(O(N)\) score energy and an offdiagonal Gram total of order \(N^2\). This is a comparison of the two abstract bounds, not an example of actual cubic chords. On genuine inputs the total bound gives power-small average offdiagonal row on a large bank, and after discarding few high-row-mass primes it gives a near-diagonal Gram rather than only an upper norm.

## 3. Pure cube rays and a saturated Eisenstein equation

For pure cubes this also holds when each prime chooses \(P_p=p^{3h_p}\), \(h_p\ge1\), uniformly even if \(h_p\) varies. Bad pairs with \(p\mid x\) satisfy \(p\mid y\); with \(n_p\) counting nonzero actual roots divisible by \(p\), each bad part has \(\ell^2\ll L n_p\) and \(\sum_p n_p\le Ln\). If \(0\in A\), its incident pairs add no nonzero term when \(n_p=0\), and otherwise may be included in \(n_p+1\le2n_p\). On the other branch \(x^3-y^3=s(p^{h_p})^3\) is a genuine primitive diagonal cubic. [Heath–Brown, Theorem 1.3](https://arxiv.org/pdf/2601.07817) bounds its actual signed lattice triples by \(L\) for each \(s\), uniformly in the coefficients, and its third coordinate determines the actual prime base. This extends the unmasked Bessel estimate to such rays, including a per-prime choice from the union of even powers and these pure cubic powers.

An independent elementary norm argument in fact also covers **every fixed \(b\ge2\)** for pure cubes (or a fixed finite menu of such exponents). We provide it separately since uniformity when \(b\) itself grows through arbitrary integers does **not** follow from the binary-form step. Pay \(p=2,3\) separately by their individual \(\ell^2\) bounds and peel the same \(p\mid x,y\) part. If \(p\mid j\) on the remaining pairs then \(W\equiv3x^2\not\equiv0\pmod p\), so \(p^b\mid j\) and the earlier norm argument applies. Otherwise first fix one of the \(L\) divisors \(j\mid s\). Put \(C=12(s/j)>0\) and
\[
 U=3X+j\sqrt{-3}\in\mathbb Z[\omega],\qquad
 \omega=(-1+\sqrt{-3})/2,\qquad N(U)=Cp^b .
\]
Primes dividing \(C\) contribute at most \(L\) actual choices for this fixed \(s,j\), since \(W=(s/j)p^b\) then specifies a quadratic in the actual \(X\). Otherwise \(p\nmid 2j\sqrt{-3}\), so \(U\) and its conjugate share no ideal factor over \(p\). The prime \(p\) must split, and \((U)=\mathfrak a\mathfrak p^b\) with \(\mathfrak a\) an ideal of norm \(C\), only \(L\) choices. The fixed Eisenstein PID supplies generators \(\alpha,\gamma=u+v\omega\) of \(\mathfrak a,\mathfrak p\) respectively; absorb one of its finitely many units into \(\alpha\). We have \(U=\alpha\gamma^b\), \(N(\gamma)=p\); all coefficients have polynomial height. The coefficient of \(\omega\) now gives a binary homogeneous integer equation
\[
                           [\omega](\alpha(u+v\omega)^b)=2j\ne0.     \tag{3}
\]
This form has \(b\) distinct linear factors over \(\mathbb C\): up to a nonzero constant it is \(\alpha Z^b-\bar\alpha W^b\), where \(Z=u+v\omega\), \(W=u+v\bar\omega\) are independent linear forms. This is important; a generic binary homogeneous equation with only one repeated linear factor would not give the bound.

For clarity, the required uniform fixed-degree count in (3) follows already from a physical-height norm argument. Factor the polynomial integrally, primitive factors of bounded degree and polynomial coefficient height (e.g. the usual one-variable Mahler bound after dehomogenizing). If it splits completely, two distinct linear factors divide the fixed nonzero integer \(2j\), and their two integer values determine \((u,v)\). Otherwise choose a nonlinear irreducible homogeneous factor \(Q\), of degree \(d\), with nonzero leading coefficient \(a_0\). Its actual value divides \(2j\). If \(\eta_0\) is a root of \(Q(X,1)\), then \(a_0\eta_0\) is integral and \(N(a_0 u-a_0\eta_0 v)=a_0^{d-1}Q(u,v)\ne0\). For each possible norm the principal ideal divides the rational ideal of that norm, giving \(L\) ideal divisors. At a fixed ideal, ratios are units, and the absolute logarithms at all conjugates are \(O_b(\log M)\) since all conjugates are polynomial height and the norms are nonzero integers. In bounded degree, Northcott gives a uniform positive lower bound for the height of a non-torsion unit; the log vectors are uniformly separated modulo the bounded torsion group. Box packing gives \(L\) generators, and \(a_0\eta_0\notin\mathbb Q\) makes \((u,v)\) unique for each. This proves \(L\) actual choices in (3) without a varying-field class group assumption. Hence \(p=N(\gamma)\), then \(X,x,y\), all have only \(L\) possibilities for fixed \(s\), and the pure fixed-power Gram/Bessel argument is complete. For a nonpure \(\kappa\) the analogous quadratic field generally moves with \(j\); a PID or moving odd-class-torsion bound cannot be inserted there for free.


**Polynomial-prime scope.** On a true bank \(p\ge n^\alpha\) with fixed \(\alpha>0\), arbitrary adaptive exponents \(b(p)\ge2\) in the pure case are effectively a fixed menu for the total offdiagonal bound: any nonzero collision with a different prime requires \(p^{b(p)}\mid d'\) for a true nonzero score \(d'\) of polynomial height. Therefore \(b(p)=O(C_0/\alpha)\) wherever that prime contributes to the offdiagonal sum. Larger exponents have zero offdiagonal contribution and only the original diagonal. In the nonpure critical-height case \(M=n^{2+o(1)}\) and \(p=n^{1+\beta+o(1)}\), all active exponents \(b\ge4\) are automatically in the already paid branch \(p\mid j,W\): otherwise \(p^b\) would divide either a true raw gap of size \(O(M)\) or a true quadratic cofactor of size \(O(M^2)\), too small. Only regular odd exponent \(3\) remains; if \(\beta>1/3\), it too is automatically derivative-critical and hence paid. This does **not** settle the nonpure regular depth-three bank at smaller \(\beta\).

## Verified actual regression

[GitHub Actions 48559573317](https://github.com/Su-long-ai/math/actions/runs/48559573317), job 149197942449 at [5ea9fb30](https://github.com/Su-long-ai/math/commit/5ea9fb30888447f10de9174aec8a2bcb9b73281f), passed. It exercised five actual pure/nonpure alphabets, 280 exact offdiagonal Gram comparisons (94 nonzero), 56 negative-\(\kappa\) fixed-gap assignments, 764 simultaneous derivative incidences, and 262 true pure Heath–Brown ray assignments; exact complex outer coefficients and an actual real-band second-mass/Bessel calculation agreed. Independently, 30 true signed pure chords of exact depth \(b=2,3,4,5,7\) reconstructed the native prime and fixed nonzero coefficient in (3), with exact Eisenstein arithmetic. The counts verify the algebra and actual source, not the asymptotic norm/Thue savings.
