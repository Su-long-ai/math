# All homogeneous norm pairs are cheap in a shared-root three-colour fan

This strengthens [the three-native-prime strip](support-triangular-strip-and-physical-gap-primitivity.md) on the same affine-height extremal source. For the non-pure case the conclusion requires the **shared one actual endpoint** fan. For the pure case it works for any fan on the three native marks after asking for absolute-score injectivity. A hypothetical large fan thus cannot consume its residual freedom by keeping even one of the three physical norm pairs homogeneous on a power-size portion. The nonhomogeneous rows and the main estimate remain **OPEN**.

Let \(P(X)=AX^3+BX^2+CX+E\), put \(\kappa=9AC-3B^2\), and use the signed original physical gaps \(g_i=x_i-y_i\) and the centered sums \(Z_i=3A(x_i+y_i)+2B\). Write \(v_i=P(x_i)-P(y_i)\), with \(v_i-v_j=t_{ij}\ne0\) fixed along the true strip. All three pairs have genuine native primes. Nonzero gaps divide their true scores and are macroscopic on the trimmed strip; all their pairwise gcds are \(\le n^\theta\) for any small fixed threshold \(\theta\) chosen as in the predecessor. On a common sector the three \(Z_i\)'s are nonzero and of one sign. The exact identity is
\[
36A v_i=g_i(3Z_i^2+9A^2g_i^2+4\kappa).
\]
A pair is homogeneous when \(N_{ij}=g_iZ_i^2-g_jZ_j^2=0\).

## 1. A square-root pitch for original integer roots when \(\kappa\ne0\)

For any fixed integer \(C_0\) and any modulus \(m\), the solutions of \(P(x)\equiv C_0\bmod m\) are covered by at most \(3^{\omega(m)}\) residue classes of a common pitch \(Q\) satisfying
\[
 Q\ge \frac{m^{1/2}}{\gcd(m^2,|\kappa|)^{1/4}}
     \ge \left(\frac{m}{\gcd(m,|\kappa|)}\right)^{1/2}.   \tag{1}
\]
This is uniform in the original coefficients and includes primes dividing the leading coefficient. In particular it is not the coarse cube-root pitch.

Proof. For \(p^e\parallel m\) put \(a_p=v_p(A)\), \(d_p=v_p(3)\), and \(k_p=v_p(\kappa)\). The standard depression \(z=3Ax+B\), \(f(z)=z^3+\kappa z\) gives a monic cubic congruence at depth \(E_p=e+2a_p+3d_p\), since \(f(3Ax+B)=27A^2P(x)+\text{constant}\). Its three p-adic roots \(\gamma_i\) are integral over \(\mathbb Z_p\) (allow a finite splitting extension and use \(v_p(p)=1\)). At a solution \(z\) the sum of the three valuations \(v_p(z-\gamma_i)\) is at least \(E_p\). At least one is \(\le d_p+k_p/2\). Otherwise \(\sum_i\gamma_i=0\) implies \(v_p(z)>k_p/2\), and then all \(v_p(\gamma_i)>k_p/2\) would contradict \(\sum_{i<j}\gamma_i\gamma_j=\kappa\). So another distance has valuation at least \((E_p-d_p-k_p/2)/2\). The actual integer \(z\)'s close to any one algebraic root lie in one residue class at that depth, by the ultrametric triangle inequality and integrality of \(v_p(z-z')\) for integers. Passing from \(z\) back to the original \(x\) subtracts \(a_p+d_p\), leaving the original pitch
\[
              p^{\max(0,\lceil e/2-k_p/4\rceil)} .
\]
If a target equals an exact root, the valuation sum is interpreted with infinity and the same argument works. Multiply by CRT. The cancellation is why a numerically large \(A\) causes no additional formal loss.

For the strip we can assume \(\gcd(g_i,\kappa)\le n^\theta\) for all three physical original gaps. A large gcd implies that one nonzero true score is divisible by a large divisor \(s\) of the **fixed** integer \(|\kappa|\). Those divisors are a subpower menu. By the [affine fixed-modulus bound (4)](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes), the mixed true count for that one marked chord is at most \(\|U_s\|_4 T^{3/4}\ll Tn^{-c}\) whenever \(s\ge n^\theta\). This is by nonnegative coefficient enlargement of all actual chords, followed by Hölder; it does not rely on pointwise signed deletion. Summing the subpower divisor menu and using the [dyadic third-face transfer](support-triangular-strip-and-physical-gap-primitivity.md#1-transfer-through-a-dyadic-true-level-not-by-dropping-its-multiplier) makes this additional trim legitimate.

## 2. One shared endpoint suffices to eliminate either kind of homogeneous pair

The elementary zero-norm factorization
\[
36A t_{ij}=(g_i-g_j)\{9A^2(g_i^2+g_i g_j+g_j^2)+4\kappa\}\ne0
\]
confines \((g_i,g_j)\) to divisor-many choices: choose its signed first factor and then solve a fixed nonconstant quadratic. If the pair uses the anchored column, knowing its original gap and the common true endpoint fixes that chord and hence the row's exact shift, so all those rows cost \(n^{o(1)}\).

The two unanchored columns are the only remaining case. Fix their gap pair, and write \(g_1=e u_1^2,\ g_2=e u_2^2\) with the same signed squarefree \(e\ne0\) and \(u_i>0\). Put \(L=\operatorname{lcm}(u_1,u_2)\). For all rows of the fixed gap pair,
\[
 W=u_1 Z_1=u_2 Z_2\in L\mathbb Z.
\]
Relative to any one reference actual row, \(W-W_* \in 3A L\mathbb Z\), because the differences of original centered sums have removed the fixed term \(2B\). Write \(W_*=L j_*\), \(W-W_*=3AL j\). Subtraction of the two rows' actual common scores gives
\[
4(v_0-v_{0,*})=e L^2 j(2j_*+3A j).
\]
Thus the shared endpoint's movable original root \(x\) has \(P(x)\equiv P(x_*)\bmod m\) with
\[
               m=\frac{|e|L^2}{\gcd(4,|e|L^2)}
                  \asymp \operatorname{lcm}(|g_1|,|g_2|).
\]
This congruence is fixed **per true gap pair** and does not cost any leading-coefficient factor. The long gaps and pairwise gcd bound give \(m\gg M^{2-2\epsilon_1}n^{-\theta}\). Also
\(\gcd(m,\kappa)\le\gcd(g_1,\kappa)\gcd(g_2,\kappa)\le n^{2\theta}\).
Apply (1). There are at most \(n^{o(1)}(1+M^{\epsilon_1}n^{3\theta/2})\) possible original \(x\)'s, and hence row scores, per gap pair. With the fixed exponents chosen sufficiently small relative to the fan's power surplus, all such homogeneous rows are negligible. This works for moving polynomial-height nonzero \(\kappa\).

## 3. Pure cubes: the native primes alone exclude every homogeneous pair

When \(\kappa=0\), use the integral depressed root coordinate, in which the true score is a fixed nonzero multiple of a cube difference. Discard from the large-prime banks the finitely many denominator primes for that scaling as usual. For each native bank enforce injectivity of **absolute residues** of these root scores in the original source, in addition to the already used score/derivative conditions. This has the same cost as ordinary injectivity: for each actual root and each other original actual root, the exact difference and sum of their centered scores are nonzero on the same-sign injective piece and have only boundedly many prime divisors in a polynomial bank. Thus each true root loses \(O(n)\) primes and the co-binning/native selection proceeds unchanged.

For the pair \(i,j\), let its actual native prime be \(p\). If their gap is zero modulo \(p\), the actual chosen support has a forbidden same-score pair inside that chord, so both gaps are units. Homogeneous norm and \(p\mid t_{ij}\) imply, in the depressed cube coordinates,
\[
g_i^3=g_j^3,\qquad g_i Z_i^2=g_j Z_j^2\pmod p
\]
(where these \(g,Z\) denote the common-rescaled gap and centered sums). Hence \(g_i=\zeta g_j\) and \(Z_i=\pm\zeta Z_j\), with \(\zeta^3=1\). The two endpoints in one chord are therefore the \(\zeta\)-multiples in the same order, or minus those multiples in the opposite order, of the other chord's endpoints modulo \(p\). Their respective cubed scores agree up to sign. This contradicts absolute-score injection on the four distinct true roots. Both split and inert primes work.

For \(\kappa\not\equiv0\bmod p\) the same argument only disposes of \(g_i=g_j\) modulo \(p\); the other branch is \(g_i^2+g_i g_j+g_j^2+4\kappa=0\) in monic depressed units. It is a genuine local branch, not ruled out by ordinary derivative or absolute-score injectivity: with \(g_j=g,\ g_i=u^2g,\ Z_i=Z_j/u\) it is \(g^2(u^4+u^2+1)=-4\kappa\). Over sufficiently large finite fields with \(\kappa\ne0\) the square-class condition has \(\gg p\) \(u,g\) choices by the [quadratic-character bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) (the fourth-degree polynomial is squarefree for characteristic \(>3\)). Avoid \(u^2=1\); then \(u^3\ne\pm1\), so forbidden cross coincidences of absolute cube-plus-linear scores or of derivatives are nonzero polynomial conditions in \(Z_j\), as are the within-chord coincidences and zero scores. Thus the shared-root Archimedean/large-composite argument in §2 genuinely adds information.

[Exact regression](../experiments/check_support_shared_root_zero_norm.js) checks the root pitch even for cubic coefficients divisible by the tested prime, the two zero-norm column congruence, and the pure/non-pure finite-field distinction with injective derivatives and nonzero absolute scores. These are exact finite checks, not the basis of the asymptotic cuts.
