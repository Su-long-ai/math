# Checkpoint: primitive determinant / derivative-conductor normal form

**A07 status: PROVED structural reduction; generic nonzero fixed-level target remains OPEN.**

On the one-sign depressed tail write a same-level record as
\[
\tau=f(x)+f(w)-f(y)-f(z)=sa-rb,
\]
where
\[
s=x+w,\quad a=x^2-xw+w^2+\kappa,
\qquad
r=y+z,\quad b=y^2-yz+z^2+\kappa.
\]

Let
\[
g=(s,r),\qquad h=(a,b),
\]
and write
\[
s=gs_0, r=gr_0, a=ha_0, b=hb_0.
\]
Then
\[
gh\mid\tau,qquad
(s_0,r_0)=(a_0,b_0)=1,
\]
and
\[
\boxed{s_0a_0-r_0b_0=\tau/(gh).}
\]
Moreover
\[
(s_0,b_0), (r_0,a_0)\mid\tau/(gh).
\]

The internal physical-pair gcds are exactly derivative conductors:
\[
(s,a)=(s,f'(x))=(s,f'(w)),\qquad
(r,b)=(r,f'(y))=(r,f'(z)).
\]
Hence
\[
\gcd((s,a),(r,b))^2\mid\tau.
\]

For every prime (p\nmid\tau), if (p) divides two of
(s,r,a,b), the two entries must be the same physical-pair corner
((s,a)) or ((r,b)).  Thus every off-level shared prime has unique
physical provenance, and a double divisibility is precisely a derivative
conductor.

Quantitatively, for (K\ge1),
\[
\#\{r:\min(|s_0|,|r_0|,|a_0|,|b_0|)\le K\}
\ll M^\eta K n.
\]
So a bad (m\ge n^{1+\delta}) level may be trimmed to
\[
|s_0|,|r_0|,|a_0|,|b_0|>n^{\delta/2}
\]
at (o(m)) cost.

Also the internal-conductor tail satisfies
\[
\#\{r:(s,a)\ge C\}
+
\#\{r:(r,b)\ge C\}
\ll M^\eta n(1+M/C).
\]
At (M\asymp n^2), conductors at least (n^{2-\delta/2}) are therefore
also (o(m)).

For (\tau=\pm1) the normal form is genuinely unimodular:
(g=h=1) and all row/cross gcds above are one.  This supplies an integer
fallback exactly when the first-prime route has no useful level prime.

Proof:
`notes/a07-primitive-determinant-conductor-normal-form.md`.

Regression:
`experiments/a07_primitive_determinant_conductor_checks.py`.

**NEXT:** split a hypothetical large shifted two-sum intersection by reusable
internal derivative conductor.  Feed the conductor-rich side to main's
composite-prefix/root-row machinery; on the primitive side retain the fixed
determinant reciprocal congruences instead of adding another near-injective
pair code.
