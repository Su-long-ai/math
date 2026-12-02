# A05 — affine-center discriminant sparsity: at most two reducible shifts per source

**PROVED algebraic reduction.** For each genuine positive four-distinct source record, all but at most two total-sum shifts \(u=\Delta\Sigma\) give an irreducible affine-center curve. For each such \(u\), at most one center \(\Theta_{\mathbf Q}\) can make the discriminant square. This is a new sparsity statement for the remaining exact-shift aggregation problem.

## 1. The bivariate center curve

Use A02's natural record coordinates
\[
(\Sigma,h,\Tau,q),\quad
8t=-h^3-3h\Sigma^2+6h\Tau+6q\Sigma,
\]
and A05's affine-center identity
\[
\Theta_{\mathbf Q}
=\frac{\omega}{2}+\frac{3(y^2-z^2)}{8u},
\]
where, relative to a fixed source record,
\[
u=\Delta\Sigma,\quad z=\Delta\Tau,\quad y=\Delta q,\quad \omega=\Delta\Omega.
\]

Fix a genuine source record
\[
r_0=(S_0,h_0,T_0,q_0,\Omega_0)
\]
at the nonzero scalar level \(t\), and fix \(u\ne0\) and a rational center \(\Theta\). Put \(S=S_0+u\) and let \(H=h_1\) be the target's ordinary coordinate. The scalar identity determines
\[
q_1(H,z)
=\frac{H^3+3HS^2-6H(T_0+z)+8t}{6S}. \tag{1}
\]
The cofactor identity gives
\[
\Omega_1(H,z)
=\frac{-3H^2S+6Hq_1(H,z)-S^3+6S(T_0+z)}8. \tag{2}
\]
Set \(y=q_1-q_0\), \(\omega=\Omega_1-\Omega_0\). Clearing the center denominator gives the plane curve
\[
F(H,z):=4u\omega(H,z)+3(y(H,z)^2-z^2)-8u\Theta=0. \tag{3}
\]
It is quadratic in \(z\):
\[
F(H,z)=A(H)z^2+B(H)z+C(H),
\]
with
\[
A(H)=\frac{3(H^2-S^2)}{S^2}.
\]
The discriminant is \(D(H)=B(H)^2-4A(H)C(H)\).

After substituting the source identities for \(t,\Omega_0\), the polynomial
\[
\widetilde D(H)=S^2D(H)
\]
is monic of degree six and has no \(H^5\) term. If it is a square over \(\mathbb C[H]\), its square root must therefore be
\[
H^3+bH+c.
\]
Coefficient comparison gives
\[
b=\frac32(2S_0^2+10S_0u-4T_0+11u^2),
\]
\[
c=-3S_0^2h_0+6T_0h_0-h_0^3-24q_0u.
\]
The coefficient of \(H\) in \(\widetilde D\) must equal \(2bc\). Its exact residual is
\[
\boxed{
9u\left[
88q_0u^2+
(3h_0E+80S_0q_0)u+
2S_0h_0E+8q_0(2S_0^2-3T_0)
\right],
} \tag{4}
\]
where
\[
E=3S_0^2-6T_0+h_0^2.
\]

Thus a square discriminant necessarily forces the quadratic polynomial
\[
P_{r_0}(u)
=88q_0u^2+(3h_0E+80S_0q_0)u
+2S_0h_0E+8q_0(2S_0^2-3T_0)
\]
to vanish.

## 2. The obstruction polynomial is never identically zero on a genuine record

If \(q_0\ne0\), the leading coefficient of \(P_{r_0}\) is \(88q_0\ne0\).

Suppose \(q_0=0\). Write the four positive source roots as \(x,y,z,w\), and put
\[
\alpha=x+w,\quad \beta=y+z,\quad
\gamma=x-w,\quad \delta=y-z.
\]
Then
\[
S_0=\alpha+\beta,\quad h_0=\alpha-\beta,\quad
T_0=\frac{\alpha^2+\gamma^2+\beta^2+\delta^2}{2},
\quad \alpha^2+\gamma^2=\beta^2+\delta^2.
\]
Positivity gives \(|\gamma|<\alpha\) and \(|\delta|<\beta\). A direct simplification yields
\[
E=-2\alpha^2+4\alpha\beta+4\beta^2-6\gamma^2
=-2\beta^2+4\alpha\beta+4\alpha^2-6\delta^2.
\]
If \(\alpha\ge\beta\), use
\(\gamma^2=\beta^2+\delta^2-\alpha^2<2\beta^2-\alpha^2\)
to get
\[
E>4(\alpha+2\beta)(\alpha-\beta)\ge0.
\]
If \(\beta\ge\alpha\), the symmetric estimate gives
\[
E>4(\beta+2\alpha)(\beta-\alpha)\ge0.
\]
At equality \(\alpha=\beta\), strict positivity follows from
\(|\gamma|<\alpha\). Hence \(E>0\).

Also \(h_0\ne0\): otherwise \(\alpha=\beta\) and
\(\alpha^2+\gamma^2=\beta^2+\delta^2\) imply
\(\gamma^2=\delta^2\), so the two unordered root pairs coincide, contradicting four-distinctness.

Therefore, when \(q_0=0\),
\[
P_{r_0}(u)=h_0E(3u+2S_0)
\]
is a nonzero linear polynomial. In every genuine source case, \(P_{r_0}\) is nonzero and has degree at most two.

We conclude:

\[
\boxed{\text{For each genuine source record, at most two }u
\text{ can make }D(H)\text{ a square.}} \tag{5}
\]

Moreover, the next square-coefficient residual has \(\Theta\)-coefficient \(96u\). Since \(u\ne0\), for each such exceptional \(u\) there is at most one \(\Theta\) for which all square-discriminant conditions can hold. Thus:

\[
\boxed{\text{At most two exceptional }(u,\Theta)\text{ pairs per source.}} \tag{6}
\]

## 3. Consequence for the generic center fibres

For every other \((u,\Theta)\), \(D(H)\) is nonsquare, so the primitive part of \(F(H,z)\) is irreducible over \(\mathbb C(H)\). Any content factor divides \(A(H)\), hence is supported on \(H=\pm S\); those boundary values are impossible for positive target roots because \(|H|<S\).

The primitive curve has degree at least four: \(F\) has total degree six and its content has degree at most two. A uniform affine-curve integer-point bound therefore gives, in the box
\[
|H|\ll M,\qquad |z|\ll M^2,
\]
at most
\[
O_\eta((M^2)^{1/4+\eta})
=O_\eta(M^{1/2+2\eta})
=O_\eta(n^{1+o(1)})
\]
integer pairs \((H,z)\), since \(M=n^{2+o(1)}\). Each pair gives only \(O(1)\) target records by A02's natural-coordinate reconstruction.

So for a fixed source and fixed \((u,\Theta)\), every **generic** center bucket has at most \(n^{1+o(1)}\) physical continuations. The only possible failures of this curve bound lie in at most two source-dependent \((u,\Theta)\) buckets.

This is not yet a global bound after summing over all centers. It is a sharp algebraic reduction: the reducible center curves are confined to a two-point menu per source, rather than a positive-density family of shifts.

## 4. Next

Classify the at-most-two reducible center curves. Their quadratic-in-\(z\) factorization is linear in \(z\) on each component. The components should split into:
- a rational divisibility branch, where \(H\pm S\) divides a fixed nonzero integer and hence has divisor-many solutions; or
- a polynomial graph \(z(H)\) of degree two, whose leading coefficient is forced to be \(1/6\). On this graph \(q_1(H)\) is also quadratic, so the two physical pair-gap squares are quadratic polynomials. If either is nonsquare, the corresponding conic point bound is target-scale; if both are squares in \(\mathbb Q[H]\), all four roots are affine in \(H\). At least one coordinate is nonconstant because \(H\) varies; that coordinate is an injective affine function of \(H\), so at most \(n\) parameter values can place it in \(A\). This branch is therefore also \(O(n)\) per fixed source, \(u\), and \(\Theta\). A09's global line-pair theorem is not being used for source-to-target pairs, since its hypotheses require both blocks to lie on the line.

After this classification, use the resulting per-source center-fibre estimate with A02's hybrid exact-shift energy. The final \(\beta=0\) aggregation is still OPEN.
