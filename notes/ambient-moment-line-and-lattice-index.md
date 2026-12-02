# Ambient moment-defect lines and an effective-index cut

This supplements [the scalar-plane version](uniform-moment-defect-plane.md). The results are uniform in the chosen defect line, do not require it to lie in a preselected cubic plane, and give an additional conditional cut for actual defect congruences. The unrestricted small-coefficient cubic eighth moment remains **OPEN**.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(M\ge2\), and let \(D(\mathbf h)\) denote the number of **ordered actual** tuples \(\mathbf x,\mathbf y\in A^4\) with
\[
h_j=\sum_{i=1}^4(x_i^j-y_i^j)\quad (j=1,2,3).
\]
For a vector \(\mathbf v\in\mathbb Z^3\), put \(\phi_{\mathbf v}(x)=\sum_{j=1}^3 v_j x^j\).

## 1. Absolute point and affine-line caps

For every point \(\mathbf c\) and every real affine line \(L\subset\mathbb R^3\),
\[
 D(\mathbf c)\ll_\epsilon M^\epsilon n^4,\qquad
 \sum_{\mathbf h\in L\cap\mathbb Z^3}D(\mathbf h)\ll_\epsilon M^\epsilon n^5. \tag{1}
\]
For the point, take the \(\mathbf c\)-Fourier coefficient of the nonnegative function
\(\left|\sum_{x\in A}e(\alpha_1x+\alpha_2x^2+\alpha_3x^3)\right|^8\).
Its absolute value is at most its mean, which is bounded by the weighted mean-value result with \(k=3,\ s=4\le 6\) ([Wooley, Theorem 1.1](https://doi.org/10.1112/plms.12204)); the Wronskian for \(x,x^2,x^3\) is \(1!\,2!\,3!=12\). If the point is not integral, its weight is zero.

For a line it suffices to consider the case it contains two different defects of positive weight. Their difference is a direction \(\mathbf d\ne0\) with entries \(O(M^3)\). Choose any nonzero \(d_i\); the two integer vectors \(d_i\mathbf e_j-d_j\mathbf e_i\) for \(j\ne i\) are independent and annihilate \(\mathbf d\). Denote them by \(\mathbf u,\mathbf v\). The line is exactly the intersection of their two level planes, so its mass is one (possibly shifted) Fourier coefficient of \(\left|\sum_{x\in A} e(\alpha\phi_{\mathbf u}(x)+\beta\phi_{\mathbf v}(x))\right|^8\). Its absolute value is at most the eighth moment, bounded by \(n^2\) times the sixth moment. This last step is essential: \(s=4\) is outside the directly available \(k=2\) range \(s\le3\).

Here is the precise uniform sixth-moment input; merely citing the coefficient-dependent version of Theorem 1.1 would not justify the varying direction. Write
\[
 W=\phi_{\mathbf u}'\phi_{\mathbf v}''-\phi_{\mathbf u}''\phi_{\mathbf v}'.
\]
It is not identically zero, since otherwise the rational function \(\phi_{\mathbf u}'/\phi_{\mathbf v}'\) would have zero derivative in characteristic zero, contradicting coefficient independence. Its degree is bounded, and \(|W(z)|\ll M^C\) for \(1\le z\le M\) with an absolute \(C\). Remove its bounded number of actual integer zeros via Minkowski (\(A=\varnothing\) is trivial). In each remaining exact six-tuple the product of the six Wronskian values is a nonzero integer of size \(M^{O(1)}\). For every sufficiently large \(M\) at least one prime
\((\log M)^2<p\le3(\log M)^2\)
does not divide the product, since the product of all these primes exceeds any fixed power of \(M\). This is the covering step of [Wooley, §12, (12.2)–(12.4)](https://www.math.purdue.edu/~twooley/publ/2017nec.pdf#page=48).

For each such prime count the exact six-tuples with all \(W\)-values units by enlarging to congruences modulo \(p^B\), where \(B=\lceil2\log M/\log p\rceil\), using the actual indicator weight. Use [Theorem 11.1, (11.2)–(11.3)](https://www.math.purdue.edu/~twooley/publ/2017nec.pdf#page=43) with \(k=2,\ s=3,\ Y=M,\ \gamma_j=1,\ p>2\). Its depth requirement is only in terms of \(k\) and the prescribed small exponent; \(B\to\infty\). In the proof the Taylor coefficient matrix in each residue ball is invertible modulo \(p^B\) because \(W\) is a \(p\)-unit and \(p>k\). Row operations preserve the solution count, and the residual \(p\)-spaced systems are covered by the uniform estimate in Corollary 3.2; its explicitly stated constant depends on \(k,\tau,\epsilon\), not the varying polynomials. Thus each prime contributes
\[
 O_{\epsilon'}\!\left(p^{B\epsilon'}(1+M/p^{B/2})^3 n^3\right).
\]
Here \(p^{B/2}\ge M\), \(p^B\le pM^2\). Choose \(\epsilon'\) sufficiently small in terms of \(\epsilon\) and sum over the polylogarithmic prime family. No estimates in dimension seven or at a seventh-pair moment are used. This gives the required sixth moment \(O_\epsilon(M^\epsilon n^3)\) uniformly. The same proof works for independent phases of fixed maximal degree and a fixed polynomial-height exponent, with constants allowed to depend on those two fixed bounds.

Consequences:
* For any two nonproportional rational cubics (ignore their constant coefficients), the intersection of their true scalar collision sets on this same \(A\) costs \(O_\epsilon(M^\epsilon n^5)\), without a height assumption on either input cubic.
* A genuine power-excess scalar corpus has two linearly independent actual defects. Their integer cross product, after dividing out the component gcd, is the unique primitive normal up to sign. No change of the original polynomial's degree or rational-affine orbit is required to obtain a polynomial-height representative. A power-excess subcorpus cannot be covered by a subpower number of affine lines.

## 2. Primitive coefficient height and exact local index

Let \(\mathbf a=(a_1,a_2,a_3)\) be primitive with \(a_3\ne0\) and let \(P(x)=\sum a_jx^j\). Set
\[
 L_{\mathbf a}=\ker(\mathbf a\cdot)\cap\mathbb Z^3,\quad
 S=\operatorname{diag}(M^{-1},M^{-2},M^{-3}),\quad
 H=\max_j |a_j|M^j.
\]
For **any** sublattice \(L_0\le L_{\mathbf a}\) of finite index \(I\), and any real translate \(\mathbf h_0+L_0\), the mass of the actual defects in that affine lattice, intersected with the scalar defect plane, obeys
\[
 \sum_{\mathbf h\in(\mathbf h_0+L_0)\cap L_{\mathbf a}} D(\mathbf h)
 \ll_\epsilon M^\epsilon\left(n^5+\frac{M^6}{I H}\,n^4\right). \tag{2}
\]
More precisely the first term alone applies when the retained actual support has affine dimension at most one; the second alone applies otherwise. The latter alternative uses **two independent difference vectors between retained defects**, not the assumption that a translated coset contains zero.

Proof. The area covolume of \(L_{\mathbf a}\) in its plane is \(\|\mathbf a\|_2\): choose an integer lift of \(1\) under the primitive map \(\mathbf a\cdot\) and extend a basis of its kernel by that lift. The area stretch under \(S\) is \(|\det S|\,\|S^{-T}\mathbf a\|_2/\|\mathbf a\|_2\) by the cross product formula. Hence \(\det(S L_0)=I\|S^{-T}\mathbf a\|_2/M^6\asymp IH/M^6\). Every actual scaled defect is in a fixed Euclidean ball. Affine dimension two means that two linearly independent differences of actual scaled defects lie in the ball of twice that radius, bounding the second Euclidean successive minimum \(\lambda_2=O(1)\) of \(SL_0\). A two-dimensional Gauss-reduced basis gives a shortest step comparable to \(\lambda_1\) and a perpendicular pitch comparable to \(\lambda_2\); in each occupied parallel row there are \(O(1+\lambda_1^{-1})\) points and there are \(O(1+\lambda_2^{-1})\) rows, also for a translate. Since \(\lambda_1\le\lambda_2=O(1)\) and \(\lambda_1\lambda_2\asymp\det(SL_0)\), the box contains \(O(M^6/(IH))\) points. Apply (1) pointwise. For affine dimension at most one, apply (1) to the actual line or point.

In particular \(I=1\) gives the unconditional large-height exit \(H\gtrsim M^6/n\). If \(T(P,A)\ge M^\eta n^{5+\delta}\), with fixed \(\eta,\delta>0\), applying (2) with \(\epsilon<\eta\) to a large enough counterexample gives \(H\ll_\epsilon M^{6-\eta+\epsilon}/n^{1+\delta}\). This is an algebraic normalization cut; for a fixed pure cube \(H=M^3\) and it does not close the problem.

## 3. What an actual congruence cut would buy at small height

For integral linear forms imposed on the **same entire eight-root defect** \(\mathbf h\) modulo a prime \(p\), treat \(L_{\mathbf a}\to\mathbb F_p^r\) given by those forms as a single map. The reduction of \(L_{\mathbf a}\) is all of \(\mathbf a^\perp\bmod p\): an arbitrary lift of a vector in the nullplane can be corrected by a multiple of \(p\) times one fixed integral lift of \(1\) under \(\mathbf a\cdot\). If the forms have rank \(d\) on this two-dimensional plane, any nonempty affine fiber has index \(p^d\). In particular, one row \(\mathbf u\) gives index \(p\) just when \(\mathbf a\times\mathbf u\not\equiv0\bmod p\); two rows \(\mathbf u,\mathbf v\) give index \(p^2\) just when \(\det(\mathbf a,\mathbf u,\mathbf v)\not\equiv0\bmod p\). Dependent rows do not multiply the index. At distinct primes, the indices multiply by CRT in a \(\mathbb Z\)-basis of \(L_{\mathbf a}\). The same principle uses the exact finite image index for arbitrary composite moduli.

Thus for any predeclared subpower family of legitimate residue cells one may cut off the cells with \(I H\gtrsim M^6/n\) via (2). In particular the pure cube needs effective index \(\gtrsim M^3/n\) in this argument. For example, two independent rows modulo the same prime \(p\) at that index would suffice **if** the actual collision mass lay in a specified subpower family of the resulting two-coordinate residue classes. Modular relations on four-root component tags or the two trace axes are not automatically such relations on the full \(\mathbf h\). For instance \(h_1\) and \(h_2\) of the signed aggregate do not become the trace's multiples of \(p\) and \(q\) simply because the scalar scores coincide on both sides. This note supplies the exact interface and does not establish that concentration; summing over all cells erases the saving.

A comparison that does not require a lattice index: for any integral \(\mathbf u\) independent of \(\mathbf a\), the values of \(\mathbf u\cdot\mathbf h\) on \(L_{\mathbf a}\) lie in \(g\mathbb Z\), \(g=\gcd((\mathbf a\times\mathbf u)_1,(\mathbf a\times\mathbf u)_2,(\mathbf a\times\mathbf u)_3)\). This follows by completing the primitive \(\mathbf a\cdot\) to a unimodular coordinate system. If a real interval \(J\) and an exact residue \(d\bmod q\) are both specified, the intersection of the value progression with this residue is empty or has step \(\operatorname{lcm}(g,q)\). Applying (1) per level gives
\[
 O_\epsilon\!\left(M^\epsilon n^5
        (1+|J|/\operatorname{lcm}(g,q))\right).
\]
This permits an alternatively verifiable short strip exit even at small \(H\). A menu depending on a varying true tuple needs an independent menu bound before these estimates can be summed.

## Exact regression

Run **node experiments/check_ambient_moment_line_index.js**. For \(A=[1,8]\), exact ordered tuples give full zero-defect mass \(66712\); the tested ambient line's heaviest nonzero translate has weight \(28472\), versus the parallel line at zero of weight \(66712\). The two distinct cubic planes \(x^3-x\) and \(x^3\) have respective totals \(115804,70728\), with a common affine-line mass \(70360\). On the first plane, the prescribed nonzero cell \(h_1\equiv3\bmod5,\ h_2\equiv1\bmod7\) has index \(35\) and has two distinct actual defect points carrying weight \(6012\). The script also distinguishes rank two and rank one modular images over \(3,5,7\) and accounts for all \(8^8\) tuple choices before the restrictions. These checks validate the counting conventions and modular codimensions, not the asymptotic estimates.
