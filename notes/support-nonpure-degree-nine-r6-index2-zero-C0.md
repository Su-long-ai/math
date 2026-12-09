# Nonpure one-place degree nine: the quadratic-subfield zero-even-coefficient branch

**Main scalar theorem OPEN.** The height-independent finite palette extends to the entire \(C_0=0\) branch of the nonpure degree-nine, degree-six-sum, index-two fixed-head shape. Here \(C_0\) is the coefficient of the even quadratic term in the normalized square parameter, not the true eight-root level \(C\). The remaining index-two gate is \(C_0\eta(12d+\eta)\ne0\); the index-one projection is not addressed. This is an absolute payment on an optional carrier, not a source of such carriers or a signed lower.

## 1. Actual cubic, retained branch, and scale

Use the [degree-six-sum index-two normalization](https://github.com/Su-long-ai/math/blob/d12112afbb0dda588bc616da08e7fb7bf8e1c72e/notes/support-nonpure-degree-nine-r6-index2-singular-pivot.md) on the existing [fixed-head Picard rank-one cut](https://github.com/Su-long-ai/math/blob/376a2c95377ee4826010bac72b0a6201650e8b4b/notes/support-nonpure-fixed-head-picard-jumps-paid.md). The true three remaining signed physical roots \(J,K,Z\), after fixing an actual head \(h_0\), satisfy
\[
 f(J)+f(K)+f(Z)=\ell,\quad \ell=C-f(h_0),\quad f(X)=X^3+\kappa X,\quad \kappa\ne0.
\]
As before, exceptional \(f-\ell\) and exceptional Picard levels are separately paid at the existing gates. Put \(r=J+K\) and \(W=J-K\). At raw one-place degree 9 with \(\deg r=6\), the index-two case makes \(r,Z\) polynomials in the square parameter and \(W\) odd; use the same normalization
\[
r=s^3+p s+q,\quad Z=(-3r+B)s+C_0(s^2+2p/3)-\eta r/4,\quad
\frac{4(\ell-f(Z))-r^3-4\kappa r}{108 r}=(s-d)Q_4(s)^2,
\]
where \(Q_4\) is monic. Before any new calculation, \(\eta=0\) and \(\Delta=12d+\eta=0\) were [already paid](https://github.com/Su-long-ai/math/blob/ce862c3ef052f7b024be38adced45d0fd6d49199/notes/support-nonpure-degree-nine-r6-index2-zero-eta.md). We take \(C_0=0,\ \eta\Delta\ne0\).

Change \(s\) to \(\Delta s\), and divide \(r,Z\) by \(\Delta^3,\Delta^4\) respectively. Reuse \(p,q\), put \(b=B/\Delta^3,\ h=\eta/\Delta,\ m=1/\Delta,\ v=m^3,\ d_*=(1-h)/12\). Write \(k=\kappa/\Delta^8\) and \(l=\ell/\Delta^{12}\) for the already normalized \(\kappa,\ell\). The ratio \(l^2/k^3\) is unchanged by this and the earlier common raw homothety. The inherited monic cubic in \(Z\) over the \(r\)-line specializes at \(r=0\) to \(X^3+kX-l\), as an identity of coefficients even at repeated roots. On this chart \(Z\bmod r=b s\), so
\[
r=s^3+ps+q,\quad Z=(-3r+b)s-\tfrac14h r,\quad k=b^2p,\quad l=-b^3q.
\]
Equivalently this is the actual norm \(\operatorname{Res}_s(r,X-Z\bmod r)=X^3+b^2pX+b^3q\). In particular \(k\ne0\). The exact identity left to solve is
\[
 (s-d_*)Q_4(s)^2=\frac{4(l-Z^3-kZ)-v r^3-4 m k r}{108r},\qquad m^3=v,\quad hm\ne0. \tag{1}
\]
The \(m\) and \(v\) corrections in (1) are different: \(v\) multiplies \(r^3\) whereas \(m\) multiplies \(k r\). This avoids replacing actual coefficient scaling by a fourth-power guess.

## 2. Three pivots, exact certificates

The companion SymPy test (see link below) works over **rational polynomial rings**. Successively cancel coefficients \(s^8,s^7,s^6,s^5\) to read the four unknown coefficients of the monic \(Q_4\). Let \(F_i\) be the five remaining coefficients \(s^i\). The \(F_4\) coefficient of \(q\) is \(1/192\), so \(q\) is determined with constant denominator. Use \(g_i\) for the four coefficients left. In them, the \(b^2\) terms of \(g_2-(h/12)g_3\) cancel, and the \(b\) coefficient is \(-h L/1990656\), with
\[
 L=(1024h-2304)v-4h+3,\qquad
 K=(131072v^2-7168v-10)h+1152v+9.
\]

1. **\(L K\ne0\).** Solve for \(b\), substitute in \(g_3,g_1,g_0\), clear only powers of \(h,L\) and nonzero constants, and obtain \(f_3,f_1,f_0\). Their \(p\)-degrees are \(2,3,3\); the first has leading coefficient a nonzero constant times \(K^2\). The certificate gives
   \[
   \operatorname{Res}_p(f_3,f_1)=v h^4 L^4K^2 R(h,v),
   \]
   where \(R\) is \(v\)-primitive over \(\mathbb Q[h]\) and has \(v\)-degree 10. The second necessary polynomial is \(\operatorname{Res}_p(f_3,\operatorname{Res}_m(f_0,m^3-v))\). To prove no common curve, specialize at \(h=2\): \(R\) retains full \(v\)-degree, the inner resultant retains \(p\)-degree 9 (the generic upper bound), and the specialized two polynomials have coprime \(v\)-parts. A nonvertical common factor in characteristic zero would retain positive \(v\)-degree at \(h=2\), as \(R\)'s full \(v\)-degree is retained; its specialized divisibility would contradict that gcd. Vertical components are excluded by the \(v\)-primitivity of \(R\). Thus there are only finitely many \(h,v\), at most three \(m\) above each \(v\), and only finitely many \(p\) by the \(K^2\) leading coefficient.
2. **\(L\ne0,\ K=0\).** Substitute \(h=-(1152v+9)/(131072v^2-7168v-10)\); the two polynomials are coprime, so no missing vertical \(v\) is possible. Along this locus the numerator \(a_0\) inherited from \(f_3\) has \(p\)-degree 1 and relatively prime coefficients in \(\mathbb Q[v]\). The resultant with the numerator from \(f_1\), in \(p\), is a nonzero polynomial of degree 40 in \(v\). Thus finite \(v\), and \(a_0\) cannot be the zero polynomial on any of those fibres.
3. **\(L=0\).** Solve for \(v=(4h-3)/(1024h-2304)\); again numerator and denominator are coprime. The \(b\)-constant term of \(g_2-(h/12)g_3\) now has a numerator of \(p\)-degree 1 and relatively prime coefficients in \(\mathbb Q[h]\). A zero leading coefficient therefore makes the equation impossible, not an extra fibre. Solve for \(p\). The remaining \(g_3,g_1\) numerators are quadratic in \(b\); the leading coefficient of the first has no zero except at the preceding excluded pivots. Their resultant in \(b\) is a nonzero polynomial of degree 28 in \(h\). This also covers \(K=0\) on the \(L=0\) locus; nothing in this step divides by \(K\).

Every conclusion is a finite algebraic palette, without an appeal to expected dimension, generic-only complex nonvanishing, or a finite-characteristic search. The number of possible \(l^2/k^3\) is absolute.

## 3. Physical ledger

For any true affine cubic in the original retained chart with its actual fixed nonzero integer \(\kappa\), only \(O(1)\) integer \(\ell\) can occur (at most two for each ratio). For each fixed \(\ell\), choose the actual original head in \(\le n\) ways and one further true root in \(\le n\) ways. The nonzero leftover binary exact score has \(M^{o(1)}\) signed cubic completions by the original gap-divisor bound; zero or excluded physical repetition cases are handled only by the established exceptional gates of the inherited cut. This gives \(M^{o(1)}n^2\) for the first shore. Its actual \(C\) is determined by the head and \(\ell\). The other shore then costs \(M^{o(1)}n^2\), by the same fixed-score two-chord ledger. Hence the entire indicated class costs \(M^{o(1)}n^4\) true octets, before the original bounded/polylog marking factors, independently of any supplied target menu. The generic \(C_0\ne0\) and all index-one carriers are unaffected.

**Exact certificate:** [0cc57ce3: experiments/check_support_degree_nine_r6_index2_zero_C0.py](https://github.com/Su-long-ai/math/blob/0cc57ce3bf2e0d323df64b70b97303894326e9ba/experiments/check_support_degree_nine_r6_index2_zero_C0.py).
