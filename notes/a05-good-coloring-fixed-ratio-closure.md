# A05 — deterministic good coloring and a conditional closure of the fixed-ratio high branch

**Status.** This strengthens the matching selector from one subset to a partition.  Combined with the existing fixed-ratio high-fold physical core, it converts any sufficiently strong fixed-level improvement into a contradiction with the high branch.

Let (Usubset[1,M]), (|U|=N), and suppose every **nonzero** scalar level has at most
[
B
]
genuine four-distinct (+--+) records.  The zero level may be left separate if necessary; in the fixed-ratio prime-marked application the heavy marked records have (t
e0).

## 1. A (B^{1/4})-color hereditary weighted partition

Choose
[
q=leftlceil (4B)^{1/4}ightceil
]
colors and color every root independently and uniformly.

Fix
[
L=lceil C_0log(2M)ceil
]
with (C_0) sufficiently large.  At one scalar level there are at most (B^L) ordered (L)-matchings.  Such a matching uses exactly (4L) distinct roots.  The probability that all of them receive one common color is
[
q^{1-4L}.
]
There are (O_P(M^3)) possible nonzero scalar levels, so
[
mathbb E,#{	ext{monochromatic level (L)-matchings}}
ll_P
M^3 qleft(rac{B}{q^4}ight)^L
le
M^3q,4^{-L}<1. 	ag{1}
]
Hence there exists a coloring with no monochromatic (L)-matching at any nonzero scalar level.

For each color class (C_i),
[
sup_{t
e0}
u_t(C_i)<L.
]
The matching-number theorem from
`a05-matching-selector-hereditary-weighted.md`
therefore gives
[
intleft|sum_{xin C_i}w_xe(alpha P(x))ight|^8
ll_{P,eta}
M^etaleft(sum_{xin C_i}|w_x|^2ight)^4 	ag{2}
]
for all weights, after separately paying the standard zero/cancellation pieces.

Every subset of a color class remains good because matching numbers only decrease.

The same finite coloring can be derandomized by conditional expectation on the number of monochromatic (L)-matchings.

Thus the whole ambient set has a deterministic partition into
[
oxed{qll B^{1/4}+1} 	ag{3}
]
hereditary weighted-good classes.

## 2. Interface with the fixed-ratio high-fold core

Assume the fixed-ratio spectral high branch with exponent (delta>0).  The existing high-fold theorem says that for every prescribed (arepsilon>0), taking (Hge4), there is a genuine physical core
[
C_0subset U,qquad |C_0|ge N^{1-arepsilon}, 	ag{4}
]
whose score set obeys
[
|4P(C_0)|le N^{3-delta/2+o(1)}. 	ag{5}
]
Here the harmless (o(1)) absorbs the fixed-ratio/subpower losses.

Color (U) by the partition above.  One color class (C_i) satisfies
[
|C_icap C_0|
ge rac{|C_0|}{q}. 	ag{6}
]
Put
[
D=C_icap C_0.
]
Because (C_i) is hereditary weighted-good,
[
E_8(P,D)ll M^eta |D|^4. 	ag{7}
]
Cauchy on the four-positive representation function gives
[
|4P(D)|
ge
rac{|D|^8}{E_8(P,D)}
gg M^{-eta}|D|^4. 	ag{8}
]
But (Dsubset C_0), so
[
|4P(D)|le|4P(C_0)|
le N^{3-delta/2+o(1)}. 	ag{9}
]

Now suppose
[
Ble N^{1+	heta+o(1)}. 	ag{10}
]
Then
[
qle N^{(1+	heta)/4+o(1)}
]
and
[
|D|ge
N^{(3-	heta)/4-arepsilon-o(1)}. 	ag{11}
]
Equations (8)--(9), with (Masymp N^2), are incompatible once
[
oxed{
	heta+4arepsilon+2eta<delta/2
} 	ag{12}
]
after the usual exponent reassignment.

Since the fixed-ratio high-fold theorem allows (arepsilon>0) arbitrarily small, we obtain the clean conditional statement:

[
oxed{
Ble N^{1+	heta+o(1)}
	ext{ for some }	heta<delta/2
quadLongrightarrowquad
	ext{the fixed-ratio }N^{5+delta}	ext{ high branch is impossible.}
} 	ag{13}
]

## 3. Why this is stronger than waiting for A07's full linear target

A07 aims at
[
Ble N^{1+o(1)}.
]
Equation (13) shows A05 does not need the full endpoint theorem to contradict a fixed-power high branch.  For a given excess exponent (delta), any fixed-level improvement below
[
N^{1+delta/2-o(1)}
]
with a positive margin already suffices.

This threshold is natural: the high-fold core only needs one good color occupying about (N^{3/4}) roots to force a four-sumset lower of order (N^3), while the high-fold theorem caps the ambient four-sumset at (N^{3-delta/2}).

## 4. Current synthesis

The generic A05 core exponent is optimally (3/4), but on the **hypothetical fixed-ratio counterexample branch** the goal is stronger: use any A07/A04/A01 improvement that lowers the number of surviving records per nonzero level below (N^{1+delta/2}).  The deterministic good coloring then turns that local gain into a global contradiction.

This gives a precise quantitative target for cross-workstream integration, rather than the vague requirement of a near-linear core.
