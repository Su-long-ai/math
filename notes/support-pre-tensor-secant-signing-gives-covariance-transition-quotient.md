# Pre-tensor secant signing gives a type-correct covariance transition quotient

Date: 2026-12-04.

The previous no-go distinguishes two operations:

- assigning the secant Haar after \((E,F)\) has become one covariance state
  gives only a diagonal gauge;
- assigning it while \(E,F\) are still the two endpoints of a record-pair
  matrix gives a genuine edge signing.

This note records the correct composition:

\[
 \boxed{
   \text{sign the record-pair operator first, then tensor-square it.}
 }
\]

The result is an exact covariance-transition character, with the same
product weights as the spectral tensor-square state space and a
near-\(B\beta\) operator bound.

It is an upper theorem only.

## 1. Original-weight signed record-pair operator

Use the same hard exact-level row set and genuine weights \(b_E\) as in
\`support-canonical-secant-haar-original-weight-moments.md\`.

Let

\[
 B=\sum_Eb_E,\qquad \beta=\max_Eb_E.
\]

After the lawful global bank-role coloring, define

\[
 A_\Lambda(E,F)
 =
 \mathcal S_\Lambda(s(E,F))
 =
 \prod_{j=1}^J(s(E,F)+\lambda_j).                                      \tag{1}
\]

For one finite-order rational-prime Haar character \(\eta\), put

\[
 \boxed{
 K_\eta(E,F)
 =
 {\bf1}_G(E,F)\,
 \sqrt{b_Eb_F}\,
 \eta(A_\Lambda(E,F)).
 }                                                                      \tag{2}
\]

For every fixed \(\epsilon>0\), the original-weight moment theorem gives
one \(\eta\) with

\[
 \boxed{
 \|K_\eta\|_{2\to2}
 \le
 L_\epsilon
 \sqrt{B\beta}
 \left({B\over\beta}\right)^\epsilon.
 }                                                                      \tag{3}
\]

The exact finite-\(2k\) version is

\[
 \|K_\eta\|
 \le
 L_k
 B^{1/2+1/(2k)}
 \beta^{1/2-1/(2k)}.                                                     \tag{4}
\]

## 2. Tensor square on covariance states

Now pass to

\[
 \mathsf H_{\rm cov}
 =
 \ell^2(\mathcal E)
 \otimes\overline{\ell^2(\mathcal E)}.
\]

A basis state is the ordered physical pair

\[
                         \mathbf s=(E,F)
\]

with native covariance atom

\[
                         \omega_{\mathbf s}=b_Eb_F.                     \tag{5}
\]

Form

\[
 \boxed{
 \mathbb K_\eta
 =
 K_\eta\otimes\overline{K_\eta}.
 }                                                                      \tag{6}
\]

Its kernel from \((E,F)\) to \((E',F')\) is

\[
\begin{aligned}
\mathbb K_\eta((E,F),(E',F'))
&=
{\bf1}_G(E,E'){\bf1}_G(F,F')\\
&\quad\times
\sqrt{b_Eb_Fb_{E'}b_{F'}}\\
&\quad\times
\eta\!\left(
 {A_\Lambda(E,E')\over A_\Lambda(F,F')}
\right).
\end{aligned}                                                           \tag{7}
\]

Since

\[
 \sqrt{b_Eb_Fb_{E'}b_{F'}}
 =
 \sqrt{\omega_{(E,F)}\omega_{(E',F')}},
\]

(7) has **exactly** the covariance transition weight used in the spectral
tensor-square framework.

No weight is copied or re-normalized.

## 3. The rational phase is now a genuine transition phase

Define

\[
 \boxed{
 \Theta_\Lambda
   ((E,F),(E',F'))
 =
 {A_\Lambda(E,E')\over A_\Lambda(F,F')}.
 }                                                                      \tag{8}
\]

Unlike the post-tensor state label
\(A_\Lambda(E,F)\), the quantity (8) depends on both ends of the covariance
transition.

It cannot be removed by a diagonal conjugation merely from its definition.

On a closed covariance chain

\[
 (E_0,F_0)\to\cdots\to(E_{\ell-1},F_{\ell-1})
 \to(E_0,F_0),
\]

its total rational holonomy is

\[
 \boxed{
 \prod_{i=0}^{\ell-1}
 \Theta_\Lambda((E_i,F_i),(E_{i+1},F_{i+1}))
 =
 {
  \prod_i A_\Lambda(E_i,E_{i+1})
  \over
  \prod_i A_\Lambda(F_i,F_{i+1})
 }.
 }                                                                      \tag{9}
\]

There is no telescoping.  The numerator and denominator are the canonical
one-chain secant holonomies of the two physical chains.

Thus (8) is the type-correct rational analogue of the native B09 tensor
quotient

\[
 {\bar\varphi(E,E')\over\bar\varphi(F,F')}.
\]

## 4. Covariance operator norm is the square of the record-pair norm

By the Hilbert tensor product identity,

\[
 \boxed{
 \|\mathbb K_\eta\|_{2\to2}
 =
 \|K_\eta\|_{2\to2}^2.
 }                                                                      \tag{10}
\]

Therefore (4) gives

\[
 \boxed{
 \|\mathbb K_\eta\|
 \le
 L_k
 B^{1+1/k}\beta^{1-1/k}.
 }                                                                      \tag{11}
\]

For arbitrary fixed \(\epsilon>0\),

\[
 \boxed{
 \|\mathbb K_\eta\|
 \le
 L_\epsilon
 B\beta
 \left({B\over\beta}\right)^{2\epsilon}.
 }                                                                      \tag{12}
\]

This is the near-\(B\beta\) covariance scale.

For the genuine reciprocal-row weights

\[
 b_E={1\over n^2N_{g(E)}},
 \qquad
 B={A_t\over n^2},
 \qquad
 \beta\le n^{-2},
\]

one obtains

\[
 \boxed{
 \|\mathbb K_\eta\|
 \le
 L_\epsilon
 {A_t\over n^4}
 \left({B\over\beta}\right)^{2\epsilon}.
 }                                                                      \tag{13}
\]

Again no dyadic equalization is used.

## 5. Exact comparison with the native spectral tensor

The spectral branch has

\[
 \mathcal R_\chi((E,F),(E',F'))
 \sim
 \sqrt{\omega_{(E,F)}\omega_{(E',F')}}
 \,
 \chi\!\left(
   {\bar\varphi(E,E')\over\bar\varphi(F,F')}
 \right)
\]

on the corresponding physical boundary relation.

Equation (7) has the same:

- covariance state \((E,F)\);
- product atom \(b_Eb_F\);
- square-root transition normalization;
- quotient orientation between the two chains.

The only difference is the exact transition observable:

\[
 \boxed{
 \text{native: }
 {\bar\varphi(E,E')\over\bar\varphi(F,F')},
 \qquad
 \text{entropy: }
 {A_\Lambda(E,E')\over A_\Lambda(F,F')}.
 }                                                                      \tag{14}
\]

So the earlier **state-space mismatch is removed** by signing before the
tensor lift.

## 6. What this does not prove

The spectral positive/nonprincipal transfer produces a large mode for a
native B09 character only after paying the effective support of the native
cycle holonomy.

Nothing in the present theorem says that the same positive cycle source has
a large rational-Haar mode for (9).

Indeed, averaging \(\eta\) in

\[
 \sum_C B_C\,
 \eta\!\left(
   \prod_iA_\Lambda(E_i,E_{i+1})
 \right)
\]

measures collision energy of the canonical rational cycle holonomy.  A
positive cycle source may be highly dispersed in that holonomy, in which
case no large nontrivial rational mode follows from positivity alone.

Thus one must not multiply the native B09 lower and the rational operator
upper as independent gains.

## 7. Updated bridge

The rational entropy line now has a fully type-correct covariance
transition operator with exact original weights.

The remaining problem is no longer

- record versus covariance state;
- weight normalization;
- Hilbert dimension;
- or post-tensor gauge cancellation.

It is purely a **mode-selection / observable-intertwining** problem:

> either show that the positive/native spectral source has a large component
> in one of the rational modes (8), or prove a deterministic relation
> between the native B09 quotient in (14) and the canonical secant quotient
> on the same covariance transitions.

The unrestricted scalar eighth remains OPEN.
