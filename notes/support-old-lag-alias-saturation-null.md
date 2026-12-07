# Near-minimal raw diagonals are coherent complete local nulls

**Unrestricted scalar theorem OPEN.** This gives a stable, exact-rootwise null regime for [the literal CRT contraction and the additional true old-lag projector](support-literal-alternate-rootwise-crt-splice.md). It does not infer near-minimal raw diagonal from hypothetical excess. In one optional genuine denominator-character port the complete null has size \(O(1)\) per pure inert prime, smaller than the universal rootwise operator scale.

## 1. Aliases force a sharp lower for the raw diagonal, with stability

Let \(Q\) be squarefree, \(P=\min_{p\mid Q}p\), \(k=\omega(Q)\), and suppose all factors are good for the fixed cubic. Write \(d=3^k\). For one real root weight \(w\), let
\[
 F(\beta)=\sum_xw(x)e(\beta f(x)),\quad
 \Gamma_r(\beta)=\sum_{x\equiv r\bmod Q}w(x)e(\beta f(x)),\quad
 H(\beta)=\sum_r|\Gamma_r(\beta)|^2.
\]
Use \(D_Q=\int H^4\), \(T=\int |F|^8\). At any \(\beta\) with \(H>0\), define
\[
 x_h(\beta)=\frac{|F(\beta+h/Q)|^2}{QH(\beta)}, \qquad
 v_h(r)=Q^{-1/2}e_Q(-h f(r)),\qquad
 x_h=|\langle\Gamma/\sqrt H,v_h\rangle|^2 .
\]
At \(H=0\) take all \(x_h=0\). For each \(h\), \(x_h\le1\), and \(\sum_h x_h\le d\) by grouping the raw residues in the fibres of the literal map \(r\mapsto f(r)\bmod Q\). This alone yields \(D_Q\ge d^{-1}T/Q^3\).

There is a stronger estimate at the original growing prime scales: distinct \(v_h\) have absolute overlap at most \(\epsilon=2/\sqrt P\) by the complete cubic Weil bound at one of the factors where \(h-h'\) is nonzero; other factors cost at most one. Put \(\epsilon_* = C d P^{-1/4}\) with a sufficiently large absolute \(C\). The set \(x_h\ge\sqrt\epsilon\) has size at most \(d/\sqrt\epsilon\), and its Gram matrix has norm at most \(1+d\sqrt\epsilon\) by the row-sum bound. Consequently, for \(j=2,4\), with \(b=\max_h x_h\),
\[
             P_j(\beta):=\sum_h x_h(\beta)^j
                  \le (1+\epsilon_*) b^{\,j-1}+\epsilon_* .       \tag{1}
\]
Indeed the heavy set contributes at most \(b^{j-1}\) times its controlled total squared overlap, and the light contributes at most \(d\epsilon^{(j-1)/2}\). For pure inert moduli \(d\) can be replaced by one and the vectors are exactly orthonormal; then the error in (1) is zero.

Split the ordinary circle into \(\beta\in[0,1/Q)\) and its \(Q\) shifts. Since \(H\) is invariant under each shift, one gets the **exact positive identity**
\[
                         T = Q^3 D_Q\,\mathbb E_{\nu_Q} P_4(\beta),
 \qquad d\nu_Q(\beta)=Q H(\beta)^4\,d\beta/D_Q .
\]
In particular \(D_Q\ge(1-O(\epsilon_*))T/Q^3\). If \(D_Q\le(1+\rho)T/Q^3\), (1) gives \(\mathbb E_{\nu_Q}(1-b)\ll \rho+\epsilon_*\). At such a real slice choose a maximal alias \(h\); its normalized root-residue vector is within \(\sqrt{2(1-b)}\) in \(\ell^2\) of a scalar of modulus one times \(v_h\). This holds for the original folded data and does not identify any real root from a residue class.

## 2. Additional actual old lag, both real profiles at once

Let \(T_m\) be the original scalar mass with the **actual** old \(m\mid t\), with no raw-diagonal mask. Now take \(Q\mid m\) (if just the CRT signed term is of interest, any \(m\) can be replaced by \(\operatorname{lcm}(Q,m)\), because it already has \(Q\mid t\)). The exact extra lag projection is
\[
 T_m=\frac1m\sum_{j\bmod m}\int |F(\beta+j/m)|^4|F(\beta)|^4\,d\beta,\qquad
 D_{Q;m}=\frac1m\sum_{j\bmod m}\int H(\beta+j/m)^2H(\beta)^2\,d\beta .
\]
The formulas keep the true old \(t=G(E)-G(F)\), as in the CRT note: the added phase shifts only the two actual upper chord slots and their partners. Set \(j=j_0+h(m/Q)\), \(0\le j_0<m/Q\), and split the circle again into its \(Q\) shifts. The two sums over shifts in the numerator become independent. With \(\beta'=\beta+j_0/m\) and the probability measure
\[
 d\nu_{Q,m}(\beta,j_0)=\frac{Q^2}{mD_{Q;m}}\,H(\beta')^2H(\beta)^2\,d\beta ,
 \quad 0\le\beta<1/Q,\quad 0\le j_0<m/Q,
\]
the exact ratio is
\[
                         T_m=Q^2D_{Q;m}\,
                                   \mathbb E_{\nu_{Q,m}}\big[P_2(\beta')P_2(\beta)\big].  \tag{2}
\]
Thus \(D_{Q;m}\ge(1-O(\epsilon_*))T_m/Q^2\), with no assumption that \(T_m\) itself takes its Jensen-baseline value. If \(D_{Q;m}\le(1+\rho)T_m/Q^2\), equation (1) bounds the product in (2) by \(b(\beta)b(\beta')+O(\epsilon_*)\), and hence both original normalized profiles are simultaneously close to individual cubic chirps with average squared distance \(O(\rho+\epsilon_*)\). The maximizing chirps at the two endpoints need not have the same label.

This near-equality has a signed consequence on exactly the original root-product stock. Let \({\cal N}_Q(\xi,\chi)\) denote the complete finite old \(C,G\bmod Q\) contraction of the same literal \(H'\), denominator live cut, and optional \(\chi(D')\), with each root coefficient equal to \(1/\sqrt Q\). Let \(S_{\xi,\chi}(Q,m)\) be the actual original CRT signed sum with the extra genuine \(m\mid t\). The finite contraction in its integrand is invariant under replacing either normalized endpoint profile by that profile multiplied by any cubic chirp \(e_Q(-h f(r))\): the phases produced are on the old upper/lower score differences, zero modulo \(Q\) on the same billed sample. Overall complex scalars of modulus one likewise cancel. Apply the polarized finite bound \(C_0^k Q^2/q_L\) to each of the eight terms in telescoping the replacement by the two nearest unit chirps. With (2) and averaging the \(\ell^2\) distances, this gives
\[
 S_{\xi,\chi}(Q,m)
   =D_{Q;m}\,{\cal N}_Q(\xi,\chi)
      +O\!\left(C_0^k\frac{Q^2}{q_L}D_{Q;m}
                      \sqrt{\rho+\epsilon_*}\right).         \tag{3}
\]
The finite \({\cal N}_Q\) factors over the actual primes. Unshifted live guards of bounded rootwise Fourier L1 can be kept on each side of this comparison; adaptive whole-row weights or absolute values per exact \(C,G\) box are not included. Thus closeness to the smallest possible raw diagonal has a genuine local-null interpretation, not just an inequality with an unknown absolute constant. No implication from \(T\) excess to the small \(\rho\) premise is asserted.

## 3. A sharper complete pure inert null for the true denominator character

For \(f(x)=x^3\), \(p\equiv2\bmod3\), and any nonprincipal \(\chi\) on the **alternate denominator** \(D'\), the complete value satisfies \(|{\cal N}_p(\xi,\chi)|=O(1)\), uniformly in the additive frequency (which may be zero). This is stronger than the general \(O(p)\) local rootwise estimate at active primes, but is not a statement about the old scalar's character.

Use the complete binary dictionaries of the direct CRT proof, now
\(H_z(d)=p^{-1}\#\{(x,y):x-y=d,\ x^3-y^3=z\}\). The two-sign factor of (3) in that proof is bounded if each of its \({\cal G}^\pm\)'s has Frobenius square \(O(1)\). For \(d=0\) the score must be zero. For the other side's gap, the exact boundary sum
\(\sum_{d\ne0}\chi(d)H_z(d)\) is \(O(p^{-1/2})\): completing the midpoint gives
\(H_z(d)=p^{-1}(1+\chi_2((4z-d^3)/(3d)))\), where \(\chi_2\) is quadratic. The constant term sums to zero. Substitute \(d^3\) in the other term, to obtain a Jacobi sum for the cube-pullback of \(\chi\chi_2\) and \(\chi_2\); at \(z=0\) it vanishes because \(\chi\ne1\), or directly because no nonzero gap has zero score. These boundary rows/columns thus cost \(O(1)\) in Frobenius square.

For \(d\ne0\) the normalized dictionary has ordinary unnormalized Fourier transform in \(z\)
\[
 \widehat H_d(\lambda)=
 \begin{cases}
 1,&\lambda=0,\\
 p^{-1}\tau_{\chi_2}\chi_2(-3\lambda d/4)e_p(-\lambda d^3/4),&\lambda\ne0.
 \end{cases}
\]
In the transform of the \({\cal G}\) matrix over both score labels, for \(d,d'\ne0\) put
\(D=d-d'\ne0,\ R=(d+d')/(d-d')\ne\pm1\), and
\(d=D(R+1)/2,\ d'=D(R-1)/2\). The effective Fourier variables are \(\lambda=\alpha-cR,\lambda'=\beta+cR\) with \(c=\pm \xi/2\), depending on the chosen sign. When both are nonzero, the \(D\)-sum is \(\sum_{D\ne0}\chi(D)e_p(-D^3 A_R/32)\), where \(A_R=(\alpha-cR)(R+1)^3+(\beta+cR)(R-1)^3\). Cube substitution makes it a genuine Gauss sum with character \(\chi^{1/3}\) (unique because \(3\nmid p-1\)), magnitude at most \(\sqrt p\), and zero when \(A_R=0\). The remaining \(R\) character, up to a constant unit, is
\[
 \chi_2\big((\alpha-cR)(\beta+cR)(R^2-1)\big)\,
              \overline{\chi^{1/3}}(A_R).
\]
For \(\alpha\ne c,\ \beta\ne-c\), its root at \(R=1\) is privately simple in the quadratic factor, because \(A_R(1)=8(\alpha-c)\) is a unit. So this mixed Kummer sum is \(O(\sqrt p)\) by the rank-one Weil bound, independently of the order of \(\chi\). The two midpoint Gauss normalizations give the prefactor \(p^{-1}\) after their magnitudes, proving \(\widehat{\cal G}=O(1)\). At the at most \(2p\) exceptional score-frequency pairs use \(O(\sqrt p)\).

If \(c\ne0\), there are at most two \(R\)'s with exactly one effective \(\lambda\) zero. The \(D\)-sum there is a Gauss sum after cube substitution (the character may be principal, giving size one), and the remaining \(p^{-1/2}\) from the nonzero midpoint factor pays it. If both are zero the \(D\)-sum is zero. For \(c=0\) and exactly one of \(\alpha,\beta\) zero, the same substitution gives the character \(\overline\chi(R-1)\) (or \(R+1\)) after the nonzero midpoint factor when \(\chi\chi_2\) is nonprincipal. Its complete punctured sum is \(O(1)\); when \(\chi\chi_2\) is principal the \(D\)-sum has size one and the remaining quadratic factor has \(O(1)\) complete punctured sum. These cases also fit the exceptional \(O(\sqrt p)\) budget. Two-dimensional Parseval for the \(O(1)\) generic and \(O(\sqrt p)\) exceptional transform therefore proves \(\sum|\mathcal G^\pm|^2\ll1\), and Cauchy gives the asserted complete null. For a pure inert squarefree \(Q\) with every local denominator character nonprincipal, this gives \({\cal N}_Q=O(C^k)\).

The [exact finite regression](../experiments/check_support_old_lag_alias_stability.js) checks nine real old-lag alias identities before integration, 1,640 actual pure finite midpoint Gauss identities, 170 boundary Jacobi tests, and thirty complete null norms for quadratic and full-order characters with zero or nonzero additive frequency. None of these checks equates the alternate denominator character with the actual old canonical integer.
