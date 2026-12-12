# A noncubic score model satisfying the convex occupancy test but violating the fifth moment scale

**This is not a counterexample to the cubic theorem.** It is a sharp barrier to replacing the actual cubic arithmetic by the newly proved near-log-rank convex occupancy bound, plus a small fourth moment and polynomial score height. All equalities below are true **integer** ones. No modularly fabricated eighth moment is used.

For every fixed
\[
 0<\delta<3-\frac{8-\log_2 70}{(4-\log_2 6)/2}\quad(\text{upper endpoint about }0.357),
\]
there are arbitrarily large \(M,n\) and ordinary integer score sets \(B\subset[0,M^3]\) of size \(n=M^{\Theta(1)}\) such that
\[
        \int\Big|\sum_{b\in B}e(b\theta)\Big|^4\le (2+o(1))n^2,\qquad
        \int\Big|\sum_{b\in B}e(b\theta)\Big|^8=n^{5+\delta+o(1)}.             \tag{1}
\]
Yet for every symmetric convex body \(C\) of dimension \(R\), address lattice \(\Gamma\) (or any additive subgroup), and integer-valued linear reading \(\pi\), any actually addressed subset of \(B\), with \(z_b\in z_0+C\), \(z_b-z_{b'}\in\Gamma\), \(\pi(z_b-z_{b'})=b-b'\), has cardinality at most
\[
       |\pi(\Gamma\cap C)|^{\log_{11}2}
          \exp\!\big(O((R+1)\log\log(3M))\big).                             \tag{2}
\]
If the cardinality on the right is infinite this is vacuous. For all \(R=o(\log M/\log\log M)\) the exponent \(\log_{11}2<1/3\) is strictly stronger than the newly proved cubic threshold at the same set scale. In particular the obstruction concerns arbitrary convex shapes and nonproper readings, not just ordinary axis-aligned intervals.

## 1. Count the true digit levels of the addressed set, not its raw diameter

Write \(D_r=\{\sum_{j=0}^{r-1}\varepsilon_j11^j:\varepsilon_j\in\{0,1\}\}\) and \(M=\lceil 11^{r/3}\rceil\). Equation (2) holds for every subset of \(D_r\). Consider the rooted tree of its actual hit addresses grouped by score residues modulo \(11^j\), \(j=0,\ldots,r\); at each node there are at most two next digits. Let \(m\) be the number of levels where any branch occurs. There are at most \(2^m\) actual score leaves. At every branching level \(j\) choose two genuine addresses conditioned on the same earlier digits and distinct at that level, and take their difference \(v_j\in\Gamma\cap 2C\). Its integer reading has \(11\)-adic valuation exactly \(j\). Therefore the \(11^m\) sums
\[
                        \sum_j a_j v_j,\qquad a_j\in\{0,\ldots,10\},
\]
have distinct integer readings. Indeed for two distinct words, at the first differing valuation \(j\) its coefficient difference is a nonzero integer of absolute value at most ten, and all higher terms vanish modulo \(11^{j+1}\). The sums are in \(20m C\); a cover by at most \((1+80m)^R\) translates of \(C/2\) and subtraction of a representative in each gives
\[
     11^m\le (1+80m)^R|\pi(\Gamma\cap C)|.
\]
Now \(m\le r=O(\log M)\). Raising the inequality to \(\log_{11}2\), and bounding the \(2^m\) leaves, proves (2). If \(m=0\), at most one score is present. No inverse theorem or simulated lattice lifting is used.

## 2. Thin a carry-free alphabet and keep true proper eighth-moment stock

Choose
\[
        \frac{8-\log_2 70}{3}<\kappa<
                     \frac{4-\log_2 6}{2},
\]
and keep each score in \(D_r\) independently with probability \(p=2^{-(1-\kappa)r}\). Its typical retained size is \(N=p2^r=2^{\kappa r}\). For any pair of equal \(2+2\) or \(4+4\) sums on \(D_r\), equality is equivalent to equality at every binary digit, since every difference digit has absolute value at most four and the top nonzero digit exceeds the sum of all lower absolute values in base eleven. Thus the full deterministic moments are \(6^r\) and \(70^r\). Here \(6=\sum_{a=0}^2\binom2a^2\) and \(70=\sum_{a=0}^4\binom4a^2\).

A nontrivial \(2+2\) equality has four distinct labels. If a label appears on both sides cancel it, leaving the diagonal. If a label repeats on one side, the digit equation \(2a=b+c\) with bits forces all three digit strings equal. Hence its proper expected number after selection is at most \(p^4 6^r=o(N^2)\) by the upper bound on \(\kappa\). Concentration of the cardinality and Markov's inequality now give the fourth part of (1) with probability tending to one.

For the eighth moment first count octets with **eight distinct true labels**. An identified same-shore pair allows 30 digit words; an opposite-shore pair allows 40. These are obtained respectively by fixing the common bit and summing \(\binom2a\binom4{a+2b}\), or by removing the matching pair and counting the remaining equal triples. Thus at most \(28\cdot40^r\) octets fail properness. Let \(Z\) count retained proper octets. Then
\[
      \mathbb E Z=(1-o(1))p^8 70^r .
\]
To bound its variance, disjoint pairs of proper octets have zero covariance. For exact overlap \(j\ge1\), choose the \(j\) positions on each side of this overlap comparison and a bijection (a constant number of ways). At each bit there are at most 70 options for the first octet and
\(\binom{8-j}{\lfloor(8-j)/2\rfloor}\) options for the second after the prescribed shared bits. The latter follows by flipping its remaining negative bits to make a fixed Hamming weight. Accounting for the true distinct retained labels gives the normalized contribution at most a constant times
\[
 \left(
    \frac{\binom{8-j}{\lfloor(8-j)/2\rfloor}}{70}\,
             2^{(1-\kappa)j}
 \right)^r.
\]
For \(1\le j\le8\) every base is strictly less than 1 throughout the chosen interval, already at \(\kappa=0.62\). Therefore the proper retained moment is \((1-o(1))\mathbb E Z\) with probability tending to one. This uses the ordinary independent Bernoulli choices of **whole labels**, not independent choices of their digits after selection.

For an upper of the same exponent, group an octet by its pattern of \(j\) distinct labels. At most \(8-j\) variables have coefficient zero in the signed equality, since each of those needs two positions. If there are \(u\) zero-coefficient variables, its number of compatible assignments of one bit is at most \(2^u\binom{j-u}{\lfloor(j-u)/2\rfloor}\): flip the negative coefficients, and the subsets of positive weights achieving a fixed sum form an antichain. For \(j=7,6,5,4\) the maximum bounds are respectively \(40,24,16,16\); for \(j\le3\) use \(2^j\). Every term \(p^j\) times this digit count to the power \(r\) is \(o(p^8 70^r)\) for \(j<8\), by checking the finite ratios at \(\kappa=0.62\). Because the number of partition patterns is absolute, \(\mathbb E T_8\ll p^8 70^r\). Apply Markov at a slowly growing factor and combine with the high probability lower and \(n=(1+o(1))N\). The result has
\[
                   \log_n T_8
                   =8-\frac{8-\log_2 70}{\kappa}+o(1).
\]
The allowed range of \(\kappa\) gives the displayed choices of \(\delta\) in (1).

## 3. Exact logical use

The primary cubic proof has more available structure than (2), including actual cubic residue laws, raw-root interpolation, the same-prime true secant constraints, and actual divisibility families. It is not contradicted. This witness shows that **even** the global score-space convex occupancy theorem (over all the near-log ranks with full rescaling invariance) plus a sharp fourth moment cannot by themselves imply the unrestricted fifth scale. The witness also satisfies every progressions-supplied real spectral bound obtained solely from this occupancy, with the supplied-coverage condition unchanged. Any deduction of universal adequate spectral coverage, of a genuinely compact score supply, or of a dense RMS bank must use another cubic-specific input. The proof does not identify which legitimate arithmetic input is sufficient.
