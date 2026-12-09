# Mid-amplitude cubic mass: rational-comb upper and a binary-saturation obstruction

This concerns the scalar circle before any native-prime mark. All quantities are measured on the original \(F(\alpha)=\sum_{x\in A}e(\alpha P(x))\), with \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n\), and fixed integral cubic \(P\) of nonzero leading coefficient. Put \(\Omega_V=\{V\le |F|<2V\}\). Constants depending on \(P\) are harmless. No near-unit, coefficient reweighting, or completion of the actual input set is assumed.

## 1. Arbitrary translated rational combs

For any integer \(q\ge1\), any \(\beta\in\mathbb T\), and any real interval \(I\) of length \(\tau\), let
\[
\mathcal C=\bigcup_{a\bmod q}(\beta+a/q+I)\subset\mathbb T .
\]
Assume \(p\nmid\operatorname{lc}(P)\) for \(p\mid q\), and write
\[
r(q)=\prod_{p^e\parallel q}p^{\lceil e/3\rceil},\qquad B(q)=3^{\omega(q)}.
\]
For \(V\gg_P1\) the following estimates hold:
\[
|\mathcal C\cap\Omega_V|
 \ \ll_P\ B(q)\frac{n}{V^2}\left(q\tau+\frac{q}{r(q)V^2}\right),
\quad
\int_{\mathcal C\cap\Omega_V}|F|^8
 \ \ll_P\ B(q)n\left(V^6q\tau+V^4\frac{q}{r(q)}\right).             \tag{1}
\]
In particular the second term is independent of the size of a squarefree \(q\), except for the harmless \(B(q)\). Any subset of numerators may be used at the same cost.

**Proof.** Let \(x_0\) be the inflection point of \(P\). The band \( |x-x_0|\le V/10\) has at most \(V/3\) integer points for large \(V\). Remove it to define \(F_*\) analytically, not as a change to the measured event \(\Omega_V\). On \(\Omega_V\) we have \(|F_*|\ge V/2\). On either remaining real tail \(P'\) has constant sign and \(|P'|\gg_P V^2\). Any one raw residue class modulo \(R\) on one tail has score spacing \(\gg_P RV^2\).

For any fixed score \(g\bmod q\), the allowed roots \(x\) with \(P(x)=g\bmod q\) are covered by at most \(B(q)\) raw residue classes modulo \(r(q)\). Indeed, for \(p^e\parallel q\) factor \(P(X)-g\) over \(\overline{\mathbb Q_p}\), with the valuation normalized by \(v(p)=1\). Its leading coefficient is a unit; for an integer solution, one of the three algebraic roots \(\rho\) satisfies \(v(x-\rho)\ge e/3\). Any two integer points assigned to this same root are congruent modulo \(p^{\lceil e/3\rceil}\). Combine these covers by the CRT and partition if any classes coincide. In the squarefree case this is just the three-root bound over \(\mathbb F_p\).

For real frequencies of gap at least \(\Delta>0\), the quadratic integral over any interval of length \(\tau\) is
\[
\int_I\Big|\sum_\lambda c_\lambda e(t\lambda)\Big|^2dt
   \ll (\tau+\Delta^{-1})\sum_\lambda |c_\lambda|^2 .
\]
A direct proof majorizes \(1_I\) by a constant times a Gaussian of width \(W=\tau+\Delta^{-1}\) about the interval center. The Fourier matrix has absolute row sum \(O(W)\) by \(|\lambda_j-\lambda_i|\ge\Delta|j-i|\) in the sorted list. This avoids restrictions on the position of \(I\).

Now sum over all \(q\) shifts and apply exact additive orthogonality to the actual scores:
\[
\sum_{a\bmod q}\int_I |F_*(\beta+a/q+t)|^2dt
 =q\sum_{g\bmod q}\int_I
   \left|\sum_{\substack{x\in A_*\\ P(x)\equiv g\ (q)}}
       e((\beta+t)P(x))\right|^2dt.
\]
At each \(g\), apply Cauchy across the at most \(2 B(q)\) raw-class/tail parts and the separated-frequency bound on each part. Each original tail root is counted once. The right side is
\(O_P(B(q)n(q\tau+q/(r(q)V^2)))\). The left majorizes the integral over \(\mathcal C\) even when the component intervals overlap, since the integrand is nonnegative. Chebyshev on \(\Omega_V\) proves the first bound of (1); \(|F|^8\le(2V)^8\) proves the other.

### Scope and quantitative branch

For polynomial-height squarefree \(q_i\) the cost \(B(q_i)\) is \(M^{o(1)}\). Hence any union of \(J\) such combs satisfies the honest original bound
\[
\int_{\Omega_V\cap\bigcup_i\mathcal C_i}|F|^8
 \ \ll_P M^{o(1)}\left(nV^6\sum_i q_i\tau_i+nV^4J\right).           \tag{2}
\]
For \(V\asymp n^{3/4+\eta}\), it pays the \(M^{o(1)} n^5\) target whenever \(J\lesssim n^{1-4\eta}\) and \(\sum_iq_i\tau_i\lesssim n^{-1/2-6\eta}\). Both conditions allow arbitrary shifts chosen from the actual set. Thus for a width \(2/(qR)\) at each supplied good squarefree \(q\le Q\), \(J\le Q\), the two sufficient conditions are \(Q\lesssim n^{1-4\eta}\) and \(Q/R\lesssim n^{-1/2-6\eta}\). More generally if the band has \(\int_{\Omega_V}|F|^8\ge n^{5+\delta}\), the fraction of its actual mass in a union is bounded by the right side of (2) divided by \(n^{5+\delta}\); its fourth-moment mass has the same statement up to an absolute constant. This branch is measured by an explicit circle restriction, not an integer positive-tuple reinterpretation. There is no assertion that a high band is supported in such a union, or that the modulus \(q\) is an original lag divisor.

## 2. Exact quadratic obstruction to a binary-divisor-only argument

Take \(P(x)=x^2\), \(A=[1,n]\), and \(F_2(\alpha)=\sum_{x=1}^ne(\alpha x^2)\). Every true nonzero chord \(d=x^2-y^2\) has multiplicity at most \(\tau(|d|)\), by \(d=(x-y)(x+y)\); hence \(\int|F_2|^4\ll n^{2+o(1)}\), with polynomial height and genuine factorized chord arithmetic. For \(0<\eta<1/4\), let \(Q\asymp n^{1/2-2\eta}\). On each arc
\[
|\alpha-a/q|\le c/n^2,\qquad Q\le q\le 2Q,\quad
q\text{ odd squarefree},\quad (a,q)=1,
\]
we have \(|F_2(\alpha)|\asymp n/\sqrt Q\). All arcs are disjoint for sufficiently small fixed \(c\).

To see this, \(G(a,q)=\sum_{r\bmod q}e(ar^2/q)\) has absolute value \(\sqrt q\): in the absolute square use the invertible change \((r,s)\mapsto(r-s,r+s)\) modulo odd \(q\) and orthogonality. Complete periods followed by summation by parts give for \(|\theta|\le c/n^2\)
\[
F_2(a/q+\theta)=\frac{G(a,q)}q\int_0^n e(\theta u^2)\,du+O(q),
\]
where the error follows from the \(O(q)\) deviation of the partial sum of the periodic sequence from its mean and the \(O(1)\) total variation of \(e(\theta u^2)\). The integral has real part \(\gg n\). The error is smaller by \(O(Q^{3/2}/n)=o(1)\). Fraction spacing is at least \(1/(4Q^2)\), much greater than the widths. There are \(\gg Q^2\) coprime pairs with odd squarefree \(q\) in the dyad: among odd \(q\in[Q,2Q]\) and \(1\le a\le Q\), exclude \(p^2\mid q\) and \(p\mid a,q\) for odd \(p\), of combined relative proportion at most \(2\sum_{p\ge3}p^{-2}+o(1)<1\) by counting multiples (total errors \(O(Q^{3/2}+Q\log Q)\)). The upper bound is trivial.

The union therefore has measure \(\asymp Q^2/n^2\), carries \(\asymp n^2\) fourth moment, but carries \(\asymp n^6/Q^2=n^{5+4\eta+o(1)}\) eighth moment, at amplitude \(n^{3/4+\eta}\). This witness certifies failure of an argument using only polynomial frequency height, thin exact binary chords, and near-full fourth moment on a single intermediate-amplitude dyad. It does not refute a cubic theorem. Indeed for a true cubic, the same geometric union, with the same amplitude, costs only \(M^{o(1)}n^{9/2+2\eta}\) by (2), because \(nV^6Q^2/n^2\asymp nV^4Q\asymp n^{9/2+2\eta}\). The cubic derivative gives a stricter Archimedean spacing than the quadratic. A supplier that links the remaining broadly spread cubic band to comparably priced carriers or to another true arithmetic constraint is still missing.


## 3. Several coupled clocks: a direct true-chord estimate

Let \(q_1,\dots,q_s\) be nonzero integers, and let \(\mathcal B\) be the simultaneous interval condition
\[
 q_i\alpha-\beta_i\in I_i\pmod1\quad(1\le i\le s),
 \qquad |I_i|=\tau_i,\quad b=\prod_{i=1}^s\tau_i.
\]
The actual circle measure of \(\mathcal B\) need not be \(b\). Set \(N_i=\max(1,\lfloor 1/(2\tau_i)\rfloor)\), \(H=\{\mathbf h:|h_i|<N_i\}\), and count the exact short relations \(Z=|\{\mathbf h\in H:\sum_i q_i h_i=0\}|\). Then, with the same genuine amplitude event,
\[
 \int_{\mathcal B\cap\Omega_V}|F|^8
 \ll_P C^s V^6\left[n b Z+
   \min\left(L,\ \min_i\bigg\{B(|q_i|)n\Big(\tau_i+
                \frac{|q_i|}{r(|q_i|)V^2}\Big)\bigg\}\right)\right],       \tag{3}
\]
where \(L=M^{o(1)}\) is the ordinary fixed-cubic binary-divisor bound. In the inner minimum use only clocks whose primes do not divide \(\operatorname{lc}(P)\); if there are none, the \(L\) bound still holds.

For the proof, if \(m_i\) is the interval midpoint, a constant times \(K_{N_i}(t-m_i)/N_i\), with the standard nonnegative Fejér kernel, majorizes \(1_{I_i}\). Indeed \(N_i|t-m_i|\le1/4\) on a short interval, and \(N_i=1\) means use a constant. The majorant has support \(|h_i|<N_i\) in Fourier space and its coefficients are \(O(\tau_i)\). Multiply these majorants and integrate against \(|F_*|^2\). If \(r_*(d)\) counts the actual remaining chords with score difference \(d\), the absolute expansion is at most
\[
 C^s b \sum_{\mathbf h\in H}r_*\Big(\sum_i q_i h_i\Big).
\]
For sum zero, \(r_*(0)\le3n\). For nonzero sum, the multiplicity is at most \(L\): the nonzero raw difference divides the score difference, and for each such raw difference there are at most two possible heads by the nonzero cubic leading coefficient. Since \(b|H|\le C^s\) this yields the first branch of the minimum. Alternatively hold all \(h_j\) except \(h_i\) fixed. For each true source root \(x\), the target score ranges in one arithmetic interval of step \(|q_i|\) and length \(O(N_i|q_i|)\). On the two retained tails it belongs to at most \(2 B(|q_i|)\) raw/tail parts; each part has spacing \(\gg_P r(|q_i|)V^2\) in scores. This bounds the target count by \(O_P(B(|q_i|)(1+N_i|q_i|/(r(|q_i|)V^2)))\). Summing and multiplying by \(b\) gives the second branch, an upper even when omitting the other restriction on the sum. Finally \(|F_*|\ge V/2\) and \(|F|\le2V\) on \(\Omega_V\), proving (3).

For two clocks \(q_1=d a,\ q_2=d c,\ (a,c)=1\), relations are multiples of \((c,-a)\) and \(bZ\ll b+\min(\tau_2/|c|,\tau_1/|a|)\). In the genuinely short-relation-free case, \(Z=1\). For \(s=o(\log n)\), \(bZ\lesssim n^{-1}\), and \(V\asymp n^{3/4+\eta}\) with \(\eta<1/12\), the bound is \(M^{o(1)}n^{9/2+6\eta}\). Thus one can pay unions of up to \(n^{1/2-6\eta}\) such boxes on actual mass, without requiring the individual clocks to have any independence. The small short-relation count or comparable effective volume is a measurable condition on the clocks, not an assertion from doubling or fourth-moment saturation.
