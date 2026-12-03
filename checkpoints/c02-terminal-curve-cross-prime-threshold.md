# C02 checkpoint — any terminal one-dimensional exact carrier is already above the cross-prime square-root threshold

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED bridge from the CP74/79/83 terminal star to the existing cross-prime rich-carrier payment. Scalar eighth remains OPEN only at **carrier extraction / absolute-shift transversality**, not at counting points once such a curve is extracted.

Let the synchronized CRT book have size (K), fixed literal nonzero exact level (h), fixed first-prime row pair and fixed second-prime column strip.

On C04 checkpoint 74 / 79's repeated exact-translation branch, after the standard refinement there are

[
L=K^{1-eta-o(1)}
]

partner center edges

[
f=(r,r')
]

such that

- every (r,r') is an actual four-root vertex in the same synchronized common-translate cell;
- the partner edges form a root-private / pairwise-disjoint exact-translation matching;
- the exact score translation (T_*), CRT wrap and lift jump are fixed.

Fix any

[
0<eta<rac12.
]

Suppose a bounded-degree characteristic-zero algebraic curve

[
mathcal Csubset V_h	imes V_h
]

contains (L) of these partner edges, where (V_h) is the exact four-root level-(h) hypersurface and the degree of (mathcal C) is bounded independently of (K,n,M).

Then the already-integrated cross-prime rich-carrier incidence theorem pays the entire (mathcal C)-sector at

[
n^{o(1)}igl(n^{-
u}E_8+n^5igr)
]

for some fixed (
u>0) determined by the power size of (K).

In particular:

[
oxed{
	ext{terminal bounded-degree char-0 curve carrying }K^{1-eta-o(1)}
	ext{ partner edges is not a new residual.}
}
]

No genus assumption is needed.

This is the exact bridge needed by the current absolute-shift frontier: if a constant-(a_f), rank-drop, resultant, or rainbow-holonomy elimination produces one bounded-degree one-dimensional exact carrier supporting the terminal mass, that branch is already paid.

---

## 1. The terminal partner edges are a genuine matching

C04 checkpoint 74 refines the repeated-(T_*) branch to a pairwise-disjoint/root-private exact-translation matching.

Thus for the (L) retained edges

[
f_j=(r_j,r_j'),
qquad 1le jle L,
]

the first endpoints

[
r_1,ldots,r_L
]

are pairwise distinct, and the second endpoints

[
r_1',ldots,r_L'
]

are pairwise distinct.

Every endpoint is one actual literal four-root vertex of the same synchronized exact-(h) book.

The common-translate cell containing this book has

[
ale K^{1+o(1)}
]

actual vertices (indeed the canonical selected strip itself is (K^{1+o(1)})-sized after the dyadic refinements).

---

## 2. Project the pair-curve to one endpoint

Let

[
pi_1:mathcal C	o V_h,
qquad
pi_2:mathcal C	o V_h
]

be the two coordinate projections.

Replace (mathcal C) by an irreducible component containing a fixed positive proportion of the (L) literal partner points. Since the total degree is bounded, this loses only a bounded factor.

Call the retained number (L_0asymp L).

Because the (r_j) are pairwise distinct, (pi_1) cannot be constant on this component. Hence

[
X:=overline{pi_1(mathcal C)}
subset V_h
]

is a characteristic-zero algebraic curve.

Linear/projective elimination bounds give

[
deg Xle D_*
]

for a constant (D_*) depending only on the bounded degree of (mathcal C) and the fixed ambient cubic equations.

Moreover (X) contains at least

[
rac{L_0}{deg(pi_1|_{mathcal C})}
gg L
]

distinct literal actual vertices from the synchronized cell.

Since (deg(pi_1|_{mathcal C})=O(1)), write

[
N_Xge K^{1-eta-o(1)}.
	ag{1}
]

The same conclusion would follow from (pi_2); only one projection is needed.

---

## 3. The projected curve is above the rich-carrier threshold

The cross-prime carrier theorem applies inside an actual common-translate cell of size (a) to a degree-(le D_*) exact curve once its occupancy (N_X) satisfies

[
N_X^2ge 4D_*^2a.
	ag{2}
]

From (1),

[
N_X^2
ge
K^{2-2eta-o(1)}.
]

While

[
ale K^{1+o(1)}.
]

Therefore

[
rac{N_X^2}{a}
ge
K^{1-2eta-o(1)}.
]

For every fixed

[
eta<rac12,
]

this tends to infinity. Hence for sufficiently large (K),

[
oxed{
N_X^2ge 4D_*^2a.
}
	ag{3}
]

So (X) lies exactly in the above-square-root regime already handled by
`notes/support-cross-prime-rich-carrier-incidence.md`.

---

## 4. No rationality or genus input is missing

The cross-prime theorem is formulated for a geometrically integral exact curve.

If the projected image (X) is reducible over (overline{mathbf Q}), choose a geometric irreducible component containing a fixed positive proportion of the (N_X) literal points; bounded degree again loses only a constant.

The descent step in the cross-prime theorem itself shows that a bounded-degree geometric component containing a fixed-power number of literal integer points descends to (mathbf Q).

Therefore no separate:

- rational parametrization;
- genus bound;
- Mordell/Faltings input;
- row-isogeny classification

is needed for the payment.

The only required facts are:

1. exact characteristic-zero carrier;
2. bounded degree;
3. (K^{1-eta-o(1)}) actual literal vertices in one cell.

All three are supplied once the terminal pair family is captured by one bounded-degree exact pair-curve.

---

## 5. Consequence for the absolute-shift frontier

C08 has corrected the CP83 fixed-target map:

[
fmapsto
igl(
T(f),ell_f(s_*),ho_f(u_*)
igr)
]

has five scalar outputs on a six-dimensional pair source, so a generic fixed state leaves a one-dimensional characteristic-zero residual.

The present checkpoint says:

> if the actual terminal mass is localized to one such bounded-degree residual curve, it is already paid.

Likewise, if one component of the partner absolute shift (a_f) is fixed and elimination with the existing five coordinates produces a bounded-degree curve carrying

[
K^{1-eta-o(1)}
]

terminal edges, that curve is already paid.

Thus the current missing theorem does **not** need to count integer points on a new genus-(ge2) curve.

It only needs to prove one of:

[
oxed{
egin{array}{l}
	ext{(A) the terminal family localizes to boundedly/subpower many fixed states,}\
	ext{each giving a bounded-degree exact curve;}\[1mm]
	ext{or}\[1mm]
	ext{(B) one absolute-shift component is nonconstant and gives strict}\
	ext{dispersion before any fixed-state localization;}\[1mm]
	ext{or}\[1mm]
	ext{(C) an explicit physical counterfamily shows neither can hold.}
end{array}
}
]

Any branch that actually produces one power-rich one-dimensional exact carrier is no longer an arithmetic residual.

---

## 6. Parameter choice

The repeated-translation split in C04 uses an arbitrary fixed small (eta>0).

Choose once and for all, for example,

[
eta=rac14.
]

Then the terminal matching has

[
L=K^{3/4-o(1)}
]

edges, while the projected exact carrier has occupancy squared

[
L^2=K^{3/2-o(1)}
]

inside a cell of only

[
K^{1+o(1)}
]

vertices.

So the cross-prime square-root margin is a fixed power

[
K^{1/2-o(1)}.
]

There is ample room for all bounded-degree and subpower losses.

---

## 7. Updated C02 target

Do not spend more work proving generic high-genus point bounds for a terminal carrier.

The precise remaining C02/C04 interface is now:

[
oxed{
	ext{extract a bounded-degree exact one-dimensional carrier from the}
quad
a_f/	ext{fixed-target residual structure}.
}
]

Once extracted with power-rich occupancy, the existing cross-prime theorem pays it automatically.

No global `STATUS.md` / `HANDOFF.md` edit is made.
