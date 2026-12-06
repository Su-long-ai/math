# Nonpure Hadamard CM labels: a genuine one-anchor S6 sextic, and two-trace linear reconstruction

**The original scalar \(E_8\) remains OPEN.** For the two true CM labels of one actual four-root shore, revealing one physical target root in a nonpure chart leads to a genus-two case which does not generally have a 2-group splitting field or an elliptic quotient. In contrast two independent *projective linear* constraints on the same actual row have a uniform norm/degree receiver, and an additional fixed ordinary linear datum after one anchor has a constant generic receiver. Neither hypothesis is claimed supplied by the present positive stock. This is independent of the [single CM label at a supplied exact score level](https://github.com/Su-long-ai/math/blob/070ec7d2/notes/support-unary-curvature-fixed-cm.md) (which uses the known level).

## 1. True nonpure elimination after one actual root

Write the signed physical row \(b=(b_1,b_2,b_3,b_4)\) for the four actual roots with their fixed signs. Put \(s=\sum_i f(b_i)\ne0\), \(f(X)=X^3+\kappa X\), and let \((l,u,v,w)\) be its unscaled Hadamard transform, with \(4b_1=l+u+v+w\). For a pair of genuine labels (normalization fixed)
\[
 \alpha=\frac{lu^2+3uvw}{4s},\qquad
 \beta=\frac{lv^2+3uvw}{4s},
\]
write \(C=\alpha-\beta\), \(a=4-3\alpha+\beta\), \(b=-4-\alpha+3\beta\) (the scalar \(b\) here is distinguished from the signed row by context). The live chart has \(l,u,v,w,C,\alpha,\beta\ne0\). Define \(r=u/v\), \(W=\beta r^2-\alpha\), \(R=W^2+3C^2r^2\), \(E=a r^2+b\). Directly from the labels,
\[
       \frac{w}{l}=\frac{W}{3Cr},\qquad
       Rl^2-3r^2CEv^2=-48\kappa r^2 C^2 .
\tag{1}
\]
For example \(z=3uvw/(4s)=W/(r^2-1)\), \(4s/l=v^2(r^2-1)/C\); the elementary identity \(16s=l^3+3l(u^2+v^2+w^2)+6uvw+16\kappa l\) gives (1). None of the labels is a formal field variable substituted for an integer raw variable.

Expose one real signed root \(x=b_1\), and put \(A=W+3Cr,\ B=3Cr(r+1),\ X=12Cxr\), and \(K=3r^2CE\). The physical anchor gives \(Al+Bv=X\). Put \(F=-48\kappa r^2 C^2\). For \(A\ne0\), substitution in (1) gives
\[
 (RB^2-KA^2)v^2-2RXBv+RX^2-FA^2=0 .
\]
Its discriminant divided by \(4\) is
\[
 A^2\{K R X^2+F(RB^2-KA^2)\}
     =(12 C r^2 A)^2\, C\,\mathcal D_x(r),
 \qquad
 \boxed{\ \mathcal D_x(r)=E(3x^2R+\kappa A^2)-3\kappa C R(r+1)^2.\ }
\tag{2}
\]
This includes a vanishing quadratic leading coefficient: \(((RB^2-KA^2)v-RXB)^2\) equals the displayed discriminant divided by \(4\) without dividing by that leading coefficient. On a private physical row \(A=0\) would give \(w=-l\), hence \(b_1=-b_4\), an excluded repeated physical root. Thus every genuine live row produces a rational point on \(Y^2=C\mathcal D_x(r)\). Conversely, on the open where \(A\) and \(T=RB^2-KA^2\) do not vanish the change is birational: recover \(v=(RXB+12 C r^2 A Y)/T\), then \(l,u,w\) from the anchor and the exact ratios. Identity (1) makes its true cubic score satisfy \(4s/l=v^2(r^2-1)/C\) on substitution, so both original labels follow back. On the explicit chart below \(T/r^2\) at \(r=0\) is \(3C\alpha^2(3C-b)\ne0\), and \(s,l,u,v,w\) are not identically dead since the actual row is live. Thus the sextic is not just a larger dimensional necessary condition swallowing an undiscovered geometric subcomponent. For \(\kappa=0\) this is the expected even sextic (up to square constants); for \(\kappa\ne0\) its odd part is \(6\kappa C r(EW-R)\), generally not zero.

## 2. A genuinely realized S6 branch, with no elliptic quotient

Use \(\kappa=2\), signed row \(b=(1,5,-2,-7)\), and opposite signed row \((10,23,-14,-22)\). They are eight distinct positive physical roots with the indicated signs. Both exact \(s=-231\) and ordinary \(l=-3\) agree on the two rows; both pure cubic scores are \(-225\). This is a genuine exact positive score pair and survives common scaling at the same fixed cubic (which changes \(s\) in both equally). For the first row \((u,v,w)=(15,1,-9)\), \((\alpha,\beta)=(90,34)/77\), and the actual \(x=b_1=1\). Clearing coefficients and content in \(\mathcal D_x\) gives ascending coefficients
\[
   (-459675,\ 389340,\ -528615,\ -416472,\ 21535,\ 27132,\ 867).
\]
At the good primes \(19,43,59\) the squarefree factor patterns are respectively \((1,2,3),(1,5),(6)\). The polynomial is irreducible by the last pattern, hence transitive. A 5-cycle rules out blocks of size \(2\) or \(3\), since neither the induced action on the blocks nor its restriction within those fixed blocks can have order \(5\). The cube of the \((1,2,3)\) element is a transposition. The conjugates of a transposition give edges of an invariant graph, which is connected by primitivity; their transpositions generate the full symmetric group. Thus the characteristic-zero branch group is \(S_6\), even after the nonzero scalar \(C\) in (2).

The curve is smooth genus two after normalization. [Zarhin, *Hyperelliptic Jacobians without complex multiplication*, arXiv:math/9909052v2, Theorem 2.1](https://arxiv.org/pdf/math/9909052#page=2) applies in characteristic zero to a degree-six separable irreducible polynomial with group \(S_6\). It gives \(\operatorname{End}_{\overline{\mathbb Q}}(J)=\mathbb Z\), so this genus-two Jacobian is absolutely simple. A nonconstant morphism of the curve to an elliptic curve would give an elliptic quotient of its Jacobian, hence a nontrivial rational endomorphism idempotent, which is impossible. Thus neither a uniform application of the [2-branch splitting count](https://github.com/Su-long-ai/math/blob/119fc694cbfe47e3d5e9e86247700a5fc6d6ae31/notes/support-uniform-2-branch-ramification-split.md) nor a replacement by an elliptic quotient applies to this genuine one-anchor sextic. This is not a counterexample to a different uniform rational-point bound or to the original global fifth-power goal. In fact the non-elliptic obstruction is generic in the common scaling family for every fixed \(\kappa\ne0\): scale those same true paired rows by an indeterminate \(\lambda\). The coefficients depend on the effective \(\kappa/\lambda^2\), up to the overall \(\lambda^2\) in (2). Over \(\mathbb Q(\sqrt{\kappa/2})\), the specialization \(\lambda=\sqrt{\kappa/2}\ne0\) gives the displayed separable nonsingular genus-two case. Its group over that degree-at-most-two field contains \(A_6\). The good specialization group embeds in the generic group on the same six roots, so the generic characteristic-zero branch group is \(A_6\) or \(S_6\), again in Zarhin's theorem. For every positive integer \(\lambda\) for which the nonzero chart requirements hold the underlying score equality is still physical, since the two unscaled rows agree on both the ordinary and pure cubic subtotals. No specialized Galois type is asserted for every such integer \(\lambda\).

## 3. Two independent projective linear trace data do suffice

Suppose that, for the **same** true signed row with the two given actual labels, two independent homogeneous linear equations in its four raw coordinates are known. For example, three independent physical linear observables furnished up to a common nonzero scalar give these two equations. Their coefficients may depend on an early fixed record; no generic chart hypothesis about the induced line is needed. Under the invertible Hadamard map they cut out a line \(\ell\) in projective \((l:u:v:w)\)-space. The allowed projective shapes satisfy the actual ruled cubic
\[
                 3Cuvw=l(\beta u^2-\alpha v^2).
\tag{3}
\]
If \(\ell\) is not contained in (3), there are at most three projective shapes. Given a live shape, choose a fixed rational vector on it and write the actual row as \(\lambda b^{(0)}\). The definition of the nonzero label \(\alpha\), with its cubic homogeneous numerator and \(s=\lambda^3s_0+\kappa\lambda l_0\), is linear in \(\lambda^2\) after cancelling \(\lambda\). Its constant term is nonzero if \(\kappa l_0\ne0\); thus \(\kappa\ne0\) gives at most two absolute scales. For pure cubes it gives only a projective receiver.

If \(\ell\) is contained in (3) and \([u:v]\) is nonconstant on it, then \(u,v\) are independent projective coordinates on \(\ell\) and \(l,w\) are linear forms in them. The \(u^3\) and \(v^3\) coefficients force \(l=0\), using \(\alpha,\beta\ne0\). The remaining identity forces \(w=0\). This entire special line is dead on the live chart. Every other possible contained line intersecting the live chart has a known constant \(r=u/v\). For such a supplied \(r\), (1) has nonzero constant right side for \(\kappa\ne0\). Its two quadratic coefficients are nonzero when \(E\ne0\) (the other is \(R>0\) for rational \(r\) on this chart). Then the ordinary binary quadratic norm gives \(L=M^{o(1)}\) absolute \((l,v)\): clear polynomial-height denominators, use bounded norm divisor ideals and polynomial-height associates in a quadratic field, or two ordinary factors for a split form. The uniform non-torsion unit lower gap follows by integral trace in degree two. Read \(u,w\) from the exact ratios in (1). Each rational \(r\) furnished by the line has polynomial height when its coefficients have polynomial height, by a \(2\times2\) minor. For \(\kappa=0\) the same equation gives at most two projective values \(l/v\), with no absolute scale claim. The excluded \(E=0\) is genuinely needed here: with \(\kappa\ne0\) the norm may then only fix \(l^2\), allowing an unpriced free scale. It is a proper polynomial gate on the real row, since at any fixed live pure fixture (1) makes \(E\ne0\), and common scaling of that template tends to the pure labels at any fixed \(\kappa\).

Thus any two independent projective linear constraints actually supplied by adjacent traces on the same row suffice even if their common line is a ruling. Two constraints on different reoriented or unrelated rows are not interchangeable, and no such true supplier is proved here.

## 4. One anchor and one extra fixed actual linear datum, even without assuming projective ratios

For completeness, on each fixed orientation let \(L_2\) be any fixed rational linear form in the four signed slots not proportional to \(b_1\). Then the map
\[
                   b\longmapsto(\alpha,\beta,b_1,L_2)
\tag{4}
\]
has nonzero generic Jacobian at every fixed \(\kappa\). To verify this first set \(\kappa=0\). On the generic true geometric \((\alpha,\beta)\) fibre, (1) describes the projective coordinates
\((l,u,v,w)/v=(L,r,1,\theta(r)L)\), \(\theta=W/(3Cr)\), and \(L^2=3r^2 CE/R\). This is a genuine double extension of the rational \(r\)-line over the algebraic closure of the generic label field: \(E(r)R(r)\) is generically squarefree (e.g. use the same first row at \(\kappa=0\)), and \(r,\theta\) are nonconstant. The displayed chart gives the whole generic open fibre: choose an arbitrary nonzero scale \(v\), then substitute the expressions and (1) back into the exact cubic and both labels. In the generic function field \(1,L\) are independent over the rational function field in \(r\), and the free scale is independent of them.

In these coordinates \(4L_2/v=(m+n\theta)L+pr+q\) for four fixed rational coefficients. Constancy of \(L_2/b_1\) on the generic geometric projective fibre would imply
\[
 [(m-\gamma)+(n-\gamma)\theta]L+(p-\gamma)r+(q-\gamma)=0
\]
for a scalar in the algebraic closure of the label field. Independence forces \(m=n=p=q=\gamma\), contrary to \(L_2\not\parallel b_1\). Therefore (4) is generically finite in characteristic zero at \(\kappa=0\): \(b_1\) fixes scale, and the additional ratio has finite fibres on the genuine projective curve. Its Jacobian is not identically zero. For any fixed integer \(\kappa\), scale a generic pure row by a large indeterminate \(\lambda\). The label derivatives at \(\lambda b\) are \(\lambda^{-1}\) times their pure derivatives at \(b\) plus \(O(\lambda^{-3})\), since the only change to their common degree-three denominator is the linear term \(\kappa l\). The other two differential rows are unchanged, so the leading \(\lambda^{-2}\) coefficient of the Jacobian determinant is its nonzero pure value.

Delete the zero Jacobian for any fixed finite palette of such linear forms. Each deletion is a proper bounded-degree polynomial in the actual four independently chosen raw slots, hence has \(O(n^3)\) true rows by the grid bound. On a full original four-plus-four scalar source with nonzero exact \(s\), these cost \(Ln^5\) because a row leaves at most \(Ln^2\) other true rows at its exact level (choose a binary chord and read the other nonzero score). The usual live polynomial exceptions, including \(E=0\), are paid the same way. At every surviving point of (4) the fibre is isolated. On the two independent linear planes which fix its ordinary data, the two cleared cubic label equations have at most nine isolated intersection points by Bézout. In particular for sufficiently generic actual two-anchor data, or one anchor plus one other truly read fixed linear observable, the count is \(O(1)\), not an unsupported subpower estimate for a genus-two fibre.

This fourth statement's deletion is **not** automatically valid when the coefficients of \(L_2\) depend arbitrarily on the other four roots; the bad row equation would then vary with that early row. The projective two-equation receiver of §3 does not have that dependence problem. Neither statement counts an extra physical root as free if the old source did not already expose its value or a legitimate independent trace reading it.

The [exact regression](../experiments/check_support_nonpure_cm_anchor_sextic.js) uses the real all-private score pair above, verifies the discriminant identity on true pure and nonpure rows, reproduces the three good-prime factorizations, and checks the exact projective ruling and ordinary two-anchor receipts. No rank computation or asymptotic excess fixture is claimed.
