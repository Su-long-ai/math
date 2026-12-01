# Two physical score windows: actual one-anchor pruning or step recovery

Let \(M\asymp n^2\), \(A\subset[1,M]\) with \(|A|=n\), and \(P\) be a fixed integral cubic. Write \(F=\sum_{x\in A}e(\alpha P(x))\), \(E_8=\int|F|^8\), and \(c(l)\) for the actual four-block count at \(P(x)+P(y)-P(z)-P(w)=l\). Let \(c_x(l)\) be its part with \(x\) fixed. After exposing \(x\), assign two fixed-for-that-\(x\) physical integer rank-two windows \(W_{1,x},W_{2,x}\), before choosing any other roots or \(l\). Put \(W_x=W_{1,x}\cap W_{2,x}\). The marked eight-block count is \(\sum_x\sum_{l\in W_x}c_x(l)c(l)\); the mark is on the **exact common integer** \(l\), not congruence completions. This is a relative near-maximal-energy cut, not the unrestricted \(n^5\) target.

## 1. Transfer the translated-comb estimate with one actual exposure

Suppose each \(W_x\) is contained in \(R\ll n^{1-\rho}\) ordinary integer APs of total length \(T\ll n^{2+\eta_0}\), uniformly in \(x\), for fixed \(\rho>0\) and sufficiently small \(\eta_0>0\). Strides can be arbitrary. There exists \(\delta_0>0\) so that \(E_8\ge n^{6-\delta_0}\) implies that the marked count is \(o(E_8)\) with a power saving.

To prove this take a dyadic level \(B=\{V\le|F|<2V\}\) of measure \(\mu\), and any \(g\) supported in \(B\) with \(|g|\ll V^j\). For one AP of length \(K\) and step \(q>0\), enclose it in \(b+q[-K,K]\). Let \(w(t)=(1-\|t\|/\Delta)_+\), \(\Delta=1/(4K)\). Its Fourier coefficients are nonnegative and at least \(c/K\) for \(|h|\le K\). The exact coefficient identity for
\[
\iint g(\alpha)\overline{g(\beta)}\,e(-b(\alpha-\beta))
                         w(q(\alpha-\beta))\,d\alpha\,d\beta
\]
bounds the squared Fourier mass on the AP by \(O(K)\iint|g(\alpha)g(\beta)|\mathbf1_{\{\|q(\alpha-\beta)\|\le\Delta\}}\). For each \(\beta\), the inner set is one translated \(q\)-comb of nominal measure \(2\Delta\). The all-denominator weak estimate (5) in the translated-comb local restriction note bounds its intersection with \(B\) by \(M^\epsilon(V^{-3}+nV^{-2}/K)\), uniformly in \(\beta\). Singleton APs use \(K=q=1\). Sum over rows:
\[
\sum_{l\in W_x}|\widehat g(l)|^2
\ll M^\epsilon\mu V^{2j}\left(T/V^3+nR/V^2\right).     \tag{1}
\]

Now \(c_x=\widehat{g_x}\), \(g_x=e(\alpha P(x))F\overline F^{\,2}\), so Cauchy bounds the marked count by
\[
(nE_8)^{1/2}\left(\sum_x\sum_{l\in W_x}|\widehat{g_x}(l)|^2\right)^{1/2}. \tag{2}
\]
Split at \(V_0=n^{1-\sigma}\), then dyadically, using Minkowski on \(\ell^2(x,l\in W_x)\). For the low part Parseval and the ordinary divisor fourth moment give \(\sum_x\|\widehat{g_x\mathbf1_{\{|F|<V_0\}}}\|_2^2\le nV_0^2\int|F|^4\ll M^\epsilon n^{5-2\sigma}\). Multiplying by the extra \(n\) in (2) and dividing by \(E_8\ge n^{6-\delta_0}\) gives a power saving when \(\delta_0<\sigma\). For a high level use (1) with \(j=3\) and sum over \(x\); after multiplication by the extra \(n\) in (2), its bound relative to \(\mu V^8\) is
\[
M^\epsilon\left(n^2T/V^5+n^3R/V^4\right)
\ll M^\epsilon\left(n^{-1+\eta_0+5\sigma}+n^{-\rho+4\sigma}\right).
\]
Take \(\sigma\) sufficiently small in \(\rho,1-\eta_0\), then \(\delta_0<\sigma\), and shrink \(\epsilon\) to absorb dyadic logarithms. Since \(\mu V^8\le E_8\), the claim follows. The one real root exposure is essential to the stated adaptive regime; the extra \(n\) in (2) was not omitted.

For comparison on one fixed, nonadaptive AP, the same coefficient cutoff gives the unconditional \(\sum_{l\in\mathrm{AP}} c(l)^2\ll M^\epsilon(n^5+n^3K)\): take \(g=|F|^4\), use outer \(\int|F|^4\ll M^\epsilon n^2\), and apply the translated-comb \(p=4\) bound \(O(M^\epsilon(n+n^3/K))\) to each inner integral.

## 2. Lift the actual intersection and recover both step pairs

Fix \(x\). Write \(W_i=b_i+d_i[0,L_i-1]+e_i[0,K_i-1]\), \(i=1,2\), with all four lengths at most \(N_*=C n^{1+\eta}\) for fixed small \(\eta>0\). Suppose
\[
\max(|d_1|,|e_1|,|d_2|,|e_2|)/g_*>6N_*^3,\qquad
g_*=\gcd(d_1,e_1,d_2,e_2)>0.                          \tag{3}
\]
This includes the balanced physically long \(n^5\)-step case at small joint gcd. Properness is not needed. For each distinct exact common label take one integral lift in the product of the coefficient rectangles. Translated by one such lift, differences lie in the relative 4-box and the kernel of \((d_1,e_1,-d_2,-e_2)/g_*\). Three independent differences would have a cofactor vector that is a nonzero integer multiple of this primitive normal, but all its minors have magnitude at most \(6N_*^3\). Thus the actual difference span \(S\) has dimension at most two.

If its projection to either coefficient plane has dimension at most one, the actual common labels lie in one affine ordinary AP of \(O(N_*)\) terms: along the projected primitive lattice line choose one nonzero integer direction coordinate. If its image under the physical step pair is zero, the label is unique. Even adaptively the rank-one case costs \(O(M^\epsilon n^4 N_*)\), since \(c_x(l)\ll M^\epsilon n\) and \(c(l)\ll M^\epsilon n^2\) by the binary divisor bound, with the zero binary remainder counted separately by \(O(n)\).

Otherwise set \(\Lambda=S\cap\mathbb Z^4\) and let \(\lambda_1\le\lambda_2\le1\) be its minima in the symmetric relative box intersected with \(S\). There is a basis \(v_i\) in \(O(\lambda_i)\) times that body with enclosing basis-coordinate widths \(O(1/\lambda_i)\). Indeed choose \(v_1\) primitive in the first minimum and \(w\) independent in the second; a unimodular companion is \(w/\det_\Lambda(v_1,w)+t v_1\) with \(|t|\le 1/2\). The determinant with the other basis vector and Minkowski's second theorem bound the coordinates. Each \(\lambda_i\gg1/N_*\) by integrality. Projecting to true labels gives \(O(1/\lambda_2)\) actual arithmetic rows of total length \(O(N_*^2)\), with strides computed from the actual lattice basis. If \(\lambda_2\ge n^{-1+\rho}\), §1 eliminates those assigned intersections (use \(\eta_0=2\eta\)).

Otherwise both basis vectors have all four integer coordinates \(O(N_*\lambda_2)=O(n^{\eta+\rho})\). Let \(A_i\) be the integral \(2\times2\) matrix formed by the two respective projections; both nonsingular. The true steps satisfy
\[
A_1^{\mathsf T}(d_1,e_1)^{\mathsf T}
=A_2^{\mathsf T}(d_2,e_2)^{\mathsf T}.                 \tag{4}
\]
Thus one step pair determines the other up to a menu of \(n^{O(\eta+\rho)}\) rational matrices, with numerator and nonzero common denominator \(O(n^{2(\eta+\rho)})\). The original row gcds \(g_i=\gcd(d_i,e_i)\) obey \(g_2\mid|\det A_1| g_1\) and \(g_1\mid|\det A_2|g_2\) by taking adjugates. In particular their quotients by the joint gcd divide the appropriate small determinants. These are exact restrictions on the physical steps, not on fictitious completions of the window. Centers remain arbitrary. 

Identical broad windows are a genuine commensurate survivor. Neither existence of two such physical windows for the general scalar residual nor a bound on this commensurate survivor is asserted.
