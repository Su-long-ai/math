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


---

# v2 continuation update — caught up through main \`beb18aadaaaa450a03eacb9d61588d914e8ff9ed\`

The following results were proved after the initial v2 index above.

## A. Exceptional-outer universal factor is eliminated

See
\[
\texttt{adversarial-verifier-universal-right-factor-eliminated.md}
\]
and
\[
\texttt{experiments/adversarial\_verifier\_universal\_right\_factor.py}.
\]

For the denominator-cleared fixed-outer center Jacobian, the explicit center coefficient
\[
H_\kappa(A,V;B,W)
=
[X^{11}j_1^3j_2^4]\mathcal F_\kappa
\]
has two legal left specializations
\[
(A,V)=(11,7),(13,9)
\]
whose right polynomials are coprime.

This is checked exactly for both cubic normal forms:

- \(\kappa=0\): \(76\) terms each, \(\gcd=1\), nonzero \(W\)-resultant of degree \(104\);
- \(\kappa=1\): \(78\) terms each, \(\gcd=1\), nonzero \(W\)-resultant of degree \(104\).

For nonzero \(\kappa\), the scaling
\[
P_\kappa(\lambda z)=\lambda^3P_1(z),
\qquad
\lambda^2=\kappa,
\]
transfers the result.

Hence outside a fixed finite bad-prime set the latest exceptional-outer split has no universal right-factor escape:
\[
\boxed{
\text{dense exceptional outer mass}
\Longrightarrow
\text{rich left modular curve + rich right modular curve}.
}
\]

The remaining branch is still finite-field and is not automatically exact.

## B. Closed cycles have one shared graph-gap frequency

See
\[
\texttt{adversarial-verifier-cycle-shared-frequency-no-multiplicative-projector-gain.md}.
\]

For a \(2k\)-edge closed word,
\[
T
=
{1\over p}
\sum_\xi
\prod_i\widehat f_i(\varepsilon_i\xi).
\]

There is one physical closure equation and one shared \(\xi\).  Edgewise synthesis-normalized \(p^{-1}\) square-function gains cannot be multiplied; inverse synthesis returns the missing powers.

The same holds for one physical Mellin holonomy: one shared \(\chi\), not one character per edge.

Therefore longer weighted cycles add physical structure but do not create additional independent projectors.

## C. A center-dependent Latin model saturates both signed four-word bounds

See
\[
\texttt{adversarial-verifier-signed-latin-center-pair-simultaneous-sharpness.md}.
\]

Let \(G\) be cyclic of size \(N\), all record weights equal to \(\rho\), and for every center pair impose only
\[
x_1x_2x_3x_4=\Phi(r,\bar r),
\]
with arbitrary \(\Phi\).

Then:

- any three outer records uniquely determine the fourth in every position;
- fixed first pair has exactly \(N\) compatible second pairs;
- the complete center pair remains an orthogonal state;
- the total weighted word mass is exactly
\[
N^5\rho^8
=
A^2J^3
=
N J^4.
\]

Thus both current signed upper branches are simultaneously sharp under all abstract completion/degree/center-label information currently used.

A useful signed successor must be non-Latin/nonseparable across center pairs or exploit cancellation directly on the shared spectral diagonal.

## D. Long necklaces: partial-sum scalar clique

See
\[
\texttt{adversarial-verifier-necklace-partial-sum-scalar-clique.md}.
\]

For a fixed derivative word, put
\[
p_0=0,\qquad
p_i=\delta_0+\cdots+\delta_{i-1}.
\]

If that word supports \(L\) genuine private codes, then for **every** two distinct partial-sum states
\[
p_i\ne p_j
\]
one has
\[
\boxed{
R_{p_i-p_j}
\ge
M^{-o(1)}L/n^2.
}
\]

So a heavy derivative word forces a complete original-scalar clique on all its distinct cross-anchor states.

This sharpens main's statement that one partial-sum difference has high \(R\).

## E. Long necklaces: one-/two-state words are paid on high dyads

See
\[
\texttt{adversarial-verifier-necklace-two-state-high-dyad-payment.md}.
\]

A derivative word whose partial sums visit only \(\{0,D\}\) has only \(O_\ell(1)\) patterns for each \(D\), and
\[
N(\boldsymbol\delta)
\le
M^{o(1)}n^2R_D.
\]

Since
\[
\sum_DR_D\le n^4,
\]
all one-/two-state words contribute only
\[
M^{o(1)}n^6.
\]

Therefore they are target-scale whenever
\[
(U/n)^{2\ell-2}\ge n^3,
\]
equivalently
\[
U\ge n^{1+3/(2\ell-2)}.
\]

The surviving high-\(U\) heavy-word branch contains at least a genuine high-\(R\) triangle, and four states give a full \(K_4\)-type scalar clique.

## F. Full necklace transition word survives audit

Main \`ec03bd563621e8cf890550f48200722c5387ab60\` proves that
\[
L_j
=
\Xi_{j+1}-\Xi_j
\in\mathbf Z^3,
\qquad
\Xi_j=(u_j-v_j,u_j^2-v_j^2,P(u_j)-P(v_j)),
\]
has a subpower fixed-word fibre.

This verifier rechecked the key point:

- adjacent four witness roots are all distinct;
- therefore the four-root resultant product attached to one nonzero \(L_j\) is nonzero;
- integer divisor patterns are subpower;
- once one \(L_0\)-lift is chosen, the entire \(\Xi\)-stream is forced.

Thus fixed complete transition word \(=M^{o(1)}\) codes is valid.

The remaining issue is exactly the first-two-label startup support; \(t\) is recovered **after** \(L_0,L_1\) are exposed and cannot be used circularly to bound their menus.

## G. Anchored five-root four-state singular locus is entirely fifth-scale

See
\[
\texttt{adversarial-verifier-five-root-four-state-singular-fifth-scale.md}.
\]

For the anchored map
\[
(w,s)\mapsto(\tau,z),
\]
the singular factors are
\[
s=0,\qquad
f'(w)=0,\qquad
\alpha(w)=0,\qquad
s^3=S(w).
\]

Each branch has only
\[
M^{o(1)}n
\]
target completions per fixed source quartet, after using the exact nonzero binary cubic-score divisor theorem and keeping the score-zero reflection family explicitly.

Hence the entire singular contribution is
\[
\boxed{M^{o(1)}n^5}.
\]

All unpayable five-root mass therefore lies on the genuine regular two-dimensional \((\tau,z)\) code surface.

## H. C4 Cayley/Ceva critical lanes remain genuinely live

Main's new common Cayley-grid reduction was independently stress-tested.

The algebraic identities are correct:

- tangent-Ceva uses edge products of one-root Cayley variables;
- switch-grid criticality uses the first Laurent modes \((\zeta,\zeta^{-1})\);
- pure cube uses \((w,w^2)\).

The earlier verifier sharpness remains relevant: five slopes determine the sixth but the Ceva locus is codimension one, not a short menu.

Finite-field physical score-gradient stress also finds clean 12-distinct-root points on both critical hypersurfaces, so neither lane disappears by generic-position or root-collision cleanup.

A valid count must use the exact integer score rows, six broad rooted books and hollow constraints.

## Updated P0 order

1. **Signed:** prove a genuinely non-Latin/nonseparable multi-edge contraction on the shared \((\xi,\chi)\) diagonal.  Another center-dependent closing relation is insufficient.
2. **C4:** count/pay the unified Cayley-grid critical branches using exact score rows + rooted books + holes; codimension one alone is insufficient.
3. **Long necklace:** exploit the new full transition word at startup, and on high dyads combine heavy-word partial-sum scalar cliques with the private-\(C_4\) machinery.
4. **Five-root:** on the now-regular two-dimensional anchored code surface, find an independent prefix-known measurement or a true low-height selector; singular compression is exhausted.
5. **Moving denominator:** universal factor is removed; pay the genuine two-sided rich modular-curve branch directly at one prime or supply an independent common-carrier probe bank for determinant exactification.

The unrestricted scalar theorem remains **OPEN**.
