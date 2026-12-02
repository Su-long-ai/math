# Physical scalar–cofactor lines and the third exact coordinate

**Exact counting theorem, not cancellation.** Fix an integer cubic \(P(X)=aX^3+bX^2+cX+d\), \(A\subset[1,M]\), \(n=|A|\). Take actual gaps \(j=x-y,\ j'=z-w\), cofactors \(q,q'\), and nonzero fixed level \(t=jq-j'q'\). Exclude zero gaps or zero chord scores (their total is \(O_\epsilon(M^\epsilon n)\) by the other chord's fixed-score divisor bound). Use the main integrator's [Jacobi bridge](integrator-cofactor-row-color-jacobi-bridge.md), now with a third **integer**, not modular, coordinate:
\[
 V=jq,\quad U=2V-t,\quad \Omega=jq'-j'q,\quad W=jq'+j'q,\qquad
 U^2+\Omega^2-W^2=t^2 .
\]
All coordinates have size \(O_P(M^3)\). Each attainable \(V\) lifts to \(O_P(M^\epsilon)\) records, since both chord differences \(V,V-t\) are fixed and nonzero. All estimates below are uniform in the target, coefficients of the supplied line/plane, and actual subset, with the usual dependence on \(P,\epsilon\).

**Results.** Delete a *single*, level-dependent exceptional family of \(O(M^\epsilon n)\) true records, namely the zero-norm gap sector described below. Then:
1. Every exact affine line in \((U,\Omega)\), and in fact every exact affine plane in \((U,\Omega,W)\), supports \(O(M^\epsilon)\) actual records. Without deletion every line or plane supports \(O(M^\epsilon n)\).
2. Every prescribed nonzero **three-coordinate** difference between two records at that level supports \(O(M^\epsilon)\) ordered record pairs after the deletion. In particular for the remaining set of distinct triples \(\mathcal S\), \(E_+(\mathcal S)\ll M^\epsilon|\mathcal S|^2\). This does not say a projected difference in one or two coordinates is thin.
3. If \(p\mid t\), one nonzero modular ratio \(\Omega/V=\lambda\) can still support many distinct exact lines. In this residue line the convex hull of the true \((U,\Omega)\)-points of \(N\) remaining records either has \(N=O(M^\epsilon)\), or has area \(\gg M^{-\epsilon}pN\) for odd \(p\). Indeed the possible difference vectors lie in an index-\(p\) lattice, point multiplicity is divisor-sized, and triangulation of \(K\) distinct noncollinear points has at least \(K-2\) triangles of area at least \(p/2\). Small bounded \(K\) is harmless. This is a spread theorem in the *actual* phase labels, not uniformity of their signed phases.

## 1. Integer line and its only possible heavy ruling

If a supplied line contains at least two different integer points in range its coefficients can be normalized to polynomial height, otherwise use fixed \(V\). For \(A_0U+B_0\Omega=C_0\) put \(s=A_0^2+B_0^2\), \(R=B_0U-A_0\Omega\). Then
\[
 R^2-sW^2=s t^2-C_0^2.
\]
A nonzero right side permits divisor-many integer solutions in this box by the [uniform quadratic norm lemma](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform): split squares factor, nonsquares use ideals and logarithmically many units with no field-dependent loss. If the right side vanishes then \(s=h^2,\ C_0=eht,\ e=\pm1\), because \(t\ne0\). The line equation becomes a bilinear form in \((j,j'),(q,q')\) with matrix
\[
 \begin{pmatrix}A_0-eh&B_0\\-B_0&A_0+eh\end{pmatrix}
\]
of rank one, hence forces a fixed exact homogeneous gap ratio or cofactor ratio. If \(q,q'\) are proportional to fixed coprime integers, their common scale divides \(t\). Each specified \(q\) has divisor-many actual lifts, since
\[
 12a q=(3a(x+y)+2b)^2+3a^2j^2+C_P,\qquad C_P=12ac-4b^2
\]
is a positive definite binary norm after moving \(C_P\) (zero norm gives at most one solution). A fixed homogeneous gap ratio similarly gives only divisor-many actual gap pairs because their common scale divides \(t\). Given \(j,j'\) write \(S=3a(x+y)+2b,\ S'=3a(z+w)+2b\). Then
\[
 jS^2-j'S'^2=12a t-3a^2(j^3-j'^3)-C_P(j-j').
\]
If the right side is nonzero, the uniform norm lemma gives divisor-many completions. If it is zero, first \(j-j'\mid12at\) and \(j-j'\ne0\); fixing that signed divisor makes a genuine quadratic for \(j'\). There are divisor-many such gap pairs at this level in total, independent of any tracker. Each has at most \(O(n)\) completions by exposing one endpoint. This is the exceptional deletion in the theorem.

**Critical sharpness before deletion.** For \(P(X)=X^3-21X\), a large prime \(p\), \(d=p+1,\ m=20p+i\), with \(i\) in a fixed residue mod 10 in \([\sqrt p/4,\sqrt p/2]\), take
\[
 (x,y,z,w)=(m+4d,m-4d,2m+d,2m-d).
\]
Then \(t=126d(d^2-1)\ne0\) is fixed and divisible by \(p\), \(j/j'=4\) (not a cube root for general large \(p\)), and \(15U-8\Omega=17t\). All endpoints are distinct across the family, the ambient \(M\asymp p\), and \(n\asymp\sqrt p\). The colors \(V\bmod p=24i^2-40\bmod p\) are distinct for these positive \(i\) and all but a bounded number are units. Thus a genuine linear family can lie on a tangent line. It is exactly in the zero-norm deletion; it is a matching, not the superlinear rainbow graph.

## 2. Why *all* affine planes are thin after the deletion

Let \(Q(Z)=U^2+\Omega^2-W^2\), with associated symmetric bilinear form \(B\). Write the plane as \(B(Z,H)=C\) with \(H=(a_1,b_1,-d_1)\). If its hits contain three noncollinear points, one can normalize the plane to polynomial-height integer coefficients; otherwise project the common line to \((U,\Omega)\) and use §1 (a constant projection implies fixed \(V\)). If \(Q(H)\ne0\), translate and clear denominators to the binary space \(H^\perp\), for example use \(Y=Q(H)Z-C H\). The restriction of \(Q\) there is nonsingular, at value \(Q(H)(Q(H)t^2-C^2)\). For nonzero value its binary norm has divisor-many solutions. Explicitly eliminate one of the three coordinates by the linear homogeneous equation and clear denominators; if necessary choose an integral shear to make a square coefficient nonzero, then complete a square. All coefficients and variables remain polynomial height and the norm lemma applies. At zero value the binary form gives at most two rational lines or one point; §1 pays.

If \(Q(H)=0\), the original coefficient matrix in the two pairs is
\(\bigl(\begin{smallmatrix}a_1&b_1+d_1\\d_1-b_1&a_1\end{smallmatrix}\bigr)\), of rank one. For \(C=0\) it gives one of the two ratios paid above. For \(C\ne0\), its equal diagonals give an integer multiple of
\[
 (a_0j+b_0j')(b_0q+a_0q')=u v,\qquad \gcd(a_0,b_0)=1.
\]
Indeed a primitive first column direction gives an integral row and the equal diagonals force that row to be proportional to \((b_0,a_0)\). There are divisor-many pairs of nonzero factors \(u,v\) of the fixed constant after removing the integer multiple. When both coefficients are nonzero the determinant equation implies \(a_0t=u q-v j'\), so
\[
 j=(u-b_0j')/a_0,\qquad q=(a_0t+v j')/u .
\]
The positive definite cofactor norm in §1 becomes \(S^2+\text{positive square coefficient}\cdot j'^2+\text{linear}(j')=\text{constant}\). Clearing denominators and completing the square gives divisor-many solutions, including at most one at zero norm. Then the first chord and \(j'\) are known and the complementary nonzero score finishes. If \(a_0b_0=0\), a fixed gap on one chord and fixed cofactor on the other do so directly by the same divisor bounds.

For fixed nonzero difference \(D=Z_2-Z_1\) at the same level, subtracting the two equal values \(Q=t^2\) forces the affine plane \(2B(Z_1,D)=-Q(D)\). Each first triple and the forced second triple lift divisor-many times. The zero difference in additive energy contributes \(|\mathcal S|^2\); summing the square of each nonzero representation count proves the stated near-Sidon bound. More generally the same plane argument works for two prescribed nonzero levels, with the corresponding change in right side and deletions.

These statements use the genuine integer cofactor norm, not just integer points on an abstract quadric. In particular some untrimmed tangent lines really are heavy. No claim is made that an arbitrary number of parallel lines can be discarded for free, or that near-Sidon geometry alone produces the main theorem's signed cross-code estimate.
