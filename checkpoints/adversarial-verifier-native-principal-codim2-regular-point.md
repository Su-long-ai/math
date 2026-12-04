# Adversarial verifier — the native (t_0=0) double-principal fibre has a regular codimension-two point

**Audited C4 branch:** `0c2e49be0e00eefbc89ac852f77918d992fee2db`
and `d871c15f21cb94cea4a3127cf77f11e38d3dbd0d`.

**Status:** this repairs a quantifier gap in the branch's generic-rank certificate and sharpens the interpretation of the verifier's same-score double-principal countermodel.

The short bank-first branch works at a native prime satisfying
[
pmid t_0,
]
so the finite-field carrier lies on the special fibre
[
t_0=0.
]
A rank certificate at a generic nonzero (t_0) does not by itself prove that the crossed-principal equations remain independent on this special fibre.

The existing verifier fixture over (mathbf F_{17}) supplies exactly the missing certificate.

---

## 1. Reuse the clean same-score double-principal fixture

Work over
[
mathbf F_{17},qquad P(x)=x^3.
]

Use the twelve-root state
[
egin{array}{c|c}
01&(6,11)\
02&(10,13)\
03&(14,4)\
12&(15,5)\
13&(7,16)\
23&(8,1).
end{array}
	ag{1}
]

All twelve residues are distinct.

The six edge scores satisfy the physical (K_4) gradient equations
[
g_1=g_2=g_3=0.
]

The original switch coordinate of the C4 branch is
[
t_0
=
d_{02}-P(x_{23})+P(x_{01}),
]
and for (1)
[
oxed{t_0=0pmod{17}.}
	ag{2}
]

So this point lies on the **actual native same-score fibre**, not merely on the ambient physical (K_4) variety.

---

## 2. Both literal crossed holonomies are principal

With matching (01|23), define the two literal B09 holonomies exactly as in main:
[
H_1=H_{02|13},
qquad
H_2=H_{03|12}.
]

The previous verifier regression gives
[
oxed{
H_1=H_2=1
pmod{17}.
}
	ag{3}
]

Every B09 denominator is live.

Also, in each cell all four native one-chord (lambda)-values are pairwise distinct and both (mu)-cross-ratios are nonunit, so this point is outside the already-paid lambda-collision and unit-(mu) lanes.

---

## 3. Exact Jacobian rank on the native fibre

Consider the seven functions
[
(g_1,g_2,g_3,t_0,h,H_1,H_2),
qquad h=d_{01},
	ag{4}
]
on the twelve root variables.

At (1), exact automatic differentiation over (mathbf F_{17}) gives
[
oxed{
operatorname{rank}
d(g_1,g_2,g_3,t_0,h,H_1,H_2)
=
7.
}
	ag{5}
]

In fact the (7	imes7) minor using columns
[
(x_{01},y_{01},x_{02},y_{02},x_{03},y_{03},x_{12})
]
equals
[
oxed{12
e0pmod{17}.}
	ag{6}
]

The function values themselves are
[
oxed{
(g_1,g_2,g_3,t_0,h,H_1,H_2)
=
(0,0,0,0,10,1,1).
}
	ag{7}
]

Thus this is a **regular point of the actual principal fibre** on the native (t_0=0) slice.

---

## 4. Consequence for the C4 codimension statement

Equation (5) proves that the restriction of the relevant Jacobian numerator to
[
t_0=0
]
is not the zero polynomial.

Therefore, on the native same-score fibre, outside one proper bounded-degree critical carrier,
[
(H_1,H_2)
]
still have differential rank two after fixing (h).

So the correct native fork is genuinely
[
oxed{
	ext{regular codimension-two principal locus}
quad	ext{or}quad
	ext{proper critical carrier}.
}
	ag{8}
]

This is stronger than merely knowing generic rank two on the full physical (K_4) variety.

---

## 5. Interpretation of the earlier countermodel

The same fixture had been introduced to refute the stronger shortcut
[
	ext{two principal equations}
Longrightarrow
	ext{impossibility / lambda collision / unit-mu}.
]

Equation (5) explains exactly what is happening:

> the double-principal generic lane is **nonempty** and is locally a genuine codimension-two subvariety.

So the fixture does not oppose the latest generic-rank theorem. It shows the theorem is sharp.

One must count this codimension-two physical locus; it cannot be deleted as contradictory.

---

## 6. Characteristic-zero significance

The seven functions are rational functions with integral coefficients after the standard denominators are cleared.

A nonzero rank minor modulo one good prime at (t_0=0) proves that the restricted universal minor is not identically zero over (mathbf Z).

For (kappa
e0), the standard scaling
[
P_kappa(sX)=s^3P_1(X),
qquad s^2=kappa,
]
preserves the condition (t_0=0) and preserves the holonomies. Thus the same nonidentity mechanism applies to the nonzero depressed coefficient class after base change.

---

## 7. Regression

`experiments/adversarial_verifier_native_principal_codim2_f17.py`
verifies (2)--(7) exactly.

**Verifier verdict:** the C4 branch's generic codimension-two crossed-principal fork survives on the actual native (pmid t_0) fibre; it should be interpreted as a counting reduction, not an emptiness theorem.
