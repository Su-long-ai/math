# C08 checkpoint — the native A01 γ/Mellin transform is blind to exact outer-score lifts

**Status: PROVED physical projection-order no-go. Scalar eighth remains OPEN.**

C02 has correctly retracted the claim that the original scalar Fourier variable (alpha) supplies Parseval in the exact outer shift
[
Delta T=T(U_1)-T(U_0).
]
At one fixed scalar level (t), the two switching factors carry frequencies
(-Delta T,+Delta T) at the **same** (alpha), so their phases cancel.

A natural remaining hope is that A01's already-present native spectral pair
[
(gamma,chi)
]
might nevertheless recover the missing exact-shift frequency:
- (gamma) is additive Fourier dual to the three-code score shift
  [
  	au=Delta Cinmathbf F_p;
  ]
- (chi) is the genuine multiplicative character of
  [
  W_square=-Delta A,Delta B.
  ]

This checkpoint proves that this is impossible in general, even on a fully physical endpoint-disjoint same-level cubic covariance atom.

There are two live eight-root atoms with

[
oxed{
t=14147=301p,qquad
(	au,W_square)=(0,10)
}
]

but with opposite nonzero exact outer shifts

[
oxed{
Delta T=-15463=-329p
quad	ext{and}quad
Delta T=15463=329p.
}
]

Hence every native A01 multiplier
[
e_p(-gamma	au)chi(W_square)
]
is **identical** on the two atoms for every (gamma) and every multiplicative character (chi).

Therefore

[
oxed{
(gamma,chi)	ext{ cannot replace the missing exact-shift }eta
	ext{ coordinate.}
}
]

The remaining zero-mode problem must use an additional genuinely physical nonseparable observable (cofactor/B09/voltage/path structure), or a structural inverse for coherent exact-shift synthesis.

---

## 1. Physical fixture

Take

[
P(X)=X^3,qquad p=47equiv11pmod{12}.
]

For the score-one pair relation
[
x^3+w^3equiv1pmod p,
]
use the following ordered pairs, with literal integer score
[
S(x,w)=x^3+w^3
]
and pure-cubic A01 potential
[
Phi(x,w)=3(x^2+w^2)pmod p.
]

The needed data are

[
egin{array}{c|c|c|c}
i&(x_i,w_i)&S_i&Phi_i\ hline
2&(2,31)&29799&28\
25&(25,3)&15652&22\
24&(24,8)&14336&40\
5&(5,4)&189&29\
8&(8,24)&14336&40\
4&(4,5)&189&29\
3&(3,25)&15652&22.
end{array}
]

Every displayed exact score satisfies
[
S_iequiv1pmod{47}.
]

For two score-one pairs (i,j), form the usual A01 physical record

[
q_{i,j}
=
(x_i,x_j,w_j,w_i).
]

Its alternate pair vertices are precisely the score-one pairs (i,j), so

[
C(q_{i,j})equiv1,
qquad
A(q_{i,j})=Phi_i,
qquad
B(q_{i,j})=Phi_j.
]

Its exact level is

[
t(q_{i,j})=S_i-S_j.
]

The original row is

[
g(q_{i,j})
equiv x_i^3-x_j^3pmod p.
]

---

## 2. First eight-root covariance atom

Take

[
q_A=q_{2,25},
qquad
r_A=q_{24,5}.
]

Their physical root sets are

[
q_A:(2,25,3,31),
qquad
r_A:(24,5,4,8).
]

All eight roots are distinct and nonzero.

Their original rows are

[
g(q_A)=34,
qquad
g(r_A)=22,
]
both nonzero.

Their exact levels agree:

[
t(q_A)
=
29799-15652
=
14147,
]

[
t(r_A)
=
14336-189
=
14147
=
301cdot47.
]

The three-codes are

[
mathfrak c(q_A)=(1,28,22),
qquad
mathfrak c(r_A)=(1,40,29).
]

Hence

[
	au_A
=
C(r_A)-C(q_A)
=
0,
]

and

[
(Delta A)(Delta B)
=
(40-28)(29-22)
=
12cdot7
equiv37pmod{47}.
]

Thus the native A03/A01 product is

[
oxed{
W_{square,A}
=
-37
equiv10pmod{47}.
}
]

But the literal exact outer score shift is

[
oxed{
Delta T_A
=
14336-29799
=
-15463
=
-329cdot47.
}
]

---

## 3. Second eight-root covariance atom

Take

[
q_B=q_{8,4},
qquad
r_B=q_{2,3}.
]

Their physical roots are

[
q_B:(8,4,5,24),
qquad
r_B:(2,3,25,31),
]

again eight distinct nonzero roots.

Their original rows are

[
g(q_B)=25,
qquad
g(r_B)=28,
]
both nonzero.

Again

[
t(q_B)
=
14336-189
=
14147,
]

[
t(r_B)
=
29799-15652
=
14147.
]

The three-codes are now

[
mathfrak c(q_B)=(1,40,29),
qquad
mathfrak c(r_B)=(1,28,22).
]

Therefore

[
	au_B=0,
]

and

[
(Delta A)(Delta B)
=
(28-40)(22-29)
=
(-12)(-7)
equiv37pmod{47},
]

so

[
oxed{
W_{square,B}=10.
}
]

However

[
oxed{
Delta T_B
=
29799-14336
=
15463
=
329cdot47.
}
]

Thus

[
oxed{
(	au_A,W_{square,A})
=
(	au_B,W_{square,B})
=
(0,10)
}
]

while

[
oxed{
Delta T_A=-Delta T_B
e0.
}
]

---

## 4. Consequence for A01 (gamma) and Mellin (chi)

The genuine native spectral multiplier on a difference state is

[
e_p(-gammaDelta C),
chi(-Delta ADelta B).
]

For both physical atoms above this is

[
e_p(0)chi(10)=chi(10).
]

Therefore no averaging or square function in the existing A01 pair
[
(gamma,chi)
]
can distinguish these two exact lifts.

This is not merely a support-counting observation.  It is a pointwise equality of the **actual physical native spectral multiplier**.

In particular, the map

[
Delta T
longmapsto
(	au,W_square)
]

is not injective even after:
- fixing one exact nonzero scalar level (t);
- deleting zero roots;
- requiring four distinct roots per record;
- requiring eight distinct roots per covariance atom;
- keeping nonzero original rows;
- keeping the genuine native product label.

So the legal A01 (gamma)-Parseval only separates the modular score shift (	au); it cannot recover the integer lift
[
Delta T=	au+plambda.
]

---

## 5. Relation to the original scalar (alpha)

C02's correction gives the complementary fact.

For two same-level records,

[
E_{U_0,V_0}(alpha),
overline{E_{U_1,V_1}(alpha)}
]

contains switching frequencies

[
-Delta T,qquad+Delta T
]

at the **same** scalar Fourier variable (alpha).  Hence

[
e(-alphaDelta T)e(+alphaDelta T)=1.
]

Thus:

- original scalar (alpha): exact-(Delta T) phase cancels;
- native A01 (gamma): sees only (Delta Tmod p);
- native Mellin (chi): sees (W_square), and the fixture keeps it fixed.

The auxiliary A02 transform

[
mathcal H(eta)
=
sum_{Delta T,c}

u(Delta T,c),e(etaDelta T)
]

therefore introduces genuinely new harmonic resolution.  Its target-scale
(L^2(deta)) theorem is valid, but the physical scalar coefficient remains the zero mode

[
oxed{eta=0.}
]

No combination of the already-spent scalar (alpha) and native
((gamma,chi)) orthogonalities automatically turns that zero mode into the exact-shift square function.

---

## 6. What remains possible

This checkpoint does **not** rule out an additional physical observable.

The current legal candidates are exactly the ones already identified elsewhere:

1. a cofactor/Jacobi phase that depends nonseparably on the exact-shift lift;
2. a genuine B09 quotient phase retained before absolute values;
3. a B04 multilevel voltage on a real multi-edge carrier;
4. root-private cycle/theta structure forcing cancellation or low-dimensional exact-shift coherence.

But any successful use must prove an actual intertwining with the physical scalar coefficient.

It is no longer admissible to say that the existing A01 score Fourier variable (gamma), or its Mellin partner (chi), secretly supplies the missing exact-(Delta T) orthogonality.

---

## 7. Regression

The companion standard-library regression

[
	exttt{experiments/c08_a01_gamma_chi_exact_shift_blindness.py}
]

checks all displayed integer scores, physical roots, row colours, exact levels, three-codes, native products and exact outer shifts.

Expected terminal line:

[
	exttt{a01_gamma_chi_exact_shift_blindness=PASS}.
]

---

## 8. Verifier ledger

- fixed-(t) exact-(Delta T) arithmetic square function: **PROVED** (C02);
- original scalar (alpha) supplies exact-(Delta T) Parseval: **FALSE / RETRACTED**;
- A01 (gamma) resolves exact-(Delta T): **FALSE**;
- A01 Mellin (chi) plus (gamma) resolves exact-(Delta T): **FALSE**, by the physical witness above;
- physical coefficient is auxiliary exact-shift zero mode (eta=0): **PROVED**;
- remaining possible zero-mode remover: **must use a further physical nonseparable coordinate or structural inverse**.

No global `STATUS.md` or `HANDOFF.md` edit is made.


---

## 9. Stronger statement: the one-record Jacobi/cofactor ratio is blind too

The same fixture can be strengthened so that the obvious record-level
cofactor/Jacobi phase does not distinguish the two exact lifts either.

For a pure-cubic record with original chords ((x,y)), ((z,w)), write

$$
j=x-y,qquad j'=z-w,
$$

$$
q=x^2+xy+y^2,qquad q'=z^2+zw+w^2,
$$

$$
gequiv jqpmod p,qquad
Omega=jq'-j'q.
$$

The integrator bridge gives the normalized Jacobi coordinate

$$
lambda=Omega/g
equiv j/j'-j'/jpmod p.
$$

Now take

$$
q_C=q_{2,25}=(2,25,3,31),
$$

$$
r_C=q_{24,4}=(24,4,5,8).
$$

Both records lie on the same exact level

$$
t=14147.
$$

For (q_C),

$$
(j,j',q,q',Omega,g)=(-23,-28,679,1063,-5437,34),
$$

and for (r_C),

$$
(j,j',q,q',Omega,g)=(20,-3,688,129,4644,36).
$$

Direct reduction modulo (47) gives

$$
oxed{
Omega(q_C)/g(q_C)
=
Omega(r_C)/g(r_C)
=
35.
}
$$

The covariance atom (q_C	o r_C) has

$$
(	au,W_square)=(0,10),
qquad
Delta T=-15463=-329p.
$$

Reverse the covariance pair, (r_C	o q_C).  Then

$$
(	au,W_square)=(0,10),
$$

the two record-level Jacobi ratios are still

$$
(35,35),
$$

but

$$
Delta T=15463=329p.
$$

Hence the complete label tuple

$$
oxed{
(	au,W_square,Omega(q)/g(q),Omega(r)/g(r))
}
$$

is identical in the two orientations, while the exact outer shift changes
sign.

Therefore even augmenting the native ((gamma,chi)) state by the
**individual record cofactor/Jacobi ratios** does not recover the missing
exact-shift lift.

This is consistent with the A08 affine family, where (Omega/g) may remain
fixed along a growing exact-lift family.  The useful cofactor/B09 successor,
if any, must therefore be a genuinely **paired/nonseparable** phase or a
multi-edge relation; a single-record Jacobi colour is not an exact-shift
Fourier coordinate.

Updated verifier ledger:

- A01 ((gamma,chi)) distinguishes exact lifts: **FALSE**;
- adding individual (Omega/g) record colours distinguishes exact lifts:
  **FALSE**;
- paired B09/cofactor/voltage relation may distinguish the zero mode:
  **STILL OPEN and must be proved as a nonseparable operator statement**.


---

## 10. Even the complete opposite paired-B09 quotient phase is blind to the exact lift

The previous sections rule out the native A01 ((\gamma,\chi)) pair and
the individual record Jacobi colours as replacements for the missing
exact-shift Fourier variable.  One could still hope that the **complete**
opposite B09 phase package on the eight-root covariance atom,
[
(lambda_+,mu_+,	heta_+;lambda_-,mu_-,	heta_-),
qquad 	heta_pm=lambda_pm/mu_pm,
]
distinguishes exact lifts.

It does not.

Take again
[
P(X)=X^3,qquad p=47.
]

Use the two physical records
[
q=q_{2,44}=(2,44,6,31),
]
[
d=q_{7,21}=(7,21,46,37).
]

Their eight physical roots are pairwise distinct and nonzero.  Both records
have the same exact nonzero level
[
oxed{
t=-55601=-1183p.
}
]

Their original rows are
[
g(q)=35,qquad g(d)=12,
]
and their genuine three-codes are
[
mathfrak c(q)=(1,28,41),
qquad
mathfrak c(d)=(1,24,10).
]

Hence in either covariance orientation
[
oxed{
	au=0,qquad W_square=17.
}
]

For the orientation (q	o d), the literal outer exact score shift is
[
oxed{
Delta T
=
50996-29799
=
21197
=
451p.
}
]

Using the exact physical B09 formulas from
`notes/c04-single-character-quotient-holonomy.md`,
the two opposite crossed transitions have
[
oxed{
(lambda_+,mu_+,	heta_+)
=
(28,31,10),
}
]
[
oxed{
(lambda_-,mu_-,	heta_-)
=
(14,24,28).
}
]

Now reverse the covariance orientation, (d	o q).  Then
[
oxed{
Delta T=-21197=-451p,
}
]
while a direct evaluation gives **the same complete phase package**
[
oxed{
(lambda_+,mu_+,	heta_+;lambda_-,mu_-,	heta_-)
=
(28,31,10;14,24,28).
}
]

Thus the full local label tuple
[
oxed{
(	au,W_square,
lambda_+,mu_+,	heta_+,
lambda_-,mu_-,	heta_-)
}
]
is pointwise identical for two fully physical endpoint-disjoint covariance
atoms whose exact outer shifts are opposite nonzero multiples of (p).

This proves the stronger no-go
[
oxed{
	ext{complete local paired-B09 quotient data}

otRightarrow
	ext{exact-}Delta T	ext{ resolution}.
}
]

In particular, the B09 quotient phase remains useful for row/cofactor
cancellation and multi-edge holonomy, but it cannot itself be identified
with the auxiliary exact-shift frequency (eta).

The only surviving zero-mode mechanisms are therefore genuinely
**nonlocal/multi-edge**:

1. literal B04 graph/path voltage after a legitimate two-port or path
   extraction;
2. a root-private cycle/theta relation;
3. a structural inverse for coherent exact-shift synthesis;
4. an exact integer-lift observable not determined by the local modular
   covariance phase package.

The paired-B09 regression is included in
`experiments/c08_a01_gamma_chi_exact_shift_blindness.py` and ends with
[
	exttt{paired\_b09\_quotient\_exact\_shift\_blindness=PASS}.
