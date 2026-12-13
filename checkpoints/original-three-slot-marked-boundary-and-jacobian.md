# Three physical coordinates at a native mark, and three genuine readings at a second prime

**Status: proved above the \(11/2\) threshold; not a global eighth-moment upper.** The two-coordinate dispersion of [marked crossing / Walsh](original-marked-crossing-walsh.md) holds for every excess. Here we get **three** coordinates in the larger-excess regime. An old mark may still be the pair on the other two blocks in any allowed orientation. At the new prime there is no second mark imposed. We also obtain three independent finite-field secant parameters simultaneously, even with source-adaptive tests. A second prime is not a replacement for a specified old prime.

## 1. Claims and conventions

Let \(f(X)=aX^3+bX^2+cX+e\) be fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z,\ n=|A|,\ M\le n^{C_0},\ L=n^{o(1)}\). Assume
\[
 T=T_8=\int_0^1\Big|\sum_{x\in A}e^{2\pi i\theta f(x)}\Big|^8d\theta
       \ge n^{5+\delta},\qquad 1/2<\delta\le1.
\]
For the physical estimates use ordered \(P\in A^4\), with any fixed signs \(\epsilon_j=\pm1\). Let \(H=\sum\epsilon_j f(P_j)\) be the true integer score, \(r_H\) its multiplicity. Mark by \(t(P)=\epsilon_1 f(P_1)+\epsilon_2 f(P_2)\), permuting the slots as desired. Write \(i=(H,t\bmod p)\), \(m_i=\#i\); \(\sum_H r_H^2=T\) with these signs too. Take \(p\asymp n^\beta\) prime, fixed \(0<\beta<1+\delta\); dyads have endpoints \(n^\beta,2n^\beta\). Put
\[
 \rho=\min(2\delta-1,1+\delta-\beta),\quad
 K=\lfloor n^{\rho/64}\rfloor,\quad D=\lfloor n^{\rho/512}\rfloor .
\]
Use **any three distinct slots** \(\pi(P)\). At each \(p,i\) choose a nonzero polynomial of degree \(\le D\) on those three physical coordinates, with arbitrary real or complex coefficients and no height condition. Write \(b_i\) for its number of hits. Then
\[
 \boxed{\displaystyle
       \sum_{p}\sum_i m_i b_i\ \le\ L T n^{-\rho/512}.}                \tag{1}
\]
Each polynomial may see its entire actual old cell. This is a bound at **unweighted** square multiplicity, not just with the clipping factor \(\lambda_i\).

For a second prime \(q\asymp Q=n^\gamma\), \(0<\gamma\le\rho/512\), and fixed \(0<\eta<1\), mark owners of cell \(i\) in any residue of \(\pi\) having more than \(m_i q^{-3+\eta}\) owners. Write \(b_i(q)\) for the number so marked. Then
\[
 \boxed{\displaystyle
       \mathbb E_q\sum_p\sum_i m_i b_i(q)
       \ \le\ L T\big(n^{-\rho/512}+Q^{-\eta/3}\big).}             \tag{2}
\]
In particular for almost all old \(p\), then almost all new \(q\), the trimmed cost is \(\le L(T/p)Q^{-\eta/3}\) and \(\sum_i m_i^2\le LT/p\), simultaneously for all the bounded list of signs, slots and marks. This is smoothness after deletion, not the full collision estimate.

For the secant conclusion take the **four-positive** orientation, and use \(X_j=3aP_j+b,\ Y_j=3aP'_j+b\) for owners in the same old cell. Take \(0<\eta\le3/4\) for (3). Given \(P,p,q\) choose any list of \(J\) triples of residues for the three true secant parameters in any three distinct orientations among the four independent binary swaps. The number of actual old marked pairs hitting the list, even charging all undefined readings as hits, is
\[
                 \ll L(T/p)\big(Q^{-\eta/3}+J q^{-3+\eta}\big) .      \tag{3}
\]
This applies on the same typical sets as (2) with a further negligible exclusion of primes. It includes integer lifts with multiplicity and does not assume a polynomial model for the lists. No theorem is claimed for a fourth independent parameter.

## 2. Pay one entire partition boundary per true total

For arbitrary nonzero \(G_H\) of degree \(\le K\) on three slots we first prove
\[
        \sum_H r_H\#\{P\text{ of level }H:G_H(\pi(P))=0\}
                     \le L T n^{-\rho/8}.                            \tag{4}
\]
One may exclude a fixed finite initial tail exception and all physical repeated roots in the octets at cost \(O_f(T^{7/8}+n\int |F|^6)\le L(T^{7/8}+n^2\sqrt T)\), by the fixed-slot and repeated-slot Fourier bounds. Here \(F\) is the cubic sum. Indeed \(\int|F|^4\le Ln^2\) by the nonzero binary-difference divisor bound and fixed degree for zero. After the deletion \(f\) is injective; every allowed signed binary score has \(\le L\) representations: use the true difference factor, or the nonzero sum factor in depressed coordinates on a common-sign tail. Also \(r_H\le\int |F|^4\le Ln^2\) for arbitrary signs.

Ignore totals with \(r_H<n^{1+\delta-\rho/4}\) at cost at most \(n^{5+\delta-\rho/4}\). At one remaining dyad \(R\le r_H<2R\), there are \(B\le T/R^2\) levels. Write the plotted slots as \(x,y,z\), the last one as \(w\), retaining their signs. For each \(H\), the slice \(G_H(x,\cdot,\cdot)\) is identically zero for at most \(K\) choices of \(x\), by one nonzero coefficient polynomial. Each such slice costs at most \(Ln\) owners by fixing \(y\) and using the remaining binary equation. Thus all identically zero slices cost \(\le L K n T/R\) with the weight inserted.

For fixed \(x\) in the other slices we can in fact allow **an arbitrary plane curve per \((H,x)\)**. Color the grid points \((y,z)\) so that their signed binary scores are distinct within a color, with at most \(L\) colors by the divisor bound. In one color, on the curve labeled \(H\) mark a point only if it has a true completion \(w\). This completion is unique. Two distinct points co-marked on one label determine a nonzero difference of the two missing \(f(w)\)'s, hence at most \(L\) possible labels \(H\). This is not a two-point bound for ordinary incidences without the completion condition.

Apply the marked crossing drawing of [§2 of the two-coordinate proof](original-marked-crossing-walsh.md#2-crossings-with-repeated-physical-curves-the-mark-need-not-be-on-the-projected-roots), with the following parameters. There are at most \(n^2\) vertices, \(\le KB\) component labels after factoring and assigning each mark to just one factor, and \(\le L\) copies of an edge by the preceding two-point bound. Arc cuts, conjugate intersections for nonreal factors and singleton lists lose \(O(K^4 B)\) marks. For a repeated physical factor \(E\) with \(b_E\) labels, let \(k_\ell\ge2\) count the retained marks on a label. Then
\[
           \sum_{\ell\text{ on }E} k_\ell^2
              \le L |E\cap A^2|^2\le L K^2 n^2.
\]
Indeed every ordered distinct pair is co-marked at most \(L\) times, including nonadjacent marks. The displaced-arc crossing count from that proof is
\[
 O\left(K^3(KB)^2+K\sum_E b_E\sum_{\ell\text{ on }E}k_\ell\right)
                  \le L K^5(B^2+n^2B).
\]
The second term charges only marked detours on repeated factors, not each unmarked intersection with a grid vertex. Deleting parallel copies and applying the simple-graph crossing lemma gives, after summing colors, at most
\[
               L K^4\big(n^2+B+n^{4/3} B^{2/3}+n^2 B^{1/3}\big)
\]
marks at this \(x\). For the four terms, multiply by \(O(nR)\) and divide by \(T\). Excluding the common \(L K^4\), the four ratios are bounded by
\[
 \frac{n^3R}{T},\quad \frac nR,\quad
 \frac{n^{7/3}}{(RT)^{1/3}},\quad
 \frac{n^3 R^{1/3}}{T^{2/3}} .
\]
These are at most \(L n^{-\rho/4}\): for the third use \(1-2\delta+\rho/4\le-3\rho/4\) before dividing its exponent by three, and for the last use \(R\le Ln^2\). We have \(K^4\le n^{\rho/16}\), so dyadic summation proves (4). This step, not the next polynomial partition, is where \(\delta>1/2\) is used.

## 3. Weighted three-dimensional marked partition

For any signs
\[
             \sum_p\sum_i m_i^2\le L(T+n^{4+\beta})\le LT .           \tag{5}
\]
For distinct integer marks this is the prime-divisor bound applied to their true difference; for equal ones sum the two binary energies before summing the primes. By this same argument the physical exceptions of §2 cost \(\le L(T^{7/8}+n^2\sqrt T+n^{4+\beta})\) in (1). Remove owners with internal repeats or prefix roots and bound by the intact product of the remaining lists. We may thus calculate \(m_i,b_i\) on these lists, keeping the original \(r_H\) in upper bounds.

Write \(\tau=n^{-\rho/512}\). Cells with \(b_i<\tau m_i\) cost at most \(\tau LT\) by (5), and those with \(m_i<n^{\rho/4}\) at most \(O(n^{4+\beta+\rho/4})\) by the first moment. For fixed \(H\), the plotted points in \(\mathbb R^3\) are distinct because \(w\) is determined. Color them so that the integer marks are distinct within a color, with \(\le L\) colors since those marks fix both binary scores. For a dyad \(m\le m_i<2m\) of remaining cells, select one color per cell containing at least
\[
                       k\ge \tau m/L
\]
hits, reducing to a common integer \(k\) by truncation.

Fix the color and let \(C\) be the number of such labels \((p,t\bmod p)\). A pair of different points is marked together on at most \(L\) labels, since \(p\) divides the nonzero true mark difference. By [Guth–Katz point partitioning, stated as Theorem 0.1 here](https://arxiv.org/pdf/1410.8871), a nonzero real polynomial of degree \(\le K\) partitions the space into open complementary components with at most \(O(r_H/K^3)\) points each. Let \(v_H\) be the largest number of the actual plotted points of level \(H\), over **all** colors, on one nonzero degree-\(K\) polynomial zero set (degree at most \(K\)). This maximum is over a finite family of possible subsets, so (4) implies \(\sum_H r_H v_H\le LT n^{-\rho/8}\).

For labels with at least half their chosen points on the partition boundary we get \(C_{\rm bdry} k^2\le L v_H^2\) by counting ordered pairs on that boundary. For the rest put \(C'=C-C_{\rm bdry}\). In an open cell with \(a_j\) points of our color and \(c_j\) labels meeting the cell, the number of marks is \(\ll c_j+\sqrt L\,a_j\sqrt{c_j}\) by the same pair bound and Cauchy. Each label meets \(O(DK^2)\) open cells: apply [Barone–Basu, refined sign-component bound](https://arxiv.org/pdf/1104.0636) to a nonzero real or imaginary part of the label polynomial (real dimension at most two, degree at most \(D\)), with just the partition polynomial of degree \(K\ge2D\) testing the sign. Each connected piece with nonzero sign lies in one open cell. A constant nonzero label has no hits. Thus \(\sum c_j\ll C'DK^2\) and \(\sum a_j^2\ll r_H^2/K^3\). Consequently
\[
                 C'k\ll C'D K^2+\sqrt L\,r_H\sqrt{C'D/K}.
\]
Since \(k\ge n^{\rho/4-\rho/512}/L\gg DK^2\), the first term is absorbed. Combining interior and boundary,
\[
      C m^2\le L\tau^{-2}\left(v_H^2+r_H^2D/K\right).
\]
Sum over colors, dyads and totals, using \(v_H\le r_H\) and (4). This is \(\le L T n^{-5\rho/512}\) for these cells. Together with the deletions this proves (1). There is no assumption of transverse intersections, distinct geometric label surfaces, or an empty partition boundary.

## 4. Inverse sieve

Use [the weighted sampling argument](original-marked-crossing-walsh.md#4-smooth-two-dimensional-density-at-a-second-prime) in dimension three, following [Walsh, §§3–4](https://arxiv.org/pdf/1307.0259). Within each original nonempty cell take \(s=\lceil 8 Q^{3-\eta}\rceil\) independent uniform samples with multiplicity. Each heavy residue at any \(q\) is covered with probability at least \(1-e^{-1}\). Some one list, fixed before the actual \(q\), therefore covers this fraction of the averaged heavy mass. A nonzero integer polynomial on the triple, of degree \(O(s^{1/3})\) and logarithmic coefficient height \(O(s^{1/3}\log(2M))\), vanishes on that list: take between \(2s\) and \(O(s)\) monomials and pigeonhole evaluations of coefficient lists with entries between 0 and a sufficiently large multiple of \(s M^{\deg}\). Its degree is \(\le D\) for large \(n\), even at the endpoint for \(\gamma\). Off this zero set a covered point requires \(q\) to divide its nonzero polynomial value. The fraction of such primes is \(O(s^{1/3}\log(2M)/Q)\le L Q^{-\eta/3}\). Multiplying the resulting cell estimate by \(m_i^2\) and summing (1) and (5) proves (2). The typicality statement follows by Markov with increasing subpower factors.

## 5. Three genuine readings have generically independent differentials

Work in characteristic larger than a fixed constant and away from the conductor. Write
\[
  g(x)=x^3+\kappa x,\quad \kappa=9ac-3b^2,\quad
  Z=27a^2 H+4(9abc-2b^3-27a^2e),\qquad
  V_Z:\ \sum_{j=1}^4 g(Y_j)=Z.
\]
Thus \(X,Y\in V_Z\). For a permutation \(\tau\) swapping within the two blocks, use \(x_j=X_{\tau(j)}\) and
\[
 A_\tau=\sum_j(x_j^2+\kappa/3)Y_j+(2\kappa/3)\sum_j x_j-Z,\quad
 C_\tau=\sum_j(Y_j^2+\kappa/3)x_j+(2\kappa/3)\sum_jY_j-Z,\quad
 l_\tau=\frac{A_\tau}{A_\tau-C_\tau}.
\]
Indeed the score minus \(Z\) on the joining line is \(3u(1-u)((1-u)A_\tau+u C_\tau)\) at \((1-u)x+uY\). The third-parameter convention records the value of \(u\).

Take \(\tau={\rm id},(12),(34)\); all choices of three reduce to this by a fixed permutation of the source. Let \(J(X,Y,Z)\) have as first three rows
\(A_\tau\nabla_Y C_\tau-C_\tau\nabla_Y A_\tau\), and as last row
\((Y_j^2+\kappa/3)_j\), keeping \(Z\) fixed in all derivatives. Set
\[
        B(X,Y,Z)=\det J\ \prod_\tau A_\tau C_\tau(A_\tau-C_\tau).
\]
The polynomial is not identically zero on the product \(V_Z\times V_Z\) outside a bounded list of level gates. Here is a certificate in characteristic zero. At \(\kappa=0,\ X=(1,2,3,4),\ Y=(2,3,4,1)\), the first three pairs \((A_\tau,C_\tau)\) are
\((-34,-26),(-37,-31),(-13,-11)\), and
\[
 \det J=\det
 \begin{pmatrix}
 -110&-304&-582&144\\
 -172&-191&-609&200\\
 -41 &-112&-240&21\\
 4&9&16&1
 \end{pmatrix}
 \equiv 1\pmod 5.
\]
For any fixed \(\kappa\) scale both vectors by \(s\), so the common true depressed total is \(100 s^3+10\kappa s\). The leading coefficient of \(B\) in \(s\) is exactly the nonzero pure expression just checked. Equivalently, reduce the polynomial modulo the two monic cubics in \(X_4,Y_4\) defining the product. Some coefficient in the remaining monomials (including powers \(<3\) of \(X_4,Y_4\)) is a **fixed nonzero polynomial of \(Z\)** over \(\mathbb Q\). Clear its fixed denominators and call it \(B_0(Z)\). It stays nonzero as a polynomial modulo all sufficiently large \(q\). Using the coefficient, rather than asserting that scaling is onto in \(\mathbb F_q\), gives the needed arithmetic exclusion.

For \(B_0(Z)\not\equiv0\pmod q\), all but a proper bounded-degree zero set of \(X\in V_Z\) have \(B(X,\cdot,Z)\) nonidentically zero on \(V_Z\): take one of its nonzero coefficients in the reduced \(Y\)-monomials. Each such proper zero set, in \(X\) or \(Y\), has at most \(O(q^2)\) possible first-three-coordinate residues. Indeed \(V_Z\) is absolutely irreducible: its leading form \(\sum Y_j^3\) is a smooth projective cubic in three-dimensional projective space, hence irreducible (nonconstant homogeneous factors would intersect and give a singularity); a factorization on the affine space would factor that form. Take the resultant of the proper equation with the defining monic cubic in the fourth variable. It is a nonzero bounded-degree polynomial in the first three variables by irreducibility and Gauss's lemma. The polynomial zero bound gives the assertion.

At \(B\ne0\), fixing all three values \(l_\tau\) gives four equations in \(Y\), namely the cubic and three cleared reading equations. Their derivative matrix has full rank by the displayed determinant, since multiplying by nonzero denominators gives the displayed derivative rows up to nonzero factors. Thus every such solution is isolated even over the algebraic closure. Affine Bézout bounds their number by \(3\cdot 2^3=24\), counting only the isolated solutions even if other components occur. This is a **field** bound. No integer root uniqueness is assumed.

## 6. Back to the original marked pairs

First pay \(B_0(Z)\equiv0\bmod q\). For \(B_0(Z)=0\) as an integer there are only boundedly many \(H\); the true square stock there is \(\le Ln^4\). Its sum over the marked \(p\)'s is \(\le L(n^4+n^{4+\beta})\) by the same split as (5). Otherwise \(B_0(Z)\) has polynomial height, so on average over \(q\) the cost is \(\le LT/Q\) in (5). These costs are absorbed by (2) on the typical sets. In particular \(d\) or a frequency need not have been fixed during these exclusions.

For all remaining levels use (2) on both shores. The source exceptional set of §5 now costs \(O(m_i q^{-1+\eta})\) owners per cell by its projected size, and for each good source the target exceptional set costs the same. Outside those sets each triple of values gives at most 24 field targets, hence at most \(24m_i q^{-3+\eta}\) actual owners. For \(0<\eta\le3/4\) we have \(q^{-1+\eta}\le Q^{-\eta/3}\). Summing with (2) proves (3).

The list bound includes every choice of nonzero linear, polynomial or rational test on the three displayed values with its indicated list cardinality. For example a nonzero polynomial of total degree \(D_1\) on the three readings has at most \(D_1 q^2\) zeros and can be chosen separately per true source. Equation (3) gives a power saving for \(D_1\le q^{1-\eta-\epsilon}\), and for arbitrary lists of size \(\le q^{3-\eta-\epsilon}\), at every fixed positive slack. The same estimates control signed subcounts in absolute value, including the original real phase and old weight of [marked crossing §1](original-marked-crossing-walsh.md#1-a-single-positive-weight-that-keeps-the-physical-winner). They do not turn the heuristic availability of three measurements into a theorem forcing small lists.

**Checks and limit.** The [finite regression](../experiments/original_marked_crossing_walsh.py) uses true physical mixed signs, repeated old marks and the Jacobian witness, and audits the field-fibre step on actual \(n=14\) fifth-scale stock. These are not proofs of asymptotic claims. The planar labeled-curve calculation and the Jacobian were independently cross-checked in the endpoint and algebra lanes respectively. A next falsifiable question is whether in (4) the low-multiplicity totals \(n^{1+\delta-o(1)}\le r_H\le n^{2-\delta+o(1)}\) can be paid below the crossing threshold. The separate problem of compelling a nonconstant test on the old prime remains open.