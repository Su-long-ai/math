# A09 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/10

Branch: research/a09-external-tools

Workstream: External theorem extraction / residual matching

## CLAIM

**PROVED adaptation:** Baker--Munsch--Shparlinski's sparse-moduli large-sieve mechanism has an arbitrary dyadic-set form. For every finite distinct \(\mathcal M\subset[R,2R]\) and \(N\ge R\),
\[
\sum_{m\in\mathcal M}\sum_{a\bmod m}^{*}
\left|\sum_{n\in I}c_ne(an/m)\right|^2
\ll
N\left(E^+(\mathcal M)^{1/4}
 +(1+R^2/N)^{1/4}E_*^+(\mathcal M)^{1/4}\right)
\sum|c_n|^2.
\]
No ordered growth law \(m_j=j^{\alpha+o(1)}\) is needed after dyadic localization.

**Attachment status: CONDITIONAL.** The achieved resultant set is an admissible arbitrary dyadic modulus set, but the current signed dominant-prime transform uses denominator \(p\), not \(R\). A resultant-modulus transfer is still missing.

## IMPACT

The adapted theorem is now correctly shaped for the broad resultant support forced on every trimmed heavy level, without assuming regular spacing of resultants. It also prevents a false shortcut: it cannot be substituted into the existing ordinary-gap prime variance until a genuine modulus-transfer identity/inequality is proved.

The external search has been narrowed to the explicit live same-prime gap:
\[
E(C_p\bmod p^2)
\ll |C_p|^{2+o(1)}+|C_p|^4/p^{2-o(1)}
\]
or an equivalent sparse polynomial-incidence bound strong enough to remove the remaining factor \(P\).

## PROOF / MECHANISM

For nearby reduced fractions \(a_0/m_0\) and \(b/m\) with \(m,m_0\asymp R\),
\[
a_0m-bm_0=z,\qquad |z|\ll R^2/N.
\]
Expanding the fourth power of the local multiplicity produces
\[
a_0(m_1+m_2-m_3-m_4)
\equiv z_1+z_2-z_3-z_4\pmod{m_0}.
\]
At a fixed right side only \(O(1)\) exact additive shifts are possible because the whole modulus set is dyadic. Zero shift is counted by \(E^+\); nonzero shifts by \(E_*^+\). The local-density large-sieve principle then gives the displayed inequality.

Full proof:
- notes/a09-dyadic-energy-large-sieve-audit.md
- checkpoints/a09-external-theorem-extraction-1.md

## EXPONENT LEDGER

Dyadic large-sieve adaptation: no new \(n,M,\delta\) loss.

Reiher--Schoen audit on the already-existing same-prime inverse:
- structured subset size \(\ge n^{2-11\delta}/P\);
- rank-two double-shift lower \(n^{4-o(1)}/P^3\);
- current arithmetic upper \(n^{4+o(1)}/P^2\);
- exact remaining deficit: one factor \(P\).

## OBSTRUCTIONS / FAILED CANDIDATES

1. **BMS direct-resultant application fails at the live signed step:** denominator mismatch \(p\neq R\).
2. **Reiher--Schoen is not a new improvement:** the repository already uses their optimal \(K^{-1/2}\), \(K^4\) theorem exactly; the downstream \(P\)-gap remains.
3. **Kerr--Mohammadi--Shparlinski polynomial-image energy does not attach:** its input is a consecutive interval, whereas actual compressed chord rows are arbitrary sparse memberships inherited from \(A\).

These are exact hypothesis failures, not generic literature dismissals.

## DURABLE FILES

- notes/a09-dyadic-energy-large-sieve-audit.md
- checkpoints/a09-external-theorem-extraction-1.md
- AGENT_LOG.md

Commits:
- 159b6b392d60aa50531de3146e42370b2f2bd820
- 08038279b53f61901167d6a08a09220f59957f0d

## NEXT

Search finite-valuation-ring / sparse polynomial-incidence theorems for the actual map
\[
(y,k)\mapsto 3y^2k+3ypk^2+p^2k^3\pmod{p^2},
\]
with arbitrary sparse root-row sets. Accept only parameter ranges that beat the current \(n^{4+o(1)}/P^2\) upper or imply the desired \(C_p\bmod p^2\) energy estimate.

If that family fails, return to the BMS interface and search for an external bilinear/signed large sieve whose modulus may be an achieved arithmetic label rather than the independent prime.
