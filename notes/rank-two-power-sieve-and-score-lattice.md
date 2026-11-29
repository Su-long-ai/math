# Rank-two power sieve: the square-root barrier and a true-score lattice cut

Write $M\asymp L^2$ and let
$$
                 P=u+d[0,L-1]+D[0,L-1]
$$
be a proper integer rank-two GAP with polynomially bounded steps. We count positive cubes $x^3$, $x\le M$, or actual marked cubic values $v=a^3-b^3$ with $a,b\in A\subset[1,M]$. The two problems should not be conflated: a saving in the number of cubes inside every translate gives a marked saving after fixing one root, whereas a character sum over the whole box does not by itself test the quadratic center of a chord.

## 1. What Alsetri–Shao actually supplies

[Alsetri–Shao, arXiv:2509.07765v2, Theorems 1.1 and 1.2](https://arxiv.org/html/2509.07765v2) prove the following facts:

* For a **prime** modulus $p$, a nontrivial character, and a proper rank-two GAP in $\mathbb F_p$ of size $N\ge p^{1/4+\epsilon}$, the sum has size $O_\epsilon(Np^{-\delta(\epsilon)})$.
* For a rank-two GAP of size $N$ in $\mathbb F_p$, the multiplicative energy is $O((N^2+N^4/p)\log p)$.

Neither statement gives the cross modulus $p q$ that occurs in a cubic power sieve. The first statement also gives a relative saving, not a bound below $N^{1/2}$. When $p\asymp L$ and $N=L^2$, the original integer coordinate map cannot even be injective modulo $p$; one cannot silently identify the integer counting measure with the set of distinct field residues.

## 2. A rigorous composite-modulus sift, including improper reductions

Let $\mathcal P_Q$ consist of primes in $[Q,2Q]$ congruent to $1\bmod3$, with $Z=|\mathcal P_Q|\asymp Q/\log Q$; assume $Q$ is a fixed positive power of $L$. Choose a nontrivial cubic character $\chi_p$ for each. True nonzero cubes have $\chi_p(x^3)=1$ except at the bounded number of primes in $\mathcal P_Q$ dividing the root. The nonnegative squared detector therefore yields
$$
 C_{\mathrm{cube}}(P)
 \ll \frac{L^2}{Z}
     +\frac1{Z^2}\sum_{p\ne q\in\mathcal P_Q}
              \left|\sum_{v\in P}\chi_p(v)\overline{\chi_q(v)}\right|.
 \tag{1}
$$
Here one may sum over all $P$ when expanding the detector; if no positive cube is present the bound is vacuous. Otherwise its translate has polynomial height too. The $p,q$ character in (1) is primitive modulo $m=p q$.

There is an older, different result for that composite modulus: [Shao, *On Character Sums and Exponential Sums over Generalized Arithmetic Progressions*, Theorem 1.1](https://arxiv.org/abs/1206.0521) gives $O(\sqrt m(\log m)^2)$ for any proper rank-two GAP in $\mathbb Z/m\mathbb Z$ and a primitive character. To apply it to the correct integer counting measure, let $s=s(m)$ be the smallest max norm of a nonzero $(i,j)\in\mathbb Z^2$ with $m\mid di+Dj$, if it is less than $L$, and put $s=L$ otherwise. Partition the original coordinate square into $O((L/s)^2)$ integer subboxes of side length at most $s$. Each is proper modulo $m$, since differences within a subbox have max norm strictly less than $s$. Thus
$$
              \left|\sum_{v\in P}\chi_m(v)\right|
              \ll Q(\log(2Q))^2\left(\frac L{s(m)}\right)^2 .
$$
This does not assume that a product of two Dirichlet kernels has logarithmic mean for arbitrary projections, which would be false without controlling modular overlaps.

For $1\le S<L$, the number of ordered pairs $(p,q)$ with $s(pq)\le S$ is $O(S^2)$, with constant depending on the fixed height and lower prime range exponents. For every nonzero $(i,j)$ in this smaller box the integer $di+Dj$ is nonzero by integer properness. Therefore it has only a bounded number of pairs of prime factors in the range. Summing the preceding character bound dyadically in $s$ gives the average
$$
 \frac1{Z^2}\sum_{p\ne q}
       \left|\sum_{v\in P}\chi_p(v)\overline{\chi_q(v)}\right|
       \ll Q(\log(2Q))^2\left(1+\frac{L^2\log(2L)}{Z^2}\right).
$$
Choosing $Q\asymp L$ in (1) gives the genuine unconditional $O_\eta(L^{1+\eta})$ bound for proper integer rank two, **including CRT folding**. The sum of the main completion cost and the diagonal is essentially $Q+L^2/Q$, minimized at $Q\asymp L$; the modular properness repair does not change that balance. This is a limitation of this absolute-value bound, not a lower bound of order $L$ for the actual cube count.

Even supposing a classical Burgess exponent for these composite progressions, $N^{1-1/r}m^{(r+1)/(4r^2)}$, one would not beat $L$ at $N=L^2$ and $m\asymp L^2$. The best such $r\ge2$ at this scale is $r=2$, with $L^{11/8}$; larger $Q$ needed for a power saving in the diagonal only worsens it. Similarly, a $2r$-moment detector whose fully distinct prime terms are bounded by completion has a paired diagonal budget $L^2/Z^r$ and a fully distinct completion budget $Q^r$, again balancing at $L$ even before other terms are estimated. These are explicit budgets of the proposed methods, not impossibility claims for signed joint averages.

A fixed set of $s$ primitive cubic-residue tests has expected density $3^{-s}$ (ignoring the exceptional zeros). To get a power of $L$ from the density alone one needs $s\gg\log L$ distinct primes, whose product is superpolynomial. With polynomial-size product there are only $O(\log L/\log\log L)$ distinct primes, so that exact CRT-density version by itself produces only a subpower gain.

## 3. A deterministic cut using the actual quadratic score

This does not use the cubic power sieve. For a marked length $h=a-b>0$, put $t=a+b$ and $k=v/h$. The actual score is
$$
                  v=h(h^2+3t^2)/4.
$$
Let $\Lambda_h=\{(i,j)\in\mathbb Z^2:d i+D j\equiv0\bmod h\}$, of determinant $\Delta_h=h/\gcd(h,d,D)$, and let $s_h$ be the max norm of its shortest nonzero vector. The coordinates of candidates $v\in P$ divisible by $h$ are a coset of $\Lambda_h$, or empty.

A shortest vector is primitive in the lattice and extends to a basis. Its parallel rows have perpendicular spacing $\asymp\Delta_h/s_h$. At most $O(1+L s_h/\Delta_h)$ of them meet the original box, and each row contains at most $O(1+L/s_h)$ coordinate points. Along each row the quotient $v/h$ is an arithmetic progression of that length. We now retain the true score: $3(4k-h^2)=(3t)^2$. In any arithmetic progression of length $J$ and polynomial height, actual nonnegative squares number $O_\eta(M^\eta\sqrt J)$. To see this, each prime power of the progression step fixes the square root to at most four classes at effective modulus at least the square root of the prime power (remove the valuation, or use the zero class at the rounded half-exponent). CRT gives $M^\eta$ classes with modulus at least the square root of the step; the square roots in the progression's physical interval have span at most $\sqrt{\operatorname{step}\cdot J}$. Zero and negative values are harmless and a singleton is immediate. Thus, using the positive root $t$ to recover $a,b$, the actual marked count per length is
$$
       W_h\ll_\eta M^\eta
             (1+L s_h/\Delta_h)(1+\sqrt{L/s_h}) .
       \tag{2}
$$
Counting candidates without the square condition would pay $1+L/s_h$ in the last factor; (2) is a genuine use of the actual center.

For any $S<L$, at most $O_\eta(M^\eta S^2)$ physical lengths $h$ can have $s_h\le S$, by factoring the nonzero integers $di+Dj$ in coordinate vectors of norm at most $S$. If additionally $\Delta_h\ge \Delta_0$, group dyadically in $s_h$ and apply (2). The total marked count in this branch is
$$
          O_\eta\left(M^\eta
                  \left(L^{1/2}S^{3/2}
                       +\frac{L^{3/2}S^{5/2}}{\Delta_0}\right)\right).
 \tag{3}
$$
No bound on length multiplicities of $A$ is required. If the steps are coprime and the lengths macroscopic $h\asymp M$, this reduces to $O_\eta(M^\eta L^{1/2}S^{3/2})$. At $n=|A|\asymp L$, the range $S\le L^{1-\delta}$ has a power saving over $n^2$ actual marks, and $S\le L^{7/9}$ gives the $n^{5/3}$ mark budget for [mixed $n^5$ absorption](direct-energy-bridge.md). For coprime steps but only $h\ge M^{1-\sigma}$, (3) still gives a fixed saving if $S\le L^{1-\delta}$ for $\delta>4\sigma/5$. More generally (3) can be used with the actual lower determinant.

Typical $s_h\asymp L$ and $\Delta_h\asymp L^2$ leave $O(1)$ candidates per length, but possibly $\asymp L^2$ lengths. A prime Burgess estimate cannot act on these per-length progressions, which may be singletons. Dropping $h\mid v$ or changing the marked center inside the signed detector changes the counting problem.

## 4. Why generic coefficient averaging is not a signed proof

The [coefficient-average estimate](thick-gap-observer-and-coefficient-cuts.md) is uniform over shifts but averages independent $d,D$. A scalar dilation by a cube preserves exact cube membership and the mark, while scaling both step coefficients together and leaving their projective ratio unchanged. It is not an average over independent coefficients. Integer changes of basis preserve the same actual set or merely enlarge it; they do not make the signed character sum over its original members a different sample. Choosing independent new basis values in a finite field may preserve the additive presentation, but need not preserve which labels are cubes. In particular once two independent coordinate differences are fixed to be differences of three specified genuine cube values, the two independent step coefficients are determined by the two linear equations in the field (except at primes dividing the nonzero coordinate determinant). Thus a generic parameter average cannot be applied directly to an adaptively selected BSG model while preserving its known roots.

The remaining issue is a signed estimate coupled to genuine roots, or an additional deterministic restriction on the optimally conditioned long-length lattice rows. The new prime-field theorem and the prime-size adjustments above do not provide that input on their own.

## 5. A dual divisor cut before the genuine phase problem

Keep the integer coefficients fixed and discard the bounded number of sieve primes dividing $dD$ (assume nonzero steps). In the complete Fourier expansion of the cross term modulo $m=pq$, let $b\bmod m$ be the Fourier index and write $(r,s)$ for the centered residues of $(db,Db)\bmod m$. The primitive Gauss coefficient vanishes unless $(b,m)=1$; consequently neither $r$ nor $s$ can be zero. For every such mode
\[
     m\mid Dr-ds,\qquad b\equiv d^{-1}r\bmod m.
\]
Suppose the selected dual region contains no nonzero integer solution of $Dr=ds$; for example this holds in the strip $|r|\le R<|d|/\gcd(d,D)$. For every fixed $(r,s)$ in that region, the bounded height of the nonzero integer $Dr-ds$ allows only a bounded number of the prescribed prime pairs. The exact complex coefficient need not be estimated by a character bound for this count; for each mode its magnitude is at most
\[
 O\!\left(Q^{-1}\min\{L,Q^2/|r|\}\min\{L,Q^2/|s|\}\right).
\]
This is the product of the two elementary Dirichlet-kernel estimates and the normalized primitive Gauss amplitude. Hence the averaged magnitude summed over just $|r|\le R$ (with the other dual coordinate unrestricted) is
\[
 \ll \frac{L R}{Q Z^2}\sum_{1\le |s|\ll Q^2}\min\{L,Q^2/|s|\}
 \ll_\eta M^\eta \frac{L R}{Q}.
\]
For $Q\asymp L$ and thick normalized coefficient $|d|/\gcd(d,D)>L^{1-\delta}$, one may thus eliminate the strip of width $L^{1-\delta}$ at a genuine power saving; the same argument applies to the other axis. If both coordinates lie in widths $R_1,R_2\le Q^2/L$, the corresponding bound is $O(L^2 R_1 R_2/(Q Z^2))$, provided the same exclusion of the exact integer relation holds. At $Q\asymp L$, the natural dual core has widths of order $L$ in both coordinates, and the argument again pays $L$ there. Controlling the sum of Gauss and cubic-character phases across that core, with each modulus tied to the divisor relation $pq\mid Dr-ds$, remains a separate input.
