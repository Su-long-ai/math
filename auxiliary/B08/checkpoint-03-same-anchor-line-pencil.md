# B08 checkpoint 03 — the A08 base point has only one rational line direction

**Status: exact same-anchor obstruction proved.** This rules out one simple way to inflate the known affine family; it does not rule out lines based at different points of the same cubic level.

## 1. Line criterion

Let
\[
F(X_1,X_2,X_3,X_4)=X_1^3-X_2^3-X_3^3+X_4^3
\]
and take the A08 base point and direction
\[
A_0=(5661696,10893168,54336,2808),
\]
\[
V_0=(289,78,2809,2808).
\]
The known affine line \(A_0+rV_0\) lies on the nonzero level
\[
F(A_0)=-1111111014653925143040.
\]

For a rational direction \(V=(a,b,c,d)\), the polynomial \(F(A_0+rV)\) is constant in \(r\) exactly when
\[
F(V)=0,
\]
\[
A_{01}^2a-A_{02}^2b-A_{03}^2c+A_{04}^2d=0,
\]
\[
A_{01}a^2-A_{02}b^2-A_{03}c^2+A_{04}d^2=0.
\]
The last two equations are the linear and quadratic Taylor coefficients, respectively; omitting either would admit false directions.

## 2. Exact elimination in the chart \(a\ne0\)

Scale \(a=1\), write \(y=b/a\), \(z=c/a\), and solve the linear condition for \(d/a\):
\[
\frac da=\frac{-A_{01}^2+A_{02}^2y+A_{03}^2z}{A_{04}^2}.
\]
Substitute this expression into the remaining quadratic and cubic direction equations, and eliminate \(z\). The exact resultant, up to a nonzero rational factor, is
\[
(289y-78)\,Q_5(y),
\]
where
\[
\begin{aligned}
Q_5(y)={}&369923934026025643521092556463317124636997180605691y^5\\
&-499740566869442210417638122550347610932921842900166y^4\\
&+270045343099952136464945052350847334779824129473644y^3\\
&-72962331890156094041502649403144396527074249464472y^2\\
&+9856679724351180111415676792092008902020923379632y\\
&-532626165683522827493579935707736136251714686048.
\end{aligned}
\]

The leading coefficient is nonzero modulo 43, and
\[
Q_5(y)\pmod {43}
\]
is a nonzero scalar multiple of
\[
y^5+2y^4+8y^3+6y^2-19y+9,
\]
which is irreducible over \(\mathbb F_{43}\). By the rational-root theorem, \(Q_5\) has no rational root. Thus the only rational possibility in this chart is
\[
y=78/289.
\]
Substitution back into the two direction equations gives the common \(z\)-factor
\[
289z-2809,
\]
so \(z=2809/289\), and the solved linear equation gives \(d/a=2808/289\). This is precisely \(V_0\), up to scale.

## 3. The omitted chart \(a=0\)

Set \(a=0\) before elimination. The resultant of the remaining two direction equations with respect to \(c\) is a nonzero constant times \(b^6\). Hence \(b=0\); substituting this into the equations forces \(c=d=0\), which is not a projective direction.

Therefore the \(a=0\) chart contributes no nonzero rational direction.

## 4. Conclusion and scope

\[
\boxed{\text{The only rational line direction through }A_0
\text{ contained in }F=F(A_0)\text{ is }V_0.}
\]

This is an exact obstruction to the proposed same-anchor pencil construction: one cannot obtain a second rational line through the A08 base point and use it to manufacture a multi-direction family there.

It does **not** say that the cubic level has only one rational line globally, nor that another base point on the same level cannot support a different rational direction. It also does not affect the genuine high-height cycles from B08 checkpoint 01, which use many distinct physical anchors.

## 5. Next step

Move the line search to different base points \(A\) on the same nonzero level. The relevant system is
\[
F(V)=0,\qquad
\sum_i\varepsilon_i A_iV_i^2=0,\qquad
\sum_i\varepsilon_i A_i^2V_i=0,\qquad
F(A)=T,
\]
with \(\varepsilon=(1,-1,-1,1)\). Search for two distinct rational directions based at distinct integral \(A,A'\) with the same \(T\), then test whether their coordinate projections can share one sparse root set without collapsing to the A08 fixed-ratio construction. Any proposed extension must retain both high switch heights and be checked for unique four-root supports and private-companion cycles.

This checkpoint is a side obstruction only; the main B08 target—one fixed \((p,T)\) with superlinear many unique high-height four-root supports—remains OPEN.


## Source pins

- B08 task packet: auxiliary/2026-12-02/B08.md, blob 065c65491a2ed0dc2c5ce65ca3630921eb136355.
- A08 critical-height affine construction supplying \(A_0,V_0\): notes/a08-critical-height-affine-taxicab-obstruction.md, blob e1af866c34f62a61d1d8f0ab2079d6847c467f06 on research/a08-counterexample-lab.
- Live integrator synthesis read before this pass: checkpoints/integrator-main-agent-synthesis-2026-12-02.md, main blob 0161eab201cb8911f7365708e095e6f4141bb5d4.
