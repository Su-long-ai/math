# Eighth Schatten bound for the literal affine CM integer

**Unrestricted scalar cubic \(E_8\) remains OPEN.** This improves the all-prime complete \(p^{2/3}\) receiver of [the degree-one native integer](https://github.com/Su-long-ai/math/blob/7022d2dd7c7e444059ca2acf9208bbe56aa0c160/notes/support-affine-cm-full-integer-sixth.md) to \(p^{5/8}\). It acts on the same full additive argument and the same nonquadratic companion. There is **no new lower above the true conditional field law**, no arbitrary-edges mask, and no pricing of the late original integer names.

For every prime \(p>3\), \(a\in\mathbb F_p^\times\), \(b\in\mathbb F_p\) and nonprincipal multiplicative character \(\psi\), with \(\psi(0)=0\),
\[
 K(z,w)=e_p(a(z+w)^3+b(z-w)^2)\psi(z-w)
 \quad\hbox{has}\quad
 \operatorname{tr}((KK^\ast)^4)\ll p^5.
\tag{1}
\]
The constant is absolute. In particular \(\|K\|\ll p^{5/8}\), including after unary row and column compressions. As in [the sixth receiver](https://github.com/Su-long-ai/math/blob/7022d2dd7c7e444059ca2acf9208bbe56aa0c160/notes/support-affine-cm-full-integer-sixth.md#3-a-sixth-schatten-upper-for-this-actual-full-phase), the actual normalized phase wears unary factors only, with \(a=2\lambda s^3/3\), \(\psi=\bar\chi^2\); no variable reduced denominator or frozen raw root has been dropped.

## 1. Exact reduction of the four-cycle trace

In the trace expansion use cyclic \(z_i,w_i\), \(i=1,\dots,4\), and put \(B=\sum_i(z_i-z_{i+1})w_i\). Averaging the common translation of all eight coordinates kills every term with \(B\ne0\) because the change of the cubic exponent is \(12a tB\). On \(B=0\) the alternating quadratic exponent is also zero. Coincident \(z\)'s are treated at the end.

For four distinct \(z_i\), write \(z_i=z_1+d u_i\), \(u=(0,1,u_3,u_4)\), \(d\ne0\). Put \(h_i=u_i-u_{i+1}\), \(m_i=(u_i+u_{i+1})/2\). Write \(w_i=z_1+d(t+y_i)\) with \(y_1=0\), \(\sum_i h_i y_i=0\). Thus the \(y\)'s have two free coordinates. Then the alternating cubic exponent, after its actual coefficient \(a\), is \(d^3 C(y)\), where
\[
 C(y)=3\sum_i h_i(y_i^2+2m_i y_i).
\]
The character ratio
\[
 F(t,y)=\prod_i\frac{u_i-t-y_i}{u_{i+1}-t-y_i}
\tag{2}
\]
is independent of \(z_1,d\), with value set to zero as a *summand* at all original holes. If \(p\equiv1\bmod3\), for either order-three character \(\eta\) the exact radial expansion has the form
\[
 \sum_{d\ne0}e_p(ad^3 C)
 =-1+p\,{\bf1}_{C=0}+c_1\eta(C)+c_2\eta^2(C),
 \qquad |c_1|=|c_2|=\sqrt p .
\tag{3}
\]
For \(p\equiv2\bmod3\) the last two terms are absent (the cube map is a permutation). This is just grouping the nonzero cubes and using the Gauss sums; the order-three characters in (3) are zero at zero.

The term with \(-1\) in (3) is \(O(p^2)\) on the three-dimensional normalized \((t,y)\) section. Indeed undo the \(y_1=0\) gauge by taking \(v_i=t+y_i\), then \(\sum h_i v_i=0\). Insert Fourier orthogonality for this linear equation: the term is \(p^{-1}\sum_{\alpha\in\mathbb F_p}\prod_i \sum_v e_p(\alpha h_i v)\psi((u_i-v)/(u_{i+1}-v))\). Each factor is \(O(\sqrt p)\) by the mixed one-variable Weil bound, and the zero coefficient is bounded too. Thus after at most \(p^3\) outer \((z_1,u_3,u_4)\) choices the \(-1\) term costs \(O(p^5)\).

What remains, for generic \(u_3,u_4\), is
\[
 \left|\sum_{C=0,t}\psi(F)\right|\ll p,\qquad
 \left|\sum_{y,t}\psi(F)\eta(C)\right|\ll p^{3/2},
\tag{4}
\]
and likewise for \(\eta^2\). The \((p,\sqrt p)\) factors in (3) then give the same \(O(p^5)\).

## 2. Precisely which shapes are generic

Work with \(h_i\ne0\), all \(u_i\) distinct, in the gauge \(y_1=0,\sum h_i y_i=0\). The leading quadratic \(C_2/3=\sum h_i y_i^2\) is nondegenerate on this two-dimensional space: on the original hyperplane its radical is exactly the all-ones line, by nondegeneracy of the diagonal form and \(\sum h_i=0\). The centered constant is nonzero on the generic set: \(\sum h_i m_i^2\ne0\). Thus \(C=0\) is a smooth affine conic with two distinct geometric infinity points.

Require the following additional finite tests, all read from the same \(u\)'s.
* At either infinity direction, no \(y_i-y_j\), \(i\ne j\), has zero leading coefficient. Equivalently the line \(y_i-y_j=0\) does not contain an isotropic direction of \(C_2\).
* When choosing one site from index \(i\) and one from index \(j\ne i\) out of \(u_i-y_i,u_{i+1}-y_i\), equality is a line in the \((y_2,y_3)\) plane. Its intersection with the conic is transverse. There is no triple equality of sites at a conic point (same-index choices do not coincide).
* In the linear three-space \(\sum h_i v_i=0\), the plane \(v_1=u_1\) does not intersect any choice of one branch plane at **each** of the other three indices simultaneously.

For a single rational certificate take \(u=(0,1,3,7)\) and \(y=(0,Y,Z,-(h_2Y+h_3Z)/h_4)\). The [exact rational regression](../experiments/check_support_affine_cm_full_integer_eighth.py) verifies the centered constant, six infinity directions, all 24 pair discriminants, 32 triple intersection values and eight last linear tests are nonzero at that point. The four-distinct case violates these tests only on a bounded-degree algebraic set in \(u_3,u_4\), hence \(O(p)\) shapes. One can discard finitely many witness-bad characteristics and enlarge the absolute constant in (1) for them.

For every such exceptional shape, \(C=0\) has \(O(p)\) possible \(y\)'s since \(C_2\ne0\), and hence \(O(p^2)\) possible \((t,y)\)'s, sufficient for its contribution in (3). For \(\eta(C)\), sum first in \(t\) with \(y\) fixed. The eight branch sites in (2) are pairwise distinct as affine functions of the two free \(y\)'s; between different indices this uses that \(e_i-e_j\) is not a multiple of \(h\), and same-index sites have different constants. At most \(O(p)\) \(y\)'s have any collision. Weil on the other fibres gives a total \(O(p^{5/2})\), sufficient since there are only \(O(p)\) exceptional shape choices. The same argument bounds any additional static holes already represented by zeros of the numerator or denominator of (2); it does not allow arbitrary coupled edge deletion.

## 3. The conic term of (4): a tame cyclic cover of a ruled surface

All geometry below is over the algebraic closure for Betti and weight bounds; the sums themselves are over \(\mathbb F_p\). The smooth projective conic is \(\mathbb P^1\), with two punctures \(0,\infty\) after a geometric choice. The \(y_i\) are functions with at most simple poles there. View \(t\) (the free common coordinate in (2), not a conic parameter) as the fibre of the line bundle \(\mathcal O(P_0+P_\infty)\cong\mathcal O(2)\). Compactify by its infinity section on the Hirzebruch surface \(X=\mathbb F_2\), with infinity section \(S_\infty^2=-2\) and fibre class \(J\). The eight graphs of the eight sites extend to sections of class \(S_\infty+2J\). At either puncture their leading values are distinct for different indices, and the two same-index graphs intersect transversely there, because their difference is a nonzero constant, a section with a simple zero at each puncture. In the affine base, the shape tests give only transverse double intersections and no triples. All sections are disjoint from \(S_\infty\).

Let \(d\ge2\), prime to \(p\), be the order of \(\psi\), and normalize \(X\) in the cyclic cover \(R^d=F\). The divisor of \(F\) is four sections with coefficient \(+1\) and four with coefficient \(-1\), with **no** vertical or infinity contribution. Each nonidentity eigenline of the direct image of the normalized structure sheaf is therefore \(\mathcal O_X(-D_-)\), \(D_-\) the union of the four pole sections: for \(0<k<d\) the coefficient floors are respectively \(0,-1\). This use of normalization, including the case of minus-one poles, is the usual cyclic-cover calculation (see [Esnault–Viehweg, Chapter 3](https://page.mi.fu-berlin.de/esnault/books/esvibuch.pdf)). The local singularities over crossings are tame toric surface quotient singularities and are rational: étale locally the equation is Kummer in two transverse parameters, and the toric subdivision gives a chain of rational curves with \(R^1\) of the resolved structure sheaf zero. The resolution is equivariant for the covering group. Its exceptional toric components are fixed setwise by the deck group, which acts through the local torus.

The invariant eigenline \(\mathcal O_X\) has \(H^1=0\). For the other eigenlines use Serre duality and
\[
 K_X+D_-=2S_\infty+4J;\qquad
 f_*\mathcal O(2S_\infty+4J)=\mathcal O(4)\oplus\mathcal O(2)\oplus\mathcal O,
 \qquad R^1 f_*=0
\]
for the ruling \(f:X\to\mathbb P^1\). Thus the resolved proper cover has \(H^1(\mathcal O)=0\), so its Albanese is zero, its étale \(H^1\) vanishes, and by duality its étale \(H^3\) vanishes.

For the open cover over the actual affine conic chart the boundary consists of the branch sections, \(S_\infty\), the two puncture fibres, and the exceptional curves. In the proper-to-open exact sequence, the relevant nontrivial character part of \(H_c^3\) is a quotient of \(H^2\) of this proper boundary, of weight at most 2. Its rank is \(O(1)\) **uniformly in \(d\)**: above each original component the deck group acts transitively on the geometric components over its generic point, giving at most one copy of any character in their fundamental classes. The possibly many exceptional toric components are fixed setwise and give only the invariant character. The lifted open surface is connected since a valuation of \(F\) is one, so the nontrivial character has \(H_c^4=0\). On the actual affine open (principal complement in affine conic times affine line) Artin vanishing gives \(H_c^{<2}=0\) for the local system. Its tame Euler characteristic is rank times the ordinary \(\chi_c\) by [Illusie, Corollary 2.8](https://www.numdam.org/article/AST_1981__82-83__161_0.pdf), and that ordinary Euler characteristic is \(O(1)\) from the fixed boundary arrangement on \(X\). Hence \(H_c^2\) also has bounded rank; its weights are at most 2. The trace formula proves the first bound in (4). Using the entire degree-\(d\) cover as a uniform Betti bound would not suffice; the argument above works per character.

## 4. The split-prime Gauss term of (4): a clean hyperplane in dimension three

Set \(v_i=t+y_i\); the space is the affine three-space \(\sum h_i v_i=0\). Let \(\mathcal L\) be the rank-one tame system \(\psi(F)\eta(C)\) there, extending by zero at all punctures; here \(\eta\) is either nontrivial cubic character. Its branch hyperplanes are the eight \(v_i=u_i,u_{i+1}\), with two opposite exponents per parallel pair, and the quadric \(C=0\) with exponent \(\eta\). The hyperplane at infinity has exponent \(-2\eta\), since the ratios (2) are of degree zero and \(C\) is quadratic. Take \(H=\{v_1=u_1\}\) as the **different** clean infinity hyperplane, with own nontrivial \(\psi\) exponent.

In the affine part the boundary is already normal crossings near \(H\): the quadric cuts \(H\) in the smooth gauge conic; the conic meets the branch lines transversely and avoids their double intersections; the linear tests rule out three other planes through a point of \(H\). At projective infinity along \(H\) its own parallel mate and the old infinity hyperplane meet in a line. Its quadric intersections are transverse at the two simple \(C_2=0\) points; they are disjoint from the points where another parallel pair meets that line, by the \(y_i-y_1\) infinity tests. Away from those other-pair points, blow up the line of the parallel mate. The exceptional exponent is \(-2\eta\ne0\) since the two opposite exponents cancel, and one then has normal crossings with \(H\); at a quadric intersection its transverse independent direction does not change this.

At a point of the infinity line of \(H\) with another parallel pair, use local coordinates \(q=v_1-u_1 z_0,\ r=v_i,\ z_0\), where \(z_0=0\) is old infinity. The five divisors are \(q=0,q=\gamma_1 z_0,r=\alpha z_0,r=\beta z_0,z_0=0\), with \(\gamma_1,\alpha-\beta\ne0\); no quadric passes there. First blow up all such points of \(H\), then the strict line of \(H\)'s parallel pair. On the first exceptional plane the five projectivized lines have the two triples of the indicated pairs and otherwise ordinary crossings. The strict line blowup resolves the triple in the direction of \(H\)'s pair. The opposite triple is off the strict transform of \(H\), on the first exceptional plane. There, in the chart with \(q\) the exceptional parameter, the three remaining divisors in \((r/q,z_0/q)\) are \(r/q=\alpha z_0/q,r/q=\beta z_0/q,z_0/q=0\), independent of \(q\). The Kummer factor in \(q\) is \(-2\eta\ne0\), independent of that transverse two-dimensional triple. In all other charts the boundary is SNC near the total inverse image of \(H\). All new exceptional components have exponent \(-2\eta\ne0\), by canceling the two opposite characters of each implicated pair and retaining the old infinity exponent.

Here is the sheaf test in detail to distinguish the affine and proper uses. Let \(X'\) be the proper model obtained by blowing up the indicated points of \(H\) and then its own strict line. All these global centers lie in its total inverse image \(H'\). Its complement \(A=X'\setminus H'\cong\mathbb P^3\setminus H\) is affine. Write \(i:U\hookrightarrow A\) for the actual open and \(j:A\hookrightarrow X'\). By the affine open immersion theorem \(i_!\mathcal L[3]\) is perverse. Along a point of \(H'\), in SNC coordinates every punctured normal direction of \(H'\) is a nontrivial tame Kummer factor, so \(Rj_*i_!\mathcal L[3]=j_!i_!\mathcal L[3]\). At the unresolved other-pair point just described, the chart is a product of the transverse exceptional parameter and a two-dimensional ordinary triple-line arrangement; the original Kummer functions factor, up to étale units, into the character in the exceptional parameter and the three linear factors in the other two coordinates. The exceptional character is nontrivial, so its punctured trait has zero cohomology and gives the same equality including that point. This avoids assuming a fictitious affine complement after blowing up a center outside \(H'\).

By proper comparison the two equal extensions identify \(H_c^\bullet(A,i_!\mathcal L[3])\) and \(H^\bullet(A,i_!\mathcal L[3])\); [Artin vanishing, BBD \(\S4.1\)](https://archive.numdam.org/item/AST_1982__100__1_0.pdf#page=103) leaves just ordinary degree 3 for \(H_c(U,\mathcal L)\). Its rank is \(O(1)\) by the tame Euler characteristic ([Illusie, Theorem 2.1](https://www.numdam.org/article/AST_1981__82-83__161_0.pdf)): the monodromy has prime-to-\(p\) finite order, and \(|\chi_c(U)|=O(1)\) by inclusion-exclusion for the fixed number of linear spaces and their quadric intersections in projective space. No global SNC away from \(H'\) is needed for that Euler comparison. Deligne weights in degree 3 give \(O(p^{3/2})\) in the trace formula. The proof applies to both nontrivial cubic exponents.

## 5. Coincident \(z_i\) and regression

With one or two distinct \(z_i\), absolute counting after \(B=0\) costs \(O(p^5)\): there are \(O(p)\) or \(O(p^2)\) choices of \(z\), with \(p^4\) or \(p^3\) choices of \(w\), respectively. With exactly three distinct and one adjacent repeat, one free \(w\) contributes a factor \(p-1\), and the other three edges are the distinct-row part of the sixth trace, \(O(p^4)\) by its proof. With one opposite repeat normalize \(u=(0,1,0,u_4)\), \(u_4\ne0,1\). On \(B=0\) the four normalized target coordinates can be written \(t+(0,q,r,r-q/u_4)\). A direct expansion gives
\[
 C=3q\big[-2r+q(1+1/u_4)+1-u_4\big].
\]
Thus \(C=0\) has \(O(p^2)\) target choices. For \(C\ne0\) use Weil in \(t\) except for \(O(p)\) pairs \((q,r)\) where any branch sites collide: their eight affine functions are distinct because the four coefficient vectors are distinct and the within-index offsets differ. This costs at most \(O(p^{5/2})\), with the Gauss factor \(\sqrt p\); the outer \(z_1,u_4\) are only \(O(p^2)\) choices. The \(C=0\) term times \(p\) and the free \(-1\) term satisfy \(O(p^5)\) as well. This completes (1).

[Regression](../experiments/check_support_affine_cm_full_integer_eighth.py) checks the absolute rational witness for all shape gates, independently reconstructs exact finite-field eighth traces using common-shift orthogonality, and tests the radial Gauss decomposition and every normalized opposite-repeat polynomial identity at several primes. The cohomological estimates are the proof; the finite tests are not a scalar eighth-moment closure on arbitrary integer input.
