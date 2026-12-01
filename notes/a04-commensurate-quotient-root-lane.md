# A04: commensurate quotient fans force a near-linear physical root lane

Status: **PROVED physical inverse.**

This note closes the next logical step after

- `a04-rich-fan-quotient-support.md`, which forces
  [
  |k_i(V)|ge n^{1-o(1)}
  ]
  on almost all of a genuine rich fan; and
- `a04-rich-fan-scalar-quotient-crt.md`, which says a large fixed
  quotient-triple fibre is possible only when the three quotients are
  strongly commensurate.

The new conclusion is that a genuinely large commensurate quotient subfan
forces almost a full root-scale population into one actual congruence lane
for the cubic.

Throughout,
[
Asubset[1,M]capmathbf Z,qquad |A|=n,qquad M=n^{2+o(1)},
]
and
[
P(X)=aX^3+bX^2+cX+d_0inmathbf Z[X],qquad a
e0
]
is fixed.

## 1. The cubic effective pitch

For a positive integer (D), define
[
Q_0(D)
=
prod_{ell^eVert D}
ell^{max(0,lceil(e-v_ell(a))/3ceil)}.
	ag{1}
]

The repository's cubic congruence-lane theorem says that, uniformly in an
integer residue (rmod D), the roots of
[
P(x)equiv rpmod D
	ag{2}
]
occupy at most
[
M^{o(1)}
	ag{3}
]
residue classes modulo (Q_0(D)).

Consequently,
[
oxed{
#{xin A:P(x)equiv rpmod D}
ll
M^{o(1)}
left(1+rac{M}{Q_0(D)}ight).
}
	ag{4}
]

All moduli below have polynomial height in (M), so the divisor/lane losses
are absorbed in (M^{o(1)}).

## 2. A pair-score congruence has a sharp root-lane upper

Fix one actual outer pair
[
U=(u,w)
]
and its pair score
[
T_U=P(u)+P(w).
]

For a modulus (D), let
[
mathcal V_D(U)
=
{(y,z)in A^2:
P(y)+P(z)equiv T_Upmod D}.
	ag{5}
]

Write
[
a_r
=
#{xin A:P(x)equiv rpmod D}.
]
Then
[
|mathcal V_D(U)|
=
sum_{rmod D}a_r a_{T_U-r}.
	ag{6}
]
By Cauchy and the involution (rmapsto T_U-r),
[
|mathcal V_D(U)|
le
sum_r a_r^2
le
nmax_r a_r.
	ag{7}
]

Using (4),
[
oxed{
|mathcal V_D(U)|
ll
M^{o(1)},n
left(1+rac{M}{Q_0(D)}ight).
}
	ag{8}
]

This is a genuine physical two-root congruence bound.  It is stronger than
counting arbitrary pair-score potentials modulo (D).

## 3. Large pair mass forces one heavily occupied root residue

The same calculation gives an inverse statement.

If
[
|mathcal V_D(U)|ge H,
]
then from (7)
[
max_r a_rge H/n.
	ag{9}
]

Therefore some cubic score residue (rmod D) contains at least
[
H/n
]
actual roots.

Since that score residue is covered by only (M^{o(1)}) congruence lanes
modulo (Q_0(D)), one actual lane contains
[
oxed{
gg
M^{-o(1)}rac{H}{n}
}
	ag{10}
]
roots of (A).

Equivalently, there is an integer (x_0) such that
[
oxed{
#{xin A:xequiv x_0pmod{Q_0(D)}}
gg
M^{-o(1)}rac{H}{n}.
}
	ag{11}
]

This is an actual root arithmetic progression, not a progression in the
abstract pair-score set.

## 4. Near-full rich-fan mass pins the effective pitch at the (n)-scale

Suppose
[
H=n^{2-arepsilon+o(1)}
	ag{12}
]
inner pair vertices satisfy the same congruence (5).

Then (10) gives one root lane containing
[
n^{1-arepsilon-o(1)}
	ag{13}
]
actual roots.

But one residue lane modulo (Q_0(D)) contains at most
[
1+rac{M}{Q_0(D)}
]
integers in ([1,M]).  Hence
[
n^{1-arepsilon-o(1)}
ll
1+rac{n^{2+o(1)}}{Q_0(D)}.
]
Therefore
[
oxed{
Q_0(D)
le
n^{1+arepsilon+o(1)}.
}
	ag{14}
]

In the near-full regime
[
H=n^{2-o(1)},
]
this becomes
[
oxed{
Q_0(D)le n^{1+o(1)},
}
	ag{15}
]
and one (Q_0(D))-lane contains
[
oxed{
n^{1-o(1)}
}
	ag{16}
]
actual roots.

Thus any fixed modulus supporting a near-full physical fan is forced into
the critical effective-pitch range.

## 5. Apply this to the commensurate quotient branch

Fix a generic rich outer triple
[
(U_0,U_1,U_2)
]
with
[
n^{2-o(1)}
]
common inner neighbors after the fan-wise quotient trimming.

For a common neighbor (V), write
[
k_i(V)
=
rac{T(U_i)-T(V)}{p_i(V)}.
]
The previous A04 notes allow us to impose
[
min_i|k_i(V)|ge n^{1-o(1)}.
	ag{17}
]

Now restrict to the quotient-commensurate branch
[
rac{
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
}{
min_i|k_i|
}
le n^{o(1)}.
	ag{18}
]

Then for every pair (i
e j),
[
d_{ij}(V)
=
gcd(|k_i(V)|,|k_j(V)|)
ge
n^{1-o(1)}.
	ag{19}
]

Moreover
[
d_{ij}(V)
mid
T(U_i)-T(U_j),
	ag{20}
]
because
[
T(U_i)-T(U_j)
=
p_i k_i-p_j k_j.
]

The fixed nonzero integer (T(U_i)-T(U_j)) has polynomial height, so it has
only
[
M^{o(1)}
]
positive divisors.

Hence, if the commensurate branch itself contains
[
n^{2-o(1)}
]
common neighbors, a divisor pigeonhole fixes the three values
[
d_{01},d_{02},d_{12}
]
on a subfan still of size
[
n^{2-o(1)}.
	ag{21}
]

For example,
[
d_{01}mid k_0(V)
]
throughout that subfan.  Since
[
T(U_0)-T(V)=p_0(V)k_0(V),
]
we have
[
T(V)equiv T(U_0)pmod{d_{01}}.
	ag{22}
]

Applying Sections 2--4 with
[
D=d_{01}
]
gives
[
oxed{
d_{01}ge n^{1-o(1)},
qquad
Q_0(d_{01})le n^{1+o(1)},
}
	ag{23}
]
and one actual root congruence lane modulo (Q_0(d_{01})) contains
[
oxed{
n^{1-o(1)}
}
	ag{24}
]
roots.

The same conclusion holds for the other two fixed quotient gcds.

## 6. The resulting arithmetic dichotomy

A generic physical rich fan now has a clean successor split.

### A. Quotient-LCM dispersed

If
[
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
/
min|k_i|
]
is not subpower, then A04's CRT fibre theorem forces the quotient-triple map
to expand.

### B. Quotient-LCM commensurate

If a near-full fan lies on subpower LCM ratio, then after a divisor
pigeonhole there is a fixed modulus
[
Dge n^{1-o(1)}
]
such that
[
Q_0(D)le n^{1+o(1)}
]
and a single actual root lane modulo (Q_0(D)) contains
[
n^{1-o(1)}
]
roots.

So the commensurate branch is no longer an abstract gcd phenomenon.  It is
a **near-linear physical root-lane inverse**.

## 7. Strategic meaning

The modulus (D) and its cubic effective pitch (Q_0(D)) are different
objects.

A large squarefree-like (D) has
[
Q_0(D)asymp D
]
up to the finitely many coefficient primes.  Then (23) places the root lane
directly at the near-linear physical scale.

A highly powerful modulus can have much smaller (Q_0(D)); that is now the
only way for a much larger (D) to survive while retaining a dense fan.
This identifies the next genuinely arithmetic exceptional sector:

[
oxed{
D	ext{ large, but }Q_0(D)	ext{ only about the critical }n	ext{-scale}.
}
]

That sector is exactly where prime-power ramification / root-progression
machinery should be applied next.

No claim is made here that the near-linear root lane alone already pays the
whole eighth moment.  The theorem is a structural inverse which reduces the
commensurate quotient branch to a concrete root progression carrier.
