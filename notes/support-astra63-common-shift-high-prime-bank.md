# One common real shift and genuine high angles at many large prime denominators

This is a supply result in the near-six low-fold case. It is not an unrestricted eighth-moment upper bound, nor does it assert that the new angles are in a previously fixed high-angle chart.

Let \(S=\{f(x):x\in X\}\), \(Y=S+S\), \(n=|X|\), and \(F(\theta)=\sum_{x\in X}e(\theta f(x))\). Let \(r_2(y)\) count the actual ordered root pairs. Suppose a bank \(\mathcal Q\) of distinct primes \(q\asymp n^2\) satisfies the *physical* kernel condition
\[
|(6Y-6Y)\cap q\mathbb Z|\le L,\qquad L\ge 2,
\]
and the actual unordered or ordered nonexceptional binary multiplicity bound \(r_2(y)\le L\) holds after omitting at most \(O_f(1)\) exceptional pair-score values, of total pair mass \(O_f(n)\). This latter premise follows from the usual cubic binary divisor estimate (in particular, the zero pure-cubic sum is placed in the exception). The kernel premise is available in the existing typical-prime-power projection theorem with power \(1\) for fixed-fold near-six \(Y\), with \(L=n^{o(1)}\) in the polynomial-height regime. This note takes it as an input.

## 1. The same physical strip can keep almost the entire denominator bank

For \(q\in\mathcal Q\), let \(D_q=((6Y-6Y)\cap q\mathbb Z)\setminus\{0\}\). With \(\beta\) uniform in \([0,1)\), for every individual \(q\),
\[
\mathbb P_\beta\big[\exists d\in D_q:\|\beta d\|<1/(100L)\big]\le 1/50
\]
by the nonzero-integer Haar map. Averaging in the other order gives a *common* actual \(\beta\) good for at least \(49|\mathcal Q|/50\) primes. This is not a union bound over the primes.

Choose a fixed nonnegative smooth bump \(\psi\) supported in the arc \(\|s\|<1/(2000L)\), with \(\psi\le1\), integral \(\asymp 1/L\), and Fourier coefficients satisfying \(\ell^1=O(1)\) and tail \(\ll_A (L/J)^A\) for \(J\ge L\). Such a bump is just a rescaling of one fixed smooth compactly supported function. Averaging \(c\in\mathbb R/\mathbb Z\) gives one common \(c\) for which
\[
W=\sum_y r_2(y)\psi(\beta y-c)\gg n^2/L
\]
using only the nonexceptional scores. Write \(w(y)\) for these nonnegative weights and \(C\) for their support. For all the same good primes, \(C\to C\bmod q\) is injective and is a genuine order-six inverse Freiman lift: if two equal-length tuples of at most six terms from \(C\) have sums equal modulo \(q\), their physical discrepancy \(d\in D_q\cup\{0\}\). All their \(\beta y\)-phases are in one short arc, so \(\|\beta d\|<1/(100L)\), forcing \(d=0\).

## 2. A high nonzero mode is forced at each good prime

Let \(\mu_q\) be the normalized probability weights \(w/W\), pushed to \(\mathbb F_q\). Write \(\widehat\mu_q(a)=\sum_{v}\mu_q(v)e(av/q)\). Its collision bound is \(q\sum_v\mu_q(v)^2\le q\,L/W\ll L^2\), by exact injectivity. If all nonzero Fourier coefficients had \(|\widehat\mu_q(a)|<\varepsilon_0=L^{-C_0}\) for a sufficiently large absolute \(C_0\) (with a harmless absolute small factor), then
\[
\sum_{a\ne0}|\widehat\mu_q(a)|^{4}
\le \varepsilon_0^2\sum_a|\widehat\mu_q(a)|^2<1,
\]
and the nonnegative convolution \(\mu_q*\mu_q*\widetilde\mu_q*\widetilde\mu_q\) would be positive at every residue. Thus \(2(C-C)=\mathbb F_q\). But pick for each residue \(h\) its representative physical difference \(y_1+y_2-y_3-y_4\) with all \(y_i\in C\). Comparing two choices costs order four, and comparing representatives of \(h\), \(h'\), \(h+h'\) costs order six. Exact lifting therefore makes this read an honest homomorphism \(\mathbb F_q\to\mathbb Z\), necessarily zero. This contradicts the inclusion of every nonzero genuine \(y-y'\) from \(C\) (with common padding), once \(|C|\ge2\).

Hence each good \(q\) supplies a true \(a_q\ne0\) with absolute retuned pair score \(|\sum_y w(y)e(a_q y/q)|\gg n^2/L^{C_1}\). This did not choose numerators before looking at the Fourier transform.

## 3. Back to the genuine angular function, with one shared offset

Expanding the same bump,
\[
\sum_y w(y)e(a_q y/q)
=\sum_j\widehat\psi(j)e(-jc)
    F(a_q/q+j\beta)^2 + O_f(n).
\]
The error just restores the omitted exceptional labels, using \(|\psi|\le1\). Take \(J\) to be a fixed sufficiently large power of \(L\); the tails cost \(<\frac14 n^2/L^{C_1}\), while the total \(\ell^1\) mass is bounded absolutely. Thus each good \(q\) supplies some \(|j_q|\le J\) with
\[
|F(a_q/q+j_q\beta)|\gg n/L^{C_2}.
\]
Pigeonhole one common actual \(j\) across at least \(\gg |\mathcal Q|/L^{C_3}\) primes. The resulting angles are distinct since each \(a_q/q\) is primitive and the real shift \(j\beta\) is identical. If \(L=n^{o(1)}\) and \(|\mathcal Q|=n^{2-o(1)}\), this gives \(n^{2-o(1)}\) truly high distinct angles with pure large prime denominators after one translation.

## Limit of the result

The premises fix the same actual score set \(Y\) throughout. They are stronger than just a modular equation count and do not assert phase coherence on an old \(H(d)\) ledger. The new numerators can be arbitrary and are not confined to a short menu or a common rational polynomial. Even though all such primitive fractions are distinct, distinct sums at a product of several denominators need not stay separated at the physical \(M^{-3}\) angular resolution. This computation therefore does not on its own give a large small-fold obstruction in an existing high-angle chart or an improvement of the global eighth moment.
