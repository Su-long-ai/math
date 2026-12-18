# True long-rich gap intensity in the signed singleton residual

18 December 2026 UTC. **A transfer into the actual double-centered pairing, not a bound on the remaining long-rich gaps.** The original amplitude partition and angle geometry may be kept exactly fixed. A second version builds larger prime menus from a padded long-rich angle graph using only a one-sided containment.

Use the [rich-cycle two-center reduction](polylog-friable-energy-singleton-rich-cycle-centering.md), with \(2/3<\lambda<3/4\), \(H\le V\), frozen \(y\ll(\log V)^{3/2}\), old palette \(B\), \(F=F_{H,B}\), \(X=|F|^2\), \(K_p=F_{H/p,B}(p\theta)\), and actual joint measure \(d\mu=H^{-\lambda}dH/H\,d\theta\). Put \(M=\int X^2d\mu\), \(N_H=\#A(H;B)\), and let \(r_B(h)\) count differences of actual old roots at \(H\). Write \(X=L_B+R_B\), where \(L_B\) keeps the frequencies
\[
 h=0 \quad\text{or}\quad 0<|h|\le H^\rho \quad\text{or}\quad r_B(h)\le H^\tau ,
 \qquad 0<\rho<3\lambda-2,\qquad 0<\tau<\lambda-2/3.
\]
Thus \(R_B\) is the exact polynomial of the remaining genuine long-rich differences. It is real, since \(r_B(h)=r_B(-h)\); it can be negative. It is not an alternative positive stock.

## 1. Small in the joint norm, not pointwise

The zero gap contributes \(N_H^2\) to the squared angular norm. For short actual gaps, fix a genuine first root and use the [true smooth short-window cap](polylog-friable-energy-mixed-cell-ap.md) for the other. One obtains
\(\sum_{|h|\le H^\rho} r_B(h)\le V^{o(1)}H^{(1+\rho)/3+O(\epsilon)}\) with any fixed small \(\epsilon>0\). Multiply by \(\max r_B(h)\le N_H\) for the squared sum. The thin set costs at most \(H^\tau N_H^2\). Uniform frozen Rankin gives \(N_H\le V^{o(1)}H^{1/3+\epsilon}\); the strict exponents allow \(\epsilon\) fixed sufficiently small. Parseval and the actual \(H^{-\lambda}dH/H\) integral yield
\[
                         \|L_B\|_{L^2(d\mu)}\le V^{o(1)}.
\]
This is uniform over actual old palettes and is not a pointwise bound at any height.

## 2. Keep the original geometry and replace the radial intensity

For a smooth radial partition \(f_j(t)=t\chi_j(\sqrt t)\) on \(t>0\), take the extension \(f_j(t)=0\) for \(t\le0\). Choose the usual finite-overlap dyad supports with uniformly bounded \(\|\chi_j\|_\infty\) and \(\sup_x|x\chi_j'(x)|\). Then \(\sum_j|f'_j(t)|\) is uniformly bounded; integrating this bound on a real interval, including across zero, gives
\[
                   \sum_j|f_j(X)-f_j(R_B)|\ll |L_B|.
\]
This uses one smooth partition for the radial functions, not a discontinuous change to the actual angular supports.

In the double-centered pairing keep \(F,K_p,\Omega_j,\mathscr E_{p,j},\widetilde Q_{p,j}\), and their actual \(p\)-invariant weights unchanged. Only replace \(Y_j=f_j(X)\) inside \((I-\mathcal U_p)(I-\mathcal U_q)\) by \(f_j(R_B)\). After taking absolute values of this **error**, positivity of the rotations and the displayed estimate bound the pointwise sum of the projected errors by a constant times
\[
 |L_B|+\mathcal U_p|L_B|+
       Q_0^{-1}\!\sum_{q\in J'\setminus\{p\}}
                      (\mathcal U_q|L_B|+\mathcal U_p\mathcal U_q|L_B|),
\]
with \(1\) used instead of \(Q_0\) if its lower bound is smaller. The actual masks have modulus at most one and the actual normalized menu weights are at most \(1/Q_0\); no orbit membership was interchanged with a rotation. Rotation averages contract \(L^2(d\mu)\), so this has joint norm \(V^{o(1)}\) even after the polylogarithmic bank costs. The actual product bound
\(\|K_pF\|_2\le \|K_p\|_4\|F\|_4\le p^{-\lambda/4}M^{1/2}\) uses the true \(H/p\) substitution. Hence the normalized error summed over primes is negligible after the actual phase \(M\ge V^\zeta\), for any fixed \(\zeta>0\). Before that phase retain the full positive log ledger, as in the parent reduction. The same replacement in the uncentered ultrathick source costs no more. This transfers a signed function of the genuine long-rich rows; it does not say the Fourier coefficients of that function are nonnegative.

## 3. Optional padded menu from long-rich angles

Take an original anchor layer \(\Omega_j=\{\chi_j(|F|)>0\}\) contained in \(a_j^2\le X\le C_0a_j^2\) with fixed \(C_0\). Fix \(0<\delta<1/2\), which may be a fixed negative power of \(P\). For each \(p,j\) declare a coset bad at the anchor if for some actual missing \(q\ne p\) and some actual rotation \(r/p+s/q\) one has
\[
                |L_B(H,\theta+r/p+s/q)|>\delta a_j^2 .
\]
The union is \(p\)-invariant. The original anchor then satisfies
\(|F(H,\theta)|^4\le C_0^2\delta^{-2}|L_B(H,\theta+r/p+s/q)|^2\) for a bad witness. For each fixed shift, sum first in \(j\): the bounded overlap is at the **original anchor** \(\theta\), and the shifted angle is not required to be at the same amplitude. After translating the angular integral the sum of the bad original anchor energies is at most
\[
 O(\delta^{-2}mP^2)\,\|L_B\|_{L^2(d\mu)}^2=V^{o(1)}.
\]
Thus the bad source angular pieces are negligible by joint Hölder after \(M\ge V^\zeta\), including when they are combined across the bounded-overlap layers.

On any other actual coset, every point of its original \(\Omega_j\) graph belongs to the padded level
\[
               (1-\delta)a_j^2\le R_B\le(C_0+\delta)a_j^2 .
\]
Every original genuine angular cycle therefore remains a cycle in the padded graph. The converse need not hold; neither degrees, absence of cycles nor the old packing are transferred. One may use the enlarged invariant \(q\)-menu defined by existence of a cycle in this padded graph. On the original medium source outside the bad cosets, failure of this new menu-size test implies failure of the original rich anchor test, and is paid by the original thin/poor estimates. The receiving \(p\)-medium condition remains defined by the original \(F\) layers. In the enlarged menu version, first pay the positive reference with the **original** \(Y_j=f_j(X)\) and \(\sum_jY_j=X\); only afterwards replace the signed double-centered terms by \(f_j(R_B)\) as in Section 2.

Neither version bounds the resulting signed interaction or the surviving ultrathick contribution. The new graph still consists of actual angular points, not smooth roots.
