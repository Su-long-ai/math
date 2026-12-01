# A01 checkpoint — bounded quadratic-chirp frame for endpoint transitions

**CLAIM — PROVED complete-field kernel; main theorem OPEN.**

For
\[
\phi(u)=3au^2+2bu
\]
and a nonzero transition gap \(h\),
\[
\xi=\phi(u+h)-\phi(u)
\]
is an affine bijection in \(u\), and
\[
\boxed{
12ah[P(u+h)-P(u)]
=
\xi^2+(12ac-4b^2)h^2+3a^2h^4.
}
\]

Hence the full cubic transition phase becomes
\[
\tau_h(\xi)
=
\frac{\xi^2}{12ah}
+\frac{(12ac-4b^2)h}{12a}
+\frac{ah^3}{4}.
\]

For every nonzero additive frequency \(s\), the normalized vectors
\[
v_h(\xi)=p^{-1/2}e_p(s\tau_h(\xi))
\]
have Gram matrix equal, up to diagonal unitary conjugation, to
\[
I+p^{-1/2}\times(\text{Paley character matrix}).
\]
Therefore
\[
\boxed{
\sum_\xi
\left|
\sum_{h\ne0}a_h e_p(s\tau_h(\xi))
\right|^2
\le
2p\sum_h|a_h|^2.
}
\]

This is a bounded-frame large sieve for the **full endpoint cubic
transition**, not just its cofactor.

Also, for fixed nonzero exact integer
\[
\xi=\phi(u')-\phi(u),
\]
difference-of-squares factorization gives only \(M^{o(1)}\) physical endpoint
pairs.

**IMPACT.** The common-carry condition in the final tiny-row bad cell can be
rewritten as equality of two explicit quadratic chirps.  The complete-field
kernel has orthogonality-scale norm; the remaining difficulty is solely the
two-variable dependence of the actual physical coefficients.

**NEXT.** Insert this frame after shared-root factorization, where one side
of the endpoint transition can be frozen.  Test whether the phase-aligned
rich-fan coefficients become a common \(\xi\)-vector; if not, record the
precise nonseparability obstruction.

**FILES.**
- \`notes/a01-endpoint-transition-quadratic-chirp-frame.md\`
