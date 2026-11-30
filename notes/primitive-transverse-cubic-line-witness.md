# An all-long primitive cubic line, with sparse physical/AP score coverage

This is an exact family for \(P(X)=X^3\). It satisfies the [public predicate](exact-cubic-cut-and-complement.md), all ordinary gaps between the eight roots are long, and the cubic scores of **all 16 crossing chords** are pairwise primitive up to absolute fixed factors. The displayed family meets each globally selected squarefree-step progression of \(O(M^2)\) terms in only \(M^{o(1)}\) common levels. Its contribution is only \(\Theta(n)\), and it has explicit additional ordinary and scalar linear relations. It is not a counterexample to the bulk target, to an extremal mass statement, or to a selector allowed to use its actual exposed roots.

## 1. An exact line with eight genuinely different leading roots

Set
\[
 (S_1,S_2,S_3,S_4)=(2,16,9,15),\qquad D=250,\qquad
 (H_1,H_2,H_3,H_4)=(-68,164,-129,139).
\]
Write \(\epsilon=(1,1,-1,-1)\) and
\[
 X_{i,\pm}(t)=(DS_i\pm H_i)t\pm2H_i .
\]
Take the roots of groups \(1,2\) on the positive side, and of groups \(3,4\) on the negative side. The two exact identities \(\sum_i\epsilon_i S_i^3=0\) and \(\sum_i\epsilon_i S_iH_i^2=0\) give
\[
 \sum_i\epsilon_i(X_{i,+}^3+X_{i,-}^3)
 =2D^3t^3\sum_i\epsilon_iS_i^3+
   6Dt(t+2)^2\sum_i\epsilon_iS_iH_i^2=0.
\]
For a derivation of the second identity, \(S\) is an isotropic vector for \(Q(v)=\sum\epsilon_i S_i v_i^2\), and the \(Q\)-orthogonal reflection of \(S\) in \(w=(1,2,3,2)\) is \((-68,164,-129,139)/25\). Use one tenth of this as \(H/D\). All eight leading slopes
\[
            (432,568,4164,3836;\ 2121,2379,3889,3611)
\]
are distinct and positive. For \(t\asymp X\) and \(M\asymp X\), all roots are in \([1,M]\) after fixing the ambient constant; every ordinary gap, including on the same side of the equation, is \(\asymp M\). Likewise all pairwise differences of individual actual cube values are \(\asymp M^3\).

The [exact standard-library certificate](../experiments/primitive_transverse_cubic_family.py) verifies the following finite algebra statements.

* For each power \(1,2,3\) and each subset size \(1,2,3\), the sums of leading powers of distinct subsets of that size are different, even without restricting to subsets on opposite sides. For size four the only repetition is the displayed two sides for cubes. Hence there are no other equal two- or three-root ordinary, square or scalar sums for all sufficiently large \(t\).
* More strongly, for each of the three powers no nonzero coefficient vector in \(\{0,1,-1\}^8\) supported on at most six slots gives an identically zero polynomial. Thus any equalities of signed pair or triple sums of the respective powers on disjoint roots occur only at finitely many \(t\). The whole ordinary and square defects are \(-3000t\) and \(-5758884t^2-35536t-35536\), respectively.
* For each of the \(24\) cross-sign matchings, the four oriented chord scores have distinct cubic leading coefficients, and every nonempty proper subtotalling of those four scores has nonzero cubic leading coefficient. Thus those chord scores, their pairwise differences, and their proper subtotals are all \(\asymp M^3\) in absolute value. In particular every actual \(2+2\) re-split gives a nonzero cubic common level after reversing the other block.
* All \(120\) pairwise resultants of the \(16\) cubic crossing-chord polynomials are nonzero. Hence each pair of distinct crossing scores has integer gcd dividing a fixed nonzero integer. The standard resultant identity follows from the adjugate of the Sylvester matrix, and the checker additionally verifies this divisibility at sample integers. The crossing **length** polynomials also have distinct zeroes, so the same bounded-gcd statement holds for them. Consequently the two nonzero resultants in every complementary \(2+2\) re-split have bounded gcd and reduced cofactors of size \(\asymp M^4\); no crossing length from one block divides the partner resultant for sufficiently large \(t\).

For the actual public distinguished triple, order the positive roots by the displayed convention, with \(X_{1,+},X_{1,-},X_{2,+}\) first. Their cube sum is \(4\bmod 7\) at \(t\equiv3\bmod7\), and \(3\bmod7\) at \(t\equiv5\bmod7\). Neither is a cube residue. This excludes a representation by **any** integer root, not merely by an element of the displayed actual set. With distinctness and the ordinary/square checks above, every sufficiently large \(t\) in either class meets all actual public arithmetic exclusions. The stronger moment identities checked above are not additional conditions in the public task.

## 2. Optional simultaneous triple and matching power-class separation

There is also a single fixed progression \(t\equiv t_*\pmod{Q_*}\) on which all the following hold for sufficiently large \(t\):

1. Every signed score of three distinct displayed roots is a noncube, for any signs.
2. The products \((x+y)(x+z)(y+z)\) formed from any two disjoint triples of signed displayed roots have different classes in \(\mathbb{Q}^{\times}/\mathbb{Q}^{\times3}\).
3. In every complementary \(2+2\) re-split, the absolute block resultants have different square classes and different cube classes. The same is true for the products of two complementary crossing gaps, independently choosing either crossing matching in each block.

Here is the finite constructive certificate, without assuming that a non-power polynomial must avoid powers at every parameter. The signed triple score cubics are individually squarefree as polynomials, checked by an exact Euclidean algorithm. For signed pair labels, the only proportional affine factors between distinct choices, up to simultaneous sign, are the four within-group sums of factor \(t\) and the four within-group differences of factor \(t+2\). In particular every signed triple has two intergroup factors of multiplicity one. Each such factor belongs only to its signed pair, so it cannot occur in the disjoint partner triple. Likewise all factors in comparisons of two disjoint crossing-gap products are distinct. This checks that none of the stated comparison ratios is identically a power in \(\mathbb Q(t)\).

To pass to **actual integer values simultaneously**, the checker lists the \(224\) signed triple scores up to global sign, the \(4480\) ordered-sign disjoint-triple comparison patterns up to swapping the two triples, and \(180\) absolute resultant or matching-product square/cube tests over \(18\) complementary re-splits. For each test, in deterministic order it chooses a new prime \(p\equiv1\bmod3\) and a parameter residue where its nonzero value is not a cube (respectively is not a square in the square tests). For a ratio \(u/v\) reduce \(u v^{m-1}\) and test \(v\ne0\) by requiring the reduced product to be nonzero. In the absolute-value tests the eventual signs are fixed by the leading slopes and incorporated in this reduction. Euler's criterion detects the non-power at the chosen prime. The implemented finite search only uses primes below \(200000\), and succeeds with largest chosen prime \(102259\). Together with \(t\equiv3\bmod7\), the exact Chinese remainder theorem gives the promised fixed progression (its modulus has \(73459\) bits). The script checks the resulting parameter against every imposed residue. There is no probabilistic or density assertion in this certificate; it gives just one fixed infinite progression.

## 3. A globally chosen rank-one level cover still misses most displayed tuples

Either take \(t\equiv3\bmod7\) alone or use the fixed refined progression in §2, and denote its fixed modulus by \(Q\). Let \(X\) tend to infinity through positive integers, choose \(t_0\in[X,X+Q)\) in the progression, and put
\[
  B=\lfloor\sqrt X\rfloor,\qquad
  t_j=t_0+Q(Bj+j^2),\qquad
  1\le j\le N=\left\lfloor\frac{\sqrt X}{10Q}\right\rfloor .
\]
These are distinct accepted parameters in \([X,2X]\) for large \(X\). Let \(A\) be the union of their displayed roots and use \(M=10000X\). One fixed coordinate is injective in \(j\), so \(N\le n=|A|\le8N\), in particular \(n\asymp\sqrt M\) with fixed constants. The public density gate \(n>M^{\varepsilon/3}\) holds for any fixed \(0<\varepsilon<3/2\) at sufficiently large \(X\).

Fix any genuine \(2+2\) re-split and its exact common level polynomial \(\ell(t)\). Each selected level \(\ell(t_j)\) is distinct for large \(X\), with successive differences of magnitude \(\gg M^{5/2}\) by its nonzero cubic leading coefficient. Consider **any** integer progression of \(O(M^2)\) terms with squarefree step \(q>0\), including one chosen from the entire input after it has been formed.

* If \(q\le\sqrt M\), its physical span is \(O(qM^2)\), so the spacing allows only \(O(1+q/\sqrt M)=O(1)\) hits.
* If \(q>\sqrt M\), a hit requires \(\ell(t_j)-b\equiv0\bmod q\) for its initial residue \(b\). This is an integer sextic in \(j\) with fixed nonzero leading coefficient \(Q^3\operatorname{lc}(\ell)\), independent of \(X\), \(b\), and \(q\). Remove the primes dividing that fixed coefficient; the remaining squarefree pitch \(q'\) is \(\gg q\) with a fixed constant. There are at most \(6^{\omega(q)}\) residue classes for \(j\bmod q'\), by reduction modulo each prime and CRT. Since \(N\asymp\sqrt M\), this gives \(O_\eta(M^\eta)\) hits. If \(q\) exceeds the entire displayed level span \(O(M^3)\), there is at most one hit directly, so no height assumption on the progression beyond this simple reduction is needed.

The same bound holds if one allows all the finitely many re-splits at once. Thus any global cover of the exhibited \(\Theta(n)\) tuples by such progressions needs \(nM^{-o(1)}\) components. This is compatible with the [absolute target-scale cut for each one of those progressions](fixed-score-progression-square-mean.md): the total contribution from this prescribed line on the chosen \(A\) is only \(\Theta(n)\), even allowing all slot permutations. For the upper bound on the line contribution, any occurring parameter determines one distinct genuine coordinate of \(A\), so there are at most \(n\) such parameters. Other unrelated tuples in this \(A\) are not counted or bounded by this construction.

## 4. What is not transverse

The within-group ordinary pair sums are always \(2DS_i t\), and the within-group ordinary gaps are \(2H_i(t+2)\). These proportionalities cannot be removed by a different choice of \(H\) within the same symmetric ansatz. They give optional marked ordinary-label cuts even though none of the relevant **equalities** required for a public exclusion holds. Also a fixed nonconstant scalar linear form chosen from the family itself annihilates it: with group weights \(c=(42336,783,4864,0)\),
\[
 \sum_i\epsilon_i c_i(X_{i,+}^3+X_{i,-}^3)=0 .
\]
This is checked by the same two linear conditions on the group weights in §1. Thus the example does **not** survive every input-adapted application of the [Fejér linear-score transversality cut](extremal-affine-long-primitive-reduction.md#positive-kernel-transfer-for-all-extra-linear-score-forms). An exposed actual coordinate of this isolated line also determines \(t\), so it cannot be used to obstruct a predictor based on exposed roots.

A distinct genericity observation is valid for a **finite list prescribed before choosing the line**. Keep these \(S_i\) and vary rational \(h=H/D\) on \(\sum\epsilon_i S_i h_i^2=0\) with \(|h_i|<S_i\). The possible leading signed scalar form with slot coefficients \(c_{i,\pm}\) is
\[
 \sum_i\epsilon_i\bigl(c_{i,+}(S_i+h_i)^3+
                        c_{i,-}(S_i-h_i)^3\bigr).
\]
If it vanishes identically on the quadric, changing the sign of \(h_i\) forces \(c_{i,+}=c_{i,-}\) for each \(i\). Then its quadratic part must be a multiple of the defining irreducible quadratic form, forcing all four resulting pair coefficients equal. Hence no particular nonconstant form is imposed as a leading-order identity throughout this class of lines. Rational points are Zariski dense by parametrizing from \(S\) and rescaling into the required positive-root ranges. Finitely many given nonconstant forms can therefore be avoided in that generic sense. This does not imply one line avoids all possible forms, and it is not a statement about their distribution in an extremizing input.
