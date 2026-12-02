# B08 checkpoint 04 — rational line directions are controlled by a square class and a cube class

**Status:** exact direction criterion proved; exhaustive finite search through coordinate height 10,000 finds no new nondegenerate direction on the A08 level beyond its symmetry orbit. This does not classify directions of unbounded height and does not rule out nonlinear multi-parameter families.

## 1. Exact line criterion

Let
\[
F(X)=X_1^3-X_2^3-X_3^3+X_4^3,
\qquad \varepsilon=(1,-1,-1,1).
\]
Suppose \(A+rV\) is a rational affine line contained in \(F(X)=T\ne0\), with
\(V=(a,b,c,d)\) and all four coordinates nonzero. Expanding gives
\[
F(A+rV)=F(A)
+3r\sum_i\varepsilon_i A_i^2V_i
+3r^2\sum_i\varepsilon_i A_iV_i^2
+r^3F(V).
\]
Thus
\[
F(V)=0,\qquad
Q_V(A):=\sum_i\varepsilon_iV_iA_i^2=0,\qquad
L_V(A):=\sum_i\varepsilon_iV_i^2A_i=0. \tag{1}
\]

The quadric \(Q_V=0\) has \(V\) as a rational point, and \(L_V=0\) is exactly its tangent plane at \(V\). On that plane choose
\[
D_1=(b^2,a^2,0,0),\qquad
D_2=(c^2,0,a^2,0).
\]
For \(a\ne0\), the plane is spanned by \(V,D_1,D_2\). Since \(Q_V(V)=0\) and its polar form pairs \(V\) to zero with every vector in the tangent plane, the restriction to the quotient by \(V\) is the binary quadratic
\[
Q_V(xD_1+yD_2)=A_1x^2+2B_1xy+C_1y^2,
\]
where
\[
A_1=ab(b^3-a^3),\quad
B_1=ab^2c^2,\quad
C_1=ac(c^3-a^3).
\]
Its discriminant is
\[
\begin{aligned}
B_1^2-A_1C_1
&=a^5bc\,(b^3c^3-(b^3-a^3)(c^3-a^3))\\
&=a^5bc\,d^3\\
&=(a^2d)^2(abcd),
\end{aligned}
\]
using \(F(V)=0\).

Therefore a rational point \(A\not\parallel V\) on the tangent conic can exist only if
\[
\boxed{abcd\in(\mathbb Q^\times)^2.} \tag{2}
\]
If \(abcd\) is nonsquare, the two tangent generators are conjugate over a quadratic extension; their only rational intersection is \(V\). Then \(A\parallel V\), forcing \(F(A)=0\), contrary to \(T\ne0\).

## 2. The second condition: the level must match a tangent-generator cube class

When \(abcd=s^2\), the two tangent-cone generators are rational. In the above chart they can be taken as
\[
W_\pm=C_1D_1+(-B_1\pm a^2ds)D_2.
\]
Every rational solution of (1) lies in one of the two planes
\[
A=\lambda V+\mu W_\pm.
\]
The two mixed terms in \(F(\lambda V+\mu W_\pm)\) vanish by (1), so
\[
F(\lambda V+\mu W_\pm)=\mu^3F(W_\pm).
\]
Consequently a rational line of direction \(V\) lies on the nonzero level \(F=T\) if and only if at least one generator satisfies
\[
\boxed{T/F(W_\pm)\in(\mathbb Q^\times)^3.} \tag{3}
\]
This is invariant under rescaling \(V\) or \(W_\pm\). For a fixed direction and fixed nonzero T, each generator gives at most one geometric affine line (the parameter \(\lambda\) merely shifts the base point along that line). Thus there are at most two rational lines with a fixed direction.

## 3. Exact A08 recovery and a new square-product candidate

For
\[
V_0=(289,78,2809,2808),\qquad
A_0=(5661696,10893168,54336,2808),
\]
we have
\[
\sqrt{V_{0,1}V_{0,2}V_{0,3}V_{0,4}}=421668.
\]
The two primitive tangent generators are
\[
W_+=(5661407,10893090,51527,0),
\]
\[
W_-=(10997447,-21153678,132719,0).
\]
The first satisfies
\[
A_0=V_0+W_+,\qquad F(W_+)=F(A_0)=T_0,
\]
where
\[
T_0=-1111111014653925143040.
\]
The second has
\[
T_0/F(W_-)=-193761005/1882638427,
\]
which is not a rational cube. Thus the exact A08 line is recovered as one tangent branch, and its other branch is excluded by the cube-class condition.

The finite square-product scan found one further nondegenerate primitive direction:
\[
V_1=(243,484,1587,1600),\qquad
\sqrt{V_{1,1}V_{1,2}V_{1,3}V_{1,4}}=546480.
\]
Its two primitive tangent generators are
\[
(41393077,29159676,-1741707,0),\quad
(6356119,-4389228,557271,0).
\]
Their level ratios are respectively
\[
-\frac{4769535605485599}{198032071825600000},
\qquad
-\frac{9603394749}{2948800000},
\]
neither a rational cube. Hence this new direction does not support a line on the A08 level \(T_0\), despite passing the necessary square-class test.

## 4. Exact finite search and its scope

Two exact scans were run:

1. For positive nondegenerate directions, enumerate
   \[
   a^3+d^3=b^3+c^3,\quad
   1\le a\le d\le10000,\quad 1\le b\le c\le10000,
   \]
   and match the squarefree kernels of \(ad\) and \(bc\), which is equivalent to \(abcd\) being a square. After primitive normalization and quotienting by swapping the two pair representations, exactly two classes occur:
   \[
   (78,289,2808,2809),\qquad(243,484,1587,1600).
   \]
   The first is a signed/projective symmetry of \(V_0\); the second fails (3) for \(T_0\).

2. Repeated-coordinate directions reduce, up to coordinate/sign symmetries, to \(V=(a,a,b,b)\). The nonzero tangent-generator cube class is represented by \(2(b^6-a^6)\). The exact scan of
   \[
   1\le a,b\le10000,\quad a\ne b,\quad
   T_0/[2(b^6-a^6)]\in(\mathbb Q^\times)^3
   \]
   found zero matches.

All sign patterns with positive product reduce to the positive equal-sum-of-two-cubes scan after permuting the two positive and two negative terms. The A08 direction has 24 projective signed-permutation directions; the four copies preserving the positive-root orthant are just role symmetries of the same physical four-root supports, not new supports.

**Finite-search limitation:** the scans cover direction coordinates of absolute value at most 10,000. They do not prove that no further rational direction exists at larger height. The cube-class criterion (3), not the finite scan, is the proved result.

## 5. Mathematical consequence for B08

The “different line directions on one common level” route has now been sharpened:

- a nonzero-level rational line must lie over a square-product direction;
- it must pass a second, exact cube-class test;
- the A08 direction passes exactly one tangent branch;
- the first distinct nondegenerate square-product candidate found through height 10,000 fails the cube-class test;
- repeated-coordinate directions have no match through height 10,000.

This explains why simply searching more taxicab equalities is unlikely to produce a superlinear family on \(T_0\). The remaining line-family question is the global rational-point problem for (2)–(3), not a generic line search.

The next move is to leave the one-line architecture unless a new direction passes the cube-class gate. Search for a genuinely nonlinear multi-parameter family on \(F(X)=T_0\), retaining both high projective switch heights and unique four-root supports. The existing 8-cycle and cycle-free controls remain unchanged. No superlinear family and no asymptotic upper bound are claimed.
