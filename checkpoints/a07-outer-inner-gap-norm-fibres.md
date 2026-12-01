# Checkpoint: outer-inner fixed levels are almost injective in (h,p)

**A07 status: PROVED pointwise theorem; full generic target remains OPEN.**

In the outer-inner ordered sector
\[
a<b<c<d,\qquad
\tau=f(a)+f(d)-f(b)-f(c)\ne0,
\]
put adjacent gaps
\[
p=b-a,\quad q=c-b,\quad r=d-c,
\]
ordinary defect
\[
h=r-p,
\]
and
\[
X=2p+h,\qquad
Y=2(p+q)+h.
\]

Then
\[
16R=(X^2-h^2)(Y^2-h^2),
\]
and the fixed-level resultant identity becomes
\[
\boxed{
3(X^2-h^2)Y^2-12q_2^2
=
h(3hX^2+h^3+16\kappa h-16\tau),
}
\]
where \(q_2\) is the ordinary square defect.

For fixed \((\tau,h,p)\), if the right side is nonzero this is a binary
quadratic norm in \((Y,q_2)\), giving
\[
m_{\tau,h,p}\ll M^\eta.
\]

The homogeneous resonance is completely target-sized:

- if \(h=0\),
  \[
  \tau=3p(c-a)(c+a+p),
  \]
  so the entire sector is divisor-sized;
- if \(h\ne0\), resonance means
  \[
  h(3X^2+h^2+16\kappa)=16\tau.
  \]
  Hence only \(M^{o(1)}\) resonant \((h,p)\) pairs occur, and each has at
  most \(O(n)\) actual records.

Therefore, after deleting \(M^\eta n\) records, every exact
\[
(h,p)
\]
fibre is \(M^\eta\).

A superlinear outer-inner fixed level is consequently broad in
\(M^{-o(1)}m\) ordered adjacent-gap codes.

Proof:
notes/a07-outer-inner-gap-norm-fibres.md.

Regression:
experiments/a07_outer_inner_gap_norm_checks.py.
