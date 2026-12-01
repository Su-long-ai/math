# A08 checkpoint: varying the affine-line gaps forces the deleted exceptional slope

**Status: PROVED obstruction.**

The A08.10 affine-line family has fixed exact gaps in the pairing that
survives generic first-prime geometry.

Using the other sign-compatible pairing makes the gaps vary with the line
parameter:
\[
j=(a-b)r+b^2-a^2,\qquad
j'=(a-b)r+a^2-b^2,
\]
while keeping the same exact level
\[
t_0=2(b^6-a^6).
\]

However its secant slope is
\[
\mu=\frac{a^2+b^2}{b^2-a^2}.
\]
If \(p\mid t_0\), \(p\nmid ab\), and \(h=2(b^2-a^2)\not\equiv0\pmod p\),
then
\[
u=b^2/a^2
\]
is a nontrivial cube root of unity.  Hence
\[
u^2+u+1=0
\]
and
\[
\boxed{1+3\mu^2=0\pmod p.}
\]

If \(u=1\), then \(h=0\).  Thus every crossed pairing is removed either by
the ordinary-defect cut or by the generic exceptional-slope cut.

So the obvious attempt to repair A08.10's fixed gap pair fails **exactly** on
a main-branch deleted locus.

Proof:
[notes/a08-crossed-affine-line-exceptional-slope.md](../notes/a08-crossed-affine-line-exceptional-slope.md)

Regression:
[experiments/a08_crossed_affine_line_exceptional_slope.py](../experiments/a08_crossed_affine_line_exceptional_slope.py)

**NEXT:** a genuine varying-gap active-row countermodel must leave this
rational affine-line sixth-power mechanism and use nonlinear / isolated
fixed-level geometry.
