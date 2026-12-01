# A01 — explicit classification of the two-resultant fibre; the A04 triple-fan degeneracy is thin

Status: **PROVED.**  For all but \(n^{4+o(1)}\) ordered outer triples, the map from an inner pair to two resultant differences has absolute fibre at most \(6\).  This pays the algebraic degeneracy alternative left open in A04's second-eliminant triple-fan theorem.

The result is purely algebraic in the cross resultant and does not use the first-prime mark.

## 1. Symmetric inner-pair coordinates

Write an outer ordered pair as
\[
U_i=(u_i,v_i),
\qquad
s_i=u_i+v_i,
\qquad
p_i=u_iv_i,
\]
and put
\[
Q_i=u_i^2+v_i^2=s_i^2-2p_i.
\]

For an inner pair
\[
V=(y,z),
\qquad
S=y+z,
\qquad
R=yz,
\]
the cross resultant is
\[
R_i(V)
=
(u_i-y)(u_i-z)(v_i-y)(v_i-z).
\]
Equivalently,
\[
R_i(V)
=
(y^2-s_i y+p_i)(z^2-s_i z+p_i).
\]
Expanding in the symmetric coordinates gives
\[
\boxed{
R_i
=
R^2-s_iRS+p_iS^2+Q_iR-s_ip_iS+p_i^2.
}
\tag{1}
\]

Fix three outer pairs and define
\[
D_i=R_0-R_i,
\qquad i=1,2.
\]
The \(R^2\) term cancels:
\[
\boxed{
D_i=A_i(S)R+B_i(S),
}
\tag{2}
\]
where
\[
\boxed{
A_i(S)
=
(Q_0-Q_i)-S(s_0-s_i),
}
\tag{3}
\]
and
\[
\boxed{
B_i(S)
=
(p_0-p_i)S^2-(s_0p_0-s_ip_i)S+(p_0^2-p_i^2).
}
\tag{4}
\]

Thus the two-resultant map is linear in the inner product \(R=yz\).

## 2. Fixed \((D_1,D_2)\): the only two ways a positive-dimensional fibre can occur

Fix exact integers
\[
D_1=d_1,\qquad D_2=d_2.
\]
Set
\[
F_i(S,R)=A_i(S)R+B_i(S)-d_i.
\tag{5}
\]
Each \(F_i\) has total degree at most \(2\) and degree at most \(1\) in \(R\).

Suppose the two equations have a positive-dimensional common component.

### Vertical component

If the common irreducible factor depends only on \(S\), then since the coefficients \(A_i(S)\) are linear, there is a value \(S_\ast\) with
\[
A_1(S_\ast)=A_2(S_\ast)=0.
\]
By (3),
\[
Q_i-S_\ast s_i
=
Q_0-S_\ast s_0,
\qquad i=1,2.
\tag{6}
\]
Hence the three outer moment points
\[
\boxed{(s_i,Q_i)}
\]
are collinear.

Conversely, this is exactly the condition that the two linear polynomials \(A_1,A_2\) share a root, apart from repeated identical outer moment points.

### Nonvertical component

If a common component depends on \(R\), then the resultant of \(F_1,F_2\) with respect to \(R\) must vanish identically:
\[
H(S)
=
A_2(S)(B_1(S)-d_1)
-
A_1(S)(B_2(S)-d_2)
\equiv0.
\tag{7}
\]
The coefficient of \(S^3\) in \(H\) is
\[
\boxed{
-p_0s_1+p_0s_2+p_1s_0-p_1s_2-p_2s_0+p_2s_1.
}
\tag{8}
\]
This is the \(3\times3\) collinearity determinant for the three points
\[
\boxed{(s_i,p_i)}.
\]
Therefore a nonvertical contracted component can occur only when
\[
(s_0,p_0),(s_1,p_1),(s_2,p_2)
\]
are collinear.

So every positive-dimensional two-resultant fibre forces one of exactly two simple outer geometries:
\[
\boxed{
(s_i,p_i)\text{ collinear}
\quad\text{or}\quad
(s_i,Q_i)\text{ collinear}.
}
\tag{9}
\]

## 3. Outside those two outer degeneracies, every fibre has size at most \(6\)

Assume:

1. the three outer unordered pair moment points are distinct;
2. the \((s_i,p_i)\) are not collinear;
3. the \((s_i,Q_i)\) are not collinear.

Then:

- \(A_1,A_2\) have no common root;
- by (8), the polynomial \(H(S)\) in (7) is nonzero;
- \(\deg H\le3\).

Thus a fixed exact pair \((d_1,d_2)\) gives at most three possible values of \(S\).

For each such \(S\), at least one \(A_i(S)\) is nonzero, so equation (5) fixes \(R\) uniquely.

Finally
\[
Y^2-SY+R=0
\]
has at most two ordered physical roots \(y,z\).

Therefore
\[
\boxed{
\#\{V:
(D_{01}(V),D_{02}(V))=(d_1,d_2)
\}
\le6.
}
\tag{10}
\]

This is an absolute algebraic fibre bound, stronger than the subpower bound obtained indirectly from the triple-prime code.

## 4. The \((s,Q)\)-collinear outer triples are divisor-thin

A line in the \((s,Q)\)-plane has equation
\[
Q-\lambda s=\kappa.
\]
For a physical pair \(U=(u,v)\),
\[
u^2+v^2-\lambda(u+v)=\kappa.
\]
After clearing the denominator of the rational slope supplied by two integer points and completing squares, this becomes a fixed positive binary norm
\[
(\alpha u+\beta)^2+(\alpha v+\beta)^2=N.
\tag{11}
\]
The classical sum-of-two-squares divisor bound gives
\[
M^{o(1)}
\]
integer ordered pairs on every such nonzero line; the zero norm has only \(O(1)\) solutions.

Hence, after choosing \(U_0,U_1\), there are only
\[
M^{o(1)}
\]
choices for a third physical pair \(U_2\) on the same \((s,Q)\)-line.

Globally,
\[
\boxed{
\#\{\text{\((s,Q)\)-collinear ordered outer triples}\}
\le n^{4+o(1)}.
}
\tag{12}
\]

## 5. The \((s,p)\)-collinear outer triples are also negligible

A line in the \((s,p)\)-plane has equation
\[
p=\lambda s+\kappa.
\]
For a physical pair,
\[
uv=\lambda(u+v)+\kappa,
\]
so after clearing denominators
\[
\boxed{
(\alpha u-\beta)(\alpha v-\beta)=N.
}
\tag{13}
\]

If \(N\ne0\), divisor factorization gives \(M^{o(1)}\) physical ordered pairs on the line.

If \(N=0\), the line is a star:
\[
u=\beta/\alpha
\quad\text{or}\quad
v=\beta/\alpha.
\]
Such a line may contain \(O(n)\) ordered pair vertices, but triples on all star lines total only
\[
O(n^4):
\]
choose the common physical root in \(n\) ways and the three other endpoints in at most \(n^3\) ways, with bounded orientation choices.

Therefore
\[
\boxed{
\#\{\text{\((s,p)\)-collinear ordered outer triples}\}
\le n^{4+o(1)}.
}
\tag{14}
\]

## 6. Repeated outer moment points are negligible

The map
\[
(u,v)\longmapsto(s,p)
\]
determines the unordered pair \(\{u,v\}\).  Thus equal \((s,p)\) points differ only by orientation.

Outer triples containing such a repeated unordered pair contribute only
\[
O(n^4)
\]
configurations and are negligible at the \(n^{6-o(1)}\) rich-triple scale.

## 7. Global conclusion for A04 rich triple fans

A04 forces
\[
n^{6-o(1)}
\]
ordered outer triples with
\[
n^{2-o(1)}
\]
common marked neighbors.

By (12)--(14), only
\[
n^{4+o(1)}
\]
ordered outer triples lie in either positive-dimensional two-resultant degeneracy.

Therefore almost every rich outer triple satisfies the absolute fibre theorem (10).

For each such rich fan,
\[
\boxed{
\#\{
(D_{01}(V),D_{02}(V)):
V\in N(U_0)\cap N(U_1)\cap N(U_2)
\}
=
n^{2-o(1)}.
}
\tag{15}
\]

No first-prime or external incidence theorem is required for this maximal two-resultant support.

## 8. Relation to A04's second-eliminant dichotomy

A04 left an alternative in which the pullback of its second eliminant vanishes identically, placing the six outer roots on a proper bounded-degree algebraic locus.

The present calculation identifies the only geometries capable of a positive-dimensional fibre of the underlying two-resultant map:

- collinearity in \((s,p)\), i.e. one physical rectangular-hyperbola bank;
- collinearity in \((s,Q)\), i.e. one physical circle/norm bank.

Both are globally \(n^{4+o(1)}\), far below the forced \(n^{6-o(1)}\) rich-triple reservoir.

Thus the outer degeneracy alternative is paid at the exponent level relevant to the main residual.

The generic A04/A01 branch may henceforth use the absolute six-to-one map
\[
V\mapsto(D_{01},D_{02})
\]
on almost all rich triple fans.
