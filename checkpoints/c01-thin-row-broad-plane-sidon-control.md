# C01 checkpoint — thin original rows and two broad pair-score planes are physically compatible

**Status: PROVED control family / no-go for any purely positive row-size closure of the four-state remainder. Scalar eighth remains OPEN.**

The current four-state MPSS transfer closes every dyadic score-plane pair except the corner
[
GG' < J^{3/13},
]
where (G,G') are the original A01 score-row populations and (Hge J) are the two alternate pair-score-plane occupancies.

A tempting shortcut would be to prove that two broad alternate score planes force at least one original row population to be large.

That statement is false even on an actual critical pure-cubic first-prime core.

There are arbitrarily large physical score sets (S=P(A)subsetmathbf F_p) with
[
oxed{max_{g
e0}N_g=O(1)}
	ag{1}
]
but with two distinct pair-score values (C
e D) satisfying
[
oxed{d_C,d_Dasymp |S|.}
	ag{2}
]
Here
[
N_g=#{(a,a-g)in S^2},
qquad
d_C=#{(a,b)in S^2:a+b=C}.
]

Because the A01 pair code ((C,Phi)) has fibre at most six, the corresponding two potential sets also have cardinality (asymp n).

Thus the exact residual regime
[
G,G'=O(1),qquad H,Jasymp n
]
is physically realizable at (pasymp n^2). The factor (J^{6/13}) left by the positive MPSS envelope cannot be removed by another positive row-population inequality.

The remaining theorem must use the signed nonprincipal Mellin mode, the negative rank-one correction, or another genuinely nonseparable physical phase.

---

## 1. Sidon score core

Let (Bsubsetmathbf Z) be a Sidon set of size (m) contained in an interval of length (O(m^2)). This is the same classical input already used in the A01 static row-kernel sharpness construction.

Choose two integer shifts (R,T), separated by a sufficiently large fixed multiple of the diameter of (B), and put
[
S=Bcup(R-B)cup(T-B).
	ag{3}
]

Choose a prime
[
pequiv2pmod3,qquad pasymp m^2
]
large enough that all three blocks and all their pairwise differences embed without modular wraparound.

Then
[
|S|=3m+O(1)=:n.
]

Because the cube map is a permutation of (mathbf F_p), the score set (S) is realized by an actual pure-cubic root core
[
A={xinmathbf F_p:x^3in S}.
]
Taking standard representatives places it in the critical-height regime (Masymp pasymp n^2).

---

## 2. Every nonzero original score row has bounded population

Each block in (3) has the form
[
epsilon B+ho,qquad epsilonin{pm1}.
]

Fix two block types and a nonzero difference (g). A representation
[
(epsilon b+ho)-(epsilon'b'+ho')=g
]
reduces, after subtracting the fixed shift, to either a prescribed difference (b-b') or a prescribed sum (b+b'), up to sign.

The Sidon property gives (O(1)) ordered solutions in either case. There are only nine ordered block pairs. Therefore
[
oxed{
N_g=|Scap(S+g)|le C_0
}
	ag{4}
]
for every (g
e0), with an absolute (C_0).

Hence every nonzero A01 conditional row lies in a constant dyadic row bin:
[
G,G'=O(1).
]

---

## 3. Two distinct broad pair-score planes

For every (bin B),
[
b+(R-b)=R.
]
Both ordered orientations occur, so
[
d_Rge2m-O(1).
]

Likewise
[
b+(T-b)=T
]
gives
[
d_Tge2m-O(1).
]

Since (R
e T),
[
oxed{
d_R,d_Tasymp n.
}
	ag{5}
]

Thus two distinct alternate score planes are simultaneously broad while all original difference rows remain bounded. The switching difference (	au=T-R) is nonzero.

---

## 4. The potential coordinates are broad as well

On the A01 injective first-prime core, the ordered pair code
[
Ulongmapsto(T(U),Phi(U))
]
has fibre at most six.

Therefore the (d_Rasymp n) ordered pair representations of (R) occupy at least (d_R/6asymp n) distinct potential values. The same holds for (T).

If
[
S_R^Phi={Phi(U):T(U)=R},
qquad
S_T^Phi={Phi(U):T(U)=T},
]
then
[
oxed{
|S_R^Phi|,|S_T^Phi|asymp n.
}
	ag{6}
]

Thus the MPSS parameters really can satisfy (H,Jasymp n) in the same physical example for which (G,G'=O(1)).

---

## 5. The conditional state support is genuinely dense in the two planes

Take two ordered pair vertices (U,V) with the same pair score (R). Their first score coordinates differ by some row color (g), and equality of pair scores forces the second coordinates to differ by the opposite row color.

Therefore, except for the exact diagonal (U=V), every ordered pair
[
(U,V)inmathcal P_R	imesmathcal P_R
]
is an actual A01 conditional state in a nonzero score row.

By (4), its genuine positive base weight is
[
lambda_{U,V}=rac1{n^2N_g}asymprac1{n^2}
	ag{7}
]
up to an absolute factor.

The same statement holds in the (T)-plane.

Hence the broad Cartesian envelopes used in the positive four-state MPSS argument are not artifacts of forgetting huge row populations: in this control family the physical conditional measure itself is already constant-factor comparable to a dense product measure on two broad pair-score planes.

No power saving can be extracted merely from the reciprocal row weights.

---

## 6. Exact signed object left after the positive envelope

Let (X=S_R^Phi), (Y=S_T^Phi). In the ideal equal-weight Cartesian model, for a nonprincipal multiplicative character (chi),
[
sum_{substack{A,Bin X\A',B'in Y}}
chi((A'-A)(B'-B))
=
left(
sum_{Ain X, A'in Y}
chi(A'-A)
ight)^2.
	ag{8}
]

Thus the centered nonprincipal four-state energy is the mixed Paley fourth moment
[
oxed{
rac1{p-1}sum_{chi
e1}
left|
sum_{Ain X, A'in Y}chi(A'-A)
ight|^4.
}
	ag{9}
]

The genuine row weights in the Sidon control family only distort the individual state weights by an absolute factor. They do not contribute a polynomial small parameter.

Equation (9) is therefore the correct analytic core of the live thin-row/broad-plane remainder.

The negative rank-one term in A01's exact dual-hyperbola Gram removes the principal coherent mode; it does not remove the nonprincipal moment (9).

---

## 7. Consequence for C01

The support four-state product-of-differences theorem gives, on the broadest planes,
[
n^{-2+o(1)}rac{J^{6/13}}{(GG')^2}.
]

This checkpoint proves that the adverse parameter regime
[
G,G'=O(1),qquad Jasymp n
]
cannot be dismissed by physical row counting.

Therefore the remaining (n^{6/13}) loss is genuinely signed/harmonic.

A valid C01 successor must improve (9) for the **actual cubic pair-potential sets**, or retain another already-present nonseparable physical phase before the positive MPSS majorization.

Do not spend another pass on forcing (G) or (G') large from broad (d_C,d_D), another fixed-code fibre, or another positive row Schur estimate. Those mechanisms are sharp on the control family above.

No global STATUS.md or HANDOFF.md edit is made.
