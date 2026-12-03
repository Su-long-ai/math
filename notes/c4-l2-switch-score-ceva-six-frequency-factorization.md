# C4 / ℓ=2: exact six-frequency factorization of the switch-weighted score--Ceva count

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact Fourier separation of the three switch weights and the three exact score closures. The principal (PGL_2) Ceva mode is fifth-scale automatically. The only remaining tangent-Ceva term is one explicit centered score--label Fourier contraction.

Continue from
`c4-l2-pgl2-ceva-involution-spectrum.md` and
`c4-l2-switches-read-ceva-base-score.md`.

The previous checkpoint identified the missing score direction (h), and
showed that bare label mixing after summing (h) is normalization-sharp.
This note keeps the switch weights before that sum.

The outcome is exact: after introducing three switch frequencies and three
score-closure frequencies, all six physical edge states separate into a
**star triple** and a **companion triple**.  Their only remaining coupling is
the finite-field Ceva adjacency on the three Cayley labels.

Thus the unresolved positive theorem is now a single centered
(PGL_2	imesmathbb T^6) contraction.

---

## 1. Role-separated edge states

Fix the twelve root roles from the proper-C4 role separation.

For each oriented physical edge (ij), let
[
e_{ij}=(x_{ij},y_{ij})
]
be an actual ordered root pair in its two designated role classes.

Write
[
d_{ij}=P(y_{ij})-P(x_{ij})
e0,
qquad
phi_{ij}=P(x_{ij}),
qquad
Z_{ij}=Z(x_{ij},y_{ij})pmod p.
	ag{1}
]

The three star edges are
[
01,quad02,quad03,
]
and the three companion edges are
[
12,quad13,quad23.
]

The exact score-gradient closure is
[
d_{12}=d_{02}-d_{01},
]
[
d_{13}=d_{03}-d_{01},
]
[
d_{23}=d_{03}-d_{02}.
	ag{2}
]

The three genuine switched levels are
[
oxed{
t_0=d_{02}+phi_{01}-phi_{23},
}
	ag{3}
]
[
oxed{
t_1=d_{01}+phi_{02}-phi_{13},
}
	ag{4}
]
[
oxed{
t_2=d_{01}+phi_{03}-phi_{12}.
}
	ag{5}
]

These are the same formulas (t_i=h+alpha_i) in edge-state coordinates.

---

## 2. Arbitrary switch weights

Let
[
W_0,W_1,W_2:mathbb Z	omathbb C
]
be finitely supported scalar weights.

Define their torus Fourier transforms by
[
widehat W_i(alpha)
=
sum_{tinmathbb Z}W_i(t)e(alpha t),
qquad
e(u)=e^{2pi i u}.
	ag{6}
]
Then
[
W_i(t)
=
int_{mathbb T}
widehat W_i(alpha)e(-alpha t),dalpha.
	ag{7}
]

The hard-dyad indicators, smooth majorants, or the positive majorants
(R_t/U) may all be inserted here.

---

## 3. Three exact score-closure frequencies

Write the three Kronecker deltas in (2) as
[
1_{d_{12}-d_{02}+d_{01}=0}
=
int_{mathbb T}
e!left(
eta_{12}(d_{12}-d_{02}+d_{01})
ight)deta_{12},
	ag{8}
]
and analogously for (13,23).

Let
[
alpha=(alpha_0,alpha_1,alpha_2),
qquad
eta=(eta_{12},eta_{13},eta_{23}).
]

Insert (3)--(8) into the weighted six-edge count.

---

## 4. Exact star-edge phases

After collecting coefficients, the star edge (01) carries the phase
[
e!left(
-alpha_0phi_{01}
+
	heta_{01}d_{01}
ight),
]
where
[
oxed{
	heta_{01}
=
-alpha_1-alpha_2+eta_{12}+eta_{13}.
}
	ag{9}
]

The star edge (02) carries
[
e!left(
-alpha_1phi_{02}
+
	heta_{02}d_{02}
ight),
]
with
[
oxed{
	heta_{02}
=
-alpha_0-eta_{12}+eta_{23}.
}
	ag{10}
]

The star edge (03) carries
[
e!left(
-alpha_2phi_{03}
+
	heta_{03}d_{03}
ight),
]
with
[
oxed{
	heta_{03}
=
-eta_{13}-eta_{23}.
}
	ag{11}
]

For a Cayley label (Ainmathbf P^1(mathbf F_p)), define
[
f_{01}^{alpha,eta}(A)
=
sum_{substack{einmathscr E_{01}\Z_e=A}}
e(-alpha_0phi_e+	heta_{01}d_e),
	ag{12}
]
and similarly (f_{02},f_{03}).

Put
[
oxed{
F_{alpha,eta}(A,B,C)
=
f_{01}(A)f_{02}(B)f_{03}(C),
}
	ag{13}
]
restricted to ordered distinct label triples when applying the genuine Ceva
graph.

---

## 5. Exact companion-edge phases

The companion edge (12) carries
[
e(alpha_2phi_{12}+eta_{12}d_{12}),
	ag{14}
]
the edge (13) carries
[
e(alpha_1phi_{13}+eta_{13}d_{13}),
	ag{15}
]
and the edge (23) carries
[
e(alpha_0phi_{23}+eta_{23}d_{23}).
	ag{16}
]

Define
[
g_{12}^{alpha,eta}(X)
=
sum_{substack{einmathscr E_{12}\Z_e=X}}
e(alpha_2phi_e+eta_{12}d_e),
	ag{17}
]
and analogously (g_{13},g_{23}).

Put
[
oxed{
G_{alpha,eta}(X,Y,Z)
=
g_{12}(X)g_{13}(Y)g_{23}(Z).
}
	ag{18}
]

The reversed orientation convention for the (13) triangle-operator slot
can be absorbed by replacing the corresponding edge state by its physical
reversal; the score sign and Cayley label behave exactly as in the previous
operator checkpoint.

---

## 6. Exact score--Ceva factorization

Let
[
mathcal A_{m Ceva}
]
be the genuine ordered-distinct triple adjacency operator from the
(PGL_2) checkpoint.

Let
[
N(W_0,W_1,W_2)
]
be the role-separated, modularly clean physical six-edge count satisfying
the exact score closure (2), the genuine Ceva relation, and carrying weight
[
W_0(t_0)W_1(t_1)W_2(t_2).
]

Then the preceding Fourier expansion gives the exact identity
[
oxed{
egin{aligned}
N(W_0,W_1,W_2)
&=
int_{mathbb T^6}
widehat W_0(alpha_0)
widehat W_1(alpha_1)
widehat W_2(alpha_2)\
&qquadqquadcdot
leftlangle
F_{alpha,eta},
mathcal A_{m Ceva}
G_{alpha,eta}
ightangle
,dalpha,deta.
end{aligned}
}
	ag{19}
]

All characteristic-zero score equations and all three actual switches have
been used.  There is no independent scalar or answer-selected prime.

Any hollow, private, rooted-book, hard-level, or other positive mask can be
retained on the left.  Dropping a mask before (19) is allowed only when it is
done positively; tuple-dependent masks generally destroy the product
factorization on the right.

---

## 7. Split the (PGL_2) operator into principal and centered parts

The (PGL_2) theorem gives
[
mathcal A_{m Ceva}
=
delta_p,mathbf 1otimesmathbf 1
+
mathcal A_{m Ceva}^{circ},
	ag{20}
]
where
[
delta_p=rac{p}{p^2-1}asymp p^{-1},
]
and
[
oxed{
|mathcal A_{m Ceva}^{circ}|_{2	o2}le p.
}
	ag{21}
]

Accordingly,
[
N=N_{m princ}+N_{m cent}.
	ag{22}
]

---

## 8. The principal mode is automatically fifth-scale

In the principal term, (19) contains
[
delta_p
left(sum_{A,B,C}F_{alpha,eta}(A,B,C)ight)
overline{
left(sum_{X,Y,Z}G_{alpha,eta}(X,Y,Z)ight)
}.
]

Undoing the six Fourier integrals gives exactly
[
oxed{
N_{m princ}
=
delta_p
N_{m score}(W_0,W_1,W_2),
}
	ag{23}
]
where (N_{m score}) is the same weighted role-separated exact
score-gradient six-edge count with the Ceva condition omitted.

If
[
|W_i|le1,
]
choose the three star ordered root pairs freely, at cost at most
[
n^6.
]
Each of the three nonzero exact companion score rows has only
(M^{o(1)}) physical root-pair lifts.

Hence
[
N_{m score}
le
M^{o(1)}n^6.
	ag{24}
]

At the common measuring prime
[
pasymp n,
]
(23)--(24) give
[
oxed{
|N_{m princ}|
le
M^{o(1)}n^5.
}
	ag{25}
]

Thus the trivial representation of the Ceva graph is completely paid.

This is independent of any cancellation in the switch weights.

---

## 9. The one remaining centered contraction

The whole unresolved tangent-Ceva term is now
[
oxed{
egin{aligned}
N_{m cent}
&=
int_{mathbb T^6}
widehat W_0(alpha_0)
widehat W_1(alpha_1)
widehat W_2(alpha_2)\
&qquadqquadcdot
leftlangle
F_{alpha,eta},
mathcal A_{m Ceva}^{circ}
G_{alpha,eta}
ightangle
,dalpha,deta.
end{aligned}
}
	ag{26}
]

A pointwise use of (21),
[
|langle F,mathcal A^circ Gangle|
le
p|F|_2|G|_2,
	ag{27}
]
followed by an (L^1) bound on the three Fourier transforms of hard-dyad
indicators is not the desired proof.  It discards exactly the common-score
direction isolated in the previous checkpoint.

The live theorem must exploit the six-frequency structure in (9)--(18)
before taking absolute values.

---

## 10. The rank defect in the star score frequencies is exactly the forgotten base

For fixed (alpha), the dependence of
[
(	heta_{01},	heta_{02},	heta_{03})
]
on (eta) has coefficient matrix
[
egin{pmatrix}
1&1&0\
-1&0&1\
0&-1&-1
end{pmatrix},
	ag{28}
]
which has rank two.

The missing direction is
[
(1,1,1),
]
the common additive shift of all three star scores.

This is precisely the score base
[
(h,h+r,h+s)mapsto h
]
that the star-to-companion difference map forgets.

The (alpha_i) terms in (9)--(11), originating from the actual switch
weights, are the only extra frequencies coupled to that null direction.

So the Fourier factorization reproduces, algebraically, the earlier
normalization diagnosis:
[
oxed{
	ext{the three switch frequencies are exactly what can see the missing
common score mode.}
}
	ag{29}
]

---

## 11. Positive scalar-majorant specialization

On the switch-closed minimal bad core,
[
1_{{R_tge U}}
le
rac{R_t}{U}.
	ag{30}
]

For the original scalar autocorrelation,
[
R_t
=
int_{mathbb T}
|S(alpha)|^4e(-alpha t),dalpha,
qquad
S(alpha)=sum_{xin A}e(alpha P(x)),
	ag{31}
]
up to the fixed bounded score multiplicities.

Thus choosing
[
W_i(t)=rac{R_t}{U}
]
replaces the three switch Fourier factors in (19) by the nonnegative
densities
[
oxed{
widehat W_i(alpha)
=
rac{|S(alpha)|^4}{U}.
}
	ag{32}
]

This avoids any Fourier-(L^1) cost for a sharp hard-level indicator.

Consequently a sufficient positive theorem for the switch-closed core is the
centered estimate
[
oxed{
rac1{U^3}
int_{mathbb T^6}
prod_{i=0}^2|S(alpha_i)|^4
,
leftlangle
F_{alpha,eta},
mathcal A_{m Ceva}^{circ}
G_{alpha,eta}
ightangle
,dalpha,deta
ll
M^{o(1)}nU^2.
}
	ag{33}
]

The exact preferred normalization may be sharpened by using
(R_{t_0}asymp U) rather than merely (R_{t_0}ge U), but (33) is already
a legal sufficient target.

Equation (33), not another finite-field incidence estimate, is now the
precise tangent-Ceva P0.

---

## 12. Scope

This note does not prove (33).

It proves:

1. exact separation of all six edge states;
2. exact retention of the three switch weights;
3. exact retention of the three score closures;
4. complete removal of the principal (PGL_2) mode at fifth scale;
5. identification of one centered mixed score--label contraction as the
   entire remaining tangent-Ceva problem.

The parallel switch-grid critical branch remains governed by the
Klein-Fourier mode-alignment / holonomy split.

**Main scalar theorem remains OPEN.**
