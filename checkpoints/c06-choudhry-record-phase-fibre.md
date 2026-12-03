# C06 checkpoint — the nonlinear Choudhry exact-level family also has bounded physical record-phase fibres

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED non-radial exact-carry control theorem. Scalar eighth remains open.

The previous C06 checkpoint showed that the critical A08 taxicab affine
family has an absolute rooted fibre for the **physical product**
record phase
\[
\Phi(q,d)=\theta(c,d)\theta(c',d').
\]

A natural concern is that this may be an artifact of radiality modulo \(p\).
A08 has a second, genuinely nonlinear fixed-level obstruction based on
Choudhry's quadratic four-cube identity.  Its exact gap pair varies with the
parameter and can be made injective.

This checkpoint computes the same physical record phase on that nonlinear
family.

Result:

> for every generic fixed source parameter, a prescribed nonzero product
> phase has at most **18** target parameters on the entire Choudhry family.

Thus the two strongest known one-parameter exact-level countermodels both
support, rather than refute, bounded product-phase fibres.

---

## 1. Quadratic exact-level family

Take the pure cube
\[
P(X)=X^3.
\]

Let \(b\) satisfy
\[
b^2-b+1=0
\]
modulo the first prime.  Equivalently \(b\) is a primitive sixth root and
\[
b^3=-1.
\]

For parameter \(u\), define
\[
x(u)=2(b+1)u^2+4u+1,
\]
\[
y(u)=2(b+1)u^2-(b-3)u-b,
\]
\[
z(u)=2(b+1)u^2+(b+5)u-b+2,
\]
\[
w(u)=2(b+1)u^2+4u-b+2.
\]

Choudhry's identity gives
\[
\boxed{
x(u)^3-y(u)^3-z(u)^3+w(u)^3=b^3+1.
}
\]

When \(b^3+1\) is a nonzero integer multiple of \(p\), every parameter gives
one exact-\(t\) record
\[
q_u=(c_u,c'_u),
\]
with
\[
c_u=(x(u),y(u)),
\qquad
c'_u=(z(u),w(u)).
\]

Unlike the radial taxicab family, both chord gaps vary with \(u\).

---

## 2. Physical B09 phase as a rational function of the target parameter

Fix a source parameter \(r\), and let \(s\) be the target parameter.

For one crossed chord pair use the genuine B09 quotient phase
\[
\theta=\lambda/\mu,
\]
where
\[
\lambda
=
\frac hg\alpha-\alpha^{-1},
\qquad
\alpha=\frac{j}{j'},
\]
and for pure cubes
\[
\mu
=
\frac{
(z-x)Q(w,y)-(w-y)Q(z,x)
}{
z^3-x^3
},
\qquad
Q(a,b)=a^2+ab+b^2.
\]

Define
\[
\theta_1(r,s)=\theta(c_r,c_s),
\]
\[
\theta_2(r,s)=\theta(c'_r,c'_s).
\]

The physical exact-record phase is
\[
\boxed{
\Phi(r,s)=\theta_1(r,s)\theta_2(r,s).
}
\]

Before using the sixth-root relation, direct symbolic cancellation gives
\[
\deg_s \operatorname{num}\theta_i\le9,
\qquad
\deg_s \operatorname{den}\theta_i\le4.
\]

Therefore
\[
\deg_s \operatorname{num}\Phi\le18,
\qquad
\deg_s \operatorname{den}\Phi\le8.
\]

---

## 3. Reduction by \(b^2-b+1=0\)

Reduce the numerator and denominator coefficients modulo
\[
b^2-b+1.
\]

After reduction,
\[
\boxed{
\deg_s \operatorname{num}\Phi=18,
\qquad
\deg_s \operatorname{den}\Phi=8
}
\]
for every generic source.

More precisely, the coefficient of \(s^{18}\) in the reduced numerator is
\[
\boxed{
-2239488\,r(b-1)(r+1).
}
\]

Since a primitive sixth root has
\[
b\ne1,
\]
this coefficient is nonzero whenever
\[
\boxed{
r\ne0,-1.
}
\]

The reduced denominator has degree at most \(8\); its leading coefficient is
\[
-11664\,r^2(r+1)^2\,\mathcal D_b(r),
\]
for one explicit degree-six polynomial \(\mathcal D_b\).  If this leading
coefficient vanishes, the denominator degree only drops, which does not
weaken the fibre bound below.

Thus \(\Phi(r,s)\) is never constant in \(s\) on the generic source range
\(r\ne0,-1\).

---

## 4. Fixed-phase fibre

Fix a generic source \(r\) and a prescribed phase
\[
\varphi\in\mathbf F_p.
\]

The equation
\[
\Phi(r,s)=\varphi
\]
becomes
\[
\operatorname{num}\Phi(r,s)
-
\varphi\operatorname{den}\Phi(r,s)
=
0.
\]

Because the numerator has degree \(18\), the denominator has degree at most
\(8\), and the \(s^{18}\) coefficient is independent of \(\varphi\) and
nonzero, the resulting polynomial has degree exactly \(18\).

Therefore
\[
\boxed{
\#\{s:\Phi(r,s)=\varphi\}\le18.
}
\]

All B09 genericity exclusions only remove target parameters and hence can
only decrease this fibre.

---

## 5. Comparison with the radial critical-height family

C06 now has two independent exact-carry controls.

### Critical taxicab affine family
At the actual \(M\asymp n^2\) scale,
\[
\#\{s:\Phi(r,s)=\varphi\}\le4.
\]

### Choudhry quadratic family
With varying exact gap pair,
\[
\#\{s:\Phi(r,s)=\varphi\}\le18.
\]

The second family is genuinely non-radial and survives exact
\((t,j,j')\)-injectivity; its only known structural concentration is the
ordinary-defect coordinate identified by A08.

So bounded product-phase fibre is not a peculiarity of the radial A08.17
model.

---

## 6. Scope

The Choudhry prime uses the sixth-root condition
\[
p\equiv1\pmod6,
\]
whereas the strongest C04 target-row irreducibility theorem is optimized for
the \(p\equiv11\pmod{12}\) first-prime bank.

Therefore this checkpoint is a **stress control**, not a direct theorem on
the final retained prime bank.

Its value is adversarial:

- a nonlinear exact-level family with linearly many active rows exists;
- exact gap-pair injectivity can hold;
- yet the correct shared-character record phase still has absolute fibres.

A counterexample to the current C04 successor must use structure more
complicated than either known one-parameter fixed-level family.

---

## 7. Highest-value successor

The remaining plausible counterexamples are genuinely multi-parameter:

1. unions of several same-level algebraic families whose cross-family
   records mix;
2. non-Sidon same-level pair-sum sets;
3. a surface-like exact-\(t\) carrier where one target row contains
   polynomially many records and the product phase is constant on a curve.

A08's two- and three-family Choudhry audits found **zero mixed exact-\(t\)
records** in their tested ranges, so the next C06 search should target a
non-Sidon multi-family construction rather than another isolated curve.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
