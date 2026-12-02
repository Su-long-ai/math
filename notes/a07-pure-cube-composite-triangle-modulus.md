# A07 — composite triangle modulus reduction for pure-cube unit levels

**Status: PROVED composite-modulus strengthening.**
This upgrades the primewise triangle cutoff to the full prime-primary
non-star conductor component.

Work with
[
f(x)=x^3
]
and a sorted unit record
[
a<b<c<d,qquad
a^3+d^3-b^3-c^3=epsilonin{pm1}.
]

Use the six pair conductors (C_e) from
`a07-complete-unit-matching-conductor-skeleton.md`.

## 1. Large common divisors of any three roots are target-sized

Fix one of the four physical triangles (Deltasubset{a,b,c,d}), and
let (x) denote the missing fourth root.

Put
[
G_Delta=gcd{u:uinDelta}.
]

Because the three triangle cubes are all divisible by (G_Delta^3), the
unit equation implies
[
oxed{
x^3equivpm1pmod{G_Delta^3}.
}
	ag{1}
]

For every integer (G), the congruence
[
X^3equivpm1pmod{G^3}
]
has only (M^{o(1)}) residue classes.  This follows prime-power by
prime-power and CRT; the number of cubic roots is bounded by a fixed
constant at each prime and hence by (3^{omega(G)+O(1)}).

Let
[
N_G=#(Acap Gmathbf Z).
]
If (G_Delta=G), then:

1. the missing root has
   [
   M^{o(1)}(1+M/G^3)
   ]
   possible physical integer values;
2. expose one selected triangle root in at most (N_G) actual ways;
3. the remaining two triangle roots solve one prescribed binary cubic
   sum/difference and hence have (M^{o(1)}) completions.

Thus
[
#{r:G_Delta(r)=G}
ll
M^eta N_G(1+M/G^3).
	ag{2}
]

Now
[
sum_{Gge1}N_G
=
sum_{xin A}d(x)
ll
M^eta n.
	ag{3}
]
Therefore for every (Lge1),
[
oxed{
#{r:G_Delta(r)ge L}
ll
M^eta n(1+M/L^3).
}
	ag{4}
]

Summing over the four triangles changes only the constant:
[
oxed{
T_{m triple gcdge L}
ll
M^eta n(1+M/L^3).
}
	ag{5}
]

At (L=M^{1/3}), the whole large three-root-gcd sector is target-sized.

At critical height (Masymp n^2), if a bad unit level has
[
mge n^{1+delta},
]
then after (o(m)) deletion every three-root gcd satisfies
[
oxed{
G_Delta
le
M^{1/3-delta/6+o(1)}
=
n^{(2-delta)/3+o(1)}.
}
	ag{6}
]

## 2. The genuinely non-star conductor modulus divides (3G_Delta^2)

For a triangle (Delta) with edge set
[
e_1,e_2,e_3,
]
define its common conductor modulus
[
J_Delta
=
gcd(C_{e_1},C_{e_2},C_{e_3}).
	ag{7}
]

This is exactly the prime-primary part which remains supported on all three
edges and therefore cannot be assigned to a unique endpoint star.

For the pure cube,
[
f'(x)=3x^2.
]
If a prime power (ell^tmid J_Delta), then every triangle vertex (x)
lies on an edge whose conductor has (ell)-adic depth at least (t).
Using
[
C_emid f'(x)=3x^2
]
gives, for (ell
e3),
[
tle2v_ell(x)
]
for every triangle vertex, and for (ell=3),
[
tle1+2v_3(x).
]
Hence
[
oxed{
J_Deltamid 3G_Delta^2.
}
	ag{8}
]

This includes the (2)-adic lane: if (2^tmid C_e), the derivative
identity forces the corresponding endpoint to have enough (2)-adic
depth, and the same estimate applies.

Consequently, after the deletion (6),
[
oxed{
J_Delta
le
M^{2/3-delta/3+o(1)}
}
	ag{9}
]
on a bad fixed-power unit level.

At target scale without a fixed excess,
[
G_Deltale M^{1/3+o(1)}
Longrightarrow
J_Deltale M^{2/3+o(1)}.
	ag{10}
]

## 3. Higher prime-power depth is automatically star/private

Fix a prime (ell) occurring on all three triangle conductors and let
[
t=min_i v_ell(C_{e_i})=v_ell(J_Delta).
]

Remove the common depth (ell^t) from all three lanes.  At any higher
(ell)-adic depth, at least one triangle edge has disappeared from the
support.  The remaining edge family has size at most two and is therefore
either:

- one private edge; or
- two incident edges, which have a unique common physical endpoint.

Thus **all prime-power depth above (J_Delta) is already star/private**.

The triangle obstruction is therefore completely represented by the single
composite modulus (J_Delta), not by arbitrary unrelated powers on the
three lanes.

## 4. CRT consequence

After target/excess-scale deletion, the six conductor lanes decompose
prime-primary-wise into:

1. four possible triangle-common moduli (J_Delta), each bounded by
   (9) on a fixed-power bad level;
2. vertex-star parts with unique physical endpoint provenance;
3. edge-private parts.

The second and third parts are exactly the provenance classes needed for
endpoint-based CRT.  The only non-star overlap has been compressed into
explicit small composite moduli (J_Delta).

This is the correct input for the repository's composite-prefix /
derivative-conductor machinery: one should treat (J_Delta) as the
bounded-depth local modulus and keep the remaining large prime powers in
their star/private reciprocal lanes.

## 5. Next

Attach the small (J_Delta) part to the existing composite-prefix rows.
On the complementary large star/private modulus, combine the six reciprocal
square-modulus congruences with the signed A03 ((U,V)) annulus.

A future argument no longer needs to reason prime-by-prime about pure-cube
conductor triangles.
