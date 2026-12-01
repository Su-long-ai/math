# A04: the maximally cube-powerful fan contains a huge affine prime-cube matching

Status: **PROVED structural reduction.**

The full cubic-core residue large sieve identifies the remaining loss as the
normalized exact-lift length (pc).

There is an equivalent discrete formulation which is more suitable for
shifted-product / sieve / determinant arguments.

On a fixed rich outer triple, after pigeonholing the small cube-free
coefficients and signs, the hard cube-powerful fan produces
[
n^{2-18sigma-o(1)}
]
distinct values
[
q_0=p_0r_0^3
]
such that two fixed affine transforms of (q_0) are again of the form
prime times a cube.

This is an explicit three-set affine matching inside sparse
prime-cube product sets.

## 1. Cube-powerful data on one rich fan

Fix a generic rich outer triple
[
(U_0,U_1,U_2)
]
with pair scores
[
T_i=T(U_i).
]

Work in the sector
[
mathcal E(k_i)le n^sigma
qquad(i=0,1,2).
]
Write
[
oxed{
k_i
=
arepsilon_i c_i r_i^3,
qquad
arepsilon_iin{pm1},
}
	ag{1}
]
with
[
oxed{
1le c_ile n^{6sigma+o(1)}.
}
	ag{2}
]

For a common inner pair (V), let
[
S=T(V),
qquad
p_i=p_i(V)asymp P_0=n^{2-o(1)}.
]
Then
[
T_i-S
=
p_i k_i
=
arepsilon_i c_i p_i r_i^3.
	ag{3}
]

Define the positive composite lift
[
oxed{
q_i=p_i r_i^3.
}
	ag{4}
]

## 2. Pigeonhole the small coefficients and signs

There are at most
[
8,n^{18sigma+o(1)}
]
possible triples
[
(arepsilon_0,c_0,arepsilon_1,c_1,arepsilon_2,c_2).
]

If the cube-powerful sector has
[
n^{2-o(1)}
]
common neighbours, one pattern is realized on a subfan
[
oxed{
mathcal F'
	ext{ of size }
n^{2-18sigma-o(1)}.
}
	ag{5}
]

Fix that pattern for the rest of the note.

## 3. The three prime-cube lifts lie on fixed affine lines

Equation (3) becomes
[
S=T_i-arepsilon_i c_i q_i.
]
Eliminating the common score (S),
[
oxed{
arepsilon_0c_0q_0
-
arepsilon_1c_1q_1
=
T_0-T_1,
}
	ag{6}
]
[
oxed{
arepsilon_0c_0q_0
-
arepsilon_2c_2q_2
=
T_0-T_2.
}
	ag{7}
]

Thus
[
q_1
=
rac{
arepsilon_0c_0q_0-(T_0-T_1)
}{
arepsilon_1c_1
},
]
[
q_2
=
rac{
arepsilon_0c_0q_0-(T_0-T_2)
}{
arepsilon_2c_2
}.
]

The coefficients and shifts are fixed by the outer triple and the
pigeonholed pattern.

Every point of (mathcal F') therefore gives one parameter (q_0) lying
simultaneously in three sparse product-form conditions:
[
oxed{
q_i=p_i r_i^3,
qquad
p_iasymp n^2	ext{ prime}.
}
	ag{8}
]

## 4. Fixed (q_0) has only subpower physical fibre

Because
[
q_0=p_0r_0^3
]
and
[
p_0asymp n^2,
]
while the core satisfies
[
r_0le |k_0|^{1/3}le n^{4/3+o(1)}<p_0
]
for large (n), the large prime factor (p_0) is uniquely determined by
(q_0).  Then (r_0) is also uniquely determined.

With the fixed sign and coefficient (c_0),
[
S
=
T_0-arepsilon_0c_0q_0
	ag{9}
]
is one exact inner pair score.

The positive fixed-cubic two-sum fibre is (M^{o(1)}).  Hence
[
oxed{
#{Vinmathcal F':q_0(V)=q}
le
n^{o(1)}.
}
	ag{10}
]

Therefore
[
oxed{
|{q_0(V):Vinmathcal F'}|
ge
n^{2-18sigma-o(1)}.
}
	ag{11}
]

The same holds for the full triple
[
(q_0,q_1,q_2).
]

## 5. Dyadic localization of the cube cores

The core values have polynomial height.  Pigeonholing the three dyadic core
scales loses only (n^{o(1)}).

Thus (5)--(11) may additionally be required to have
[
R_ile r_i<2R_i
]
for fixed dyadic scales (R_i).

Each prime-cube set then lies in one fixed-factor interval
[
q_iasymp n^2R_i^3.
]

So the resulting affine matching is not produced by mixing wildly different
scales.

## 6. Quantitative hard-endpoint version

Take, for example,
[
sigma=1/324.
]
Then
[
18sigma=1/18.
]
The subfan has
[
oxed{
n^{35/18-o(1)}
}
	ag{12}
]
distinct prime-cube parameters (q_0).

At the same time
[
r_ige n^{53/162-o(1)}
]
and the three core moduli retain the previously proved relative-LCM
expansion.

Taking a smaller fixed (sigma) makes the affine matching exponent
arbitrarily close to (2).

In the asymptotic maximally ramified regime
[
mathcal E(k_i)=n^{o(1)},
]
the conclusion becomes
[
oxed{
n^{2-o(1)}
}
]
distinct affine-matched prime-cube values.

## 7. Why this is a sharper endpoint formulation

The BMS formulation sees congruence moduli and pays a factor proportional to
the normalized lift interval.

The present formulation exposes that normalized lift directly:
[
rac{T_i-S}{r_i^3}
=
arepsilon_i c_i p_i.
]

After the small (c_i)'s are fixed, the unresolved structure is not an
arbitrary interval of length (n^2).  It is the large-prime set itself.

So the hard sector is equivalent to the existence of a huge affine
correspondence among three sets of the form
[
oxed{
mathcal Q_i
=
{p r^3:
pasymp n^2	ext{ prime},rasymp R_i
}.
}
]

This is a concrete target for:

- shifted prime-times-cube incidence;
- determinant methods for two affine translates of sparse product sets;
- sieve bounds retaining the same parameter (q_0);
- or a sum-product theorem adapted to prime-cube sets.

It is substantially more specific than the phrase “coherent zero mode.”

## 8. Exact successor question

For fixed nonzero integers (A_i,B_i) of polynomial height and dyadic
(R_i), bound the number of integers (q) for which
[
q=p_0r_0^3,
]
[
A_1q+B_1=p_1r_1^3,
]
[
A_2q+B_2=p_2r_2^3,
]
with
[
p_iasymp n^2	ext{ prime},
qquad
r_iasymp R_i.
]

A power saving below (n^{2-o(1)}) in the physical parameter ranges would
close the maximally cube-powerful A04 branch.
