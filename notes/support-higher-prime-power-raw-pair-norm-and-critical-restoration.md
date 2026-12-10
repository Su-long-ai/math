# Higher prime-power raw-pair sieve and critical-score restoration

**An upper on the original band's higher divisibility, not the unrestricted eighth moment.** The raw square-shift argument can be extended to every fixed power \(r\ge3\) without a coefficient-dependent Pell/Thue constant. The derivative-unit transfer then applies to every fixed integral cubic, with no inert-prime assumption. At smaller banks one can actually restore critical roots using a higher-power raw pitch, rather than always paying a squared critical-bin occupancy. This note complements the main square-sieve arithmetic and does not re-prove its signed-circuit consequences.

Let \(A\subset[-M,M]\cap\mathbb Z\) be an actual physical set, \(n=|A|\), \(M\le n^{C_0}\), and take a bank of distinct primes \(p\asymp P\) with \(n^{c_0}\le P\le n\) and cardinality \(P/\mathcal L\), where \(\mathcal L=n^{o(1)}\) absorbs divisor and typical-prime losses. Fix \(r\ge2\) independently of \(n\). The actual raw shift menu has
\[
 K=\left\lfloor\frac{2M}{P^r}\right\rfloor ,
\]
where \(P\) is a lower bound for the primes. If \(K=0\), the raw off-diagonal congruence count is exactly zero. Replacing this by \(1+\lfloor2M/P^r\rfloor\) would lose that fact.

## 1. A uniform fixed-height binary-power norm bound

For given nonzero signed integers \(k,l,D\) of polynomial height, the number of pairs \(p,q\) of polynomial height solving
\[
                 k p^r-l q^r=D                                           \tag{1}
\]
is \(\mathcal L\), uniformly for fixed \(r\). Primality is not needed in this step. Put \(X=kp\), \(Y=q\), \(a=k^{r-1}l\), \(N=k^{r-1}D\ne0\). Then \(X^r-aY^r=N\). If every root of \(Z^r-a\) is rational, necessarily \(r=2\) (with \(a\ne0\)); the two linear factors give the ordinary divisor proof. Otherwise choose any irrational algebraic root \(\theta\) of that monic binomial. It is an algebraic integer of degree \(d\le r\), with all conjugates of polynomial height. The homogeneous minimal polynomial of \(\theta\) is an **integer** factor of \(X^r-aY^r\), so
\[
 {\rm N}_{\mathbb Q(\theta)/\mathbb Q}(X-\theta Y)
\]
is a nonzero integer divisor of \(N\). In the full ring of integers of \(\mathbb Q(\theta)\), the principal ideal \((X-\theta Y)\) divides \((N)\): the integral quotient \(N/(X-\theta Y)\) follows by using the monic minimal-polynomial relation (equivalently, the norm is in the principal ideal). A rational prime has at most \(d\) prime ideals above it, of ramification at most \(d\); hence the number of possible ideals is \(\le\tau(|N|)^{O_r(1)}\), uniformly even as the field or its discriminant changes. No class-number bound is needed.

For each such ideal, fix any generator arising from a representation in the stated height range. All other such generators differ by units. Every archimedean conjugate of an arising generator is at most \(n^{O_r(1)}\); it is also at least \(n^{-O_r(1)}\), since the product is a nonzero integer and the remaining conjugates are bounded. The log-vectors of the relative units therefore lie in a box of diameter \(O_r(\log n)\). Away from the torsion subgroup they are uniformly separated by a positive constant depending only on \(r\): an algebraic integer of bounded degree with all conjugates bounded by 2 has only finitely many possible monic minimal polynomials by the elementary symmetric coefficient bounds, and one with all conjugates of modulus 1 is torsion (apply the same argument to its powers). This also bounds the torsion multiplicity uniformly. Euclidean packing gives \(O_r((1+\log n)^r)\) possibilities. Finally \((X,Y)\mapsto X-\theta Y\) is injective because \(\theta\) is irrational. This proves (1) with the required uniformity for signed coefficients, arbitrary coefficient gcd and all fixed powers.

## 2. The actual raw graph at the same prime powers

Join distinct raw \(x,z\in A\) if their difference is \(k p^r\) for some actual bank prime and \(0<|k|\le K\). A fixed nonzero ordinary difference has \(O_{c_0,C_0}(1)\) prime marks. For distinct raw \(x,y\), any common neighbor \(z\) gives \(x-z=k p^r\), \(y-z=l q^r\), hence (1) with the fixed nonzero \(D=x-y\). There are \(O(K^2)\) choices of \(k,l\) and \(\mathcal L\) possibilities per choice, each reading at most one actual \(z\). Counting common-neighbor pairs and applying Cauchy to the degrees gives, for \(K\ge1\),
\[
       \sum_p \#\{(x,y)\in A^2:x\ne y,\ p^r\mid x-y\}
                  \ll \mathcal L K n^{3/2}.                               \tag{2}
\]
Indeed the uncolored sum of squared degrees is at most \(O(\mathcal L K^2n^2+n^2)\); restoring the \(O(1)\) mark multiplicity does not change the bound. When \(K=0\), the left hand side is 0, not just bounded by the right side at \(K=1\). Every pair and every difference in this graph is realized by actual raw roots.

## 3. Derivative-unit transfer and critical restoration

Let \(f\) be any fixed integral polynomial of degree \(d\ge2\); all fixed leading-coefficient bad primes may be discarded. Define the **actual** score pair count
\[
 S_{p,r}(f)=\#\{(x,y)\in A^2:p^r\mid f(x)-f(y)\}.
\]
On derivative-unit roots (\(p\nmid f'(x)\)), every fixed score residue mod \(p^r\) has at most \(d\) possible raw residue classes mod \(p^r\), by the root bound modulo \(p\) and unique simple Hensel lifting. Thus its contribution to \(S_{p,r}(f)\) summed over scores is at most \(d\sum_b|A\cap(b\bmod p^r)|^2\), by Cauchy. In particular no polynomial conic codegree, primeness of the score, or inertness condition is required.

For the critical part put \(m_p=\#\{x\in A:p\mid f'(x)\}\). Every nonzero actual derivative attaches \(O_{f,c_0,C_0}(1)\) bank primes; the \(O_f(1)\) exact derivative-zero roots can be included at a cost \(O_f(P)\) in \(\sum m_p\). Thus \(\sum_p m_p\ll_f n\). After a typical-bank cut \(m_p\le\mathcal L n/P\) the critical-critical pairs cost \(\mathcal L n^2/P\) across the bank. Each critical endpoint can match at most \(d\) unit raw classes for its score, each of occupancy \(O(1+M/P^r)\); the two mixed orientations therefore cost \(O_f(n(1+K))\) in total. This is absorbed by the diagonal and (2), including when \(K=0\).

There is a second cap which is stronger at high powers and smaller \(P\). For any fixed score residue \(c\bmod p^r\), the roots of \(f(X)-c\) in \(\overline{\mathbb Q}_p\) are integral because the leading coefficient is a unit. For each actual x in the residue fibre, one root must have \(v_p(x-\alpha)\ge r/d\) by the product of factors. Integers assigned to the same root lie in one class of raw pitch \(p^s\), \(s=\lceil r/d\rceil\). In the fixed depressed **nonpure** cubic \(f(X)=X^3+\kappa X\), at good \(p\nmid3\kappa\) one can take \(s=\lceil r/2\rceil\). In fact, for \(\beta_i=x-\alpha_i\), the identity
\[
       \Big(\sum_i\beta_i\Big)^2-3\sum_{i<j}\beta_i\beta_j=-3\kappa
\]
shows that at least one \(\beta_i\) has valuation 0. The other two have sum of valuations at least \(r\). This includes a repeated root of the specialized polynomial and does not require a generic score. The pitch bound is valid even if the raw residue class is merely a cover.

Each critical endpoint thus has \(O_f(1+M/P^s)\) possible partners in its entire physical score fibre. Using \(\sum m_p\ll_f n\), **all** critical-touching pairs have a second upper \(O_f(n(1+M/P^s))\), which itself does not require the typical cut. Combining the two approaches on the same typical bank proves
\[
 \boxed{\displaystyle
 \sum_{\rm good\ } S_{p,r}(f)\ll_f
 \mathcal L\left[
       nP+K n^{3/2}
               +\min\left(\frac{n^2}{P},\,n\left(1+\frac{M}{P^s}\right)\right)
               \right] .}                                                  \tag{3}
\]
For the first term inside the minimum, the mixed cost was already absorbed by the common diagonal and raw graph term; no mixed contribution has silently been omitted. For an arbitrary integral nonpure cubic conjugate to the depressed form by the fixed affine normalization, exclude the finitely many primes dividing its fixed scaling. Raw signed tails or consecutive boxes are not needed for (3).

## 4. Thresholds on the identical real band

For \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), one has at **each real** \(\theta\)
\[
  \frac1{p^r}\sum_{j\bmod p^r}|F(\theta+j/p^r)|^2
        \le S_{p,r}(f).
\]
If \(\Omega\) is the actual band with \(|F|\ge V\) on it and measure \(\mu\), let \(c_t=\mu^{-1}\int_\Omega e(t\theta)\,d\theta\). The normalized \(p^r\)-periodization of its indicator has \(L^\infty\) at most \(S_{p,r}(f)/(\mu V^2)\), and integral one. Parseval thus gives on the **same** original \(\Omega\)
\[
              \sum_{p^r\mid t}|c_t|^2\le S_{p,r}(f)/(\mu V^2).
\]
This bound is for Fourier concentration, not automatically an upper for an arbitrary signed circuit. It has no point-sampling workaround or unrelated shift.

At \(M\le n^{2+o(1)}\), put \(P=n^{\rho+o(1)}\). A sufficient diagonal bench for (3) is
\[
 \rho\ge \max\!\left(\frac{5}{2(r+1)},\
                              \min\!\left(\frac12,\frac{2}{s+1}\right)\right).
\]
The raw term is omitted if its menu is empty; all displayed exponent boundaries may absorb subpower losses. At this choice a typical original prime has \(S_{p,r}(f)\ll_f\mathcal L n\). The square benchmark \(r=2,\rho=5/6\) gives threshold \(V>n^{11/12}\) with a fixed power margin. The new \(r=3\) optimization gives \(P=n^{5/8+o(1)}\), \(\sum_p S_{p,3}(f)\ll \mathcal L n^{13/8}\), so the true deeper Fourier part gains from this sieve when \(V>n^{13/16}\) with a margin. At \(r=4,P\asymp n^{1/2+o(1)}\) one can choose the lower endpoint so \(p^4>2M\): the raw offdiagonal term then vanishes, and the ordinary critical restoration still gives \(S_{p,4}\ll\mathcal L n\). This yields threshold \(V>n^{3/4}\).

For the requested **sub-\(\sqrt n\)** banks, the improvement in the critical term is real. For a fixed nonpure cubic at \(r=7\) or \(8\), take \(s=4,\rho=2/5\); for arbitrary cubics this same \(\rho\) is valid at \(r\ge10\). Then a typical \(p\asymp n^{2/5}\) still has \(S_{p,r}\ll\mathcal L n\), threshold \(V>n^{7/10}\), although the crude \(\mathcal L n^2/P\) critical-critical bank term alone would exceed the diagonal. These are certified higher-power price bands on the actual \(A\), not a claim of a uniformly small critical residue bin at every prime or an automatic lowering of any already-selected first-active threshold.

The [immutable finite regression](https://github.com/Su-long-ai/math/blob/191feee81f262a9475216e8923e2b77bc49d7301/experiments/support_prime_power_score_sieve_norm_and_pitch.js) checks real shift codegrees at powers 2–5, including the empty menu, and 1,675,421 full raw residue inputs in prime-power score bins, including critical and noncritical roots of pure and nonpure cubics. It checks exact algebra and the critical AP class bound, not the asymptotic codegree estimate from the ideal argument.
