# Exact dictionary: the row moment ratio is the B09 transition \(B/A\) coordinate

Date: 2026-12-04.  This note gives an exact algebraic contact between the
multi-prime secant code and the native B09 transition coordinates.  It does
not identify the rational-Haar character with the native B09 character.

Take two oriented cubic chords

\[
 c=(x,y),\qquad d=(z,w)
\]

for \(P_\kappa(X)=X^3+\kappa X\).  Use the standard gap-center notation

\[
 j=x-y,\quad S=x+y,\qquad
 k=z-w,\quad T=z+w.
\]

The C4/B09 transition coordinates already used in
\`c4-b09-native-mu-slope-normal-form.md\` are

\[
 A=k-j,\qquad
 q=T-S,\qquad
 B=kT-jS,
\]

and, with

\[
 m=j+k,\qquad p_0=S+T,
\]

they satisfy the exact identity

\[
                         2B=A p_0+m q.                                  \tag{1}
\]

## 1. The associated true moment row has exactly \((d,Q)=(A,B)\)

Form the genuine four-root signed row

\[
                        R(c,d):=(z,y;\ x,w).
\]

In the moment notation of the current multi-prime supplier,

\[
 d_R=z+y-x-w.
\]

Using \(z-w=k\) and \(x-y=j\),

\[
 \boxed{
   d_R=(z-w)-(x-y)=k-j=A.
 }                                                                      \tag{2}
\]

Its quadratic moment difference is

\[
 Q_R=z^2+y^2-x^2-w^2
    =(z^2-w^2)-(x^2-y^2)
    =kT-jS.
\]

Hence

\[
 \boxed{
   Q_R=B.
 }                                                                      \tag{3}
\]

Therefore, on \(A\ne0\),

\[
 \boxed{
   \rho_R={Q_R\over d_R}={B\over A}.
 }                                                                      \tag{4}
\]

This is an exact integer identity on the same four physical roots; no
finite-field reduction, recut, or replacement row is involved.

## 2. Relation to the native gap-center slope

Define the native transition slope

\[
                         \sigma={q\over A}.
\]

Dividing (1) by \(2A\) gives

\[
 \boxed{
   \rho_R
     ={p_0\over2}+{m\over2}\sigma.
 }                                                                      \tag{5}
\]

Thus the repeated-quadratic CRT coordinate \(\rho=Q/d\) is an affine
function of the B09 transition slope \(\sigma\), with the exact physical
coefficients

\[
                 m=j+k,\qquad p_0=S+T.
\]

On a same-score/native transition the symmetric B09 factor is

\[
                         \mu={4\sigma\over\sigma^2-1},
\]

so the vertical B09 \(\mu\)-coordinate is a two-valued rational function of

\[
 \sigma={2\rho-p_0\over m}                                               \tag{6}
\]

whenever \(m\ne0\).  The \(m=0\) and \(A=0\) lanes are exact
bounded-degree degeneracies and must be treated with their existing
separate cuts rather than by dividing by them.

## 3. What this buys for the entropy/Haar line

Suppose two physical B09 transitions are compared and converted by (2)--(4)
to two true moment rows \(R,R'\).  The unconditional projective secant code
then measures

\[
 s={\rho_R-\rho_{R'}\over A-A'}.
\]

Using (5),

\[
 s
 =
 {\,p_0-p_0'
    +m\sigma-m'\sigma'\,
  \over 2(A-A')}.                                                        \tag{7}
\]

So the three-shift rational-Haar observable

\[
 \Xi(s)=
 \left[
  \prod_{\nu=1}^3(s+\lambda_\nu)
 \right]
\]

is a genuine rational function of the existing transition variables

\[
 (A,m,p_0,\sigma;\ A',m',p_0',\sigma').
\]

No new physical roots are introduced by the observable.

This establishes a legal **coordinate embedding** of the multi-prime
entropy variable into the B09 transition state space.

## 4. What this does not buy

Equation (5) does not make the two character systems equal.

The native B09 signed theory uses a multiplicative character over the actual
finite field at the native prime, applied to literal B09 holonomy.  The
secant entropy upper uses an independent rational-prime quadratic Haar
character of the exact characteristic-zero value \(\Xi(s)\).

Moreover the coefficients \(m,p_0\) in (5) move with the physical
transition.  Therefore one may not freeze them, replace them by vertex
gauges, or claim that \(\chi_{\rm Haar}(\Xi(s))\) is a bounded product of
native \(\chi_p(\mu)\)'s without a separate theorem.

The already proved A02/B09 gauge no-go is a warning that such an
identification can fail even for closely related exact coordinates.

## 5. Precise next bridge

The useful successor is now a typed intertwining statement, not a search
for another decoder:

> retain \((A,m,p_0,\sigma)\) as genuine Hilbert coordinates through the
> existing CP35/B09 lower amplification, and show that either the
> characteristic-zero squareclass \(\Xi(s)\) is measurable through a
> bounded-complexity physical block on these coordinates, or the failure
> forces an already-paid algebraic slope / connector carrier.

The first exit would allow the dimension-free secant-Haar row contraction
to act on the same physical Hilbert vectors.  The second exit can be paid
by the existing algebraic-slope / connector incidence theorems.

No such intertwiner is claimed here.  The unrestricted scalar eighth
remains OPEN.
