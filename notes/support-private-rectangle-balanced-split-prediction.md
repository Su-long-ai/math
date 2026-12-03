# A one-root saving under literal balanced-split prediction on private three-moment rectangles

**Scoped arithmetic cut on the actual \(U\)-dyad.** Take a genuine four-cycle in the [original induced-necklace reduction](support-induced-true-score-necklace-with-holes.md), with eight distinct true complementary witness roots and *equality of all three actual half-arc moments*, as in [the two-arc formulation](support-induced-necklace-witness-half-moment-transfer.md). On these records, a predetermined bounded-degree, polynomial-height rational prediction of one opposite balanced ordinary split from one first balanced split costs only \(M^\epsilon n^3\), provided it is nonconstant and not of one explicitly described split-quadratic form. Constant predictions are also paid if fixed independently of the roots on the shore being counted (or chosen after its first three roots). This includes all fixed rational affine predictions. This is a full one-root saving on that prediction class, as compared to a generic \(M^\epsilon n^4\) three-moment restriction, and meets the rectangle code budget \(nU^2\) in every hard dyad. The original scalar reduction supplies neither the three moment equalities nor such a prediction.

## 1. True inputs, coordinates and the center

Use consecutive witnesses as in the two-arc note, with difference stream \(d_0,d_1,d_2,d_3\). In the alternating total set \(\mathbf x=(u_0,v_1,u_2,v_3)\), \(\mathbf y=(v_0,u_1,v_2,u_3)\), all eight entries are actual roots in \(A\). Assume they are pairwise distinct and the ordinary, quadratic, and cubic-polynomial moments are equal on these two lists. Since the coefficient of \(X^3\) in the fixed \(P\) is nonzero, this gives equality of the literal moments of degrees \(1,2,3\), without a monicity or positive-root assumption. As in the two-arc note these four witnesses in order *alone* recover the code. There is no extra summation of the ancestor \(t\).

For the first four roots put \(S=x_1+x_2+x_3+x_4\) and
\[
 a=x_1+x_2-x_3-x_4,\quad b=x_1-x_2+x_3-x_4,\quad c=x_1-x_2-x_3+x_4;
\]
write \(a',b',c'\) for the corresponding quantities for the other four. Equal \(S\), equal \(a^2+b^2+c^2\), and equal \(abc\) are exactly the three original moment equalities: the centered square and cube sums are \((a^2+b^2+c^2)/4\) and \(3abc/8\). These coordinates are invertible with determinant a power of 2; different split orderings and sign choices amount to constant-many charts. After fixing \(x_1,x_2,x_3\), negating the third split on each side if necessary, the first three splits in a chart are \(a,b=a+B,c=a+C\), where \(a\) is integral affine in the one true missing left root, and \(BC(B-C)\ne0\) by distinctness. Permute coordinates on either side (and change any needed paired signs) freely in the two equations for the squared sum and product.

If \(abc=0\), each side is exactly two reflected pairs about the common mean \(S/4\). After specifying which left split vanishes, pick any three left roots to fix the fourth. The right side then has \(M^\epsilon\) possibilities: twice each centered root is integral (the left reflected-pair sum is integral), and the two squared centered radii sum to a fixed nonzero integer, so use the ordinary Gaussian-integer factorization bound. This is \(M^\epsilon n^3\) unconditionally for the center class. In the noncenter case, given the four left roots there are \(M^\epsilon\) completions on the other side by the nonzero product \(a'b'c'=abc\) and Hadamard inversion. All these statements are for ordered roles, with constant permutation prices, and require no control on the score support other than the actual true root set.

## 2. Arbitrary rational prediction, and elimination down to three cases

Take a fixed-degree rational function \(R(X)\) of polynomial coefficient height, and require \(a'=R(a)\), with denominators nonzero at a selected root. The prediction may depend on the three known left roots, never on the missing left root, any right root, or the unknown ancestor scalar if that scalar has not been supplied at a paid cost. Allow \(M^{o(1)}\) such predictions per fixed triple. For degree-zero \(R\), we instead require its value fixed globally, given by a subpower global menu, or fixed after the appropriate three *right* roots: these choices fix the fourth right root and now the product reconstructs the left. An arbitrary constant depending on three left roots does **not** use this argument.

In the noncenter case write a normalized \(R=N/D\) with coprime \(N,D\in\mathbb Z[X]\), with their joint common integer factor removed. Reducing a supplied bounded-degree representation to this form preserves polynomial height (univariate Euclidean relations or fixed-degree factor-height bounds). If \(D\) is nonconstant, integrality of the actual \(a'\) implies \(D(a)\mid N(a)\). The integral Bézout identity for the nonzero resultant gives \(D(a)\mid \operatorname{Res}(N,D)\). Each nonzero divisor gives only \(O_{\deg R}(1)\) possible integers \(a\). The case of a constant denominator reduces to a polynomial \(N/w\) with \(w\in\mathbb Z\setminus\{0\}\).

Put \(L(X)=X(X+B)(X+C)\). Since \(a'b'c'=L(a)\) with actual \(b',c'\in\mathbb Z\), \(N(a)\mid w L(a)\). Let \(G\) be the monic product of exactly the distinct linear factors of \(L\) dividing \(N\) over \(\mathbb Q\). Monicity and Gauss's lemma give an integer quotient \(J=N/G\). After cancelling at the actual nonzero \(G(a)\),
\[
 J(a)\mid w (L/G)(a),\qquad (J,L/G)=1\quad\text{over }\mathbb Q.
\]
This pays every nonconstant \(J\) as before. Repeated factors in \(N\) are allowed: after cancellation their roots are absent from \(L/G\). It remains to handle \(R=(J/w)G\) with constant \(J\ne0\), that is the product of a **subset of distinct split coordinates** times a nonzero rational scalar \(\lambda\). The zero polynomial cannot occur off center. If all three coordinates occur, \(b'c'=1/\lambda\) is now a single fixed nonzero integer or gives no solutions. Divisor-many \((b',c')\) fix \(a\) via
\[
 \lambda^2L(a)^2+b'^2+c'^2=a^2+(a+B)^2+(a+C)^2
\]
(a nonzero sextic). The remaining one- and two-factor cases are distinguished below.

## 3. The one-factor case needs a genuine quadratic norm

Relabel so \(a'=\lambda a\). If \(\lambda=\pm1\), recover the multiset \(\{b^2,c^2\}\) from the fixed sum and squared product. Then both shores also have the same centered fourth sum,
\[
 \tfrac1{64}\big(a^4+b^4+c^4+6a^2b^2+6a^2c^2+6b^2c^2\big).
\]
Newton gives identical four root multisets, excluded here. Let \(\lambda^2\ne1\). Introduce \(S_0=B+C,\ D_0=B-C\). For \(\epsilon=\pm1\) the two identities are
\[
 (b'+\epsilon c')^2=Q_\epsilon(a)
 =(3-\lambda^2+2\epsilon/\lambda)a^2+
  2(1+\epsilon/\lambda)S_0a+B^2+C^2+2\epsilon BC/\lambda .
\]
For each sign let \(u=\epsilon/\lambda\) and write its discriminant as \(\Delta_\epsilon\). Direct expansion gives
\[
 \Delta_\epsilon/2
 =(1+u)(\lambda^2-1)S_0^2
 -(1-u)(3-\lambda^2+2u)D_0^2.
\]
Subtract the two expressions. If both discriminants vanished it would force \(S_0^2=D_0^2\), impossible because \(BC\ne0\). The only possible zero leading coefficients at \(\lambda^2\ne1\) are \(\lambda=2\) for the plus sign and \(\lambda=-2\) for the minus sign: the cubic equations factor as \((\lambda-2)(\lambda+1)^2\) and \((\lambda+2)(\lambda-1)^2\). In either case the other sign has leading coefficient \(-2\) and discriminant strictly positive, proportional to \(S_0^2+2D_0^2\). Thus at least one equation is a genuine quadratic with nonzero discriminant.

For clarity, the uniform norm estimate used here is elementary. If \(y^2=q_2 a^2+q_1a+q_0\) with \(q_2\ne0\) and nonzero discriminant, take an integer clearing denominator \(d\) and write \(d^2y^2=A a^2+B_0 a+C_0\). Completing the square yields
\[
 (2Aa+B_0)^2-A(2dy)^2=B_0^2-4AC_0\ne0.
\]
All terms and coefficients have controlled polynomial height. If \(A\) is square, a signed divisor pair determines the solution. Otherwise, in the quadratic field \(\mathbb Q(\sqrt A)\), the integer element on the left has prescribed nonzero norm and so its ideal divides the fixed rational norm ideal. At most \(\prod_{p^e\parallel |B_0^2-4AC_0|}(2e+1)^2\) integral ideals can occur, including ramified primes. For each ideal compare any two generators in its unit orbit; imaginary quadratic fields have at most six units, and the real fundamental unit in absolute value is bounded away from 1 uniformly (apply the integral trace and norm). Polynomial upper bounds on both conjugates together with the nonzero norm give \(O(\log(2M))\) units per orbit, independent of \(A\). The displayed norm transformation is injective in the unknown integer \(a\). Consequently this costs \(M^\epsilon\) per fixed *actual* \(x_1,x_2,x_3\), uniform in moving rational coefficients of the stipulated polynomial height.

The exact remaining split-quadratic case is \(a'=\lambda ab\) after relabeling. In scaled coordinates \((A_0,B_1,C_1,U_1,V_1)=(\lambda a,\lambda b,\lambda c,\lambda b',\lambda c')\) it is
\[
 C_1=U_1V_1,\qquad
 (A_0^2-1)(B_1^2-1)=(U_1^2-1)(V_1^2-1),\qquad
 B_1=A_0+\lambda B,\quad C_1=A_0+\lambda C .
\]
Equivalently both \( (C_1\pm1)^2-(A_0^2-1)(B_1^2-1)\) must be squares. These are simultaneous **quartic**, not quadratic, norm equations. No uniform subpower bound for that case is implied here.

## 4. One honest measuring prime, with no new supply claim

Fix *in advance* a prime \(p>3\) on which the actual raw dictionary is injective (or a subpower menu of such primes). If a left balanced split vanishes modulo \(p\), its fourth root is fixed by three actual left roots and this injectivity. Counting as above, the whole selected family costs \(M^\epsilon n^3\), including exact center. If a left and right split agree up to sign modulo \(p\) and are nonzero there, the same squared-product and Newton argument forces the two raw multisets equal modulo \(p\), contradicting the pairwise distinctness of these eight actual witness roots. Thus a genuine matched split on the private four-cycle necessarily uses the already paid central residue. Allowing a different measuring prime chosen from a large unknown menu is not a free label.

[Exact regression](../experiments/check_support_private_rectangle_balanced_split.js) verifies the Hadamard identities, all small rational slope cases including the two leading-term losses, and the full real code with twelve distinct roots (four base roots and eight private witnesses) for two pure-cube controls. Both controls have \(t\notin V\) for the **entire** true support, and a true signed raw/score-injective \(p\mid t\). In the centered example, the witness split vanishes at \(p=89\). In the noncentral example \(t=-293517,\ p=1553\), none of the nine pairs of actual splits agrees up to sign modulo \(p\). The latter provides a precise negative test: even three-moment equality of the true arcs does not make the old divisor prime supply a matched ordinary split. It is not a growing-family counterexample to the original scalar bound.
