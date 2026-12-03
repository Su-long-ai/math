# A bare-resultant power gain on genuinely sparse first-prime root supports

**Proved, uniformly on the actual sparse \(A^2\) compression.** At the historical A01/A02 scale \(p\asymp n^2\), a complete-plane \(O(p)\) bound is no improvement over the \(n^2\) pair matrix size. For the literal additive bare-resultant operator, a four-variable box argument gives a fixed-power gain on the sparse physical support, for arbitrary \(\ell^2\) vectors there. Averaging the one truly shared frequency gives a slightly stronger elementary saving. This does not exhibit the same additive phase in an original signed lower.

## 1. Four genuine differences, not a scalar-cubic transference

Let the actual roots be injective mod \(p>3\), \(A\subset\mathbf F_p\), \(|A|=n\). The literal bare resultant of the two physical binary pairs is
\[
 R(x,u;a,b)=(x-a)(x-b)(u-a)(u-b).
\]
For a common additive frequency \(\zeta\), let \(F_\zeta=e_p(\zeta R)\), and set \(\beta_\zeta=\|F_\zeta\|_{\Box_4(A)}\), with normalized averaging over the four independently duplicated slots. The only monomial of \(R\) involving all four variables is \(2xuab\). Consequently, with each \(\delta\) an actual difference of two roots from its own slot,
\[
 \beta_\zeta^{16}=
 \mathbb E e_p(2\zeta\delta_x\delta_u\delta_a\delta_b).           \tag{1}
\]
This is exact. Adding any polynomial whose every monomial misses at least one slot has the same box quantity. In particular the usual corrected term \(hL/3\) has this form; this observation is not a replacement for the old literal phase calculation.

Let \(\mu(z)=n^{-2}r_{A-A}(z)\) be the genuine first-difference probability, and \(\nu(z)=\sum_{vw=z}\mu(v)\mu(w)\) its multiplicative convolution, retaining zero. The complete one-dimensional bilinear additive bound gives, for \(\zeta\ne0\),
\[
 \beta_\zeta^{16}\le \sqrt p\,\|\nu\|_2^2.
\]
To bound the true weighted difference-product energy, use [Murphy–Petridis, *Products of Differences over Arbitrary Finite Fields*, Discrete Analysis 2018:18, Theorem 15](https://arxiv.org/pdf/1705.06581). It is a **prime-field** estimate for the eight-variable number
\[
 D^\times(A)=\#\{(x_1-x_2)(x_3-x_4)=(x_5-x_6)(x_7-x_8)\}
 \ll n^8/p+\sqrt p\,n^{11/2}.
\]
These are difference multiplicities, not merely cardinality of the product-difference set. Thus
\[
 \beta_\zeta^{16}\ll p^{-1/2}+pn^{-5/2}.                         \tag{2}
\]
At \(p\asymp n^2\) this is \(O(n^{-1/2})\). No assumption about additive doubling, root spacing in the integers, or a progression geometry enters (2).

There is an independent stronger averaged result. Sum over the very same \(\zeta\) in all sixteen terms of the box. Additive orthogonality in (1) counts exactly duplicated real slots modulo the original prime:
\[
 \frac1p\sum_\zeta\beta_\zeta^{16}
   =1-(1-1/n)^4\le4/n .                                         \tag{3}
\]
The perfect equality uses the old raw-root injectivity; without that hypothesis replace \(1/n\) by the actual orbit collision probability in each of the four slot distributions. No unknown sign correlation is asserted at a prescribed \(\zeta\) by (3).

## 2. Actual raw pair operator, with no bounded-coefficient bottleneck

Let \(T_\zeta\) be the \(A^2\times A^2\) matrix with entries \(F_\zeta(x,u,a,b)\). For arbitrary bounded pair coefficients \(b(x,u),c(a,b)\), the four-dimensional box Cauchy–Schwarz inequality yields
\[
 \left|\sum_{x,u,a,b\in A}b(x,u)c(a,b)F_\zeta(x,u,a,b)\right|
       \le n^4\beta_\zeta\|b\|_\infty\|c\|_\infty .
\]
Indeed each coefficient misses at least one original coordinate and can be placed on its missing face. The argument also accommodates any fixed product of additional unit-bounded lower-face multipliers; it does not accommodate an arbitrary entry-dependent mask. Exact constraints on the difference of two separated scores may be projected by full normalized additive integration; the associated factors are still vertex gauges, and no new loss is introduced. Likewise compression to separately chosen actual source/target supports preserves the norm.

Thus \(\|T_\zeta\|_{\infty\to1}\le n^4\beta_\zeta\), while \(\|T_\zeta\|_{1\to\infty}\le1\). Riesz–Thorin yields
\[
 \boxed{\quad\|T_\zeta\|_{2\to2}\le n^2\beta_\zeta^{1/2}.\quad}  \tag{4}
\]
There is no dyadic logarithm and the input may be any actual pair vector, not necessarily rank one. Combining (2) and (4) gives \(\|T_\zeta\|\ll n^{2-1/64}\) on the genuine \(p\asymp n^2\) physical roots for every nonzero \(\zeta\); more generally the factor is \(O((p^{-1/2}+pn^{-5/2})^{1/32})\) in the range where this is \(<1\). Combining (3) and (4) gives
\[
 \frac1p\sum_\zeta\|T_\zeta\|^k
  \le n^{2k}(4/n)^{k/32}\quad(0<k\le32).
\]
For example the squared operator mean is \(O(n^{4-1/16})\), and for all but \(O(n^{-32\epsilon})\) of the frequencies the operator norm is \(O(n^{2-1/32+\epsilon})\). This is a sparsity gain over the complete plane there. At the different scale \(p\asymp n\), the direct \(O(p)\) full-plane calculation is stronger.

## 3. Contact with the actual A01/A02 old phase

In the true A02 same-level rectangle one may fix the second old diagonal record and retain the original paired complex coefficient and even the centered Mellin phase \(\chi(W_\square)\). For a fixed second record the three other terms in \(\Delta_\square R\) are vertex gauges or constants on the variable first record; moreover \(W_\square=-\Delta A\,\Delta B\) with each difference involving only one of its pair shores, so this Mellin test and the genuine old \(\lambda_{00}\) factor \(1/N_{g(x,y)}\) are lower-face multipliers. The exact first-record level can be imposed by normalized Fourier integration in its separated pair scores. The **fixed common additive \(\zeta\) test on the literal \(\Delta_\square R\)** is therefore controlled by the raw box before absolute values under these scoped multipliers, rather than estimating a Mellin expansion by its Fourier \(\ell^1\) norm. This does not include a freely chosen four-coordinate chart/port mask, nor does it assert all old B09 phases are lower-face functions.

Inserting (4) in the actual bare-resultant diagonal trace gives the same improvement without altering the old diagonal masks or reciprocal pads (the placement and scale are in the companion A02 phase audit). It is a small improvement at the historical sparse first-prime scale, not the full missing power in the unrestricted problem. In particular the A01/A02 real additive mode is that of the switching score \(\Delta C\), whose conversion to \(\Delta_\square R\) uses an atom-dependent reciprocal unsigned shift and an extra physical compensator. Formula (1) need not hold for such a varying frequency or for a generic rational amplitude. No above-principal signed lower for a fixed bare-resultant additive mode has been supplied here.

[Exact physical box regression](../experiments/check_support_a02_sparse_bare_resultant_box.js) checks the full mixed identity across all \(2^{4}\) corners, the literal duplication floor in the shared frequency mean, and the weighted product-energy application on finite sparse sets. The finite sets do not certify asymptotic sharpness. The unrestricted scalar eighth remains open.


## 4. Additive true denominator on sparse roots, retaining original numerator factors

For one literal port let
\[
 B=(a-x)R_0(b,y)-(b-y)R_0(a,x),\qquad
 R_0(s,t)=s^2+st+t^2+\kappa.
\]
The four genuine triple terms of this cubic are \(aby-xby-bax+yax\). Fix the actual fourth root \(b\). Its three-variable mixed difference in \(x,y,a\) is exactly \(\delta_x\delta_y\delta_a\). Thus for any fixed \(\zeta\ne0\) the three-dimensional box on these actual slots has eighth power at most
\[
 \sqrt p\,\|\mu*_\times\mu\|_2\|\mu\|_2
 \ll (n^{-1}+p^{3/2}n^{-7/2})^{1/2},
\]
using the same weighted difference energy as (2) and \(\|\mu\|_2^2\le1/n\). At \(p\asymp n^2\) this is \(O(n^{-1/4})\). Both original pair coefficient factors and the **single actual Mellin numerator factor** \(\chi(f(a)-f(x))\) are lower-face functions after holding \(b\) fixed; the horizontal version \(\chi(f(b)-f(y))\) is also allowed. Sum over the actual \(b\)'s then interpolate as in (4), giving the same \(n^{2-1/64}\) fixed-frequency sparse upper with that factor and the old vertex amplitudes. The other literal numerator factor \(N_c\), which couples these three variables, is not covered by this fixed-frequency lower-face statement.

For a **shared additive \(\zeta\) average**, both true numerator factors can stay: let \(W(x,y,a,b)\) be **any** coefficient with modulus at most one independent of \(\zeta\), including both fixed Mellin numerator phases and an actual old mask. The three-dimensional box expansion of \(W e_p(\zeta B)\) at fixed \(b\) averages to zero off \(\delta_x\delta_y\delta_a=0\); on this duplication locus the factors of \(W\) are bounded (in fact the pairs reduce to conjugate products). Thus its averaged box eighth power is at most \(3/n\). Riesz–Thorin after summing over \(b\), and Jensen in \(b,\zeta\), give
\[
 \frac1p\sum_\zeta \|W\odot e_p(\zeta B)\|_{\rm op}^2
        \ll n^{4-1/8}.                                           \tag{5}
\]
Equivalently (5) may be integrated against the **same fixed actual input vector** throughout. If the denominator Mellin character \(\psi\) is freely averaged **independently of \(W\)**, then exact Gauss expansion and multiplicative Plancherel in \(\zeta\ne0\) imply
\[
 \frac1{p-1}\sum_{\psi\ne1}\|(W\odot\psi(B))v\|^2
 \le \frac1p\sum_{\zeta\ne0}\|(W\odot e_p(\zeta B))v\|^2.
\]
The left is a fixed-vector mean, not a claimed mean of operator norms from that particular transform. This latter identity alone would not prove the single-literal-character bound \(\chi(\text{numerator}/B)\) because \(W=W_\chi\) can then depend on the same averaged character. The following argument closes that single-port averaged issue directly.

## 5. The fully coupled **same** Mellin character on one literal port

Keep \(b\) fixed and noncritical, so \(3b^2+\kappa\ne0\). In the literal quotient, via the [exact two gauges and branch formulas](support-native-literal-single-port-jacobi.md), the only numerator factor depending on all of \(x,y,a\) is, up to the separate fixed-unit conventions,
\[
 P=(x-y)R_0(a,b)-(a-b)R_0(x,y).
\]
Write \(j=x-y\), \(R_x=R_0(x,y)\). As a polynomial in \(a\), the leading coefficient is \(j\), the next coefficient is \(jb-R_x\), and the constant is \(j(b^2+\kappa)+bR_x\). It is primitive over \(\overline{\mathbf F}_p[x,y]\) since \(j\) and \(R_x\) are coprime (\(R_x\) on \(x=y\) is the nonzero polynomial \(3x^2+\kappa\)). Its discriminant has highest part \(R_x^2\) in \((x,y)\), so it is nonzero and \(P\) is squarefree. As a polynomial in \(x\) or \(y\), its leading coefficient is \(-(a-b)\). A factor independent of the corresponding variable would divide \(a-b\) and the next coefficient, but at \(a=b\) the next coefficient is \(3b^2+\kappa\) or its negative, nonzero. Hence every irreducible factor of \(P\) depends on **all three** of \(x,y,a\).

At least one of these simple factors does not divide \(B\): their total degrees are three, and the top form of \(P\) is divisible by \(a\), whereas that of \(B\) restricts to \(xy(x-y)\) on \(a=0\), nonzero. If the squarefree \(P\) divided \(B\), the two top forms would be proportional. The other literal numerator factors \(f(a)-f(x)\) and its horizontal replacement \(f(b)-f(y)\), and exact source/target gauges, omit at least one variable. Thus the genuine quotient \(\theta\) has a simple geometric factor involving all three variables, unshared by every other corner in the three-dimensional multiplicative cube
\[
 \mathcal C(\theta)=\prod_{\omega\in\{0,1\}^3}
              \theta(x_{\omega_1},y_{\omega_2},a_{\omega_3};b)^{(-1)^{|\omega|}} .
\]
Indeed a factor of the corner with \((x_0,y_0,a_0)\) genuinely depends on each of those three variables and cannot divide any other corner's numerator or denominator in the independent six-variable polynomial ring. Therefore \(\mathcal C(\theta)\) is **not identically one**.

This gives a finite-degree equation on the genuine six-variable root grid for a trivial cube quotient. Schwartz–Zippel bounds its mass by \(O(1/n)\); only \(O(1)\) actual critical \(b\)'s are omitted and their full cost after averaging over \(b\) is again \(O(1/n)\). Extend characters by zero wherever the actual port chart is not live. Averaging the box of \(W\,\chi(\theta)\), for any fixed \(W\) of modulus \(\le1\) independent of \(\chi\), annihilates all live cube products for which \(\mathcal C(\theta)\ne1\). Invalid corners already contribute zero. Hence, after summing over the same actual \(b\)'s and interpolating, the **truly coupled** one-port phase obeys
\[
 \boxed{\qquad
 \frac1{p-1}\sum_\chi \|W\odot\chi(\theta)\|_{\rm op}^2
       \ll n^{4-1/8}.
 \qquad}                                                       \tag{6}
\]
It applies identically to the genuine horizontal second variant with its old source/target gauges. All factors of the literal one port carry the **same** character in (6); it is not a product of separately estimated numerator and denominator norms. It proves an averaged sparse-support operator bound, not a uniform fixed-character bound. This gives a direct same-character argument, but it is **not an improved raw average norm** over the previously integrated [C04 distinct-source holonomy fourth moment](https://github.com/Su-long-ai/math/blob/main/notes/c04-single-character-quotient-holonomy.md): that (O(n^7)) raw averaged (S_4^4) bound already implies an (O(n^{7/2})) averaged squared operator bound by Cauchy. The new content here is the direct mixed-box proof and its combination with the additive-denominator sparse regime of §4. The ground set here is raw \(A^2\) on each side. If both ports are multiplied by that same character on the genuinely coupled fixed-\(t\) four-root record graph, compressing a full tensor on \(A^4\) to those sparse records does not retain the \(A^2\) normalization; (6) cannot be substituted for that still-missing full two-port theorem.

[Coupled literal finite regression](../experiments/check_support_literal_port_coupled_character_box.js) checks the actual cubic denominator difference and nontrivial cube quotients of both literal gauge variants with the same character across a cube, including cut-out entries. The proof of the geometric nonidentity above, not the regression, gives the uniform saving.
