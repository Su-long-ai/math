# True numerator obligations for the secondary-square fourth-moment aggregate

This is a **partial spectral input**, not a new signed deletion from the original positive two-colour trace. The [old-pad refinement](support-original-pad-prime-square.md) reduces the full-height actual \(q^2\mid u\) branch to an upper bound for the ordinary four-root modular energy, with \(q\sim Q\), \(Q=n^{1+\mu}\), and \(M\asymp n^2\). Here are genuine affordable spectral pieces of that aggregate. The uncovered part has moderately large or larger peaks with many distinct primitive numerator residues; it is not bounded here.

Put \(S(\theta)=\sum_{x\in A}e(\theta F(x))\) and \(r_4(d)=\#\{(x,y,z,w)\in A^4:F(x)-F(y)-F(z)+F(w)=d\}\). \(F\) is the fixed actual cubic, already in integral affine coordinates if convenient. The usual nonzero binary divisor argument gives \(r_4(0)\ll_F M^{o(1)}n^2\); trivially \(\sum_d r_4(d)=n^4\). The common full bank \(A\) is used in all amplitudes, not a q-dependent subbank whose Fourier terms would not pointwise compare.

## 1. A q-adaptive small palette in the first numerator digit

For a prime q write a numerator modulo \(q^2\) as \(a q+b\), \(0\le a,b<q\). For any fixed \(b\), exact Fourier orthogonality in \(a\) gives the identity
\[
 \frac1{q^2}\sum_{a\bmod q}|S(a/q+b/q^2)|^4
  =\frac1q\sum_{d:q\mid d} r_4(d)\,e(bd/q^2).
\]
The left side is nonnegative. Its upper bound by \(q^{-1}\sum_{q\mid d}r_4(d)\) therefore permits arbitrary choice of the residue \(b\) **after reading q**. In particular, for any families \(\mathcal B_q\subset\mathbb Z/q\) of uniformly at most \(J\) residues,
\[
 \boxed{\quad
  \sum_{q\sim Q}\frac1{q^2}
  \sum_{b\in\mathcal B_q}\sum_{a\bmod q}
        |S(a/q+b/q^2)|^4
  \ll J\big(n^4/Q+M^{o(1)}n^2\big).
 \quad}
\]
The exact zero frequency costs \(O(Jr_4(0))\). Each genuine nonzero \(d=O_F(M^3)\) attaches only \(O(1)\) possible large primes, giving the first term. The high numerator \(a\) is **unrestricted**; there is no small numerator or arc restriction in this assertion. It pays under \(J\le n^{\delta+\mu-c}\) at the square-prime fourth-moment threshold \(n^{3+\delta}\) with slack and the usual small \(\delta,\mu>0\). The whole set of nonprimitive frequencies \(b=0\) is included. For \(q^k\) replace \(h=a q^j+b,\ a\bmod q^{k-j},\ b\bmod q^j\); the resulting bound is \(O(J[n^4/Q^j+M^{o(1)}Q^{1-j}n^2])\) by attaching the true \(q^{k-j}\mid d\), for \(1\le j<k\).

Also, exact quadratic orthogonality gives
\[
 \sum_{q\sim Q}q^{-2}\sum_{h\bmod q^2}|S(h/q^2)|^2\ll_F Q n+n^2 .
\]
Indeed equal exact \(F(x)=F(y)\) costs \(O_F(n)\) per q even before cleaning; any distinct exact scores attach \(O(1)\) q to their genuine difference. Thus the fourth-moment contribution from all rational values with \(|S|^2\le n^{1+\eta}\) is \(O_F(Qn^{2+\eta})\), paid whenever \(\mu+\eta<\delta\) with slack. No termwise comparison of \(S_A\) and a q-clean truncated Fourier sum is used: the **full nonnegative modular energy**, summed over all numerators, majorizes the cleaned modular count by counting actual tuples.

Consequently an excessive *original square sector* implies a large full fourth-moment spectral mass away from every supplied short q-adaptive numerator residue palette and from low peaks. Conversely, small palette bounds alone cannot delete particular physical rectangle atoms or certify that all high peaks lie in such palettes; they bound only the corresponding pieces of the sufficient auxiliary modular fourth moment.

## 2. Genuine savings on fixed reciprocal-affine trajectories

There is a separate analytic bound stronger by an absolute small power on any single supplied reciprocal-affine trajectory
\(\theta(q)=\theta_0+a/q+b/q^2\), with \(\theta_0\) any fixed real, \(0\le a,b\le2Q\), and at least one coefficient nonzero. This assertion includes nonnegative rational coefficients as small as \(Q^{-1/20}\) (the nonzero coefficients are bounded below by that amount); opposite signs may not be combined in the proof below, but both negative is the same estimate, and one arbitrary nonzero signed \(b\) is permitted when \(a=0\). Then
\[
 \sum_{q\sim Q\ {\rm prime}}q^{-2}|S(\theta(q))|^4
 \ll_F \frac{n^4}{Q^{1+c_0}}+\frac{n^3}{Q^{3/10}},
 \qquad c_0=1/20000 .
\]
The prime restriction can first be enlarged to all integers \(m\sim Q\), since each *sampled fourth power* is nonnegative. For \(|d|\le Q^{21/10}\), there are \(O_F(n^3(1+Q^{7/10}))\) actual tuples: fix three roots and use the elementary cubic sublevel estimate \(O_F(1+B^{1/3})\) in an interval of score width \(B\). One proof factors \(F(Y)-c\) over \(\mathbb C\): some linear factor must have size \(O_F(B^{1/3})\). The remaining coefficients have \(Q^{21/10}\le |d|\ll_F Q^6\).

For a remaining \(d\), put \(V=|d|(|a|Q+|b|)\). The kth derivative of \(d(a/m+b/m^2)\) has magnitude comparable, uniformly for \(m\sim Q\), to \(\lambda_k=V Q^{-k-2}\):
\[
 \big(d(a/m+b/m^2)\big)^{(k)}
   =d(-1)^k k!m^{-k-2}\big(a m+(k+1)b\big).
\]
The derivative has constant sign under the stated coefficient conditions. Choose the least \(2\le k\le7\) with \(\lambda_k\le Q^{-1/100}\); it exists from \(V\ll_F Q^8\). The classical kth derivative estimate [as stated in Heath–Brown v3, equation (1)](https://arxiv.org/pdf/1601.04493v3) bounds the normalized length-\(Q\) sum by
\[
 O_{F,k}\big(\lambda_k^{1/(2^k-2)}
       +Q^{-2^{2-k}}\lambda_k^{-1/(2^k-2)}\big).
\]
If \(k=2\), the second term has exponent at most \(-1+(39/20)/2=-1/40\), using \(V\ge Q^{41/20}\). If \(k>2\), minimality gives \(\lambda_k>Q^{-1-1/100}\), and the exponent is at most \(-2^{2-k}+(101/100)/(2^k-2)<-c_0\) for each \(3\le k\le7\). The first exponent is uniformly \(\le-1/12600\). This gives cancellation \(O_F(Q^{1-c_0})\) for every remaining exact frequency; the fixed \(\theta_0\) contributes only a unit factor. Dividing by \(Q^2\) after the expansion proves the claim. If \(a=b=0\), the trajectory need not cancel; its upper \(O(n^4/Q)\) is still harmless for a fixed number of such trajectories at the target threshold.

For example an actual frequency \(h/q^2\) within \(H/q^2\) of one supplied fixed rational \(\theta_0=A_0/R\), \(1\le R\le Q^{1/20}\), \(H\le Q\), has an exact representation with \(a=0,\ b=h-\theta_0 q^2\) from a fixed palette of \(O(1+RH)\) rationals, each nonzero magnitude \(\ge Q^{-1/20}\). Positivity permits summing this whole palette and enlarging q to integers for each trajectory. For an arbitrary irrational centre, the offsets need not have this finite palette; replacing them by approximate values would require a new resolution estimate. Neither this bound nor §1 covers an arbitrary unstructured selection from the \(q^2\) frequencies at each prime.

[Exact regression](../experiments/support_secondary_square_spectral_digits.js) checks the group-ring numerator projection on real cubic quartets and the numerical derivative exponent comparisons. It does not purport to test asymptotic cancellation.
