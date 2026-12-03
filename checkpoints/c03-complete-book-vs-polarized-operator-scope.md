# C03 checkpoint 128 — reconcile complete-book role availability with the polarized scalar operator

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED scope/normalization correction resolving the current C01/C02/C04 disagreement. Scalar eighth remains OPEN.

There are two statements in the repository which are both true but live at
different stages.

1. On a globally root-private synchronized CRT book, every outer record can
   be used in either physical port role: for every ordered triple of
   distinct leaves the corresponding crossed B04 edges exist.

2. The actual C02 weighted two-port bridge used to create the scalar
   \(XDY\) carrier first chooses, for each center \(r\), one deterministic
   neighbor partition
   \[
   \chi_r(s)\in\{1,2\}
   \]
   and then retains only wedges with
   \[
   \chi_r(s)=1,\qquad \chi_r(u)=2.
   \]

The first is **role availability in the pre-polarized physical support**.
The second is **which role is actually read by one fixed scalar operator**.

They must not be identified.

In particular, for one selected polarization the genuine walk label is
\[
\mathcal W_e(s,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R},
\qquad
s\in L_e,\quad u\in R_e,
\tag{1}
\]
where
\[
L_e=\{s:\chi_e(s)=1\},
\qquad
R_e=\{u:\chi_e(u)=2\}.
\]

If \(s\in L_e\), the unused value \(\rho_e(s)\) does not appear anywhere in
that fixed \(XDY\) matrix.

Therefore C01's information-theoretic no-transfer checkpoint applies
verbatim to the already-selected scalar operator:

\[
\boxed{
\text{CP94 companion dispersion on }s\in L_e
\not\Longrightarrow
\text{a bound for the fixed polarized }XDY
}
\tag{2}
\]

by any universal operator inequality.

The complete-book observation that the *alternative* ordered triple with
that same record in port 2 is physically admissible does not change (2).
It produces an atom in another role choice / another support selection; it
does not insert the unused companion value into the already-fixed matrix.

Consequently the recent C02/C04 same-record complete-label Fourier
placement is valid **only conditionally** on an additional theorem which
couples the pre-polarized complete reservoir to a Hilbert/Fourier object
carrying both role evaluations before the shore selection.

It is not, by itself, a closure statement for the current fixed polarized
\(XDY\).

C03 checkpoint 126 remains a correct identity on the complete ordered-triple
reservoir:
\[
G_e(u,s)G_e(s,u)^{-1}
=
b^{\varepsilon_L}c(s)^{-\varepsilon_R}.
\]
Its status is therefore refined to:

\[
\boxed{
\text{physical alternate-role identity / candidate coupled carrier,}
\quad
\text{not an established subenergy of the fixed scalar operator.}
}
\tag{3}
\]

This reconciles the apparently contradictory parallel branches without
discarding either useful result.

---

## 1. The original C02 bridge really polarizes neighbors

C02 checkpoint 23 defines, independently for each center \(r\),
\[
\chi_r:N(r)\to\{1,2\}.
\tag{4}
\]

The retained ordered wedge is oriented so that
\[
\chi_r(s)=1,\qquad
\chi_r(u)=2.
\tag{5}
\]

The existence proof obtains one deterministic assignment with a constant
fraction of the original weighted cross-code mass.

Hence after this step a neighbor \(s\) has one selected role relative to
that center in the actual retained carrier.

The external record decoration is retained, but the unused alternate-port
label is not part of the scalar twist of that edge.

---

## 2. What the complete-book bridge strengthens

On a root-private complete synchronized book, for every \(r,s\) the
crossed edge construction is algebraically valid for both ports.

Thus before selecting \(\chi\), both
\[
e_1(r,s),\qquad e_2(r,s)
\]
exist physically.

This eliminates a **physical admissibility** obstruction.

It does not automatically eliminate the **operator support** choice in
(4)--(5).

Indeed the complete-book common-boundary proof itself later invokes
retention events of the form
\[
\chi_r(s)=1,\quad \chi_r(u)=2
\]
and chooses a deterministic assignment by expectation.

Therefore the positive \(K^4\) lower established by that proof is attached
to a selected polarization unless a new unpolarized lower is proved
separately.

---

## 3. Why alternate ordered triples are not a submatrix of the fixed matrix

Suppose
\[
s\in L_e.
\]

The alternate physical word which uses \(s\) in the right port belongs to a
carrier with a different support choice.

Changing
\[
\rho_e(s)
\]
while keeping all values actually read on \(L_e\) and \(R_e\) fixed leaves
the selected matrix
\[
K_{\xi,\chi}^{(\omega)}
\]
unchanged.

But it changes every CP94 companion derivative containing \(s\).

Thus no functional of the selected matrix family can recover the CP94
companion collision universally.

This is exactly C01's sharpness model.

The existence of another physically admissible matrix
\[
K_{\xi,\chi}^{(\omega')}
\]
which exposes \(\rho_e(s)\) does not create an estimate coupling
\(K^{(\omega)}\) and \(K^{(\omega')}\).

Such a coupling is the missing theorem.

---

## 4. Correct interpretation of C02's same-record complete label

The algebraic statistic
\[
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(s)^{\varepsilon_R}
\tag{6}
\]
is physically meaningful because both crossed role maps exist.

Its derivative
\[
\partial_d\widetilde W_e(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}
\tag{7}
\]
and its Parseval collision identity are correct.

What is not automatic is
\[
\boxed{
\text{Parseval energy of }\partial_d\widetilde W_e
\le
\text{the current scalar Schatten/collision energy}.
}
\tag{8}
\]

Equation (8) needs an explicit support/intertwining theorem.

So C02's local dichotomy should be retained as:

- **arithmetic dichotomy:** companion collision small or companion-complete
  curve;
- **spectral consequence:** conditional on coupled-role placement.

The companion-complete curve branch is independently paid by C03 checkpoint
125 and does not depend on (8).

---

## 5. What theorem would legitimately upgrade the complete reservoir

Any one of the following would make the complete-book identity usable in the
scalar proof.

### Coupled-polarization lower
Construct one pre-polarized Hilbert object
\[
\mathfrak K_{\xi,\chi}
\]
containing both \(e_1(r,s)\) and \(e_2(r,s)\), and prove the original scalar
excess lower controls its norm with only \(M^{o(1)}\) loss.

### Random-polarization square identity
Average over the physical \(\chi_r(s)\) assignments and prove that the
scalar fourth/eighth quantity controls the average of a statistic which
contains the CP94 same-record companion derivative.

### Explicit re-polarization intertwiner
For two assignments \(\omega,\omega'\), prove a norm-controlled operator
which transfers the relevant lower/upper between
\[
K^{(\omega)}\quad\text{and}\quad K^{(\omega')}.
\]

C01's no-transfer theorem proves that none of these can be a universal
consequence of one fixed polarized matrix alone.

---

## 6. Relation to C03 checkpoints 124, 126 and 127

### Checkpoint 124
Its no-go remains canonical for the currently selected \(XDY\).

### Checkpoint 126
Its swapped-word identity is correct on the complete pre-polarized physical
reservoir, but its phrase “first legal scalar placement” is too strong
without one of the coupling theorems above.

The durable part is the exact identity, not the scalar domination claim.

### Checkpoint 127
Its complete-book sharpness model remains useful even if a coupled carrier
is constructed: it proves that abstract group dispersion alone still does
not force global collision saving.

So even a successful coupled-polarization theorem may still need genuine
cubic/CRT arithmetic.

---

## 7. Canonical CP94 routing after reconciliation

### Branch A — companion concentration
Already CLOSED by C03 checkpoint 125:
companion-complete pair curve or existing rank-drop ledger.

### Branch B — companion dispersion
Two legal paths remain.

1. **Arithmetic:** use C02's nonresonant four-divisor normal form, with
   \[
   U\ne0,\pm h,
   \]
   to force an exact carrier or construct a literal cubic counterfamily.

2. **Operator:** prove a genuinely new coupled-polarization/pre-split
   theorem before using the same-record complete-label Parseval saving.

Direct insertion into the fixed polarized \(XDY\) is ruled out.

---

## 8. Verdict

**RESOLVED SCOPE CONFLICT:** complete-book physical role availability and
fixed-operator polarization are different statements.

**CANONICAL FOR EXISTING XDY:** C01's no-transfer sharpness.

**CONDITIONAL / FUTURE CARRIER:** C02/C04 same-record complete-label Fourier
placement.

**NEXT:** arithmetic CP94-B or an explicitly proved coupled-polarization
theorem; do not count the local companion Parseval as an already-earned
scalar power saving.
