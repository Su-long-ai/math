# Checkpoint: pure-cube triangle overlap equals the physical gcd modulus

**A07 status: PROVED.**

For any three-root triangle \(\Delta\) in a pure-cube unit record, let
\[
G_\Delta=\gcd\{u:u\in\Delta\}.
\]
The missing fourth root satisfies
\[
x^3\equiv\pm1\pmod{G_\Delta^3}.
\]
For every \(L\ge1\),
\[
\#\{r:\max_\Delta G_\Delta(r)\ge L\}
\ll M^\eta n(1+M/L^3).
\]

At \(M\asymp n^2\), a bad unit level \(m\ge n^{1+\delta}\) may be
trimmed so that
\[
G_\Delta\le M^{1/3-\delta/6+o(1)}.
\]

For the three conductors on one triangle define
\[
J_\Delta=\gcd(C_{e_1},C_{e_2},C_{e_3}).
\]
Every triangle edge linear factor is divisible by \(G_\Delta\), and its
pure-cube quadratic cofactor by \(G_\Delta^2\), hence
\[
G_\Delta\mid J_\Delta.
\]
Conversely \(J_\Delta\) divides the gcd of the three triangle linear
factors.  After dividing the roots by \(G_\Delta\), those factors are two
differences and one sum of a primitive triple, whose common gcd divides
\(2\).  Therefore
\[
\boxed{
G_\Delta\mid J_\Delta\mid2G_\Delta.
}
\]
So \(J_\Delta/G_\Delta\in\{1,2\}\), and on the trimmed bad level
\[
\boxed{
J_\Delta\le2M^{1/3-\delta/6+o(1)}.
}
\]

After removing this common depth, every higher prime-power layer is
star/private with unique endpoint provenance.

Thus the pure-cube non-star conductor overlap is exactly the physical
three-root gcd modulus up to one harmless factor \(2\); there is no
separate triangle-conductor entropy.

Proof:
`notes/a07-pure-cube-composite-triangle-modulus.md`.

Regression:
`experiments/a07_pure_cube_composite_triangle_checks.py`.
