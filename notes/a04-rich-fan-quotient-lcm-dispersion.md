# A04: power-scale LCM dispersion of the three physical scalar quotients

Status: **PROVED.**

This strengthens the previous quotient-CRT / commensurate-lane analysis.

On a fixed generic rich outer triple
[
(U_0,U_1,U_2),
]
let
[
k_i(V)=rac{T(U_i)-T(V)}{p_i(V)}
]
be the three nonzero first-prime scalar quotients of a common inner
neighbor (V).

Then the subfamily whose quotient triple has small relative LCM satisfies
the quantitative bound
[
oxed{
#left{
V:
rac{
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
}{
min_i|k_i|
}
le R
ight}
ll
n^{5/3+o(1)}R^3.
}
	ag{1}
]

Consequently, on an (n^{2-o(1)})-neighbor physical rich fan, after a
power-small deletion one may impose
[
oxed{
rac{
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
}{
min_i|k_i|
}
ge
n^{1/9-o(1)}.
}
	ag{2}
]

Thus the genuinely subpower-commensurate quotient branch cannot carry the
rich fan at all.

## 1. Separate the common quotient divisor

For one quotient triple put
[
a_i=|k_i|,
qquad
D=gcd(a_0,a_1,a_2),
qquad
h_i=a_i/D.
]
Then
[
gcd(h_0,h_1,h_2)=1.
]

Write
[
m=min_i a_i,
qquad
L=operatorname{lcm}(a_0,a_1,a_2),
qquad
Q=L/m.
	ag{3}
]

Since scaling by the common gcd cancels,
[
Q
=
rac{
operatorname{lcm}(h_0,h_1,h_2)
}{
min_i h_i
}.
	ag{4}
]

The common-divisor lemma from
`a04-rich-fan-scalar-quotient-crt.md` says for any three positive
integers
[
gcd(h_0,h_1,h_2)
ge
rac{min h_i}{Q^2}.
]
The left side is (1).  Hence
[
oxed{
min_i h_ile Q^2.
}
	ag{5}
]

Also
[
operatorname{lcm}(h_0,h_1,h_2)
le
Qmin h_i
le Q^3.
]
Each (h_i) divides the LCM, so
[
oxed{
1le h_ile Q^3
qquad(i=0,1,2).
}
	ag{6}
]

Thus after removing the common divisor, a quotient triple of LCM ratio
(Q) has only (Q^3)-scale coordinates.

## 2. The common divisor has only divisor-many choices on a fixed outer triple

Because
[
Dmid k_i
qquad(i=0,1,2),
]
we have
[
Dmid p_i k_i=T(U_i)-T(V).
]
Therefore
[
Dmid T(U_i)-T(U_j)
qquad(i
e j).
]

Assume the outer triple is nontrivial in scalar score, so at least one of
[
T(U_0)-T(U_1),qquad
T(U_0)-T(U_2)
]
is nonzero.  Put
[
G=
gcdleft(
|T(U_0)-T(U_1)|,
|T(U_0)-T(U_2)|
ight),
	ag{7}
]
with the obvious convention of using the nonzero difference if exactly one
vanishes.

Then
[
oxed{Dmid G.}
	ag{8}
]

The fixed integer (G) has polynomial height in (M), so
[
	au(G)=M^{o(1)}=n^{o(1)}.
	ag{9}
]

The completely equal-score outer triple (T(U_0)=T(U_1)=T(U_2)) is a
separate thin sector: a fixed positive cubic two-sum has (M^{o(1)})
ordered pair lifts, so these outer triples are negligible compared with the
(n^{6-o(1)}) generic rich-triple reservoir.

## 3. Small relative LCM gives few possible values on one outer row

Restrict to quotient triples with
[
Qle R.
]
By (6),
[
1le h_0le R^3.
]
By (8)--(9), the common divisor (D) has only (n^{o(1)}) possible
values.

Therefore the signed quotient
[
k_0=pm D h_0
]
has at most
[
oxed{
n^{o(1)}R^3
}
	ag{10}
]
possible values throughout this subfamily.

## 4. Use the physical fixed-quotient fibre

The companion theorem
`a04-rich-fan-quotient-support.md` proves uniformly for every fixed
nonzero quotient (k) and fixed outer pair (U_0):
[
oxed{
#{V:k_0(V)=k}
ll
n^{5/3+o(1)}.
}
	ag{11}
]

Summing (11) over the possible values in (10),
[
oxed{
#{V:Q(V)le R}
ll
n^{5/3+o(1)}R^3.
}
	ag{12}
]

This proves (1).

## 5. A fixed power of LCM dispersion

Take any fixed (arepsilon>0) and
[
R=n^{1/9-arepsilon}.
]
Then
[
n^{5/3}R^3
=
n^{5/3+1/3-3arepsilon}
=
n^{2-3arepsilon}.
]
Hence
[
#{V:Q(V)le n^{1/9-arepsilon}}
le
n^{2-3arepsilon+o(1)}.
	ag{13}
]

A genuine A01/A04 rich fan has
[
n^{2-o(1)}
]
common physical inner neighbors.  Therefore the low-LCM subfamily is
power-small, and after trimming
[
oxed{
Q(V)
=
rac{
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
}{
min_i|k_i|
}
ge
n^{1/9-o(1)}
}
	ag{14}
]
on almost all of the fan.

## 6. Consequences for the quotient CRT fibre

A04's exact quotient CRT theorem gives
[
operatorname{fibre}(k_0,k_1,k_2)
ll
M^{o(1)}
left(
1+rac{P_0}{Q(V)}
ight),
qquad
P_0=n^{2-o(1)}.
	ag{15}
]

Using (14),
[
oxed{
operatorname{fibre}(k_0,k_1,k_2)
le
n^{17/9+o(1)}.
}
	ag{16}
]

Thus every surviving rich fan has power-scale quotient-triple dispersion.

Independently, each individual outer row already has
[
n^{1/3-o(1)}
]
different quotient values, which is stronger as a support count but does not
encode the simultaneous LCM expansion.

## 7. Strategic impact

The old branch split was:

- LCM-dispersed quotients;
- subpower-LCM commensurate quotients leading to a root lane.

Equation (14) shows that the second branch is too small to carry a genuine
rich fan.

Therefore the **main** A04 successor is now the LCM-dispersed quotient fan.
The root-lane and derivative-ramification theorems remain useful only for
smaller exceptional subfamilies or if a later argument localizes to a
moderately commensurate sector.

The live generic object now has simultaneously:

- (n^{2-o(1)}) common physical inner pairs;
- three distinct large first primes;
- near-injective prime-triple code;
- six-to-one two-resultant code;
- (|k_i|ge n^{1-o(1)});
- at least (n^{1/3-o(1)}) quotient values on each row;
- and relative quotient LCM at least
  [
  n^{1/9-o(1)}.
  ]

This is a genuine power-scale arithmetic expansion theorem extracted from
the broad defect graph.
