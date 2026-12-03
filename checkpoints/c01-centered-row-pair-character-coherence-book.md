# C01 checkpoint — centered cross-row synthesis forces a coherence book in one genuine nonprincipal product character

**Status: PROVED exact Mellin-character retyping of the C02 row-pair coherence inverse. Scalar eighth remains OPEN.**

The live A01 residual is the centered native product-label variance
[
Q_{mathrm{np}}
=
sum_{	au}sum_{c
e0}
left|
N_{	au,c}-overline N_	au
ight|^2,
qquad
overline N_	au
=
rac1{p-1}sum_{c
e0}N_{	au,c}.
	ag{1}
]

Write the genuine original-row-pair decomposition
[
N_{	au,c}
=
sum_i N^i_{	au,c},
qquad
i=(g,h),
	ag{2}
]
with the original reciprocal row weights already inside every
(N^i_{	au,c}).

C02 proves that if the coherent row-pair synthesis is much larger than its
row-pair square function, then one obtains a polynomial coherence book in
the native ((	au,c)) Hilbert space.

The remaining typing question was whether such a book can be placed inside
the **same physical nonprincipal character** that appears in A01/A03/B09,
without introducing a second character or a new projector.

The answer is yes, exactly.

Define the normalized multiplicative Mellin transform in the existing
product label (c):
[
oxed{
W_i(chi,	au)
=
rac1{sqrt{p-1}}
sum_{c
e0}chi(c)N^i_{	au,c}.
}
	ag{3}
]

Then Parseval gives
[
oxed{
Q_{mathrm{np}}
=
sum_{chi
emathbf1}
left|
sum_i W_i(chi,cdot)
ight|_{ell^2_	au}^2,
}
	ag{4}
]
and the corresponding centered row-pair diagonal square function is
[
oxed{
D_{mathrm{np}}
=
sum_i
sum_{chi
emathbf1}
|W_i(chi,cdot)|_{ell^2_	au}^2.
}
	ag{5}
]

Consequently, if
[
oxed{
Q_{mathrm{np}}ge K D_{mathrm{np}},
}
	ag{6}
]
then there is one **actual nonprincipal multiplicative character**
[
oxed{chi_* 
e mathbf1}
	ag{7}
]
such that
[
oxed{
left|
sum_i W_i(chi_*,cdot)
ight|_2^2
ge
K
sum_i|W_i(chi_*,cdot)|_2^2.
}
	ag{8}
]

Applying the C02 Hilbert coherence-book inverse in the one-character space
(ell^2_	au), after only (O(log^2 n)=n^{o(1)}) dyadic loss, produces
one actual anchor original row pair (i_*=(g_*,h_*)) and
[
oxed{
gg K n^{-o(1)}
}
	ag{9}
]
distinct comparable row-pair leaves (j=(g,h)) satisfying
[
sum_{j
e i_*}
left|
leftlangle
W_{i_*}(chi_*,cdot),
W_j(chi_*,cdot)
ightangle_{ell^2_	au}
ight|
gg
K n^{-o(1)}
|W_{i_*}(chi_*,cdot)|_2^2.
	ag{10}
]

Thus a fixed-power centered-variance synthesis excess forces a polynomial
**row-pair coherence book in one and the same genuine nonprincipal physical
character**.

This removes the last ambiguity between:

- C02's native ((	au,c)) row-pair book;
- C01's exact centered product-label variance;
- C05's requirement to use only the already-present B09/A03 character.

No second character average is introduced.  The principal character is not
part of this theorem because A01's original negative rank-one correction
already pays it at target scale.

---

## 1. Centering is exactly deletion of the principal Mellin character

For one row pair (i), let
[
v_i(	au,c)=N^i_{	au,c}
]
on
[
mathcal H
=
ell^2igl({(	au,c):cinmathbf F_p^	imes}igr).
]

Let (P_perp) be the orthogonal projection which, for each fixed (	au),
removes the constant function of (c):
[
(P_perp v_i)(	au,c)
=
N^i_{	au,c}
-
rac1{p-1}sum_{d
e0}N^i_{	au,d}.
	ag{11}
]

Because the normalized multiplicative characters form an orthonormal basis
of (ell^2(mathbf F_p^	imes)),
[
|P_perp v_i|_{mathcal H}^2
=
sum_{chi
emathbf1}
|W_i(chi,cdot)|_{ell^2_	au}^2.
	ag{12}
]

Since (P_perp) is linear,
[
P_perpsum_i v_i
=
sum_i P_perp v_i.
]
Therefore
[
egin{aligned}
Q_{mathrm{np}}
&=
left|
P_perpsum_i v_i
ight|_{mathcal H}^2\
&=
sum_{chi
emathbf1}
left|
sum_i W_i(chi,cdot)
ight|_{ell^2_	au}^2,
end{aligned}
]
which is (4).

Likewise,
[
D_{mathrm{np}}
:=
sum_i|P_perp v_i|_{mathcal H}^2
=
sum_{chi
emathbf1}
sum_i|W_i(chi,cdot)|_2^2,
]
which is (5).

The row weights have not moved: the transform acts only in the existing
native (c=(Delta A)(Delta B)) coordinate.

---

## 2. One nonprincipal character inherits the full synthesis ratio

For each nonprincipal (chi), define
[
S_chi
=
left|
sum_iW_i(chi,cdot)
ight|_2^2,
qquad
D_chi
=
sum_i|W_i(chi,cdot)|_2^2.
	ag{13}
]

Equations (4)--(5) read
[
Q_{mathrm{np}}=sum_{chi
e1}S_chi,
qquad
D_{mathrm{np}}=sum_{chi
e1}D_chi.
	ag{14}
]

If every nonprincipal character satisfied
[
S_chi<KD_chi,
]
then summing would give
[
Q_{mathrm{np}}<KD_{mathrm{np}},
]
contrary to (6).

Hence some (chi_*
e1) satisfies
[
S_{chi_*}ge K D_{chi_*}.
]
This is exactly (8).

No loss depending on (p) occurs.  In particular there is no pigeonhole
factor (p): this is a ratio-of-sums argument, not selection of the largest
raw character mass.

---

## 3. Apply the row-pair coherence inverse after the physical character is fixed

Now work only with
[
w_i:=W_i(chi_*,cdot)inell^2_	au.
]

Equation (8) has exactly the C02 abstract form
[
left|sum_iw_iight|_2^2
ge
Ksum_i|w_i|_2^2.
	ag{15}
]

Run the existing dyadic localization in the vector norm.  With
[
L=O(log n),
]
one dyadic class (mathcal I) satisfies
[
left|sum_{iinmathcal I}w_iight|_2^2
ge
K_0
sum_{iinmathcal I}|w_i|_2^2,
qquad
K_0=K/L^2.
	ag{16}
]

Inside the class,
[
eta/2<|w_i|_2leeta.
]

Exactly as in C02, there is one anchor (i_*inmathcal I) with
[
sum_{substack{jinmathcal I\j
e i_*}}
left|
langle w_{i_*},w_jangle
ight|
ge
(K_0-1)|w_{i_*}|_2^2.
	ag{17}
]

Each leaf contributes at most
[
|langle w_{i_*},w_jangle|
le
2|w_{i_*}|_2^2,
]
so at least
[
rac{K_0-1}{2}
]
distinct leaves correlate nontrivially.

This proves (9)--(10).

If
[
K=n^{sigma-o(1)},
]
then
[
K_0=n^{sigma-o(1)},
]
so the one-character coherence book has polynomial size
[
n^{sigma-o(1)}.
]

---

## 4. Physical expansion of one character-book edge

For one leaf (j=(g,h)), the correlation is
[
egin{aligned}
langle W_{i_*}(chi_*,cdot),W_j(chi_*,cdot)angle
=
rac1{p-1}
sum_{	au}
sum_{c,d
e0}
chi_*(c)overline{chi_*(d)}
N^{i_*}_{	au,c}
overline{N^j_{	au,d}}.
end{aligned}
	ag{18}
]

Thus the book has already retained the actual physical nonprincipal
character **before** the row-pair leaf synthesis.

There is no later step of the form
“choose a useful character for each edge”.  All leaves in the book share
the same (chi_*).

This is exactly the typing required by C05's paired B09/cofactor route.

---

## 5. Relation to the rooted matched-cell inverse

C01 separately proves that a global centered-variance excess forces one
heavy matched native cell ((	au_*,c_*)), and after rooting that cell at a
physical source state it has polynomial harmonic row load and polynomially
many genuine cofactor phases.

The present theorem is complementary:

- the rooted-cell inverse localizes in physical ((	au,c));
- the present theorem localizes the **cross-row synthesis** in the one
  physical nonprincipal (chi_*).

Therefore any complete closure may choose the proof order that matches the
middle operator.  It need not pay both localizations simultaneously.

---

## 6. What remains

This theorem does **not** claim that broad support in (chi_*)-phase
space is cancellation.

After the legal C05 row-to-cofactor vertex Bessel maps, the remaining task
is now singularly:

> bound the nonseparable physical middle operator for one fixed
> (chi_*
e1) on the polynomial row-pair coherence book.

Equivalently, prove that the actual A03/A04/B09 role-switch carries the
same (chi_*) into a kernel of norm
[
M^{o(1)}sqrt{GH}
]
on the potential/cofactor vertex spaces, or exhibit the exact unavoidable
replication that prevents this factorization.

What is no longer allowed as an obstruction is “the row-pair book may live
in different characters on different leaves”.  The exact centered
Mellin decomposition proves that one common genuine nonprincipal character
already carries the full synthesis ratio.

No global STATUS.md or HANDOFF.md edit is made.
