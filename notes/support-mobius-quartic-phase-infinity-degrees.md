# Cubic and quintic infinity degrees pay low phase-degree Möbius carriers

**Scope.** A characteristic-zero exact carrier deletion and a finite-field receiver extension of [the uniform fixed-head Möbius terminal](support-mobius-bilateral-fixed-head-receiver.md). With a known actual head of a physical row, prescribe its source quadric \(K\) or its target center \(H\) as a rational function of its genuine signed ordinary sum \(B\) whose pole order at \(B=\infty\) is below two (a constant or affine function suffices). On the same row let a nonzero polynomial impose a relation on
* \((B,A)\), where \(A=\Theta J\), of degree at most **two in \(A\)**, on the source;
* \((B,S_{\rm dual})\), of degree at most **four in \(S_{\rm dual}\)**, on the target.

Then there are uniformly boundedly many physical \((B,S)\) possibilities per head over \(\mathbb Q\), with bound polynomial in the supplied degrees and no coefficient-height hypothesis. The same statement holds over the finite field when the corresponding fixed cubic or quintic specified below is irreducible. There is a positive-density common good-prime bank. These are conditions on an **already supplied** carrier, not a supplier and not a main-scalar proof.

## 1. Fixed head and the leading coordinate at infinity

Use the moment notation, bounded-degree rational fixed-head plane, and open physical chart proved in the preceding receiver. The \(S=B\) branch already costs at most three moment choices per head. On any nonconstant-\(B\) curve in alleged support, take a place over \(B=\infty\). Put \(s=S/B,\ p_0=P/B^2,\ k_0=K/B^2\). The previous receiver shows that \(s\) tends to a finite value \(s_*\ne1\), and its two residual normalized labels are
\[
 p_*=-s_*-2-\frac8{3(s_*-1)},\qquad
 k_*=4s_*^2+2s_*+4-2p_*=\frac{4(3s_*^3+3s_*-2)}{3(s_*-1)} .
\]
Indeed a prescribed source or target center of smaller growth than \(B^2\) has its normalized residue zero, exactly the sole center constraint used in that argument.

For the source \(k_*=0\), so \(s_*\) solves the fixed cubic
\[
                F_3(U)=3U^3+3U-2.
\]
The nonzero quartic leading coefficient in the actual phase is
\[
          a_*=\left.A/B^4\right|_\infty
                   =\frac{6s_*^2+2}{9(s_*-1)^2}.                  \tag{1}
\]
For the target the normalized equation is \(k_*p_*+2p_*+6s_*=0\); its denominator is nonzero by the earlier receiver. Clearing gives the fixed quintic
\[
              F_5(U)=9U^5+9U^4+6U^3+30U^2-15U-7.
\]
The nonzero quartic leading coefficient there is
\[
     m_*=\left.S_{\rm dual}/B^4\right|_\infty
          =-\frac{(3s_*^3+3s_*-2)(6s_*^2+2)}{27(s_*-1)^3}.        \tag{2}
\]
Both formulas use the literal \(A=tB+(P^2-B^2X+B^4)/8\) and \(S_{\rm dual}=K(X+P^2/Z+Z)/32\). At the target place \(Z/B^2\to-1\); thus \(m_*=-k_*a_*/4\) with \(a_*\) evaluated formally by (1) at its target \(s_*\). No approximate numerical branch is used.

## 2. Leading coefficients have exact degrees three and five

Both \(F_3,F_5\) are irreducible over \(\mathbb Q\) by reduction modulo 13. The cubic has no root. For the quintic, in ascending coefficient order the remainders of \(U^{13^j}\) for \(j=1,\ldots,5\) modulo \(F_5\) are
\[
 (8,7,12,12),\ (0,7,9,3,3),\ (5,9,6,9,12),\
 (12,2,12,2,11),\ (0,1).
\]
Also \(\gcd(F_5,U^{13}-U)=1\) modulo 13. Thus every irreducible factor has degree dividing five and there is no linear one, which proves irreducibility. The shared good reduction shows squarefreeness and is a Frobenius with a three-cycle on the cubic and a five-cycle on the quintic in their fixed compositum. Consequently the fixed-field [Chebotarev theorem](https://arxiv.org/abs/1803.02823) supplies a positive-density bank with both irreducible, after omitting ramified primes. No speculation about primes depending on the unknown physical level enters this density.

Over any of the corresponding irreducibility fields, \(a_*\) is not rational over the ground field: setting it to a ground-field constant \(c\) makes \(s_*\) satisfy the nonzero degree-at-most-two polynomial \(9c(U-1)^2-6U^2-2\). Hence \(a_*\) has exact degree three, since the degree of the cubic extension is prime. Similarly setting \(m_*=c\) gives a degree-five polynomial with leading coefficient nonzero in characteristic different from \(2,3\), and coefficient of \(U^4\) equal to zero. It cannot be a multiple of \(F_5\), whose \(U^4\) coefficient is \(9\ne0\). Thus \(m_*\) has exact degree five under the corresponding irreducibility. This proof does not assume the original curve's place \(B=\infty\) is rational over the ground field: its residue can lie in an algebraic extension, and the degree constraints are precisely about that residue.

## 3. Exclude every curve in the specified phase-degree class

For a nonzero polynomial \(G(B,Y)=\sum c_{i,j}B^iY^j\), let \(W=\max\{i+4j:c_{i,j}\ne0\}\). On an alleged curve through the place above, \(Y\) has the quartic leading coefficient \(a_*\) or \(m_*\); divide \(G(B,Y)=0\) by \(B^W\) and pass to the residue. It forces \(\sum_{i+4j=W}c_{i,j}(a_*)^j=0\), or the analogous polynomial at \(m_*\). The weighted initial polynomial is nonzero (each exponent \(j\) has at most one matching \(i\)), and its degree is at most the specified phase degree. By §2 this is impossible. This also gives the more general criterion that the initial polynomial not vanish at **any** of the finitely many actual quartic leading coefficients.

Curves with constant \(B\) are excluded as before because \(K\sim4S^2\) and \(H\sim-S^2\) on the fixed-\(B\ne0\) line, with target \(H=K/2\) if \(B=0\). Points at a pole of the externally supplied rational center law are simply not in that law's prescribed chart. On the remaining plane the two polynomial equations have no common component, so Bézout gives \(O((d_{\rm center}+1)(d+1))\) fixed-head moment pairs when \(d\) bounds total degree in the phase relation and \(d_{\rm center}\) the numerator/denominator degrees of the center law. Summing over the one genuinely visible head gives a corresponding \(O((d_{\rm center}+1)(d+1)n)\) original exact-row payment, with the usual bounded literal physical ambiguities. An apparent complex coefficient hypothesis in the **phase** relation on actual rational points can also be dropped: retain only its allowed monomials, form the rational evaluation matrix on the actual points, and a complex kernel vector gives a nonzero rational kernel vector with the same degree bounds. The prescribed center law here is rational from the outset.

The earlier affine receiver needs no good-prime restriction since its entire phase law has growth below \(B^4\), so no such weighted cancellation is allowed over any residue extension. The present refinement is useful for more general supplied phase curves, including arbitrary quartic polynomial graphs; it does not make multi-prime forecasts cheaper or imply they are supplied.

[Finite exact certificate](../experiments/check_support_mobius_infinity_degree_certificate.js) computes the five Frobenius iterates, the nonzero gcd, and the cubic no-root test in the actual common prime 13.
