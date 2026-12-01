# A08: the missing three-code factor is sharp over fields with a square-root subfield

Status: **PROVED abstract harmonic obstruction / prime-field replacement
candidate.**

The latest A02 three-code incidence estimate reaches
[
sum_{	au,c
e0}|mathcal N_{	au,c}|^2ll n^{-1},
]
while the final signed argument wants (n^{-2+o(1)}).  Natural prime-field
models repeatedly exhibit the stronger (n^{-2}) scale.  This note
identifies an exact extremizer for the weaker (n^{-1}) bound and explains
why it is unavailable over the actual first-prime field.

The extremizer is a **subfield construction**.

## 1. Ambient field and code set

Let
[
K=mathbf F_{q^2},qquad H=mathbf F_qsubset K,
]
and write
[
n=q,qquad |K|=q^2=n^2.
]
Partition (H=Usqcup V) with
[
|U|=lfloor q/2floor,qquad |V|=lceil q/2ceil.
]

Define a three-code set
[
mathcal S=
{(C(a),a,b):a,bin H}subset K^3,
]
where
[
C(a)=
egin{cases}
0,&ain U,\
1,&ain V.
end{cases}
]
Thus
[
|mathcal S|=q^2=n^2.
]
Give every code point the uniform atom
[
lambda=q^{-2}=n^{-2}.
]
This exactly matches the scale of the genuine A02 point-cap.

The code map is injective; there is no fibre multiplicity hidden in the
example.

## 2. Exact ((	au,c)) counts

For two code points put
[
	au=Delta C,qquad c=Delta A,Delta B.
]
Restrict to the transition
[
	au=1,
]
so the first point has (a_0in U) and the second has (a_1in V).

Fix any
[
cin H^	imes.
]
For every ordered pair
[
(a_0,a_1)in U	imes V
]
the difference
[
delta=a_1-a_0
]
is nonzero.  For each (b_0in H) there is a unique
[
b_1=b_0+c/deltain H
]
with
[
(a_1-a_0)(b_1-b_0)=c.
]
Therefore the **raw** pair multiplicity is exactly
[
oxed{
N_{m raw}(1,c)=q|U||V|
}
	ag{1}
]
for every (cin H^	imes).

After the uniform atom normalization,
[
mathcal N_{1,c}
=
q^{-4}N_{m raw}(1,c)
=
rac{|U||V|}{q^3}
=
rac{1+O(q^{-2})}{4q}.
	ag{2}
]

There are (q-1) nonzero (c)'s, hence this one switching frequency alone
contributes
[
egin{aligned}
sum_{c
e0}|mathcal N_{1,c}|^2
&=(q-1)rac{|U|^2|V|^2}{q^6}\
&=oxed{rac{1+o(1)}{16q}}
=oxed{rac{1+o(1)}{16n}}.
end{aligned}
	ag{3}
]

Thus A02's positive-incidence scale (n^{-1}) is genuinely sharp over a
field possessing a subfield of size (sqrt{|K|}).

## 3. Complete Mellin phase alignment

The obstruction is harmonic as well as positive.

The quotient group
[
K^	imes/H^	imes
]
has order (q+1).  Hence there exist nonprincipal multiplicative
characters
[
chi:K^	imes	omathbf C^	imes
]
that are trivial on (H^	imes).

Every nonzero product code in (1) lies in
[
cin H^	imes,
]
so for such a nonprincipal (chi),
[
oxed{chi(c)=1}
]
on the entire extremal support.

Consequently the Mellin-weighted sum at (	au=1) has **no cancellation at
all**:
[
sum_{c
e0}chi(c)mathcal N_{1,c}
=
sum_{c
e0}mathcal N_{1,c}.
	ag{4}
]

This is exactly the kind of coherent phase alignment left open by A01/A02.

## 4. Why this does not refute the actual prime-field target

The real first-prime modulus is
[
mathbf F_p
]
with (p) prime and
[
p=n^{2-o(1)}.
]
It has no proper subfield of size (n).

The construction above relies on **both**:
- additive closure of (H), so all differences remain in (H);
- multiplicative closure of (H^	imes), so all nonzero products remain in
  the same (q)-element set and one quotient character is constant there.

This simultaneous closure is exactly what is absent in a prime field.

Finite A08 searches over prime fields reinforce the distinction:
low-degree (N	imes N) grids, affine models, multiplicative-subgroup
models, and thick two-slice Cartesian grids all empirically give
[
sum_{	au,c
e0}|mathcal N_{	au,c}|^2
asymp n^{-2}
]
up to slowly varying constants, not (n^{-1}).

Those scans are evidence, not a theorem.

## 5. Strongest surviving replacement

Pure incidence cannot supply the missing factor: (3) proves the general
(n^{-1}) bound is sharp in the presence of a square-root subfield.

But the sharp model is unavailable for the actual first-prime field.  This
isolates a much more specific successor:

> **Exploit the no-subfield / sum-product arithmetic of
> (mathbf F_p), together with the root-derived three-code and shared-root
> provenance, to rule out approximate square-root-subfield behaviour.**

Equivalently, if the (n^{-1}) positive energy were nearly saturated in the
prime field, one should try to extract a set that is simultaneously
additively and multiplicatively closed at scale (n); prime-field
sum-product should then force expansion.

This is a sharper target than another local fibre theorem and aligns
directly with the signed Mellin obstruction isolated by A01/A02.

Regression:
`experiments/a08_subfield_three_code_extremizer.py`.
