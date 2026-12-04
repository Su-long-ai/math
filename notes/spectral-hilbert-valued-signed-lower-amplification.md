# Spectral branch — CP35 signed lower amplification is fully Hilbert-valued

**Branch:** `research/spectral-signed-positive-transfer`  
**Status: PROVED vector-valued proof-order theorem. Main scalar eighth remains OPEN.**

The existing C04/CP35 character-preserving lower amplification was written
with scalar leaf sums (L_chi(r)). Its proof in fact uses only Hilbert
space Cauchy, norm-one physical phases, and a random port indicator.

Therefore the entire lower amplification is valid with an arbitrary common
Hilbert coefficient space.

This matters for the current P0-C frontier: the genuine C01
((gamma,r,s)) full-frequency coordinates may be retained as orthogonal
Hilbert coordinates through the lower amplification. There is no analytic
need to collapse those coordinates before the common-boundary/two-port
lower is formed.

This note does **not** assert that the original scalar excess already
supplies the required vector-valued source at the necessary scale. It proves
that once such a source is identified, CP35 itself causes no proof-order
loss.

---

## 1. Abstract physical input

Fix one exact nonzero level and the original retained record rows.

Let (mathsf H) be any Hilbert space. In the intended application,
(mathsf H) may contain the genuine C01 frequency coordinates
[
(gamma,r,s),
]
together with exact carry, A02/B03, opposite-transition and outer-record
coordinates.

For every retained endpoint-disjoint atom ((r,s)), let
[
v_{chi}(r,s)inmathsf H
]
satisfy
[
|v_chi(r,s)|_{mathsf H}le 1.
	ag{1}
]

The dependence on the single physical multiplicative character (chi) is
allowed to be through diagonal unitaries. In particular all literal B09
phases and Fourier phases of modulus one are legal.

Define the reciprocal-row leaf vector
[
oxed{
L_chi(r)
=
sum_{scap r=arnothing}
rac{v_chi(r,s)}{N_{h(s)}}.
}
	ag{2}
]

The vector-valued signed source is
[
oxed{
mathcal S_chi
=
sum_gsum_{rinmathcal R_g(t)}
rac{L_chi(r)}{N_g}
inmathsf H.
}
	ag{3}
]

Let
[
L_+(r)=
sum_{scap r=arnothing}rac1{N_{h(s)}}
]
and
[
S_+=
sum_gsum_{rinmathcal R_g(t)}
rac{L_+(r)}{N_g}.
	ag{4}
]

The row count hypothesis remains
[
C_g(t)le D N_g,qquad
sum_g N_g=n^2,
	ag{5}
]
with (D=M^{o(1)}).

---

## 2. First Cauchy is Hilbert-valued with the identical constant

Put
[
oxed{
mathcal P_chi
=
sum_grac1{N_g^2}
sum_{rinmathcal R_g(t)}
|L_chi(r)|_{mathsf H}^2.
}
	ag{6}
]

There are at most
[
sum_gC_g(t)le Dn^2
]
physical center records.

Hilbert-space Cauchy gives
[
left|
sum_{g,r}rac{L_chi(r)}{N_g}
ight|_{mathsf H}^2
le
Dn^2
sum_{g,r}rac{|L_chi(r)|_{mathsf H}^2}{N_g^2}.
]

Hence, for every physical (chi),
[
oxed{
mathcal P_chi
ge
rac{|mathcal S_chi|_{mathsf H}^2}{Dn^2}.
}
	ag{7}
]

Averaging over the actual character family,
[
oxed{
mathbb E_chimathcal P_chi
ge
rac{mathbb E_chi|mathcal S_chi|_{mathsf H}^2}{Dn^2}.
}
	ag{8}
]

No dimension factor (dimmathsf H) occurs.

---

## 3. Same-code diagonal remains uniformly bounded

Resolve each atom by the exact C02 code (lambda(r,s)) and define
[
L_{chi,lambda}(r)
=
sum_{substack{scap r=arnothing\
lambda(r,s)=lambda}}
rac{v_chi(r,s)}{N_{h(s)}}.
	ag{9}
]

Use the proved fixed-center fixed-code fibre
[
#{s:lambda(r,s)=lambda}le K,
qquad K=M^{o(1)}.
	ag{10}
]

By vector Cauchy and (1),
[
egin{aligned}
|L_{chi,lambda}(r)|^2
&le
Ksum_{lambda(r,s)=lambda}
rac{|v_chi(r,s)|^2}{N_{h(s)}^2}\
&le
Ksum_{lambda(r,s)=lambda}
rac1{N_{h(s)}}.
end{aligned}
	ag{11}
]

Therefore
[
sum_lambda
|L_{chi,lambda}(r)|^2
le
K L_+(r).
	ag{12}
]

The global vector-valued same-code diagonal
[
mathcal D_chi
=
sum_grac1{N_g^2}
sum_{rinmathcal R_g(t)}
sum_lambda
|L_{chi,lambda}(r)|^2
]
satisfies exactly as in CP35
[
oxed{
mathcal D_chile KS_+.
}
	ag{13}
]

Again this is uniform in (chi) and independent of the Hilbert dimension.

---

## 4. Cross-code correlation remains a real scalar energy

Since
[
L_chi(r)=sum_lambda L_{chi,lambda}(r),
]
the Hilbert identity
[
|L_chi(r)|^2
-
sum_lambda|L_{chi,lambda}(r)|^2
=
sum_{lambda
elambda'}
langle L_{chi,lambda}(r),
L_{chi,lambda'}(r)angle
	ag{14}
]
has a real left side.

Define
[
mathcal C_chi
=
mathcal P_chi-mathcal D_chi.
]

Then
[
oxed{
mathbb E_chimathcal C_chi
ge
rac{mathbb E_chi
|mathcal S_chi|_{mathsf H}^2}{Dn^2}
-
KS_+.
}
	ag{15}
]

Thus the exact survival threshold is unchanged after retaining arbitrary
orthogonal frequency/outer coordinates.

---

## 5. One deterministic port split still works for the entire Hilbert source

Let (omega) be the existing random two-port assignment. For every ordered
pair of distinct neighbours, the event that the two neighbours land in
different ports has probability (1/2).

This indicator is a real scalar independent of

- (chi);
- the vector (v_chi(r,s));
- every coordinate of (mathsf H).

Hence linearity of expectation applies directly to the Hilbert inner
products in (14):
[
mathbf E_omega mathcal C_{chi,omega}
=
rac12mathcal C_chi
	ag{16}
]
up to the fixed orientation multiplicity already present in CP35.

Average over (chi). There exists one deterministic port split
(omega_*), independent of (chi) and independent of the Hilbert
frequency coordinate, such that
[
oxed{
mathbb E_chi
mathcal C_{chi,omega_*}
ge
rac12
left(
rac{mathbb E_chi
|mathcal S_chi|_{mathsf H}^2}{Dn^2}
-
KS_+
ight).
}
	ag{17}
]

No frequency-dependent selector has been introduced.

---

## 6. Common-boundary Cauchy is also Hilbert-valued

For the chosen port split, group the signed two-port walks by ordered
physical boundary (eta=(a,b)).

Let
[
M_chi(eta)inmathsf H
]
be the total vector amplitude in that boundary bucket, retaining the full
center record and exact code as internal coordinates when required.

There are at most (n^2) ordered boundaries. Therefore
[
sum_eta|M_chi(eta)|_{mathsf H}^2
ge
rac1{n^2}
left|sum_eta M_chi(eta)ight|_{mathsf H}^2.
	ag{18}
]

Equivalently, if
[
mathsf M_chi:
ell^2({eta})	omathsf H
]
is the corresponding column operator,
[
|mathsf M_chi|_{HS}^2
=
sum_eta|M_chi(eta)|^2.
]

The same Jensen step as CP35 yields
[
oxed{
mathbb E_chi|mathsf M_chi|_{HS}^2
gg
rac1{n^2}
left[
rac{mathbb E_chi
|mathcal S_chi|_{mathsf H}^2}{Dn^2}
-
KS_+
ight]_+^2.
}
	ag{19}
]

This is exactly CP35 with scalars replaced by vectors.

---

## 7. Full-frequency application

Take (mathsf H) to contain the genuine C01 frequency data **before**
Gramization. Schematically one may use the normalized direct sum
[
mathsf H
=
igoplus_{gamma,r,s}
mathsf H_{gamma,r,s},
	ag{20}
]
with the actual physical Fourier normalization built into the coefficient,
not inserted again later.

Every nondistinguished root-dependent phase is a diagonal unitary on this
direct sum. Therefore the already-proved Hilbert placement lemmas for B09,
carry and opposite transitions are compatible with (7)--(19).

When the output upper compares two such vectors at the same shared
frequency tuple, the genuine ((gamma,r,s))-orthogonality is still
available and imposes the existing full-frequency Gram equations
[
T(U_0)=T(V_0)=T(U_1)=T(V_1),
]
[
Phi(U_1)Phi(V_1)=Phi(U_0)Phi(V_0).
]

On the bank-first root-injective carrier that physical union already has
[
|K_{m all-delta}|_{2	o2}ll M^{o(1)}n^{-1}.
]

Thus **CP35 lower amplification itself does not force the proof to pass
through a positive scalar collapse before the all-(delta) Gram**.

---

## 8. What is and is not closed

**Closed here**

- character-preserving lower Cauchy with arbitrary Hilbert coefficients;
- same-code subtraction with the identical (KS_+) bound;
- one deterministic port split common to all frequencies and characters;
- common-boundary amplification without a Hilbert-dimension factor;
- legality of retaining the genuine C01 full-frequency coordinate through
  the lower amplification.

**Still open**

The remaining lower interface is now narrower:

[
oxed{
	ext{original positive scalar excess}
longrightarrow
mathbb E_chi
|mathcal S_chi|_{mathsf H_{gamma,r,s}}^2
	ext{ at target strength}.
}
]

No such target-strength inequality is proved here.

In particular one must not infer it merely from

- B09 principal-pair sparsity;
- rational-prime Haar/Schatten saving;
- bounded fibres;
- or a post-collapse character average.

Those are upper/structural statements, not the missing same-strength
vector-valued signed lower.

So the proof-order obstruction has been reduced from
“CP35 may destroy the full-frequency coordinates” to the single concrete
question of whether the **original scalar source itself** supplies the
vector-valued signed energy before any collapse.
