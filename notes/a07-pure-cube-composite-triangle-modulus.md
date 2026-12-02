# A07 — composite triangle modulus reduction for pure-cube unit levels

**Status: PROVED composite-modulus strengthening.**
This upgrades the primewise triangle cutoff to the full prime-primary
non-star conductor component.

Work with
\[
f(x)=x^3
\]
and a sorted unit record
\[
a<b<c<d,\qquad
a^3+d^3-b^3-c^3=\epsilon\in\{\pm1\}.
\]

Use the six pair conductors \(C_e\) from
`a07-complete-unit-matching-conductor-skeleton.md`.

## 1. Large common divisors of any three roots are target-sized

Fix one of the four physical triangles
\[
\Delta\subset\{a,b,c,d\},
\]
and let \(x\) denote the missing fourth root.

Put
\[
G_\Delta=\gcd\{u:u\in\Delta\}.
\]

Because the three triangle cubes are all divisible by \(G_\Delta^3\), the
unit equation implies
\[
\boxed{
x^3\equiv\pm1\pmod{G_\Delta^3}.
}
\tag{1}
\]

For every integer \(G\), the congruence
\[
X^3\equiv\pm1\pmod{G^3}
\]
has only \(M^{o(1)}\) residue classes, prime-power by prime-power and CRT.

Let
\[
N_G=\#(A\cap G\mathbf Z).
\]
If \(G_\Delta=G\), then the missing root has
\[
M^{o(1)}(1+M/G^3)
\]
possible physical values; expose one triangle root in at most \(N_G\)
ways; the remaining two triangle roots solve one prescribed binary cubic
sum/difference and hence have \(M^{o(1)}\) completions.  Thus
\[
\#\{r:G_\Delta(r)=G\}
\ll
M^\eta N_G(1+M/G^3).
\tag{2}
\]

Since
\[
\sum_{G\ge1}N_G
=
\sum_{x\in A}d(x)
\ll M^\eta n,
\]
for every \(L\ge1\),
\[
\boxed{
\#\{r:G_\Delta(r)\ge L\}
\ll
M^\eta n(1+M/L^3).
}
\tag{3}
\]
Summing over the four triangles changes only the constant.

At \(M\asymp n^2\), if a bad unit level has
\[
m\ge n^{1+\delta},
\]
then after \(o(m)\) deletion every three-root gcd satisfies
\[
\boxed{
G_\Delta
\le
M^{1/3-\delta/6+o(1)}
=
n^{(2-\delta)/3+o(1)}.
}
\tag{4}
\]

## 2. The non-star conductor modulus equals the triangle gcd up to a factor two

For a triangle \(\Delta\) with edge set
\[
e_1,e_2,e_3,
\]
define
\[
J_\Delta
=
\gcd(C_{e_1},C_{e_2},C_{e_3}).
\tag{5}
\]

Every triangle root is divisible by \(G_\Delta\).  For each triangle
edge \(e\),

- its linear factor \(L_e\) is a sum or difference of two triangle roots,
  hence \(G_\Delta\mid L_e\);
- its pure-cube quadratic cofactor \(Q_e\) is homogeneous quadratic in
  those roots, hence \(G_\Delta^2\mid Q_e\).

Therefore
\[
G_\Delta\mid C_e
\qquad(e=e_1,e_2,e_3),
\]
so
\[
\boxed{G_\Delta\mid J_\Delta.}
\tag{6}
\]

Conversely \(C_e\mid L_e\), so
\[
J_\Delta\mid \gcd(L_{e_1},L_{e_2},L_{e_3}).
\tag{7}
\]

Divide the three triangle roots by \(G_\Delta\), obtaining a primitive
triple.  In every physical triangle the normalized linear factors are two
differences and one sum.  For example, on \(\{b,c,d\}\) they are
\[
B+C,\qquad D-B,\qquad D-C.
\]
A common divisor divides \(C-B\) and \(B+C\), hence \(2B,2C\), and
then also \(2D\).  Since \((B,C,D)=1\), the common divisor divides \(2\).

Thus
\[
\gcd(L_{e_1},L_{e_2},L_{e_3})
\mid 2G_\Delta.
\]
Together with (6),
\[
\boxed{
G_\Delta\mid J_\Delta\mid2G_\Delta.
}
\tag{8}
\]
In particular
\[
\boxed{
J_\Delta/G_\Delta\in\{1,2\}.
}
\tag{9}
\]

So the genuinely non-star conductor modulus is the same physical modulus
as the three-root gcd up to one harmless 2-adic factor.

Consequently, after (4),
\[
\boxed{
J_\Delta
\le
2M^{1/3-\delta/6+o(1)}
}
\tag{10}
\]
on a bad fixed-power unit level.

## 3. Higher prime-power depth is automatically star/private

Fix a prime \(\ell\) occurring on all three triangle conductors and let
\[
t=\min_i v_\ell(C_{e_i})=v_\ell(J_\Delta).
\]
Remove the common depth \(\ell^t\) from all three lanes.  At any higher
depth at least one triangle edge disappears.  The remaining edge family has
size at most two and is either one private edge or two incident edges with a
unique common physical endpoint.

Thus all prime-power depth above \(J_\Delta\) is already star/private.

## 4. CRT consequence

After target/excess-scale deletion, the six conductor lanes decompose into:

1. four possible triangle-common moduli \(J_\Delta\), each equal to
   \(G_\Delta\) or \(2G_\Delta\);
2. vertex-star parts with unique endpoint provenance;
3. edge-private parts.

The only non-star overlap is therefore already the same small physical
triangle-gcd modulus which controls
\[
x^3\equiv\pm1\pmod{G_\Delta^3}.
\]
There is no separate triangle-conductor entropy.

## 5. Next

Write the remaining pure-cube triangle problem directly in the single
physical modulus \(G\) (or \(2G\)) and attack the same-modulus coupling
between three zero-class roots, one cubic-unit-root class modulo \(G^3\),
and the fixed cubic completion.
