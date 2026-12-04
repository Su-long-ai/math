# Adversarial verifier — one hole coordinate plus the exact derivative word has subpower physical necklace fibre

**Status:** proved a bounded-completion bridge from the literal hole Hilbert coordinate to the full long private-necklace state.

This is the natural companion to
`adversarial-verifier-hole-projection-kills-principal.md`.

For a fixed hard scalar (t), fixed cyclic hole-derivative word
[
oldsymboldelta
=
(delta_0,ldots,delta_{ell-1}),
qquad
sum_idelta_i=0,
]
and one specified off-cycle hole coordinate (c_i), there are only
[
M^{o(1)}
]
actual private normalized necklace codes.

Thus the current long-branch placement obstruction is not completion multiplicity inside a derivative-word block. It is the synthesis across many derivative-word blocks.

---

## 1. Cross-anchor state and hole derivative

Use the true root rosters
[
X_i=P(a_i),
qquad
Y_i=P(b_i).
]

Define the genuine cross-anchor state
[
s_i
=
X_{i+1}-Y_{i-1}.
	ag{1}
]

The missing corner is
[
eta_i
=
t-s_i.
	ag{2}
]

The exact cyclic hole derivative is
[
delta_i
=
eta_i-eta_{i+1}.
]

Hence
[
oxed{
delta_i
=
s_{i+1}-s_i.
}
	ag{3}
]

No modular reduction is present.

---

## 2. One hole coordinate fixes one state value

Fix one turn index (i_0) and its actual missing coordinate
[
c=eta_{i_0}=t-s_{i_0}.
]

At fixed (t),
[
oxed{
s_{i_0}=t-c.
}
	ag{4}
]

Because the complete derivative word is known, (3) then determines every other state:
[
oxed{
s_j
=
s_{i_0}
+
sum_{a=i_0}^{j-1}delta_a
}
	ag{5}
]
with cyclic indexing.

So
[
(t,oldsymboldelta,c)
]
fixes the entire numerical cross-anchor state word.

---

## 3. Every state has only subpower true root-pair lifts

On the private branch every
[
s_j
e0.
]

The nonzero cubic-difference divisor theorem gives
[
oxed{
r(s_j)le L=M^{o(1)}.
}
	ag{6}
]

An actual lift of the state word chooses, for every (j),
[
(a_{j+1},b_{j-1})
]
with
[
P(a_{j+1})-P(b_{j-1})=s_j.
]

There are at most
[
prod_jr(s_j)
le
L^ell
=
oxed{M^{o(1)}}
	ag{7}
]
such lists for fixed bounded (ell).

---

## 4. The state-pair list is the full pair of rosters

As (j) runs cyclically:

- (a_{j+1}) runs through every (X)-shore root once;
- (b_{j-1}) runs through every (Y)-shore root once.

Therefore a choice in (7) determines both complete ordered root rosters.

At fixed (t), the rosters determine
[
h_j=X_j-X_0,
qquad
g_j=Y_j-Y_0,
qquad
z=t-X_0+Y_0,
]
hence the entire normalized score code.

All cycle-edge, privacy and full-hole conditions only delete candidates.

Thus
[
oxed{
(t,oldsymboldelta,c)
Longrightarrow
M^{o(1)}
	ext{ private normalized codes}.
}
	ag{8}
]

---

## 5. Operator interpretation

Let the refined hole state space have basis
[
|oldsymboldelta,cangle.
]

Choose one fixed off-cycle role (i_0) for all codes of the bounded length.

The physical completion incidence
[
J:
(oldsymboldelta,c)
mapsto
{	ext{actual private necklace states}}
]
has row and column multiplicity (M^{o(1)}), after the usual canonical role/orientation refinement.

Therefore
[
oxed{
|J|_{2	o2}
le
M^{o(1)}.
}
	ag{9}
]

The hole coordinate is still a literal full-original hole, so the scalar principal vector vanishes on every such state.

Thus each fixed derivative-word block now has both:

1. a positive principal-free scalar coordinate;
2. bounded physical completion into the true long necklace.

---

## 6. What remains

The unresolved branch can be stated cleanly:

> many exact derivative words (oldsymboldelta) may contribute to the same hard scalar source.

Inside one word there is no copy/fibre loss.

The remaining task is to compose the subsequent full-label / local B09 operator across the derivative-word blocks without an (L^1) union loss.

This is the same broad-label synthesis issue already isolated independently by the local-triangle/full-transition word analysis.

So the long branch has been reduced to a **broad exact-word operator problem**, with both the scalar principal direction and the physical completion multiplicity already paid.
