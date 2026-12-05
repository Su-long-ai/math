# Minimal cubic slices of arbitrary quadratic-in-gap carriers

This extends the [cubic two-cofactor classification](support-two-slope-cubic-cofactor.md), not the all-parent multi-slope problem. The extra output is that the minimal cubic slice cannot persist at all for an irreducible parent of large degree **still quadratic in the lower gap**. For parents biquadratic in both gaps the only additional minimal-cubic family is one bilinear gap term.

Use the same true fixed exact \(t\ne0\), \(G_z(J)\), original gap \(K\), and signed upper head \(z\). Let \(F(J,K,G)\) be an irreducible complex parent of \(K\)-degree two, primitive in \(\mathbb C[J,G][K]\). Apply the [signed-head multi-slope cut](https://github.com/Su-long-ai/math/blob/f52f46fc42f7397adb0ceb32da0416cdcdc92eb7/notes/original-all-signed-head-local-slope-obstruction.md) first. For at most \(O(D^2)\) further signed heads, paid by \(M^{o(1)}D^2 n\) physical rows, the case of an actual remaining \(K\)-quadratic slice of total degree exactly three requires the following parent normal form:
\[
 F(J,K,G)=J^m\big[A(J,L)K^2+B(J,L)K+c(G-t)\big],\quad
              L=(G-J^3)/J,                                    \tag{1}
\]
where \(A\) is affine linear, \(B\) has total degree at most two, \(c\ne0\), and \(m\in\{0,1,2\}\). The right side is a polynomial (negative powers of \(J\) are absent). In particular the parent has degree at most seven. Any \(K\)-quadratic irreducible parent of degree at least eight therefore only has remaining slices of degree at least four, with the true \(O_\epsilon(D^2 nM^{1/8+\epsilon})\) spatial upper from the previous note, not merely the \(1/6\) bound.

## 1. Weighted normal form, before arithmetic lift

Write \(H=G-J^3\), so the signed-head substitution gives \(H_z=J(-3zJ+3z^2+\kappa)\). Let \(f_i(J,H)\) be the three coefficients of \(K^i\) in these polynomial coordinates, \(0\le i\le2\). For a nonzero coefficient define \(m_i=\min(a+b)\), \(d_i=\max(a+2b)\) over its nonzero monomials \(J^a H^b\). For generic \(z\), the substituted coefficient has exact \(J\)-order \(m_i\) and degree \(d_i\). Indeed the first Taylor coefficient is a nonzero polynomial in \(3z^2+\kappa\) by the distinct \(b\)'s at a fixed \(a+b\); similarly its top coefficient is a nonzero polynomial in \(-3z\) at fixed \(a+2b\). Both exclude only \(O(D)\) additional \(z\)'s, since the polynomial change of variables raises degree by at most a fixed factor.

The common zero set of the primitive coefficients \(f_i\) in \((J,G)\) is finite and has \(O(D^2)\) points. At a nonzero \(J\), each is attained by \(G_z(J)\) for at most two \(z\)'s. After paying those heads, the precise common vertical gcd of the substituted coefficients is \(J^m\), \(m=\min_i m_i\). Any remaining \(K\)-quadratic slice factor consumes the whole \(K\)-degree and so is the primitive slice up to a constant. Consequently a \(d=3\) slice forces \(d_2\le m+1,\ d_1\le m+2,\ d_0\le m+3\). Replacing \(H\) by \(JL\), the full coefficients divided by \(J^m\) are respectively \(A(J,L),B(J,L),R(J,L)\), of total degrees at most \(1,2,3\); no negative powers of \(J\) occur in these normalized \((J,L)\) polynomials.

By the actual two-slope property the constant slice term is divisible by the irreducible cubic \(h_z(J)=G_z(J)-t\), so \(R(J,-3zJ+3z^2+\kappa)=\lambda(z)h_z(J)\). If this divisibility does not hold generically as a polynomial identity in \(z\), the remainder after division by the monic cubic has at least one nonzero bounded-degree coefficient in \(z\), giving only boundedly many actual exceptions. In the identity case the \(J=0\) coefficient gives \(\lambda(z)=-R(0,3z^2+\kappa)/t=P(z^2)\). In the rational function field the involution \(z\mapsto J-z\) fixes \(J\) and \(-3zJ+3z^2+\kappa\), hence also \(h_z(J)\). Thus the identity forces \(P(z^2)=P((J-z)^2)\), with \(J,z\) independent. Therefore \(P\) is constant. This proves \(R(J,L)=c(J^3+JL-t)\) by injectivity of the change to the transcendental \((J,L)\). Since \(A,B\) have \(L\)-degrees at most one and two, respectively, \(m\ge3\) would leave an overall \(J\) factor after substituting \(L=(G-J^3)/J\), impossible. This proves (1) with \(m\le2\). The largest total degree possible is \(m+5\), from the \(L^2K\) term after multiplication by \(J^m\), so \(D\le7\).

## 2. Effective bound for a growing degree

The same weight calculation gives a useful relation without assuming \(d=3\). If \(d\) is the generic total degree of the primitive signed-head slice, then \(f_i/J^m\), viewed as a genuine polynomial in \((J,L)\), has total degree at most \(d-i\). Since every \(L\)-degree is at most \(d\), \(m>d\) would leave a common factor \(J\) in the parent. Thus \(m\le d\); substituting \(L=(G-J^3)/J\) gives a parent monomial degree at most \(m+a'+2b+i\le3d\), where \(J^{a'}L^b K^i\) was a normalized monomial. Hence \(d\ge D/3\). A surviving \(K\)-quadratic slice consumes all the \(K\)-degree, so for this entire family the lower raw twofold degree is at least \(2D/3\). The uniform original true-row upper is \(O_\epsilon(D^2 nM^{3/(2D)+\epsilon})\), including the earlier low-slope and signed-head deletion terms. In particular \(D\to\infty\) gives a subpower loss. The stronger lower bound \(d\ge4\) outside (1) can also be applied when useful.

A variant for unrestricted \(K\)-degree is conditional on the **generic primitive signed-head fibre being geometrically integral**. The gcd calculation and \(d\ge D/3\) are independent of \(K\)-degree. If the generic fibre is geometrically integral, at least one degree-\(\le d^2-1\) Ruppert–Noether form is nonzero on it ([Busé–Chèze–Najib, Theorem 1](https://pure.mpg.de/pubman/item/item_3122406_1/component/file_3122407/buse_Noether_oa_2011.pdf#page=3)); after substituting the actual signed-head coefficients, this is a nonzero polynomial in the head of degree \(O(D^3)\). Thus all but \(O(D^3)\) heads have geometrically integral slice of the same degree. The integral affine plane bound on the original gaps yields \(O_\epsilon(D^3 n M^{3/D+\epsilon})\), divisor-lifting the opposite exact score and physical gap. No lower-raw doubling is claimed for the unrestricted \(K\)-degree. The stated geometric condition is not known to follow from the two boundary lines or multi-slope constraints; neither a split signed cover nor a nonregular head fibration is silently included here.

## 3. Biquadratic parents

Suppose also the \(J\)-degree is at most two, and the parent has the actual opposite boundary line \(J=0,G=0\) (otherwise the old missing-boundary test pays). Then (1) gives \(m=1\) and the only possible family of such minimal branches is
\[
             H_0 jk+A_0j+C_0k=D_0+F_0w+E_0s,\qquad
             w=G/j,\quad s=(G-t)/k.                            \tag{2}
\]
Indeed, expanding (1) as a polynomial in \(J,K,G\), the \(L\)-term in \(A\) cannot occur if \(m=0\) (not polynomial), or if \(m\ge1\) (its term \(-J^{m+2}K^2\) cannot cancel). In \(B\), the \(L^2\) and \(JL\) terms cannot occur: their top \(J\)-powers are respectively \(m+4\) and \(m+3\), and nothing else cancels them. The \(L\)-term in \(B\) can be accompanied by the matching \(J^2\)-term so that only a \(J^{m-1}G\) term survives. If \(m=2\) this leaves an overall \(J\) factor, impossible. If \(m=0\), polynomiality forces the \(L\)-term away and the surviving constant term at \(J=G=0,K=0\) is \(-ct\ne0\), contradicting the opposite boundary line. Therefore \(m=1\), yielding (2) by division by the live \(jk\). Both curvature coefficients are nonzero since otherwise an original coordinate factor appears. This extension allows \(H_0\ne0\), when the usual total degree is four; the cubic family of the previous note is \(H_0=0\).

For reference, (2) still gives a head-independent square completion:
\[
 \begin{split}
 P(J)&=C_0+H_0J,\quad W_0=A_0J-D_0-F_0w,\\
 \Delta_z(J)&=W_0^2+4E_0P(J)h_z(J)\\
 &=\left(W_0-\frac{2E_0P(J)J}{F_0}\right)^2
 +\frac{4E_0P(J)}{F_0}
       \left(A_0J^2-D_0J-F_0t-\frac{E_0P(J)J^2}{F_0}\right).
 \end{split}
\]
This identity uses the actual signed-head \(w\), and the second summand is independent of \(z\). It is degree at most four; this note makes no claim that it is a square or that its resulting quartic discriminant remains squarefree. Both genuine boundary-slope degrees and the lower raw twofold lift are unchanged in these forms.

[Regression](../experiments/support-quadratic-gap-minimal-cubic-parent.js) checks the polynomial weight calculation, the signed-head involution and the extended square completion exactly.
