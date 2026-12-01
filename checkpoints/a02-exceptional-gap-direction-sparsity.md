# A02 checkpoint — exceptional dual scalings are one-power sparse

## CLAIM — PROVED

Every long-fibre scaling left by the scaled-potential Gram classification is
a fixed gap-ratio condition

\[
j=\mu k
\]

with

\[
\mu\in\{1,-1,\pm\sqrt{-1}\}.
\]

On the cleaned first-prime root core, roots are distinct modulo \(p\).
Choosing three endpoints determines the fourth uniquely, so for every fixed
\(\mu\ne0\),

\[
\boxed{
\#\{(x,y,z,w):x-y=\mu(z-w)\pmod p\}\le n^3.
}
\]

Thus every exceptional scaled-Gram direction saves one full factor against
the \(n^4\) unrestricted chord-pair count.

For normalized pair atoms of size \(n^{-2}\), its total pair weight is
\(O(n^{-1})\).

## DIRECT CHIRP AUDIT

The Gauss-expanded chord phase is

\[
\rho\phi(y+j)+\sigma\phi(y)
=
\frac{\rho+\sigma}{2}(2q_j(y)+aj^2-2c)
+
\frac{\rho-\sigma}{2}j(3a(2y+j)+2b).
\]

Complete-field gap chirps are orthogonal, but the physical coefficient carries

\[
1/N_{j q_j(y)},
\]

so it depends on the base root \(y\).  Therefore A01's existing chirp
orthogonality cannot be inserted directly without losing the true row
normalization.

## IMPACT

Both generic and exceptional dual-scaling **geometry** are now paid:
generic scaling has fibre at most four; exceptional scaling is one-power
sparse.

The only remaining obstruction is the four-row reciprocal-weight coupling.

## FILE

- \`notes/a02-exceptional-gap-direction-sparsity.md\`

## NEXT

Carry the \(n^3\) exceptional-direction saving through the four-row Mellin
expansion with all \(1/N_g\) factors intact.  If impossible, extract the
resulting shared-root/row alignment and hand it to A04/A09.
