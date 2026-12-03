# C4 / ℓ=2: the three switched levels read exactly the forgotten base-score direction

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact affine switch/base formulas and a normalization no-go for bare label-expander mixing. The remaining target is a switch-weighted score--Ceva transfer.

Continue from
`c4-l2-pgl2-ceva-involution-spectrum.md`.

The exact score--Cayley normal form of one physical (K_4) is
[
(h,A),quad(h+r,B),quad(h+s,C),
quad(r,X),quad(s,Y),quad(s-r,Z).
	ag{1}
]
The passage from the star score triple
[
(h,h+r,h+s)
]
to the companion score triple
[
(r,s,s-r)
]
forgets exactly the common diagonal direction (h).

This note shows that the three genuine positive rectangle switches recover
that direction in the strongest possible way: **each switched level is
(h) plus a base-free actual-root offset**.

So the missing startup coordinate is already present on the same twelve-root
object.  On the other hand, applying the (PGL_2) Ceva expander after
summing out the switched levels leaves the usual (h=h') (L^2) diagonal
and cannot by itself supply the final (n^{-1}).

---

## 1. Score coordinates

Normalize the four physical score positions by
[
v_0=0,
qquad
v_1=h,
qquad
v_2=h+r,
qquad
v_3=h+s.
	ag{2}
]

Then the six oriented physical score differences are
[
d_{01}=h,quad
d_{02}=h+r,quad
d_{03}=h+s,
]
[
d_{12}=r,quad
d_{13}=s,quad
d_{23}=s-r.
	ag{3}
]

This is exactly the score hexagon in the (PGL_2) checkpoint.

For each oriented edge (ij), let
[
(x_{ij},y_{ij})
]
be its selected actual ordered root pair, with the root at physical vertex
(i) denoted by (x_{ij}).  Its selected translate block is
[
b_{ij}=v_i-P(x_{ij})=v_j-P(y_{ij}).
	ag{4}
]

---

## 2. Exact affine formulas for all three switched levels

The three opposite-edge matchings give
[
t_0=b_{23}-b_{01},
qquad
t_1=b_{13}-b_{02},
qquad
t_2=b_{12}-b_{03}.
	ag{5}
]

Using (2)--(4),
[
oxed{
t_0
=
h+r+P(x_{01})-P(x_{23}),
}
	ag{6}
]
[
oxed{
t_1
=
h+P(x_{02})-P(x_{13}),
}
	ag{7}
]
[
oxed{
t_2
=
h+P(x_{03})-P(x_{12}).
}
	ag{8}
]

Thus, writing
[
alpha_0
=
r+P(x_{01})-P(x_{23}),
]
[
alpha_1
=
P(x_{02})-P(x_{13}),
qquad
alpha_2
=
P(x_{03})-P(x_{12}),
	ag{9}
]
one has the exact common-base form
[
oxed{
(t_0,t_1,t_2)
=
(h+alpha_0, h+alpha_1, h+alpha_2).
}
	ag{10}
]

The offsets (alpha_i) are genuine actual-root functions of the six
physical edge states.  They do not contain an extra free scalar.

In particular
[
t_i-t_j=alpha_i-alpha_j
	ag{11}
]
is independent of the forgotten common score translation (h).

---

## 3. The switched levels are not redundant with the companion score triple

The companion scores
[
(r,s,s-r)
]
determine all pairwise differences of the star scores but not (h).

Equations (6)--(8) show that once the actual six edge states are retained,
any one switched level recovers
[
h=t_i-alpha_i.
	ag{12}
]

Thus the positive three-switch atlas carries precisely the coordinate killed
by the linear score-difference map.

This is the correct interpretation of the switch data in the score--Ceva
problem: they are not merely three extra high scalar values; they are three
different physical readings of the **same missing base coordinate**.

---

## 4. Why bare (PGL_2) mixing still loses the startup factor

Let
[
w_d(Z)
]
be the number of actual role-separated ordered root pairs with exact score
(d) and Cayley label (Z).  On the regular chart a fixed ((d,Z)) has
(O_P(1)) lifts, while
[
sum_Z w_d(Z)le M^{o(1)}
]
for every fixed nonzero score (d).

For fixed ((r,s)), aggregate the star triples over the forgotten base:
[
F_{r,s}(A,B,C)
=
sum_h
w_h(A)w_{h+r}(B)w_{h+s}(C),
	ag{13}
]
and put
[
G_{r,s}(X,Y,Z)
=
w_r(X)w_s(Y)w_{s-r}(Z).
	ag{14}
]

The (PGL_2) Ceva mixing theorem gives
[
langle F_{r,s},mathcal A_{m Ceva}G_{r,s}angle
=
delta_p
Bigl(sum F_{r,s}Bigr)
Bigl(sum G_{r,s}Bigr)
+
O!left(
p|F_{r,s}|_2|G_{r,s}|_2
ight).
	ag{15}
]

The principal density
[
delta_pasymp p^{-1}
]
is the desired finite-field saving.

But the centered error contains an unavoidable diagonal in
[
|F_{r,s}|_2^2.
]

Indeed expanding (13),
[
|F_{r,s}|_2^2
=
sum_{h,h'}
prod_{starin{0,r,s}}
q(h+star,h'+star),
	ag{16}
]
where
[
q(a,b)=sum_Zw_a(Z)w_b(Z).
]

The terms (h=h') alone contribute
[
sum_h
left(sum_Zw_h(Z)^2ight)
left(sum_Zw_{h+r}(Z)^2ight)
left(sum_Zw_{h+s}(Z)^2ight),
	ag{17}
]
which is the ordinary positive same-base square mass.  There is no character
cancellation on this diagonal.

This is the score--Ceva version of the already-proved one-center startup
normalization floor: summing over (h) first and then using only a centered
label expander does not remove the final base direction.

Hence the (O(p)) nontrivial spectrum of the Ceva graph is **sharp but not
sufficient after the switch coordinates are discarded**.

---

## 5. The exact lawful successor

The switch-closed minimal bad core has
[
R_{t_0}asymp U,
qquad
R_{t_1},R_{t_2}ge U.
	ag{18}
]

By (10), these are three high original scalar weights sampled at
[
h+alpha_0,quad h+alpha_1,quad h+alpha_2
]
on the same exact six-edge state.

Therefore the next theorem must keep these weights **before** the (h)-sum
is collapsed.

A natural target is a switch-weighted centered Ceva inequality of the form
[
sum_{	ext{exact score hexagons}}
W_0(h+alpha_0)
W_1(h+alpha_1)
W_2(h+alpha_2)
,
1_{m Ceva}^{,m centered}
ll
M^{o(1)}	imes(	ext{fifth-scale normalization}),
	ag{19}
]
for the actual scalar weights or their dyadic indicators.

Equivalently, Fourier analysis in the common integer base (h) should be
performed **simultaneously** with the (PGL_2) label decomposition.

The three switches are exactly the data that can make the nonzero (h)
frequencies visible.

---

## 6. What is now ruled out

The following strategy cannot close the short branch:

1. forget ((t_0,t_1,t_2));
2. aggregate all bases (h);
3. apply the (PGL_2) Ceva expander only in the six labels;
4. estimate the remaining score sum positively.

Step 4 reintroduces the (h=h') diagonal and loses the missing (n).

A successful proof must be at least two-coordinate:
[
oxed{
	ext{common exact score base }h
quad+quad
	ext{Cayley/PGL}_2	ext{ label}.
}
]

This matches the current general-necklace warning that a one-center positive
startup is normalization-sharp.

---

## 7. Updated frontier

The genuine tangent-Ceva branch now has:

- finite-field label geometry: **fully solved** by the (PGL_2) involution
  expander;
- exact score map: star (	o) companion differences, with one-dimensional
  kernel (h);
- three positive switches: **exactly affine with coefficient one in (h)**;
- bare label-only aggregation: **proved insufficient** because of the
  same-base (L^2) diagonal.

So the highest-value positive theorem is now a
**switch-weighted score--Ceva transfer**, not another label incidence bound.

**Main scalar theorem remains OPEN.**
