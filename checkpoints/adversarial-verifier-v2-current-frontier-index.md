# Adversarial verifier v2 — current frontier after 2026-12-04 main catch-up

**Base:** main at `e74b29294f14c6b99d40e23010e06b4264761d5a` when this branch was opened.  
**Branch:** `research/adversarial-verifier-v2-20261204`.  
**Global status:** unrestricted scalar cubic eighth remains **OPEN**.

This index supersedes the old verifier branch only for the newly audited December-4 frontier.  The old branch remains the historical countermodel library for shared-projector, normalization, necklace, five-root and prime-scale failures.

---

## 1. Moving-denominator / positive-to-signed interface

### Survives

The latest moving-denominator branch has correctly removed the old denominator-typing ambiguity.

- the literal A02 moving quotient is carried without freezing the denominator;
- all nondistinguished B09 / graph-gap / carry phases on a supplied closed physical word are diagonal Hilbert unitaries;
- the original reciprocal-row weights remain inside the physical Hilbert measure;
- the boundary-square critical incidence reduction
  [
  mathcal C_{m crit}
  leadsto
  I_{m crit}ggdelta K^3
  ]
  is normalization-correct;
- its weighted Bézout/KST step legitimately forces either an identically-critical parameter carrier or a rich one-port modular curve;
- main's latest strengthening to two-sided modular factors is a real finite-field reduction.

The apparent finite boundary variable in the incidence reduction is only the fixed root/port/boundary **role**.  The actual ordered outer boundary is already determined by the outer records ((s,u)); no hidden (K^2) copy factor was found.

### Still false

The one shared graph-gap/character projector supplies no net scalar (p)-power after complementary synthesis.

The exact positive-to-nonprincipal transfer is
[
mathcal V_{m np}
ge
mathcal C_{m pos}
left(
R_{m eff}^{-1}-(p-1)^{-1}
ight),
]
and on a root-private (K)-book the unconditional loss is one factor (K).  Flat label distributions saturate this loss.

So no current fixed-mode theorem may be inserted as a lossless positive-to-signed transfer.

---

## 2. New modular-carrier audit

### False: one-prime exactification

Checkpoint:
[
	exttt{adversarial-verifier-two-sided-modular-factor-exactification-no-go.md}.
]

A fixed integer polynomial
[
F(ell;r)
=
(r_2^2-2r_1^2)
+
(ell_2^2-2ell_1^2)
]
has, for every prime (qequivpm1pmod8), prime-dependent left/right modular lines
[
ell_2=a_qell_1,
qquad
r_2=a_qr_1,
qquad
a_q^2equiv2pmod q,
]
which saturate the rich shared-component conclusion.

Using the integer sawtooth points
[
(x,[a_qx]_q),
]
all points lie on the modular line/conic while:

- the exact quadratic norm is never zero;
- one exact same-slope lift contains at most two points when (a_qge q/2).

Therefore
[
oxed{
	ext{one good prime + two rich modular port curves}

otRightarrow
	ext{one characteristic-zero carrier}.
}
]

The finite regression is
[
	exttt{experiments/adversarial_verifier_two_sided_modular_factor.py}.
]

Scope: this attacks the rich **non-universal** modular branch.  A truly universal one-sided factor can still be audited by coefficient gcd / finite bad-prime arguments.

### Survives: coefficient-free cross-prime exactification

Checkpoint:
[
	exttt{adversarial-verifier-cross-prime-curve-determinant-exactification.md}.
]

For degree (D), let
[
N_D=inom{D+2}{2},
qquad
Sigma_D=rac{D(D+1)(D+2)}3.
]

If the **same actual integer point set**
[
Ssubset[-M,M]^2
]
lies on some degree-(D) modular curve for every prime in a set (mathcal P), with the modular curves allowed to vary arbitrarily, then every maximal monomial-evaluation minor is divisible by
[
R=prod_{pinmathcal P}p.
]

Since
[
|Delta|le N_D!M^{Sigma_D},
]
the condition
[
R>N_D!M^{Sigma_D}
]
forces all minors to vanish over (mathbf Z), hence all points of (S) lie on one exact degree-(D) curve.

No modular coefficient lift is needed.

### Survives: primewise rich subsets can synchronize if the universe is common

Checkpoint:
[
	exttt{adversarial-verifier-primewise-rich-curve-synchronization.md}.
]

If one common physical universe (S), (|S|=K), has subsets
[
S_psubset S,
qquad
|S_p|gealpha K
]
for (J) primes, then for any fixed (r) with
[
alpha Jge2r
]
some (r) primes share at least
[
K(alpha/2)^r
]
actual points.

Combining this with the determinant theorem exactifies a power-large carrier once the selected prime product beats the minor height.

---

## 3. New selector-entropy obstruction

Checkpoint:
[
	exttt{adversarial-verifier-prime-bank-common-carrier-entropy.md}.
]

A large global prime bank does not imply a common local carrier.

Let the global one-port chord universe have size
[
Qle n^2.
]
If every prime may choose a different local book/curve subset
[
S_p,qquad |S_p|gealpha K,
]
then the only unconditional recurrence parameter is
[
mu=rac{Jalpha K}{Q}.
]

If
[
Jalpha Kle Q,
]
the (S_p)'s may be pairwise disjoint.

For root-scale banks
[
J=n^{1-o(1)}
]
and polynomial synchronized books
[
K=n^{delta-o(1)},
]
this disjoint model is compatible with the small-excess regime.

Even a historical (Jasymp n^2/log n) bank may force individual point recurrence without forcing a power-large common (r)-prime chord subset.

Therefore the quantifiers
[
orall p exists B_p,Gamma_p
]
cannot be swapped to
[
exists B_* orall pinmathcal P_* existsGamma_p
]
for free.

The missing bridge is **common physical carrier compression before primewise curve extraction**.

---

## 4. Stronger attached-prime ceiling

Checkpoint:
[
	exttt{adversarial-verifier-attached-prime-common-carrier-ceiling.md}.
]

If one fixed physical carrier has a fixed nonzero polynomial-height exact integer (m), and every measuring prime is attached by
[
pmid m,
]
then only (O(1)) primes from any polynomial prime scale can act on that same carrier.

In particular:

- a fixed exact-(h) native synchronized book has only (O_P(1)) root-scale primes (qasymp n) with (qmid h);
- a fixed exact-(t) first-prime branch has only (O_P(1)) attached primes at one polynomial scale.

Hence the global abundance of attached native primes is spread across **different exact levels/carriers**.

So the common-carrier determinant exactification cannot obtain a polynomial prime bank by simply freezing one exact-level book and reusing the global attached-prime bank.

A successful cross-prime route now needs:

1. independent auxiliary probe primes not selected as divisors of the fixed scalar;
2. several genuinely independent attached selectors on the same physical carrier;
3. or a direct one-prime weighted modular-carrier estimate.

---

## 5. General necklace audit remains stable

The latest general-(2ell) branch was rechecked.

The book-light bound is sound:
a canonical first-shore root roster plus one rooted-book mark per column determines the normalized code, so
[
n^ell
prod_iB_{a_{i+1},a_i}
]
is a legitimate upper with no independence assumption.

Thus the sector
[
prod_iB_{a_{i+1},a_i}
le
n^{3-ell}(U/n)^{2ell-2}
]
is target-scale.

The same holds on the second shore.

The remaining no-go from the old verifier branch still applies:

- one two-book hollow turn can be dense;
- local book memberships cannot be multiplied as independent probabilities;
- the exact consecutive transport
  [
  H_{i+1}-G_i=eta_i-eta_{i+1}
  ]
  is the genuine multi-turn survivor;
- a compressed exact hole-derivative menu is paid at the explicit threshold;
- the broad derivative / high-book / scalar-clique regime remains open.

No new normalization regression was found in the current necklace branch.

---

## 6. C4 / five-root interfaces remain correctly separated

The current C4 twelve-root atlas and coupled ordinary/quadratic curl structure survive the verifier.

The existing bare-resultant operator still requires an independently supplied Cartesian placement; the three switched matchings do not create that placement.

The five-root prefix Jacobian remains generically two-dimensional in the unread raw moments.  Therefore the three switched scalar levels are not automatically independent raw-moment tests.

The current multi-prime supplier branch correctly keeps only:

- prefix-known attached tests;
- common-selector products;
- deep-square terminals;
- padded composite score terminals with explicit provenance.

A post-hoc switched prime remains illegal unless its selection entropy is paid.

---

## 7. Highest-value live arrows

### P0-A — one-prime rich modular carrier payment

On one fixed synchronized book and its genuine attached prime, prove a weighted boundary-square estimate directly on the rich modular one-/two-port curve.

This avoids the attached-prime cross-prime ceiling.

### P0-B — independent-probe common-carrier theorem

Find a large bank of **independent** probes acting on one fixed physical carrier, or a subpower prefix-visible carrier menu, then use the synchronization + determinant theorems above.

### P0-C — universal-factor audit

For the actual denominator-cleared Jacobian coefficient family, compute the one-sided coefficient gcd/resultant and remove any universal factor outside a finite bad-prime set.

A brute-force seven-variable SymPy expansion was attempted locally and timed out; no conclusion from that computation is recorded.  A sparse/modular elimination or specialized resultant certificate is preferable.

### P0-D — signed moment order

The old verifier result remains decisive:
weighted cycle (L^1) mass cannot be orthogonalized cycle-by-cycle and then fed losslessly into quadratic B09 energy.

Any signed closure must act at the closed-word Schatten/trace level **before** cycle expansion and must use independent two-port/center geometry beyond the shared projector.

---

## 8. Current acceptance rule

A future full-closure claim is accepted only after independently checking:

1. exact original row/root normalization;
2. the physical prime scale actually used by the bound;
3. twist / projection order before positivity and squaring;
4. independence of the two outer records;
5. whether a character/frequency is a true physical selector or a gauge;
6. whether a local fibre theorem is globalized with all selector multiplicity;
7. whether a modular carrier is paid at one prime or legally exactified;
8. whether a prime bank acts on one common physical carrier rather than on prime-dependent choices.

No unrestricted scalar closure is certified at this checkpoint.
