# Direct CRT bound for the literal alternate, with original root-product weights

**Unrestricted scalar \(E_8\) OPEN.** This shorter proof supersedes the single-prime upper in [the scalar Weyl splice](support-literal-alternate-rootwise-scalar-splice.md), and works for a whole squarefree CRT product without multiplying injective tensor norms. It uses the unchanged old exact \(C\), old native \(Q\mid t\), and the literal alternate phase, in the global signed contraction without per-bin absolute values. It cannot take arbitrary adaptive four-root weights. The new denominator character below, when used, is on the **literal alternate denominator**, not the old canonical integer \(\mathcal A\).

## 1. Statement with the exact positive reference quantity

Let \(Q\) be squarefree with all \(p\mid Q\) larger than \(3\) and prime to the leading coefficient of a fixed cubic \(f\). Write \(k=\omega(Q)\), and set
\[
 {\cal D}_Q(w)=\int_{\mathbb R/\mathbb Z}
    \left(\sum_{h\bmod Q}
       \left|\sum_{x\equiv h\bmod Q}w(x)e(\beta f(x))\right|^2\right)^4d\beta.
\]
For identical real weights this is actual same-four-raw-residue mass inside the exact scalar equation, not a replacement uniform measure or an approximation. Let \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\) be physical crossed rows, \(C(E)=f(x)-f(y)-f(X)+f(Y)\), \(G(E)=f(x)-f(y)\). Use
\[
 C(E)=C(F)\ \text{over the integers},\qquad G(E)\equiv G(F)\pmod Q,
\]
and nonzero units modulo \(Q\) for both literal alternate denominators. For additive frequency \(\xi\bmod Q\), optionally take a product character \(\chi=\prod_{p\mid Q}\chi_p\) of the actual alternate denominator product \(D'\). Write
\[
 q_L=\prod_{\substack{p\mid Q:\\ \xi_p\ne0\ \text{or}\ \chi_p\ne1}}p.
\]
On these same eight roots and with physical root-product weights,
\[
 \left|\sum_{\text{stated sample}} w(E)w(F)e_Q(\xi H')\chi(D')\right|
       \ \ll\ C_0^k\,\frac{Q^2}{q_L}\,{\cal D}_Q(w).          \tag{1}
\]
The notation \(e_Q(z)=\exp(2\pi i z/Q)\) includes the standard unit CRT rescalings in the local \(\xi_p\). With eight separate rootwise coefficients the right side may use \(\prod_{i=1}^8{\cal D}_Q(w_i)^{1/8}\) instead. For an everywhere active additive mode alone the factor is \(C_0^k Q\). No squarefree product is presumed to be primordial or paid by this upper; it is the actual \(Q\) placed in the original old congruence.

## 2. Fold the \(C,G\) congruences by the genuine own-root differences

Set \(d_x=x-u,\ d_y=y-v,\ d_X=X-U,\ d_Y=Y-V\) modulo \(Q\). The two original congruences (the first implied by exact equality) give
\[
 z=f(x)-f(u)=f(y)-f(v),\qquad
 z'=f(X)-f(U)=f(Y)-f(V).
\]
The literal \(H'\) from the original alternate recut is then exactly
\[
 H'=\frac{z-z'}2
    \left(\frac{d_x+d_X}{d_x-d_X}+\frac{d_y+d_Y}{d_y-d_Y}\right),
 \qquad
 D'=(d_x-d_X)(d_y-d_Y).                                    \tag{2}
\]
This uses the genuine midpoint identity and the literal nonzero denominators; it does not need phase approximation, a new positive co-bin, or an auxiliary polynomial curve. In particular both additive and denominator-character factors separate into two binary kernels **after** freezing the two own-root score differences \(z,z'\).

Insert the congruence of \(C\) along with its exact orthogonality, harmlessly, and enforce the exact \(C\) over \(\beta\in\mathbb R/\mathbb Z\). At each \(\beta\), fold rootwise to \(\Gamma_h=\sum_{x\equiv h}w(x)e(\beta f(x))\). Normalize by \(g=\|\Gamma\|_2\) (zero integrand if \(g=0\)), and write \(\theta=\Gamma/g\),
\[
 H_z(d)=\sum_{\substack{x-y=d\bmod Q\\f(x)-f(y)=z\bmod Q}}
                         \theta_x\overline{\theta_y}.
\]
Then the normalized pointwise scalar is exactly
\[
 \sum_{z,z'\bmod Q} {\cal G}^{+}_{z,z'}\overline{{\cal G}^{-}_{z,z'}},\qquad
 {\cal G}^{\pm}_{z,z'}=
 \sum_{\substack{d,d'\bmod Q\\d-d'\in(\mathbb Z/Q)^\times}}
 H_z(d)\overline{H_{z'}(d')}\,
 e_Q\!\left(\pm\frac{\xi(z-z')}{2}\frac{d+d'}{d-d'}\right)
 \chi^{\pm}(d-d').                                         \tag{3}
\]
Here \(\chi^+=\chi,\ \chi^-=\overline\chi\); this is necessary because conjugating the minus factor must reproduce the **same** original \(\chi\) on the second denominator. Both signs are literal. They are not interchangeable: off the score diagonal, treating (3) as a positive square would not be justified. For eight separate physical root weights there are four corresponding binary dictionaries, each built from a pair of normalized rootwise vectors, and the two factors in (3) need not be conjugates as functions of their inputs. Their bounds below are identical.

It therefore suffices to show
\[
                   \sum_{z,z'} |{\cal G}^{\pm}_{z,z'}|^2
                  \ll C_0^k Q^2/q_L                       \tag{4}
\]
for both signs. Cauchy in (3) and integration against \(g^8\) then give (1). For eight coefficients integrate the product of their eight earlier rootwise norms by Hölder, giving the polarized assertion without a symmetry assumption.

## 3. Genuine CRT bound for the binary factor

Here is a factorwise partition of one binary sum in (3). It can be made independently for the two signs because (4) takes their separate second moments. For an active prime \(p\mid q_L\) there are two cases.

* If the local additive coefficient \(\xi_p(z-z')/2\) is nonzero, or \(\chi_p\) is nonprincipal, and **both actual gaps are units**, the operator on these two unit gap variables has norm \(O(\sqrt p)\). Indeed set \(r=d'/d\), and factor \(\chi(d-d')\) as a unary \(\chi(d)\) times \(\chi(1-r)\). This is multiplicative convolution by a rank-one character with a private simple additive pole at \(r=1\) when the additive coefficient is nonzero, so every Mellin eigenvalue is \(O(\sqrt p)\) by the finite-field Weil bound. With zero additive coefficient and nonprincipal \(\chi_p\), one can also use the additive Gauss convolution bound on the full field for \(\chi(d-d')\); restricting to units cannot increase its norm.
* If a required gap is zero, the other gap must be a unit. The zero gap forces its score \(z\) or \(z'\) to be zero at that prime. This local kernel is a bounded separable factor: the ratio in (3) is \(1\) or \(-1\), and any denominator character depends on the only nonzero gap. If the local additive coefficient is zero and the character principal, the entire local kernel is simply \(J-I\), with \(J\) the all-one matrix and \(I\) the identity. At an active prime where this last case occurs, necessarily \(z=z'\bmod p\).

At an inactive prime there is always \(J-I\), with no score restriction. Split the genuine zero-gap patterns and the score patterns above as needed. The total number of patterns is \(C_1^k\). For one such pattern let \(D\) be the primes using the \(\sqrt p\) matrix, and \(S\) its complement. At a prime in \(D\) both gaps are units by construction. At a prime in \(S\) either a pattern has at most \(p\) choices of the ordered scores (one zero or equality if active), or \(p^2\) if inactive. Thus the ordered choices \((\sigma,\sigma')=(z_S,z'_S)\) have at most \(C_1^kQ_S(Q/q_L)\) members, where \(Q_S=\prod_{p\in S}p\).

For clarity the bound on the \(S\)-part is **not** an exchange of an \(\ell^1\) and an \(\ell^2\) norm. Expand each \(J-I\) on \(S\). For \(J\) and rank-one factors, sum the gap coordinate into its own input; for \(I\), use Cauchy over the shared gap coordinate after the \(D\)-operator estimate. For every fixed \((z,z')\), each resulting pairing is bounded by
\[
 C_2^k\sqrt{Q_D}
 \left\|\sum_{d_S}|H_z(d_D,d_S)|\right\|_{\ell^2_{d_D}}
 \left\|\sum_{d'_S}|H_{z'}(d'_D,d'_S)|\right\|_{\ell^2_{d'_D}}. \tag{5}
\]
Indeed the square-sum over any shared \(I\) indices is no larger than the square of the full \(\ell^1\) sum at each \(d_D\). The estimate in the \(D\) coordinates tensors the actual one-dimensional linear \(\ell^2\) operators, not the desired multilinear norm for entangled root vectors.

For fixed \(\sigma=z_S\) define \(N_z(d_D)=\sum_{d_S}|H_z(d_D,d_S)|\). Crucially
\[
            \sum_{z_D,d_D\ {\rm unit}}N_{(z_D,\sigma)}(d_D)^2
                  \le 2^{|D|}9^{|S|}.                     \tag{6}
\]
For each \((z_D,d_D)\), at most \(2^{|D|}\) actual pairs \((x_D,y_D)\) solve the difference and gap equations, since each nonzero gap gives a true quadratic. For each such pair, sum in \(S\) over the genuine matching graph \(f(x_S)-f(y_S)=\sigma\), of degree at most \(3^{|S|}\) in either variable. Cauchy bounds the latter absolute sum by \(3^{|S|}\|\theta(x_D,\cdot)\|_2\|\theta(y_D,\cdot)\|_2\). Squaring over the bounded \(D\)-fibres and then summing all \((z_D,d_D)\) counts each \((x_D,y_D)\) once. Normalization gives (6), also for two distinct root vectors without assuming they factor over the primes. In particular there is no commutation of independent CRT weights with the actual original weights.

Square (5), sum \(z_D,z'_D\) using (6) twice, then sum the \(S\) score labels. This costs \(C_3^kQ_DQ_S(Q/q_L)=C_3^kQ^2/q_L\). Cauchy over the bounded-exponential number of patterns proves (4). This includes the cases with all active factors, partially inactive factors, and arbitrary root vectors entangled across primes.

## 4. What the improvement does and does not supply

This proof takes a true global common-frequency sum, with exact outer score orthogonality, on the original unmasked root-product measure. Separable physical root tests and fixed old \(C,G\) residue guards of bounded Fourier L1 can be restored by polarization. An arbitrary exact-\(C\) adaptive row selection, or sum of absolute values in all exact \(C,G\) blocks, cannot be inserted by this argument. Nor does \(\chi(D')\) equal an arbitrary character of the old canonical integer or its literal old Mellin word.

For example on a genuinely untrimmed rootwise population with an independent bound \({\cal D}_Q(w)\le B^k T/Q^3\), the purely additive global mode in (1) is \(O((C_0B)^kT/(Qq_L))\). That would extend common unshifted broad boxes for this operator down to per-prime density \(p^{-1+\epsilon}\) at the bank scales; it is conditional on the same stock's \({\cal D}_Q\), not the cap from a differently trimmed population. There is no claim an excess-only coherent lower follows. The true \(n^5\) [interval null baselines](support-interval-seven-class-tangent-baseline.md) remain, and the original global positive/pricing gap remains open.

The [finite CRT regression](../experiments/check_support_rootwise_alternate_crt_splice.js) compares the original physical four-root pair contraction to the direct binary formula (3) on \(Q=35,55\), both pure and nonpure cubic, entangled root profiles and primitive, partly inactive and null additive frequencies. It checks 1,703,408 live in-equation terms, including genuine zero-score/nonzero-gap exceptional branches, and 10,172 distinguishing opposite-sign evaluations. It is a regression of the exact pairing, not a substitute for the uniform conductor proof.

## 5. Exact extra actual-lag projectors and weighted short windows

For the identical real root weights in (1), put \(t=G(E)-G(F)\) over the integers. Write \({\cal D}_{Q;\varphi}(w)\) for the true old scalar mass with all four corresponding raw residues matched modulo \(Q\), now weighted by \(\varphi(t)\). Suppose \(\varphi:\mathbb Z\to\mathbb C\) is positive definite in the explicit form \(\varphi(t)=\int e(\eta t)\,d\nu(\eta)\) for a finite **nonnegative** measure on the circle. No assertion about absolute values of arbitrary per-lag coefficients is used. Then for the same old \(Q\) signed phase in (1),
\[
 \left|\sum_{\text{stated sample}}\varphi(t)\,w(E)w(F)e_Q(\xi H')\chi(D')\right|
   \ll C_0^k\frac{Q^2}{q_L}\,{\cal D}_{Q;\varphi}(w).         \tag{7}
\]
In particular an additional fixed **actual \(m\mid t\)**, for any integer \(m\ge1\) including a higher power of an original native prime, may be put in both sides with no substitution of a different lag or conditioning on unobserved scores. This is a global bound for a preselected extra divisor, not authorization to enumerate record-dependent divisors or to change their selection cost.

For the proof, set \(H(\beta)=\sum_r|\Gamma_r(\beta)|^2\) as in (3) before normalizing. Inserting the actual phase \(e(\eta t)\) shifts \(\beta\) by \(\eta\) on the top two real slots of each copy, but does not shift either lower slot. The pointwise polarized bound before Hölder therefore uses
\[
                 H(\beta+\eta)^2H(\beta)^2 .
\]
Integrate \(\beta\) and then average the same nonnegative estimates against \(\nu\). In the expansion of this last nonnegative correlation, its Fourier coefficients at \(\eta\) are precisely the ordinary actual \(t\)-multiplicities with both top and both lower raw types paired **component by component modulo \(Q\)**. Indeed each \(H\) represents one native raw-equal pair, and the \(\beta\) integral requires the two true score lags to agree; the shifted upper two factors read \(t\). Thus integrating \(\nu\) does not lose the conditioning in the majorant: it gives exactly \({\cal D}_{Q;\varphi}(w)\). For \(1_{m\mid t}\) take the uniform measure on the fractions \(j/m\), \(0\le j<m\). A triangular genuine short window \(\max(1-|t|/J,0)\) for integer \(J\ge1\) likewise uses its nonnegative Fejér density. A window translated to a nonzero lag, or arbitrary signs of lag, need not have this property. In particular no inequality for a moved interval is inferred by saying its Fourier coefficients have the same absolute values.

The optional residue-unity guards depending on old \(C,G\), or on separate rootwise linear features, may be applied as in §4, using a bounded Fourier L1 ledger before this argument. The proof of (7) alone does not claim that these auxiliary lag projectors preserve positive mass at their unrestricted scale, or eliminate the actual real repeated-root terms.
