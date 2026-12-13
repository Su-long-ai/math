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

## 4. Opposite phase colors force a nonzero real retune

The preceding construction allows the common \(j\) to be zero. Here is a stronger variant, using only the physical \((2Y-2Y)\cap q\mathbb Z\) kernel and the stated binary multiplicity bound. Take \(\beta,c\) jointly Haar on the two-torus, and let \(w_i(y)=r_2(y)\psi(\beta y-c-i/2)\) on the nonexceptional labels, \(i=0,1\). The two phase variables for distinct integer \(y,z\) are jointly uniform, since \((\beta,c)\mapsto(\beta y-c,\beta z-c)\) is an integer torus homomorphism of nonzero determinant. Thus both masses \(W_i=\sum_y w_i(y)\) have the same expectation \(W_*\asymp n^2/L\), and variance \(O(L^{-1}\sum_y r_2(y)^2)\). In the subpower regime \(L=n^{o(1)}\), for all but a power-small fraction of \((\beta,c)\) one has \(W_i/W_*=1+O(n^{-c_0})\) for a fixed \(c_0>0\).

For all but an arbitrarily small fixed proportion of \(\beta\), a large fixed proportion of all \(q\) have no nonzero \(d\in(2Y-2Y)\cap q\mathbb Z\) with \(\beta d\) in the arc of radius \(1/(100L)\) about \(1/2\). This is the same average union bound as §1, with an appropriately smaller arc/bump absolute constant if the desired exceptional fractions are smaller. The value \(d=0\) never causes this obstruction. Hence for every such \(q\) the mixed convolution of normalized pushforwards \(\mu_i=w_i/W_i\) represents zero with weight zero:
\[
(\mu_0*\mu_0*\widetilde\mu_0*\widetilde\mu_1)(0)=0.
\]
Indeed a physical representative would have a difference divisible by \(q\) and a phase at distance \(O(1/L)\) from \(1/2\). We do not need injectivity for each color here: a residue fiber of \(Y\) modulo \(q\) has size at most \(|(Y-Y)\cap q\mathbb Z|\le L\).

The all-zero-color convolution at 0 has Fourier numerator \(B_4=\sum_a|\widehat\mu_0(a)|^4\ge1\). Subtract the mixed zero and use \(B_2=\sum_a|\widehat\mu_0(a)|^2\ll L^3\) to get
\[
B_4
\le\sum_{a\ne0}|\widehat\mu_0(a)|^3
                   |\widehat\mu_0(a)-\widehat\mu_1(a)|
\le (B_4B_2)^{1/2}\max_{a\ne0}|\widehat\mu_0(a)-\widehat\mu_1(a)|.
\]
One nonzero \(a\) has a gap of reciprocal-subpower size. In physical unnormalized weight, \(w_0-w_1\) has exactly zero zeroth bump-frequency coefficient, and has only odd \(j\): its expansion involves \((1-(-1)^j)\widehat\psi(j)\). Normalization by the two slightly different \(W_i\) is harmless at this size. Thus the conclusion of §3 holds with nonzero odd \(j\), for a set of possible common real \(\beta\) of large fixed measure, not merely for one choice.

One may also use a common rational \(\beta=s/q_0\) of subpower prime denominator \(q_0\) in a dyad \(Q_0\gg(L\log(3M))^C\). For every original \(q\), each of the at most \(L\) real nonzero differences has \(O(\log M/\log Q_0)\) possible prime divisors in this dyad; consequently for most pairs \((q,q_0)\) none is divisible by \(q_0\). A uniform \(s\) then gives the same opposite-color avoidance up to count-rounding. For the mass balance, averaging the phase \(c\) and the numerator \(s\) gives a variance bounded by
\[
O(\eta)\sum_{y\equiv z\ (q_0)}r_2(y)r_2(z)
   + O_A(\eta^2(\eta Q_0)^{-A})n^4,\qquad \eta\asymp L^{-1}.
\]
Here the second term is the bump Fourier tail at nonzero multiples of \(q_0\); the first comes from the other Fourier modes. Averaging \(q_0\) by the same divisor bound, the relative variance is
\[
O\left(\frac{L}{\eta n^2}+\frac{\log(3M)}{\eta Q_0}+(\eta Q_0)^{-A}\right).
\]
Choose \(Q_0\) by a sufficiently large fixed power of \(L\log(3M)\) so that this suffices for the reciprocal-subpower gap and take \(q_0>J\). Then one common nonzero \(j\) and \(s\) give a genuine nontrivial shared rational translate, with \(q_0\) coprime to all the large primes. This argument chooses \(q_0\) from a bank; it does not grant an arbitrarily prescribed modulus.

## 5. Large moduli and low digits

If the true fold satisfies \(|2Y|\le n^2L\), the two-color argument does not intrinsically require the testing modulus \(D\) to be close to \(n^2\). Indeed for any suitable \(D\ge n^2\) with a physical kernel as in §4, one has
\[
B_4\ge D/|2Y|\ge D/(n^2L),\qquad
B_2\le D L^3/n^2
\]
by Cauchy--Schwarz on the actual two-fold score support and the same fiber multiplicity. Discarding all indices \(a\ne0\) whose gap is below a sufficiently small multiple of \(\sqrt{B_4/B_2}\) costs at most half of the mixed-diagonal difference. Each remaining term has absolute size at most 2. Thus there are at least \(D/(n^2L^{O(1)})\) good frequency indices, each with a reciprocal-subpower gap and giving an actual nonzero odd retune.

For \(D=p^h\), also suppose the physical kernel modulo \(D/p\) has size \(\le L\). In every fixed coset \(a_0\bmod p\), Fourier projection over \(a=a_0+pk\) gives
\[
\sum_{k\bmod D/p}|\widehat\mu_i(a_0+pk)|^2
\le (D/p)\sum_{v\bmod D/p}
       \biggl(\sum_{y\equiv v\ (D/p)} w_i(y)/W_i\biggr)^2
\ll \frac{D\,L^3}{p n^2}.
\]
Consequently the large-gap index set occupies at least \(p/L^{O(1)}\) distinct bottom digits. Pigeonholing the actual nonzero retune \(j\) preserves the same type of bound on both count and bottom support. In particular \(\beta=s/D\) on this same denominator is allowed: any physical \(d\equiv0\bmod D\) has \(\beta d=0\bmod1\) and automatically avoids the opposite color. Mass balance uses the same variance calculation with exact projected kernels (for nonunit multiples \(j\), use kernels modulo \(D/(j,D)\), or take \(p\) larger than the Fourier cutoff and discard the tail). In the latter case almost all actual \(s\bmod D\) admit the balancing center, by collision variance on the same \(D\). This does not by itself give two simultaneous bright *uncolored* frequencies \(a/D\) and \((a+js)/D\): the \(a\)-index before removal of the bump is a colored Fourier read.

## 6. Direct signed retune of the old true \(H(d)\)

For completeness the color calculation also preserves the actual old physical shift, independently of the approximate balancing used for the pointwise result. Let
\[
H(d)=\int_0^1 |F(\theta)|^4|F(\theta+d)|^4\,d\theta,\qquad
|F(\theta)|^4=\sum_v C_4(v)e(v\theta).
\]
For this section use all binary labels in \(G_c(\theta)=\sum_y r_2(y)\psi(\beta y-c)e(y\theta)\). For a fixed integer \(q\), real \(\beta,d,\xi\), and \(c\) averaged uniformly, the genuinely marked expression
\[
\int_c\sum_{a\bmod q}\int_\theta
 G_c(\theta+a/q)\overline{G_{c+\xi}(\theta+a/q)}
 |F(\theta+d)|^4
\]
equals \(\sum_j|\widehat\psi(j)|^2 e(j\xi)\sum_a H(d-a/q-j\beta)\). The \(c\)-average identifies the two bump frequencies without changing either original \(d\) or the integral equation. In the physical expansion the congruence filter requires \(v=y-z\in D_q=(Y-Y)\cap q\mathbb Z\). Nonzero support in \(\xi\) lies only in the union of \(O(\eta)\)-arcs about \(-\beta v\) for those same real \(v\), where \(\eta\) is the bump width. Subtract the stationary term \(q T_4^2\sum_j|\widehat\psi(j)|^2 e(j\xi)\), which is supported near \(\xi=0\) and so fits the same union. Write
\[
J_q(t)=\sum_{a\bmod q}H(t-a/q)-qT_4^2
      =q\sum_{0\ne v\in D_q}C_4(v)^2e(vt).
\]
If \(\eta\le c/(1+|D_q|)\) for a sufficiently small constant, that union \(U\) has measure at most \(1/4\). Thus Cauchy--Schwarz on \(U\), and Parseval in the true auxiliary variable \(\xi\), give
\[
\sum_{j\ne0}|\widehat\psi(j)|^4|J_q(d-j\beta)|^2
\gg \eta^4 |J_q(d)|^2 .
\]
For each real \(\beta\), since \(\sum_j|\widehat\psi(j)|^4\ll\eta^3\), some **nonzero** integer \(j\) has absolute value \(|J_q(d-j\beta)|\gg\sqrt\eta\,|J_q(d)|\). This lower is not a claim of pointwise Fourier cancellation.

In the near-six application take \(T\ge n^6/L\), \(H(d)\ge T/L\), \(T_4\le L n^2\), and typical \(q\asymp n^2/L^A\) with \(|D_q|\ll L n^2/q\), for a sufficiently large fixed \(A\). Then \(J_q(d)\ge H(d)-qT_4^2\gg H(d)\), and \(qT_4^2\ll\sqrt\eta\,H(d)\) for \(\eta\asymp q/(Ln^2)\). The lower forces a positive displaced \(J_q(d-j\beta)\) beyond the stationary term, since \(J_q\ge-qT_4^2\) pointwise. Also \(\|J_q\|_\infty\le q|D_q|T_4^2\le n^6L^{O(1)}\), so the Fourier tail can be removed at \(|j|\le L^{O_A(1)}\). If \(q\beta\) is irrational or has reduced denominator exceeding the retained index cutoff, then every retained nonzero \(j\) gives a genuinely new shift modulo \(1/q\), on the same old true \(d\) and the same \(q\). For general \(\beta\) the literal nonzero index need not be a new physical shift (in particular, not at \(\beta=0\)); the preceding inequality itself has no irrationality restriction.

The elementary RMS upper \(\int|J_q|^2=q^2\sum_{0\ne v\in D_q}C_4(v)^4\), averaged by divisors over \(q\), gives \(LqT_4^2 T\) at most, exactly the same size (up to subpower) as the forced \(\eta H(d)^2\) near six. This remains a supply result. It does not by itself prove a saving or closure.

## 7. Freeze one actual angular shore, or one actual source row

The physical calculation in §6 can replace the outer fourth power by any one fixed nonnegative integrable real weight \(W(\theta+d)\). Put \(H^W(t)=\int |F(\theta)|^4W(\theta+t)\,d\theta\), so the centered progression sum \(J_q^W\) has the same nonzero physical frequencies \(v\in D_q\) with coefficients \(q C_4(v)\widehat W(-v)\), up to an immaterial Fourier sign convention. The stationary constant is \(q T_4\int W\). The real support in \(\xi\) and every preceding Parseval argument are unchanged: \(W\) affects the coefficients, not the actual score difference \(v\) entering the mark. In particular \(W\) may be the fourth power restricted to one **prechosen old real high-angle set**. Provided \(H^W(d)\) is sufficiently above the stationary threshold, the nonzero displaced signal retains that entire fixed angular shore.

Integrating the \(\beta\)-dependent Parseval lower over the full real circle (every nonzero integer multiplication preserves Haar) also yields the actual, fixed-\(q\) consequence
\[
q^2\sum_{0\ne v\in D_q} C_4(v)^2|\widehat W(v)|^2
 \gg \eta |J_q^W(d)|^2 .
\]
For near-six sizes, \(H^W(d)\ge n^6/L^{O(1)}\), \(\int W\le n^2L^{O(1)}\), \(|D_q|\le n^2L^{O(1)}/q\), and \(\eta\asymp q/(n^2L^{O(1)})\), these bounds force at least \(n^{2-o(1)}/q\) distinct real nonzero \(v\) with both \(C_4(v)\) and \(|\widehat W(v)|\ge n^{2-o(1)}\), on each good \(q\) separately. This is a reading of the same original angular mask. It is not a statement that both ends of the displaced high overlap are in that mask.

The support principle is also pointwise on an actual source row: for any finite \(D\subset\mathbb Z\) and coefficients \(b_v\), smooth periodized \(\kappa\) of width \(\asymp\eta\) with \(\eta|D|\) sufficiently small, the function \(\sum_v b_ve(dv)\kappa(\xi-\beta v)\) has small support in \(\xi\). Taking \(\kappa\) to be the bump autocorrelation as above, one obtains a nonzero \(j\) such that
\[
\left|\sum_v b_v e((d-j\beta)v)\right|
  \gg \sqrt\eta\,\left|\sum_v b_v e(dv)\right|.
\]
Here \(\beta\) can be prescribed *before inspecting the target* as any real function of that source. The index \(j\) can adapt to the row, and any uniform bound intended to use this must pay for that selection. For the direct binary-head Fourier matrix, the natural loss is already at the same square-root scale as this supply; the rowwise statement is not a resolution of that equality case.

## 8. Higher signed moments and unmarked real return annuli

Let \(k\) be fixed and use the same support argument on the Fourier polynomial \(J_q^k\). Its actual physical frequency set \(D_{q,k}\) is contained in \(kD_q\subset k(Y-Y)\cap q\mathbb Z\), allowing 0. For an integer-frequency polynomial \(P\) supported on \(K\) actual labels, take the autocorrelation of a bump of width \(\eta\asymp 1/(1+K)\). The small-support computation in §6 gives, for every real \(\beta\),
\[
\sum_{j\ne0}|\widehat\psi(j)|^4|P(d-j\beta)|^2\gg \eta^4 |P(d)|^2.
\]
The numerator phases of \(P\) do not enter the short support. In the near-six application \(P=J_q^k\), its global supremum is at most \(n^{o(1)}H(d)^k\) for the previously stated hypotheses, and \(\sum_j|\widehat\psi(j)|^4\ll \eta^3\). For an explicit subpower cutoff, use a bump depending on \(n\) in this section only: \(\psi=\eta\,\varphi_{\eta/r}^{*r}\), where \(r=\lceil C\log(3n)\rceil\) and \(\varphi_{\eta/r}\) is Haar probability on the centered interval of length \(\eta/r\). Its mass is \(\eta\), support lies in the interval of length \(\eta\), and
\[
|\widehat\psi(j)|=\eta\left|\frac{\sin(\pi\eta j/r)}{\pi\eta j/r}\right|^r.
\]
Hence \(\sum_j|\widehat\psi(j)|^4\ll r\eta^3\); for \(J=C'r/\eta\) with a sufficiently large absolute \(C'\), the tail is \(\ll_A \eta^4 n^{-A}\) by the elementary bound \(|\sin u/u|\le1/|u|\) and taking \(C\) large. (Here \(\eta^{-1}\le n^{O(1)}\).) The Cauchy--Schwarz loss \(r^{1/2}\) is subpower, and this gives the stated cutoff \(J=(1+K)n^{o(1)}\).

Thus some nonzero integer \(|j|\le J\) satisfies \(|J_q(d-j\beta)|\gg (1+K)^{-1/(2k)}|J_q(d)|\), up to a factor \(n^{-o(1)}\). At \(q=1\), \(J_1=H-T_4^2\), \(K\le|k(Y-Y)|=n^{2+o(1)}\), and the possible negative floor \(T_4^2=n^{4+o(1)}\) is below the new threshold. So for each fixed \(k\ge1\), if \(H(d)\ge n^{6-o(1)}\), there is an **unmarked** \(H(d-j\beta)\ge n^{6-1/k-o(1)}\) with \(1\le|j|\le n^{2+o(1)}\). With \(\beta=R/J\) for \(0<R<1/4\) this gives a genuinely displaced positive return in the physical annulus \(R/J\le|\Delta|\le R\). In fact the set of these high returns in \([d-R,d+R]\) has real measure at least \(cR/J\): vary \(\beta\) in \([R/(2J),R/J]\), sum the inverse-image measures for all \(j\), and observe that for a given physical distance \(u\) the eligible \(|j|\) lie between \(Ju/R\) and \(2Ju/R\), where the harmonic sum is bounded absolutely.

This is still compatible with a sharply localized dominant peak and lower neighboring peaks: it gives \(n^{6-1/k-o(1)}\), not comparability with \(H(d)\). Taking the RMS or the \(2k\)-moment upper bound for \(J_q\) directly still reaches the natural near-six budget. This does not disprove isolation at the exact peak height or imply the arbitrary sparse fifth-scale estimate.
