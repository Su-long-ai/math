
# C08 checkpoint 23 — scalar hard mass does not force centered Mellin energy; exact phase-rich dichotomy

**Status: PROVED normalization/no-go dichotomy. Scalar eighth remains OPEN.**

The latest two-port incidence theorem (C02 commit d19234ba) gives
[
mathbb E_chi |mathcal S_chi|^2
ll M^{o(1)} n^2
left(
D_t+n B_t^{1/2}J_t^{3/2}
ight)
	ag{1}
]
on the jointly selected hard exact level, once the signed C04 amplification
is active.

This checkpoint audits the missing lower side.

The conclusion is:

1. the positive scalar hard mass (D_t) by itself forces only the uniform
   Mellin baseline (D_t^2/(p-1));
2. at the critical first-prime scale this baseline is never power-larger
   than the same-code diagonal threshold (n^2D_t);
3. therefore a fixed-power signed amplification requires a genuine
   **centered / nonprincipal Mellin excess**;
4. if that centered excess is absent, the same hard level is forced to be
   polynomially broad in the actual physical B09 quotient phase
   (	heta=lambda/mu).

Thus the remaining scalar-to-Mellin interface has an exact binary successor:
centered character energy OR physical quotient-phase diversity.

---

## 1. Exact phase-cell decomposition

Fix one exact nonzero hard level (t) and keep only the retained
endpoint-disjoint different-row atoms.

For an atom (e=(r,s)), let
[
a_e=rac1{N_{g(r)}N_{g(s)}}>0
]
be its original reciprocal-row weight, and let
[
	heta(e)=lambda(e)/mu(e)inmathbf F_p^	imes
]
be the actual one-character B09 phase from C03/C04.

For each phase value (artheta), define
[
M_artheta
=
sum_{e:	heta(e)=artheta} a_e.
	ag{2}
]

Then the positive endpoint-disjoint mass is exactly
[
oxed{
D_t=sum_{artheta
e0}M_artheta.
}
	ag{3}
]

For one multiplicative character,
[
mathcal S_chi
=
sum_e a_echi(	heta(e))
=
sum_artheta M_arthetachi(artheta),
	ag{4}
]
up to the already-fixed finite role/orientation convention and harmless
orthogonal decorations.

Multiplicative Plancherel gives the exact identity
[
oxed{
mathbb E_chi|mathcal S_chi|^2
=
sum_artheta M_artheta^2.
}
	ag{5}
]

This is the quantity appearing in C04 checkpoint 35.

---

## 2. Principal baseline and centered energy

Put
[
q=p-1,
qquad
ar M=rac{D_t}{q}.
]

Then
[
sum_artheta M_artheta^2
=
rac{D_t^2}{q}
+
sum_artheta(M_artheta-ar M)^2.
	ag{6}
]

Define the centered Mellin energy
[
oxed{
mathcal E_t^circ
=
sum_artheta(M_artheta-ar M)^2
=
rac1qsum_{chi
e1}|mathcal S_chi|^2.
}
	ag{7}
]

Hence
[
oxed{
mathbb E_chi|mathcal S_chi|^2
=
rac{D_t^2}{p-1}
+
mathcal E_t^circ.
}
	ag{8}
]

The first term is exactly the principal/uniform residue baseline.  It is not
signed cancellation and must not be counted as a nonprincipal gain.

---

## 3. The scalar hard mass alone cannot activate the signed amplifier by a power

C04 checkpoint 35 defines, up to subpower constants,
[
Gamma
=
rac{mathbb E_chi|mathcal S_chi|^2}{n^2}
-
M^{o(1)}D_t.
	ag{9}
]

A power-positive signed carrier therefore requires
[
mathbb E_chi|mathcal S_chi|^2
gg
n^{2+eta}D_t
	ag{10}
]
for some fixed (eta>0), modulo the subpower constants.

But on one exact level,
[
A_tlesum_gN_gle n^{2+o(1)}
]
and
[
D_tle A_t^2le n^{4+o(1)}.
	ag{11}
]

At the active critical first-prime scale,
[
p=n^{2+o(1)}.
	ag{12}
]

Therefore the uniform baseline satisfies
[
rac{D_t^2}{p-1}
le
n^{2+o(1)}D_t.
	ag{13}
]

Equivalently,
[
rac1{n^2}rac{D_t^2}{p-1}
le
M^{o(1)}D_t.
	ag{14}
]

So the principal baseline alone can never create a **fixed-power**
positive (Gamma).

This is the exact reason the latest incidence upper bound cannot by itself
close the scalar theorem: the scalar inverse is positive, whereas the signed
amplifier begins only above the uniform phase baseline.

---

## 4. Quantitative centered-energy threshold

Combining (8)--(10), any branch on which
[
Gammage n^eta D_t
]
must satisfy
[
oxed{
mathcal E_t^circ
ge
n^{2+eta-o(1)}D_t.
}
	ag{15}
]

Thus the true signed input is not merely (D_tgg n^{2+2delta}), but a
nonprincipal Mellin excess at the scale (15).

This is exactly compatible with C03 checkpoint 22: A03's centered-residue
Plancherel supplies a nonprincipal character average only when the physical
residue energy is genuinely above its uniform baseline.

No current positive scalar localization theorem proves (15).

---

## 5. If centered energy is small, the hard level is phase-rich

Let
[
R_	heta(t)
=
#{artheta:M_artheta>0}.
]

By Cauchy,
[
D_t^2
le
R_	heta(t)
sum_artheta M_artheta^2.
	ag{16}
]

Suppose the centered branch is not power-large, for example
[
mathcal E_t^circ
le
n^{2+eta}D_t.
	ag{17}
]

Using (13),
[
sum_artheta M_artheta^2
le
n^{2+eta+o(1)}D_t.
	ag{18}
]

Hence
[
oxed{
R_	heta(t)
ge
D_t,n^{-2-eta-o(1)}.
}
	ag{19}
]

On the C08 jointly selected hard level,
[
D_tge n^{2+2delta-o(1)}.
]
Therefore
[
oxed{
R_	heta(t)
ge
n^{2delta-eta-o(1)}.
}
	ag{20}
]

Choosing any fixed (0<eta<2delta), the low-centered-energy branch is
forced to realize polynomially many **actual physical quotient-phase values**
on the same exact level.

For instance (eta=delta/2) gives
[
R_	heta(t)ge n^{3delta/2-o(1)}.
	ag{21}
]

This is not an abstract Fourier support: (	heta=lambda/mu) is the same
physical B09 quotient phase used by C04 checkpoint 33 and by the fixed-boundary
codegree theorem.

---

## 6. Compatibility with the latest C02 upper

C02 d19234ba proves
[
mathbb E_chi|mathcal S_chi|^2
ll
M^{o(1)}n^2
left(
D_t+nB_t^{1/2}J_t^{3/2}
ight).
	ag{22}
]

On the hard level,
[
B_tle n^{-delta+o(1)}D_t,
qquad
J_tle D_tn^{-1-delta+o(1)},
]
so
[
nB_t^{1/2}J_t^{3/2}
le
D_t^2 n^{-1/2-2delta+o(1)}.
	ag{23}
]

The first term (n^2D_t) in (22) is exactly the scale at which the same-code
diagonal / uniform Mellin baseline becomes relevant.  Thus it is not an
accidental loss of the incidence proof.

Any further signed improvement must either

- subtract/control the principal/same-code baseline and prove (15), or
- exploit the phase-rich alternative (20).

Another local fourth-edge or pair-codegree theorem cannot remove this term.

---

## 7. Sharp abstract no-go

The information in
[
(A_t,D_t,B_t,J_t)
]
alone cannot force a nonprincipal Mellin excess.

Indeed, abstractly distribute the positive atom mass equally among all
(q=p-1) quotient phases:
[
M_artheta=D_t/q.
]
Then
[
mathcal E_t^circ=0
]
and
[
mathbb E_chi|mathcal S_chi|^2=D_t^2/q.
]

All positive scalar masses are unchanged by this redistribution.  Thus any
proof of (15) must use an additional **physical correlation between the
quotient phase and the scalar/row geometry**; it cannot be derived from the
positive ledgers alone.

This is an information-theoretic obstruction, not a claim that the perfectly
uniform model is realized by actual cubic roots.

---

## 8. Updated verifier ledger

The current critical arrows are:

1. scalar power failure -> one hard exact level with
   (D_tge n^{2+2delta-o(1)}), light (B_t), light (J_t):
   **PROVED**;
2. one-character two-port incidence upper
   (B_tJ_t^3):
   **PROVED / independently audited**;
3. positive hard mass (D_t) -> power-large
   (mathbb E_chi|mathcal S_chi|^2):
   **FALSE without an additional centered-phase hypothesis**;
4. exact replacement:
   [
   oxed{
   mathcal E_t^circ	ext{ power-large}
   quad	ext{OR}quad
   R_	heta(t)	ext{ polynomially large}.
   }
   ]
   **PROVED here**.

The highest-value successor is therefore the low-centered-energy,
phase-rich branch: transport the polynomial set of genuine quotient phases
through the existing hard-level common-boundary/theta carrier, or show that
failure of such transport forces the centered Mellin energy back above
(15).
