# A visible terminal critical value on a true pure-cubic native path

**Proved local visibility and rooted algebraic masks, positive affine pure cubes.** This complements the [rooted critical-value count](support-pure-rooted-branch-values.md) and the [root/native seam reductions](support-pure-seam-cubeclasses.md). It supplies the local terminal-branch ingredient for a half-path spectral packing; it is not an unrestricted scalar eighth-moment theorem.

## 1. The actual branch through the physical roots is unramified on both sides

On the genuine native edge \(X,Y,A,B\), all distinct and positive, write
\[
 t=A^3-B^3-Y^3+X^3,\quad h=Y-X,\quad H=A-B-Y+X,\quad
 Q=A^2-B^2-Y^2+X^2 .
\]
Use \(F(T)\) of the rooted critical-value note, so \(F(0)=0,\ F(1)=t\). Its pure cube-coordinate projections in the actual-normalized parameter \(T\) are
\[
 \alpha_{\rm src}(T)=tX^3/F(T),\qquad
 \beta_{\rm tgt}(T)=t(X+hT)^3/F(T).
\]
At the genuine physical parameter \(T=1\) the exact derivative identities are
\[
 F'(1)=3(t-XQ),\qquad
 YF'(1)-3hF(1)=3X(t-YQ).
\]
Hence the two projections are both unramified there when \(t\ne XQ,YQ\). This holds on the macro-root branch after the actual \(\gcd(X,t),\gcd(Y,t)<n^\theta\) cuts proved in the seam note; either equality would make the respective whole large physical root divide \(t\). It can also be used as an explicit assumption of this local result. In particular a genuine path of such actual edges has one analytic lift through all its literal roots unramified at both endpoint maps. One obtains this lift by local forward composition, and the normalized path component through the chosen local branch contains its germ.

## 2. The source image of a finite target critical point is rooted-thin

Fix literal \(X\) and exact \(t\), and prescribe a source value \(a\notin\{0,\infty,X^3\}\). Count only actual edges which have a finite target-critical parameter \(s\) (in the \(f(s)\) coordinates) with finite nonzero target value, and \(\alpha_{\rm src}(s)=a\). Then there are only divisor-many such rooted actual edges, uniformly even when \(a\) is algebraic and is supplied after knowing any bounded actual prefix.

Set \(T_0=tX^3/a\notin\{0,t\}\) and use the normalized parameter \(r=sX/h\). The two conditions are exactly
\[
               F(r)=T_0,\qquad (X+hr)F'(r)=3hT_0.          \tag{1}
\]
In particular \(r\ne0,1\) and \(X+hr\ne0\). In the \(s\) coordinate the critical equation away from the automatic zero is \((1+s)f'(s)-3f(s)=0\), a nonzero quadratic or linear polynomial. It is not the zero polynomial by \(f(0)=0,f\not\equiv0\). Thus \(r\) has degree at most two over \(\mathbb Q\), and likewise \(T_0\). If a target value is attained, its algebraic height and the relevant root heights are automatically polynomial.

* **Rational parameter.** Then \(T_0\) is rational and a rational solution \(r\) of \(F(T)=T_0\) has numerator and its denominator-minus-numerator dividing the fixed denominators-cleared targets \(T_0,t-T_0\), respectively. This is the simple-root version of the rooted-value divisor argument, or follows directly by evaluating a primitive linear factor at 0 and 1. Fix the resulting divisor-many \(r\). For fixed \(X,t,T_0,r\), write the linear interpolation family as \(F(T)=P_2(T)+\lambda T(T-1)(T-r)\). Here \(P_2\) is fixed, and (1) determines \(\lambda\) as a nonconstant fractional linear function of the physical gap \(h\): \(h/(X+hr)\) is nonconstant since \(X\ne0\). Since the basis polynomial has nonzero derivatives \(r(r-1)\) at \(r\) and \(r\) at 0, \(F'(0)\) is also a nonconstant fractional linear function of integer \(h\) with nonconstant denominator. The actual \(F'(0)\) is integral. After clearing fixed coefficients, its reduced denominator at \(h\) must divide the nonzero resultant of the numerator and denominator linear polynomials. This gives divisor-many \(h\), and in particular divisor-many \(H=F'(0)/(3X^2)\).
* **Irrational target value.** Here \(r\) and \(T_0\) generate the same fixed quadratic field, since \(T_0=F(r)\) and both have degree two. The [rooted nonrational field-capture count](support-pure-rooted-branch-values.md#2-a-rooted-divisor-bound-for-a-fixed-algebraic-target) gives the result, with no use of the second equation of (1).
* **Quadratic parameter, rational target value.** Both conjugate parameters are roots of \(F-T_0\), and both satisfy the second equation in (1). The third root \(r_0\) of \(F-T_0\) is rational (cubic divided by its irreducible quadratic factor) and not 0 or 1. The same rational divisor argument fixes it up to subpower choices. Write
\[
 F(T)-T_0=(T-r_0)G(T),\qquad G(T)=uT^2+(d-u)T+c.
\]
Here \(c=T_0/r_0\) and \(d=(t-T_0)/(1-r_0)-c\) are fixed by the true evaluations at 0 and 1. The quadratic \(G\) is irreducible and \(u\ne0\). Thus \(G\) divides
\[
             (X+hT)(T-r_0)G'(T)-3hT_0.
\]
The two remainder coefficients, after multiplying by \(u\), are linear in \(h\). For a short nonvanishing check, the coefficient of \(h\) in the \(T\) row begins with \(u^2(1-r_0)\); the constant part in the \(1\) row begins with \(u^2Xr_0\); the coefficient of \(h\) in the \(1\) row has degree at most one in \(u\); and the constant part in the \(T\) row has degree at most two. These follow by reducing \(uT^2=(u-d)T-c\) in the displayed expression. Eliminating \(h\) therefore gives a polynomial in \(u\) with leading coefficient \(Xr_0(1-r_0)\) at degree four, nonzero. There are only boundedly many \(u\), hence only boundedly many polynomials \(F\) at each fixed \(r_0\).

In each case fixed \(X,H,t\) pays the full rooted actual edge by the signed triple factorization. This proves the claimed source-image palette, including the rational target case with two quadratic conjugate critical parameters. No generic curve specialization condition is imposed in the bound.

## 3. A finite-parameter non-special target branch is always available after a thin trim

As before remove \(H=0\) and all-special branch sets at either literal root at rooted divisor cost. The two target critical parameters besides the automatic one at \(s=-1\) can include \(s=\infty\). At infinity \(\beta=t/A_2\) and its linear coefficient in \(1/s\) is \(3(t/A_2)(1-A_1/A_2)\); hence this is critical exactly when \(A_1=A_2\). It cannot be double-critical there: in the variable \(v=1+s\), write \(f=Cv^3+Dv^2+Ev+G\) (\(G=f(-1)\ne0\)); double critical at infinity would give \(D=E=0\), hence the excluded \(f=C[(1+s)^3-1]\). Thus when infinity is critical, there is one other target critical parameter, finite and not \(-1\).

If this other target is \(\infty\), \(f\) has a repeated nonzero root; its known root \(s=0\) is simple since \(H\ne0\). From \(A_1=A_2\) its \(v^2\) coefficient is zero. Hence writing \(f=C(v-1)(v-r)^2\) gives \(r=-1/2\), or \(f=A_2 s(s+3/2)^2\). This requires \(A_1=A_2=4(\alpha-1)/3\). Solve \(L=-(\alpha-1)(3\alpha-1)/(6\alpha)\) and substitute in the \(A_2\) formula:
\[
  A_2-\tfrac43(\alpha-1)
   =\frac{(\alpha-1)(3\alpha^3+3\alpha^2+3\alpha-1)}{12\alpha}.
\]
The cubic on the right has no rational roots by its four rational-root candidates. The \(\alpha=1\) case was already excluded. Thus this case never occurs at a genuine edge.

If the remaining finite critical is at the literal target value \(Y^3\), reverse the edge. Its first \(f_{\rm rev}\)-projection then has critical parameter \(-1\) (the image of the old \(s=\infty\)), and a double root \(r\) of \(f_{\rm rev}(s)-(-t)/Y^3\) other than the simple actual parameter \(s_0=(X-Y)/Y\). The other derivative root of a cubic \((s-s_0)(s-r)^2\) is \((2s_0+r)/3\), so \(r=-3-2s_0\). In the reverse actual-normalized interpolation, the repeated parameter is therefore \(-(2X+Y)/(X-Y)\). Its reduced numerator squared divides the fixed nonzero \(t\) by evaluation of the integer repeated-root factor at 0. The cancellation gcd divides \(3X\). At fixed original input \(X,t\) we thus get divisor-many \(Y\), then the usual binary completion for the companions. This additional exceptional set has rooted divisor size at the **input**, even though its special criticality is at the other end.

These trims ensure at least one finite \(s_*\ne-1\) target-critical point with target \(b\notin\{0,\infty,Y^3\}\). This statement includes double criticals at a finite parameter (with index three). At such an \(s_*\), its source value \(a=t/f(s_*)\) is finite nonzero, and the source projection is unramified: \(f'(s_*)/f(s_*)=3/(1+s_*)\ne0\). The literal source \(a=X^3\) is allowed here, and will automatically be visible.

## 4. Visibility on the endpoint correspondence, after a prefix-local mask

Take a fixed-length actual prefix path with irreducible normalized true fibre product, start function \(z\), final function \(x\), and terminal literal physical root \(X\). Its finite map \(z\) has finitely many ramification points. Let \(\mathcal E\) be their images under \(x\), except \(0,\infty,X^3\). This is a bounded menu of algebraic points of bounded degree and polynomial height, depending only on the actual prefix. For example one can propagate the finitely many critical values and their preimages through the bounded chain of rational maps to form a containing menu: base-change where unramified introduces no new branch, and each algebraic step has bounded degree and polynomial-height coefficients. By §2, only divisor-many rooted candidate terminal edges have any of their non-special finite target critical points over a source value in \(\mathcal E\).

Append a legitimate terminal edge not in those exclusions and choose the finite non-special target-critical parameter \(s_*\) guaranteed by §3. Its source \(a\) is as above. If \(a\ne X^3\), any point of the prefix above \(x=a\) is unramified for the \(z\)-map (since \(a\notin\mathcal E\)). If \(a=X^3\), choose the physical branch point of the prefix; it is unramified for \(z\) by §1. Since the new edge's source projection is unramified at \(s_*\), local base change supplies a point on the new full path at which the order of \(z-z_*\) is exactly one (use \(1/z\) at a pole), whereas the order of the new endpoint \(y-b\) is at least two. The latter is the target ramification index times the old \(x\)-ramification index. Consequently the endpoint field \(K(z,y)\) itself is ramified over \(y=b\): if it were unramified at this place, every positive order of a function in that field would be a multiple of the order of \(y-b\) in the full path. This is impossible for the start-coordinate uniformizer just chosen. This argument does not assume that the endpoint field equals the full path field, and cannot lose the simple critical value in hidden internal coordinates.

Thus, after **one adaptive rooted mask depending only on its own earlier prefix**, the terminal edge contributes a visible finite nonliteral branch value to the endpoint correspondence. This is the only use of the own prefix; a different half path need not determine that mask.

For clarity about the intended half-path application: if two actual half paths from the same two literal endpoints both have irreducible fibre products, and their concatenation (one reversed) admits an exact identity component, their irreducible endpoint images must coincide. Indeed the identity branch maps to a common nonconstant curve of the two endpoint images, so irreducibility implies equality. An identity in the original \(W\)-variable also gives such a common curve after finite cubing. Once the second half has passed its **own-prefix** visibility mask, its terminal critical value belongs to the endpoint branch list of the first half. That is now a genuinely separate rooted menu depending **only on the other half**, in the terminal literal target coordinate. The reverse-direction rooted critical-value theorem pays it. Combining these two distinct kinds of masks in a suitable actual spectral-cycle count is legitimate; replacing the former by the latter without this visibility proof would not be.

[Exact regression](../experiments/support-pure-critical-visibility.py) checks the physical derivative identities on 264 genuine nonzero-level records, the rational source-image divisor pinning on 16 actual cases, and the nonzero leading coefficient of the quadratic-parameter resultant. This is not a numerical proof of visibility or a claim of unrestricted main closure.
