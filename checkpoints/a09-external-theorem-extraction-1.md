# A09 checkpoint 1 — external theorem extraction

## CLAIM

**PROVED:** the Baker--Munsch--Shparlinski sparse-moduli large-sieve mechanism admits an arbitrary dyadic modulus-set form. For any distinct
\(\mathcal M\subset[R,2R]\) and \(N\ge R\), the local Farey multiplicity and corresponding large-sieve constant are controlled by
\[
E^+(\mathcal M)^{1/4}
 +(1+R^2/N)^{1/4}E_*^+(\mathcal M)^{1/4},
\]
with no regular-growth assumption on the ordered moduli.

**CONDITIONAL ATTACHMENT:** this would apply to the broad achieved resultant set if the live signed phase can be transferred to a denominator equal to \(|R|\) or a genuine resultant divisor/cofactor.

**REJECTED AS DIRECT CLOSURES:**
- the current signed dominant-prime phase has denominator an independent prime \(p\), not the resultant;
- Reiher--Schoen's optimal BSG theorem is already used exactly in the same-prime inverse and still leaves a factor \(P\) in the rank-two witness comparison;
- Kerr--Mohammadi--Shparlinski polynomial-image energy assumes a consecutive input interval and does not cover the actual sparse root rows defining \(C_p\).

## IMPACT

This removes one false external-theorem avenue and gives a reusable large-sieve lemma that is correctly shaped for arbitrary resultant supports. More importantly, it narrows the external search to a concrete live gap:
\[
E(C_p\bmod p^2)
\ll |C_p|^{2+o(1)}+|C_p|^4/p^{2-o(1)}
\]
or a comparable sparse polynomial-incidence statement over \(\mathbb Z/p^2\mathbb Z\).

## PROOF / MECHANISM

See [the full proof and attachment audit](../notes/a09-dyadic-energy-large-sieve-audit.md).

The key dyadic observation is that a nearby reduced fraction \(b/m\) to
\(a_0/m_0\) gives
\[
a_0m-bm_0=z,\qquad |z|\ll R^2/N.
\]
Four such relations produce
\[
a_0(m_1+m_2-m_3-m_4)\equiv z_1+z_2-z_3-z_4\pmod{m_0}.
\]
Because every modulus is \(\asymp R\), a fixed right side leaves only
\(O(1)\) exact additive shifts; zero shift costs \(E^+\), nonzero shifts
cost \(E_*^+\).

## EXPONENT LEDGER

No new \(n,M,\delta\) loss is introduced by the dyadic adaptation itself.

For the already-used Reiher--Schoen branch:
- BSG structured size: at least \(n^{2-11\delta}/P\);
- rank-two double-shift lower: \(n^{4-o(1)}/P^3\);
- current arithmetic upper: \(n^{4+o(1)}/P^2\);
- unresolved gap: one full factor \(P\).

## OBSTRUCTIONS

1. **Modulus mismatch:** broad resultant support is not the modulus in the live signed prime Fourier transform.
2. **BSG saturation:** the best-known \(K^{-1/2}\) subset-size theorem is already present; improving citation quality changes no exponent.
3. **Interval-input mismatch:** polynomial-image energy for \(f([1,H])\) cannot be applied to arbitrary actual root-row membership.

## FILES

- notes/a09-dyadic-energy-large-sieve-audit.md
- this checkpoint
- AGENT_LOG.md

## NEXT

Search finite-valuation-ring / sparse polynomial incidence results for the explicit compressed chord polynomial
\[
(y,k)\mapsto 3y^2k+3ypk^2+p^2k^3\pmod{p^2},
\]
with arbitrary sparse actual subsets. Accept only a theorem whose parameter range beats the existing \(n^{4+o(1)}/P^2\) witness upper or yields the desired modular energy estimate.
