# Exact raw-displacement Radon and a literal normalized mixed CP22 product bound

The true additive voltage now permits arbitrary bounded masks of the two native **raw displacements** without Fourier-algebra loss. The same moving denominator also admits a genuine mixed product bound with the **literal CP22 normalized** \(\nu=UN/(GB)\), although at the weaker \(O(q^{7/4})\) scale. In particular the proof does not replace the actual \(N=jQ(a,c)-rQ(x,y)\) by the crossed score \(g-G\). Product vectors retain the original unary weights; none of these results is a complete operator theorem on arbitrary four-root row masks.

Write \(P(x)=x^3+\kappa x,\ Q(a,x)=a^2+ax+x^2+\kappa\) in \(\mathbf F_q\), \(q>3\). For actual ports \(E=(x,y)\), \(F=(a,c)\) put \(j=x-y,r=a-c,G=P(x)-P(y),g=P(a)-P(c)\), and work first on \(d=r-j\ne0\). The true voltage and normalized cofactor are
\[
 \zeta=(a-x)(G-g)/(j-r),\quad
 \nu=UN/(GB),\quad
 U=P(a)-P(x),\quad N=jQ(a,c)-rQ(x,y),\quad
 B=(a-x)Q(c,y)-(c-y)Q(a,x).
\]
These exact CP22 factors and ordering are as in [the original relative-word definition, §2](https://github.com/Su-long-ai/math/blob/f568c5009950151e63938089f872c0e62826860b/notes/support-cp-word-exact-lex-full-mismatch-payment.md). Extend by zero at dead phase factors. Write \(v=(a-x)/d,\ s=x-vj=a-vr,\ \delta_x=vd,\ \delta_y=(v-1)d\). An arbitrary bounded function \(w(\delta_x,\delta_y)\) corresponds to an arbitrary bounded \(w_v(d)\) with \(w_v(0)\) set to zero. In all estimates the four raw vectors \(u,b,u',b'\) test the matrix between \(F(x,y)=u(x)\overline{b(y)}\) and \(F'(a,c)=u'(a)\overline{b'(c)}\); use counting-measure \(\ell^2\).

## 1. Raw displacement masks preserve the sharp additive product estimate

For fixed \(v\ne0,1\) write \(w_v(d)=\sum_\omega \widehat w_v(\omega)e_q(\omega d)\) with normalized coefficient \(1/q\). The [literal Radon identity](https://github.com/Su-long-ai/math/blob/30381ee8307bb5bff479b8156c106eebede32aaa/notes/support-native-moving-additive-product-radon.md) extends with incidence weight \(e_q(\omega j)\) before the Gram multiplication; there is no diagonal correction because \(w_v(0)=0\). On Fourier transforming \(s\) unitarily, the product inputs at each \(v,\omega\) factor in the frequencies
\[
\alpha=\omega-(1-v)t,\qquad \beta=\omega+vt,\qquad
\omega=v\alpha+(1-v)\beta.
\]
The sum over \((t,\omega)\) is exactly the sum over \((\alpha,\beta)\). Thus the \(v\)-slice is the pairing, with prefactor \(1/q\), of the two vectors consisting of the paired Weyl sums in \(\alpha\) and \(\beta\), against the matrix \(\widehat w_v(v\alpha+(1-v)\beta)\). Its complete operator norm is at most one: rescale the two axes bijectively, reflect one, and use usual convolution eigenvalues \(w_v(d)\) with no further \(q\)-factor. This is why the \(\ell^1\) norm of \(\widehat w_v\) is not charged. Cauchy over \(v\) and the native cubic graph fourth moment on each of the four raw vectors now give at most \(3q\Vert F\Vert_2\Vert F'\Vert_2\). For each exceptional slope \(v=0,1\), direct absolute Cauchy on the fixed incidence lines of size \(q\) gives at most \(q\Vert F\Vert_2\Vert F'\Vert_2\). In total, for each \(\xi\ne0\),
\[
 \big|\langle F, w(\delta_x,\delta_y)e_q(\xi\zeta)F'\rangle\big|
 \ \le\ 5q\Vert F\Vert_2\Vert F'\Vert_2.                         \tag{1}
\]
This recovers the previous product bound with additional arbitrary displacement masks, including any characters of \(a-x,c-y,j-r\). The previous arbitrary multiplier of the *incidence point* \((v,s)\) is a separate variant; (1) does not allow an unrestricted joint multiplier of \((v,s,d)\).

For fixed \(\lambda_B,\lambda_S\), the additional genuinely additive phases \(\lambda_B B/d+\lambda_S(g-G)/d\) are free in (1). Indeed, with \(Q_x=Q(a,x),Q_y=Q(c,y)\),
\[
 B/d=(1-v)Q_x+vQ_y,\qquad (g-G)/d=vQ_x+(1-v)Q_y.
\]
Each \(Q_x=\tfrac32(a^2+x^2)-\tfrac12\delta_x^2+\kappa\), and similarly \(Q_y\). The squared-displacement factors go into \(w_v(d)\); the coefficient multiplying each root's quadratic is affine in \(v\). Its constant part is a static unary phase and its other part simply changes the fixed cubic used on that root in the preceding Weyl fourth moment. Source and target need not use the same lower coefficients for Cauchy on their paired fourth moments. For any cubic with nonzero leading coefficient the two-root sum argument leaves only one exceptional sum (on which direct Cauchy still suffices). The genuine \(\xi\ne0\) ensures the modified leading coefficients are nonzero.

## 2. Actual normalized Mellin factor: the conic Gram, not a separable score surrogate

Fix \((v,d)\) and put \(X=(a+x)/2,\ Y=(c+y)/2\). All real source and target arguments are now \(x=X-\delta_x/2,a=X+\delta_x/2,y=Y-\delta_y/2,c=Y+\delta_y/2\). The exact voltage \(v(g-G)\) splits into a function in \(X\) and one in \(Y\). Also \(U=P(a)-P(x)\) is a function in \(X\). In these coordinates the **actual** other factors are
\[
\begin{split}
 b_0(X,Y):=B/d&=3[(1-v)X^2+vY^2]+\kappa+\tfrac14v(1-v)d^2,\\
 n_0(X,Y):=N/d&=(3v-2)X^2+(1-3v)Y^2-2XY-\kappa
                         -\tfrac14(1-3v+3v^2)d^2,\\
 G_0(X,Y)&=P(X-\delta_x/2)-P(Y-\delta_y/2).
\end{split}                                                       \tag{2}
\]
For the second equality, \(s=(1-v)X+vY,\ j=X-Y-d/2,\ r=X-Y+d/2\), and \(Q(x,y)=3s^2+\kappa+3s(2v-1)j+(1-3v+3v^2)j^2\). Hence \(N/d=-3s^2-\kappa+(1-3v+3v^2)jr\). In particular the exact mixed term in the normalized numerator is \(-2XY\). It cannot be omitted or replaced by the linear combination of \(Q_x,Q_y\) for the **different** \(g-G\).

Exclude \(v=0,1,2/3\) and \(\kappa+v(1-v)d^2/4=0\) for the moment. Then \(b_0=0\) is a nonsingular absolutely irreducible conic. It shares no component with \(n_0=0\) by the \(-2XY\) coefficient, nor with \(G_0=0\): \(G_0\) is a product of a linear difference and a translated \(Q\) whose mixed coefficient is \(1\). Intersections cost only constantly many geometric points by Bézout. Except for constantly many \(X\), both roots of \(b_0(X,Y)\) in \(Y\) are simple and disjoint from zeros of \(n_0(X,Y)G_0(X,Y)\); the only remaining exceptions are the repeated-root condition \(3(1-v)X^2+\kappa+v(1-v)d^2/4=0\). For any nonprincipal multiplicative \(\chi\), extended by zero at zero/poles, each good \(X\) therefore has a simple primitive Kummer pole \(\gamma\) of \(n_0/(b_0G_0)\). A comparison with another row \(X'\) can lose this particular nontrivial local character only when one of \(b_0,n_0,G_0\) vanishes at \((X',\gamma)\). There are at most \(2+2+3=7\) possible \(X'\), since the respective leading \(X'\) coefficients are \(3(1-v),3v-2,1\).

Thus for the matrix \(K(X,Y)=\chi(n_0/(b_0G_0))\) the good-row Gram has \(O(1)\) exceptional entries of size at most \(q\) on each row, and all remaining entries \(O(\sqrt q)\) by the one-dimensional Weil bound for a rank-one tame Kummer sheaf. More explicitly the ratio has bounded number of punctures; its primitive pole makes \(H_c^2\) vanish, its \(H_c^1\) dimension is bounded by the tame Euler characteristic, and [Deligne Weil II, Thm. 3.3.4](https://www.numdam.org/item/PMIHES_1980__52__137_0/) bounds the remaining eigenvalues by \(\sqrt q\) (see also [Katz's rank-one formulation in §3](https://web.math.princeton.edu/~nmk/addmult15.pdf)). Reinstating constantly many bad rows costs \(O(\sqrt q)\) in operator norm. Consequently
\[
                  \Vert K\Vert_{X\leftrightarrow Y}\ll q^{3/4}.   \tag{3}
\]
The original \(\chi(U)\) is a bounded unary \(X\)-factor and \(e_q(\xi\zeta)\) is separable on this exact displacement. In particular (3) tests the **normalized** \(\nu\) with the true \(G\) still in the denominator, not only \(\nu G\). The argument also allows additional fixed raw/score collisions to be excluded if at each displacement they are unilateral vertex restrictions or have bounded forbidden \(X\)- and \(Y\)-degrees; use a separate bounded Schur error for the latter. It does not allow arbitrary edge masks.

## 3. Displacement sum and actual scalar range

The original raw products at fixed \((v,d)\) have squared norms
\[
 E_x(\delta_x)=\sum_x|u(x)|^2|u'(x+\delta_x)|^2,\quad
 E_y(\delta_y)=\sum_y|b(y)|^2|b'(y+\delta_y)|^2 .
\]
At each \(v\ne0,1\), Cauchy in \(d\) gives \(\sum_d\sqrt{E_x(vd)E_y((v-1)d)}\le\Vert F\Vert_2\Vert F'\Vert_2\). Sum (3) over at most \(q\) such slopes. Each of \(v=0,1,2/3\) is paid by absolute \(q\Vert F\Vert_2\Vert F'\Vert_2\) on its fixed incidence lines as before. Remaining exceptional displacements from the conic condition have \(\delta_x\delta_y=4\kappa\) and nonzero \(\delta_x,\delta_y\); this is an empty set for \(\kappa=0\) and a partial matching otherwise. At each such displacement use the trivial \(q\) bound in \(X,Y\), then Cauchy across the matching, for another \(q\Vert F\Vert_2\Vert F'\Vert_2\). This proves the genuine mixed estimate
\[
 \big|\langle F,w(\delta_x,\delta_y)e_q(\xi\zeta)\chi(\nu)F'\rangle\big|
          \ll q^{7/4}\Vert F\Vert_2\Vert F'\Vert_2                 \tag{4}
\]
for every \(\xi\), not just \(\xi\ne0\). Singular displacements are not an uncounted adaptive mask. Finite small good primes can use the trivial bound with an absolute constant.

The old exact integer scalar Fourier insertion applies with the same hypotheses as in [§2 of the one-port Radon note](https://github.com/Su-long-ai/math/blob/30381ee8307bb5bff479b8156c106eebede32aaa/notes/support-native-moving-additive-product-radon.md#2-insertion-in-the-actual-integer-scalar-identity). At one fixed \(q\), \((1)\) gives \(M^{o(1)}D_0^2 qn^4\) with the new displacement masks and at nonzero true additive \(\xi\); (4) gives \(M^{o(1)}D_0^2 q^{7/4}n^4\) with the actual normalized Mellin factor. Both keep the tested literal single-port formula and the original root products before exact-score integration. In particular (4) is not fifth-scale at \(q\asymp n\); it is not a full B09 two-port estimate or an original coherent signed lower. No claim on arbitrary fixed-\(t\) whole-row vector is made.

[Regression](../experiments/check_support_native_raw_displacement_literal_mixed_product.py) independently compares direct and transformed weighted Radon expressions, all identities (2), the exact literal mixed finite sum against its midpoint computation, two extra additive phase modulations and a real eight-private-root \(p=41,q=23\) fixture. On that same live physical port the original normalized \(\nu\) is \(8\bmod23\) while substituting \(g-G\) for \(N\) would give \(19\bmod23\).
