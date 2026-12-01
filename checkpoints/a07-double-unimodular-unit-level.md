# Checkpoint: unit fixed levels have a double-unimodular outer-inner normal form

**A07 status: PROVED special reduction; full target remains OPEN.**

On the canonical one-sign tail, sort four distinct roots
\[
a<b<c<d.
\]
For a fixed level \(\tau=\pm1\), strict monotonicity of the cubic score
forces the signs to be outer-inner:
\[
+\;-\;-\;+
\quad\text{or}\quad
-\;+\;+\;-.
\]

Orient so
\[
\epsilon=f(a)+f(d)-f(b)-f(c)\in\{\pm1\}.
\]

Define the same-sign pair factors
\[
S=a+d,\quad
T=b+c,
\]
\[
A=a^2-ad+d^2+\kappa,\quad
B=b^2-bc+c^2+\kappa.
\]
Then
\[
\boxed{SA-TB=\epsilon.}
\]

Let adjacent gaps be
\[
p=b-a,\quad q=c-b,\quad r=d-c,
\]
and exterior chord cofactors
\[
L=a^2+ab+b^2+\kappa,\qquad
R=c^2+cd+d^2+\kappa.
\]
Then independently
\[
\boxed{rR-pL=\epsilon.}
\]

Thus the same record carries two determinant-\(\pm1\) matrices.  In
particular
\[
(S,T)=(A,B)=(S,B)=(T,A)=1,
\]
\[
(r,p)=(R,L)=(r,L)=(p,R)=1.
\]

The ordinary defect is
\[
h=S-T=r-p\ne0,
\]
and
\[
\boxed{(h,STpr)=1.}
\]

The four internal gcds are derivative conductors.  The two conductors in
each determinant are coprime and produce reciprocal square-modulus
congruences, e.g.
\[
TB\equiv-\epsilon\pmod{(S,A)^2},
\qquad
SA\equiv\epsilon\pmod{(T,B)^2},
\]
and analogously for the two exterior chords.



The ordinary lower-moment coordinates are also primitive.  If
\[
\mathfrak q=a^2-b^2-c^2+d^2,
\qquad
\mathcal R=(a-b)(a-c)(d-b)(d-c),
\]
then
\[
\boxed{
(h,\mathfrak q)=(h,\mathcal R)=1.
}
\]
More precisely,
\[
\mathfrak q\equiv2p(p+q)\pmod h,
\qquad
\mathcal R\equiv p^2(p+q)^2\pmod h,
\]
and \((h,6)=1\).

So the unit residual sits in the primitive \((h,q,R)\) sector of A03's
fixed-level resultant surface, not in any common-gcd degeneration.

This double-unimodular structure is compatible with the excess-scale annulus
and homogeneous-cycle normal forms.

Proof:
notes/a07-double-unimodular-unit-level.md.

Regression:
experiments/a07_double_unimodular_unit_level_checks.py.

**NEXT:** exploit the simultaneous two-matrix structure, not either
determinant in isolation.  The clean arithmetic targets are the four
derivative-conductor square moduli and the coprimality
\((h,STpr)=1\).
