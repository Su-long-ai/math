# Adversarial verifier — fixed exact horizontal increment repairs the score-balanced upper at the true square-root row normalization

**Status:** proved normalization-correct (n^{-2+o(1)}) absolute upper on one fixed-(D) parallel-ladder cell at the current root-scale prime (pasymp n).

This repairs the upper-side consequence of
`research/main-ladder-score-balanced-s4-20261204`
without using its invalid uniform claim
[
alphale n^{-2+o(1)}.
]

The score-balanced (n^6) support theorem remains correct, but the stronger physical fact is that a fixed cubic increment word already fixes one exact horizontal ladder increment
[
D
e0.
]

With the true square-root scalar row weights retained, that fixed-(D) condition factorizes the entire absolute rectangle weight into two normalized fixed-increment record sums.

---

## 1. True chord-leg normalization

For a physical chord (c), write
[
d(c)=P(x)-P(y),
qquad
g(c)=d(c)mod p,
qquad
N_g=|mathcal R_g|.
]

The corrected scalar tensor leg between chord states (c,d) carries amplitude
[
oxed{
alpha(c,d)
=
rac1{n,(N_{g(c)}N_{g(d)})^{1/4}}
}
	ag{1}
]
up to subpower/bounded unit factors.

For a checkerboard rectangle with chord vertices
[
a, b, b', a',
]
the product over the four B09 legs is
[
oxed{
n^{-4}
igl(
N_{g(a)}N_{g(b)}N_{g(a')}N_{g(b')}
igr)^{-1/2}.
}
	ag{2}
]

---

## 2. Fixed-(D) parallel ladders

On one genuine local parallel-ladder cell,
[
oxed{
d(b)-d(a)=D,
qquad
d(b')-d(a')=D
}
	ag{3}
]
for one exact nonzero integer (D) supplied by the fixed cubic increment word.

The vertical displacement (Delta) may vary arbitrarily.

Equation (3) already implies the score anti-diagonal, but is strictly stronger because it remembers the common exact horizontal increment.

---

## 3. Row-normalized fixed-(D) transition mass

For one modular source row (g), define
[
C_g(D)
=
#{
(a,b):
ainmathcal R_g, 
d(b)-d(a)=D
}.
	ag{4}
]

Then necessarily
[
binmathcal R_{g+ar D},
]
where
[
ar D=Dmod p.
]

Fix (a). Its exact score (d(a)) is known, so (b) must lie in the exact nonzero cubic-difference row
[
d(b)=d(a)+D.
]

The binary cubic difference theorem gives
[
M^{o(1)}
]
physical (b)'s.

Therefore
[
C_g(D)
le
M^{o(1)}N_g.
	ag{5}
]

Reverse source and target:
[
C_g(D)
le
M^{o(1)}N_{g+ar D}.
	ag{6}
]

Hence
[
oxed{
C_g(D)
le
M^{o(1)}
min(N_g,N_{g+ar D}).
}
	ag{7}
]

Consequently
[
oxed{
rac{C_g(D)}
{sqrt{N_gN_{g+ar D}}}
le
M^{o(1)}.
}
	ag{8}
]

Summing the at most (p) modular rows,
[
oxed{
S_D
:=
sum_g
rac{C_g(D)}
{sqrt{N_gN_{g+ar D}}}
le
M^{o(1)}p.
}
	ag{9}
]

No assumption on the row populations is used.

The case
[
pmid D
]
is included: then source and target have the same modular row and (8) is still valid.

---

## 4. Absolute fixed-(D) ladder rectangle weight factorizes

Ignore the unit-modulus B09 character and all further physical masks for an absolute upper.

Using (2)--(3), the total true square-root-weighted mass of all fixed-(D) checkerboard rectangles is at most
[
egin{aligned}
mathfrak T_D^{m abs}
&le
n^{-4}
left(
sum_{substack{a,b\d(b)-d(a)=D}}
rac1{sqrt{N_{g(a)}N_{g(b)}}}
ight)^2\
&=
oxed{
n^{-4}S_D^2.
}
end{aligned}
	ag{10}
]

Insert (9):
[
oxed{
mathfrak T_D^{m abs}
le
M^{o(1)}
rac{p^2}{n^4}.
}
	ag{11}
]

At the current root-scale B09 prime
[
p=n^{1+o(1)},
]
this is exactly
[
oxed{
mathfrak T_D^{m abs}
le
n^{-2+o(1)}.
}
	ag{12}
]

This is pointwise in the B09 character because we discarded its phase in absolute value.

Any bounded centered-(mu) decoration also changes only the fixed constant/subpower factor.

---

## 5. Why this repairs, rather than validates, the old normalization argument

The branch claimed
[
|A_{cd}|le n^{-2+o(1)}
]
for each chord leg.

That is false at the true scalar square-root normalization unless both row populations are essentially maximal.

The present proof never uses such an entrywise cap.

Instead it uses the exact physical row factors
[
n^{-1}(N_gN_h)^{-1/4}
]
and sums them **after retaining the fixed exact increment (D)**.

Thus:

[
oxed{
	ext{wrong reason: uniform atom cap;}
qquad
	ext{correct reason: fixed-}D	ext{ row-normalized transition sum}.
}
]

The resulting target exponent happens to agree.

---

## 6. Relation to the earlier all-score weighted energy

If one forgets (D) and keeps only the score anti-diagonal, the normalization-correct upper is
[
n^{-4}|F*F|_2^2,
qquad
F(s)=r_-(s)N_{smod p}^{-1/2},
]
which can be as large as
[
M^{o(1)}R_p^2/n^2.
]

Equation (12) shows exactly why the real parallel carrier is better:

> it is not merely score-balanced; it lies on one fixed exact horizontal increment before the rectangle is synthesized.

So the fixed-(D) coordinate must not be summed out before the row normalization is spent.

---

## 7. Scope of the repair

The theorem applies word-by-word / local-position-by-local-position where the physical cubic increment (D) is fixed before the B09 rectangle upper.

This is exactly the canonical high-support parallel-chain setting.

It does **not** make an unrestricted sum over all (D)'s free.

If a later scalar argument synthesizes many cubic increment words before applying the upper, that word/(D) aggregation must be paid separately.

For contradiction arguments, the existing top-dyad support pigeonhole already selects an excess-carrying fixed cubic increment word, so the wordwise form is directly relevant.

---

## 8. Verifier verdict

**PROVED at true scalar normalization**
[
oxed{
	ext{fixed }D
Longrightarrow
mathfrak T_D^{m abs}
le
M^{o(1)}p^2n^{-4}.
}
]

At (pasymp n):
[
oxed{
mathfrak T_D^{m abs}
le n^{-2+o(1)}.
}
]

Therefore the score-balanced ladder **upper can be salvaged completely** on the actual fixed-word root-scale carrier.

The live problem remains the positive/centered lower-placement and the aggregation/proof order, not the upper exponent.
