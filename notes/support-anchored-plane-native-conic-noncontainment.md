# A true no-rational-infinity anchored plane cannot hide in a score-dependent moment conic

**Unrestricted scalar eighth moment OPEN.** This is a geometric noncontainment gate complementing the [true fixed-gap fibres](https://github.com/Su-long-ai/math/blob/afda25ef546d5f150ffedcf29a9d648e18b6c59e/notes/support-native-opposite-gap-curve-and-exceptional-fibres.md). It handles arbitrarily oriented actual rational affine plane cubic sections with no rational infinity points, not only a fixed raw gap. It is conditional on the same anchored physical plane and the same conic forecast being supplied. It does not make either of them appear in the diffuse branch.

Fix the actual first head \(a\), exact true level \(C\), and a geometrically integral actual plane cubic \(\Gamma\) cut on
\[
 f(b)-f(c)-f(d)=C-f(a),\qquad f(z)=z^3+\kappa z .
\]
The true plane is rational. Suppose its infinity has no rational point on the fixed Fermat cubic \(b^3=c^3+d^3\). Write the same actual
\[
          G=f(a)-f(c),\quad s=a+b-c-d,\quad q=a^2+b^2-c^2-d^2 .
\]
Then \(1,s,q,s^2,sq,q^2\) are linearly independent over \(\overline{\mathbf Q}(G)\) in the actual function field of \(\Gamma\). Consequently any nonzero conic with bounded-degree polynomial coefficients in \(G\), even chosen after this true head and the full original opposite source are read, meets this anchored section in \(O_D(1)\) actual targets. Multiplying by the original opposite \(m_C\) and summing yields \(O_D(Jn^5)\) on a supplied menu of \(J\) such planes per condition, using only true original row weights bounded by one.

## 1. Three leading ratios suffice

The intersection of the direction line with the Fermat infinity cubic consists of three distinct geometric points forming one Galois orbit of degree three: a nonrational repeated intersection would have total multiplicity at least four, and rational intersections are excluded. The coordinates \(b,c,d\) are all nonzero there, since each zero-coordinate line meets the Fermat cubic in three distinct points, one rational and the other two of degree two. Thus \(G\) has a pole of order three at all three infinity places of \(\Gamma\). The actual \(s,q\) have pole orders one and two: with \(s_\infty=b-c-d,\ q_\infty=b^2-c^2-d^2\), a zero at any point means a zero at the whole triad, hence would require a linear or quadratic identity on the whole direction line. The linear condition \(b=c+d\) intersects the Fermat cubic only at the three rational flexes, and the quadratic \(b^2-c^2-d^2\) has rank three so cannot contain a line. These points are smooth on the plane cubic by their transverse infinity cut, so their pole orders are on the actual normalization as claimed.

Clear denominators in any proposed linear dependence over \(\overline{\mathbf Q}(G)\). The six pole weights for the monomials are \(0,1,2,2,3,4\), modulo the common order three of \(G\). In the maximal weight, either a single term survives, or there are two terms from one of the residue pairs \(\{1,sq\},\{s,q^2\},\{q,s^2\}\). Cancellation at all three actual infinity places would force one of
\[
 \frac{s_\infty q_\infty}{c^3},\qquad
 \frac{q_\infty^2}{s_\infty c^3},\qquad
 \frac{q_\infty}{s_\infty^2}                                      \tag{1}
\]
to be constant on the three points. Such a constant, if it occurs, is rational by conjugacy, despite the original dependence allowing geometric coefficients.

## 2. Exact rational direction obstruction for each ratio

For the last ratio, if its constant value is \(r\), the quadratic \(q_\infty-rs_\infty^2\) vanishes at three distinct points on the direction line and therefore on the whole line. Its determinant (in coordinates \(b,c,d\)) is \(1+r\). Thus \(r=-1\), where \(q_\infty+s_\infty^2=2(b-c)(b-d)\). Either possible line contains a rational Fermat infinity point, excluded.

If the line determines \(d=\gamma c\) with \(\gamma\in\mathbf Q\), set \(c=1\) and use \(B=b/c\), a root of \(B^3=1+\gamma^3\). The first ratio reduces to \((B-H)(B^2-J)\) with \(H=1+\gamma,\ J=1+\gamma^2\). Its reduced \(B\)-coefficient is \(-J\ne0\). For the second ratio, equality to a constant means \((B^2-J)^2-v(B-H)\) vanishes on the cubic triad, but its reduced \(B^2\)-coefficient is \(-2J\ne0\). The remaining possibility of a direction line with \(c=0\) was already excluded.

Otherwise write the actual line as \(b=\alpha c+\beta d\), with \(\alpha,\beta\in\mathbf Q\), and normalize \(c=1,t=d/c\). The cubic
\[
 F(t)=(\alpha+\beta t)^3-1-t^3
\]
is irreducible of degree three (its leading coefficient is nonzero, since \(\beta=1\) would hit the rational flex at \(c=0\)). Also \(\alpha=1\) and \(\alpha=\beta\) would respectively hit the rational flexes with \(d=0\) and \(b=0\), so all three equalities are excluded. Put \(S_0=\alpha+\beta t-1-t\) and \(Q_0=(\alpha+\beta t)^2-1-t^2\).

For the first ratio to be constant, the reduced polynomial \(S_0Q_0\bmod F\) must have zero \(t^2,t\) coefficients. The \(t^2\) condition gives
\[
 \alpha=\frac{(\beta+1)(\beta^2+\beta+1)}{\beta^2+4\beta+1}
\]
(the denominator has no rational root). Substitution into the \(t\)-coefficient gives
\[
 -\frac{\beta(\beta-1)(2\beta+1)(\beta^2+4\beta+7)}
              {(\beta^2+4\beta+1)^2}.
\]
Its only rational possibilities not already discarded force \((\alpha,\beta)=(1,0)\) or \((-\tfrac12,-\tfrac12)\), again excluded.

For the second ratio, the remainder of \(Q_0^2-vS_0\) must be zero. Use its constant coefficient to express \(v\) (the coefficient of \(v\) is \(1-\alpha\ne0\)). The resultant in \(\alpha\) of the cleared next two coefficients is, up to a nonzero scalar,
\[
 \beta(\beta-1)^6(\beta+2)(2\beta+1)(\beta^2+\beta+1)^2
 \left(16\beta^7+72\beta^6+129\beta^5+154\beta^4
             +261\beta^3+366\beta^2+244\beta+54\right).
\]
The degree-seven factor has values \(4,1,2,3,1\bmod5\) on \(\mathbb F_5\), with leading coefficient \(16\), so has no rational root. At \(\beta=-2,-1/2\) the two equations have no common root in \(\alpha\), and at \(\beta=0\) they force \(\alpha=1\). These exact resultant and specialization certificates are checked in the [short regression](../experiments/check_support_anchored_plane_native_conic.py). This exhausts (1) and proves the independence.

The same linear-algebra witness, with polynomial-height direction coefficients recovered from the actual plane if needed, has only boundedly many large bad prime divisors **for each plane fixed before its prime**. This observation does not cover arbitrary prime-dependent plane choices. A supplied reducible plane section with non-rational components is already trivial on rational points off their finitely many conjugate intersections, but no claim is made for general nonplanar anchored curves.
