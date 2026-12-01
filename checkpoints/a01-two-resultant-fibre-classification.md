# A01 checkpoint — A04 triple-fan degeneracy explicitly classified and paid

**CLAIM — PROVED.**

For outer pairs
\[
U_i=(u_i,v_i),\quad
s_i=u_i+v_i,\quad
p_i=u_iv_i,\quad
Q_i=u_i^2+v_i^2,
\]
and inner pair
\[
V=(y,z),\quad S=y+z,\quad R=yz,
\]
the resultant differences satisfy
\[
D_{0i}=A_i(S)R+B_i(S),
\]
with
\[
A_i(S)=(Q_0-Q_i)-S(s_0-s_i)
\]
and \(B_i\) quadratic in \(S\).

For fixed exact \((D_{01},D_{02})\), a positive-dimensional fibre can occur only if either

\[
\boxed{(s_i,p_i)\text{ are collinear}}
\]
or
\[
\boxed{(s_i,Q_i)\text{ are collinear}}.
\]

Outside these two cases the elimination polynomial in \(S\) has degree at most \(3\), then \(R\) is unique, hence
\[
\boxed{
\#\{V:(D_{01},D_{02})=(d_1,d_2)\}\le6.
}
\]

The two degenerate outer geometries are thin:

- \((s,p)\)-lines are physical hyperbola banks
  \[
  (\alpha u-\beta)(\alpha v-\beta)=N;
  \]
- \((s,Q)\)-lines are physical binary norm/circle banks.

Nonzero banks have divisor-many integer pair vertices.  The zero hyperbola is a shared-root star, whose outer triples total only \(O(n^4)\).

Hence the total number of degenerate ordered outer triples is
\[
\boxed{n^{4+o(1)}},
\]
negligible against A04's \(n^{6-o(1)}\) rich triples.

**IMPACT.** On almost every rich triple fan, the achieved pair
\[
V\mapsto(D_{01}(V),D_{02}(V))
\]
has absolute fibre at most \(6\), so its support is \(n^{2-o(1)}\).  The previously open A04 algebraic-degeneracy alternative is paid at the needed exponent scale.

**NEXT.** Combine this six-to-one two-resultant coordinate with the near-injective prime-triple coordinate and the signed first-prime weights.  The surviving generic fan now has two independent maximal codes rather than an unresolved algebraic carrier.
