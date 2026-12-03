# C01 checkpoint — centered native variance excess forces a two-sided phase-rich rooted matched fan

**Status: PROVED inverse consequence of the exact centered-variance identity. Scalar eighth remains OPEN.**

The live nonzero A01 residual is exactly
[
Q_{m np}
=
sum_{	au,c
e0}
left|
N_{	au,c}-overline N_	au
ight|^2,
]
with
[
N_{	au,c}
=
sum_{substack{q,r\
Delta C=	au\
Delta A,Delta B=c}}
f_qf_r,
qquad
f_qge0,
qquad
|f|_1le1.
]

Assume a fixed-power failure
[
oxed{
Q_{m np}ge n^{-2+delta-o(1)}
}
	ag{1}
]
for some (delta>0).

Then there is one genuine native matched cell
[
(	au_*,c_*),qquad c_*
e0,
]
with
[
oxed{
N_{	au_*,c_*}
ge
n^{-2+delta-o(1)}.
}
	ag{2}
]

Moreover there is one physical/code source state (q_*) whose target fan in
this **same** cell has weighted mass
[
oxed{
sum_{r:operatorname{label}(q_*,r)=(	au_*,c_*)}f_r
ge
n^{-2+delta-o(1)}.
}
	ag{3}
]

Using the existing C01 local fibre theorems, the fan in (3) necessarily
contains

[
oxed{
n^{delta-o(1)}
}
	ag{4}
]
distinct genuine target original rows, and also

[
oxed{
n^{delta-o(1)}
}
	ag{5}
]
distinct live cofactor phases
[
lambda_{m cof}=j/j'-j'/j.
]

The reversed matched cell
[
(-	au_*,c_*)
]
has the same conclusion.  Hence one also obtains a target state with a
polynomial menu of distinct source rows and cofactor phases.

Thus a power centered-variance excess cannot be a large mass sitting in one
row or one cofactor phase.  It forces a **two-sided phase-rich rooted fan in
one native product cell**.

This is exactly the carrier needed by the legitimate row-to-cofactor Bessel
map.  No extra character or projector is introduced.

---

## 1. One heavy native cell is unavoidable

Since the centered variance subtracts a nonnegative principal term,
[
Q_{m np}
le
sum_{	au,c
e0}N_{	au,c}^2.
	ag{6}
]

Also
[
sum_{	au,c
e0}N_{	au,c}
le
left(sum_q f_qight)^2
le1.
	ag{7}
]

Therefore
[
sum_{	au,c}N_{	au,c}^2
le
left(max_{	au,c}N_{	au,c}ight)
sum_{	au,c}N_{	au,c}
le
max_{	au,c}N_{	au,c}.
]

Combining with (1) proves (2).

No dyadic pigeonhole is needed for this first inverse step.

---

## 2. Root the heavy cell at one actual source state

For the selected cell define the weighted target degree
[
d(q)
=
sum_{r:operatorname{label}(q,r)=(	au_*,c_*)}
f_r.
	ag{8}
]

Then
[
N_{	au_*,c_*}
=
sum_q f_qd(q).
]

Since
[
sum_qf_qle1,
]
there exists (q_*) with
[
d(q_*)ge N_{	au_*,c_*}.
]
This is (3).

The same argument after reversing the two states gives a rooted fan on the
other side because reversing a difference sends
[
(	au,c)mapsto(-	au,c).
]

---

## 3. Point-mass normalization

A genuine physical conditional state in original row (h) has coefficient
[
rac1{n^2N_h}.
]

The modular three-code fibre has absolute size at most (36), so one code
state has
[
oxed{
f_r
le
rac{36M^{o(1)}}{n^2N_h}
le
rac{36M^{o(1)}}{n^2}.
}
	ag{9}
]

Consequently (3) already implies at least
[
n^{delta-o(1)}
]
distinct target code/physical states.

The stronger row and phase conclusions use the sharpened local fibres below.

---

## 4. Distinct original rows

C01 proves:

> fixed source state (q_*), fixed native matched label
> ((	au_*,c_*)), and fixed target original row (h) have at most
> (108M^{o(1)}) physical target realizations.

Every such target has weight at most
[
rac1{n^2N_h}.
]

Therefore the total contribution of one target row to (3) is at most
[
rac{108M^{o(1)}}{n^2N_h}.
]

Let (mathcal H) be the set of target rows meeting the rooted fan.
Then
[
n^{-2+delta-o(1)}
le
rac{108M^{o(1)}}{n^2}
sum_{hinmathcal H}rac1{N_h}.
]

Hence
[
oxed{
sum_{hinmathcal H}rac1{N_h}
ge
n^{delta-o(1)}.
}
	ag{10}
]

Since (N_hge1),
[
oxed{
|mathcal H|
ge
n^{delta-o(1)}.
}
	ag{11}
]

This keeps the original reciprocal row weights explicit; the stronger
harmonic-load statement (10) is often the more useful form.

---

## 5. Distinct genuine cofactor phases

C01 also proves:

> fixed source state (q_*), fixed matched label
> ((	au_*,c_*)), and fixed live cofactor phase
> (lambda_{m cof}) have at most (72M^{o(1)}) physical target
> realizations across **all** target rows.

Each target physical state has weight at most
[
n^{-2}.
]

Thus one cofactor phase contributes at most
[
72M^{o(1)}n^{-2}
]
to (3).

Let (Lambda) be the set of cofactor phases represented in the rooted fan.
Then
[
n^{-2+delta-o(1)}
le
72M^{o(1)}n^{-2}|Lambda|,
]
so
[
oxed{
|Lambda|
ge
n^{delta-o(1)}.
}
	ag{12}
]

No claim of cancellation is made from (12).  It is a support inverse in an
already-physical phase coordinate.

---

## 6. Unweighted edge count

The pointwise code-mass bound from (9) also gives a useful raw graph version.

Every matched pair ((q,r)) contributes at most
[
36^2M^{o(1)}n^{-4}
]
to (N_{	au_*,c_*}).

Therefore (2) forces
[
oxed{
#{(q,r):
operatorname{label}(q,r)=(	au_*,c_*)}
ge
n^{2+delta-o(1)}.
}
	ag{13}
]

Thus the heavy native cell is a genuinely superlinear bipartite carrier on
the (O(n^2))-scale state set, not merely a few abnormally heavy atoms.

---

## 7. Exact successor

The row-to-cofactor analysis map from C05 is a legitimate vertex Bessel
map.  The current checkpoint supplies precisely the inverse hypothesis it
needs: one heavy centered-variance cell generates a polynomial cofactor-phase
fan without any endpoint-copy loss.

What remains is the nonseparable middle operator.

The safe next question is:

> after the rooted fan is transferred to the cofactor vertex space, can the
> same **one** physical nonprincipal character from the native product label
> be carried through the B09 quotient-phase kernel with operator norm
> (ll M^{o(1)}sqrt{GH})?

One may not append a second character average.  The principal character is
already paid by the original rank-one subtraction.

No global STATUS.md or HANDOFF.md edit is made.
