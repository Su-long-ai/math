# Checkpoint: pure-cube triangle overlap compresses to a small composite modulus

**A07 status: PROVED.**

For any three-root triangle (Delta) in a pure-cube unit record, let
[
G_Delta=gcd{u:uinDelta}.
]
The missing fourth root satisfies
[
x^3equivpm1pmod{G_Delta^3}.
]
Hence for every (Lge1),
[
oxed{
#{r:max_Delta G_Delta(r)ge L}
ll M^eta n(1+M/L^3).
}
]

At (Masymp n^2), a bad unit level of mass (mge n^{1+delta}) may
therefore be trimmed so that every three-root gcd obeys
[
G_Deltale M^{1/3-delta/6+o(1)}.
]

For the three conductors on one triangle define the genuinely non-star
common modulus
[
J_Delta=gcd(C_{e_1},C_{e_2},C_{e_3}).
]
Since (f'(x)=3x^2),
[
oxed{J_Deltamid3G_Delta^2.}
]
Thus on the trimmed bad level
[
oxed{
J_Deltale M^{2/3-delta/3+o(1)}.
}
]

After removing this common depth from the three lanes, every higher
prime-power layer is supported on at most two incident edges and is therefore
star/private with unique endpoint provenance.

So the pure-cube triangle obstruction is no longer an uncontrolled set of
prime powers: it is compressed into four explicit small composite moduli
(J_Delta), while all remaining large conductor depth has endpoint-based
CRT provenance.

Proof:
`notes/a07-pure-cube-composite-triangle-modulus.md`.

Regression:
`experiments/a07_pure_cube_composite_triangle_checks.py`.
