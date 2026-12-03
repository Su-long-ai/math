# C02 correction — cross-center companion dichotomy is arithmetic only; no free CP20 spectral saving

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTION / PARTIAL RETRACTION. This supersedes the operator-placement conclusion of the previous version of this checkpoint. The arithmetic companion-collision dichotomy remains valid, and the concentrated common-companion branch remains a legitimate two-record curve carrier. The dispersed branch is **not** automatically a scalar spectral saving.

## Correction

The previous version used the auxiliary same-record product
\[
W_e^{\rm aux}(s)
=
\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\]
and identified it with the existing C08 CP20 two-port walk invariant.

That identification is false.

The genuine CP20 walk uses **two independent outer leaves**
\[
W=(s,e,u),
\]
with physical invariant
\[
\boxed{
\mathcal W(s,e,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
}
\tag{1}
\]

C02 polarization assigns a physical outer neighbor to one shore.  It does
not simultaneously set
\[
u=s.
\]

Therefore the same-record companion derivative
\[
c_e(s)
=
\partial_d\rho_e(s)
\]
is a genuine deterministic arithmetic observable on the same ordered record
pair, but it is **not** automatically the right-role factor in the scalar
CP20 joint Fourier transform.

Consequently the implication
\[
\text{small companion collision energy}
\Longrightarrow
\text{free scalar joint-Fourier saving}
\]
is withdrawn.

The correct operator ledger is C04 CP95 / the integrator correction:
using \(c_e(s)\) spectrally requires one additional legal theorem:

1. a genuine lower/intertwining retaining the joint vertex label
   \((\ell_e(s),\rho_e(s))\) before role projection; or
2. a bounded-copy map from the same-record companion label to an
   already-retained independent right-leaf coordinate; or
3. a synchronization theorem pairing the left heavy pair with actual right
   leaves.

No such theorem is claimed here.

---

## 1. What remains exactly true

The main heavy-derivative inverse still gives two fixed centers
\[
e_0,\ f,
\]
one fixed nonzero canonical translation
\[
d_*,
\]
and a common heavy first-port derivative
\[
b_*
\]
on two near-linear sets
\[
A_0,\ A_f.
\]

Define the genuine same-record companion observables
\[
c_0(s)=\partial_{d_*}\rho_{e_0}(s),
\qquad
c_f(t)=\partial_{d_*}\rho_f(t),
\]
with multiplicities
\[
n_0(c),\qquad n_f(c).
\]

The arithmetic cross-collision
\[
\boxed{
\mathcal C_{\rm aux}
=
\sum_c n_0(c)n_f(c)
}
\tag{2}
\]
is perfectly well-defined.

For every fixed small \(\eta>0\), the elementary threshold argument remains
valid:

either
\[
\boxed{
\mathcal C_{\rm aux}
\le
K^{-\eta}|A_0||A_f|,
}
\tag{3}
\]
or there is one common
\[
c_*
\]
with
\[
\boxed{
n_0(c_*)
\ge
K^{-3\eta}|A_0|,
\qquad
n_f(c_*)
\ge
K^{-2\eta}|A_f|.
}
\tag{4}
\]

Equations (2)--(4) are purely combinatorial/arithmetic and require no
operator typing.

---

## 2. The common-companion branch is still a genuine physical curve carrier

If (4) occurs, then for either fixed center \(e\) we have a power-rich family
of the **same physical ordered record pairs**
\[
s,\ s+d_*
\]
satisfying both
\[
\partial_{d_*}\ell_e(s)=b_*,
\]
and
\[
\partial_{d_*}\rho_e(s)=c_*.
\]

This is the CP94-A companion-complete two-record object.

Its characteristic-zero source dimension is five:

- two exact-\(h\) records;
- one literal exact score translation.

The two genuine one-port derivative labels supply four scalar equations.

Hence the clean component is curve-scale, with the standard
diagonal/backtrack/reflection exceptions routed separately.

For \(\eta<1/10\), (4) gives more than
\[
K^{1/2+\Omega(1)}
\]
physical points on that fixed bounded-degree curve, so the existing
terminal-curve / cross-prime theorem pays it.

Thus:
\[
\boxed{
\text{large auxiliary companion cross-collision}
\Longrightarrow
\text{paid exact curve}.
}
\tag{5}
\]

This structural half of the previous checkpoint remains valid.

---

## 3. The dispersed branch is not yet paid

If (3) holds, the same-record companion labels are arithmetically
delocalized.

But CP20 does not Fourier transform
\[
\rho_e(s)
\]
on the same left leaf \(s\).  It Fourier transforms the right-role label
\[
\rho_e(u)
\]
for an independent physical right leaf \(u\).

Therefore (3) is only:
\[
\boxed{
\text{same-record companion delocalization}.
}
\tag{6}
\]

It is **not** yet:
\[
\boxed{
\text{scalar joint-Fourier saving}.
}
\]

Any future use of (3) must first supply a type-correct map from the
same-record companion observable to the actual independent-right-leaf walk.

---

## 4. Relation to CP92

C04 CP92 is precisely a legal synchronization mechanism of the required
kind.

It places a left derivative on one record edge and a right derivative on a
second actual record edge with one fixed base translation:
\[
\partial_{d_L}\ell_f(x)=c,
\qquad
\partial_{d_R}\rho_f(x+t)=c^{-1}.
\]

This yields the genuine companion-aware translated word
\[
\ell_f(x+d_L)\rho_f(x+t+d_R)
=
\ell_f(x)\rho_f(x+t).
\]

Unlike the auxiliary same-record product, CP92 uses two actual physical
leaves in their correct roles.

Therefore the legal successors for the dispersed branch are:

- continue through CP92 / a stronger actual-right-leaf synchronization; or
- prove a bounded-copy intertwining from \(c(s)\) to the CP20 right leaf.

---

## 5. Scope of the earlier e853b3e8 typing claim

The algebraic identity
\[
\partial_d
\left(
\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\right)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}
\]
is correct for the auxiliary same-record product.

The mistake was only the assertion that this auxiliary product is the
already-existing CP20 walk invariant.

So the local Fourier identity is mathematically valid as an auxiliary
transform, but it cannot be charged to the scalar without an additional
intertwining/copy theorem.

---

## 6. Updated terminal

The fixed heavy derivative branch now has:

### A. companion concentration
A common heavy \(c_*\) produces a legitimate two-record curve carrier and is
paid.

### B. companion dispersion
A real same-record arithmetic delocalization exists, but it remains
operator-untyped until an actual independent-right-leaf synchronization is
supplied.

Thus the highest-value successor is again the type-correct CP92
companion-aware translated word / synchronized CRT arithmetic branch.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
