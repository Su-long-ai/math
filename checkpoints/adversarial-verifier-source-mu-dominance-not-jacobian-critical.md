# Adversarial verifier — source-mu dominance is not equivalent to the B09 principal Jacobian critical carrier

**Audited main integration:** `bc47c31ee17b80e7d5726a52ca5b7026095fbdd7` and `35f76bacc118113047684afa875e09c30fde305f`.

**Status:** terminology/logic correction.  The surviving source-(mu)-dominating double-principal branch is **not** equivalent to a characteristic-zero Jacobian rank-drop branch of the two principal equations.

Main's own genuine hollow (p=41) regression gives a regular counterexample to that equivalence.

---

## 1. The two notions are different

Let
[
F=(F_1,F_2,F_3)
]
be the common-increment incidence equations, let
[
H=(H_1,H_2)
]
be the two crossed literal B09 principal equations, and let
[
M=(M_1,M_2)
]
be the crossed source-horizontal (mu)-coordinates.

There are two distinct conditions.

### Principal Jacobian criticality

The principal equations fail to cut two independent directions:
[
operatorname{rank}d(F,H)<5.
]

This is the genuine H-Jacobian critical carrier.

### Source-mu projection dominance

On the regular double-principal locus, the map
[
M:{F=0,H_1=H_2=1}	omathbb A^2
]
has rank two.

Equivalently,
[
operatorname{rank}d(F,H,M)=7
]
while
[
operatorname{rank}d(F,H)=5.
]

This is a **regular projection property**, not a rank drop.

---

## 2. Genuine hollow counterexample to the claimed equivalence

Use main's exact fixture
[
P(X)=X^3-X,qquad p=41,qquad t_0=1230.
]

It has:

- twelve distinct integer roots;
- the full hollow block-pool condition;
- both crossed holonomies principal.

The committed regression proves
[
oxed{operatorname{rank}dF=3,}
]
[
oxed{operatorname{rank}d(F,H)=5,}
]
and
[
oxed{operatorname{rank}d(F,H,M)=7.}
]

Therefore this point is simultaneously

1. **not** on the principal Jacobian rank-drop carrier; and
2. on a locally source-(mu)-dominant double-principal component.

So the implication
[
oxed{
	ext{source-}mu	ext{ dominating}
Longrightarrow
	ext{principal Jacobian critical}
}
]
is false.

---

## 3. Correct C4 fork

The short principal branch now has at least three logically separate pieces:

1. **non-dominating regular components:** source-(mu) image dimension (le1), paid by the (O(p)) label count and physical finite fibres;
2. **dominating regular components:** (dH) has full rank two and the source-(mu) projection also has rank two; this is genuinely live;
3. **principal-critical components:** (dH) drops rank, forming a proper characteristic-zero critical carrier.

Only item 3 is the B09 Jacobian/rank-drop carrier.

Item 2 cannot be relabelled as item 3.

---

## 4. Consequence for the handoff

The phrase

> “components where the two principal equations fail to cut the ((M_1,M_2)) plane, equivalently the explicit characteristic-zero B09 Jacobian/rank-drop carrier”

must be read as false.

The corrected live P0-A is:

[
oxed{
	ext{regular source-}mu	ext{-dominating branch}
quad+quad
	ext{principal-critical branch}.
}
]

The first needs sparse/integer/hollow/curved counting; the second may be attacked by the characteristic-zero Jacobian selector.

No further generic H-Jacobian calculation can remove the regular dominating branch.
