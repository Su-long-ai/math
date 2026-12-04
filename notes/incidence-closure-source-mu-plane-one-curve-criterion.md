# Source-(mu) plane saturation and the one-curve criterion for the remaining short (C_4)

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** exact exponent reduction / interface theorem. The unrestricted scalar eighth remains **OPEN**.

The finite-field crossed source-(mu) code gives, at fixed
[
(p,t_0,h),
]
a bounded-fibre map from genuine bank-first hollow (C_4)'s to
[
(M_1,M_2)inmathbf F_p^2.
]
This is already enough to close the short branch for (Uge n^{3/2}), and for every smaller (U) whenever the exact connector-score support satisfies (Hle U^2/n).

The remaining broad-(h) branch should **not** be attacked by a stronger generic point-line incidence theorem. The source-(mu) plane is a genuine two-dimensional physical coordinate. What is missing is exactly one further nontrivial physical equation.

## 1. Why the (M)-plane can be genuinely two-dimensional

Fix one nonzero exact connector score
[
h=P(a_1)-P(a_0).
]
The binary cubic-difference receiver gives only
[
L=M^{o(1)}
]
actual ordered choices for the physical connector
[
c_{01}=(a_0,a_1).
]

For a fixed such connector, the crossed source identities are
[
M_1-M_2
=
-2,rac{a_2-a_3}{a_0-a_1},
	ag{1}
]
[
M_1+M_2
=
2,rac{Q_kappa(a_2,a_3)}
        {Q_kappa(a_0,a_1)}.
	ag{2}
]
On the bank-first root/score-injective chart all denominators are units.

Thus ((M_1,M_2)) determine the ordinary gap and quadratic chord coordinate of the opposite connector (c_{23}=(a_2,a_3)), and hence determine its residue pair up to the fixed midpoint-sign ambiguity. Conversely every live opposite connector produces one field point ((M_1,M_2)).

So, after (c_{01}) is fixed, the source-(mu) plane is simply a bounded-degree reparametrization of the genuine two-root opposite-connector space. Since the latter may contain
[
n^2asymp p^2
]
ordered physical chords, there is no dimensional reason for the image to occupy fewer than (p^2) field points.

In particular a hypothetical theorem of the form
[
#{(M_1,M_2)}ll p^{2-eta}
]
cannot follow from the source-(mu) inversion alone.

## 2. Finite-field ST has the same ambient-density floor

Let (X_hsubsetmathbf F_p^2) be the realized source-(mu) labels at one exact (h), with physical multiplicity at most (L).

If no additional profile is supplied, a point-line incidence theorem only bounds incidences between (X_h) and a chosen line family. It does not bound (|X_h|) itself. In the extremal physical scale
[
|X_h|asymp p^2
]
the ambient term
[
|X_h||mathcal L|/p
]
is unavoidable and the plane may be essentially full.

This is the finite-field analogue of the thin exact-secant saturation: changing coordinates does not itself reduce dimension.

## 3. One bounded-degree source relation is enough for the entire hard range

Now suppose a genuine physical selector, retained on the same bank-first carrier, has the following consequence:

for every fixed ((p,t_0,h)), the allowed ((M_1,M_2)) lie on at most (C=M^{o(1)}) nonzero plane curves of fixed degree.

Each such curve has (O_D(p)) field points. Restoring the physical fibre gives
[
|mathscr C(p,t_0,h;mathrm{selector})|
le
L C p.
	ag{3}
]

Summing over the (H) exact connector-score values,
[
|mathscr C(p,t_0;mathrm{selector})|
le
L C H p.
	ag{4}
]
But
[
Hle n^2,qquad pasymp n,
]
so
[
|mathscr C|
le
L n^3.
	ag{5}
]

Every hard roster in the current scalar branch has
[
Uge n^{1+delta-o(1)}
]
for some fixed (delta>0). Therefore
[
n^3
=
o(nU^2),
	ag{6}
]
and (5) is strictly inside the lawful short-(C_4) target scale.

Hence:

[
oxed{
	ext{one non-dominant bounded-degree selector on the source-(mu) plane closes the entire hard short-(C_4) residual.}
}
	ag{7}
]

No second equation and no quantitative ST gain are required.

## 4. Generic codimension two in the full physical variety does not imply (7)

The two root-disjoint literal B09 principal holonomies (H_1,H_2) are known to have differential rank two even after fixing the original switch (t_0) and one connector score (h).

That theorem is valuable but logically different from (7).

Abstractly, on coordinates
[
(M_1,M_2,u,v),
]
the two functions
[
H_1=u,qquad H_2=v
]
have rank two, and the simultaneous principal fibre
[
H_1=H_2=1
]
has the expected codimension two. Nevertheless its projection to the source plane
[
(M_1,M_2)
]
is still dominant.

The same possibility is exactly what the repository calls the source-dominant crossed-principal escape: the principal equations may spend their differential ranks in unread target-lift directions rather than cutting the source-(mu) coordinates.

Therefore one must prove **projection non-dominance**, not merely another total-space Jacobian rank statement.

## 5. Precise acceptable successors

Any one of the following is sufficient:

1. **one principal selector cuts source-(mu):**  
   after the lawful target variables are eliminated, a nonzero bounded-degree polynomial
   [
   F_{h,mathrm{prefix}}(M_1,M_2)=0
   ]
   remains;

2. **connector/grid resultant:**  
   a genuine (4	imes3) grid or Hamiltonian-curl relation produces such an (F);

3. **same-prime two-coordinate collision:**  
   one measuring prime simultaneously annihilates two independent source functions, so the moment-plane inverse sieve exactifies a characteristic-zero curve;

4. **bounded curve menu from a physical prefix:**  
   (M^{o(1)}) possible curves after fixing the lawful physical prefix, with no final-pair-dependent curve choice.

Any of these gives (3)--(7).

What is not enough:

- generic independence of (H_1,H_2) in the full twelve-root space;
- a bounded physical fibre of the full ((h,M_1,M_2)) code;
- density of the hollow transition graph;
- or another two-row secant decoder.

## 6. Current finite-field P0

The short incidence problem is therefore reduced to one binary question:

[
oxed{
egin{array}{c}
	ext{Does the surviving physical selector project dominantly to }
mathbf F_p^2(M_1,M_2)?\
	ext{If no, the branch is fully paid by (7).}\
	ext{If yes, the obstruction is genuinely source-dominant and must be
handled by a signed/outer-record mechanism.}
end{array}
}
	ag{8}
]

This is strictly sharper than “find a better finite-field incidence bound”.

**Main scalar eighth estimate remains OPEN.**
