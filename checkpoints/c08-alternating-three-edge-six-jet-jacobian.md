# C08 checkpoint 34 — alternating-level three-edge six-jet Jacobian is uniformly nonzero

**Status: PROVED exact specialization repair for the native B03 three-edge path. Scalar eighth remains OPEN.**

The native B03 three-edge path does not have three equal traversal levels.
Its underlying A05 edges lie in one native exact cell \(t\), but traversal
reversal alternates the exact levels.  After a fixed orientation split the
only patterns are
\[
(+t,-t,+t)
\quad\text{and}\quad
(-t,+t,-t).
\tag{1}
\]

This matters because C01 checkpoint 6396ba29 proves the six-jet Jacobian at
the same-level pattern, while C01 383ede08 later uses that witness inside a
more general fixed-level decoder statement.

This checkpoint computes the six-jet Jacobian directly on the actual B03
alternating pattern and proves that it is nonzero for every rational cubic
and every nonzero rational exact level.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
\[
K=9a^2t\ne0,\qquad D_c=3ac-b^2.
\]

Use the same three shape points as C01:
\[
(B_1,L_1,B_2,L_2,B_3,L_3)=(1,1,2,1,3,1).
\tag{2}
\]

For the traversal-level pattern
\[
(K_1,K_2,K_3)=(K,-K,K),
\]
and the six composite Laurent coordinates
\[
(c_2,c_5,c_8,c_{11},c_{14},c_{17}),
\]
exact rational differentiation gives
\[
\boxed{
\det D\mathcal J_{3,\mathrm{alt}}
=
\frac{K^{17}}{R}
\left(
C_2D_c^6+
C_1D_c^3K^2+
C_0K^4
\right),
}
\tag{3}
\]
where
\[
R=595077871104,
\]
\[
C_2=2447046271655496000,
\]
\[
C_1=531322718689246773312,
\]
\[
C_0=-22623767861041715487209.
\tag{4}
\]

Equivalently, with the rational physical parameter
\[
y=\frac{D_c^3}{K^2}\in\mathbf Q,
\]
the only possible extra zero would satisfy
\[
C_2y^2+C_1y+C_0=0.
\tag{5}
\]

Its discriminant is
\[
\Delta_{\mathrm{alt}}
=
503749458575978723997821046483573718105344
\tag{6}
\]
with exact factorization
\[
\boxed{
\Delta_{\mathrm{alt}}
=
2^8\,3^8\,
785240021\,
301367714623\,
1267375882860823.
}
\tag{7}
\]

The last three displayed factors occur to odd exponent, so
\[
\Delta_{\mathrm{alt}}\notin(\mathbf Q^\times)^2.
\]
Hence (5) has no rational root.  Therefore
\[
\boxed{
\det D\mathcal J_{3,\mathrm{alt}}\ne0
}
\tag{8}
\]
for every fixed rational cubic and every \(t\ne0\).

For the globally reversed traversal pattern
\[
(-K,+K,-K),
\]
the determinant is the negative of (3), and is therefore also nonzero.

## Exact computational certificate

The accompanying standard-library regression reconstructs the unit-edge
Laurent recursion
\[
A_2\Delta^3+3A_1W\Delta^2+3B(W^2+D_c)\Delta=3K_i
\]
through \(W^{-17}\), composes the three germs, differentiates with dual
numbers at (2), and checks the determinant with exact Fraction arithmetic.

Weighted homogeneity gives total weight \(63\), with
\(\mathrm{wt}(K)=3\), \(\mathrm{wt}(D_c)=2\).
At the fixed shape point the determinant is a polynomial in \(D_c\) of
degree at most \(30\).  The regression checks 31 exact values
\(D_c=0,\ldots,30\) against (3), which certifies the polynomial identity;
it also checks extra negative values and both alternating sign patterns.

## Consequence for B03

The B03 native root-private three-edge family has exactly the two traversal
patterns in (1).  Therefore the six-jet Jacobian exceptional polynomial for
the actual path family is nonzero.

Pulling that polynomial through each finite B03 decoder branch gives a
bounded-degree nonzero condition on the augmented path code.  B03/C06
anchor-augmented hypersurface avoidance may therefore remove it before
extracting the large path family.

On the retained alternating-level family, a prescribed six-jet has finite
algebraic shape fibre.  Together with the finite decoder and the usual
divisor-thin physical reconstruction, fixing the source graph root and the
six-jet leaves only \(M^{o(1)}\) physical paths.

This repairs the specialization needed for the native B03 path route without
asserting a uniform theorem for arbitrary unrelated triples
\((t_1,t_2,t_3)\).

**NEXT.** Compress the retained alternating-level root-private paths to
simple superedges.  The six-jet (and hence exact germ) is now a legitimate
two-sided locally \(M^{o(1)}\)-bounded colour on that native family.
