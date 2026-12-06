# A degree-one native CM integer with superlinear ordinary prime product and a sixth-Schatten receiver

**Unrestricted \(E_8\) remains OPEN.** This combines the earlier [true short-shift window](https://github.com/Su-long-ai/math/blob/b520df06ac7e37391f5b1b97879a93235a0c9f34/notes/support-short-native-abscissa-shift-prime-product.md) and the [full-integer native companion](https://github.com/Su-long-ai/math/blob/c5c0898aa6069b79047072963c5fb1096a41f8fe/notes/original-medium-cm-integer-and-nonprincipal-companion.md), with a different and stronger completed operator. The calibration is translation of the true rational abscissa, **not** multiplication of the original elliptic point. The marked factor has height \(O(M^3)\), including when the starting level is small; there is no Lattès denominator. No separate prime names or angular characters furnish an upper at the fifth-power scale.

## 1. The marked factor of one genuine integer

Use the original symmetric same-score roster of the [fixed-CM note](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md): \(M\le n^C\), \(s\ne0\) exact, \(x=N_E,y=N_F\) true original curvature numerators, \(|s|,|x|,|y|\ll M^3\), row weights \(0\le w_E\le1\), total first-shore mass \(\le n^4\), and \(T=\sum_s(\sum_Ew_E)^2\ge n^{5+\delta}\). In these notes \(L=M^{o(1)}\). The real \((s,N)\) fibre has size \(L\), including the already paid branch values.

Fix a small \(\eta>0\). Choose constants \(0<\epsilon<\gamma<1+\delta\) with \(\gamma-\epsilon>1+\delta-\eta/4\), and use the **whole** bank of ordinary good primes \(n^\epsilon\le p\le n^\gamma\), not only the inert half. A fixed window of radius \(R\) supplies one **same nonzero integer** \(j\), \(|j|\le R\), for which on a positive proportion of the weighted true pairs the distinct measured prime factors of
\[
D_j=(x+js)-y\ne0
\]
have product \(>n^{1+\delta-\eta}\). Here \(R\) depends only on \(C,\eta,\delta\). The exponent is useful for \(\eta<\delta\).

For completeness the logarithmic budget, rather than a fixed small fraction of it, is available. Use \(X=N/s\) and let \(\mu_{p,s}\) be the retained true residue weights. Before the window, use the **same unary mask on both shores** excluding \(p\mid s\) and \(X+h\in\{0,\pm1\}\) or \((X+h)^2+1=0\) modulo \(p\) for all \(|h|\le R\). Exact rational exceptions are finitely many abscissae per level, with total pair cost \(O_R(Ln^4)\) by the actual fibre. All other misses are \(O_{R,C,\epsilon}(1)\) primes per true row by height, and therefore lose \(o(T\log n)\) in the harmonic sum with weights \((\log p)/p\), not in the unweighted stock separately. Set \(S_h=\sum_a\mu(a)\mu(a+h)\). Then \(S_{-h}=S_h\) and
\[
 (R+1)S_0+2\sum_{h=1}^R(R+1-h)S_h
 =\sum_a\Big(\sum_{h=0}^R\mu(a+h)\Big)^2
 \ge (R+1)^2\|\mu\|_1^2/p.
\]
Sum with \(\log p\). The \(S_0\) contribution before its \((R+1)\) multiplier is \(O_C(T\log n)+O(Ln^{4+\gamma}\log n)\): unequal actual \(N\)'s use \(\sum_{p\mid x-y}\log p\le\log|x-y|\), while integer-equal \(N\)'s cost \(Ln^4\) per prime. As \(\gamma<1+\delta\), the second term is negligible. The prime number theorem then forces some \(j\ne0\) with aggregate true contact weight at least \((\gamma-\epsilon-O_C(1/R)-o(1))T\log n\), since the sum of the nonzero-index weights is \(R(R+1)\). Remove exact \(D_j=0\), another \(Ln^4\) true pairs even allowing every measured prime on those pairs. Choose \(R\) large and use \(\log|D_j|\le 3C\log n+O_R(1)\); the claimed positive proportion follows. The same finite shift bank can additionally screen rational torsion and small local order before binning by the fixed-curve unary height argument in the [multiplication route](https://github.com/Su-long-ai/math/blob/d14ba23dd85c7587d685c020e6b63805f002bdd5/notes/original-medium-prime-cm-permutation-and-single-integer.md), but order is not needed here.

Put
\[
 U=x+js,\quad V=-y,\quad S=s,\qquad
 I_j=2(U+V)(UV-S^2)=-2D_j[(x+js)y+s^2].
\]
Unlike the fraction-calibrated Lattès construction, no extra \(s\) or denominator is multiplied in. The measured factor is **literally \(U+V=D_j\)**. The other factor is a unit at those primes since \(UV-S^2\equiv-(U^2+s^2)\) on \(D_j=0\bmod p\), already screened. A supplied exact \(I_j\ne0\) costs only \(L\) original octets with **no supplied roots or score**: enumerate its two true signed factors \(D=U+V,P=UV-S^2\), then
\[
 D^2-4P=(U-V)^2+4S^2>0
\]
reads \(S,U-V\) at the Gaussian norm divisor bound, hence \(U,V,x=U-jS,y=-V\) and both actual rows. Exact \(I_j=0\) costs \(Ln^4\) true pairs by its two nonidentically zero linear branches for each original first shore, not a large coincident label.

## 2. A coherent primitive mixed signal on the full unreduced \(I_j\)

Use the actual \(Z=U/s=X_E+j\), \(W=V/s=-X_F\) at each good prime. Set
\[
 K=(ZW+1)/(Z-W),\quad
 L_1(Z)=(Z^2+1)/(2Z),\qquad L_2(Z)=(Z^2+1)/(Z^2-1).
\]
The two real \(I_j=0\bmod p\) branches \(W=-Z,1/Z\) have \(K^2+1=L_1^2,L_2^2\) respectively. The angular identity
\[
 K^2+1=(Z^2+1)(W^2+1)/(Z-W)^2
\]
has unary numerator factors and literal pole \(Z=W\). Thus the same argument as the [full-integer companion](https://github.com/Su-long-ai/math/blob/c5c0898aa6069b79047072963c5fb1096a41f8fe/notes/original-medium-cm-integer-and-nonprincipal-companion.md) applies to the entire prime bank and the unchanged original \(I_j\): some common polynomial-height integer \(\lambda\), prime-dependent \(\chi_p^2\ne1\) and one common index \(i=1,2\) give aggregate real weight \(\gg T\log n\) for
\[
 {\bf1}_{p\nmid\lambda}\ e_p(\lambda I_j)\,
            \chi_p(K^2+1)\overline{\chi_p}^{\,2}(L_i(Z)).
\]
Here each term is weighted by its original pair weight and \(\log p\) and is extended by zero at the stated unary gates and at \(Z=W\). In particular the additive coefficient tests the full original integer, not just \(D_j\). To see directly why the marked mass is not canceled by the other branch, average the two gauges: at either zero the real mean is \((1+\Re\chi_p^2(L_1/L_2))/2\), nonnegative, and averaging over all \(\chi^2\ne1\) makes it bounded below for \(p>7\). Choose one such character at each \(p\); on the whole unbinned matrix the pure angular term after unary gauges is \(\overline{\chi_p}^{\,2}(Z-W)\), of norm \(\sqrt p\) by Gauss. Folding the two residues \(Z,W\) costs exactly the original \(N/s\) collision norms because both changes are translations or reflections. Their \(\log p\)-weighted sum is \(O_C(T\log n)+O(Ln^{4+\gamma}\log n)\) by the same \(S_0\) count. Averaging nonprincipal \(\lambda\) gives \({\bf1}_{p\mid I_j}-1/p\), with pure-term loss \(o(T\log n)\). One common polynomial-height integer interval simulates the separate prime averages at error \(O(p/K)\) over an interval of length \(K\), and then one of the two gauges is fixed by averaging. The exact zero may be counted for this last positive lower even though it was paid and removed when proving the prime-product statement. No arbitrary edge mask is claimed in the mixed operator below.

## 3. A sixth-Schatten upper for this actual full phase

For every \(p>3\), \(a\ne0\), \(b\in\mathbb F_p\) and nonprincipal multiplicative character \(\psi\) extended by zero at zero, the counting matrix
\[
 {\cal K}(z,w)= e_p(a(z+w)^3+b(z-w)^2)\psi(z-w)
\]
has \(\|{\cal K}\|_{S_6}^6\ll p^4\), hence \(\|{\cal K}\|_{2\to2}\ll p^{2/3}\). For \(I_j\) this is **exactly** the requisite phase after unary factors: \(I_j=2s^3(Z+W)(ZW-1)\), and \(3(Z+W)ZW=(Z+W)^3-Z^3-W^3\). The coefficient \(a=2\lambda s^3/3\) is nonzero on the same gates. The additional \(b\) permits directly the corresponding quadratic difference term in \(I_j-cs(U-V)^2\) (with \((z,w)=(Z,W)\)); the §2 positive source here is for \(c=0\) only. Any unary row or column unit corrections or deletions preserve this completed norm. The global \((s,p)\) receiver is the bound times the two actual folded \(\ell^2\) norms in each bin; these are not silently replaced by flat weights.

Expand \(\operatorname{tr}(({\cal K}{\cal K}^*)^3)\) on \((z_i,w_i)_{i=1}^3\) with cyclic \(z_4=z_1\). Common translation of all six coordinates leaves every difference character unchanged and replaces the alternating cubic exponent by itself plus \(12a t B\), where \(B=\sum_i(z_i-z_{i+1})w_i\). Thus only \(B=0\) contributes; the alternating quadratic part is \(-2bB=0\) there. If all \(z_i\) coincide there are \(O(p^4)\) terms. If exactly two coincide, \(B=0\) identifies two of the \(w_i\)'s, again \(O(p^4)\) terms.

If \(z_i\) are distinct, write \(z_i=z_1+d u_i\), with \(d\ne0\), \((u_1,u_2,u_3)=(0,1,u)\) and \(u\ne0,1\). On \(B=0\) write uniquely
\[
 w_i=z_1+d\big(t+v(u_i+u_{i+1})\big).
\]
The two displayed directions span the hyperplane in three normalized \(w_i\) coordinates: both satisfy the equation by telescoping and the second is nonconstant. The alternating cubic after translation is
\[
  3d^3 v(v+1)\,\sum_i (u_i-u_{i+1})(u_i+u_{i+1})^2 .
\]
The last sum is the nonzero Vandermonde product up to sign. It follows by expanding the cube and telescoping all constant, \(t\) and \(t^2\) terms and using \(B=0\). The character ratio is independent of \(d\) and has six sites in the single variable \(t\):
\[
  u_i-v(u_i+u_{i+1}),\qquad
  u_{i+1}-v(u_i+u_{i+1}).
\]
These are pairwise distinct as *affine polynomials of \(v\)*: distinct initial intercepts are enough, and equal intercepts come from the two adjacent edges whose other endpoints are distinct. Therefore at most 15 \(v\)'s give any finite collision. Outside these and \(v=0,-1\), the complete \(t\)-sum is \(O(\sqrt p)\) by the one-variable multiplicative [Weil bound](https://doi.org/10.1073/pnas.34.5.204): a simple private site has valuation \(1\) or \(-1\), regardless of the order of \(\psi\). Independently the \(d\ne0\) pure cubic sum is \(O(\sqrt p)\) by the same additive bound (indeed \(-1\) when \(p\equiv2\bmod3\)). The two sums factor exactly. Thus generic \(z_1,u,v\) contribute \(O(p^3\cdot p)=O(p^4)\); the \(O(1)\) exceptional \(v\)'s per \(u\) contribute \(O(p^2\cdot p^2)=O(p^4)\) trivially. Holes at any unused Kummer denominator are explicitly zero, including exceptional \(v\); no nonzero character value is assigned at a removable projective puncture. This proves the claimed operator for every good prime, including both splitting patterns.

## 4. What this does not resolve

The complete one-prime real law already has the correct positive mixed signal at scale \(1/p\): at the measured branch the companion is a square. A different, **height-unconditioned** independent CRT comparison can be distinguished by finite high contact factorial moments because \(|D_j|\ll M^3\): more distinct primes than fit in this integer's allowed height are impossible. This remains true for random bounded integers and is **not** a bias relative to a height-conditioned integer null or a low-cost cross-prime terminal. Likewise no combined \(p\)-bound controls the number of possible exact \(I_j\) labels. The new gain here is the same full primitive mixed receiver at counting norm \(p^{2/3}\), coupled to a positively supplied, degree-one, zero-prefix integer code with one identified superlinear prime product.

[Regression](../experiments/check_support_affine_cm_full_integer_sixth.py) reconstructs the complete sixth trace (both prime splitting patterns and two character types) and checks the exact native first/second branch and Gaussian code on actual positive, eight-distinct same-score roots.
