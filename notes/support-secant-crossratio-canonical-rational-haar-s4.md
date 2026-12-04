# Canonical secant cross-ratio and an unconditional rational-Haar \(S_4\) bound

Date: 2026-12-04.

This note extracts a second operator theorem from the exact moment-plane
secant geometry.

Unlike the near-square-root theorem, it does **not** use selected prime-name
vectors or a global prime coloring.  It uses only:

- the exact true moment coordinates;
- the fixed affine-line receiver;
- the existing bounded-degree exact curve bound in the moment plane;
- exact Haar orthogonality on \(\mathbb Q^\times\).

The result is weaker than the multi-prime high-moment theorem by one factor
\(n\) at fourth order, but it is completely canonical.

## 1. Shifted secants are ratios of coordinate differences

For a true row \(P\) at exact nonzero level \(t\), write

\[
 x(P)=d(P),\qquad
 y(P)=\rho(P)=Q(P)/d(P).
\]

Fix distinct integer shifts

\[
 \Lambda=\{\lambda_1,\ldots,\lambda_J\}
\]

of polynomial height, and define the affine projected coordinate

\[
                         X_\lambda(P)=y(P)+\lambda x(P).                 \tag{1}
\]

For two rows with \(x(P)\ne x(Q)\), their exact secant is

\[
                         s(P,Q)
 =
 {y(P)-y(Q)\over x(P)-x(Q)}.
\]

Hence the elementary exact identity

\[
 \boxed{
   s(P,Q)+\lambda
   =
   {X_\lambda(P)-X_\lambda(Q)
    \over
    x(P)-x(Q)}.
 }                                                                      \tag{2}
\]

Define the canonical rational edge observable

\[
 \mathcal S_\Lambda(P,Q)
 =
 \prod_{\lambda\in\Lambda}(s(P,Q)+\lambda).                            \tag{3}
\]

All zero factors and vertical secants may be kept in their already-paid
fixed-slope/vertical lanes.

## 2. Rectangle holonomy is a ratio of projective cross-ratios

For four moment points \(A,B,C,D\), define

\[
 \operatorname{CR}(u_A,u_B;u_C,u_D)
 =
 { (u_A-u_C)(u_B-u_D)
  \over
   (u_B-u_C)(u_A-u_D)}.                                                 \tag{4}
\]

The alternating rectangle holonomy of one shifted secant is

\[
 H_\lambda(A,B;C,D)
 =
 {
 (s(A,C)+\lambda)(s(B,D)+\lambda)
 \over
 (s(B,C)+\lambda)(s(A,D)+\lambda)
 }.
\]

Using (2),

\[
 \boxed{
 H_\lambda(A,B;C,D)
 =
 {
 \operatorname{CR}
   (X_\lambda(A),X_\lambda(B);
    X_\lambda(C),X_\lambda(D))
 \over
 \operatorname{CR}
   (x(A),x(B);x(C),x(D))
 }.
 }                                                                      \tag{5}
\]

Therefore the full canonical rectangle holonomy is

\[
 \boxed{
 H_\Lambda(A,B;C,D)
 =
 {
 \mathcal S_\Lambda(A,C)\mathcal S_\Lambda(B,D)
 \over
 \mathcal S_\Lambda(B,C)\mathcal S_\Lambda(A,D)
 }
 =
 \prod_{\lambda\in\Lambda}
 H_\lambda(A,B;C,D).
 }                                                                      \tag{6}
\]

Equivalently,

\[
 H_\Lambda
 =
 {
 \prod_{\lambda\in\Lambda}
 \operatorname{CR}(X_\lambda(A),X_\lambda(B);
                   X_\lambda(C),X_\lambda(D))
 \over
 \operatorname{CR}(x(A),x(B);x(C),x(D))^J
 }.
                                                                            \tag{7}
\]

This is a genuine four-record projective invariant.  It is not a
pair-state coboundary.

## 3. Fixing three distinct moment points: \(H_\Lambda=1\) is a nonzero bounded-degree curve

Fix \(A,B,C\), with the exact moment points of \(A\) and \(B\) distinct and
all displayed factors nonzero.  Put

\[
 c
 =
 {\mathcal S_\Lambda(B,C)
  \over
  \mathcal S_\Lambda(A,C)}
 \ne0.
\]

The equation

\[
                         H_\Lambda(A,B;C,D)=1                            \tag{8}
\]

is

\[
 \boxed{
 \mathcal S_\Lambda(B,D)
 =
 c\,\mathcal S_\Lambda(A,D).
 }                                                                      \tag{9}
\]

Write \(D=(x,y)\) and

\[
 u_{\lambda,P}=y(P)+\lambda x(P).
\]

From (2)--(3),

\[
 \mathcal S_\Lambda(P,D)
 =
 {
  \prod_{\lambda\in\Lambda}
  (u_{\lambda,P}-y-\lambda x)
 \over
  (x(P)-x)^J}.
\]

Clearing denominators in (9) gives one polynomial equation

\[
\begin{aligned}
F_{A,B,C}(x,y)
:={}&
\left[
 \prod_{\lambda}
 (u_{\lambda,B}-y-\lambda x)
\right](x(A)-x)^J\\
&-
c
\left[
 \prod_{\lambda}
 (u_{\lambda,A}-y-\lambda x)
\right](x(B)-x)^J
=0.                                                                    \tag{10}
\end{aligned}
\]

Its total degree is at most \(2J\).

### Nonidentity when \(x(A)\ne x(B)\)

As \(y\) tends formally to infinity, the ratio

\[
 {\mathcal S_\Lambda(B,D)
  \over
  \mathcal S_\Lambda(A,D)}
\]

has leading \(y\)-coefficient ratio

\[
 \left(
 {x(A)-x\over x(B)-x}
 \right)^J,
\]

which is nonconstant in \(x\).  Hence (9) cannot be an identity.

### Nonidentity when \(x(A)=x(B)\) but \(y(A)\ne y(B)\)

The denominators in the ratio agree.  For fixed generic \(x\), the two
numerator polynomials in \(y\) have root multisets

\[
 \{y(A)+\lambda(x(A)-x)\}_{\lambda\in\Lambda},
\]

and

\[
 \{y(B)+\lambda(x(B)-x)\}_{\lambda\in\Lambda}.
\]

Since the shifts are distinct and \(y(A)\ne y(B)\), these two monic
polynomials cannot be constant multiples for every \(x\).

Thus

\[
 \boxed{
 A,B\text{ distinct moment points}
 \Longrightarrow
 F_{A,B,C}\not\equiv0.
 }                                                                      \tag{11}
\]

## 4. Convert to the exact \((d,Q)\) moment plane

The existing all-curves theorem is stated in \((d,Q)\), not
\((d,\rho)\).

Substitute

\[
                         x=d,\qquad y=Q/d
\]

into (10) and multiply by a fixed power of \(d\).  On the live \(d\ne0\)
chart this produces one nonzero bounded-degree exact polynomial

\[
                         \widetilde F(d,Q)=0.                            \tag{12}
\]

Any artificial \(d=0\) component created by clearing denominators is outside
the live secant chart and belongs to the standard paid vertical lane.

Therefore the verified moment-plane theorem gives

\[
 \boxed{
 \#\{D:
 H_\Lambda(A,B;C,D)=1\}
 \le
 L_J n
 }                                                                      \tag{13}
\]

for distinct exact source moment points \(A,B\).

## 5. Coincident exact source moment points

If \(A,B\) have the same exact \((d,Q)\), then they have the same
\((x,y)\) and (8) is tautological wherever defined.

But one exact moment point has only \(L\) physical lifts at fixed nonzero
\(t\).  Hence, on a row family with weights \(b_E\),

\[
 \sum_{\substack{A,B\\
 (d,Q)(A)=(d,Q)(B)}}
 b_Ab_B
 \le
 L\beta B,                                                             \tag{14}
\]

where

\[
 B=\sum_Eb_E,\qquad
 \beta=\max_Eb_E.
\]

Thus the tautological source diagonal is already at the same or smaller
weighted scale as the generic curve contribution below.

## 6. Exact rational Haar

Use the full compact dual of \(\mathbb Q^\times\): assign independent
uniform unit-circle phases to every rational-prime generator and the finite
sign generator.  Let \(\eta\) denote the resulting random multiplicative
character.

Then for every \(r\in\mathbb Q^\times\),

\[
 \boxed{
 \mathbb E_\eta\eta(r)
 =
 {\bf1}_{r=1}.
 }                                                                      \tag{15}
\]

Define the original-weight matrix

\[
 K_\eta(P,Q)
 =
 {\bf1}_G(P,Q)
 \sqrt{b_Pb_Q}\,
 \eta(\mathcal S_\Lambda(P,Q)).                                        \tag{16}
\]

No prime-name supplier is used in this definition.

## 7. Original-weight fourth-Schatten bound

Expand

\[
 \|K_\eta\|_{S_4}^4.
\]

Haar averaging retains exactly the rectangles with

\[
                         H_\Lambda(A,B;C,D)=1.
\]

For distinct exact source moment points \(A,B\), fix \(A,B,C\).
By (13), there are at most \(Ln\) physical \(D\)'s.  Their total weight is
at most

\[
                              L n\beta.                                 \tag{17}
\]

Summing the weights of \(A,B,C\) contributes \(B^3\).  Hence the generic
part is bounded by

\[
                              L n\beta B^3.                              \tag{18}
\]

For coincident source moment points use (14), then sum \(C,D\) freely with
weight \(B^2\).  This gives

\[
                              L\beta B^3,                                \tag{19}
\]

which is dominated by (18).

Therefore

\[
 \boxed{
 \mathbb E_\eta
 \|K_\eta\|_{S_4}^4
 \le
 L_J\, n\,\beta B^3.
 }                                                                      \tag{20}
\]

Some single exact rational Haar character satisfies

\[
 \boxed{
 \|K_\eta\|_{2\to2}
 \le
 L_J\,
 (n\beta B^3)^{1/4}.
 }                                                                      \tag{21}
\]

## 8. Hard-roster interpretation

If \(b_E\asymp b\) on \(U\) records, then

\[
 B\asymp Ub,\qquad \beta\asymp b,
\]

and (21) becomes

\[
 \|K_\eta\|
 \le
 L_J\,b\,(nU^3)^{1/4}.                                                  \tag{22}
\]

Relative to the unsigned complete-square scale \(bU\), the saving is

\[
 \boxed{
 \left({n\over U}\right)^{1/4}.
 }                                                                      \tag{23}
\]

Thus every hard roster

\[
                         U\ge n^{1+\delta-o(1)}
\]

has a canonical rational-Haar fourth-Schatten saving

\[
                         n^{-\delta/4+o(1)}.                            \tag{24}
\]

This theorem does not use a short prime menu, a chosen q-vector, or a
finite-order bank coloring.

## 9. Relation to B09 cross-ratio geometry

The form (7) is structurally parallel to the existing B09 principal
identity

\[
 \operatorname{CR}_{\lambda_{\rm chord}}
 =
 \operatorname{CR}_{\mu}.
\]

Both are genuine projective four-state holonomies rather than pair-state
gauges.

However no identity between the two cross-ratios is claimed.  The B09
quantity uses the one-chord invariant \(Q_\kappa(c)/j(c)\) and the switched
kernel \(\mu(c,d)\), while (7) uses the moment projections

\[
                         \rho+\lambda d.
\]

The exact transition dictionary places both on the same physical roots but
does not identify them.

## 10. Role in the entropy program

The multi-prime theorem remains stronger:

\[
 \text{true prime-name collision geometry}
 \Longrightarrow
 \text{near-square-root all-fixed-moment upper}.
\]

The present theorem gives a robust fallback:

\[
 \text{exact moment-plane geometry alone}
 \Longrightarrow
 \text{canonical power-saving }S_4\text{ upper}.
\]

Both preserve the original weights.

What remains common to both is the positive-to-signed lower / observable
intertwining problem.

The unrestricted scalar eighth remains OPEN.
