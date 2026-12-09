# Mixed D9 index-one polar escape: every exterior zero is stationary

**Scope.** This is a new characteristic-zero gate on an escaping nonpure degree-nine, degree-six-sum raw chart. It does not close index one, does not assert a rational shape curve exists, and does not use a different finite-field phase or a signed lower. See the exact raw cubic and section in [a0e8977c](https://github.com/Su-long-ai/math/blob/a0e8977c747bf02eb6528e0beb244692e03f5f5b/notes/support-nonpure-d9-r6-index1-sextic-norm-polar-partitions.md). The old pure outside-root proof there cannot simply discard the mixed term.

## 1. The lifted assertion and the scale

Work in a complete valued field with geometric residue of characteristic zero, allowing finite extensions for scales, roots, and residue constants. After a largest weighted raw pole rescaling, write
\[
 4(l-Z^3-k Z)=3rW^2+m^3r^3+4mk r .
\tag{1}
\]
Here \(r,Z,W\) have fixed nonzero leading coefficients and integral coefficients of respective degrees \(6,8,9\), and \(v(m)>0\). In the raw pole scaling \(m=\Lambda^{-2}\), \(k=\kappa_{\rm raw}\Lambda^{-16}\), \(l=\ell_{\rm raw}\Lambda^{-24}\). The \(t^8\) coefficient of \(4k(Z+mr)\) makes \(k\) integral (the corresponding coefficient of \(Z\) is a unit and \(\deg r=6\)). The constant coefficient makes \(l\) integral. Assume \(k,l\ne0\) and \(v(l^2/k^3)<0\), i.e. \(v(k)>2v(l)/3\). Then \(\bar k=0\). Also \(\bar l=0\): if \(\bar l\ne0\), the three distinct fibres of \(\bar Z\) at the cube roots of \(\bar l\) have jointly at least \(24-2\cdot7=10\) odd roots, whereas \(\bar r\bar W^2\) has at most six. Set \(\beta=v(l)/3>0\).

Suppose \(a\) is a point of the residue where \(\bar Z(a)=0\), \(\bar r(a)\ne0\). Then necessarily
\[
               v(m)=\beta,\qquad \bar r'(a)=0.
\tag{2}
\]
This statement is valid for *any* multiplicity of the exterior zero. At such a location, since \(r\) is a unit, (1) says that
\[
 F(u)= C(u)-Z(u)^3-k Z(u),\qquad C=l-m^3r^3/4-mkr
\tag{3}
\]
is an analytic square after absorbing the unit \(3r/4\) into \(W\), with a possible residue-field extension to take its square root. Work on the open residue disc and, when desired, centre at an actual local root of \(Z\). Finite extensions and integral analytic changes with unit linear coefficient are allowed; at every positive weight the reduction of an analytic function is polynomial.

If \(v(m)\ne\beta\), \(C\) has sole leading term a nonzero *constant* of valuation \(3\min(v(m),\beta)\): the mixed \(mkr\) has greater valuation than that minimum in either ordering. Choose the Gauss scale at which \(Z\) has valuation \(\min(v(m),\beta)\). Such a scale exists, since after centring at a zero its Gauss order starts at zero and increases with slopes at least one. The \(kZ\) term is smaller at this scale. A nonzero constant minus a cube of a nonconstant residue polynomial is not square: the odd root count from its three distinct fibres is at least \(3d-2(d-1)>0\) when the leading \(Z\) residue has degree \(d\). This proves the equality of valuations in (2).

## 2. Nonstationary exterior gate, including the double-root crossing

Now suppose \(\bar r'(a)\ne0\). Use a unit analytic coordinate \(u\), centred at an actual \(Z\)-zero, in which \(C=C_0+C_1u\) *exactly*. Indeed the derivative of \(m^{-3}C\) is \(-r'(3r^2/4+k/m^2)\), a unit at that root. Thus \(v(C_1)=3\beta\).

For \(\lambda>0\) let \(w(\lambda)=v_\lambda Z\) be its Gauss valuation. It goes from zero to infinity with slopes at least one. Let the first crossing be
\[
 3w(\lambda)=\min\{v(C_0),v(C_1)+\lambda,v(k)+w(\lambda)\}.
\]
Treat an identically zero coefficient as having infinite valuation. This crossing exists: initially the left is smaller; eventually the strictly slower affine term from \(C_1\) is smaller than the left. Choose a scale \(\tau\) of this valuation, let \(u=\tau T\), and reduce after dividing by a normalization of order \(3w(\lambda)\). The residue \(A(T)\) of normalized \(Z\) is nonconstant. Up to a harmless square-root sign, the limiting equation is
\[
                 B(T)^2=A(T)^3+K A(T)+D+V T
\tag{4}
\]
with at least one of \(K,D,V\) nonzero. The terms in (4) are the actual leading terms before cancellation. In particular cancellation between \(KA\) and \(VT\) cannot invalidate the equation.

**If \(V\ne0\)** there is no such polynomial point, even over the algebraically closed residue. Consider the elliptic surface of \(y^2=x^3+Kx+D+VT\). It is a rational surface (solve for \(T\) in terms of \(x,y\)). The minimal model at \(T=\infty\) has coefficients of orders \(4,5\) (order \(+\infty,5\) when \(K=0\)) and discriminant order 10, thus fibre \(II^*\). The other fibres are two \(I_1\) when \(K\ne0\) or one \(II\) otherwise, by their discriminants and the same local minimal model. The Mordell–Weil group is trivial. These are exactly the two configurations with trivial group in Schütt–Shioda, [Elliptic Surfaces, §9.6–9.7](https://arxiv.org/pdf/0907.0298#page=45). Equivalently the Picard rank is 10, \(II^*\) contributes rank 8, and Shioda–Tate gives rank zero; all component groups are trivial, so a nonzero torsion section would contradict the height formula \(h(P)=2+2(P\cdot O)\). A finite polynomial point in (4) is not the zero section.

**If \(V=0\)** and \(A^3+KA+D\) is formed with a squarefree cubic in \(A\), the same three-fibre odd-count applies. That cubic cannot have a triple root, since it is depressed and \(K,D\) are not both zero. Otherwise it has exactly a double value \(d\) and a distinct simple value \(c\) in the \(A\)-line. Then \(A-c=P(T)^2\) times a nonzero scalar. At least two different inverse images of \(d\) are simple: with \(q=\deg P\), the two fibres of \(P\) at the distinct square roots of the scaled \(d-c\) have \(2q\) total multiplicity. Fewer than two simple roots would force at least \(q\) critical multiplicities in those two fibres, exceeding \(\deg P'=q-1\).

On the full lifted normalized disc the coefficient \(\delta\) of \(T\) in the normalized \(C\) is small but *nonzero*, since \(C_1\ne0\) and \(V=0\). The normalized cubic has a unique lift \(\xi\) of \(d\) satisfying its exact derivative zero (nonzero second derivative). Lift the two simple inverse images to \(T_1,T_2\) of \(\xi\) under normalized \(Z\). At both, the second derivative of the lifted square function is a unit, and its first derivative is, up to the fixed global sign, exactly \(\delta\). Both have a unique critical-point correction \(O(\delta)\) by Hensel. Their corrected critical values differ, up to sign, by
\[
                    \delta(T_1-T_2)+O(\delta^2)\ne0 .
\]
Here the sole exact \(T\)-dependence in \(C\) is its linear term, and the exact \(Z\)-dependent part changes only to second order at the lifts because its derivative at \(\xi\) is zero. But the reduced square root has a simple zero at both residue points (the original cubic has an exact double residue root and the residue inverse branches are simple). Its lift has unit derivative there, so both corrected critical values of the square must be zero. Contradiction. This finishes (2).

## 3. What the new gate does not imply at a stationary point

At a simple exterior critical point of \(r\), the coordinate from (3) is quadratic, not linear. In particular polynomial points of degree six are actually possible in the resulting local model. On
\[
 Y^2=X^3+KX+V T^2,\qquad K V\ne0,
\]
tripling \(P=(0,\sqrt V\,T)\), with \(y=\sqrt V\,T\), gives
\[
 X(3P)=\frac{8y^2(K^3+8y^4)}{K^4},\qquad
 Y(3P)=\frac{y(3K^6+96K^3y^4+512y^8)}{K^6}.
\]
In particular the degree-six exterior case is not excluded by the reduced quadratic model alone. Also the outer residue with two triple roots of \(r\) and such a separate sextuple root of \(Z\) can pass the actual section form. For example
\[
 r=(t^2-1)^3,\quad Z=-3(t^2-1)t^6,\quad W=6t^9
\]
satisfies \(4Z^3+3rW^2=0\) and
\[
 W^2=36r^3+36Z^2+216rZ+108r^2-108Z+108r+36 .
\]
Neither example is a lifted nonpure raw curve. They show that applying the pure stationary multiplicity bound to mixed \(k\ne0\), or considering only the outer conic-square and section identities, does not close this escape. A next test must compare the *same* raw section coefficients across the two triple-root discs and the exterior critical scale, or bound the level map by another global argument.

[Exact regression](../experiments/check_support_nonpure_d9_r6_mixed_polar_stationary.py) verifies the tripling identity, degree, and the two literal outer equations. The valued-field and elliptic-surface arguments are proofs rather than numerical tests.
