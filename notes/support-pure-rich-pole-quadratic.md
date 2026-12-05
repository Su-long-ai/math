# All multiplicative orders on a same-component pure rich pole curve

This closes the remaining **same-component, pure-cubic** quadratic geometric case of [the same genuine angular pole calculation](https://github.com/Su-long-ai/math/blob/7928b8806b593af04fa55e389cefc0b3c68d52c0/notes/support-same-rich-pole-curve-inertia.md). On a good fixed-gap curve component of a genuinely rich pure raw carrier, the relative full native \(V\) has private odd inertia for two generic same-component sources. Therefore the earlier relative block trace bound applies also to the quadratic character. It still requires the actual pole-block atom caps, one and the same geometric component (or previously certified mirrors), and appropriate good reduction. No claim is made for arbitrary cross-carrier products, a signed lower, or the unrestricted eighth moment.

## 1. A finite obstruction table on a true upper-head fibre

We use the [pure elliptic twist argument](https://github.com/Su-long-ai/math/blob/015b4c7a24f63c32958398647ab8a43fad463e28/notes/support-pure-pole-elliptic-twist-degree-two.md) for the following established inputs: the true rich characteristic-zero surface is rationally defined; on a geometric generic \(j\)-fibre \(\Gamma\) the upper projection degree \(d\) cannot be one; at degree two the same full \(V\) already has an odd divisor from the alternate lower reversal; and a nonconstant map from the cubic pullback \(w^3=h(X)\) to a constant elliptic curve of \(j\)-invariant zero is impossible by the same difference-of-squares price. Here
\[
                 h(X)=X^3-(X-j)^3-t=A X^2+B X+C,
                 \qquad A=3j,\quad B=-3j^2.
\]
Over the constant field of the generic \(j\)-curve let \(F=K'(X)\). Use lower pair coordinates \(u,v\), gap \(k=u-v\), midpoint \(m=u+v\), and original lower curvature \(K_l=(u^3-v^3)/k^2\). All the stated lower coordinates, curvature and gap vary along the geometric generic \(j\)-curve by the [true boundary projection gates](https://github.com/Su-long-ai/math/blob/7928b8806b593af04fa55e389cefc0b3c68d52c0/notes/support-same-rich-pole-curve-inertia.md#1-the-original-line-boundary-arithmetic-excludes-four-projected-degeneracies). A useful additional gate is that \(u/v\) varies. If it were algebraic over \(j\), choose a bounded-degree primitive equation \(P(j,Z)\) with \(P(0,Z)\not\equiv0\). Eliminate \(Z=u/v\) from it and \((g-t)(Z-1)^2=k^3(Z^2+Z+1)\). On the actual missing-axis test \(j=0,g=0\), a fixed finite root of \(P(0,Z)\) cannot satisfy the second equation identically in \(k\), because \(t\ne0\) and \((Z-1)^2,Z^2+Z+1\) have no common root. Its infinity root also cannot, by the nonzero leading coefficient \(-t-k^3\). The resultant therefore misses that entire boundary line and costs \(Ln\).

At a generic upper \(X=x\), the \(d\) true geometric lower branches form one transitive set of roots over \(F\). At two distinct branches, put \(h=u^3-v^3=U^3-V_0^3\ne0\). The lower literal \(\phi\) is a unit unless the two branches share at least one of the three labels
\[
                        u^3,\qquad k^2,\qquad m.           \tag{1}
\]
In fact a head zero is equality of \(u^3\), the numerator is \(h(k^2-s^2)/(ks)\), and away from head zeros the denominator is proportional to
\[
 [\, (U-u)^2-(V_0-v)^2 \,]= (s-k)(U+V_0-m).
\]
Here \(s=U-V_0\) in the target. Simultaneous equality of any two labels in (1) forces identity generically. For the first label one has \((U,V_0)=(\omega^a u,\omega^b v)\), and an additional same midpoint or signed gap would force constant \(u/v\) unless both exponents are zero with the identity sign. Same gap-square and midpoint permit only the identity or interchanging the two lower roots, and the latter reverses the nonzero \(h\).

The three Galois-invariant partitions determined by (1) are consequently pairwise orthogonal, and have uniform block sizes \(a,b,c\), respectively. The field construction gives \(a\in\{1,3,9\}\) by adjoining two cube roots over their known exact cubes, \(b\in\{1,2,4\}\) by first adjoining \(k\) over \(k^2\) and then \(m\) by a square, and \(c\in\{1,2,3\}\) by the cubic \(k^3+3m^2k=4h\). Each size divides \(d\). If all pairs are bad, each vertex sees exactly \(a+b+c-3=d-1\) different neighbors (orthogonality), and \(ab,ac,bc\le d\). The finite table is
\[
 (d;a,b,c)=(1;1,1,1),(2;1,1,2),(3;1,1,3),(2;1,2,1),
              (4;1,4,1),(3;3,1,1),(9;9,1,1).
\]
If the bad graph is not complete, transitivity supplies a good distinct target branch for every generic source branch. At that branch the original upper head factor has its simple zero, while lower factors are units by (1). Target vertical factors are generic units on the whole true component. This already gives the desired private order one. Thus remaining degrees other than the earlier 1 and 2 are exactly the displayed 3, 4 and 9, and one of the labels must be constant on the whole upper fibre.

## 2. Same gap-square, or both lower coordinates rotate

For \(d=4\) with common gap-square, the extension over \(F(k)\) is genuinely quadratic in \(m\), hence includes the lower reversal \((-v,-u)\) at the same upper head and same signed gap. Its lower \(\phi\) is a unit by the reversal jet proof of the degree-two note, which only needed that reversal branch and the same curvature and gap derivatives. Thus the upper simple zero survives.

For \(d=9\) with common lower head-score, the full Kummer group rotates \(u,v\) separately. For \(d=3\) with this label, it rotates them by a cyclic subgroup. Suppose first that both exponents in the cyclic generator are nonzero. For any such rotation write \(\eta=U-u,\theta=V_0-v\) at the other branch with the same \(X\). Both are nonzero; the lower \(N\) is a unit since the other two labels are different. When differentiating in the locally unramified \(X\), write \(\Delta_U=f(U)-f(u)\), \(\Delta_V=f(V_0)-f(v)\) relative to the fixed source values. At the other branch both vanish simply, as the rotating coordinates have the same cubes as functions of \(X\). In the identity \(B_l=\Delta_V\eta/\theta-\Delta_U\theta/\eta\), the first derivative can vanish for at most one squared ratio \((\eta/\theta)^2\). For \(d=9\) choose the two rotations \((1,1),(1,2)\); for cyclic rotations on both variables with different exponents compare the generator and its inverse. In either case they give two distinct squared ratios. If the cyclic exponents are the same, then \(\eta/\theta=u/v\) and the derivative becomes \(3uv\,(dv/ dX-du/dX)\), nonzero by gap variation. Thus some alternate branch has lower head and \(B_l\) simple zeros and \(N_l\) a unit; their quotient is a unit and the genuine upper order-one zero remains. This leaves only degree-three one-coordinate rotation or degree-three common midpoint.

## 3. Three common-midpoint branches

Here \(m=m(X)\in F\) and the three gap roots satisfy \(s^3+3m(X)^2s-4h(X)=0\). The cubic has nonsquare discriminant over \(F\). Otherwise \(m^6+4h^2\) is a square \(D^2\) there; on \(w^3=h\) the pair
\[
             \left(m^2/(4^{1/3} w^2),\,D/(2h)\right)
\]
gives a nonconstant map to \(Y^2=X_0^3+1\). Nonconstancy follows from the order-two pole of \(h\) in \(X\) and genuine nonzero \(m\). This is the forbidden constant twist map of the degree-two note.

Take now the other **upper head-score** branch \(X'=\omega X\). Write \(m'=m(\omega X)\), \(h'=h(\omega X)\), \(h'\ne h\). The rotated gap cubic has group \(S_3\) over \(F\), so it cannot split over the degree-three actual source field. Choose a root \(s'\) of residual degree at least two there. The lower head score and \(N_l\), after harmless nonzero factors, are nonzero **even** quadratic polynomials in \(s'\): the score uses
\[
              8 f(U')=m'^3+3m's'^2+4h',
              \qquad ks'N_l=k^2 h'-h s'^2.
\]
If the residue degree is two, the missing linear root \(r\ne0\) of the cubic makes the quadratic minimal polynomial \(s'^2+r s'+(r^2+3m'^2)\), not even. Thus neither tested expression vanishes. The actual lower denominator reduces modulo that cubic to the affine expression
\[
       \tfrac12(m+2m')(m-m')s'
               + h'+ k\big(-m'^2/2-mm'/2+uv\big).
\]
It is nonzero: \(m'=m\) makes the constant \(h'-h\); \(m'=-m/2\) cannot hold under a rotation of order three for nonzero \(m\). Therefore a root of degree at least two avoids this denominator as well. The lower \(\phi\) is a unit at this genuine upper-head-score branch, and the upper \(f(X')-f(x)\) has its simple zero there.

## 4. Degree-three fixed lower head \(u=U(X)\)

The other lower raw value has three rotating cube roots. Take a genuine geometric solution \(X'\) of \(f(U(X'))=f(U(X))\) with both \(f(X')\ne f(X)\) and \(h(X')\ne h(X)\). Such a branch exists unless \(U=cX\) or \(U=c/X\) over the constant field of the fibre: if \(\deg U\ge2\), there are \(3\deg U\ge6\) generic branches, at most three sharing \(f(X)\) and at most two sharing \(h(X)\). If \(\deg U=1\), its conjugates of the order-three rotation cannot be the order-two upper mirror \(X\mapsto j-X\); failure then forces the Möbius map \(U\) to normalize the rotation group with fixed points \(0,\infty\). Degree zero was excluded by the true head projection.

On the chosen different upper branch the common lower head-score factor \(f(U')-f(u)\) has a simple zero but the lower actual denominator is a unit: if \(U'=u\) the denominator is \(-(V_0-v)f'(u)\); otherwise \(Q(U',u)=0\) and \(Q(V_0,v)\ne0\), since the true lower scores differ. There are three distinct \(V_0\) branches and \(N_l\) excludes at most two. Thus there is a private simple lower zero and the upper factor is a unit.

For the exceptional normalizers \(u=cX\) or \(u=c/X\), the **product of the two head-score factors** has even order: it is a square times a nonzero constant and, in the inverse case, a separated \(X^{-3} X'^{-3}\) factor that is a unit at generic curvature fibres. We instead find a simple zero of the lower \(N_l\) with \(B_l\) a unit, by taking a genuinely different point at the same \(K_l\). The identity \(N_l+B_l=(k-s)(U-v)(V_0-u)\) says the bad alternatives there must have \(s=k\), \(U=v\), or \(V_0=u\). Consider the following formal infinity places of the source curve:

* In the proportional case \(h=A_1u^2+B_1u+C_1\), with \(A_1 B_1\ne0\). On the branch \(v=\zeta u-\zeta A_1/3+O(u^{-1})\), \(\zeta=\omega\) or \(\omega^2\), the curvature is
\[
 K_l=\frac{A_1}{(1-\zeta)^2}
      \left(1+\left[\frac{B_1}{A_1}
                  -\frac{2\zeta A_1}{3(1-\zeta)}\right]u^{-1}
                          +O(u^{-2})\right).
\]
Choose \(\zeta\) with the displayed correction nonzero, possible because the two choices differ. Equal curvature with \(U=v\) or \(V_0=u\) requires the same nonidentity infinity branch and respectively \(U/u\to\zeta\) or \(\zeta^{-1}\); the first correction then contradicts equality. The identity branch at infinity has curvature growing as \(u^2\), not constant. At \(s=k\) a different lower pair would be \((-v,-u)\) with the same score; this forces \(k=-B_1/A_1\), contrary to the true \((j,k)\) projection.

* In the inverse case \(h=A_1/u^2+B_1/u+C_1\), \(A_1 B_1 C_1\ne0\) generically. On \(v=\zeta u+O(u^{-2})\),
\[
 K_l=\frac{C_1}{(1-\zeta)^2}u^{-2}
                   (1+(B_1/C_1)u^{-1}+O(u^{-2})).
\]
Equal curvature with \(U=v\) or \(V_0=u\) would require the other nonidentity branch \(\varepsilon=\zeta^2\) and respectively \(U/u\to\zeta\) or \(\varepsilon^{-1}\); its reciprocal correction disagrees. The identity branch has a pole of curvature order four. If \(V_0=u\to\infty\) while \(U\to0\), then \(h(U)\sim-V_0^3\) and \(K_l'\sim-V_0\), again impossible. At \(s=k\) a different lower reversal with the same score forces \(A_1(1/v-1/u)=B_1\), making \(K_l-k=3uv/k\) constant, contrary to the true boundary projection.

These computations rule out any dominating bad correspondence: on a compactification a finite correspondence dominating the source has a place above each chosen source infinity place. They do not declare every special finite source good. The curvature map has degree at least two, witnessed by its order-two or order-four pole on the identity infinity branch. Hence a generic curvature fibre has another target point where \(N_l\) has a simple zero, \(B_l\) is a unit, and the head product contributes even order. This is the desired private odd divisor in both normalizers.

## 5. Degree-three fixed lower tail \(v=V_0(X)\)

Put \(R(X)=U(X)^3=V_0(X)^3+h(X)\). If \(R(\omega X)\ne R(X)\), take the nontrivial upper head-score branch \(X'=\omega X\), with fixed tail \(w=V_0(\omega X)\in F\). The lower head factor is a unit since the lower head scores differ. The three target heads are the three roots of \(Z^3=R(\omega X)\). Each of the two secant quadratics excludes at most one of these roots:
* for \(N_l\), its coefficients \(a,b,c\) in the raw \(Z\) satisfy \(ac-b^2=Q(u,v)(3k w-Q(u,v))\). A quadratic with two distinct cube roots has \(ac=b^2\); that would give \(w=K_l/3\), impossible since \(K_l\notin F\) (otherwise \((u-v)^2\in F\) in a genuinely cubic extension with \(v\in F\));
* when \(w\ne v\), the corresponding determinant for \(B_l\) is \(Q(w,v)[3(w-v)u-Q(w,v)]\). If \(Q(w,v)\ne0\) a two-root failure would give \(u\in F\). If it is zero, then \(B_l=-(w-v)Q(Z,u)\), never zero at a different head score. When \(w=v\) the denominator is \((Z-u)f'(v)\), a unit here.

At least one of the three true geometric branches thus has both lower factors units, and the upper head factor supplies order one.

It remains to handle \(R(\omega X)=R(X)\). Write \(V_0(X)=v(X)=cX^m+\cdots\) at infinity with \(m\ge1\). Indeed \(v(\omega X)^3-v(X)^3=h(X)-h(\omega X)\) is a nonconstant quadratic, so \(v\) must have a pole at infinity. On the source branch \(u\sim\zeta v\), choose \(\zeta=\omega\) or \(\omega^2\). If \(m\ge2\) the \(X^{m-1}\) and \(X^{m-2}\) coefficients of \(v\) vanish by the invariance of \(R=v^3+h\). The first relative \(X^{-1}\) coefficient of the curvature expansion
\[
             K_l=\frac{A}{(\zeta-1)^2c^2}X^{2-2m}
                                  (1+\lambda_\zeta/X+\cdots)
\]
is then \(\lambda_\zeta=B/A\ne0\) for both choices. At \(m=1\), put \(v=cX+d+O(X^{-1})\); invariance gives \(u=\zeta c X+O(X^{-2})\), so \(\lambda_\zeta=B/A+2d/((\zeta-1)c)\), nonzero for at least one choice. Use that branch.

For a dominating correspondence at the same curvature with \(U'=v\), \(V_0'=u\), or same \(U'^3=R(X)\), the target \(X'\) must tend to infinity too. Indeed at a finite pole of \(v\) the target score \(h(X')\) is finite, so its curvature is either of order at most \(|v|^{-2}\), or grows at least as \(|v|^4\) on the near-diagonal lower branch; neither matches \(X^{2-2m}\). The same reasoning applies to the signed lower reversal \((U',V_0')=(-v,-u)\). At infinity write \(X'/X\to l\) and \(U'/V_0'\to\varepsilon\in\{\omega,\omega^2\}\); the identity branch has a growing pole of curvature order \(4m-2\).

* For \(V_0'=u\), comparing leading raw values gives \(l^m=\zeta\). Leading curvature then implies either \(\varepsilon=\zeta,\ l=\pm\zeta\), or \(\varepsilon=\zeta^2,\ l=\pm1\); the latter cannot have \(l^m=\zeta\). For \(U'=v\), the analogous equations give \(l^m=\varepsilon^{-1}\), and either \(\varepsilon=\zeta,\ l=\pm\zeta^{-1}\), or \(\varepsilon=\zeta^2,\ l=\pm1\); again the latter is impossible. For \(m\ge2\) these raw-value constraints give \(X'=lX(1+O(X^{-3}))\) because the first two relative coefficients vanish. In either case equality of the first curvature correction forces \(l=1\), contradiction. For \(m=1\) a constant shift in \(X'\) does not affect the first curvature correction because the leading power of \(K_l\) is zero, so the same conclusion holds.
* For the signed reverse, \(l^m=-\zeta\) and \(\varepsilon=\zeta^{-1}\); the leading curvature equation forces \(l^2=1\), impossible.
* If \(R(X')=R(X)\), one has \(l^{3m}=1\) and \(X'=lX(1+O(X^{-3}))\) by the invariant leading Laurent expansion of \(R\). For \(m\ge2\) the common first curvature correction again forces \(l=1\). For \(m=1\) the leading curvature first forces \(\varepsilon=\zeta\), and the chosen nonzero first correction forces \(l=1\). There is a unique formal inverse branch of \(R(X')=R(X)\) with this leading root (a simple root of \(l^{3m}=1\)), namely \(X'=X\); the equal curvature then forces the same \(\zeta\) and hence the actual diagonal.

Thus the bad lower cross equalities and a coincident lower head score cannot dominate the chosen same-curvature correspondence. If the **same lower pair** lies on a distinct upper branch \(X'=j-X\), the earlier genuine upper-mirror argument already gives odd inertia. Otherwise it is only the diagonal. The curvature map has degree at least two, by its growing pole on the \(\varepsilon=1\) branch at infinity, so another generic same-curvature point exists. There the lower numerator has a simple zero while the lower denominator and lower head factor are units by the comparisons just made; the upper head factor is also a unit because \(R\) invariant would otherwise give the ruled-out head coincidence \(R(X')=R(X)\). This supplies the remaining private order-one divisor.

## 6. Scope and regression

All above cases find a private odd order for the original full \(V\) in the same-component Gram; the independent second source remains a generic unit by the earlier product-of-curves nonidentity and actual variable projections. Additive angular tests cause no tame cancellation. The conditional finite-field bound, original weights, same-component Jensen cost and exact-gap deletion are exactly those of the previous note. These are characteristic-zero geometric tests specializing outside bounded-degree arithmetic reduction certificates; nothing makes a record-selected old prime automatically good. The stronger graph result for two different rich pole components is not claimed.

[Exact secant and degree-table regression](https://github.com/Su-long-ai/math/blob/34df6d0c152e8f1f64fe24ad2b0d709268b141ff/experiments/support-pure-rich-pole-quadratic.js) checks the seven orthogonal partition possibilities, 26,364 fixed-midpoint reductions, 4,536 lower determinant/cofactor polynomial identities and 66 two-cube-root tests. The pure elliptic twist and genuine old-prime jets remain as tested in the preceding notes; the formal infinity arguments are algebraic, not inferred from finite point counts.