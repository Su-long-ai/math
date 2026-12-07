# Joint real and p-adic slice length for the actual rank-two score carrier

**Unrestricted scalar \(E_8\) open.** This improves the within-container slice estimate of the native rank-two positive count. It does not supply rank-two carriers on the original excess. The [two-congruence/noncollinear-triple net](https://github.com/Su-long-ai/math/blob/c847cbc1/checkpoints/original-moving-rank-two-output-progressions.md) supplies the container enumeration; we do not replace that total or change which original octets are covered.

Fix an integer cubic \(f\), actual root set of size \(n\) at height \(M\), and \(K\ge B\ge1\) of polynomial height. A strongly proper score box is indexed by \(u+s i+t j\), with \(s>0\), long span \(K\), short span \(B\); no nonzero integer kernel vector in the required constant dilation of \((K,B)\). With the original shear \(t'=t-s\ell\), \(0\le\ell<K/B\), work in any enlarged physical container with \(|i|\le C K\), \(j\) lying in an interval of \(O(B)\) consecutive integers, and put \(z_j=u'+t'j\), \(P_s=s/\gcd(s,t')\). If \(P_s\le B\), strong properness of the original box and the shear imply
\[
                    |t'|/s\gg K/P_s.                              \tag{1}
\]
Indeed the primitive kernel is proportional to \((t/g,-s/g)\), \(g=\gcd(s,t)=\gcd(s,t')\); its second coordinate \(P_s\) is small in this case, so \(|t|/g\) exceeds the properness cutoff in the first coordinate. The shear changes it by \(P_s\ell<K\). Constants in the dilation and input cutoff are fixed throughout.

Let \(N_j\) bound the number of *possible integer roots per input residue progression* in the actual real window \(|f(x)-z_j|\le C sK\), under \(f(x)\equiv z_j\pmod s\). In every slice the roots split into at most \(L=M^{o(1)}\) such input progressions. The improvement is
\[
       \sum_j N_j^\theta\ll L\big(B+K^{\theta/3}B^{1-2\theta/3}\big),
       \qquad \theta\in\{1/4,1\}.                                  \tag{2}
\]
All parameters in the divisor arguments below are polynomial in \(M\). The claim is uniform in the box position. On a real fixed far tail the preimage of the output window is covered by \(O_f(1)\) intervals, each of length
\[
          \ll_f (sK)^{1/3}\min\!\left(1,(sK/|z_j|)^{2/3}\right).   \tag{3}
\]
At \(z_j=0\) the minimum is 1. The unqualified \(1/3\) bound follows by factoring a fixed cubic over the complex numbers; in the outer case \(|z_j|\gg_f sK\) the real derivative has size \(\gg_f |z_j|^{2/3}\) on each relevant branch. This also rules out any problem at small fixed critical values, which are in the inner case after choosing the constant.

## 1. Pure cubes: the actual residue's singularity

For \(f(x)=x^3\), put \(g_j=\gcd(s,z_j)\), allowing \(\gcd(s,0)=s\). At \(p^e\Vert s\), if \(r=v_p(z_j)<e\) and a solution exists then \(r=3a\) and \(v_p(x)=a\). The unit cubic equation after dividing by \(p^{3a}\) has at most three unit classes modulo \(p^{e-3a}\). At \(p\ne3\) this is simple-root lifting; at \(p=3\) two unit solutions in such a fibre differ by a cube root of unity, and the unit cube kernel modulo \(3^h\) has order at most three. Thus the original roots have at most three classes modulo \(p^{e-2a}\). If \(r\ge e\), including \(z_j=0\), there is the single class modulo \(p^{\lceil e/3\rceil}\). CRT gives \(L\) input classes of spacing at least \(s/g_j^{2/3}\). Combining with (3),
\[
   N_j^\theta\ll_f 1+K^{\theta/3}(g_j/s)^{2\theta/3}
              \min\!\left(1,(sK/|z_j|)^{2\theta/3}\right).         \tag{4}
\]
A fixed translated/rescaled pure cubic reduces to this integral pure case: for \(f(x)=a x^3+b x^2+c x+d\) with \(b^2=3ac\),
\[
                   (3ax+b)^3=27a^2 f(x)+b^3-27a^2d .
\]
This affine change on physical inputs and scores preserves signed score balance, properness, the rectangle indices, and \(P_s\). It changes heights by only a fixed polynomial and introduces no new roots.

## 2. Nonpure cubics: discriminant-sensitive spacing at every depth

Let \(f(x)=a x^3+b x^2+c x+d\) with \(b^2-3ac\ne0\). For \(D(z)=\operatorname{disc}_X(f(X)-z)\), put \(g_j=\gcd(s,D(z_j))\), again with \(g_j=s\) at an integer zero. We claim a cover by at most \(L\) classes of step
\[
                               \gg_f s/g_j^{1/2}.                 \tag{5}
\]
Here is a direct proof including all finitely many bad primes. Write \(r_i\) for the three \(p\)-adic algebraic roots at a given \(z\), with multiplicity. Their pairwise differences obey the fixed nonzero invariant
\[
             \sum_{i<j}(r_i-r_j)^2=2\big((b/a)^2-3c/a\big).
\]
For integer \(x\), order \(u_1\ge u_2\ge u_3\) the valuations \(v_p(x-r_i)\). We have \(u_3\le C_p:=\max(0,\tfrac12 v_p(2((b/a)^2-3c/a)))\) by that invariant. Also \(v_p(r_i)\ge -v_p(a)\), since below this the cubic leading term would be the unique minimum over all terms of \(f(r_i)-z\). Thus \(u_3\ge-v_p(a)\). The discriminant formula now gives
\[
       v_p(D(z))=4v_p(a)+2\sum_{i<j}v_p(r_i-r_j)
                       \ge4v_p(a)+2u_2+4u_3\ge2u_2 .
\]
When \(D(z)=0\), use the interpretation \(v_p(D)=+\infty\). From \(v_p(f(x)-z)\ge e\) and the three actual root distances we get, both when \(v_p(D)<e\) and when \(v_p(D)\ge e\),
\[
        u_1\ge e-\tfrac12\min(e,v_p(D(z)))-v_p(a)-C_p .
\]
For the first case use \(u_2\le v_p(D)/2\), and for the second use \(u_1+u_2\ge e-v_p(a)-C_p\). All integral \(x\) close enough to the same root now lie in a single class modulo the integer ceiling of this exponent (or exponent zero). This gives at most three classes at each prime. CRT proves (5), since the losses \(p^{v_p(a)+C_p}\) are supported on a fixed finite set of primes of \(f\). Combining with (3) yields
\[
 N_j^\theta\ll_f 1+K^{\theta/3}s^{-\theta/6}(g_j/s)^{\theta/2}
             \min\!\left(1,(sK/|z_j|)^{2\theta/3}\right).           \tag{6}
\]
In this nonpure case \(D(z)\) is a fixed quadratic with nonzero discriminant as a polynomial in \(z\). Indeed after depressing the cubic it is a nonzero fixed scalar times \(-4\kappa^3-27(T-z)^2\) with \(\kappa\ne0\). It has at most \(O_f(2^{\omega(d_0)})\) roots modulo any \(d_0\ge1\): complete the square and, at primes dividing the fixed leading coefficient, \(2\), or its quadratic discriminant, the finite valuations of these three fixed nonzero numbers give a constant allowance. More explicitly for the resulting square congruence to a fixed nonzero integer discriminant, if the exponent exceeds its valuation, any solution has fixed half-valuation and the unit square-root classes have bounded count; below that cut use the fixed bound directly. The linear change in the completed square has fixed-kernel allowance at each bad prime. Thus \(d_0\mid D(z_j)\) puts \(j\) in at most \(L\) residue classes, each of step \(d_0/\gcd(d_0,t')\). In the pure case \(d_0\mid z_j\) is one such class or none.

## 3. Pool the real and p-adic weights before Hölder

Let \(\alpha=2\theta/3\), \(\beta=\alpha\) in (4), \(\beta=\theta/2\) in (6). In both cases \(0<\beta\le\alpha<1\), and the extra prefactor in (6) is \(s^{-(\alpha-\beta)}\). Bound \((g_j/s)^\beta\) above by \(\sum_{d_0\mid g_j}(d_0/s)^\beta\).

If \(P_s>B\), discard the real factor in (4) or (6). Each \(d_0\mid s\) contributes at most \(L(1+B\gcd(d_0,t')/d_0)\) candidate \(j\)'s. Use
\[
          (d_0/s)^\beta \frac{\gcd(d_0,t')}{d_0}
                     \le P_s^{-\beta}.
\]
Thus the weighted sum is \(\ll L(1+B P_s^{-\beta})\). Multiplication by \(s^{-(\alpha-\beta)}\le P_s^{-(\alpha-\beta)}\) (equal to 1 in the pure case) bounds it by \(LB^{1-\alpha}\).

If \(P_s\le B\), use (1) to bound the real factor by
\[
           w(j)=\min\!\left(1,(C P_s/|j-j_*|)^\alpha\right),
                           \qquad j_*=-u'/t'.
\]
At its pole use \(w=1\). On an interval of \(O(B)\) consecutive \(j\)'s, the sum of \(w\) along any residue progression of step \(D_0\) is
\[
             \ll_\alpha 1+D_0^{-1} B(P_s/B)^\alpha .
\]
Split at \(j_*\), pay nearest endpoints, and integrate the decreasing real envelope. For each \(d_0\mid s\) use this at \(D_0=d_0/\gcd(d_0,t')\) and multiply by \((d_0/s)^\beta\). The divisor sum gives \(L(1+B^{1-\alpha}P_s^{\alpha-\beta})\). The exact nonpure factor \(s^{-(\alpha-\beta)}\) cancels the extra \(P_s^{\alpha-\beta}\); in the pure case the exponent is zero already. This proves (2). Applying the arithmetic and real estimates separately and taking their minimum would not give this exponent.

## 4. Result on the parent positive container interface

Write \(m_j,r_j\) for the actual number of roots in slice \(j\) and the actual subset off a richest index line, and \(m=\sum m_j,\ r=\sum r_j\). The baseline rootwise [Hughes–Wooley eighth-moment proof, §4](https://arxiv.org/pdf/1911.12262), with its exact same-linear-sum divisor bound for the induced cubic of polynomial height, gives
\[
       \|F_j\|_8\ll L N_j^{1/8}\sqrt{m_j},\qquad
       \|F_{j,\mathrm{off}}\|_8\ll L N_j^{1/8}\sqrt{r_j}.
\]
Use Minkowski over the \(L\) input classes. The noncollinear true octets have two off-line slots. Use those two in \(\ell^2\) of the actual j-slice vector, of norm at most \(L K^{1/24}\sqrt r\); the other six have \(\ell^1\) norms \(\ll L\sqrt{m\sum_j N_j^{1/4}}\) by Cauchy. The required balance in the integer \(j\)-indices and convolution orthogonality are exactly the original strongly proper interface. Therefore the actual noncollinear count of the enlarged container is
\[
          \ll L m^3r\,K^{1/12}\big(B+K^{1/12}B^{5/6}\big)^3 .
\]
The number of actual noncollinear triples in that container is \(\gg m^2r\), and \(m\le\min(n,L[B+(KB)^{1/3}])\) by (2) at \(\theta=1\). On the separate double-congruence translate net with \(\ll L B^2\) containers per actual noncollinear triple, the proper noncollinear contribution is consequently
\[
 \ll L n^3\,\min\big(n,L[B+(KB)^{1/3}]\big)
                \left(K^{1/12}B^5+K^{1/3}B^{9/2}\right).          \tag{7}
\]
Taking just \(m\le n\) gives \(Ln^4\) times the displayed parentheses, improving \(Ln^4K^{1/3}B^5\) by at least \(B^{1/4}\) since \(K\ge B\), and by \(B^{1/2}\) for \(K\ge B^2\). The rank-one/collinear and nonproper branches retain their separate exact integer-progression prices; (7) only charges the proper noncollinear branch. It does not discard any position based on a new phase test.

[Exact finite ledger](../experiments/check_rank_two_joint_cubic_slice_lengths.js): 84,700 cubic (p)-adic residue fibres, including 36,035 with fixed bad-prime allowances and 33 exact discriminant-zero fibres; 14,160 joint weighted-slice profiles. The tests verify class sizes and arithmetic inequalities, not asymptotic coverage.
