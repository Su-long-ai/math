# The native matched binary cell has a transverse third score, not a second hit in its own cell

This supplies a further **unconditional native positive subpopulation** for any fixed cubic \(f(x)=x^3+b x\), in the signed/depressed coordinates and the prime window of [3aa12b23](https://github.com/Su-long-ai/math/blob/3aa12b2368448e8ac4d7f930f3e6a9335b201269/checkpoints/original-generic-native-single-match-transverse-secants.md). For all but a power-small fraction of those primes, \(\gg T/p\) genuine original octets have \(p\nmid c\), exactly the same matched old binary cell, and a simple finite third point \(R\) whose **two** binary scores modulo \(p\) differ from the two old cell values. Neither a target exact integer equality involving \(R\) nor a near-uniform distribution of its new scores is claimed. The unrestricted scalar upper remains open.

## 1. A degree-four affine chord parameter on the real binary curve modulo \(p\)

Work over the algebraic closure of the same \(\mathbf F_p\), with \(p>3\). The smooth plane cubic \(E_t\) is
\[
       x^3+y^3+b(x+y)w^2=t w^3,
       \qquad t(27t^2+16 b^3)\ne0.
\]
It has three distinct infinity points \(O_1,O_2,O_3\). Write \(H\) for their divisor; in additive group notation its class corresponds to \(h\), for any fixed elliptic origin. On the affine binary chord through \(S,X\in E_t\), let \(R_t=h-S-X\) be its residual third point. In an affine chart define \(\lambda_S(X)\) by \(R_t=S+\lambda_S(X)(X-S)\) whenever the three points are finite and \(S\ne X\). This extends to a rational function on \(E_t\): take any affine linear coordinate cutting a nonzero displacement along the chord. It is independent of the choice of coordinate.

Exclude \(S\) at infinity, \(h-2S\) equal to \(S\) or to one of the \(O_j\), and \(h-S-O_j\) equal to an infinity point. These are finitely many tests per level. In the original four actual raw variables they are polynomial-height bounded-degree unary tests: at a finite \(S=(a,d)\) use tangent direction \(v=(f'(d),-f'(a))\) and exclude
\[
             A(S)=v_1^3+v_2^3=0,\qquad
             B(S)=3(av_1^2+dv_2^2)=0 .
\]
The first excludes an infinite tangent residual, and with \(A\ne0\) the second excludes a flex (the affine tangent residual is \(S-B(S)v/A(S)\)). The test \(a^3+d^3\ne0\) suffices to remove the remaining infinity aliases: if \(h-S-O_j=O_i\) and \(i\ne j\), the residual on the line at infinity is another \(O_k\); for \(i=j\), \(S\) lies on the tangent at \(O_j\), one of the three lines \(a+\zeta d=0\), \(\zeta^3=1\). These polynomials are nonzero in the actual pair coordinates, in characteristic zero and after omitting finitely many fixed primes.

For a good affine \(S\) the simple zero and pole divisors are exactly
\[
 {\rm div}_0(\lambda_S)=O_1+O_2+O_3+(h-2S),\qquad
 {\rm div}_\infty(\lambda_S)=S+\sum_{j=1}^3(h-S-O_j).
\]
At \(X=O_j\), choose a coordinate with a genuine simple pole there and whose value at the finite \(h-S-O_j\) differs from its value at \(S\). This gives a simple zero. At \(X=h-S-O_j\) use the same argument with the numerator and denominator interchanged for a simple pole. At \(X=S\) or \(h-2S\), choose an affine coordinate with nonzero derivative at \(S\) and which separates \(S\) and \(h-2S\); \(X\mapsto h-S-X\) is an isomorphism. This gives the remaining simple pole and zero. At any other point the three representatives are finite and the two displacements from \(S\) are nonzero parallel vectors, so a local affine projection gives a unit. This avoids adding spurious poles where a prescribed coordinate happens to be constant along a chord.

Take two good sources \(S,S'\) with \(2S\ne2S'\). The map \(E_t\to(\mathbf P^1)^2\) given by \((\lambda_S,\lambda_{S'})\) has an integral image curve. Factoring through the smooth normalization of that curve, its degree \(d\) divides \(4\). Every point over a normalized branch of \((0,0)\) is one of the three common zeros \(O_j\); the simple zero order shows that its ramification index is \(1\). Thus each branch over \((0,0)\) has \(d\) distinct preimages; combining those branches shows \(d\mid3\). Consequently the map is birational onto its image, even if that curve is singular at \((0,0)\). The image has bidegree \((4,4)\) by the two degree-four projections.

## 2. Positive-dimensional common-neighbor loci are paid before Jensen

In a native cell put \(s=c-t\). Let a source vertex be \(P=(S_1,S_2)\in E_t\times E_s\), and let \(P'=(S'_1,S'_2)\) be another. Candidate targets \((X,Y)\) in their common neighborhood satisfy
\[
      \lambda_{S_1}(X)=\lambda_{S_2}(Y),\qquad
      \lambda_{S'_1}(X)=\lambda_{S'_2}(Y).
\]
Assume \(2S_i\ne2S'_i\) for both shores. If the two joint image curves are distinct, their intersection in \((\mathbf P^1)^2\) has at most \(32\) geometric points by their bidegrees; above each there are at most \(4\cdot4\) geometric target pairs. If the curves coincide, normalization instead gives an isomorphism \(T:E_t\to E_s\) preserving the sets of the three points at infinity, by the common-zero divisors just determined. This preserves the hyperplane line bundles, so the full degree-three linear systems make it the restriction of a projective map sending the line at infinity to itself. Thus \(T\) is affine and its linear part permutes the three roots of the highest homogeneous form \(x^3+y^3\). The stabilizer of these three distinct points on \(\mathbf P^1\) is exactly the six maps generated by multiplying one coordinate by a cube root of unity and interchanging the coordinates; hence the linear part is monomial up to scalar. Comparing the quadratic coefficients in the ambient cubic identity kills both translation coordinates. Thus, allowing interchange,
\[
       T(x,y)=(\alpha x,\beta y),\quad
       \alpha^3=\beta^3=s/t.
\]
If \(b\ne0\bmod p\), the linear comparison also gives \(\alpha=\beta=s/t\), hence \(s=\pm t\), already forbidden in these native cells. For \(b\ne0\) in characteristic zero omit the finitely many \(p\mid b\); this leaves the pure case \(b=0\) below.

In the pure case, preservation of the affine chord coordinate gives \(\lambda_{T S_1}=\lambda_{S_2}\) on \(E_s\). Their unique non-infinity zeros must agree, so \(2(S_2-TS_1)=0\). This condition on **one actual source** lies in a fixed nonzero polynomial zero set; one does not need to guess either source partner. Here is an exact way to get the polynomial. Let \(D(S)=h-2S=S-B(S)v/A(S)\) be the actual rational tangent residue. Write \(D(S)=U(S)/A(S)\) with polynomial vector \(U\). For one of the two permutations \(\pi\), a necessary relation is \(t D(S_2)_1^3=s D(S_1)_{\pi(1)}^3\), because \(D(T S_1)=T D(S_1)\). After clearing \(A(S_i)^3\) this is a polynomial of fixed degree and polynomial height in the four raw slots. For the identity permutation take \(S_1=(1,0),S_2=(0,2)\) to see the polynomial is nonzero; for the interchange take \(S_1=(1,0),S_2=(2,0)\). Here \(A(S_i)\ne0\), and these witness evaluations need not be in a retained cell. The product of the two polynomials is nonzero. At good reduced sources the relation in question therefore forces its vanishing modulo this very prime.

Thus all unary deletions in §§1–2 cost only the existing exact \(Ln^5\) plus a power-small averaged loss **before** Jensen: each nonzero polynomial has \(O(n^3)\) original bad owners, and at each nonzero integer \(c\) there are at most \(Ln^2\) opposite quartets; outside the exact zero each bounded-height integer test names at most \(L\) bad bank primes. These are additional tests of the same type for which 3aa12b23 already allows unary deletions. Both shores use this same roster.

## 3. Actual multiplicities, identical binary projections, and the signed raw roles

Use \(m=m_{c,t}\) actual vertices in a cell. In the notation of 3aa12b23, each fixed **single binary residue point** has total actual vertex weight at most \(\mu=LB^2\), not just each four-coordinate residue vertex. Read the two true slots from their residues in at most \(B^2\) ways (independent fixed role signs and score branches are harmless); this fixes their exact binary value, so the other two have a fixed exact *noncentral* score and only \(L\) lifts. This also proves the assertion with the two sides exchanged. In particular \(\mu_{\rm eff}=\min(\mu,m)\) is a valid per-projection bound.

Delete actual endpoint pairs with an identical reduced binary projection on either side at total cost \(O(\mu_{\rm eff}m)\) in this cell. This is necessary: an entire projection of the secant is then constant, so \(\lambda_S(S)=\infty\) is **not** the physical test of the third point's score. The same price covers ordered source pairs with \(2S_i=2S'_i\) on a side, because there are only four possible residue projections in its 2-torsion class. For these aliased source pairs allow the entire common-neighbor weight \(m\); their contribution to the weighted two-source count is at most \(O(\mu_{\rm eff}m^2)\).

For nonaliased sources the proof in §2 supplies \(O(1)\) common residue target vertices, hence weight \(O(\mu_{\rm eff})\). If \(w_Z\) is the true number of lifts at a residue vertex and \(d_Z\) the original weight of its incoming neighbors, the total therefore satisfies
\[
 \sum_Z w_Z d_Z^2 \ll \mu_{\rm eff}m^2,\qquad
 \sum_Z w_Z d_Z \ll \sqrt{\mu_{\rm eff}}\,m^{3/2}.
\]
This proof does not require that the projected cell be a dense Cartesian product. Finite extra bad projection values at a source (zeros or poles of the single pair map, if one explicitly deletes them) cost \(O(\mu_{\rm eff})\) per source by the same read. The existing tangent and pole excisions of 3aa12b23 are still used: the **whole** third point must be finite and distinct from both ends modulo \(p\), since at an endpoint a matching binary score would be automatic and would not force a matching residual chord parameter.

Once those whole-secant tests hold and the projected endpoint pairs are distinct, write the common actual third parameter modulo \(p\) as \(\lambda\in\mathbf F_p\setminus\{0,1\}\). If its first binary score equals \(t\), then the second equals \(s\) by exact cubic conservation on the original secant. Their reduced third projections must then be the residual points of both binary chords, so \(\lambda_{S_1}(X)=\lambda=\lambda_{S_2}(Y)\). This is exactly the graph just bounded. Conversely we need only this implication; possible extra graph edges, including bad rational chord evaluations outside the main gates, are harmless for the upper. Role order is fixed before the prime. Exchanging the order of two raw slots preserves their affine \(\lambda\), and reversing the two full vertices changes it to \(1-\lambda\); no new actual roots are introduced.

Summing the additional graph upper over the true cells uses the same \(W_p=\sum m_{c,t}^2\gg T/p\) and \(\sum m_{c,t}\le n^4\) as 3aa12b23:
\[
 \sum_{c,t} O(\sqrt\mu\,m_{c,t}^{3/2}) \ll LB n^2\sqrt{W_p}=o(W_p)
\]
throughout its prime window \(n^{1-\delta+\eta}\le P\le n^{1+\delta-\eta}\), since \(B\le L n^{\eta/20}\max(1,n/P)\). The earlier pole/tangent/properness losses are \(o(W_p)\) as well. Every remaining genuine third point has both reduced binary scores different from the old \(t,s\), on the same native prime and the same old integer equal-level pair. This is a positive modular escape result for the old matched cell, not a proof of any new global upper or of density of the third-point readings over the other cells.
