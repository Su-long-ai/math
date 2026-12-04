# No-go — a genuine projector prime may have even valuation and disappear from the secant squareclass

**Branch:** `research/global-secant-code-pricing`  
**Status:** exact clean eight-root counterexample. It rules out identifying the
actual-name Haar packet with the three-shift rational-secant Haar merely from
the fact that every selected name divides its true projector integer.

Use
[
P(x)=x^3+x.
]
Take the two genuine private rows
[
E=(8,33;28,34),qquad
F=(21,23;15,35).
]
All eight roots are distinct. Their exact cubic levels agree:
[
P(8)+P(33)-P(28)-P(34)
=
P(21)+P(23)-P(15)-P(35)
=
-24828.
]

Their first two raw moments are
[
(d,Q)=(-21,-787),qquad
(d',Q')=(-6,-480).
]
Therefore
[
D=Qd'-Q'd=-5358,
]
[
C_1=dd'(d-d')=-1890.
]

For the genuine fixed projector label
[
lambda=15
]
the projector integer is
[
N_lambda=D+lambda C_1
=-33708
=-12cdot53^2.
]
Thus
[
oxed{
53^2mid N_{15},qquad 53
mid C_1.
}
	ag{1}
]

So (q=53) is a perfectly legal synchronized projector witness on the
unit-denominator chart, but its valuation in the numerator is even.

## 1. The same prime disappears from the exact shifted secant squareclass

The exact reduced secant is
[
s=rac{D}{C_1}
=rac{893}{315}.
]
Hence
[
s+15
=
rac{893+15cdot315}{315}
=
rac{5618}{315}
=
oxed{rac{2cdot53^2}{315}}.
	ag{2}
]

Therefore
[
v_{53}(s+15)=2,
]
and the rational quadratic squareclass
[
[s+15]inmathbb Q^	imes/mathbb Q^{	imes2}
]
does **not** see the genuine selected name (53).

In particular, for a quadratic rational Haar character,
[
chi(53)
]
is a genuine actual-name code sign while the (53)-contribution to
[
chi(s+15)
]
is (1).

Thus the implication
[
oxed{
qmid D+lambda C_1, q
mid C_1
Longrightarrow
q	ext{ occurs in }[s+lambda]
}
]
is false.

## 2. The fixture is on the clean signed isolation chart

Modulo (53), the eight physical roots
[
8,33,28,34,21,23,15,35
]
have pairwise distinct signed raw classes:
[
r_i
otequiv pm r_jpmod{53}
qquad(i
e j).
]
Their cubic scores (P(r_i)) also have pairwise distinct signed classes:
[
P(r_i)
otequiv pm P(r_j)pmod{53}
qquad(i
e j).
]

Hence (1) is not caused by a repeated endpoint, signed raw collision, score
collision, or a dormant (0/0) chart.

The exact regression is
`experiments/projector-even-valuation-squareclass-no-go.js`.

## 3. Consequence for the actual-name Haar bridge

After the global prime coloring on the entropy branch, the genuine code
packet is
[
Q_{m code}(e)=prod_j q_j(e),
]
and one ordinary rational-prime Haar character reads
[
chi(Q_{m code}(e)).
]

The three-shift secant Haar reads instead
[
chi!left(
prod_j(s+lambda_j)
ight).
]

Even if the same selected actual name (q_j) divides the corresponding
projector numerator, the two characters need not agree because the selected
prime may have even valuation in that numerator. The present fixture shows
this happens on a completely legal physical edge.

Therefore one must not identify the two signed uppers by deleting the
valuation parity from the proof.

## 4. Correct residual: squarefull projector contacts

A viable parity bridge must split actual selected witnesses into

1. **odd-valuation slots**, where the genuine name really is visible in the
   complete rational squareclass;
2. **even-valuation slots**, which force
   [
   q_j^2mid D+lambda_jC_1.
   	ag{3}
   ]

The second branch is a stronger arithmetic condition than the original
projector congruence.  The natural successor is therefore a genuine
prime-square / lifted moment-plane incidence theorem which pays a
power-rich population of (3), or exactifies it to a lower-dimensional
characteristic-zero carrier.

What is not legal is to assume that the supplier can always choose an
odd-valuation divisor.

**Main scalar eighth remains OPEN.**
