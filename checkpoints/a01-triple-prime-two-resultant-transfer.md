# A01 checkpoint — triple-prime product transferred to two resultant differences

**CLAIM — PROVED on generic rich triple fans.**

For a rich outer triple \((U_0,U_1,U_2)\), put
\[
D_1=R(U_0,V)-R(U_1,V),\qquad
D_2=R(U_0,V)-R(U_2,V).
\]

Apply A04's second eliminant with each of the three outer rows as anchor.  Outside \(O(n)\) zero-tag branches per anchor,
\[
p_0\mid K_0(D_1,D_2),
\]
\[
p_1\mid K_1(-D_1,D_2-D_1),
\]
\[
p_2\mid K_2(-D_2,D_1-D_2).
\]

Hence, for a fixed nonzero bounded-degree polynomial \(\mathcal G_{\mathbf U}\),
\[
\boxed{
p_0p_1p_2
\mid
\mathcal G_{\mathbf U}(D_1,D_2)\ne0.
}
\]

Almost all common neighbors have \(p_0,p_1,p_2\) pairwise distinct, so their product is \(M^{3-o(1)}\).

For fixed exact \((D_1,D_2)\), the nonzero polynomial value has only \(M^{o(1)}\) possible first-range prime triples.  Each fixed prime triple has \(M^{o(1)}\) physical lifts by the A01 rich-triple prime-code theorem. Therefore
\[
\boxed{
\#\{V:(D_1(V),D_2(V))=(d_1,d_2)\}=M^{o(1)}.
}
\]

Every generic rich triple fan consequently realizes
\[
\boxed{n^{2-o(1)}}
\]
distinct exact resultant-difference pairs, the maximal scale.

**DICHOTOMY.** If the outer triple is not generic for one of the three eliminants, its six roots lie on a proper bounded-degree algebraic degeneracy locus.

**NEXT.** Use the maximal two-resultant image plus the triple-prime product divisibility for a sparse-moduli / signed estimate; in parallel, classify the outer degeneracy locus if it carries a non-negligible fraction of rich triples.
