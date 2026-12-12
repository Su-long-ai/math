# A true native-prime raw-residue anti-menu

**PROVED for the original scalar stock, with no near-six or small-doubling hypothesis for the small-menu conclusion.** A raw residue modulo \(p\asymp n\) normally conceals \(n\)-scale many different integer lifts at the critical height. Nevertheless, the genuine scalar excess cannot concentrate on a small menu of such residues, even when the menu reads *all four true source roots and the prime*. In particular this prices an early menu of two secant readings whenever the existing native residue decoder applies. There is no assertion that this captures the whole scalar stock. The unrestricted eighth estimate remains **OPEN**.

Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(T=\int_{\mathbb T}|\sum_{x\in X}e(\theta f(x))|^8\). Set \(A_c(s)\) equal to the number of ordered genuine four-root shores with true score sum \(c\) and true raw sum \(s\), and define
\[
 q_c=\sum_s A_c(s),\qquad T=\sum_c q_c^2,\qquad
 J_2=\sum_{c,s}A_c(s)^2 .
\]
Balanced signed shores work by reversing the roles of the corresponding variables, or by using the same Fourier absolute-value identities below. The [critical-height Lai–Wu v2 specialization](https://github.com/Su-long-ai/math/blob/c7797c6bf9a43aa39f5c95e97d3150c83da9bbf1/checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md#1-an-indicator-bound-at-the-projects-critical-density) gives \(J_2\le n^{49/10+o(1)}\) for \(M=n^{2+o(1)}\). We do not use that estimate before the modular argument.

## 1. Apply the large sieve to the true score fibres

For a prime \(p\), write \(v_{c,r}=\sum_{s\equiv r\bmod p}A_c(s)\) and
\[
 V_p=\sum_c\sum_{r\bmod p}(v_{c,r}-q_c/p)^2
     =\frac1p\sum_{a=1}^{p-1}\sum_c\left|\sum_s A_c(s)e(as/p)\right|^2.       \tag{1}
\]
This is Parseval on the raw residue, preserving exact equality of the score \(c\) and every true physical lift. For primes \(p\asymp P\), the reduced fractions \(a/p\) are separated on \(\mathbb T\) by \(\gg P^{-2}\). Apply the [Montgomery–Vaughan large sieve, Theorem 1](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf) separately at each \(c\) on the actual support \(|s|\le4M\), and sum. We get
\[
 \sum_{p\asymp P}\sum_{a\ne0\bmod p}\sum_c|\widehat A_c(a/p)|^2
       \ll (M+P^2)J_2 .
\]
Thus for almost every prime in a fixed polynomial-size dyad \(P\asymp n^\beta\) with \(\beta>0\),
\[
                         V_p\le n^{o(1)}(M+P^2)J_2/P^2 .                  \tag{2}
\]
For example one can use a fixed extra power of \(\log n\) for the Markov threshold. All assertions about a typical prime bank below allow that exceptional set. There is no assumption that sources and targets are independent *before* conditioning on their actual common score.

The same proof works at \(p^h\) with \(M+P^{2h}\) and denominator \(P^{h+1}\) in (2), since every nonzero \(a/p^h\) reduces to one of the \(h\) primitive levels. The exponent-optimal use of the prime-level estimate at this raw height is \(P\asymp n\); the prime-power variant is not an improvement there.

## 2. The early adaptive menu and two native secants

For each actual source shore \(x\), allow an entirely arbitrary set \(\mathcal R_{x,p}\subset\mathbb F_p\) of at most \(J\) target raw residues, chosen after reading all four source roots and \(p\), but not the target itself. Conditioned on true score \(c\), the target is uniformly distributed over the \(q_c\) shores. Thus the average contribution of these menus is at most
\[
 \boxed{\quad \#\{\text{captured genuine octets}\}
         \le (J/p)T+\sqrt{J T V_p}.\quad}                                  \tag{3}
\]
Indeed, for each source of score \(c\) the number of targets in the menu is at most \(Jq_c/p+\sqrt{J}\,\|(v_{c,r}-q_c/p)_r\|_2\). Sum over the \(q_c\) sources of that score and use Cauchy in \(c\). This does not need independence of the menu from the prime. It even permits the menu to vary between two equal-score source shores with the same own raw residue.

At critical height and at an original prime \(p\asymp n\), if \(T\ge n^{5+\delta-o(1)}\) with fixed \(\delta\ge0\), the captured fraction is at most
\[
                     J/p + \sqrt J\, n^{-1/20-\delta/2+o(1)} .             \tag{4}
\]
In particular the share is power-small for \(J\le n^{\min(1,\delta+1/10)-\epsilon}\) with fixed slack. It also prices any positive subroster by the same absolute bound; if its mass is \(T n^{-o(1)}\), the relative saving persists. This is stronger than just pricing a menu of *exact integer raw sums*, because one modular residue can include many genuine integer lifts.

For the [same-native two-secant decoder](https://github.com/Su-long-ai/math/blob/9f58291f/checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md), on its already validated gate after fixing the source and the two genuine labels there are at most 36 target **residue** quadruples. Any early menu of \(J\) such ordered label pairs therefore predicts at most \(36J\) target raw residues in (3). This implication requires neither uniqueness of lifting to integers nor that the two labels differ numerically; it applies only on the branch where the decoder’s stated hypotheses hold. In particular no \(\ n^{o(1)}\)-sized early menu of paired labels can account for a subpower share of the complete original \(n^{5+\delta}\) stock on almost any native prime at this scale. It does not show that the hypothetical excess *would have to admit* such a menu, and does not cover a marked stock whose mass is already power-small relative to \(T\). No use is made of independently resampled secants. In the native single-binary-match construction a fixed prime often supplies only \(W_*asymp T/p\) accepted records. Bound \(3\) on the complete stock is not a power-saving relative to such a \(W_*\); retaining that old prime’s extra binary-score match in the large-sieve variance is a distinct missing estimate.

For fixed integer coefficients \(\lambda_1,\ldots,\lambda_4\) the same conclusion holds for the target label \(s=\sum_i \lambda_i y_i\), with \(J_2\) in (2) replaced by
\[
 J_\lambda\le J_2^{k/4}T^{1-k/4},\qquad
             k=\#\{i:\lambda_i\ne0\}.
\]
In fact this joint energy is the integral of \(\prod_i |F(\theta,\lambda_i\phi)|^2\) on \(\mathbb T^2\), where \(F(\theta,\phi)=\sum_x e(\theta f(x)+\phi x)\). Apply four-factor Hölder; each nonzero integer dilation preserves Haar on the second torus, and each zero term uses \(T\). The true range remains \(O_\lambda(M)\), and finitely many such fixed coefficient vectors are simultaneous. There is no claim for a prime- and source-dependent **direction** \(\lambda\), only for a source-dependent menu of residues of a fixed direction.

## 3. Absolute mixing and the proper stock

For raw sum **difference** residue \(\ell\), positivity before taking Fourier coefficients gives the exact uniform estimate
\[
 \left|\#\{\text{genuine octets with raw difference }\ell\bmod p\}-T/p\right|
              \le V_p,\qquad\ell\in\mathbb F_p .                           \tag{5}
\]
This follows by expanding (1) with \(e(-a\ell/p)\). Also, with the actual source-score law \(q_c^2/T\), the squared \(\ell^2\)-distance of the normalized target histogram from uniform averages to exactly \(V_p/T\). Its average total variation is at most \(\tfrac12\sqrt{pV_p/T}\). Thus in the near-six range \(T\ge n^{59/10+\eta}\), at \(p\asymp n\) the pointwise error relative to \(T/p\) and the average total variation are both power-small. Only this stronger full-mixing version has the near-six threshold.

For completeness (5) with the same typical-prime error and \(T_{\rm proper}\) in place of \(T\) is also true for the stock of eight mutually distinct actual roots. Assign each root independently a uniform colour in \(\{1,\ldots,8\}\); count only occurrences matching their specified position colours. Each proper octet survives with probability \(8^{-8}\), no repeated root survives, and the surviving true common score \(c\) still pairs one actual source with one actual target shore. For each fixed colouring use separate Fourier polynomials \(A_c,B_c\) for the shores. The total absolute nonzero frequency mass summed over \(p,a,c\) is bounded by Cauchy by \(\ll (M+P^2)J_2\), since each shore uses a subset of the original genuine words. Average this inequality over the colours and multiply by \(8^8\); the resulting estimate holds at the same absolute scale for all but a vanishing fraction of \(p\). This step is needed because merely subtracting the entire \(O(n^{5+o(1)})\) repeated stock would not give a uniform relative error on one raw residue.

The same mixed-shore proof applies to pre-prime fixed shore filters or signed/complex product weights of modulus at most one, using their actual joint raw-score fibre energies on the two shores in the Cauchy bound. If a different prior prime was used to fix the two shore filters, the method may choose a new prime afterwards; it does not justify adapting those filters separately at every prime of the large-sieve sum.

[Finite regression](../experiments/astra63_conservative_native_scatter.py) exercises the exact residue variance, truly proper raw-difference histogram, arbitrary owner-adaptive residue menus and zero/nonzero coefficients in the weighted direction. It checks algebraic identities and the bounds on the genuine finite stock, not the asymptotic large sieve.
