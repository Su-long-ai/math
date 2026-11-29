# Pinned cubic tensors on root boxes of any fixed rank

This extends the [two-axis fixed-coefficient theorem](fiber-rank-two-gap-carry-and-energy.md). Fix \(r\ge2\), let \(L_1\ge L_2\ge\cdots\ge L_r\ge1\) have polynomial height in \(M\), and let
\[
 \mathcal B=\{\mathbf z\in\mathbb Z^r:1\le z_j\le L_j\}.
\]
For four ordered vectors \(\mathbf z_1,\ldots,\mathbf z_4\in\mathcal B\) put \(\sigma=(1,1,-1,-1)\) and define the symmetric tensors
\[
 T_k=\sum_{i=1}^4 \sigma_i \mathbf z_i^{\otimes k},\qquad 1\le k\le3 .
\]
Tensor evaluation means \(T_3(X,Y,Z)=\sum_i \sigma_i X(\mathbf z_i)Y(\mathbf z_i)Z(\mathbf z_i)\) for linear forms \(X,Y,Z\). A tuple is nondegenerate here if no opposite-sign vectors are identical.

**Theorem.** If the cubic tensor \(T_3\) is fixed and nonzero, then the number of nondegenerate tuples in this box realizing it is \(O_{r,\eta}(M^\eta\prod_jL_j)\). If \(T_3=0\) but one of \(T_1,T_2\) is fixed and nonzero, the same conclusion holds. In particular it holds at any specified nonzero scalar level of a fixed cubic polynomial on a linear root projection whenever the three relevant degree tensors have been pinned, without requiring all axis lengths comparable.

## 1. Three or four projectively distinct endpoint directions

Take the fixed positive-on-the-box form \(Y(\mathbf z)=z_2+\cdots+z_r\). Choose \(X(\mathbf z)=c_1z_1+\cdots+c_r z_r\) from a predetermined finite family of bounded positive integral coefficients so that \(X(\mathbf z_i)/Y(\mathbf z_i)\) are distinct whenever the endpoint vectors have distinct projective directions, and \(T_3(X,X,X)\ne0\). Such a choice exists: a collision of two ratios of distinct directions is one nonzero homogeneous linear equation in \(X\), because both \(Y\)-values are nonzero and the two vectors are independent. There are at most six pair hyperplanes. The nonzero tensor on the diagonal gives a nonzero cubic polynomial in \(X\) by polarization. The product of these nonzero polynomials has degree at most nine, so it cannot vanish on all of \(\{1,\ldots,10\}^r\), by univariate root counting successively in each variable. The choice may vary with the tuple; we count the finite union of all those choices. This triangular selection controls \(X\) by \(O_r(L_1)\), \(Y\) by \(O_r(L_2)\), and does not impose a spurious \(L_1\) cost on shorter axes.

For each fixed \(X,Y\) the four coordinates \((X(\mathbf z_i),Y(\mathbf z_i))\) have a **pinned nonzero binary cubic tensor**. This is exactly the two-axis mixed-coefficient system. Its linear-box bound from the earlier theorem gives \(O_{r,\eta}(M^\eta L_1L_2)\) projected tuples; it does not require \(T_3(Y,Y,Y)\ne0\). No opposite-sign collision is introduced by the projection: distinct directions have distinct \(X/Y\), while two distinct vectors on one direction have different positive \(Y\)-values.

For \(3\le j\le r\), put \(Z_j(\mathbf z)=z_j\). Given the projected tuple, the four unknown values \(Z_j(\mathbf z_i)\) obey three fixed linear equations from
\[
  T_3(X,X,Z_j),\qquad T_3(X,Y,Z_j),\qquad T_3(Y,Y,Z_j).
\]
The \(i\)-th coefficient column is
\[
 \sigma_i Y(\mathbf z_i)^2(s_i^2,s_i,1)^{\mathrm T},
 \qquad s_i=X(\mathbf z_i)/Y(\mathbf z_i).
\]
At least three \(s_i\) are distinct, so this system has rank three by Vandermonde. Fix the coordinate of one endpoint freely in at most \(L_j\) ways; three independent columns uniquely determine the other three endpoint coordinates. After doing this for each shorter axis, recover coordinate 2 from \(Y\) and coordinate 1 from \(X\), because \(c_1\ne0\). Thus the multiplicative lift cost is at most \(\prod_{j\ge3} L_j\), which proves the desired bound.

## 2. One or two projective directions

When the endpoints come from two independent rational directions \(u,v\), combine their signed cubes along each direction:
\[
 T_3=A u^{\otimes3}+B v^{\otimes3}.
\]
Both \(A,B\) are nonzero. A group contains at most three endpoint vectors; on a group of size two, cancellation of cubes of positive rational scales under opposite signs forces identical vectors, forbidden. On a group of size three, no such exact rational three-term cube equation is possible by Fermat for the exponent three. Singletons are nonzero. Consequently the image of the flattening \(T_3:(\mathbb Q^r)^*\otimes(\mathbb Q^r)^*\to\mathbb Q^r\) is exactly the known plane \(W=\operatorname{span}(u,v)\): the pure squares \(u^{\otimes2},v^{\otimes2}\) are linearly independent. Choose a bounded \(X\) as above that separates the two directions and has nonzero diagonal; then \(X,Y\) restrict injectively to \(W\). The binary theorem determines at most \(O_{r,\eta}(M^\eta L_1L_2)\) projected tuples, and injectivity determines all vectors. This is already at most the volume bound.

When all endpoints are parallel, their rational line is the image of a nonzero tensor among the pinned ones. Choose its primitive integer direction \(w\) on the positive ray. The coordinates of \(w\) are all at least one, so there are at most \(L_r\) allowed positive integer multiples of \(w\) in the box. If \(T_3\ne0\), its scalar coefficient is a fixed difference of two sums of cubes of these positive multipliers. This remains true with coefficient zero if \(T_3=0\). Choose the first two multipliers in at most \(L_r^2\) ways, and factor the now-fixed **positive** sum of two cubes on the other side (a nonpositive target gives no solutions), yielding \(O_\eta(M^\eta L_r^2)\le O_\eta(M^\eta\prod_jL_j)\).

Finally, if \(T_3=0\), three or more distinct directions would remain distinct under a bounded projection \(X,Y\) as in Section 1, omitting the nonzero cubic constraint. The cubes of up to four pairwise nonproportional binary linear forms are independent by Vandermonde. Thus each signed cube group must individually cancel. With at least two distinct groups each group has size at most three, so this is impossible by the cancellation/FLT check above. Only the single-line case remains, and a nonzero lower tensor determines that line.

## 3. Whole moments, actual carries, and scope

If positive integers in \(A\subset[1,M]\) inject into such a box under \(a=\sum_j g_j z_j\) and each **nonzero** fixed scalar level \(t=a_1^3+a_2^3-a_3^3-a_4^3\) permits at most \(J\) different cubic tensors, the nonzero fibres are at most \(O_{r,\eta}(M^\eta J\prod_jL_j)\) (opposite-sign scalar repeats cost \(O_\eta(M^\eta n)\) by the binary divisor bound). The zero-level treatment from the two-axis application gives
\[
 \int_{\mathbb T}\left|\sum_{a\in A}e(\alpha a^3)\right|^8\,d\alpha
       \ll_{r,\eta} M^\eta J\Bigl(\prod_jL_j\Bigr)|A|^4 .
\]
One genuine finite-rank no-carry example has pitches \(g_j=D^{4^{j-1}}\) for a base \(D\) larger than a fixed multiple of \(\max_jL_j^3\). Every exponent sum of three tags is distinct for each unordered multiset of three axes (base-four expansion), and the signed mixed coefficients times their multinomial weights have magnitudes \(<D/2\), so a fixed scalar score uniquely determines them by reading modulo successive powers. For fixed \(r\) these boxes have polynomial height in the digit scale, but their separation is too costly for generic critical-density roots. Distinct exponent sums for all monomials of degrees one through three likewise pin the corresponding lower tensors with nonzero polynomial coefficients for an arbitrary fixed integral cubic if \(D\) also dominates its fixed coefficients. A nonzero scalar level then has at least one pinned nonzero tensor of degree at most three, and the geometric nonzero-fibre bound still follows. The whole-moment consequence is also valid for such a fixed polynomial: for a nonzero difference of its values factor out \(a-b\) and solve the remaining equation of degree two in one root; the zero difference has \(O(n)\) ordered representations because every \(P\)-value has at most three roots. Thus the cancellation and zero-level arguments survive.

The theorem is not an additive inverse theorem: there is no proof that arbitrary expanding \(A\) lies densely in a root box with small carry multiplicity, and small doubling of a set of cubic **scores** alone does not give such a root-box representation. It gives no generic equal-resultant off-diagonal estimate outside the specified tensor/box structure.
