# C4 / ℓ=2: role-separated proper Cayley triangle operators

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact role-separated operator reduction. The genuine tangent-Ceva lane is reduced to a square-root norm bound for one six-distinct exact-score Kummer kernel; shared-root transition artefacts are eliminated at constant cost.

The triangle operator in
`c4-l2-cayley-ceva-triangle-operator.md`
was first written on one common ordered-pair state space.  That form is useful
for the Hermitian trace identity, but it also contains transition triples in
which two of the six local roots coincide.  Some opposite-orientation overlap
patterns can have large raw row degree and are irrelevant to the actual
twelve-root hollow carrier.

There is no reason to pay them.

The private (C_4) already has twelve pairwise distinct selected root slots.
A fixed random role-colouring of the physical root set separates those slots
at constant cost.  After this recut, the genuine Ceva count is a trace of
**three rectangular proper kernels**, each of which only sees six mutually
distinct root roles.

This gives the cleanest exact P0.

---

## 1. Twelve physical root roles

Use the six oriented physical edges
[
01,02,03,12,13,23.
]
Each edge has an ordered negative/positive root slot
[
e^- ,e^+,
qquad
d_e=P(e^+)-P(e^-).
]

Thus a twelve-root hollow lift has the twelve distinct slots
[
01^pm,02^pm,03^pm,12^pm,13^pm,23^pm.
	ag{1}
]

Independently colour every root of (A) uniformly by one of twelve colours,
one colour assigned to each slot in (1).  Retain a hollow object only if the
root occupying every slot has its designated colour.

Because the twelve selected roots are pairwise distinct, every object
survives with probability
[
12^{-12}.
	ag{2}
]
(Using a random equipartition only changes the fixed constant.)

Therefore for any family (mathcal F) of hollow objects there exists a
role-colouring retaining at least
[
12^{-12}|mathcal F|.
	ag{3}
]

Consequently a uniform bound for every fixed role-colouring implies the same
bound for the original family up to an absolute constant.

No arithmetic condition is changed by this recut.

---

## 2. Edge-position state spaces

For a fixed colouring let
[
mathscr E_{ij}
subset A_{ij^-}	imes A_{ij^+}
]
be the actual ordered root pairs in the two designated role classes, with
nonzero exact integer score
[
d_e=P(e^+)-P(e^-).
]

For the third kernel it is convenient to use the reversed (13) state
[
mathscr E_{31}:={e^*:einmathscr E_{13}}.
]
Then
[
d_{e^*}=-d_e,
qquad
Z_{e^*}=Z_e.
	ag{4}
]

Every exact nonzero score row in every role space remains divisor-thin:
[
#{einmathscr E_{ij}:d_e=d}
le M^{o(1)}.
	ag{5}
]

---

## 3. Three six-distinct Kummer kernels

At a fixed split measuring prime and for a multiplicative character (chi),
define
[
K^{012}_chi:
ell^2(mathscr E_{02})	oell^2(mathscr E_{01})
]
by
[
oxed{
K^{012}_chi(e_{01},e_{02})
=
sum_{substack{e_{12}inmathscr E_{12}\
d_{12}=d_{02}-d_{01}}}
chi!left(
rac{Z_{12}-Z_{02}}{Z_{12}-Z_{01}}
ight).
}
	ag{6}
]

Similarly,
[
oxed{
K^{023}_chi(e_{02},e_{03})
=
sum_{substack{e_{23}inmathscr E_{23}\
d_{23}=d_{03}-d_{02}}}
chi!left(
rac{Z_{23}-Z_{03}}{Z_{23}-Z_{02}}
ight),
}
	ag{7}
]
and, using the reversed (13) state,
[
oxed{
K^{031}_chi(e_{03},e_{01})
=
sum_{substack{e_{31}inmathscr E_{31}\
d_{31}=d_{01}-d_{03}}}
chi!left(
rac{Z_{31}-Z_{01}}{Z_{31}-Z_{03}}
ight).
}
	ag{8}
]

Because the six slots involved in each kernel have six different colour
classes, **every summand is automatically a six-distinct-root transition**.

There is no shared-root sector in (6)--(8).

The exact integer score relation is retained in every kernel.

---

## 4. Exact trace product

Expand
[
operatorname{tr}
left(
K^{012}_chi
K^{023}_chi
K^{031}_chi
ight).
	ag{9}
]

The three star states are (01,02,03).  Equations (6)--(8) choose exactly
the physical companion states (12,23), and the reversed (13).  Since
(Z_{31}=Z_{13}), the product of the three character weights is
[
chi!left(
rac{(Z_{12}-Z_{02})(Z_{13}-Z_{01})(Z_{23}-Z_{03})}
     {(Z_{12}-Z_{01})(Z_{13}-Z_{03})(Z_{23}-Z_{02})}
ight).
	ag{10}
]

Hence
[
oxed{
operatorname{tr}
(K^{012}_chi K^{023}_chi K^{031}_chi)
=
sum_{	ext{role-separated score-gradient }K_4}
chi(mathcal R_{m Ceva}).
}
	ag{11}
]

Every retained hollow (C_4) is one of the terms on the right.  The trace
may contain additional role-separated nonhollow states; these only enlarge
the unweighted ambient family and are legitimate for an upper after
character orthogonality.

---

## 5. Hilbert--Schmidt scale

Each matrix has at most (n^2) row states and (n^2) column states.
By the exact score-row divisor bound, each entry is (M^{o(1)}).
Therefore
[
oxed{
|K^{ijk}_chi|_{HS}
le M^{o(1)}n^2.
}
	ag{12}
]

For any three compatible rectangular matrices,
[
|operatorname{tr}(ABC)|
le
|A|_{2	o2}|B|_{HS}|C|_{HS}.
	ag{13}
]

Thus it is enough to obtain a square-root bound on **one** of the three
proper kernels:
[
oxed{
|K^{012}_chi|_{2	o2}
le M^{o(1)}n
qquad(chi
e1),
}
	ag{14}
]
uniformly in the six role subsets.  By symmetry the edge positions are
interchangeable.

Then (12)--(14) give
[
|operatorname{tr}
(K^{012}_chi K^{023}_chi K^{031}_chi)|
le M^{o(1)}n^5.
	ag{15}
]

The principal-character and measuring-prime arguments from the preceding
checkpoint are unchanged.

---

## 6. Why this is the correct theorem to prove

The common-state Hermitian kernel was convenient but included algebraic
transition triples that the actual hollow carrier never uses.

The role-separated theorem (14):

- contains exactly six distinct physical roots per local transition;
- allows arbitrary six fixed root subsets;
- retains the exact characteristic-zero score transport;
- retains the nonseparable Kummer cross-ratio;
- asks only for square root of the (n^2)-scale state-space size.

It therefore matches the existing reverse-mixed / sparse-Kummer technology
much more closely than an operator polluted by root-overlap diagonals.

A proof of (14) closes the genuine all-nonzero tangent-Ceva branch at fifth
scale after the already-proved character detector and role recut.

A counterexample to (14) must be a **real cubic, six-role, six-distinct**
counterexample; shared-root line-graph eigenvectors do not count.

---

## 7. Relation to the unified Cayley grid

The same twelve role classes are exactly the twelve entries of the current
(4	imes3) Cayley incidence grid.

Thus this recut is compatible with the parallel switch-critical determinant
[
detegin{pmatrix}mathscr L(zeta)\
                    mathscr L(zeta^{-1})
    end{pmatrix}=0.
]

No second role system is introduced.

The two critical mechanisms can therefore continue to be studied on one
role-separated Cayley grid.

**Main scalar theorem remains OPEN.**
