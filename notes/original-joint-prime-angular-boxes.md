# Several independent prime-power coordinates on the same true angular record

**Proved**, with the shell notation and moment assumption in
[the short-alias estimate](original-true-cubic-carry-apertures.md).
There is no low-fold hypothesis. We retain the same old prime \(p\)
(or no mark), the original weights, and the same actual
\(\theta\), not one witness angle per prime.

## 1. The box assertion

Choose a fixed number of independent uniform primes
\(q_i\asymp n^{\beta_i}\), \(\beta_i>0\) fixed. At each choose
a finite nonempty set \(J_i\) of **different integers** \(d\ge2\)
with
\[
                         d\beta_i>2-\delta .                        \tag{1}
\]
All sets and exponents are fixed in advance. There are constants
\(\gamma,\xi>0\), depending on these choices and \(\delta\), with
the following property for almost every such tuple. Use one
periodized, mass-one, nonnegative smooth bump \(b_{id}\) at any
centre of each circle, of width between \(n^{-\gamma}\) and
\(1/4\). These are rescalings of fixed smooth compactly supported
functions; the choice of centres and widths can follow the primes.
Write
\[
                 \mathcal B(\theta)=
           \prod_{i,d\in J_i}b_{id}(q_i^d\theta).
\]
Then for every bounded marking of the original ordered octets,
in the notation of (5) there,
\[
 \boxed{\quad\int \mathcal B(\theta) A_W(\theta)\,d\theta
         =\int A_W(\theta)\,d\theta + O(n^{-\xi}T/P).\quad}          \tag{2}
\]
The error holds with the absolute variations of the individual
records summed. In (2) one may also multiply \(A_W\) on **both**
sides by a fixed physical mask \(\chi(\theta)\) whose Fourier
coefficients are bounded by a nonnegative summable sequence of
sum \(n^{o(1)}\) specified before drawing the primes. This permits
translations of a fixed smooth height-one window of any prechosen
width, including shrinking ones: its coefficient envelope is
\(O(w(1+|b|w)^{-2})\). It is not a claim for arbitrary adaptively
chosen Fourier support. One has the corresponding formula for
\(G(\theta+s)\) with \(T_4\) in place of \(T/P\), uniformly in
real \(s\).

Taking no mark and \(A_W=G(\theta)G(\theta+d_0)\) with
\(H(d_0)\ge T/n^{o(1)}\) shows that **every** product box
of these widths contains a true angle \(\theta\) at which both
\[
       |F(\theta)|,\ |F(\theta+d_0)|\ge n^{(3+\delta)/4-o(1)}.
\]
Indeed discard points with either amplitude below a small constant
times \((H(d_0)/T_4)^{1/4}\), using (2) for the other fourth
power. A nonnegative physical mask of height at most one whose
original displaced integral is \(\ge T/n^{o(1)}\) permits the
same conclusion in its support. The conclusion is not that
every physical arc is heavy. For a cube above a first square
one controls both \(\{q^3\theta\}\) and \(\{q^2\theta\}\)
in the same observation; a fixed finite number of additional
eligible coordinates on that prime or others are allowed.

## 2. Uniformly shifted polynomial Gram

Use either positive majorant \(A_p/c_0\) or \(G/T_4\), and
denote its Fourier coefficients by \(a_z\). Let
\(P_0(x)=\sum_{d\in J_i}c_dx^d\) have at least one nonzero
integer coefficient, all \(|c_d|\le n^\rho\), with \(\rho>0\)
sufficiently small and \(l=\deg P_0\). Write \(Q=n^{\beta_i}\).
For every integer \(b\), with no size requirement on \(b\), we
claim that
\[
             Q^{-1}\sum_{q\sim Q}
              |a_{b+P_0(q)}|\le n^{-\xi_0}                           \tag{3}
\]
for a common \(\xi_0>0\). Here \(q\) ranges over integers.
In fact the first Gram difference removes \(b\) completely.
Use \(l-1\) steps as in the [proof of (1)](original-true-cubic-carry-apertures.md#1-one-positive-measure-any-fixed-depth),
now with polynomial \(P_0\), and no \(m\)-sum. The difference
is divisible by the product of the steps. The last polynomial
in the base is linear with nonzero leading coefficient when
all steps are nonzero, and cannot vanish: the \((l-1)\)-th
derivative has constant strict sign on the positive dyad for
large \(n\), since \(\rho<\beta_i\). Thus the same divisor
argument gives
\[
 Q^{-1}\sum_{q\sim Q}|a_{b+P_0(q)}|
   \le L\left(
        \frac{n^{2-\delta}(1+n^\rho Q^l/M^2)+Q^{l-1}}{Q^l}
                                 \right)^{1/2^{l-1}} .                \tag{4}
\]
Only the **differenced** frequencies, bounded by
\(O(n^\rho Q^l)\), are charged using (2) of the short-alias
estimate. Since \(C\ge1\), (1) and \(\rho<\delta/2\)
give (3) with an exponent independent of sufficiently small
\(\rho\). This also explains why no upper cutoff on \(l\beta_i\)
is required, as long as the list remains fixed.

## 3. Simultaneous boxes

Truncate each normalized bump at Fourier index \(n^\rho\).
For \(\gamma<\rho/2\) the tails, even after taking the product,
are smaller than every inverse power of \(n\). The constant
multi-index contributes exactly the right side without the
error in (2). For every other multi-index some \(P_0\) is not
zero. Freeze all other primes and a Fourier index of \(\chi\);
their contribution to the frequency is one integer \(b\)
in (3). Taking absolute values, the true Fourier coefficient
of \(A_W\) at that frequency is bounded by its positive
majorant \(c_z\) since the weights are bounded by one.
The same bound applies if one sums the absolute values on
individual records **before** summing over the multi-indices.
The estimate for \(G\) is identical.

Restricting (3) to primes costs only a logarithm. Average
over the product of prime banks, sum against the prescribed
envelope for \(\chi\), and then sum over the nonconstant
multi-indices using the pointwise bound one on the normalized
bump coefficients. Their number is \(O(n^{\rho\sum_i|J_i|})\).
Choose \(\rho\) so small that this exponent is less than
\(\xi_0/3\), and use Markov. This proves (2) with a fixed
power margin and simultaneously for all allowed centres,
widths, signs and shifts. Distinct primes may be required,
since coincidences have probability \(o(1)\).

A translated argument \(q_i^d(\theta+d_0)\) simply changes the
centre. One cannot demand two inconsistent targets for the
**same** coordinate. Likewise, the estimate does not sample
a polynomially large family of independent primes at once.
