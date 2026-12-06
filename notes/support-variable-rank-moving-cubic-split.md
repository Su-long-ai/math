# Forced interior splitting in arbitrary fixed-rank moving cubic Kummer fields

**General fixed cubic; unrestricted main E8 OPEN.** This is the cubic-character counterpart of the [variable fixed-rank quadratic moving filter](https://github.com/Su-long-ai/math/blob/c0de4e20f8d73a133c6647fe31b4be21e10ff51b/notes/support-variable-rank-moving-split.md), on the same hereditary four-root content receiver. It forces actual interior primes splitting simultaneously in any fixed list of early rational **cubic** classes. The key new point is real bad reduction on a moving \(j=0\) twist, not a \(j\)-pole: one of three branch triples avoids the realized reduction at a positive proportion of the moving field's ramified primes.

Work at polynomial height \(M^{O(1)}\), \(T\ge n^{5+\delta}\), \(L=M^{o(1)}\), \(M\le n^C\), with the original real four-root source \(U=(P,Z)\). On its re-run hereditary stock, each fixed reduced actual curvature cross-ratio \(z=A/B\) has at most \(Ln^{2\sigma}\) opposite real shores, for arbitrarily small fixed \(\sigma>0\), by the [true four-root derivative-content price](https://github.com/Su-long-ai/math/blob/694f6de1b7c0deaff4391827c611cdfed93af41b/notes/support-curvature-four-root-derivative-content-price.md). The exponents and attachment below refer to this exact stock.

## 1. Regular cubic norm and \(S\)-cubeclasses

For any fixed list of early rational cubeclasses take an independent basis, represented as positive cube-free integers \(d_i\) (negative signs are cubes). Pad by two independent primes chosen from a fixed pool of bounded primes \(>3\), with one salt prime included among the \(d_1,\ldots,d_r\) and the other denoted \(e\). The prime \(e\) will index three distinct branch centres. The field
\[
 k_0=\mathbb Q(\omega),\quad
 K=k_0(\sqrt[3]{d_1},\ldots,\sqrt[3]{d_r},\sqrt[3]e),\quad
 \theta=\omega+\sum_i\sqrt[3]{d_i}+\sqrt[3]e,\quad
 F(v)=\operatorname{Norm}_{K/\mathbb Q}(v-\theta),
\]
where \(\omega\) is a primitive cube root of unity, is Galois over \(\mathbb Q\). Independence of the rational classes survives over \(k_0\) by taking the norm of degree two prime to three. The independent Kummer monomials form a basis over \(k_0\); hence all conjugates of \(\theta\) are distinct, including between the two conjugations of \(\omega\) (their constant terms in that basis differ). In particular \(\theta\) is primitive, \(F\) is monic integral irreducible of degree \(2\cdot3^{r+1}\), and its Galois action on roots is regular. All degrees are fixed and all coefficients, discriminants and realized coordinates have polynomial height.

**Claim:** each specified rational cubeclass of \(F_h(A,B)=B^{\deg F}F(A/B)\) leaves only \(L\) rational points \(A/B\) of the stated height. Let \(D\) be its realized cube-free representative, and put \(\ell_\tau=A-B\theta_\tau\). At any prime ideal of \(K\) outside \(D\operatorname{disc}(F)\) (meaning above a rational prime not dividing that integer), primitive \(A,B\) and distinct reduced roots imply at most one vanishing \(\ell_\tau\). Their product is \(D\) times a rational cube. Hence each linear form is a cubeclass with valuation support on the one indicated finite \(S\). The usual \(S\)-unit exact sequence gives at most
\[
                  3^{\,|S|+[K:\mathbb Q]+\dim_{\mathbb F_3}\mathrm{Cl}(K)[3]}
                                                            = M^{o(1)}
\]
classes for each form. The class-group bound follows from [Rosen's cyclic prime-degree genus bound, quoted in Dujella Lemma 4.5](https://arxiv.org/pdf/2312.03655), along the cyclic cubic tower over the fixed Eisenstein field. The class number at that start is one. The rational primes that can ramify are the fixed \(3,e\) and the primes of the \(d_i\)'s. Thus the class 3-rank is bounded by a fixed multiple of their number, and \(|S|\) also is \(O_r(\log M/\log\log M)\). No class-group order bound or height bound for arbitrary \(S\)-unit representatives is needed.

## 2. Three actual branch triples, one conductor that pays the class-group rank

Pick an index \(i\) with maximal number of prime divisors of \(d_i\) outside \(6e\). It has at least one such prime by the fixed salt. For \(j=0,1,2\), choose the three conjugate branches
\[
 \begin{split}
 R_{1,j}&=\omega+\sum_{\nu\ne i}\sqrt[3]{d_\nu} +\sqrt[3]{d_i}+\omega^j\sqrt[3]e,\\
 R_{2,j}&=\omega+\sum_{\nu\ne i}\sqrt[3]{d_\nu} +\omega\sqrt[3]{d_i}+\omega^j\sqrt[3]e,\\
 R_{3,j}&=\omega+\sum_{\nu\ne i}\sqrt[3]{d_\nu} +\sqrt[3]{d_i}+\omega^{j+1}\sqrt[3]e .
 \end{split}
\]
The last salt exponent is cyclic. For a desired \(v=A/B\), the three classes of the products \(\prod_{h=1}^3(A-BR_{h,j})\) therefore form a packet with at most \(L\) possibilities. For each realized packet choose **one common actual bounded-height** rational witness \(A_0/B_0\) of it; take each \(D'_j\) to be its actual product for that triple. This makes the representatives polynomial-height algebraic integers and allows the following simultaneous reduction argument. Choosing three representatives from unrelated witnesses would not justify that argument.

Fix a rational prime \(p\mid d_i,\ p\nmid6e\), and one place above it in \(K\). The relative Kummer extension of \(k_0\) is tame there and its inertia group is cyclic of exponent dividing three, hence exactly order three. If \(a_p=v_p(d_i)\in\{1,2\}\), then \(v_{\mathfrak p}(\sqrt[3]{d_i})=a_p\) with prime-ideal-normalized valuation. The two branches \(R_{1,j},R_{2,j}\) collide at the \(j\)-th centre; the third branch has the distinct \((j+1)\)-st salt centre. The three centres are mutually distinct because \(p\nmid6e\), with all the same remaining terms. If \(B_0\) is nonunit then every \(A_0-B_0R_{h,j}\) is a unit. Otherwise \(\bar A_0/\bar B_0\) belongs to at most one centre, so at least one of the three cyclic pairs of centres avoids it, and the corresponding \(D'_j\) is a unit. Taking one place over each \(p\), there is one of the three fixed curves for the packet with that avoidance on at least a third of the selected rational primes.

The curve for this \(j\) is
\[
                         y^3=(D'_j)^2\prod_{h=1}^3(v-R_{h,j}).        \tag{1}
\]
A desired \(v\) lies there because its product class is \([D'_j]\), \(B^3\) is a cube, and \((D'_j)^2\) is the inverse of the represented class modulo cubes. The square on this twist factor is essential. Write \(r_h=R_{h,j}\), \(\lambda=(r_2-r_1)/(r_2-r_3)\), \(x=(v-r_1)/(v-r_3)\), \(t=x/\lambda\), and \(Y=y(x-1)\). Then
\[
          Y^3=N\,t(t-1),\qquad
          N=(D'_j)^2(r_3-r_1)^2(r_3-r_2)\lambda^2 .
\]
Set \(X'=4NY,\ Z'=4N^2(2t-1)\). Directly \(Z'^2=X'^3+16N^4\), a smooth \(j=0\) elliptic model with a rational point of order three \((0,4N^2)\). The transformations are birational on the affine charts; known exceptional coordinate values cost boundedly. All coefficients, point heights, and denominators are polynomially bounded because the three roots and the actually realized products \(D'_j\) are. Take a polynomial-height rational integer clearing the algebraic denominators (a norm of an integral denominator suffices) to scale to an integral model; this does not change the elliptic curve.

Now at a chosen place where \(D'_j\) is a unit, the two branch differences across distinct centres are units and \(v_{\mathfrak p}(\lambda)=a_p\). Thus
\[
                v_{\mathfrak p}(N)=2a_p\not\equiv0\pmod 3 .
\]
The discriminant of the displayed \(j=0\) model has valuation \(8v_{\mathfrak p}(N)\) at \(p>3\), which is not \(0\bmod12\). Valuations of discriminants of isomorphic Weierstrass models differ by a multiple of \(12\), so good reduction is impossible there. This is a **true conductor contribution** although the \(j\)-invariant itself is constant and integral. The twist cannot erase it on the chosen prime subset. Any other bad primes of the actual twist are counted normally and satisfy its polynomial-height integral model bound.

By maximal \(i\), at least a fixed fraction of the count of moving rational ramification primes is thus paid by the conductor of this one realized curve; fixed \(2,3,e\) are harmless. The salt ensures at least one bad place (a nonempty chosen prime list has some avoiding triple). Therefore \(1+\dim\mathrm{Cl}(K)[3]\ll_r \omega_K(\mathfrak f_E)\). Apply [Dujella Lemma 4.8](https://arxiv.org/pdf/2312.03655) with \(\ell=3\) and \(\omega\in K\) to bound the rank by \(O_r(\omega_K(\mathfrak f_E))\). The integral-model coefficient bound, Petsche height and lattice estimate (Dujella Remark 3.4, Theorem 3.6, Lemma 3.7), and the same optimization as in the linked quadratic note give \(M^{o(1)}\) points of the required height, uniformly over the moving \(K\) and realized twists. Explicitly, if \(L_0=O_r(\log M)\) and \(x=\log N\mathfrak f_E\le L_0\), the exponent is \(O_r((1+x/\log(2+x))\log(C_r L_0/x))=o(L_0)\), splitting at \(x=\sqrt{L_0}\). The torsion factor is bounded in fixed degree or polylogarithmic by two small distinct good residue characteristics. This completes the claimed receiver for all \(L\) packets. It does not apply a fixed-field theorem with an unaccounted growing class-group constant.

## 3. Actual primes and mass

At a good prime, a true root \(F(A/B)=0\bmod q\) yields identity Frobenius in the regular action, and hence complete splitting in \(K\): all desired early rational cubeclasses are cubes mod q **and** \(q\equiv1\bmod3\). Away from a common early polynomial-height bad integer, distinct fixed filters \(F(b_i v)\) have disjoint supports as in the quadratic proof (different nonzero normalized constants and irreducible), and all the q are actual interior congruences of the true \(z\), not independent residue choices for another physical cut. Their degrees are multiples of three, so reduction of the common factor in \(b_i A,B\) changes the homogeneous cubeclass by a cube. For each choose the radical of primes with valuations not divisible by three. A supplied radical has only \(L\) class allocations (exponents one/two and the early bad factors). The receiver and the original four-root content price then remove every radical below \(n^{1+\delta-\epsilon}\) at global cost \(Ln^{5+\delta-\epsilon+2\sigma}\), as long as \(2\sigma<\epsilon\).

This forces arbitrarily many fixed, pairwise coprime interior conductors \(>n^{1+\delta-\epsilon}\) and enough anonymous names for the usual over-height rational reconstruction. The names themselves are still not priced. The fixed rank can be any fixed number; it may not grow with \(n\). This version cannot be identified with an inert \(q\equiv2\bmod3\) Fermat-mode law or used to impose an arbitrary mixture of **both** quadratic and cubic forecasts on the same q without an additional argument about the moving class group.

[Exact regression](../experiments/check_support_variable_rank_moving_cubic_split.js) checks the cubic norm tower, the genuine nonpure \(405/77\) curvature octet, and the same-place three-centre twist valuation.
