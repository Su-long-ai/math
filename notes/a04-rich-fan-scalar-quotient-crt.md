# A04: scalar-quotient CRT fibre on a rich three-row fan

Status: **PROVED.**

The physical scalar-quotient reduction gives a new integer label
[
k_i(V)=rac{t_i(V)}{p_i(V)}
]
on each first-prime colored edge of a rich A04 fan.  Fixing three outer
pair vertices turns a fixed quotient triple into simultaneous congruences
for the *same actual inner pair score*.  This yields an exact CRT fibre
bound which is independent of the resultant machinery.

## 1. Setup

Fix three outer pair vertices
[
U_0,U_1,U_2
]
with exact pair scores
[
T_i=T(U_i)=P(x_i)+P(w_i).
]
Let
[
V=(y,z)
]
be a common marked inner neighbor and write
[
S(V)=P(y)+P(z).
]
For the edge ((U_i,V)),
[
t_i=T_i-S(V).
]
Let (p_i) be its assigned genuine first prime in one dyadic interval
[
p_iasymp P_0,qquad P_0=n^{2-o(1)},
]
and define the nonzero integer quotient
[
oxed{
k_i=rac{t_i}{p_i}.
}
	ag{1}
]

Thus
[
oxed{
S(V)=T_i-p_i k_i
qquad(i=0,1,2).
}
	ag{2}
]

## 2. Fix a quotient triple

Fix three nonzero integers
[
(k_0,k_1,k_2).
]
Every common neighbor realizing this quotient triple satisfies
[
S(V)equiv T_ipmod{|k_i|}
qquad(i=0,1,2).
	ag{3}
]

If the three congruences are incompatible, there are no such neighbors.
Otherwise CRT puts all possible exact values (S(V)) into one residue
class modulo
[
oxed{
L=operatorname{lcm}(|k_0|,|k_1|,|k_2|).
}
	ag{4}
]

At the same time, since (p_i) lies in one fixed dyadic interval, (2)
restricts (S(V)) to an interval (I_i) of length
[
|I_i|ll P_0|k_i|.
]
Therefore the intersection
[
I_0cap I_1cap I_2
]
has length at most
[
ll P_0 k_{min},
qquad
k_{min}=min_i|k_i|.
	ag{5}
]

Hence the number of possible exact inner pair scores is at most
[
oxed{
1+
O!left(
rac{P_0k_{min}}{L}
ight).
}
	ag{6}
]

## 3. Lift one exact inner score back to physical roots

The positive cubic two-sum theorem already used throughout A01 gives
uniformly
[
#{(y,z)in A^2:P(y)+P(z)=S}
ll_{P,eta}M^eta
	ag{7}
]
for every exact integer (S), after the harmless fixed finite head is
separated.

Combining (6) and (7),
[
oxed{
#left{
V:
(k_0(V),k_1(V),k_2(V))=(k_0,k_1,k_2)
ight}
ll_{P,eta}
M^eta
left(
1+
rac{P_0k_{min}}
{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
ight).
}
	ag{8}
]

Primality of the recovered
[
p_i=(T_i-S)/k_i
]
was not used, so (8) remains valid a fortiori for the genuine first-prime
subfamily.

## 4. Pairwise commensurability consequence

Put
[
Q=
rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
{k_{min}}.
	ag{9}
]
Then (8) is
[
oxed{
	ext{fibre}(k_0,k_1,k_2)
ll
M^eta(1+P_0/Q).
}
	ag{10}
]

Moreover, for every pair (i
e j),
[
operatorname{lcm}(|k_i|,|k_j|)
le
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
le
Qmin_ell|k_ell|
le
Qmin(|k_i|,|k_j|).
]
Since
[
rac{operatorname{lcm}(a,b)}{min(a,b)}
=
rac{max(a,b)}{gcd(a,b)},
]
we get
[
oxed{
gcd(|k_i|,|k_j|)
ge
rac{max(|k_i|,|k_j|)}{Q}
qquad(i
e j).
}
	ag{11}
]

Thus a quotient triple with unusually large physical fibre must be
strongly pairwise commensurate.

Indeed, if one fixed quotient triple occurs for (F) common neighbors
with (Fgg M^eta), then (10) forces
[
oxed{
Q
ll
M^etarac{P_0}{F}.
}
	ag{12}
]

For a near-full rich-fan fibre
[
F=n^{2-o(1)}asymp P_0,
]
this gives
[
Q=n^{o(1)},
	ag{13}
]
so every pair of quotients shares all but a subpower multiplicative factor.

## 5. Link back to the fixed outer scores

For every pair (i
e j),
[
T_i-T_j
=
p_i k_i-p_jk_j.
	ag{14}
]
Therefore
[
gcd(k_i,k_j)mid T_i-T_j.
	ag{15}
]

Combining (11) and the physical quotient lower bound from
`a04-physical-scalar-quotient-dispersion.md`, a repeated high-fibre
quotient triple on the surviving colored branch forces a large divisor of
each fixed outer score difference.

If
[
|k_i|>n^{3delta/2-o(1)}
]
and (Q=n^{o(1)}), then
[
oxed{
gcd(k_i,k_j)
>
n^{3delta/2-o(1)}
mid T_i-T_j.
}
	ag{16}
]

This does not by itself pay the outer triple: every nonzero integer has
large divisors.  What is new is that the *same* rich fan forces three
pairwise large quotient gcds tied to its three fixed outer score
differences.

## 6. Rich-fan dichotomy

Let a rich outer triple have
[
H=n^{2-o(1)}
]
common marked neighbors after the physical large-quotient trimming.

For any quotient-triple support (mathcal Q), (10) gives the exact
dichotomy:

- either many realized quotient triples have
  [
  operatorname{lcm}(|k_0|,|k_1|,|k_2|)
  gg
  k_{min}Q_0
  ]
  and hence each such triple has fibre
  [
  ll M^eta(1+P_0/Q_0);
  ]
- or a positive part of the fan lies on **commensurate quotient triples**
  with
  [
  operatorname{lcm}(|k_0|,|k_1|,|k_2|)
  le
  k_{min}Q_0.
  ]

In particular a subpower-size quotient-triple menu cannot carry a
near-full fan unless it consists of highly commensurate triples.

## 7. Impact

This is the first graph-inverse statement obtained *after* the physical
scalar-quotient cut.

The abstract prime-diagonal obstruction had
[
k_0=k_1=k_2=1,
]
which is maximally commensurate and therefore escapes the CRT fibre bound.
The true cubic score-window theorem removes that case by forcing
[
|k_i|>n^{3delta/2-o(1)}.
]

What remains is now sharply split:

1. **quotient-dispersed fan:** the quotient-triple map itself has large
   support by (10);
2. **quotient-commensurate fan:** the three large quotients have pairwise
   gcds nearly as large as themselves, and those gcds divide the fixed
   outer score differences.

The next A04 target is to pay the second branch using the actual cubic
outer-pair moment surface, while the first branch is a natural input for a
signed/large-sieve treatment in the new quotient coordinate.


## 8. Stronger common-divisor consequence of a small LCM ratio

There is a useful strengthening of the pairwise commensurability statement.

Let
[
a=|k_0|,qquad b=|k_1|,qquad c=|k_2|,
]
put
[
m=min(a,b,c),qquad L=operatorname{lcm}(a,b,c),
]
and suppose
[
Lle Qm.
	ag{17}
]

Then
[
oxed{
gcd(a,b,c)ge rac{m}{Q^2}.
}
	ag{18}
]

Proof.  Without loss let (m=a).  Since
[
operatorname{lcm}(a,b)le Lle Qa,
]
[
d_b:=gcd(a,b)=rac{ab}{operatorname{lcm}(a,b)}
ge rac bQgerac aQ.
]
Similarly
[
d_c:=gcd(a,c)ge a/Q.
]
Both (d_b,d_c) divide (a), so
[
operatorname{lcm}(d_b,d_c)le a.
]
Therefore
[
gcd(a,b,c)
=
gcd(d_b,d_c)
=
rac{d_bd_c}{operatorname{lcm}(d_b,d_c)}
ge
rac{(a/Q)^2}{a}
=
rac a{Q^2}.
]
This proves (18).

Consequently, on the physical rich fan where
[
mge n^{1-o(1)}
]
and the commensurate branch has
[
Q=n^{o(1)},
]
every quotient triple carries a **common** divisor
[
oxed{
D(V)=gcd(k_0(V),k_1(V),k_2(V))
ge n^{1-o(1)}.
}
	ag{19}
]

This common divisor is stronger than the three pairwise gcds.  It satisfies
simultaneously
[
D(V)mid T(U_i)-T(V)
qquad(i=0,1,2),
]
hence
[
oxed{
T(V)equiv T(U_0)equiv T(U_1)equiv T(U_2)
pmod{D(V)}.
}
	ag{20}
]

In particular
[
D(V)mid
gcdigl(
T(U_0)-T(U_1),
T(U_0)-T(U_2)
igr).
	ag{21}
]

The integer on the right is fixed for the outer triple and has polynomial
height.  Thus it has only (M^{o(1)}) divisors.  If the commensurate branch
contains (n^{2-o(1)}) common neighbors, divisor pigeonholing fixes one
common value
[
oxed{
Dge n^{1-o(1)}
}
	ag{22}
]
on a subfan still of size (n^{2-o(1)}).

All three outer rows then share the same pair-score congruence modulo (D).
The root-lane and derivative-ramification inverses may therefore be run with
one common modulus rather than three unrelated pairwise moduli.
