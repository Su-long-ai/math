# Complete fixed-horizontal Cayley spectrum at the actual auxiliary prime

This is the exact graph in [the fixed-horizontal bank, §4](https://github.com/Su-long-ai/math/blob/61b1e8287ce596ceb290507b435bdaa29208ca5d/notes/support-fixed-horizontal-phase-isotropic-bank.md), with no requirement that \(q\mid t\). It is **only** the literal horizontal term, not the auxiliary reduction of the old full additive–Mellin word.

**Claim.** For odd prime \(q\ge5\), unit \(h_0\), and
\[
 S(\xi,\chi,\psi)=\sum_{\substack{x,y\ne\pm1\\x+y\ne0}}
 \chi\!\left(\frac{x-1}{x+1}\right)\psi\!\left(\frac{y-1}{y+1}\right)e_q\!\left(\frac{2\xi h_0}{x+y}\right),
\]
all nonconstant frequencies have \(|S|\le 11q\), uniformly in the orders of the multiplicative characters. The constant eigenvalue is \((q-2)(q-3)\).

If \(\xi=0\), take the product of the two independent Mellin sums, then subtract \(y=-x\). The independent sums are \(q-2\) for a principal character and \(-1\) otherwise. On \(y=-x\) the two arguments are reciprocals, so apply the same sum to \(\chi\bar\psi\). This proves the stated degree and the bound in the purely multiplicative modes. If \(\xi\ne0\) and both multiplicative characters are principal, set \(z=x+y\) and count the allowed \(x\)'s: \(q-4\) when \(z\notin\{0,\pm2\}\), \(q-3\) at \(\pm2\). The complete reciprocal sum over \(z\ne0\) is \(-1\), and the error is bounded by 2.

Suppose now \(\xi\ne0\) and at least one multiplicative character is nonprincipal. Put \(B=\mathbb A^1_z-\{0,\pm2\}\). Let \(U\to B\) be the open relative projective line obtained by deleting the five distinct marked sections
\[
 x=1,\quad x=-1,\quad x=z+1,\quad x=z-1,\quad x=\infty.
\]
On \(U\) take the rank-one Kummer sheaf \(\mathcal K\) of the product of the first two factors in \(S\) (with \(y=z-x\)). It is pure of weight zero; its generic geometric fibre has a nontrivial local monodromy, since the marked points are distinct and at least one character is nonprincipal. Thus \(R^0_c=R^2_c=0\), and the rank of \(\mathcal V=R^1_c(U/B,\mathcal K)\) is 3 by Grothendieck–Ogg–Shafarevich on the 5-punctured line. Lissity follows for the smooth family of marked lines with disjoint sections and Kummer local system (the tame smooth-pair base change theorem, [SGA 7, XIII, §2.1](https://grothendiecksga.com/read/sga7/en/13-2.html)). By [Deligne, Weil II, 3.3.1](https://archive.numdam.org/item/PMIHES_1980__52__137_0/) its weights are at most 1.

**Tameness of the direct image at every boundary.** At \(z=0,2,-2\), the colliding section pairs are transverse. Blow up each collision of sections at a smooth point of the reduced special fibre; the strict sections are disjoint and meet smooth points of the new reduced nodal fibre. At \(z=\infty\), let \(t=1/z\), \(s=1/x\). The three colliding sections are \(s=0\) and \(s=t/(1\pm t)\); blow up \(s=t=0\), then \(s/t=1,\ t=0\). The two latter sections separate at the second blowup because \(q\ne2\); all marked sections again meet distinct smooth points in a reduced nodal fibre. The fixed finite \(x=\pm1\) sections already meet smooth, distinct points.

Here the Kummer sheaf is a character component of a cyclic cover of order prime to \(q\) (choose a common generating multiplicative character; pass to a connected component if needed). Its smooth compactification over the local generic fibre has branch locus among the marked sections. The normalization over each of the indicated semistable models is tame in codimension one, since the Galois group order is prime to \(q\). Thus [Helminck, *A generalization of the Newton–Puiseux algorithm for coverings of semistable models*, Theorem 1.1](https://arxiv.org/pdf/2007.09449#page=1) gives semistable reduction of the covering curve after a tame extension, over the complete strictly local base. The resulting wild inertia action on the cohomology of the proper cover is trivial by the semistable nearby-cycle theorem ([SGA 7, I, §3](https://grothendiecksga.com/read/sga7/en/1-3.html)). It is also trivial on the removed finite set: each rational marked branch or unramified point downstairs has geometric preimages permuted through a subgroup of the prime-to-\(q\) deck group (or, equivalently, over the tame local Kummer extension). The compact-support localization sequence then gives trivial wild inertia on \(H_c^1\) of the open cover: on an extension of trivial \(\ell\)-adic wild-inertia modules the pro-\(q\) group cannot have a nontrivial unipotent image for \(\ell\ne q\). This proves tameness of the character summand \(\mathcal V\) at all four claimed punctures. No arbitrary tame morphism pushforward assertion is being used.

The Artin–Schreier twist \(\mathcal A=\mathcal L_{e_q}(2\xi h_0/z)\) is pure of weight zero, wild of break 1 at \(z=0\), and unramified at the three other punctures. Consequently \(\mathcal V\otimes\mathcal A\) has no wild inertia coinvariants at 0, hence no geometric coinvariants and \(H_c^2(B,\mathcal V\otimes\mathcal A)=0\). Its only Swan term is 3 at 0. The Euler characteristic formula gives \(H_c^1\) of dimension \(3(4-2)+3=9\), all weights at most 2 by Weil II. The relative trace formula and the outer trace formula bound the contribution from \(z\notin\{0,\pm2\}\) by \(9q\). The two fibres \(z=\pm2\), evaluated as literal original finite sums, each cost at most \(q\). This proves the bound without any uniformity dependence on the degrees of the cyclic covers.

For genuine row weights, let \(w_q(c)\) be the pushforward of the **same** eligible positive weights to \(c=(g,j,k)\in\mathbb F_q^+\times(\mathbb F_q^\times)^2\). Fourier diagonalization and Plancherel give
\[
 \left| \sum_{\text{actual pairs: }{\cal H}_{\rm hor}\equiv h_0\bmod q}
               w_Ew_F
 -\frac{(q-2)(q-3)}{q(q-1)^2}\left(\sum_c w_q(c)\right)^2\right|
 \le 11q\sum_c w_q(c)^2,
\]
with the unit and \(\Delta j,\Delta k\) restrictions of the Cayley graph already included. This gives a positive local supply if the effective residue support is much larger than \(q^2\). It is not an upper bound on the true residue clone sum on a sparse roster. In particular using distinct exact rows does not by itself give this effective support. The real prime-bank positive lower still lacks the full triple clone estimate or an independent supplier. If desired, one may preassign a single polynomial-height integer \(h_0\) strictly exceeding the exact height bound for \(|{\cal H}_{\rm hor}|\): the exact equality branch is then empty and only \(O(1)\) polynomial-scale bank primes lose the unit condition, but the clone/diagonal issue remains.

## A full mixed-word obstruction on a true single isotropic cell

The actual full old additive checkerboard is
\[
 {\mathfrak H}={\cal H}_{\rm hor}+t\frac{k}{k-j}+t\frac r{s-r}
\]
([literal four-edge formula](https://github.com/Su-long-ai/math/blob/4274097de0cd3c1d445f2112aa7b50444ea34853/notes/original-two-phase-poles-or-square-matching-product.md)). The second and third terms are genuine unary terms, respectively in the source and target. Their unit gaps can be pre-masked rowwise. Thus the measured matrix \(e_q(\xi{\mathfrak H})\chi(\nu)\) is exactly gauge-equivalent to the one with \({\cal H}_{\rm hor}\), at any \(q\) where the same literal full word is defined. This does not say the full literal **value** is fixed when the horizontal value is fixed, and supplies no positivity for \(\chi(\nu)\).

The distinction is real even with one isotropic cell and four original words on the **same prime**. For pure cubes let \(t=p=1223\) on the four original rows
\[
 E_1=(1,9;25,26),\quad E_2=(82,76;193,192),\quad
 F_1=(83,85;42,49),\quad F_2=(187,223;142,195).
\]
All sixteen roots are private. Their signed raw and cube-score dictionaries are injective modulo the original prime \(p\), on these roots (indeed on every signed root drawn from \([1,350]\)). Use \(q=11\nmid t\), the same preassigned \(h_0=5\), and \(\lambda=6\). All four rows have keys \((g-\lambda j,\ jk-h_0k/\lambda)=(2,7)\) modulo \(q\). All four cross edges have live gap and actual full Mellin factors, and \({\cal H}_{\rm hor}=5\bmod11\), but none has exact horizontal value 5. Using the literal original \(\phi\) factors, not a replacement port, the matrices on this actual rectangle are
\[
 {\mathfrak H}\bmod11=\begin{pmatrix}3&1\\1&10\end{pmatrix},
 \qquad
 \nu\bmod11=\begin{pmatrix}4&7\\7&2\end{pmatrix}.
\]
The first is 5 plus known two unary terms; the second has holonomy \(4\cdot2/(7\cdot7)=6\bmod11\), a nonsquare. Thus even the quadratic Mellin sign cannot be made constant by two endpoint gauges on this actual fixed horizontal cell. The same four complete words are also live at \(p=1223\). This refutes a universal mixed unary reduction, not a sparse mixed lower bound ruling out other types of weighted support. The auxiliary prime need not be globally raw/score-injective at its small scale and no such property is asserted.

The [BigInt tests](../experiments/support-fixed-horizontal-phase-isotropic-bank.js) check the literal raw four-factor quotients at both primes, exact original level and private roots, units, both shared cell coordinates, and the nonsquare holonomy.
