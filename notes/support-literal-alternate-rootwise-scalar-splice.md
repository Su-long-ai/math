# Square-root-of-size signed bound for the original unrefined scalar contraction

**Unrestricted scalar \(E_8\) OPEN.** On the original root-product stock, at the actual old prime and with its exact literal alternate additive phase, a direct scalar Fourier splice gives \(O(p)\) times the four-raw-residue diagonal. This gains a factor \(p^{1/2}\) over applying the \(O(p^{3/2})\) complete raw operator and summing block absolute values. The restrictions differ: this result sums the same frequency over the true \(C,G\) boxes *without taking absolute values inside*, and does not tolerate arbitrary whole-row weights or a nonprincipal old Mellin factor. A sign in the last step is important: the resulting binary receiver pairing uses opposite frequencies, not a positive sum of squares.

## 1. Exact original measure and assertion

Let \(f(z)=z^3+\kappa z\), \(p>3\), and \(w\) be real root weights supported on an arbitrary true \(A\). Work with physical rows \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\), with \(C(E)=f(x)-f(y)-f(X)+f(Y)\), \(G(E)=f(x)-f(y)\), and the true old sample
\[
 C(E)=C(F)\ \text{exactly},\qquad G(E)\equiv G(F)\pmod p.
\]
In particular \(p\mid t\) for the actual old lag \(t=G(E)-G(F)\), not a substituted cross-score mark. Put \(w(E)=w(x)w(y)w(X)w(Y)\). The literal \(H'\) and its two geometric denominator cuts are those of [the centered projection frame](support-native-alternate-centered-projection-frame.md). For \(\xi\ne0\) put
\[
 {\cal T}_\xi=\sum_{\text{that sample}} w(E)w(F)
     1_{\Delta d_1\Delta d_2\not\equiv0}e_p(\xi H') .
\]
For a single root weight define
\[
 D_p(w)=\int_{\mathbb R/\mathbb Z}
   \left(\ \sum_{r\bmod p}\left|\sum_{x\equiv r\bmod p}w(x)e(\beta f(x))\right|^2\right)^4d\beta.
\]
For the real identical weights this is precisely the original true equal-\(C\) mass when both physical four-root rows have the **same raw type** modulo \(p\); the old score congruence is then redundant. We prove
\[
                    |{\cal T}_\xi|\ \ll\ pD_p(w). \tag{1}
\]
More generally with eight separate rootwise factors \(w_i\) (complex allowed), the bound is \(p\prod_iD_p(w_i)^{1/8}\), up to an absolute constant. The argument works on all indicated primes, not just inert pure cubes. The coefficient of the cubic can be any unit modulo \(p\) without changing the proof.

## 2. The true projection squares splice directly into scalar Fourier

Use \(c=\xi/2\). Equation (2) of the projection frame writes \({\cal T}_\xi\) as a sum of squares over slopes \(u_1,v_1\), their two intercepts, and the **original** \(C,G\bmod p\), minus \(p^2D_p(w)\) and the one-column alias correction. (Here \(u_1,v_1\) are slopes, not the raw roots of \(F\).) The alias graph has bounded row/column degree in every old bin, hence the correction has size \(O(pD_p(w))\). It is empty at pure inert primes. No physical row weights have been renormalized.

For a true crossed pair \((x,X)\) let
\[
 B_{u_1,I}(\beta,\gamma)=
 \sum_{(1-u_1)x+(1+u_1)X\equiv I}
            w(x)w(X)e(\beta(f(x)-f(X)))e_p(\gamma f(x)),\quad
 V_{u_1}=\sum_I|B_{u_1,I}|^2 .
\]
The sum of projection squares, before subtracting the diagonal, is exactly
\[
 \frac1p\sum_{\gamma\bmod p}\int_{\mathbb R/\mathbb Z}
   \sum_{u_1,v_1}
   V_{u_1}\big(\beta+c(u_1+v_1)/p,\gamma\big)\,
   V_{v_1}(\beta,\gamma)\,d\beta .                         \tag{2}
\]
This uses ordinary integer orthogonality for \(C\) and one finite character orthogonality for the actual old \(G\). On one row \(C\) is the difference of the two crossed-pair scores and \(G=f(x)-f(y)\); hence the four-root sum factors into the two real binary root sums. The lower binary sum has \(-\beta,-\gamma\), and taking absolute squares gives \(+\beta,+\gamma\) for real weights. The old prime is not selected again.

Write \(\beta=\beta_0+k/p\) with \(0\le\beta_0<1/p\). Let
\[
 \Gamma_j=\sum_{x\equiv j\bmod p}w(x)e(\beta_0 f(x)),\quad
 S=p\sum_j|\Gamma_j|^2,\quad
 \theta_j=\Gamma_j/(\sum|\Gamma|^2)^{1/2},\quad
 b_{k,r}=\frac1p\left|\sum_j\theta_j e_p(k f(j)+rj)\right|^2 .
\]
If the denominator is zero the entire integrand is zero. The nonnegative matrix \(b\) has row sums one and column sums \(J_r\le3\), because \(f(j)\) has fibres of size at most three. For a unit-cube permutation those column sums are exactly one; this special case is not needed. Fourier on the intercept gives
\[
 V_{u_1}(\beta_0+k/p,\gamma)=
   \frac{S^2}{p}\sum_{\lambda\bmod p}
                b_{k+\gamma,\lambda(1-u_1)}
                b_{k,-\lambda(1+u_1)} .                    \tag{3}
\]

Put \(E_\tau(r,s)=\sum_k b_{k+\tau,r}b_{k,s}\); its two marginals are \(J_r,J_s\). In (2), the sum over \(k,\gamma\) can now be performed *exactly as a product of two correlations*: set \(\tau=c(u_1+v_1)\) and
\[
 (r_1,r_2)=(\lambda(1-u_1),-\lambda(1+u_1)),\qquad
 (r_3,r_4)=(\mu(1-v_1),-\mu(1+v_1)).
\]
The integrand in \(\beta_0\), including the old \(1/p\), is
\[
             \frac{S^4}{p^3}
             \sum_{u_1,v_1,\lambda,\mu}
                  E_\tau(r_1,r_3) E_\tau(r_2,r_4).           \tag{4}
\]
Here \(D_p(w)=p^{-3}\int_0^{1/p} S^4\,d\beta_0\), by splitting the same real phase into its \(p\) shifts. Thus the subtraction of the **same raw diagonal** in (4) is \(p^2\) times its scalar prefactor, exactly.

## 3. A binary dual operator of norm \(O(\sqrt p)\)

Let
\[
 h_\zeta(r)=\sum_k b_{k,r}e_p(-\zeta k)
   =\sum_d H_\zeta(d)e_p(rd),\qquad
 H_\zeta(d)=\sum_{\substack{x-y=d\\f(x)-f(y)=\zeta}}\theta_x\overline{\theta_y}.
\]
Then \(H_0(0)=1\) and \(H_\zeta(0)=0\) for \(\zeta\ne0\). For all \(\zeta\),
\[
 \|H_\zeta\|_1\le3,\qquad
 \sum_\zeta\sum_{d\ne0}|H_\zeta(d)|^2\le2.                  \tag{5}
\]
The first inequality is Cauchy in the score-pair matching graph, each vertex of degree at most three. The second uses the true quadratic in \(y\) once \(d\ne0\) and \(\zeta=f(y+d)-f(y)\) are fixed, so each amplitude cell has at most two root pairs. Cauchy in each such cell, then \(\|\theta\|_2=1\), proves (5).

If \(u_1,v_1\ne\pm1\), the second index in each original pair is a dilation of its first, by \(\lambda_{u_1}=-(1+u_1)/(1-u_1)\) and \(\lambda_{v_1}\) respectively. Each slope map is a bijection onto \(\mathbb F_p^\times\setminus\{1\}\), with inverse \(u_1=(\lambda_{u_1}+1)/(\lambda_{u_1}-1)\). Expand
\[
 E_\tau(r,s)=p^{-1}\sum_\zeta h_\zeta(r)\overline{h_\zeta(s)}e_p(\zeta\tau)
\]
in (4). The inner \(r\)- and \(s\)-sums are Fourier pairings under those dilations. They read \(d=\lambda_{u_1}d'\), and similarly for \(v_1\), with the factor \(p\) canceling the two \(p^{-1}\) factors of the correlation formula. The regular part of the large sum in (4) is exactly
\[
 \sum_{\zeta,\zeta'}\mathcal G^+_{\zeta,\zeta'}
                         \overline{\mathcal G^-_{\zeta,\zeta'}},\qquad
 \mathcal G^\pm_{\zeta,\zeta'}=
  (p-2)1_{\zeta=\zeta'=0}
 +\sum_{\substack{d,d'\ne0\\d\ne d'}}
       H_\zeta(d)\overline{H_{\zeta'}(d')}\,
       e_p\!\left(\pm c(\zeta-\zeta')\frac{d+d'}{d-d'}\right).       \tag{6}
\]
The \(d=d'=0\) term can occur only when both score variables are zero; it has \(p-2\) generic slope choices. **The signs in (6) are opposite:** summing \(e_p(c(\zeta-\zeta')(u_1+v_1))A(u_1)\overline{A(v_1)}\) yields the \(+\) sum paired with the conjugate of the \(-\) sum. Replacing it by the squared absolute value of the \(+\) sum would be false.

For \(\zeta\ne\zeta'\), each one-dimensional gap operator in (6) is multiplicative convolution on \(\mathbb F_p^\times\) by \(e_p(\pm c(\zeta-\zeta')(1+r)/(1-r))\), \(r\ne1\). Every multiplicative Fourier coefficient is \(O(\sqrt p)\) by the usual rank-one mixed Weil bound: the literal additive function has a simple pole at \(r=1\) with nonzero coefficient, not canceled by a tame Kummer twist, with bounded ramification uniformly in the character order. Thus
\[
 |\mathcal G^\pm_{\zeta,\zeta'}|
 \ll \sqrt p\,\|H_\zeta|_{d\ne0}\|_2\,\|H_{\zeta'}|_{d\ne0}\|_2 .
\]
Both signs are covered, and summing their products by (5) costs \(O(p)\). The diagonal \(\zeta=\zeta'\ne0\) has each factor \(O(1)\) by the L1 bound; altogether \(O(p)\) again. Finally the \((0,0)\) term is \((p-2)^2+O(p)\), since the nonzero-gap part of each factor is \(O(1)\). So the regular sum is \(p^2+O(p)\), not merely \(O(p^{3/2})\) after diagonal subtraction.

If exactly one of \(u_1,v_1\) is \(\pm1\), for each such slope pair one of the two \(r\)-coordinates collapses to zero; sum first over its partner (which runs freely) using the bounded column marginal, then sum the other row/column, again bounded. This costs \(O(1)\) per direction and \(O(p)\) in all. If both slopes are \(\pm1\) and opposite, the two marginals factor, costing \(O(1)\); for the same sign one node is \((0,0)\), and the cost is \(pE_{\pm 2c}(0,0)\ll p\). This proves that all exceptional slopes add \(O(p)\), uniformly. Subtract the true \(p^2\) diagonal and the bounded alias correction in §2; equation (4) then proves (1).

For the rootwise polarization, take one sequence per physical slot. For paired factors use \(b^{ij}_{k,r}=p^{-1}U_i(k,r)\overline{U_j(k,r)}\), where each \(U_i\) is the finite transform of its normalized \(\theta_i\). Conjugating chosen slots handles the signs of the two binary pairs; the indices in (3) do not change. The row sums are the constant inner products \(c_{ij}=\langle\theta_i,\theta_j\rangle\). Every column's absolute sum over \(k\) is at most three by Cauchy and the bound for each \(\theta_i\) separately. The two matrices \(E_\tau\) in (4) may now differ; their absolute marginals are bounded by three and total non-absolute marginals carry the constant factors \(c_{ij}\). In (6) the two one-dimensional factors are corresponding mixed chord amplitudes, not conjugates of the same one; the preceding bounds are unchanged by Cauchy, using (5) for each of the mixed chord dictionaries. The \(d=0\) main term is \((p-2)^2\) times the product of the four \(c_{ij}\), exactly the same product as the folded raw diagonal. The scalar prefactor is \(p\prod_{i=1}^8\|\Gamma_i\|_2\), in place of \(S^4/p^3\). Now integrate using Hölder; \(\int_0^{1/p}\|\Gamma_i\|_2^8 = D_p(w_i)/p\). The alias correction is also bounded by \(O(p)\prod_iD_p(w_i)^{1/8}\) by Schur and Hölder for the two four-root raw diagonals.

## 4. Scope and missing positive argument

The common-frequency sum in (1) may be multiplied by fixed old-score residue guards of bounded Fourier \(\ell^1\): the additive gauges \(e_p(aC+bG)\) are genuine products of unary root phases. The same applies to actual lag multipliers \(e(\eta t)\) and to separately stated small-\(\ell^1\) filters formed from them, without calling their positive losses free. One may restore the old multiplicative *zero* mask at cost \(O(pD_p)\) by the already proved bounded-degree Schur estimate, with nonzero old binary scores guarded appropriately. A nonprincipal Mellin character is not such a mask. Real repeated-root and exact old zero-lag deletions, when needed, must use their separate arithmetic ledger.

On an untrimmed rootwise stock with actual \(D_p(w)\ll B T/p^3\), this signed upper is \(O(BT/p^2)\) at the same old prime. It cannot be applied to the arbitrary unilateral row measures of an adaptive exact-\(C\) surface/cold-cell fit. It is not a sum of absolute values over the \(C,G\) bins or a CRT power gain for a product of primes; imposing those changes may destroy the exact original binary factorization. Nor does a sign come from the leading \((0,0)\) binary term, which is the actual already subtracted raw-residue diagonal. The usable off-diagonal term pairs opposite signs as in (6); its possible coherence on a hypothetical excess is still open.

The [exact finite regression](../experiments/check_support_literal_alternate_scalar_weyl_splice.js) verifies 11,531,262 live physical residue pairs over split and inert small primes, eighteen complex source-profile tests including nonpure cubic, and 732 genuinely different \(+\) and \(-\) dual evaluations. It checks that the dual formula with alias and diagonal subtraction matches the original complete finite sum, not an estimate for a replacement source.
