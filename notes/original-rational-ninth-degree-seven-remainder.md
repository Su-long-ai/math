# Rational ninth fibres: the pole-degree-seven remainder is paid

**Conditional geometric branch.** This does not supply a surface on the original eight-word ledger. Let \(\phi(X)=X^3+\kappa X\) be the project's fixed depressed score, and let
\[
             \phi(y)+\phi(z)+\phi(w)=K,\qquad K=H-\phi(x)
\]
be the actual ternary level of a true raw head \(x\). Work on smooth levels as before. Consider a rationally defined geometrically rational curve of class \(3H_{\rm hyp}\) on the ternary cubic surface (degree nine in the given embedding), with a single point of its normalization above infinity. The normalization is rational over \(\mathbf Q\) because its unique infinity point is rational. After permuting slots, write \(A=y+z\), \(U=y-z\), \(R=w\) as rational polynomials in an affine parameter on this normalization. The branch \(\deg R=7\) costs at most \(L\) actual anchors \(x\) per true \(H\), apart from the previously paid fixed exceptional score levels. This holds for every fixed \(\kappa\), including \(\kappa=0\). The degree-eight remainder is **not** paid here.

## 1. The pole pattern and the rationality of the scaling

The unique pole location in the embedding is a rational point on the Fermat plane cubic, hence by the exponent-three Fermat theorem it is one of the opposite-coordinate flexes. Thus \(y,z\) have exact degree nine and opposite leading terms, \(\deg R<9\), and \(\deg U=9\). If \(A\not\equiv0\), the original identity
\[
   R^3+\kappa R+\frac{A^3+3AU^2}{4}+\kappa A=K
\]
has highest-degree balance \(3\deg R=18+\deg A\). Constant \(A\), including zero, puts the curve in a plane and is impossible for geometric degree nine. The only possibilities are therefore \((\deg R,\deg A)=(7,3),(8,6)\).

In the first pattern, the cubic cutting the class-\(3H_{\rm hyp}\) curve restricts at infinity to a section with divisor nine times the flex. The tangent line \(A=0\) meets the Fermat cubic in three copies of that flex, so the top restriction is proportional to \(A^3\). Modulo the ternary equation, the affine cubic relation is \(A^3\) plus terms of degree at most two. The terms \(U^2,UR,R^2,AU,AR\) have distinct weights \(18,16,14,12,10\), larger than nine, so their coefficients vanish. Consequently
\[
 U=C(A)+\beta R,\qquad C(X)=\alpha X^3+\gamma X^2+\delta X+\eta,\quad \alpha\ne0.
\]
The representation is over \(\mathbf Q\): the section is defined over \(\mathbf Q\) up to a scalar, and the coefficient of \(U\) is nonzero (otherwise weight nine cannot cancel). In particular \(\beta\in\mathbf Q\).

For leading coefficients \((a,r,u)\) of \((A,R,U)\) in the original rational parameter, we have \(4r^3+3au^2=0\). Choose \(d>0\) with \(d^2=|2r/u|\in\mathbf Q^\times\), let the old parameter be \(d t\) plus a rational translation to remove the quadratic coefficient of \(A\), and divide the old raw coordinates by \(c=a d^3\). The normalized leading coefficients become \((1,-3,6)\), exchanging \(y,z\) if needed. Thus
\[
 A=t^3-pt-q,\quad C(X)=6X^3+\gamma X^2+\delta X+\eta .
\]
Here \(c^2\in\mathbf Q^\times\), \(p\in\mathbf Q\), and the coefficients of degree odd in \(t\) of each normalized raw function are rational, while those of degree even lie in \(\mathbf Q d\). This remains true when \(d\) happens to be rational. The normalized score parameters are \(\kappa'=\kappa/c^2,\ K'=K/c^3\); the normalization does **not** assume that \(c\) is rational.

## 2. Exact trace and norm

Over the cubic extension defined by \(t^3=pt+X+q\), the degree-seven \(R\) generates the extension (its pole degree is not divisible by three). Put \(k=\beta^2 X/4,\ W=R+k\). The cubic score makes \(W\) trace zero, and the top two weights of \(R\) give
\[
 W=a(X)(t^2-2p/3)+b(X)t,\qquad
 a=(p+\beta)X+a_0,\qquad b=-3X^2+b_1X+b_0 .
\]
For example the \(t^{19}\) coefficient of the score is \(27(a_1-p-\beta)\), where \(a_1\) is the coefficient of \(X\) in \(a\). The parity from §1 gives \(q,b_1\in\mathbf Qd\), jointly of the same rational square class. Set \(Z=X+q\). Newton identities give the true elementary coefficients
\[
 \begin{split}
 E_2&=-p^2a^2/3-3Zab-pb^2,\\
 E_3&=a^3(Z^2-2p^3/27)+pZa^2b+(2p^2/3)ab^2+Zb^3 .
 \end{split}
\]
For a future rescaling, allow the \(X^3/4\) coefficient in the score to be \(\xi/4\), its linear terms to be \(k_R R+k_X X\), and its constant level \(K_*\). The exact coefficient identities are
\[
 \begin{split}
 P(X)&=E_2-3X\beta C/2+3k^2=k_R,\\
 Q(X)&=E_3+\xi X^3/4+3XC^2/4-3kX\beta C/2+2k^3
                 =K_*+kk_R-Xk_X .                              \tag{1}
 \end{split}
\]
Initially \(\xi=1,\ k_R=k_X=\kappa'\), and \(K_*=K'\). Coefficients at \(X^6,X^3,X^5\) in \(Q,P,Q\), respectively, give \(\gamma=-3(b_1-q)\), \(6a_0=-(2p+\beta)(b_1+3q)\), and determine \(\delta\). The \(X^2\) coefficient of \(P\) then determines \(b_0\) when \(2p+\beta\ne0\); \(Q_4=0\) always determines \(\eta\). The remaining uses of (1), including the separate specialization \(2p+\beta=0\), are given below.

## 3. The case \(\beta=0\)

When \(p=0\), exact rational elimination in (1) gives the irreducible univariate polynomial
\[
 15309b_1^{28}+4330260b_1^{24}+668072448b_1^{20}
 -2818367682b_1^{16}-5037054436b_1^{12}-1024930392b_1^8
 -122395335b_1^4-1874161 .
\]
See [exact coefficient job](https://github.com/Su-long-ai/math/actions/runs/49138523961/job/151157793606). It has no root of degree at most two, while \(b_1\in\mathbf Qd\).

When \(p\ne0\), the coefficients of \(P\) in \(Z=X+q\) give
\[
  b_1=-6q,\quad a=pZ,\quad b=-3Z^2+p^3/9,\quad
  \kappa'=-p^7/81 .
\]
For example, writing \(s=b_1+6q\) gives \(a=p(Z-s/3)\) and \(b=-3Z^2+sZ+e\). Then \(P=-p e b-(p^4/3)(Z-s/3)^2\); its quadratic and linear coefficients give \(e=p^3/9,s=0\). Now
\[
 E_3=-27Z^7+7p^3 Z^5-14p^6 Z^3/27+7p^9 Z/729 .
\]
If \(q=0\), \(K'=0\). Otherwise the high coefficients of \(Q\) give
\[
 \gamma=21q,\qquad \delta=105q^2/4-7p^3/9,\qquad
 \eta=105q^3/8-7p^3q/6 .
\]
The \(X^2\) and \(X^3\) coefficients, putting \(\omega=4p^3/q^2\), imply
\[
  (\omega-27)(\omega-153)=0,\qquad
  q^4(\omega^2-162\omega+3645)/16=27/7 .
\]
Value \(27\) has the wrong sign; value \(153\) gives \(q^4=4/147\), which is not the square of a rational number. Since \(q^2\in\mathbf Q\), surviving nonzero \(K'\) cannot occur here.

## 4. The case \(\beta\ne0\): bounded exact coefficient locus

Apply a second change \(t=hT,\ X=h^3X_*,\ R=h^7R_*,\ U=h^9U_*\) with \(h^2=|\beta|\). Normalized \(\beta\) is now one of \(\pm1\), and
\[
       \xi=h^{-12}\ne0,\quad k_R=\kappa'h^{-14},\quad
       k_X=\kappa'h^{-18},\quad k_X^3=\xi k_R^3,\quad
       K_*=K'h^{-21}.
\]
The redeclared \(p\) is still rational; the redeclared \(q,b_1\) are in the same quadratic square class \(\mathbf Q(dh)\). In particular, if \(q\ne0\), the values \(V=b_1/q\) and \(J=q^2\) are rational.

The pinned [coefficient verifier](https://github.com/Su-long-ai/math/blob/bda62677077670bf20fc49929682c78f6448f296/experiments/check_one_place_ninth_coefficients.py) uses (1) and rational polynomial elimination, not a finite search over true points. Here is which algebraic certificate it checks.

* At \(2p+\beta=0\), retain \(b_0\) rather than divide by that vanishing coefficient, solve \(Q_4=0,Q_3=0\) for \(\eta,\xi\), and impose the original coefficients with the guard \(\xi\ne0\). The rational lex bases for both signs have last polynomial \(b_1\); the \(P_2\) equation \((b_1+3q)^2=0\) gives \(q=0\), hence \(K_*=0\). See [positive sign](https://github.com/Su-long-ai/math/actions/runs/49138523961/job/151157793232) and [negative sign](https://github.com/Su-long-ai/math/actions/runs/49138523961/job/151157793548).
* Off that slice, solve \(P_2=0\) for \(b_0\) and deduce \(\xi\) from \(Q_3=0\). The remaining three equations are \(P_1=Q_2=k_X^3-\xi k_R^3=0\). With \(q\ne0\), substitute \(b_1=Vq,\ q^2=J\); the parity of all three numerators lets one remove powers of \(q\). The first becomes \(A(p,V)+B(p,V)J=0\). When \(B\ne0\), substitute \(J=-A/B\) in the other two by homogeneous numerator multiplication. Strip factors of the known nonzero guard \((2p+\beta)AB\xi K_*\) evaluated on this chart. The resultant in \(V\) of the resulting degree-nine and degree-53 polynomials has, up to nonzero scalars, one irreducible degree-57 factor, \((14p-\beta)^2,(2p-\beta)^{51},(2p+\beta)^{114}\). Thus rational \(p\) off the excluded slice must be \(\beta/14\) or \(\beta/2\). If \(B=0\), then \(A=0\) too; their unpruned resultant in \(V\) is supported on \(p=\pm1/2\), so no new \(p\)'s occur.
* At each remaining fixed \(p=\beta/14,\beta/2\), return to the original bivariate system in \(q,b_1\), with only the true nonzero guard \(\xi K_*\). The three numerators have gcd one after stripping guard factors. Hence the common zero set off the guard is **finite over the algebraic closure**; this argument also accounts for the singular \(A=B=0\) points without dividing by anything else. Both exact runs are green: [positive sign](https://github.com/Su-long-ai/math/actions/runs/49139845485/job/151161974851), [negative sign](https://github.com/Su-long-ai/math/actions/runs/49139845485/job/151161975243).
* If \(q=0,b_1\ne0\), restrict the same equations and strip the guard including \(b_1\). The first-pair resultant in \(b_1\) has rational roots only \(p=0,\pm1/2\) (the other factor has degree five and no rational roots); on each slice the common \(b_1\) polynomial is \(1\) or \(b_1^2\). If \(q=b_1=0\), direct substitution has \(K_*=0\). These exact checks are in the same two runs.

It follows that the surviving normalized parameters are in finitely many candidates. Since \(\xi=h^{-12}\ne0\), the scale \(h>0\) is determined by a candidate. There are therefore finitely many surviving pairs \((\kappa',K')\) from the **first** normalization, including both signs of the second normalization. The argument does not rely on any conclusion from an earlier timeout or a modular diagnostic.

## 5. Returning to actual anchors

If \(\kappa\ne0\), \(\kappa'=\kappa/c^2\ne0\) fixes \(c^2\) for each pair, so the true \(K=c^3K'\) belongs to a finite set. Each gives at most three true \(x\) with \(\phi(x)=H-K\); \(K=0\) is just another fixed candidate.

If \(\kappa=0\) and \(K\ne0\), then \(K^2=(c^2)^3(K')^2\) with \(c^2\) rational. Discard candidates where \((K')^2\notin\mathbf Q\), since they cannot be realized by a true integral \(K\). Every surviving \(K\) belongs to one of finitely many rational cubeclasses: squaring is invertible modulo cubes. Thus write \(K=k m^3\) with \(k\) in a fixed finite list of integral cube-free representatives and \(m\) an integer. At any nonzero actual four-score \(H\), the original anchor must satisfy the **integer** binary equation
\[
                         x^3+k m^3=H.
\]
The primitive solutions of a fixed irreducible binary cubic Thue equation are bounded uniformly in the nonzero right side up to a divisor loss (and the weighted gcd is handled by \(\gcd(x,m)^3\mid H\)); for a cube \(k\), use the ordinary sum-of-two-cubes factorization instead. This gives \(L\) true anchors. The level \(H=0\) costs \(Ln^4\) in the original ledger by the usual true binary-score bound. Each fixed \(x,K\) has at most \(Ln\) true triples, so weighting by the original \(r_H\) and using \(\sum_Hr_H=n^4\) pays \(Ln^5\) overall. Neither ninth-degree curves of positive genus nor the rational one-place \((8,6)\) branch has been consumed here.
