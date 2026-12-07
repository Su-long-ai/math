# An ordinary cyclic sextic pays the remaining nonpure \((2,3)\) native genus-three case

**Unrestricted scalar fifth-power bound OPEN.** This completes the nonpure native genus-three price on genuine bounded-degree carriers with a **geometrically integral native generic fibre**. It supplements [the third-\(j\) passport](https://github.com/Su-long-ai/math/blob/ab886390df87fddd03e7679745c4dedc227472b2/notes/support-nonpure-native-j-passport.md), which left an almost-Belyi \((2,3)\) case. There is no assertion about a native Stein extension or about extraction of concentrated carriers from an arbitrary root set.

Use the same literal nonpure \(f(X)=X^3+\kappa X\), \(\kappa\ne0\), and exact \(a=f(x)-f(y),\ b=a-C=f(z)-f(w)\). The bounded-degree supplied raw surface has true native Stein field \(\mathbb Q(a)\). As in the [polarized nonpure theorem](https://github.com/Su-long-ai/math/blob/149f37cc05aaaf946c2ca090e5f2cf95394b16eb/notes/support-native-genus-three-polarization-inertia.md), the remaining genus-three \((2,3)\) case has elliptic images \(B_1,B_2,B_3\) with a full actual module identification
\[
                   B_3[2]=B_1[2],\qquad B_3[3]=B_2[3]
\]
inside the Jacobian. Neither actual chord elliptic has a rational cyclic prime isogeny over \(\overline{\mathbb Q}(a)\) by its degree-four \(j\)-map (see [the chord pencil proof](https://github.com/Su-long-ai/math/blob/acc1beead6b94a5cd0ad2dbfe8071fc5b84c29fd/notes/support-nonpure-bielliptic-quadric.md#1-two-facts-about-the-literal-moving-chord-curve)), so the isogeny to its image is full multiplication followed by an isomorphism. Thus the two displayed modules have exactly the Galois actions of the actual chord curves. Write \(\eta^2=-16\kappa^3/27\), and remove the already paid finite levels \(C=0,\pm\eta,\pm2\eta\), so the two bad-score triples do not overlap.

## 1. Quotient only the genuine full level by its translations

Work over \(\overline{\mathbb Q}\) in constants. On the full-level splitting extension of \(B_3[6]\) the actual elliptic \(B_3\) with an \(m\)-basis gives a map to the fixed curve \(X(6)\), which has genus one and \(j=0\) as an elliptic curve (see [the full-level calculation](https://github.com/Su-long-ai/math/blob/bc4384b8cdb325617da56376c21fb9d4374d217f/notes/support-full-glue-pure-cubic-level-six.md#2-the-actual-score-base-is-a-single-cubic-twist-of-a-fixed-elliptic-curve)). The map is nonconstant by the forced poles of \(j(B_3)\). It is equivariant for the Galois action on the actual full marking: a Galois element precomposes the chosen symplectic basis by its corresponding matrix in the deck group. Passing from the full splitting field to its projective field if necessary only removes the central sign.

The deck group of \(X(6)\to X(1)\) is
\[
                \mathrm{SL}_2(\mathbb Z/6)/\{\pm1\}
                      \simeq S_3\times A_4.
\]
Its derivative character as automorphisms of the genus-one curve has image of order six: stabilizers over \(j=0,1728\) give order-three and order-two automorphisms with fixed points, hence exact corresponding derivative order. Its kernel is precisely the translations \(A_3\times V_4\), by the abelianization of the displayed group. Quotient the target by this translation subgroup. The target quotient \(E_*\) is a **fixed elliptic curve of \(j=0\)**, because the residual order-three auto still acts nontrivially on its differential. Choose its origin at the fixed point of an order-six generator; such a point exists since the linear part is not one, and translation to that origin leaves the derivative character unchanged.

On the source quotient by the kernel of the pullback of this same derivative character. No assertion of full monodromy image of the original two torsion representations is needed. Its order-two character is the sign of \(E_a[2]\), so its field is the quadratic discriminant extension \(\sqrt{a^2-\eta^2}\) (square and constant factors in the discriminant dropped). Its order-three character is the abelianization of the actual \(\mathrm{SL}_2(\mathbb F_3)\) action on \(E_b[3]\), whose kernel is the quaternion group over \(V_4\). At finite \(b=0,\eta,-\eta\), the local exponents of this cyclic character are \(2,1,1\) by the literal Tate transvections of those orders. Local symplectic bases have the same Weil multiplier, so these are exponents of one fixed abelianized transvection, up to reversal of the **entire** character. At infinity the exponent is \(2\bmod3\) by the product of the loops; at other places the character is trivial. Thus the cubic Kummer field is \(\sqrt[3]{b^2(b^2-\eta^2)}\) over the algebraically closed constant score field (inversion defines the same field). Both characters are nontrivial and independent by their coprime orders.

The actual source quotient is therefore the smooth normalization of
\[
            Z_C:\quad Y^6=(a^2-\eta^2)^3
                            \big[(a-C)^2((a-C)^2-\eta^2)\big]^2.       \tag{1}
\]
It has the nonconstant descended map \(Z_C\to E_*\), equivariant for the full cyclic degree-six residual action. In particular its pullback elliptic differential belongs to a **primitive** order-six character; choosing the other generator just changes the primitive character to its inverse. Thus the primitive isotypic abelian factor of \(J(Z_C)\) admits a nonzero homomorphism to the fixed elliptic \(E_*\). The degree of the map \(Z_C\to E_*\) is exactly the degree of the true third \(j\) on the score line: both quotient degrees in the equivariant commutative square are six.

## 2. One exact ordinary specialization rules out a generic primitive CM factor

Over the algebraic constants, scale \(a,C\) by the fixed nonzero \(\eta\); fixed multiplicative constants in (1) can be absorbed into \(Y\). We may write the normalized curve family as
\[
      Y^6=P_c(X),\qquad P_c(X)=(X^2-1)^3(X-c)^4((X-c)^2-1)^2 .
\]
At \(c=3\) and characteristic eleven, its five finite branch points and infinity are all distinct, and the cyclic degree is prime to the characteristic. The smooth normalization has good reduction there: near each tame branch section the local unit can be removed étale-locally, and normalization of the resulting monomial ramification is smooth. The exponents \(3,3,4,2,2,4\) at the six branch points give genus six.

Use the two primitive differential characters with denominators \(Y\) and \(Y^5\). In the \(Y^{-1}\) character a basis is \(X^i\,dX/Y\), \(i=0,1\). In the \(Y^{-5}\) character it is
\[
      X^i q_5(X)\,dX/Y^5,\qquad
      q_5=(X^2-1)^2(X-3)^3((X-3)^2-1),\qquad i=0,1.
\]
Indeed at every finite branch an eigen differential numerator must have each corresponding floor of its Kummer exponent; these are zero in the first character and exactly \(q_5\) in the second. At infinity \(\operatorname{ord}(X,Y,dX)=(-3,-7,-4)\), giving precisely the two stated powers in each. This also reads the total primitive dimension four.

In characteristic eleven Cartier interchanges the two characters. To compute it, write \(Y^{-j}=Y^{-11j'}P^{(11j'-j)/6}\), where \(j'\) is the other denominator exponent, and apply Cartier on the separating \(X\)-line. Thus \(j=1\) uses ordinary coefficient selection from \(X^i P^9\), and \(j=5\) from \(X^i q_5P\). With the output coefficients in the indicated bases (rows indexed by input), the exact matrices modulo eleven are
\[
                 \begin{pmatrix}4&2\\2&2\end{pmatrix},
                 \qquad
                 \begin{pmatrix}8&1\\4&8\end{pmatrix}.
\]
They have nonzero determinants \(4,5\). The [exact reproducible check](https://github.com/Su-long-ai/math/blob/6ae1c8f821745ed4248518ba3dc54b96d702c029/experiments/check_support_sextic_cartier_native_three.py) performs the coefficient selection and divisions in the finite polynomial ring. On the primitive part the semilinear Cartier operator is therefore bijective; by the [Cartier–Hasse–Witt criterion](https://www.math.colostate.edu/~achter/math/hwcm0618.pdf) the primitive abelian factor is ordinary. Formally it is the image of the \(\Phi_6\)-projector from the cyclic group algebra (denominator a power of six), so the same factor has good reduction up to an isogeny prime to eleven and these are exactly its differentials. The fixed \(j=0\) elliptic \(E_*\) is supersingular at eleven: over the algebraic residue field it is isomorphic to \(y^2=x^3+1\), which has trace zero over \(\mathbb F_{11}\) since cubing permutes that field. An ordinary abelian variety has no nonzero homomorphism to a supersingular elliptic.

Consequently no generic geometric primitive \(E_*\)-quotient can exist in (1), even after an arbitrary finite parameter base change. If it did, its nonzero Hom specializes at \(c=3\) by good reduction of the abelian schemes after choosing a place over \(3\); it then specializes further at any place over eleven in a field of definition. The specialization of Hom at good reduction is injective (equivalently use the identified torsion of order prime to the residue characteristic), and the primitive projector commutes with specialization. It would give the impossible nonzero Hom just ruled out. This is a single explicit **geometric** ordinary specialization, not a claim about the arithmetic rank of generic \(Z_C\).

## 3. From one excluded generic map to finitely many true levels

For a fixed bound \(D\) on the original raw carrier degree the true third \(j\) has bounded degree on the score line, by the [actual bounded-quotient graph incidence](https://github.com/Su-long-ai/math/blob/6d78c271f878d1f2f860bffde1ebfcd8399c4c32/notes/support-native-genus-three-partial-level.md#3-height-at-m12-without-any-effective-rank-or-chosen-model): the bounded equation for its generic \(j\) becomes a linear-in-\(j\) irreducible factor \(q(a)j-p(a)\) over the geometrically integral rational native base. Therefore the actual equivariant map to \(E_*\) in §1 has bounded degree depending only on \(D\).

The locus in the normalized parameter \(c\)-line admitting an equivariant nonconstant map of such bounded degree from this smooth family to the fixed elliptic curve is constructible. For example use the graph in the product of a relative \(3K\)-embedding with a fixed elliptic embedding, the finitely many Hilbert polynomials permitted by the degree bound, and impose actual graph projection degree one and invariance under the pair of specified cyclic automorphisms. The two primitive orientations give only two such conditions. If this locus were infinite on the parameter line, one of these graph spaces would be dominant and supply the same map over a finite extension of the geometric generic parameter field. This contradicts §2. Thus there are only finitely many \(C\) (for the fixed cubic and \(D\)) on this final nonpure \((2,3)\) native chart. Each true fixed \(C\) costs \(M^{o(1)}n^4\) original weight by the literal binary divisor receiver. Together with the [other coprime passports](https://github.com/Su-long-ai/math/blob/ab886390df87fddd03e7679745c4dedc227472b2/notes/support-nonpure-native-j-passport.md) and the earlier polarized cuts, this pays **all** nonpure native genus-three cases with geometrically integral generic fibre on bounded-degree true carriers. Nontrivial native Stein bases, higher genus, and the diffuse unrestricted branch are not included.
