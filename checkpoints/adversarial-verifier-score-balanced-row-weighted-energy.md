# Adversarial verifier — normalization-correct score-balanced trace is a weighted exact-score additive energy

**Status:** proved the strongest immediate replacement for the over-normalized (n^{-2}) claim. With the true square-root row weights, the absolute score-balanced fourth trace is exactly controlled by an additive energy of the weighted exact cubic-score multiplicity sequence.

This retains the original row populations and makes the residual row dependence explicit.

---

## 1. True chord-leg weights

For a physical chord (c), let
[
g(c)=d(c)mod p,
qquad
N_{g(c)}=|mathcal R_{g(c)}|.
]

The scalar square-root tensor leg has amplitude
[
alpha(c,d)
=
rac1{n,(N_{g(c)}N_{g(d)})^{1/4}}
	ag{1}
]
up to the existing subpower/code and bounded centered factors.

In a rectangle
[
(c_1,c_2;d_1,d_2),
]
the product of the four leg amplitudes is
[
oxed{
prod_{m four edges}alpha
=
n^{-4}
prod_{vin{c_1,c_2,d_1,d_2}}
N_{g(v)}^{-1/2}.
}
	ag{2}
]

Each chord vertex appears in exactly two edges, which is why the fourth-root row weights become square roots.

---

## 2. Collapse to exact score multiplicities

Let
[
r_-(s)
=
#{c:d(c)=s}
]
on the retained live chord set.

Define
[
oxed{
F(s)
=
rac{r_-(s)}
{sqrt{N_{smod p}}}.
}
	ag{3}
]

Ignore the unit B09 phases and any further masks for an absolute upper.

The score-balanced relation is
[
s_1+s_2=s_3+s_4
	ag{4}
]
over the integers.

Therefore the complete absolute score-balanced square-root-weighted trace satisfies
[
oxed{
mathfrak T_{m bal}^{m abs}
le
M^{o(1)}
n^{-4}
sum_{s_1+s_2=s_3+s_4}
F(s_1)F(s_2)F(s_3)F(s_4).
}
	ag{5}
]

Equivalently,
[
oxed{
mathfrak T_{m bal}^{m abs}
le
M^{o(1)}
n^{-4}
|F*F|_2^2.
}
	ag{6}
]

This is the normalization-correct pair-Hilbert form of the score anti-diagonal.

---

## 3. Universal bound from cubic score thinness

For every nonzero exact score,
[
r_-(s)le L=M^{o(1)}.
	ag{7}
]

Let
[
R_p
=
#{g:N_g>0}
]
be the number of active original score rows.

First,
[
egin{aligned}
|F|_2^2
&=
sum_srac{r_-(s)^2}{N_{smod p}}\
&le
Lsum_srac{r_-(s)}{N_{smod p}}\
&=
Lsum_{g:N_g>0}rac{N_g}{N_g}\
&=
oxed{LR_p}.
end{aligned}
	ag{8}
]

Also
[
egin{aligned}
|F|_1
&=
sum_grac{N_g}{sqrt{N_g}}
=
sum_gsqrt{N_g}\
&le
sqrt{R_psum_gN_g}
le
oxed{n,R_p^{1/2}}
end{aligned}
	ag{9}
]
up to the standard subpower role multiplicity.

Young gives
[
|F*F|_2
le
|F|_1|F|_2.
]

Thus
[
oxed{
|F*F|_2^2
le
M^{o(1)}n^2R_p^2.
}
	ag{10}
]

Substituting into (6),
[
oxed{
mathfrak T_{m bal}^{m abs}
le
M^{o(1)}
rac{R_p^2}{n^2}.
}
	ag{11}
]

---

## 4. What (11) says about the claimed uniform (n^{-2})

The target
[
n^{-2+o(1)}
]
would follow from (11) only if
[
R_p=M^{o(1)}.
]

This is the row-concentrated / near-maximal-row regime.

At the opposite extreme, a root-scale prime bank may have polynomially many active rows. Then (11) is much larger.

So the exact score anti-diagonal does not erase the row ledger. It converts the missing normalization into the weighted additive energy (6).

---

## 5. Uniform-row model matches the previous exponent stress

Suppose there are (R) active rows of equal size
[
Nasymp n^2/R.
]

Then the true leg amplitude is
[
alphaasymp
rac{sqrt R}{n^2}.
]

The naive (n^6) support count gives
[
alpha^4n^6
asymp
rac{R^2}{n^2},
]
exactly matching (11).

Thus the row-sensitive energy formula recovers the same obstruction without using a worst-case (ell^infty) edge cap.

---

## 6. Correct successor

There are now two honest ways to improve (6).

### A. Use B09/voltage cancellation inside the weighted energy

Do not take absolute values in (5).

Retain the one actual B09 character and, if physically placed, the voltage coordinate before summing the exact-score additive quadruples.

The existing shared-character voltage theorem can then potentially supply the missing (p^{-1}).

### B. Prove an inverse for large weighted score energy

If
[
|F*F|_2^2
]
is near its upper scale, extract additive structure in the exact score support together with its original row populations.

That structure must then be reconciled with:

- the full-label parallel-chain word;
- the two genuine holes;
- the eight private ordinary-gap divisors;
- the nonlinear antisymmetric B09 kernel.

This would be a genuine characteristic-zero inverse, not a normalization shortcut.

---

## 7. Verifier verdict

**PROVED**

The normalization-correct score-balanced square-root trace is bounded by
[
oxed{
M^{o(1)}n^{-4}|F*F|_2^2,
qquad
F(s)=r_-(s)N_{smod p}^{-1/2}.
}
]

The unconditional support/row bound is
[
oxed{
M^{o(1)}R_p^2/n^2.
}
]

This is the strongest immediate consequence of score balance alone at the true scalar normalization.

Any uniform (n^{-2}) theorem needs additional B09/voltage cancellation or an additive/row inverse.
