# A07 — corrected tangent excess for every fixed cubic

**Status: PROVED by exact transfer from A02.**  The generic nonzero fixed-level target remains open.

A02's positive tangent-excess identity was stated for the pure cube.  After the integral depressed-coordinate change, every fixed cubic acquires only one extra quadratic term in the resultant surface.  Subtracting its exact second difference restores the same positive quartic excess and therefore the same \(K^{3/4}\) counting cut.

Let
\[
f(u)=u^3+\kappa u,
\]
and consider a four-distinct record at fixed nonzero scalar level
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4).
\]
Put
\[
h=u_1-u_2-u_3+u_4,
\qquad
q=u_1^2-u_2^2-u_3^2+u_4^2,
\]
and
\[
R=(u_1-u_2)(u_1-u_3)(u_4-u_2)(u_4-u_3)\ne0.
\]

Because the pure cubic defect is \(\ell_3=\tau-\kappa h\), the four-point identity becomes
\[
\boxed{
12R=h^4+4\kappa h^2+3q^2-4\tau h.
}
\tag{1}
\]

For a second record on the same level write
\[
(H,Q,R').
\]
Let
\[
d=H-h,\qquad s=Q-q.
\]

## 1. Exact corrected excess

The ordinary tangent linearization of (1) contains the derivative
\[
4h^3+8\kappa h-4\tau.
\]
Define
\[
\begin{aligned}
\mathcal E^\sharp_{(h,q)}(H,Q)
:={}&12(R'-R)
-(4h^3+8\kappa h-4\tau)(H-h)\\
&-6q(Q-q)-4\kappa(H-h)^2.
\end{aligned}
\tag{2}
\]
Then direct subtraction gives
\[
\boxed{
\mathcal E^\sharp
=
(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2.
}
\tag{3}
\]

The extra \(\kappa\)-term disappears exactly because
\[
4\kappa(H^2-h^2)
-8\kappa h(H-h)
-4\kappa(H-h)^2=0.
\]

Thus
\[
\mathcal E^\sharp\ge0,
\]
with equality only when
\[
(H,Q)=(h,q),
\]
and hence \(R'=R\).

Moreover,
\[
\boxed{
\mathcal E^\sharp\ge \frac{(H-h)^4}{3},
\qquad
\mathcal E^\sharp\ge3(Q-q)^2.
}
\tag{4}
\]

So the positive anisotropic geometry used by A02 survives for every fixed cubic after one explicit second-order correction.

## 2. Pointwise near-excess partner count

If
\[
0\le\mathcal E^\sharp\le K,
\]
then
\[
|H-h|\ll K^{1/4},
\qquad
|Q-q|\ll K^{1/2}.
\]
Hence there are
\[
O(1+K^{3/4})
\]
possible integer pairs \((H,Q)\).

For each fixed \((\tau,H,Q)\), equation (1) fixes \(R'\).  The existing fixed-resultant shape theorem for a fixed cubic gives only
\[
O_{P,\eta}(M^\eta)
\]
actual four-distinct records in that cell.  Therefore for every fixed first record,
\[
\boxed{
\#\{r':0\le\mathcal E^\sharp_r(r')\le K\}
\ll_{P,\eta}M^\eta(1+K^{3/4}).
}
\tag{5}
\]

This is a **local** bound.  If one fixed level contains \(m_\tau\) records, then inside that level
\[
\boxed{
N_\tau^\sharp(K)
\ll_{P,\eta}
M^\eta m_\tau(1+K^{3/4}).
}
\tag{6}
\]

## 3. Consequence for a superlinear fixed level

Suppose
\[
m_\tau\ge n^{1+\delta}.
\]
Fix \(\rho>0\), and choose the harmless \(\eta\) sufficiently small relative to \(\rho,\delta\).  Taking
\[
K=m_\tau^{4/3-\rho}
\]
in (6) yields
\[
N_\tau^\sharp(K)
\ll
M^\eta m_\tau^{2-3\rho/4}
=o(m_\tau^2).
\tag{7}
\]

Hence asymptotically almost every ordered pair of records on a genuinely superlinear nonzero level may be required to satisfy
\[
\boxed{
\mathcal E^\sharp_r(r')
>
m_\tau^{4/3-\rho}.
}
\tag{8}
\]

This is stronger for A07 than the global fifth-scale use of A02: it is normalized directly by the actual population of the one bad fixed level.

## 4. Interpretation

The correction in (2) is not an approximation and does not assume \(\kappa\ge0\).  The raw tangent excess for \(u^3+\kappa u\) can lose positivity when \(\kappa<0\); the corrected excess removes exactly the quadratic curvature contributed by the linear term in the original cubic.

Thus the generic fixed-level residual can be trimmed to be strongly non-near-tangent on the exact quartic/resultant surface for **every** fixed integral cubic.

This result will be combined with the A07 product-coordinate low-codegree theorems and the rooted defect factorization.
