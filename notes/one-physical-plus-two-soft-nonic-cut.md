# One full physical divisor and two soft cubic places: a binary norm cut

This is a complete sufficient subcase for a fixed rational quotient of a moving degree-nine one-place elliptic shape family. It does not classify which families have the required places. It applies to actual signed root records without a density assumption.

Use the normalization, rational descent and finite-incidence exceptions of the shape quotient and vertical-plane-limit notes. In fixed rational projective coordinates \([U:V]\) on the quotient, \((U,V)\) is a primitive pair of integers and \(h([U:V])=O(\log M)\) away from those paid exceptions. Expose two actual signed roots \(x,y\), and discard \(s=x+y=0\) at the elementary \(O(M^\epsilon n^3)\) six-root cost. Suppose there are **three distinct geometric places** with fixed linear forms \(\ell_0,\ell_1,\ell_2\) in \(U,V\) over one fixed number field \(K\), with the following two properties:

1. At place 0 the projected plane divisor limit has an equation involving only \(x,y\), for these same exposed roles. The exact divisor argument at a vertical plane limit gives \(M^{o(1)}\) possible **element values** \(\ell_0(U,V)\) for each anchor pair. As usual, anchors making the vertical-limit equation zero are \(O(n)\) pairs, and exact exceptional quotient points use the fixed menu.
2. At each of places 1 and 2, the valuations of \(\ell_i(U,V)\) outside a fixed set \(S_0\) and the primes over rational divisors of \(s\) are multiples of three. For example, the two places can be separately Kummer-forbidden values in the existing score-ramification argument.

The properties are stated independently so that place 0 need not ramify at all. If its upstairs image is \(s^3=0\) and place 0 also ramifies, the old three-forbidden-values criterion already covers the same geometric profile, but with a ternary elliptic rank step. A vertical quotient limit necessarily has no \(D\) component upstairs, since projection maps \(D\) isomorphically onto the smooth Fermat plane cubic. For a limit \(9\{s=0\}\), the upstairs cycle is exactly \(s^3=0\): its support is in the three lines \(L_i\) above \(s=0\); if its multiplicities are \(m_i\) then \(9=\sum m_i\) and intersection with \(L_i\) gives \(3=9-2m_i\). A projective fixed image itself does not imply the normalized branches over it are fixed by the cubic rotation.

## Integral reduction after fixing a full value

Scale each of the fixed linear forms by a fixed nonzero constant to make its coefficients integral in \(K\), enlarging \(S_0\) as needed. The three forms are pairwise independent, and there is a fixed relation
\[
c_0\ell_0+c_1\ell_1+c_2\ell_2=0
\]
with all \(c_i\in\mathcal O_K\setminus\{0\}\). Delete the exact parameters where a form vanishes as fixed exceptions. Fix \(x,y\) and one of the \(M^{o(1)}\) possibilities for the nonzero value \(\ell_0\). There are \(M^{o(1)}\) pairs of Kummer classes for \(\ell_1,\ell_2\), by the localized class-group/unit argument with the prime set \(S_0\cup\{\mathfrak p:\mathfrak p\mid s\}\). For each occurring class choose as representative an actual value \(\lambda_i\ne0\) of \(\ell_i\), integral and of height \(O(\log M)\); this avoids imposing a height bound on arbitrary S-unit generators.

Writing \(\ell_i=\lambda_i W_i^3\) with \(W_i\in K\), set \(X_i=\lambda_i W_i\). Since \(X_i^3=\lambda_i^2\ell_i\in\mathcal O_K\), \(X_i\) is integral. Its height is still \(O(\log M)\). Multiply the preceding relation by \(\lambda_1^2\lambda_2^2\); it gives a binary norm equation
\[
A X_1^3+B X_2^3=C,\qquad
A=c_1\lambda_2^2,\quad B=c_2\lambda_1^2,\quad C=-c_0\ell_0\,\lambda_1^2\lambda_2^2\ne0.
\]
All three coefficients have polynomial height. This is binary, not a diagonal elliptic-curve point count. It includes nonintegral \(W_i\); their denominators were cleared by the selected actual representative, not by an unjustified choice of cube root in \(\mathcal O_K\).

## Uniform binary norm count over a fixed field

Let \(A,B,C\in\mathcal O_K\setminus\{0\}\) and \(X,Y\in\mathcal O_K\), all of logarithmic height \(O(\log M)\), satisfy \(AX^3+BY^3=C\). There are \(M^{o(1)}\) such pairs, uniformly in the polynomial-height \(A,B,C\). Take \(\theta^3=-A^2B\), so \(\theta\) is integral. If \(T^3+A^2B\) has no \(K\)-root it is an irreducible cubic and
\[
N_{K(\theta)/K}(AX-\theta Y)=A^2 C.
\]
The absolute ideal norm of \((AX-\theta Y)\) is then a nonzero integer of polynomial height. In a field of bounded degree, the number of integral ideals of any integer norm \(T\) is at most \(\tau(T)^{O(1)}\) by prime-ideal factorization. Two generators of the same ideal differ by a unit. The logarithmic archimedean vectors of the permitted units, after taking a reference generator of height \(O(\log M)\), have all coordinates \(O(\log M)\). There is a uniform positive separation between distinct vectors in this box: the height of an algebraic unit of bounded degree is controlled by the sup norm of its logarithm vector, and Northcott gives a positive lower bound for the nonzero heights in bounded degree. A zero vector means a root of unity, with uniformly bounded number again by Northcott. Elementary packing in fixed dimension gives \(O((1+\log M)^{O(1)})\) possibilities per ideal, with no field-dependent regulator or rank input. Linear independence of \(1,\theta\) gives a unique \((X,Y)\) from each generator.

If there is a \(K\)-root, choose it as \(\theta\). The element \(\alpha=AX-\theta Y\) divides the fixed nonzero \(A^2C\) in \(\mathcal O_K\). The same ideal and unit count applies in fixed \(K\). Once \(\alpha\ne0\) is fixed, substituting \(AX=\alpha+\theta Y\) into the factored difference of cubes leaves a quadratic in \(Y\) with nonzero leading coefficient; hence at most two choices. This also covers reducible cubics when \(K\) does not contain all cubic roots of unity.

## Actual count and limitations

The binary solution count controls \(M^{o(1)}\) possible \(\ell_1,\ell_2\), hence \([U:V]\), for each real anchor pair. Each genuine degree-nine geometrically integral plane image intersects the anchored pencil line in at most nine points. Thus there are \(M^{o(1)}n^2\) first triples with these charts, and at most \(M^{o(1)}n\) partners at each fixed exact nonzero score, giving \(O_\epsilon(M^\epsilon n^3)\) total.

A no-drop cusp limit projects to \((4z^3+3s(x-y)^2)^3=(4L-s^3)^3\), where \(L=x^3+y^3+z^3\) is the *unknown* score at the first two-root exposure. Its exact full divisor bound depends on \(z\); two such cusp limits alone do not supply an independently fixed value. A pure leading \(r=1\) product of flex tangents projects to the Fermat plane cubic times the cubes of the two flex tangents, again containing the unknown factor \(L\). These observations do not classify the genuinely remaining two-branch components or close the one-hard/one-soft case.
