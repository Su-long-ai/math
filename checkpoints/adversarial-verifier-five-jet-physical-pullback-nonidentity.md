# Adversarial verifier — the five-jet critical ideal is not identically zero on the genuine length-two theta decoder

**Audited frontier:** the high-center five-jet branch on `research/five-root-multiprime-raw-supplier`, together with the C02 exact two-edge jet map
[
(B_1,L_1,B_2,L_2)mapsto(c_2,c_5,c_8,c_{11},c_{14}).
]

**Status:** proved physical nonidentity on the generic shortest-theta decoder component. This removes the worst pullback obstruction: the genuine length-two path variety is not contained in
[
J_{11}=J_{14}=0.
]
Consequently, away from a proper bounded-degree boundary-parameter exceptional carrier, a nonzero norm/resultant of one jet minor can be pushed to the existing length-two code and pre-deleted by C02 hypersurface avoidance.

The remaining issue is only the proper exceptional boundary/outer parameter locus, not an ambient-vs-physical identity ambiguity.

---

## 1. The clean physical decoder witness

Use the exact clean (p=47) witness already certified in
[
	exttt{c02-length2-v1-theta-v2-generic-finite.md}.
]

Work with
[
P(X)=X^3+X.
]

The graph roots are
[
X_0=0,qquad X_1=2,qquad X_2=1,
]
and the two companion pairs are
[
(A_1,B_1^{m phys})=(4,42),
qquad
(A_2,B_2^{m phys})=(5,39).
	ag{1}
]

All seven physical roots are distinct, all seven (P)-values are distinct, and the internal exact-turn residue code is
[
(D,Q)=(22,26)inmathbf F_{47}^2.
	ag{2}
]

The same witness has the nonzero path-state Jacobian
[
det D(V_1,logTheta_{m B09},V_2)=23pmod{47}.
]

So (1) is already a live point of the genuine shortest-path decoder, not an arbitrary shape-space fixture.

---

## 2. Convert the two physical edges to B04 shape coordinates

For one oriented physical B04 edge
[
(D_g,C_g,A,B),
]
put
[
r=C_g-D_g,qquad
j=A-B,
]
[
alpha=rac jr,qquad
B_{m sh}=alpha-1,
qquad
L=rac{B-D_g}{r}.
	ag{3}
]

For the first edge of (1),
[
(D_g,C_g,A,B)=(0,2,4,42).
]
Modulo (47),
[
r_1=2,qquad
j_1=9,
]
hence
[
oxed{
(B_1,L_1)=(27,21).
}
	ag{4}
]

For the second edge in the forward convention,
[
(D_g,C_g,A,B)=(2,1,5,39),
]
so
[
r_2=-1,qquad
j_2=13,
]
and
[
oxed{
(B_2,L_2)=(33,10).
}
	ag{5}
]

All live shape denominators are nonzero:
[
B_i(B_i+1)
e0pmod{47}.
]

For (P=X^3+X), the depressed-cubic parameter used by the exact jet formulas is
[
D_c=3.
	ag{6}
]

---

## 3. Exact evaluation of the two jet minors

Use the committed exact Laurent recursion from
[
	exttt{experiments/c02_two_edge_five_coefficient_rank_cover_sympy.py}.
]

Evaluate
[
J_{11}
=
detrac{partial(c_2,c_5,c_8,c_{11})}
{partial(B_1,L_1,B_2,L_2)}
]
and
[
J_{14}
=
detrac{partial(c_2,c_5,c_8,c_{14})}
{partial(B_1,L_1,B_2,L_2)}
]
at (4)--(6).

Exact rational evaluation followed by reduction modulo (47) gives
[
oxed{
J_{11}=40,qquad
J_{14}=19
pmod{47}.
}
	ag{7}
]

In particular
[
J_{11}J_{14}
e0.
]

Thus the physical shortest-theta decoder image is not contained in the common five-jet critical set.

---

## 4. Orientation robustness

The alternating two-edge literature uses both forward-edge and reversed-edge conventions.

Reversing one physical edge sends
[
rmapsto-r,qquad
jmapsto-j,
]
so (alpha) and (B_{m sh}) are unchanged, while
[
oxed{
Lmapsto -L-B_{m sh}.
}
	ag{8}
]

For the witness,
[
L_1^{m rev}=46,qquad
L_2^{m rev}=4
pmod{47}.
]

Evaluating the same exact jet minors for all four orientation choices gives

[
egin{array}{c|c|c}
(L_1,L_2)&J_{11}&J_{14}\ hline
(21,10)&40&19\
(21,4)&6&9\
(46,10)&14&28\
(46,4)&42&43
end{array}
qquad(mod 47).
	ag{9}
]

Every entry is nonzero.

Therefore the physical nonidentity certificate is insensitive to the harmless forward/reverse convention used to present the alternating arm.

---

## 5. Algebraic consequence on the universal decoder family

C02 proves that, after fixing the common graph boundary and signed level pattern, the generic length-two decoder is a finite irreducible extension of degree (18) over
[
overline{k}(X_1,D,Q).
	ag{10}
]

Regard (J_{11}) as a rational function on the universal shortest-path decoder component, with graph-boundary parameters retained.

The witness (7) proves
[
oxed{
J_{11}
otequiv0
}
	ag{11}
]
on that universal physical component.

Hence its field norm to the augmented code field,
[
mathcal N_{11}
=
operatorname{Norm}(J_{11}),
	ag{12}
]
is a nonzero rational function.

After clearing the fixed live denominators,
[
oxed{
Delta_{11}^{m path}
(	ext{boundary parameters};X_1,D,Q)
}
	ag{13}
]
is a nonzero bounded-degree polynomial.

If one decoder branch has
[
J_{11}=0,
]
then
[
Delta_{11}^{m path}=0.
	ag{14}
]

Thus avoiding (13) avoids **all** (J_{11})-critical decoder branches at that code value, and therefore also avoids
[
J_{11}=J_{14}=0.
]

The second minor is not even needed on the generic boundary locus once (11) is known.

---

## 6. Exceptional boundary parameters form a proper algebraic carrier

A specialization of the graph-boundary / signed-level parameters could in principle make the polynomial (13) vanish identically in
[
(X_1,D,Q).
]

Expand
[
Delta_{11}^{m path}
=
sum_
u
E_
u(	ext{boundary parameters})
X_1^{
u_1}D^{
u_2}Q^{
u_3}.
	ag{15}
]

Because (13) is not the zero polynomial, at least one coefficient
[
E_{
u_0}
]
is nonzero.

Therefore the parameter set on which the whole code polynomial disappears is contained in the proper bounded-degree algebraic set
[
oxed{
E_{
u_0}=0.
}
	ag{16}
]

So the physical pullback has the exact dichotomy:

### Generic boundary parameters

[
Delta_{11}^{m path}
otequiv0
]
as a polynomial in the augmented length-two code.

C02's length-two hypersurface-avoidance theorem applies before theta extraction and deletes
[
Delta_{11}^{m path}=0
]
with only subpower local conflict cost.

Every retained arm then has
[
J_{11}
e0,
]
hence finite exact five-jet fibre.

### Exceptional boundary parameters

The common boundary / outer physical parameters lie on one fixed proper bounded-degree algebraic carrier (16).

This is a new lower-dimensional arithmetic branch and must be paid or classified separately; it must **not** be called generic five-jet rank drop.

---

## 7. Consequence for the high-center five-root route

The supplier branch currently states

[
	ext{high center load}
Longrightarrow
	ext{five-jet rainbow}
quad	ext{or}quad
J_{11}=J_{14}=0.
]

The present audit sharpens this on the genuine shortest theta:

[
oxed{
	ext{generic physical boundary}
Longrightarrow
	ext{the rank-drop branch can be pre-deleted}.
}
	ag{17}
]

Hence an exponent-relevant high-center obstruction must first force the fixed outer/common-boundary parameters into the proper exceptional carrier (16).

This is substantially narrower than an arbitrary codimension-two subset of four-dimensional shape space.

---

## 8. What is not yet proved

This note does **not** prove that the exceptional boundary carrier (16) is empty or already paid.

The (p=47) witness proves generic nonidentity, not uniform nonidentity for every fixed outer pair and every common boundary.

Therefore the remaining exact task is:

> classify/pay the boundary-parameter specializations for which
> [
> Delta_{11}^{m path}(cdot;X_1,D,Q)equiv0.
> ]

Possible endpoints are:

1. repeated/root-collision or derivative-zero lanes already removed;
2. a bounded-degree two-outer characteristic-zero carrier;
3. a modular carrier requiring the cross-prime exactification machinery;
4. a genuinely new exceptional family.

Ambient codimension alone is no longer the right object.

---

## 9. Verifier verdict

**PROVED**

- the genuine shortest-theta decoder is not contained in the five-jet critical ideal;
- this remains true under every forward/reverse edge-orientation convention;
- generically in the boundary parameters, one nonzero bounded-degree code polynomial detects all (J_{11})-critical branches and can be legally pre-deleted.

**LIVE**

- the proper exceptional boundary/outer parameter carrier where that code polynomial specializes identically to zero.

No scalar-eighth closure is claimed.
