# Sidon digit arrays separating weighted large values from the eighth moment

**Proved countermodel, not a cubic counterexample.** There are actual integer raw and score labels of critical (raw) height, with the expected fourth moment and small fixed score folds, whose eighth moment is \(n^{6-o(1)}\). Nevertheless their scalar and linear-retuned high sets satisfy the fixed-power estimates at the stated below-constant thresholds, uniformly in arbitrary fixed bounded weights. This shows that those analytic estimates alone do not upgrade subpower amplitudes. The score label is not a fixed cubic of the raw label. In fact a separate rectangular test excludes that possibility on any full-exponent subset even for variants of the digit array which respect raw-score modular compatibilities.

## 1. True labels and moments

Take primes \(b\equiv2\bmod 3\) tending to infinity and put
\[
 r=\left\lfloor b^2/(\log b)^2\right\rfloor,\qquad n=b^r,\qquad
 L=\log n,\quad U=\log L,\quad E=L/U.
\]
Thus \(r=(2+o(1))E\). Use \(r\) distinct odd primes \(m_i\asymp b^2\), all larger than \(5b^2\); for instance a fixed dyad above \(5b^2\) contains enough. Write \(M=\prod_i m_i=n^2\exp(O(r))\). For \(0\le j<b\) define two digits (brackets mean least residues)
\[
 R_j=2bj+[j^2]_b,\qquad Z_j=2b[j^3]_b+[j^6]_b.
\]
Each digit set is Sidon for **integer** pair sums: the low sum is smaller than \(2b\), and the high sum and low sum give the sum and the sum of squares of the two basic residues, hence their unordered pair. The second assertion uses the bijectivity of cubing on \(\mathbb F_b\).

Choose \(B\) a power of two with \(100b^2r\le B<200b^2r\). For \({\bf j}=(j_1,\ldots,j_r)\) use the unique actual raw representative \(x({\bf j})\in[0,M)\) with \(x({\bf j})\equiv R_{j_i}\bmod m_i\), and the actual integer score \(z({\bf j})=\sum_i B^{i-1}Z_{j_i}\). Both are injective. Raw labels can be shifted by one. Score height is at most \(n^{4+o(1)}\), within the range exponent six permitted for critical cubics. At all orders \(k\le r\) the score digit sums have no carries.

Use
\[
 F_w(u,\gamma)=n^{-1}\sum_{\bf j}w_{\bf j}e(ux({\bf j})+\gamma z({\bf j})),
 \qquad |w_{\bf j}|\le1 .
\]
Write \(F=F_{\mathbf 1}\). For every fixed \(k\), the integer score sumset has at most \((O_k(b^2))^r=n^{2+o(1)}\) values. No carries give an exact product for the unweighted scalar moment. The Sidon digit gives \(n^4\int|F(0,\gamma)|^4\le (2b^2)^r=n^{2+o(1)}\). By Cauchy on actual four-sums in the digit interval, the digit unnormalized eighth moment is \(\gg b^6\); hence \(n^8\int|F(0,\gamma)|^8=n^{6-o(1)}\) (the upper bound follows from the fourth moment). These are exact integer equalities, not modular simulations.

## 2. A local high-value bound for a pair of readings

In this section \(m\asymp b^2,\ m>5b^2\). Use Haar measure in \(t\) and normalized counting measure on \(\alpha\in m^{-1}\mathbb Z/\mathbb Z\). Put
\[
 G(\alpha,t)=b^{-1}\sum_{j=0}^{b-1} e(\alpha R_j+tZ_j).
\]
For fixed word length \(k_0=6\), the probability of \(\Delta R\equiv0\bmod m,\Delta Z=0\) is \(O(b^{-4})\). Indeed \(\Delta R=cm\) with \(O_{k_0}(1)\) possible \(c\). This fixes \(\Delta j^2\bmod b\), and fixes \(\Delta j\bmod b\) up to \(O_{k_0}(1)\) carries; similarly exact \(\Delta Z=0\) fixes \(\Delta j^6\bmod b\) and gives \(O_{k_0}(1)\) values of \(\Delta j^3\bmod b\). The entire four-coordinate law on each such row has collision probability at most
\[
 b^{-4}\left(1+b^4(5/\sqrt b)^{12}\right)
\]
at zero, and at most the same at any shift by Cauchy. This is the classical complete Weil bound for each nonzero additive phase with degrees \(1,2,3,6\) and \(b>6\). In particular \(\int |G|^{2k_0}\ll b^{-4}\). The same upper bound holds for exact \(\Delta R=0,\Delta Z=0\).

For \(0<u\le u_0\) with a sufficiently small absolute \(u_0\), the projected near-unit condition \(|G(\alpha,t)|\ge1-u\), even for unrestricted \(\alpha\), forces \(t\) into \(O(1)\) intervals of length \(O(\sqrt u/b^2)\). To see this, rotate the mean and note that the mean squared phase distance to it is \(O(u)\). Condition two words of length \(k_0\) on **exact** \(\Delta R=0\). Its probability is \(\gg b^{-2}\) by Cauchy on the raw interval. Every conditional one-letter mass is \(O(1/b)\): fixing the letter, the probability of return is at most the unweighted raw fourth moment with normalization \(b^{-4}\), hence \(\ll b^{-2}\), by Fourier integration and the Sidon bound. The conditional expected squared distance of \(t\Delta Z\) to an integer is therefore \(O(u)\) by Cauchy over the fixed number of letters. Moreover each conditional score-gap atom is \(O(b^{-2})\), by Cauchy for the joint shifted return and the preceding four-coordinate estimate. Consequently \(\gg b^2\) distinct nonzero labels, of magnitude \(O(b^2)\), satisfy \(\|t\Delta Z\|\le C\sqrt u\).

The elementary rotation fact used here is: for fixed \(c>0\), if at least \(cP\) integers \(1\le d\le P\) satisfy \(\|dt\|\le\eta\) and \(\eta\) is small enough in terms of \(c\), then some reduced \(a/q\), \(q=O_c(1)\), has \(|t-a/q|\ll_c\eta/P\) on the torus. Dirichlet first gives \(q\le P\), error at most \(1/(qP)\); the good \(d\)'s occupy \(O(\eta q+1)\) residues modulo \(q\), so \(q=O_c(1)\). In each residue the residual progression, of step \(q(t-a/q)\), traverses a real interval of bounded length; at most \(O(1+\eta/(q|t-a/q|))\) of its points can hit the required arcs. This gives the sharper error. Negative difference labels are handled by reflection.

Swap \(R,Z\) to obtain the same near-unit interval conclusion for \(\alpha\); the estimates on exact returns used in the argument are symmetric. Each of those \(O(1)\) intervals contains \(O(1)\) points of the \(m\)-grid. Thus the local **joint** near-unit measure is \(\ll b^{-4}\sqrt u\). In the **scalar** case \(G(0,t)\) it is \(\ll b^{-2}\sqrt u\) by the same argument, and its fixed low moment \(\int |G(0,t)|^4\ll b^{-2}\) also follows directly from Sidon.

Writing \(d_*=4\) for the joint and \(d_*=2\) for the scalar normalized measure, we conclude for all sufficiently large \(k\)
\[
             \int |G|^{2k}\ll b^{-d_*}k^{-1/2}.
\]
Indeed integrate the near-unit distribution against \(2k(1-u)^{2k-1}\). Away from \(u\le u_0\), pay the tail by its fixed low moment times \((1-u_0)^{2k-2k_0}\), rather than by the full measure of the torus. The low-moment factor is needed when \(k\) is merely a small power of \(\log\log n\).

## 3. Weighted global estimates, with matching short-scale rates

Actual raw equality implies each raw congruence modulo \(m_i\); actual score equality separates the score digits, at orders \(k\le r\). Thus the unweighted joint moment is bounded by the product of the local modular-raw, exact-score moments. Arbitrary fixed complex weights are bounded by the same count by the triangle inequality on the **actual** integer equality expansion. Consequently for \(k_0\ll k\le r\),
\[
 \int |F_w(0,\gamma)|^{2k}\,d\gamma
    \le (C b^{-2}k^{-1/2})^r,\qquad
 \int |F_w(u,\gamma)|^{2k}\,du\,d\gamma
    \le (C b^{-4}k^{-1/2})^r .
\]
For the linear supremum use Fourier Cauchy on \(F_w(u,\gamma)^k\): it uses at most \(1+kM\) raw frequencies, so the maximum \(2k\)-th power costs at most \(1+kM\) times its linear average. This expense is \(n^2\exp(O(r)+O(\log k))\), leaving the same leading threshold as the scalar bound.

For a fixed \(0<\alpha\le1\), at amplitude \(e^{-L^{1-\alpha}}\) choose \(k\asymp \min(r,L^\alpha/U)\), with a sufficiently small proportionality constant. Markov contributes \(\exp(O(E))\), while \(k^{-r/2}=n^{-\alpha+o(1)}\). Thus the measure of the weighted scalar or linear-retuned high set is at most \(n^{-2-\alpha+o(1)}\). At fixed near-unit amplitude the same argument with \(k\asymp r\) gives \(n^{-3+o(1)}\).

More finely, take amplitude \(e^{-s}\) with \(s=L/U^\mathfrak b\), where \(\mathfrak b>1\) is fixed. At \(k\asymp U^{\mathfrak b-1}\) the Markov cost is \(\exp(O(E))\) and
\[
 |\{\gamma:\sup_u|F_w(u,\gamma)|\ge e^{-s}\}|
 \le n^{-2}\exp\!\left(-(\mathfrak b-1+o(1))E\log U\right).
\]
The same holds without the supremum. This leading coefficient is sharp for this example already with \(u=0,w=\mathbf 1\). Require the first radix-\(B\) digit of each \(\{B^{i-1}\gamma\}\) to be at most \(cB b^{-2}\min(1,\sqrt{s/r})\), reducing absolute \(c\) if needed. The radix digits have independent uniform laws (away from the null set of ambiguous expansions). The quadratic phase variance bound gives \(|b^{-1}\sum_j e(tZ_j)|\ge \exp(-C(b^2t)^2)\) when \(t\) is this small. The product therefore exceeds \(e^{-s}\). The digit event has measure at least
\[
 n^{-2}\exp\left(-\tfrac r2\log^+(r/s)-O(r)\right).
\]
The same lower bound at fixed near-unit amplitude has exponent \(-3+o(1)\). At \(\mathfrak b\le1\), however, it gives \(n^{-2}\exp(-O(E))\), not a saving \(\exp(-c E\log U)\). The eighth moment remains \(n^{6-o(1)}\) throughout. There is no quadratic-menu claim for this artificial score map.

## 4. A genuinely cubic discriminator

The literal construction has the simplest non-cubic certificate: changing only one digit \(i\) makes the raw difference divisible by \(M/m_i\). The score difference is a nonzero \(B^{i-1}(Z_j-Z_{j'})\), not divisible by any \(m_\ell\) with \(\ell\ne i\), since the radix is coprime to all these primes and the nonzero digit difference is smaller than \(m_\ell\). This violates the integer identity \(x-y\mid f(x)-f(y)\).

The following higher discriminator still applies if modular compatibility is deliberately repaired. Split the digit axes into two nearly balanced blocks. Their CRT contributions give
\[
                         x_{ij}=[A_i+B_j]_M ,
 \qquad 0\le A_i,B_j<M.
\]
A score which is a sum of two separate block functions, \(s_{ij}=u_i+v_j\), has zero mixed difference on every rectangle. On a real rectangle with the same CRT carry on its four cells, the four raw roots are instead \(x,x+h,x+k,x+h+k\), with both increments nonzero, and a fixed integral cubic has mixed difference
\[
       f(x)-f(x+h)-f(x+k)+f(x+h+k)
              =hk[3a(2x+h+k)+2b_f].
\]
Here \(a\ne0,b_f\) are its cubic and quadratic coefficients. For sufficiently large positive roots the bracket cannot vanish. Remove the \(O_f(1)\) exceptional raw roots. In any complete \(3\) by \(3\) present subarray sort the \(A_i,B_j\); if the middle sum is below \(M\), the upper left \(2\) by \(2\) has carry zero, otherwise the lower right \(2\) by \(2\) has carry one. Hence a genuine cubic coinciding with the separable scores cannot contain \(K_{3,3}\). The Kővári–Sós–Turán bound on the balanced bipartite array gives \(O_f(n^{5/6+o(1)})\) matches. If one allows varying coefficients or a signed interval, \(K_{4,4}\) instead produces a same-carry \(2\) by \(3\) or \(3\) by \(2\) (compare the second \(A\) and third \(B\)); two rectangles with different center cannot both have zero bracket. This gives \(O(n^{7/8+o(1)})\) without a sign-shell condition.

This is a test for separable CRT-address digit arrays, not a claim that a near-six genuine score array supplies such addresses. The finite check exercises actual no-carry convolution, CRT joint domination, the digit Sidon property, and the same-carry rectangle. It is not an asymptotic numerical test of the large-value estimates.