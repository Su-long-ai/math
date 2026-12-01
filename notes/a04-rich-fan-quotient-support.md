# A04: every physical rich-fan row has (n^{1/3-o(1)}) scalar-quotient support

Status: **PROVED.**

The scalar quotient
[
k_U(V)=rac{T(U)-T(V)}{p_U(V)}
]
is not merely large on a physical rich fan.  For a fixed outer pair (U),
one fixed quotient value can occur on at most (n^{5/3+o(1)}) common
inner pair vertices.  Since a generic A01/A04 rich fan has
(n^{2-o(1)}) common neighbors, every outer row of the fan realizes at
least
[
oxed{n^{1/3-o(1)}}
]
different exact quotient values.

This is a direct consequence of the cubic intersection bound with an
integer arithmetic progression and has no squarefree assumption on the
quotient.

## 1. One fixed quotient gives a pair-score progression

Fix one actual outer pair
[
U=(x,w)
]
and write
[
T_U=P(x)+P(w).
]
Let (V=(y,z)) be an inner pair joined to (U) by a retained first-prime
edge.  Thus
[
T_U-T(V)=p(V),k(V),
qquad
p(V)asymp P_0=n^{2-o(1)}.
	ag{1}
]

Fix one nonzero integer (k) and restrict to neighbors with
[
k(V)=k.
]
As (p(V)) varies in its fixed dyadic interval
[
P_0le p(V)le 2P_0,
]
the exact inner pair score lies in
[
oxed{
T(V)=T_U-kp(V).
}
	ag{2}
]

Therefore all possible (T(V))'s lie inside one arithmetic progression
[
mathcal P_{U,k}
=
T_U-k{q_0,q_0+1,dots,q_0+L-1}
]
with
[
oxed{
Lll P_0=n^{2+o(1)}
}
	ag{3}
]
terms and step (|k|).

Primality of (p(V)) only makes this set smaller.

The quotient has polynomial height automatically:
[
|k|
=
|t|/p
ll
M^3/P_0
=
M^{O(1)}.
	ag{4}
]

## 2. A fixed cubic meets a polynomial-height progression in (L^{1/3}) roots

We use the same one-variable congruence-lane estimate underlying
`cubic-scalar-progression-cuts.md` and
`fixed-score-progression-square-mean.md`.

For any arithmetic progression
[
mathcal P=b+d{0,dots,L-1},
qquad
1le dle M^C,
]
a fixed integral cubic (P) satisfies
[
oxed{
#{zin[1,M]capmathbf Z:P(z)inmathcal P}
ll_{P,C,eta}
M^eta(1+L^{1/3}).
}
	ag{5}
]

Sketch of the uniform fixed-cubic argument: for every prime power dividing
(d), the congruence
[
P(z)equiv bpmod d
]
puts (z) into (M^eta) residue lanes of effective pitch at least the
cubic root of the relevant modulus, after the finitely many coefficient
primes are absorbed.  The real score span is (dL), whose cubic preimage
has root length (O_P((dL)^{1/3})).  Intersecting the lanes gives (5).
This is exactly the mechanism already used in the cited repository notes.

## 3. Count inner pair vertices

Fix the first inner root (yin A).  From
[
P(y)+P(z)inmathcal P_{U,k},
]
the second score satisfies
[
P(z)inmathcal P_{U,k}-P(y),
]
which is a translated progression with the same step and length.

By (5), for each fixed (y),
[
#{zin A:T(y,z)inmathcal P_{U,k}}
ll
M^eta L^{1/3}.
]
Summing over the (n) choices of (y),
[
oxed{
#{V=(y,z)in A^2:k_U(V)=k}
ll
M^eta nL^{1/3}.
}
	ag{6}
]

Using (L=n^{2+o(1)}),
[
oxed{
#{V:k_U(V)=k}
ll
n^{5/3+o(1)}.
}
	ag{7}
]

This bound is uniform in the chosen outer pair (U), in the quotient
(k), and in the actual assignment of first primes.

## 4. Quotient support on a rich fan

Fix a generic rich outer triple
[
(U_0,U_1,U_2)
]
from the A01/A04 weighted fan transfer.  It has
[
H=n^{2-o(1)}
]
distinct physical common inner neighbors; in the phase-aligned weighted
version the same support conclusion follows because each edge weight is
at most (n^{o(1)}).

For any one row (i), partition those common neighbors by the exact quotient
[
k_i(V)=rac{T(U_i)-T(V)}{p_i(V)}.
]
Equation (7) gives a maximum class size (n^{5/3+o(1)}).  Therefore
[
oxed{
#{k_i(V):V	ext{ in the common fan}}
ge
n^{1/3-o(1)}
qquad(i=0,1,2).
}
	ag{8}
]

Thus the quotient coordinate is genuinely broad on every physical row of
a rich fan.

## 5. A stronger small-quotient deletion inside the fan

There is also a real-interval version.

If
[
|k_i(V)|le K,
]
then by (1)
[
|T(U_i)-T(V)|ll P_0K.
]
Hence (T(V)) lies in one interval of width
[
Hll P_0K.
]
For a fixed (y), the cubic preimage of a score interval of width (H)
contains
[
O_P(1+H^{1/3})
]
integer (z)'s.  Therefore
[
oxed{
#{V:|k_i(V)|le K}
ll
n^{5/3+o(1)}K^{1/3}.
}
	ag{9}
]

Taking
[
K=n^{1-arepsilon}
]
gives
[
#{V:|k_i(V)|le n^{1-arepsilon}}
le
n^{2-arepsilon/3+o(1)}.
]
This is negligible inside an (n^{2-o(1)}) rich fan.

After deleting the union of the three exceptional sets, one may therefore
require on almost all of the fan that
[
oxed{
|k_0(V)|,|k_1(V)|,|k_2(V)|
>
n^{1-arepsilon}.
}
	ag{10}
]
Since (arepsilon>0) is arbitrary with fixed-power room, this is
conveniently recorded as
[
oxed{
min_i|k_i(V)|ge n^{1-o(1)}.
}
	ag{11}
]

This fan-wise conclusion is much stronger than the earlier global
(L^2)-trimming threshold (n^{3delta/2-o(1)}).

## 6. Combine with the quotient CRT fibre theorem

The companion note
`a04-rich-fan-scalar-quotient-crt.md` gives for one fixed quotient triple
[
(k_0,k_1,k_2)
]
the fibre
[
ll
M^eta
left(
1+
rac{P_0k_{min}}
{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
ight).
	ag{12}
]

On the physical fan we may now impose
[
k_{min}ge n^{1-o(1)}.
	ag{13}
]

Thus a quotient triple with near-full (n^{2-o(1)}) fibre would have to
satisfy
[
rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
{k_{min}}
=
n^{o(1)},
]
and consequently every pairwise quotient gcd is at least
[
n^{1-o(1)}.
]

Conversely, away from this strongly commensurate locus, the quotient-triple
map itself expands.

## 7. Impact

This closes a real gap in the earlier quotient argument: large quotient was
first obtained from global colored (L^2) mass, but it was not automatic
that the same trimming preserved the root-level rich fans.

Equation (9) is a direct **fan-wise physical** deletion and therefore
applies to the exact shared-root geometry already extracted by A01.

The resulting object now has simultaneously:

- (n^{2-o(1)}) common physical inner pairs;
- three distinct first primes on almost all neighbors;
- an almost-injective prime-triple code;
- an absolute-six-to-one two-resultant code;
- at least (n^{1/3-o(1)}) quotient values on each outer row;
- (min_i|k_i|ge n^{1-o(1)}) after trimming;
- the quotient CRT/LCM fibre bound.

The live split is now genuinely arithmetic:

1. **LCM-dispersed quotients:** many quotient triples are forced;
2. **LCM-commensurate quotients:** three large exact carries share
   near-full pairwise gcds tied to the fixed outer score differences.

The second branch is the next A04 target.
