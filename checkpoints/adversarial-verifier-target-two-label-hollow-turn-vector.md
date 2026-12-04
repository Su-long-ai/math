# Adversarial verifier — target-scale positive two-label hollow-turn vector via degree-normalized occurrence lifting

**Status:** proved a bounded-norm positive transfer from the principal-free hole pair-state source to the exact two-label hollow-turn state.

This resolves the reverse-copy problem without decorating one hole coordinate by every derivative word.

For one fixed hard scalar (t), the long private-necklace family forces at least
[
M^{-o(1)}d^2,
qquad d=U/n,
]
distinct actual cross-anchor pair states. Degree-normalizing the real local hollow-turn incidences gives an isometric lift to turn occurrences. Pushing those occurrences to the exact two-consecutive-full-label cell has only subpower fibre and, because all coefficients are nonnegative, does not reduce the (L^2) norm.

Thus the long branch has a target-scale **local** characteristic-zero Hilbert vector, with no whole-word state.

---

## 1. Occurring pair-state support is already (d^2)

Fix (t) and one length (2ell), (ellge3).

Let
[
mathscr C_t
]
be the genuine private normalized necklace codes at this scalar and put
[
N_t=|mathscr C_t|.
]

Let
[
mathcal Q_t^{m occ}
]
be the set of actual cross-anchor pair states
[
q_i=(a_{i+1},b_{i-1})
]
which occur in at least one code in (mathscr C_t).

Put
[
K_t=|mathcal Q_t^{m occ}|.
]

For one fixed code, its ordered cyclic list
[
(q_0,ldots,q_{ell-1})
]
contains both complete root rosters and, at fixed (t), determines the normalized code.

Therefore different codes cannot have the same ordered pair-state list.

Ignoring all compatibility, there are at most
[
K_t^ell
]
such lists, so
[
oxed{
N_tle K_t^ell.
}
	ag{1}
]

The induced extraction supplies
[
N_tge M^{-o(1)}d^{2ell}.
]

Hence
[
oxed{
K_tge M^{-o(1)}d^2.
}
	ag{2}
]

This is an **unweighted actual-root** support lower, stronger than merely knowing the score-hole support.

---

## 2. Actual hollow turns centered at one pair state

For
[
qinmathcal Q_t^{m occ},
]
let
[
mathcal T(q)
]
be the set of actual L-shaped three-edge hollow turns centered at (q) which occur in at least one selected private necklace.

Every occurring (q) has
[
m(q):=|mathcal T(q)|ge1.
	ag{3}
]

A turn (Tinmathcal T(q)) contains:

- the central full-original hole (q);
- three consecutive represented cycle records;
- their actual complementary witnesses;
- the two consecutive full transition labels
  [
  Lambda(T)=(L_{m left},L_{m right}).
  ]

All objects are literal physical roots.

---

## 3. Degree-normalized occurrence lift is an exact isometry

Let
[
mathcal H_Q
=
ell^2(mathcal Q_t^{m occ}),
]
and
[
mathcal H_T
=
ell^2(mathcal T),
qquad
mathcal T=igsqcup_qmathcal T(q).
]

Define
[
oxed{
(Jf)(T)
=
m(q(T))^{-1/2}f(q(T)).
}
	ag{4}
]

Then
[
egin{aligned}
|Jf|_2^2
&=
sum_q
sum_{Tinmathcal T(q)}
rac{|f(q)|^2}{m(q)}\
&=
sum_q|f(q)|^2.
end{aligned}
]

Thus
[
oxed{
J^*J=I,
qquad
|J|=1.
}
	ag{5}
]

No target turn is chosen preferentially and no pair-state amplitude is copied without normalization.

---

## 4. Start from the positive unit pair-state vector

Put
[
mathbf 1_Q(q)=1
qquad
(qinmathcal Q_t^{m occ}).
]

Then
[
oxed{
|mathbf 1_Q|_2^2
=
K_t
ge
M^{-o(1)}d^2.
}
	ag{6}
]

Its lifted turn vector is
[
y=Jmathbf1_Q,
]
so
[
y(T)=m(q(T))^{-1/2}>0
]
and
[
oxed{
|y|_2^2=K_t.
}
	ag{7}
]

This is a target-scale positive occurrence measure.

---

## 5. Push turns to the exact two-label state

Let
[
Lambda(T)
=
(L_{m left},L_{m right})
]
be the exact two-consecutive-full-label cell.

The preceding verifier theorem proves
[
oxed{
#{T:Lambda(T)=Lambda}
le
F=M^{o(1)}.
}
	ag{8}
]

Define
[
S:mathcal H_T	oell^2(Lambda)
]
by
[
oxed{
(Sy)(Lambda)
=
sum_{T:Lambda(T)=Lambda}y(T).
}
	ag{9}
]

For arbitrary (y), Cauchy on each cell gives
[
|Sy|_2^2
le
F|y|_2^2.
]

Hence
[
oxed{
|S|
le
M^{o(1)}.
}
	ag{10}
]

---

## 6. Positivity gives a lower as well

For our lifted vector (y(T)>0),
[
left(
sum_{T:Lambda(T)=Lambda}y(T)
ight)^2
ge
sum_{T:Lambda(T)=Lambda}y(T)^2.
]

Summing cells,
[
oxed{
|Sy|_2^2
ge
|y|_2^2.
}
	ag{11}
]

Define
[
oxed{
z_t:=SJmathbf1_Q.
}
	ag{12}
]

Combining (6)--(11),
[
oxed{
M^{-o(1)}d^2
le
|z_t|_2^2
le
M^{o(1)}K_t.
}
	ag{13}
]

So the exact two-label hollow-turn state carries the target-scale positive (L^2) mass.

---

## 7. Every label cell remains physically typed

One label pair (Lambda) subpower-decodes:

- the exact scalar (t);
- the central pair-state hole (q);
- both shore pairs around the (2	imes2) L;
- the three represented fixed-(t) records;
- all complementary witness roots.

Therefore (z_t) is not an abstract combinatorial colour measure.

It is a Hilbert vector on genuine characteristic-zero local physical states.

---

## 8. Why this solves the word-copy problem

The invalid route was
[
c
mapsto
(oldsymboldelta,c)
]
with one raw hole amplitude copied to polynomially many derivative words.

The lawful route is
[
oxed{
q
overset{	ext{degree-normalized}}{longrightarrow}
T
overset{	ext{subpower fibre}}{longrightarrow}
Lambda.
}
]

The first arrow is an isometry by construction.

The second has subpower norm and, on the positive source, does not reduce norm.

No global word is introduced.

---

## 9. New exact long-branch frontier

The long positive branch has now produced a local state vector
[
z_t(Lambda)
]
with
[
|z_t|_2^2
ge
M^{-o(1)}(U/n)^2.
]

So the remaining theorem is no longer:

- create centered scalar mass;
- select one Mellin character;
- control derivative-word replication;
- decode the physical turn.

All of those are paid.

The live task is:

> prove a target-scale operator upper for the genuine two-label hollow-turn vector (z_t), retaining the original row/scalar normalization, or show that excessive norm concentration in these local cells forces a paid short carrier / exact algebraic inverse.

This is a much smaller local two-center problem.


---

## 10. Exact label-pair support is also target-scale

For one exact label pair (Lambda), the two-label decoder gives at most
[
F=M^{o(1)}
]
physical hollow turns.

Every occurrence amplitude in (y) satisfies
[
0<y(T)=m(q(T))^{-1/2}le1.
]

Therefore
[
z_t(Lambda)
=
sum_{T:Lambda(T)=Lambda}y(T)
le
F,
]
so
[
oxed{
|z_t|_infty
le
M^{o(1)}.
}
	ag{14}
]

Combining with
[
|z_t|_2^2
ge
M^{-o(1)}d^2,
]
we obtain
[
oxed{
|operatorname{supp}z_t|
ge
M^{-o(1)}d^2.
}
	ag{15}
]

Thus every fixed hard scalar on the long branch carries at least target-scale many distinct exact two-label hollow-turn cells.

The residual is not a high-multiplicity concentration on a short exact label menu.
