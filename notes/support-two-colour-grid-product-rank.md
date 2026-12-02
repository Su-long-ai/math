# Two-colour score grids: a forest obstruction and a full resultant-cycle gate

This continues [the two-colour true trace](support-weighted-two-colour-trace.md) and [the composite score sieve](support-composite-corner-ideal-sieve.md). The statements distinguish actual integer tuples, algebraic elimination, and finite residue phenomena. In particular no hypothesis below forces a short menu of physical resultant labels on the extracted excessive corpus.

## 1. The coherent physical grid and repeats

Use site scores
\[
 \begin{array}{ccc}
 a&b_1&b_2\\
 c_1&d_{11}&d_{21}\\
 c_2&d_{12}&d_{22}
 \end{array},\qquad d_{ij}=b_i+c_j-a.
\]
A site is one actual oriented chord with that score. A separate lift for each of four cells is not yet a coherent physical grid: the common sites may have incompatible endpoint choices across cells. On the actual input, each nonzero score has \(D=n^{o(1)}\) possible lifts. Before extracting the link graphs one may independently choose one actual chord representative per score; an occurrence with distinct score slots survives with probability at least \(D^{-4}\). It follows by expectation that one can make this choice globally at subpower cost before taking common links. Score coincidences causing a trivial rectangle have the usual divisor-thin fourth-scale count. If desired, before this step one can randomly divide actual root labels into oriented head/tail roles and retain only consistently oriented chords, preserving a constant fraction of physical records with different endpoints in each cell. This does not exclude sharing the same tail in different cells.

An actual repeated root **within a single cell** is paid before the extraction: fix the repeated root and the two slots, leaving six factors, and bound the corresponding Fourier coefficient by \(\int |S|^6\ll n^{4+o(1)}\). There are \(n\) choices of the root, giving \(n^{5+o(1)}\), regardless of those signs. A root shared only across cells does not fit this argument. In fact in the exact pure-cube integer grid
\[
 \begin{array}{ccc}
 (27,21)&(27,3)&(75,69)\\
 (7,1)&(26,20)&(71,65)\\
 (87,81)&(90,84)&(111,105)
 \end{array}
\]
take the top right site as \(a\), and use the bottom two right sites as \(c_j\). The nine scores are distinct and form an additive grid, while the first two top chords share their **same-oriented** endpoint \(27\). Each of the four actual anchored cells has eight distinct positive roots. This exact witness is not claimed to obey the two large-prime/frozen hypotheses and does not challenge the target moment.

This does not obstruct a separate arithmetic half-grid/large-fan disjointness argument using actual chord labels. Edge density alone does not settle the repeated-tail issue. Abstractly, blow up the vertices of an \(n\)-by-\(n\) \(C_4\)-free incidence graph of order \(n^{3/2}\) by \(n\) copies, the copies marked as having a shared physical-endpoint label. This produces \(n^{7/2}\) edges on \(n^2\)-by-\(n^2\) vertices, yet every \(K_{2,2}\) uses a repeated label on some side. This is not an arithmetic score construction; it explains why excluding repeated labels needs an essentially physical argument rather than the abstract density threshold.

## 2. A forest of fixed gap products creates no independent score equation

For oriented chords \(u=(x_u,y_u)\), \(v=(x_v,y_v)\) define
\[
 K_{uv}=(x_u-y_u)(x_u-x_v)(y_v-y_u)(y_v-x_v).
\]
This is the four-gap product for the actual block whose positive roots are \((x_u,y_v)\) and negative roots \((y_u,x_v)\); it is unchanged by swapping the two chord sites. The six horizontal edge labels are \(K_{a,b_i}\) and \(K_{c_j,d_{ij}}\). The vertical edges likewise label the actual switched blocks, not new physical endpoint slots.

For a nonzero score \(s\) and monic depressed cubic, the chord curve \(P(x)-P(y)=s\) over an algebraic closure is geometrically irreducible. For any two nonzero scores with nonzero sum, and for each fixed nonzero \(K\), [the actual chord-product fibre](support-offdiagonal-resultant-score-gate.md#1-even-two-prescribed-unequal-resultants-do-not-impose-an-ambient-score-equation) has a positive-dimensional component with each pair of represented roots physically separated. Fixing any one actual root value in a specified slot leaves only boundedly many possibilities in this fibre, by the two plane cubics and Bézout. In particular a positive-dimensional component is dominant and generically finite over **both** chord curves. After excluding a fixed finite set of forbidden roots, this remains true: only finitely many points of the component have one of those roots in a specified slot.

For any forest of such edge equations, this gives a coherent assignment by induction from the leaves: possible chord choices at the parent contain a cofinite set since each edge relation dominates it and excluding finitely many forbidden choices of child removes only finitely many parent choices. This applies to a fixed finite forbidden set throughout, not automatically to coincidences of labels on unrelated vertices inside a single tree. For the **six horizontal labels in the grid**, the forest is three independent three-node stars. One star at a time can avoid any already chosen endpoint from another star. Within a star every prescribed edge has four distinct endpoints; two leaves in the same star do not appear together in a cell. Thus all four cells can have eight distinct endpoints even after prescribing **arbitrary nonzero values of all six horizontal products**, for the open set of five freely chosen scores satisfying the nonvanishing conditions. This is a char-zero ambient algebraic assertion, not an assertion of integer realizability at arbitrary chosen values. It proves the absence of an additional score eliminant under these constraints. The same reasoning works for the six vertical labels alone; leaving the other colour's \(K\)'s unconstrained adds no condition.

## 3. All physical cycles together have independent product labels

Now include both horizontal and vertical edge sets (exactly twelve edge labels). First impose the **double native score plane** \(b_1=b_2=a\) on the ambient grid, so the three scores in any one displayed row coincide. The three row scores \(a,c_1,c_2\) and the nine chord-family coordinates give a variety of dimension twelve. The map to all twelve \(K\)'s is dominant on this plane. In fact it already has full Jacobian rank at an explicit residue point.

Use \(P(X)=X^3\) for the rank verification. Over \(\mathbb F_{97}\) take row scores \(3,7,11\) and the nine residue chords in row-major order
\[
 (71,91),(69,43),(93,59),\quad
 (86,57),(26,31),(89,17),\quad
 (37,2),(81,4),(34,70).
\]
All 18 roots are distinct, all first endpoints are nonzero, and all twelve \(K\)'s are units. Order the six horizontal edges as the two consecutive choices from the row's first vertex to its other two, row by row; order the six vertical edges similarly, column by column. Then the product values are
\[
 35,25,\ 4,88,\ 92,87,\quad 47,86,\ 44,84,\ 81,43.
\]
In score-plus-physical coordinates, differentiate \(x_v^3-y_v^3=s_v\) to obtain
\(dx_v=(ds_v+3y_v^2\,dy_v)/(3x_v^2)\).
Differentiating the four factors for each \(K\) gives a \(12\)-by-\(12\) matrix, columns \(da,dc_1,dc_2,dy_1,\ldots,dy_9\). Its determinant is \(87\bmod97\). The nine internal columns alone have rank nine. These computations are exactly replayable by the linked regression, without using numerical derivatives. The fixture tests algebraic rank at coinciding *residue scores*, not literal equality of integer scores or an overfull grid of original records.

For the characteristic-zero deduction, the integral coordinate ring defined by the nine monic equations \(x_v^3=y_v^3+s_v\) is free over the polynomial ring in the three row scores and nine \(y_v\)'s, with \(x_v\)-exponents less than three as basis. Thus the cleared nonzero minor modulo 97 cannot be identically zero over \(\mathbb Q\). On the nonzero-score base, the generic chord curves are absolutely irreducible, their product is geometrically integral, and this monic flat model has no component supported over an exceptional score locus. Over characteristic zero, the full differential rank implies algebraic independence of the twelve edge products. It also implies independence on the less restricted single-native score plane \(b_1=a\), or on the full rectangle score variety, since any relation there would restrict to the double-native plane.

For a general \(\kappa\) in \(P(X)=X^3+\kappa X\), the same monic model with parameter \(\kappa\) has a nonzero cleared minor because it has the above specialization at \(\kappa=0\). Consequently it has a nonzero specialization at some nonzero \(\kappa\) in characteristic zero. All nonzero \(\kappa\)'s in an algebraic closure are equivalent by scaling \(X\), which scales scores and products by nonzero third and fourth powers respectively. The rank and independence therefore hold for every characteristic-zero \(\kappa\); the specific modulo-97 witness just verifies the pure case, not every nonzero field parameter or every supplied product label.

## 4. A conditional gate for one original cell, with no need to pin the neighbouring scores

On the **single native plane** \(b_1=a\), the score base has four free variables; \(d_{1j}=c_j\) and \(d_{2j}=b_2+c_j-a\). The ground model is finite free over **13 parameters** (four scores and nine \(y_v\)'s). Accordingly there is a nonzero bounded-degree polynomial
\[
           H(\mathbf K,a,c_1),\qquad \mathbf K=(K_{uv})_{\text{all 12 edges}},
\]
vanishing on that plane's physical model. This does not require fixing the scores \(b_2,c_2\). One effective argument is to take the monomials of total degree \(\le L\) in these 14 expressions (the 12 products and \(a,c_1\)), reduce each \(x_v\) by its monic cubic, and compare the number \(\asymp L^{14}\) of columns against the \(O(L^{13})\) basis-polynomial coefficient positions; the degrees in the model are fixed. A sufficiently large **fixed** \(L\) supplies a nonzero rational dependence, of polynomial coefficient height by bounded-size linear algebra whenever \(\kappa\) has polynomial height. Since the 12 products themselves are independent, the relation must depend on at least one of \(a,c_1\). In the same way on the double-native plane there is an effective \(H(\mathbf K,a)\) involving \(a\); but this stronger specialisation is not needed to pay the first cell.

Suppose now that an actual marked grid has \(s\mid a-b_1\) for a modulus \(s\ge n^\gamma\), and that the twelve physical products modulo \(s\) belong to a prescribed subpower menu of vectors \(\boldsymbol\tau\), independent of the individual tuple. Retain entries with \(H(\boldsymbol\tau,a,c_1)\) nonzero as a polynomial and require all fixed coefficient-clearance factors to be units modulo \(s\). Evaluating the polynomial identity for the native plane on the actual residue data gives \(H(\boldsymbol\tau,a,c_1)\equiv0\bmod s\). Its primitive numerator does not depend on \(b_1\) and cannot be divisible by \(a-b_1\). Thus the [composite corner sieve](support-composite-corner-ideal-sieve.md) pays the **original first cell** whenever it admits such an extension; one does not sum multiplicities over extensions or use an unlicensed adaptive menu for neighbour scores. Depression rescales the relevant inputs by fixed nonzero factors, which must also be units in this use. The second row's own prime label need not equal the first one's, because only the first native plane was imposed.

The gate is conditional. The observed four true records provide all physical product **values**, but not a bounded menu for those values as a function of the original two-colour extraction. Dominance means the generic specialisations are nonzero; it says nothing about an actual prescribed vector falling inside the common zero locus of the eliminant's coefficients. Nor does it give a uniform bound on every exceptional twelve-product fibre. In particular the six actual native labels alone, even perfectly forecast, cannot produce this gate by themselves, by §2.

[Regression](../experiments/check_support_two_colour_grid_product_rank.js): run with Node.js. It verifies the determinant \(87\bmod97\), the physical internal rank, and the unrelated integer grid with 17 distinct endpoints and per-cell eight-root separation. The generic rank theorem, forest obstruction, and conditional composite argument are justified above rather than inferred from integer sampling. The unrestricted scalar eighth remains **OPEN**.
