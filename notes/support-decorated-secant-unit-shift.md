# Original B09 decorations do not repair typical centered unit-shift transfer

This strengthens [the plain true unit-shift variance theorem](support-native-projector-unit-shift-variance.md). It now allows an arbitrary complex decoration on the actual original two-row term, including a genuinely typed old B09 scalar phase, or an arbitrary fixed physical pair mask. The decoration must be fixed before the new common projection label and shift, not separately designed after their choice. All old modes, outside records, charts, and original weights remain where they originally were.

At a true common nonzero \(t\)-roster with \(U\ge n^{1+\delta_0}\) and comparable genuine weights \(b_E\), use the original near-full individual q-eligibility and \(q\asymp P\asymp U n^{-\eta}\), \(0<\eta<\delta_0\). Write \(B=\sum_E b_E\). As in the previous theorem \(Z_E=(d_E,\rho_E)\), \(V(E,F)=Z_E-Z_F=(S,R)\) are the exact physical row and difference data, and \(\pi_\lambda(S,R)=R+\lambda S\) over each field. Write \(E_q(Z),E_q(V)\) for their *positive* native two-dimensional point energies. The actual arithmetic estimates of that theorem give
\[
 \sum_q E_q(Z)\ll L B^2n^{-\gamma},\qquad
 \sum_q E_q(V)\ll L B^4n^{-\gamma}.
 \tag{1}
\]
By their proof they need no extra pair-level prediction.

For each \(q\) take any bounded decoration \(M_q(E,F)\), \(|M_q|\le1\), on the actual row pairs. It may include q-dependent old labels or the literal older additive–Mellin mode on its correctly typed conditions; it cannot be chosen after the new \(\lambda,a\). Define
\[
 C_q^M(u;\lambda)=
 \sum_{\substack{E,F\ {\rm eligible}\ q\\\pi_\lambda(V(E,F))=u}}
     b_Eb_F M_q(E,F),\qquad
 T_q^M=\sum_{E,F\ {\rm eligible}\ q}b_Eb_F M_q(E,F).
\]
In particular \(T_q^M\) is independent of \(\lambda\). The original scalar weights have not been normalized again.

## 1. The decorated zero-projection has the same principal baseline, after centering

Write
\[
 D_q^M(\lambda)= C_q^M(0;\lambda)-T_q^M/q .
\]
This is generally complex, not a positive variance. For a pair with \(S\ne0\bmod q\), its centered indicator has mean **exactly zero** over \(\lambda\bmod q\), whether or not its original phase is oscillatory. When \(S=0\bmod q\), its mean is \(1_{R=0}-1/q\), so
\[
 |\mathbb E_{\lambda\bmod q}D_q^M(\lambda)|\le E_q(Z)+E_q(d)/q .
 \tag{2}
\]
The latter \(E_q(d)\) is the ordinary one-coordinate positive row energy. Its exact \(d\)-equal sector has at most \(O(LnU)\) true pairs, by the fixed \(d,t\) receiver. Every other pair has only \(O(1)\) bank names for its nonzero ordinary difference. Hence, without imposing any signed mask,
\[
 \sum_q E_q(d)/q \ll L B^2(n/U+1/P).
 \tag{3}
\]
Let \(\Delta_q(\lambda)=C_q^1(0;\lambda)-B_q^2/q\ge0\), \(B_q\) the original eligible total. Then
\[
 |D_q^M(\lambda)|\le 2B^2/q+\Delta_q(\lambda),\qquad
 \Delta_q(\lambda)^2\le B^2\Delta_q(\lambda).
\]
The positive \(\lambda\) average of \(\Delta_q\) is at most \(E_q(Z)\), so
\[
 \sum_q\mathbb E_{\lambda\bmod q}|D_q^M(\lambda)|^2
 \ll B^4/P+B^2\sum_q E_q(Z).
 \tag{4}
\]
With independent uniform \(\lambda_q\), (2)–(4) give a power-saving mean square for \(\sum_q D_q^M(\lambda_q)\): sum the variances, and square the sum of the means. The same holds with the **single common** integer \(\lambda\) uniformly sampled from a polynomially long interval (also beyond the degree-fixed separation bound if desired). Only two-prime expectations occur in that calculation; CRT compares them to independence with total \(O(P^4B^4/H_\lambda)\) error for interval length \(H_\lambda\). Taking \(H_\lambda\gg n^{12}\) suffices. There is no assumption of full joint independence of the labels.

## 2. The decorated full shifted phase also has small mean square

For any prescribed nonprincipal \(\chi_q\), extended by zero, put
\[
 S_q^M(\lambda,a)=\sum_u C_q^M(u;\lambda)\chi_q(a+u),\qquad
 Y_q^M(\lambda,a)=\overline{\chi_q(a)} S_q^M(\lambda,a).
\]
The exact \(a\bmod q\) mean of \(Y\) is \(D_q^M(\lambda)\). Moreover the Gauss-correlation identity remains valid for complex weights:
\[
 \mathbb E_a|S_q^M(\lambda,a)|^2
 =\sum_u |C_q^M(u;\lambda)|^2-|T_q^M|^2/q.
 \tag{5}
\]
**Keep the subtracted term before averaging \(\lambda\).** Dropping it and bounding the coefficients in absolute value before projection would leave an undiminished bank baseline \(B^4\sum 1/q\).

To check the exact next step, write \(w_q(v)=\sum_{(E,F):V\equiv v} b_Eb_F M_q(E,F)\) on the actual two-dimensional cloud. A distinct pair of points with different first coordinates agrees under \(\pi_\lambda\) for exactly one \(\lambda\); a distinct pair with the same first coordinate never agrees; coincident points always agree. Applying this with the complex conjugate products in (5) gives the exact equation
\[
 \mathbb E_{\lambda,a}|S_q^M(\lambda,a)|^2
 = \sum_v |w_q(v)|^2
    -\frac1q\sum_s\left|\sum_{v:v_1=s}w_q(v)\right|^2
 \le E_q(V).
 \tag{6}
\]
Thus this inequality is monotone in the **original** positive two-dimensional difference weights, despite signed and nonseparable \(M_q\), because the baseline was canceled before taking absolute values. Importantly (5)–(6) are uniform over all nonprincipal shift-characters fixed before \(a\).

Condition on \(\lambda\). For independent shifts at distinct primes, the variance of \(\sum_qY_q^M\) is the sum of the conditional variances, bounded by \(\sum_q \mathbb E_a|S_q^M|^2\). The conditional mean is precisely the centered sum from §1. Averaging \(\lambda\) now gives, for an exponent \(c>0\) depending only on the original margins,
\[
 \left\|\sum_qY_q^M(\lambda,a)\right\|_{L^2_{\lambda,a}}
 \ll L B^2 n^{-c}.                                             \tag{7}
\]
Both \(\lambda\) and \(a\) here can each be a **single common integer** independently sampled from polynomially long intervals. For \(a\) use the same pairwise CRT error \(O(P^4B^4/H_a)\) conditional on \(\lambda\); for the remaining \(\lambda\) variance use §1 and (6). No giant CRT product is needed. All errors in (7) are uniform in the prescribed old B09 decorations. Different original rosters may reuse the same primes; Minkowski permits the same two common integers across the whole stack, with right side \(L n^{-c}\sum_t B_t^2\). This assertion is for any fixed family of old decorations, not for the mode-dependent supremum over all such families.

## 3. Consequence, and the precise remaining adaptivity

At all these polynomial-height \(\lambda\)'s the original (undecorated) positive projector still has its legitimate scalar supply \( \sum_q C_q^1(0;\lambda)\gg B^2/L\) by actual rowwise eligibility and Cauchy over the genuine bank; it retains the earlier original vertical/private payments. Therefore typical common \(\lambda,a\) cannot turn it into a comparably large centered unit mode even after multiplying by a prescribed original B09 phase. This is a real weighted same-source obstruction, not a completion or an \(a=0\) phase trick.

One can also allow a common post-combination of \(n^{o(1)}\) predeclared decoration families with bounded coefficients depending on the sampled \((\lambda,a)\), **provided those coefficients are common across the whole summed bank for each family**: apply the triangle inequality in \(L^2\) to (7). Unrelated prime-by-prime adaptive coefficients are not covered; they can change the pointwise mean in (2). A genuinely \(\lambda\)-dependent physical kernel evaluated at its own zero-projection slope, a specifically engineered exceptional common shift, or a different old-B09 operator placement may still have true additional information. No claim about individual shifts, arbitrary adaptive mode choices, or the main scalar estimate follows.

[Exact finite regression](../experiments/support-decorated-secant-unit-shift.js) uses the genuine nonpure \(t=793520\) integer roster and the same four authentic signed-isolation masks as the plain version. With nonseparable signed native moment decorations (not asserted to be B09 on those example primes), all 849,052 sectors verify the weighted centered synthesis, both one-dimensional shift and two-dimensional complex-algebra averaging identities in their signed specialization, and the exact literal denominator divisibility. The arithmetic claims in (1) are separately proved in the preceding note.


## 4. Repeating the shifted unit measurement does not remove its principal part

The **uncentered** product of two or more independent shifted unit modes can in fact show a full-scale positive lower. It is important to locate exactly where it comes from. Fix \(J\ge2\), permit different prescribed nonprincipal \(\chi_j\) at the same \(q\), and use
\[
 K_q(\mathbf a;u)=\prod_{j=1}^J
     \overline{\chi_j(a_j)}\,\chi_j(a_j+u).
\]
This is still on the one actual physical pair difference \(u=\pi_\lambda(V)\); these auxiliaries do not produce extra original raw records. With independent \(a_j\bmod q\),
\[
 \mathbb E_{\mathbf a}K_q(\mathbf a;u)
   =(1_{u=0}-1/q)^J
   = c_J 1_{u=0}+(-1/q)^J,\qquad
 c_J=(1-1/q)^J-(-1/q)^J .
\]
So with \(M=1\), averaging before removing principal phases yields a contribution \(\asymp \sum_q C_q^1(0;\lambda)\), at the unthinned original scale. This lower is real but does **not** prove a nonprincipal transfer. Its constant Fourier component in \(u\) contributes
\[
 \sum_q B_q^2\bigl(c_J/q+(-1/q)^J\bigr),
\]
which is already of that very scale, and their difference in the mean is \(c_J\sum_q\Delta_q(\lambda)\), power-small by §1. This distinction holds also if the chosen \(\chi_j\)'s are not inverses, so avoiding coincident principal characters alone does not solve it.

Remove the actual \(u\)-constant mode for **each** choice of shifts by replacing \(K_q(\mathbf a;u)\) by \(K_q(\mathbf a;u)-q^{-1}\sum_vK_q(\mathbf a;v)\). With the original decorated pair weights this just inserts the centered coefficients \(\widetilde C_q^M(u;\lambda)=C_q^M(u;\lambda)-T_q^M/q\). For one shift the exact uncentered covariance of the two kernel values at \(u,v\) is
\[
 A_j(u,v)
   =1_{u=v}-q^{-1}-q^{-1}\chi_j(u)\overline{\chi_j(v)}.
\]
The last term removes \(a_j=0\), where the calibrated character is zero. Independence gives covariance \(\prod_j A_j(u,v)\); diagonals have modulus at most one, off-diagonals at most \((2/q)^J\). Consequently the mean-square of the centered kernel on one \(q\) is at most
\[
 \sum_u|\widetilde C_q^M(u;\lambda)|^2+
 \bigl(2/q\bigr)^J\Big(\sum_u|\widetilde C_q^M(u;\lambda)|\Big)^2 .
\]
After averaging \(\lambda\), the first term is bounded by \(E_q(V)\) from (6), and the second by \(O_J(B^4/q^J)\). The mean equals \(c_JD_q^M(\lambda)\). Therefore the mean-square bound (7) extends to every fixed \(J\) after this true principal deletion (use §2 for \(J=1\)). The common shifts \(a_1,\ldots,a_J\) may again each be a single polynomial-height global integer: only two distinct prime residues for each shift occur in the variance calculation; independent sampling of the \(J\) common integers still gives pairwise CRT error up to the fixed factor \(J\). This proof does not apply to shifts coupled to the unobserved \(u\) of each pair.

[Two/three-shift regression](../experiments/support-decorated-secant-multishift.js): 373,151 exact sectors from actual \(t=11339\) signed-isolated pure integer rows at \(23,29,41\); checks the genuine uncentered positive mean, its constant component, and the true centered covariance with the zero-shift correction. No continuum completion or transfer across inequivalent relative words is used.


### One-coordinate adaptive gauges do not repair the principal subtraction

There is a limited but useful \(\lambda\)-adaptive extension. Multiply the shifted-product kernel by any function \(g_{q,\lambda}(u)\) of the **same projected difference** \(u\), with \(|g|\le1\), possibly chosen after the projection and with arbitrary variation in \(u\). Assume just that its value \(g_{q,\lambda}(0)\) was fixed before \(\lambda\) (and that \(g\) is not chosen after seeing the new shifts). Every genuine additive gauge \(g_{q,\lambda}(u)=e_q(\xi_{q,\lambda}u)\) meets this assumption, even if \(\xi_{q,\lambda}\) varies arbitrarily. Remove the actual constant mode of the *resulting multiplied kernel*; removing the constant of the old untwisted kernel instead is not the same operation. The tested coefficients are now
\[
             h(u)=\big(C_q^M(u;\lambda)-T_q^M/q\big)\,g_{q,\lambda}(u).
\]
Their \(\ell^2\) norm is dominated by the original centered norm in (6). For \(J\ge2\) the preceding covariance bound is unchanged; for \(J=1\) the covariance matrix \(A_1\) is the identity minus the two positive semidefinite rank-one matrices \(q^{-1}\mathbf 1\mathbf 1^*\) and \(q^{-1}\chi\chi^*\), so its quadratic form is at most \(\sum |h|^2\) directly. The conditional mean is
\[
 c_J g_{q,\lambda}(0)D_q^M(\lambda)
       +(-1/q)^J\sum_u h(u)
\]
for any \(J\ge1\). The first term is paid as in §1 by incorporating the fixed \(g_{q,\lambda}(0)\) into \(M_q\), and a factor \(c_J(q)\) of modulus at most one. For the second term, use
\[
 \sum_q q^{-J}\big|\sum_u h(u)\big|
 \le \left(\sum_q q^{1-2J}\right)^{1/2}
      \left(\sum_q\sum_u |C_q^M(u;\lambda)-T_q^M/q|^2\right)^{1/2},
\]
and average its square over \(\lambda\) by (1),(6). This is power-saving even for one shift. Thus arbitrary one-coordinate adaptive gauges of this kind cannot rescue the centered coherent transfer through the same projected phase. This claim is not an assertion that the zero-frequency line in this difference variable is the zero line of a distinct B09 observable, nor does it cover arbitrary tests of two separately projected row features or of the independent original outer leaves.


## 5. Conditioning the constant on the actual right row allows bivariate adaptive gauges

There is an additional extension which keeps a genuine independently named right row. Allow a bounded \(g_{q,\lambda,F}(u)\) for each actual \(F\), chosen before the new shifts, with \(g_{q,\lambda,F}(0)\) fixed before \(\lambda\). It may otherwise depend on \(F,\lambda,u\), hence on *both* separately projected row values \(z_F,z_F+u\). For example an arbitrary new \(q\)-additive slope chosen from the actual right record is allowed in \(g_F(u)=e_q(\xi_{q,\lambda,F}u)\). Here subtract the genuine constant of \(K_q(\mathbf a;u)g_{q,\lambda,F}(u)\) **conditional on that actual \(F\)**. A single unrelated global Fourier zero would not give the following identity.

For fixed \(F\) let \(\mu_F(s)=\sum_{E:z_E=s} b_E M_q(E,F)\), \(A_F=\sum_E b_E M_q(E,F)\), with the same two old eligible masks. After this precisely conditioned constant subtraction the aggregate coefficient for the shared shift law is
\[
 H_q(u;\lambda)=
   \sum_F b_F \big(\mu_F(z_F+u)-A_F/q\big)\,g_{q,\lambda,F}(u).
 \tag{8}
\]
No right row has been copied or filled in after the shift: all occur with their original \(b_F\); the single identical shift kernel is still applied to the sum (8). Weighted Cauchy in the actual \(F\)'s and translation in \(u\) give
\[
 \sum_u |H_q(u;\lambda)|^2
 \le B\sum_F b_F \sum_s|\mu_F(s)-A_F/q|^2 .
\]
Average in \(\lambda\bmod q\) separately for each actual fixed \(F\). The row atoms \(b_E M_q(E,F)\) are fixed, so the same two-coordinate projection identity gives \(\mathbb E_\lambda\sum_s|\mu_F(s)-A_F/q|^2\le E_q(Z)\); its potentially complex equal-point weights are dominated by the original positive ones. Therefore
\[
 \sum_q\mathbb E_\lambda \sum_u |H_q(u;\lambda)|^2
   \ll B^2\sum_q E_q(Z)\ll L B^4 n^{-\gamma}.
 \tag{9}
\]
Here one can avoid a separate pair-difference estimate altogether. In the earlier identical undressed row case there is also the same immediate finite Young inequality \(E_q(V)=\|\mu_q*\mu_q^\vee\|_2^2\le B_q^2 E_q(Z)\) (the preceding note's exact rational difference bound is an independent stronger arithmetic statement).

The Fourier mean term in (8) is \(H_q(0;\lambda)=D_q^{M'}(\lambda)\) with \(M'_q(E,F)=M_q(E,F)g_{q,\lambda,F}(0)\), which is fixed before the sampled \(\lambda\). The rest of the mean and covariance use (9) exactly as at the end of §4, by replacing \(h\) with \(H_q\). Thus the decorated RMS bound survives arbitrary bivariate state tests **off the true coincidence**, and arbitrary predetermined actual-right-row weighting on that coincidence, with the stated conditional principal removal. It does not permit a new arbitrary \(\lambda\)-dependent value on the diagonal \(z_E=z_F\). That would weight the centered coincidence by a prime-by-prime adaptive selector and forfeits the mean cancellation in (2). Nor is this conditional Fourier zero a replacement for any differently defined zero-frequency sector in an original B09 operator.
