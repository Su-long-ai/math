# No moving lines on a genuine double-boundary, two-slope carrier

Both higher-weight pure and genuinely nonpure cubics are covered. This is a characteristic-zero statement, independent of the arithmetic rank of the intermediate Jacobian. It also deletes two of the rank-two conic projection types. It does not count the unresolved higher-degree points of the carrier, or supply a carrier from the original eighth moment.

Use the genuine geometrically integral raw carrier S of [the fixed-head note](https://github.com/Su-long-ai/math/blob/19b8332da80e89b95792667a043c546707f2d9da/notes/support-two-boundary-fixed-head-count.md) on the smooth level
\[
 V_t:\quad f(x)-f(y)-f(u)+f(v)=t,\qquad f(z)=z^3+\kappa z,\qquad t\ne0.
\]
Put J=x-y, K=u-v, M_+=x+y, G=f(x)-f(y). The original F(J,K,G) has degree exactly two in each physical gap, degree at most two in each gap's coefficients, and both authentic boundaries. In particular
\[
 F(J,K,G)=(G-t)a(J,G)+b(J,G)K+c(J,G)K^2,
 \qquad a(J,t)\not\equiv0 .
\]
The other boundary is F(0,K,0)=0 with its genuine slope. The live S has degree d>2 and projects with degree four to each original pair plane. Its quadratic G,k data are **not** a replacement for the actual roots. Over an algebraic closure, write
\[
 D_+(J,G)=\frac{4G-J^3-4\kappa J}{3J},\qquad
 \Delta(J,G)=b(J,G)^2-4c(J,G)(G-t)a(J,G).
\]
The field B_0 of the upper physical plane is \(\overline{\mathbf Q}(J,G)(\sqrt{D_+})\). Over B_0, the actual extension by K has degree two, and is fixed by the lower midpoint reflection \(\sigma:(u,v)\mapsto(-v,-u)\). In particular \(\Delta\) is nonsquare there and has \(\deg_J\Delta\le4\). The other reflection \(\tau:(x,y)\mapsto(-y,-x)\) preserves the entire actual carrier.

Let \(E_t\) be the smooth upper directed score cubic \(f(x)-f(y)=t\) in the upper pair plane. Smoothness is automatic outside the finite, fixed critical levels of the family; those nonzero levels may be counted separately by the ordinary two-root divisor cut. Its flex on the line \(J=W=0\) is \(Q_0\). In the quadratic presentation on \(E_t\),
\[
                   3J M_+^2=4t-J^3-4\kappa J.                    \tag{1}
\]
The numerator on the right is squarefree. We use only this geometric assertion, not an elliptic point bound.

## 1. A branch test applying directly to any projected pencil

Suppose that the native K extension over the upper pair plane is induced by a separable double cover of a projective line of projected physical lines. The projective line is a pencil through some point O. Suppose also that this pencil is preserved by \(\tau\). These hypotheses will be deduced from any line ruling below, rather than assumed of S.

If \(b(J,t)\equiv0\), then \(c(J,t)\not\equiv0\), since otherwise \(G-t\) is a factor of the integral quadratic carrier. The nonzero slope \(a(J,t)\) now gives order exactly one of \(\Delta\) along \(E_t\) on the upper physical plane. Here \(G-t\) itself has order one at the generic point of an integral smooth \(E_t\). The branch of a double cover induced by a pencil consists of a union of projective lines of the pencil, so cannot contain this cubic. We may thus suppose \(b(J,t)\not\equiv0\). The actual K-quadratic splits generically on \(E_t\): the roots there are the genuine values \(0,-b/c\), with the usual linear special case if \(c(J,t)\equiv0\). Equivalently its nonzero discriminant specializes to a square.

Every ramified pencil value supplies its corresponding projective line as an odd branch divisor. If O were outside \(E_t\), each such line would meet \(E_t\) in a divisor of degree three, disjoint from every other branch line's intersection. Some multiplicity is odd, contradicting the square on \(E_t\). A geometrically nontrivial double cover of \(\mathbf P^1\) has at least one branch value. Hence \(O\in E_t\). Projection from this smooth point maps \(E_t\) to the pencil with degree two. The branch extension of the pencil becomes split over the function field of \(E_t\); since both extensions are quadratic, they are the same extension of the pencil function field.

The reflection fixes O since it preserves the pencil. Its projective fixed locus is \(M_+=0\) together with \(Q_0\); the equation of \(E_t\) gives no point of \(M_+=0\) at infinity. There are two cases.

* **O is \(Q_0\).** The pencil parameter is \(J\) in the affine chart, and by (1) its quadratic extension is \(D_+(J,t)\). If two nonzero classes become equal in \(B_0\), their quotient is either trivial or \(D_+(J,G)\) in \(\overline{\mathbf Q}(J,G)\): this follows by squaring \(r+s\sqrt{D_+}\) and equating its irrational coefficient to zero. Consequently \(\Delta\) has squareclass \(D_+(J,t)\) or \(D_+(J,t)D_+(J,G)\). The former cannot specialize to a square on \(G=t\) in the **base** field \(\overline{\mathbf Q}(J)\), since \(b(J,t)^2\) is a nonzero square there and \(D_+(J,t)\) is nonsquare. (All three factors being specialized have valuation zero at \(G=t\).) The latter's squarefree support contains the two coprime cubics \(4t-J^3-4\kappa J\) and \(4G-J^3-4\kappa J\), of total J-degree six. No polynomial of J-degree at most four represents it.
* **O is affine** with \(J=J_0\ne0\), \(M_+=0\), and \(4t=J_0^3+4\kappa J_0\). Write the pencil line as \(M_+=\lambda(J-J_0)\). On \(E_t\), divide the substituted equation by \(J-J_0\). It has remaining quadratic
\[
 (1+3\lambda^2)J^2+J_0(1-3\lambda^2)J+J_0^2+4\kappa.
\]
Its discriminant is \(P(w)=J_0^2(1-w)^2-4(1+w)(J_0^2+4\kappa)\), \(w=3\lambda^2\). It has two distinct nonzero roots \(r_1,r_2\): otherwise the quadratic extension in \(\lambda\), with this even degree-four polynomial of nonzero leading coefficient, would have at most two branch points, contradicting genus one. Also \(P(-1)=4J_0^2\ne0\). Back on the physical upper plane \(w=Z/T\), where \(Z=4G-J^3-4\kappa J\), \(T=J(J-J_0)^2\). The squareclass of the extension over \(B_0\) is therefore that of \((Z-r_1T)(Z-r_2T)\); in the base field one may additionally multiply by \(D_+(J,G)\). Each \(Z-r_i T\) is G-linear, is squarefree, and has exactly J-degree three because \(r_i\ne-1\). They are distinct and coprime to both J and Z. Both must therefore divide any polynomial representative of \(\Delta\), also after multiplying by \(D_+\). This again contradicts degree four.

No such induced pencil exists.

## 2. No dual-conic projection of the K double cover

There is another impossible mechanism: the K extension counts the two projected lines through an upper point drawn from a fixed irreducible dual conic. Its branch in the upper plane is the smooth primal conic: outside it there are two lines and at the tangent discriminant the two coalesce. Since \(\tau\) preserves the extension, the primal conic is invariant under \(\tau\). In homogeneous midpoint-gap coordinates its equation has the form
\[
                                  A(J,W)+D M_+^2=0.
\]
The anti-invariant quadratic alternative is divisible by \(M_+\) and not smooth. Smoothness also requires both \(D\ne0\) and \(A\ne0\).

Again \(b(J,t)\equiv0\) would force the branch cubic \(E_t\), impossible. Otherwise the conic discriminant must be square on \(E_t\). On the affine chart its restriction is \(A(J,1)+D D_+(J,t)\). It cannot be a square of a rational function of \(J\), since it has a simple pole at \(J=0\). If it is \(D_+(J,t)\) times such a square, each of the three simple roots of the cubic numerator of \(D_+(J,t)\) must be a root of \(A(J,1)\). Indeed otherwise the quotient has a simple pole there. This is impossible for a nonzero polynomial of degree at most two. The quadratic-field squareclass identity used above proves there is no other way for the restriction to become square on \(E_t\).

## 3. Applying the tests to the original line ruling

If S is covered by lines, there is only one moving line family. On a resolution the pullback D of the ambient hyperplane is nef with \(D^2=d\). General members of a family have nonnegative self-intersection; Hodge gives self-intersection zero since their degree is one. Distinct moving families would have positive mutual intersection, since a general point admits both and the curves cover the surface. Hodge on their sum gives a square at most \(4/d<2\), incompatible with that intersection. Thus a general actual point has a unique line and the line incidence over its normalized curve B is birational to S. We used Hodge only with a big nef pullback, equivalently approximate by ample classes.

Generically the line projects onto a line in the upper pair plane: if instead its projection were a point, the covering surface would not dominate that plane. The lower reflection \(\sigma\) acts nontrivially on B. Otherwise a general line would be invariant under the projective reflection, hence either lies in its fixed hyperplane or contains its isolated opposite midpoint direction. The former would put S in a hyperplane; the latter would make every projected line a point. Neither is possible.

Let C be the image curve in the dual upper plane and \(r=[B:C]\). Since \(\sigma\) is nontrivial and does not change the projected line, r is even. The exact raw degree four gives \(r\deg C=4\), from the lines through the generic physical upper pair and the unique point of each above it. The fixed field of \(\sigma\) on the incidence is the incidence inherited from \(B/\sigma\): over each projected upper-line parameter the point along the projected line is unchanged by \(\sigma\), and lifts uniquely on an original line. If \(\deg C=2,r=2\), this is exactly the dual-conic mechanism. If \(\deg C=1,r=4\), this is the degree-two cover of a pencil \(B/\sigma\to C\), with \(\tau\)-invariance supplied by the other genuine raw reflection and uniqueness of the moving family. Sections 1 and 2 rule out both. This proves S has at most \(O_{\deg F}(1)\) individual lines by the bounded-degree Fano equations. Each actual line contains at most \(O(n)\) rows from the four real root alphabets of size n. In particular the exceptional rows cost \(O_{\deg F}(n)\) on the original level, before multiplying by the genuine opposite roster weight.

The excluded finitely many fixed nonzero singular critical levels do not jeopardize the scalar endpoint: each exact nonzero level has \(O(M^\epsilon n^2)\) private rows by exposing one oriented pair and using the nonzero two-root divisor bound on the remaining pair, with the null-score branches separately paid by their native repeated-root cut. Thus each such level contributes at most \(M^\epsilon n^4\) to the squared roster mass.

## 4. Two additional conic types deleted, no claim for the others

For a unique moving conic family, e.g. in raw degree \(d>8\) where the conic self-intersections and pairwise Hodge test apply, suppose its actual plane projects with rank two to the upper pair plane. Let \(d_0=1\) or \(2\) be the generic degree of the conic map to the projected line. With the same notation \(d_0 r\deg C=4\).

If \(d_0=1\), the lower reflection cannot fix the general conic, since it fixes the projected point and is a nonidentity on a generic point of S. Thus r is even, and its K quotient is again exactly one of the two mechanisms proved impossible above.

If \(d_0=2\) and the lower reflection **does** preserve each generic conic, it acts nontrivially on the degree-two conic fibre over each actual upper point. Taking the quotient loses that factor of two; the K extension is the incidence of the B-parameterized projected lines. Since now \(r\deg C=2\), it is again a dual conic or exactly a double cover of a pencil, impossible by the same arguments.

This leaves rank-three projected conics and the genuinely different rank-two case where \(d_0=2\) but the lower reflection **exchanges** opposed conics. For the latter \(r=2\), \(\deg C=1\), and the K-extension does not come from the parameter quotient: the two points of any one conic over the same upper point need not share K. It would be incorrect to apply the pencil exclusion to that residual case.
