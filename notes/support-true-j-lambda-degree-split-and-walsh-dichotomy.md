# Fixed true $t$: high-degree and multipole cuts for numerical $(J,\Lambda)$

**Proved.** For the actual old physical quartet at one fixed true scalar level $t$, the legacy one-endpoint moment-plane lemma does not automatically give an $n$-scale bound on $(J,\Lambda)$ predictions. Nevertheless all components of degree at least eight can be removed at the **degree-growing Walsh cost** $M^\varepsilon(D\sqrt M+D^2)$ for a degree-$D$ prediction, regardless of its coefficient height. At critical $M\asymp n^2$ and $D\le n$ this is $O(DnM^\varepsilon)$. Many low-degree components are also payable, including rational two-pole conics. The remaining low-degree one-pole and positive-genus charts are not asserted thin.

Here $f(X)=X^3+\kappa X$ with fixed integer $\kappa$ after integral depression, $A$ is any $n$-element actual root set of height $M$, and
\[
\begin{split}
 J&=f(a)+f(b),\qquad t=f(a)+f(b)-f(c)-f(d),\\
 L&=a+b-c-d,\qquad U=a^2+b^2-c^2-d^2,\qquad
 \Lambda=(L^2+2\kappa)^2+3U^2.
\end{split}
\]
We count real four-distinct-root rows. For $t\ne0$, rows with repetitions have separate $O(nM^\varepsilon)$ cost: cancellation of a common upper/lower root leaves one fixed nonzero difference, or a same-side double root is first fixed at cost $n$ and determines a binary pair score on the opposite side. The opposite-score-zero cases here occur at only finitely many values of the exposed repeated root and cost at most $O(n)$ each. For fixed $(t,\Lambda)$ the [absolute private moment readout](support-native-absolute-j-cross-readout.md) gives $M^\varepsilon$ true rows, whether or not $J$ is additionally known and without nonzero upper/lower pair-score assumptions. Indeed fixed $\Lambda$ gives subpower $(L,U)$ by the Eisenstein norm, and $T=t-\kappa L$ fixes the third ordinary moment. This counting fibre does not require $\kappa\ne0$; only an inference from $j$ would.

## 1. Large degree, uniformly in the degree of the Walsh polynomial

Let $F(J,\Lambda)\ne0$ be an arbitrarily supplied rational polynomial of degree $D$, and factor its reduced zero set. A $\mathbb Q$-irreducible factor $G$ that is not geometrically integral contributes at most $(\deg G)^2$ rational points, by Bézout between two distinct absolute components: any rational point of $G$ lies on the Galois conjugates of its component. Sum these costs to at most $D^2$, before true lift.

On each geometrically integral component of degree $d$, use [Binyamini–Cluckers–Novikov, *Bounds for rational points on algebraic curves, optimal in the degree, and dimension growth*, Theorem 2, (27)](https://arxiv.org/pdf/2302.04209#page=7), the **affine integer** bound
\[
 O(d^2 H^{1/d}(\log H)^C),
\]
with absolute degree dependence in the plane. This is not the exponent $2/d$ for projective or general rational points. The real labels are integral with $|J|\ll M^3$ and $|\Lambda|\ll M^4$, so take $H\asymp M^4$. For $8\le d\le\log H$ the function $d H^{1/d}$ is nonincreasing, and therefore $d^2 H^{1/d}\le 8d H^{1/8}$. For $d>\log H$, use $H^{1/d}<e$. Summing over components and using $\sum d\le D$, $\sum d^2\le D^2$ gives the claimed bound, using only the fixed-degree true lifting fibre. It remains valid for degree $D$ growing as a power, and for polynomial interpolation height far larger than $M^{O(1)}$. At general $M$ the statement is in $M^{1/2}$ rather than $n$; one can raise the degree threshold to $d_0\ge 4\log M/\log n$ if appropriate.

## 2. Low-degree exits and what remains

* **Coefficient saturation.** For a geometrically integral component of fixed degree $d\le7$, either it has at most $d^2$ occupied true labels or it has a primitive rational equation of height $M^{O_d(1)}$, even if the polynomial $F$ containing it has huge coefficients. Choose $d^2+1$ distinct occupied integral labels. A nonzero polynomial of total degree at most $d$ vanishing at these labels exists, and minors of the bounded-size evaluation matrix give one of height $M^{O_d(1)}$ by elementary linear algebra. If any such polynomial failed to contain the component, Bézout would give at most $d^2$ common labels; thus it is proportional to the component equation. In particular it is legitimate to use polynomial-height **fixed-degree** arithmetic tools here, not just a formal bound on factors of an interpolant.
* **Short coordinate and Newton weight.** For an irreducible factor of bounded degree with monomial support $\mathcal M$, [Chow–Dietmann, *Towards van der Waerden's conjecture*, Theorem 2.2](https://pure.royalholloway.ac.uk/ws/files/46856877/TowardsVanDerWaerden.pdf#page=6) gives an affine integer count $\ll M^{12/W+\varepsilon}$ where $W=\max_{(i,j)\in\mathcal M}(3i+4j)$. This follows by substituting $B_1\asymp M^3$, $B_2\asymp M^4$ in their lopsided expression, and absorbing the fixed degree in the $\varepsilon$ there. If $W\ge24$ it gives $O(nM^\varepsilon)$ per low-degree component in the critical range. For example a degree-seven leading term with $\Lambda$ exponent at least three, or a degree-six $\Lambda^6$ term, is payable. If the **original book already** restricts $J\equiv g\bmod p$ exactly as an integer residue, $J'=(J-g)/p$ is integral of size $O(n^5)$ at $p\asymp n$, $M\asymp n^2$; keep $\Lambda=O(n^8)$. The threshold becomes $\max(5i+8j)\ge40$ on the polynomial in the new coordinates. This is a real improvement for some leading terms, not a claim that the original book can be conditioned at no cost. A genuine physical short window may similarly supply a smaller box. Do not treat a general raw shifted score as if the unsubtracted numerical $J$ itself were divisible by $p$.
* **Rational multipole components.** On a supplied birational rational parametrization of bounded degree and polynomial height over a fixed bounded-degree number field, with genuine parameters in that field of polynomial height, consider the two coordinate functions $J(z)$ and $\Lambda(z)$. If either has multiple distinct poles, apply the [integer-score multipole lemma](support-native-number-field-low-difference-score-intermediate.md) directly. If each has only its own single pole and these poles differ, their sum sees both; it is still an exact integer score. More generally a fixed small integral linear combination avoids the finitely many pole cancellations. This gives $M^\varepsilon$ labels. Horizontals ($\Lambda$ fixed) are payable immediately. Verticals ($J$ fixed) use the two nonzero exact pair-score divisor bounds, or cost at most $O(nM^\varepsilon)$ at $J=0,t$ on unrestricted sign domains. On an absolutely irreducible conic, one occupied rational point gives a bounded-height parametrization via lines through it; its inverse parameter is also bounded height at true points. Thus a conic with two distinct points at infinity on its normalization is paid, whether the poles are rational or conjugate. A rational singular plane cubic is covered by the same principle if there are at least two distinct poles on its normalization: projection from its unique rational singular point supplies the rational chart; the degree is fixed and the singular point height is polynomial by the equations of the bounded-height cubic and its derivatives. All exceptional parameter chart points cost boundedly many labels. These claims do not assert a rational parametrization of a smooth cubic.
* **A genuinely simultaneous reflected prediction.** If the **same irreducible** nonhorizontal $F$ holds at both $(J,\Lambda)$ and $(J-t,\Lambda)$ for each true row, with $t\ne0$, its zero set and a translate are distinct: a nonconstant irreducible polynomial invariant up to scalar under a nonzero translation in its first coordinate in characteristic zero is independent of that coordinate. Bézout then gives degree-squared label cost. The two equations are an extra actual input, not a consequence of the first alone. For a reducible $F$ one must keep track of differently translated components.

The remaining genuinely low-degree options include non-axis lines, one-place parabolas and other rational one-place curves, and positive-genus low-degree components not already covered by the lopsided threshold. None has been universally charged at fifth scale in this note.

## 3. Why the old moment-plane resultant is not an automatic solution

The [uniform ordinary/square moment-plane escape](support-uniform-true-moment-plane-curve-escape.md) uses the actual cross-factor divisor
\[
 D_a=La-\frac{L^2+U}{2}=-(b-c)(b-d).
\]
Modulo $D_a$ it substitutes $U\equiv2aL-L^2$ and uses the exact other constraint
$t\equiv f(a)-f(a-L)$. These eliminate $L$ against a prediction polynomial in $(L,U)$ with coefficients already fixed **before** the unknown other upper root $b$ is observed. An arbitrary supplied $F(J,\Lambda)$ does not have that property: $J=f(a)+f(b)$ still contains the unknown $b$, which is the root shared with the opposite pair modulo that cross factor. Indeed $\Lambda\equiv4tL+4\kappa^2\bmod D_a$ by the true resultant identity, so the strongest immediate resultant is $D_a\mid R_a(b)$ (up to fixed small factors), where one eliminates $L$ between $t-f(a)+f(a-L)$ and $F(f(a)+f(b),4tL+4\kappa^2)$. After clearing the rational coefficients of $F$ in advance, this divisibility follows from the integral Sylvester identity. It is not divisibility of a nonzero integer depending only on the exposed $a,t$. Swapping the source endpoint gives the other genuinely variable condition $D_b\mid R_b(a)$. The old proof cannot be reused by just replacing its second polynomial with $F$.

## 4. A sharp true linear-size one-place family, not a superlinear counterexample

The same actual fixed-score cubic family as in [the modular twist obstruction](support-native-modular-j-disc-opposite-twist.md#3-a-growing-true-fixed-t-obstruction-to-exporting-the-old-lower) has
\[
 f(X)=X^3-X,\quad
 R(s)=(s+B^2,\ Bs-1;\ Bs+1,\ s-B^2),\quad
 t=2B^2(B^4-1).
\]
Take $B$ fixed or choose the genuine first-prime family there. Put $C=B^6-B^2$, $Q=48B^2(B-1)^2$, $\lambda_0=(4(B^2-1)^2-2)^2$, and $E=3B^4+2B-1$. Then the two literal coordinates are
\[
 \Lambda=\lambda_0+Qs^2,\qquad J=(B^3+1)s^3+Es+C.
\]
Writing $Z=\Lambda-\lambda_0$ gives the actual prediction curve
\[
 Q^3(J-C)^2=Z\big((B^3+1)Z+EQ\big)^2 .
\]
It is irreducible of degree three (the right side is a nonsquare in $\mathbb Q(Z)$ after removal of the square factor), and its simultaneous coordinate poles occur just at $s=\infty$. The true disjoint endpoint population is linear in the number of root values and the target $nM^\varepsilon$ would be sharp, not refuted. The reflection and sign swap of all roots that preserves $t=2C$ sends $J$ to $t-J$ and preserves this particular curve; it does not give the distinct translation in the preceding simultaneous-prediction exit. On arbitrary signed root sets a second literal family at this same $t$ replaces the first and fourth slopes $s\mapsto-s$, keeping the other two slots unchanged. It has $Q=48B^2(B+1)^2$, cubic coefficient $B^3-1$, and linear coefficient $-3B^4+2B+1$, so its predicted cubic is geometrically different. Both examples make low-degree one-place components real; they cannot be discarded on an assumed second pole.

[Exact regression](../experiments/verify_support_true_j_lambda_degree_split.js) verifies the genuine score/numerical projection for the growth family and its two same-level signed variants, a literal strip-and-replace interpolation on two genuine distinct prediction curves, the single-pole polynomial charts, and the fixed-critical exponent thresholds (which are deductions from the cited theorems, not empirical bounds).

**Remaining interface.** At critical height, the degree-growing high-component bound permits a Walsh argument *outside the genuine low-degree residual components* of its interpolant. It is not a license to assume the sampled interpolant has no such factors, assert a per-book uniform mod-prime distribution, or treat a new view sharing the same exact $t$ as an independent Cartesian shore. The unrestricted eighth moment is open.

## 5. A weighted Walsh dichotomy on the original fixed-$t$ vertex measure

There is no need to assume that the sampled interpolant is itself free of low-degree factors, or to first prove a universal thinness theorem for those curves. Instead the following genuine alternative can already be proved.

Take any original nonnegative normalized vertex measure $\mu$ on the actual $(J,\Lambda)$ labels of one exact $t$ book, retaining the physical roots and any original phases separately. Assume its largest label atom is at most $n^{o(1)}/N$, with $N\ge n^{1+\eta}$ for fixed $\eta>0$, and $M\asymp n^2$ (the general $M$ version follows with the degree threshold in §1). A maximum original row weight of this size suffices by the subpower exact lifting fibre on any one label. Choose a fresh bank of primes $q\asymp Q=n^\theta$, where $0<\theta<\eta$ are fixed, and a fixed $0<\sigma<1/4$. Let $r=\lceil Q^{2-\sigma/2}\rceil$, $D=4\lceil\sqrt r\rceil$. Either

1. an actual geometrically integral, $\mathbb Q$-defined plane curve of degree at most seven captures $\gg 1/D$ of the original vertex mass, and consequently at least $N/(D n^{o(1)})$ distinct true labels, which is superlinear in $n$ in this regime; or
2. for typical fresh $q$, one can delete a power-small fraction of the original vertex mass so that every $(J,\Lambda)$ residue cell has mass $O(Q^{-2+\sigma})$.

The curve in alternative 1 is one fixed exact curve on the actual data, not a finite-field fit or a curve chosen separately at each prime.

**Sampling both requirements.** Suppose the first alternative fails with a sufficiently small absolute constant in the mass threshold. The list of all potentially troublesome degree-$\le7$ curves has size $M^{O(1)}$: by §2 we need only list geometrically integral curves with more than $d^2$ occupied labels, each with a primitive equation of polynomial height. Independently sample $r$ true labels from $\mu$. For every heavy residue cell of mass $\ge Q^{-2+\sigma}$ at any prime in the bank, the probability it is missed is at most $\exp(-Q^{\sigma/2})$. There are only polynomially many such cells. Meanwhile the expected sample count on any listed low curve is $O(r/D)$ with arbitrarily small leading constant, so a fixed small multiple of $D$ is an exponentially unlikely upper exceedance by Chernoff. The polynomial list bound and two union bounds supply a single sample hitting every heavy cell while putting at most $D/8$ samples on any listed exact curve. No independence between different curves or different primes is needed.

**One small polynomial omitting all listed components.** Ordinary integer pigeonhole linear algebra on the sample gives a nonzero $F_0$ of degree $d_0=2\lceil\sqrt r\rceil$, with $\log\|F_0\|_\infty=O(D\log M)$, vanishing on all the sampled points. Indeed the number of degree-$d_0$ monomials exceeds $2r$; evaluation entries have height $M^{O(D)}$, and a coefficient box of height $M^{O(D)}$ has more vectors than possible evaluation images. Subtract two vectors having the same evaluations.

For each listed irreducible $C$, divide out its full power $C^m$ from $F_0$ (primitive integral equation, so the quotient is integral). The quotient vanishes on all samples outside $C$. Of the monomials of degree at most $E=D-d_0$, use those not divisible by the leading monomial of $C$ for a degree-compatible order. Their count is $\binom{E+2}{2}-\binom{E-d+2}{2}\ge E$ for $d=\deg C\ge1$. Any nonzero linear combination is not divisible by $C$, by the leading monomial of a product. At most $D/8$ samples lie on $C$. The same coefficient box argument gives a nonzero $H_C$ using these standard monomials, of log height $O(D\log M)$, vanishing on those samples. Thus
\[
 F_C=(F_0/C^m)H_C
\]
is of degree at most $D$, vanishes at every sampled point, and does not contain $C$. Its height still has $\log\|F_C\|_\infty=O(D\log M)$. To see the factor bound uniformly in $D$, use multiplicativity of multivariate Mahler measure and $M(G)\ge1$ for any nonzero integral $G$ (iterated Jensen). An individual coefficient of $G$ is at most $2^{\deg_J G+\deg_\Lambda G}M(G)$ by applying the univariate coefficient-versus-Mahler bound successively, integrating the remaining coordinates between applications. Therefore factoring an integral polynomial increases the log height by only $O(D+\log D)$ over its original max coefficient.

Now choose a single integral linear combination of these $F_C$, with coefficients in a box of side larger than the polynomial number of listed curves. For a given $C$, fixing all but the coefficient of its witness $F_C$ leaves at most one choice that makes the combination divisible by $C$. A union bound gives a combination $F$ avoiding all listed $C$, of log height $O(D\log M)$ and degree at most $D$; it vanishes on the whole sample. If the candidate list is empty simply take $F_0$. This avoids the unjustified assertion that a small arbitrary Siegel polynomial can be made irreducible.

**Original weighted residual mass.** The true label support of $F=0$ has at most $O((D\sqrt M+D^2)(\log M)^C)$ labels: use §1 on the high factors, the absolute-component intersection bound on nongeometric rational factors, and the defining occupancy cutoff on low factors not listed. Its original measure is $n^{o(1)}(Dn+D^2)/N$, power-small for the above parameters. For each true point outside $F=0$, the nonzero integer evaluation has log size $O(D\log M)$, hence at most $O(D\log M/\log Q)$ prime divisors in the bank. Since the sample hit all heavy cells, every label in every heavy cell reduces to an $F$-zero modulo that prime. Average the original weight of all the heavy cells in the bank to get
\[
 \mathbb E_q\,\mu(\mathrm{heavy}_q)
 \ll n^{o(1)}\frac{Dn+D^2}{N}
       +\frac{D\log M}{Q},
\]
again power-small. Markov gives the stated deletion for typical $q$. This is a label-cell cap on an original vertex measure; it does not grant a new signed lower, certify old Cartesianity, or resolve alternative 1. If the old book already has a fixed normalization $J'=(J-g)/p$, the same proof applies to that integer chart with fresh $q\ne p$, using the height bound there. No additional old residue conditioning is imposed.
