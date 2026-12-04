# Two unrestricted native slopes: double finite-field ST on the original positive cells

This extends the [algebraic slope-palette payment](original-algebraic-slope-palette.md) for **actual affine profiles with rich complete witnesses**. It uses [Mark Lewko, *A Szemerédi–Trotter Theorem in Arbitrary Fields*, arXiv:2609.27023v3](https://arxiv.org/abs/2609.27023), Theorem 1, a recent preprint whose proof is accompanied by a [Lean formalization](https://github.com/mrklwk/szemeredi-trotter-lean) of the prime-field declaration `IncidenceBounds.prime_field`. The authors' recorded kernel/comparator evidence is cited, not represented as a new run in this repository. Its precise uniform characteristic term is used on two different projections; neither projection is replaced by a Cartesian product. The raw incidence bound has a critical scale \(m/q\); selecting the two already available original banks at distinct superlinear exponents moves the minimally retained near-full profile cells off this scale. This note does **not** assert that arbitrary excess forces affine windows, or that a configuration proved only at root-scale \(q\) transfers automatically to the new bank. The scalar theorem is open.

## 1. Actual marked stock and the two ST passes

Use the same real \((h,q)\) stock \(V_{h,q}\) as the [two-port palette proof](original-algebraic-slope-palette.md), \(h\ne0,\ q\mid h,\ q\gtrsim n\), signed raw and score isolation in the same actual sets, and true complete rows \((x,w;y,z)\) on the exact level \(f(x)+f(w)-f(y)-f(z)=h\). Let \(m=|V_{h,q}|\), \(L=M^{o(1)}\). Work on the actual distinct-root private chart. Set
\[
 (U,G)=(x-y,f(x)-f(y)),\qquad (V,J)=(x-z,f(x)-f(z)).
\]
A profile \(\pi=(\ell_1,\ell_2)\) consists of two nonvertical affine lines in these two feature planes, containing both real outputs of every admitted row. Intercepts and slopes are unrestricted. Write \(b_\pi\) for the number of actual rows on that profile; for a dyad \(B\le b_\pi<2B\) let \(C_B=\sum_\pi b_\pi^2\), summed with physical witnesses in this stock. The actual marked-pair count in the dyad is at most \(L C_B\), since on the original unequal-integer-\(S\) tail a prime \(p\) on a witnessed pair must divide its true nonzero integer difference \(S(v)-S(v')\). No new prime is attached merely to a native line incidence.

The precise bound from two applications of [Lewko, Theorem 1](https://arxiv.org/pdf/2609.27023) is
\[
 C_B \ll L\left(\frac{m^2+qm}{B}+Bqm\right)                             \tag{1}
\]
for \(B\gg L\). When \(B\gg L(1+m/q)\) the stronger bound is
\[
 C_B \ll L\left(nm+\frac{m^2}{B}\right).                                \tag{2}
\]
Here and below subpower thresholds can be enlarged by fixed powers of \(L\). These formulae apply before fixing any common slope palette; in particular (2) is uniform when \(q\) is a fixed power above \(n\).

To verify (1), fix a first line \(\ell\) and let \(m_\ell\) be the number of actual rows with first port on \(\ell\). We have \(m_\ell\le Ln\): expose the actual head \(x\), and the first line equation gives at most three native \(y\)'s, the remaining exact nonzero binary difference being divisor-thin. The second-port **point** projection inside this pool has bounded physical multiplicity: \((V,J)\) fixes a directed chord up to bounded alternatives by the quadratic midpoint equation and actual isolated lifting. Then the first line equation specifies \(y\) up to boundedly many choices and the exact \(h\) reads \(w\). Allow \(L\) if physical tags are repeated; use the projection multiplicity, not \(n\), on this pool.

For a point set of size \(a\) with multiplicity at most \(L\), and lines each of weighted richness at least \(B\), Lewko's bound
\[
 I(a,b)\le 3(ab)^{2/3}+a+b+ab/q
\]
for distinct points/lines over the prime field gives
\(\#\{\text{rich lines}\}\ll L(a^2/B^3+a/B)\) once \(B\) is larger than a fixed multiple of \(L(1+a/q)\). Divide weighted incidences by the maximal multiplicity and absorb the characteristic term and line term into the lower \(Bb/L\). On the second-port pool this is available for \(B\gg L\) because \(m_\ell\le Ln\). Thus \(\ell\) contributes at most \(L(m_\ell^2/B+Bm_\ell)\) to \(C_B\). The first-port point projection in the whole stock has multiplicity \(L\): known \((U,G)\) reads the chord, then the exact nonzero complementary difference gives the two remaining roots. Therefore
\[
    \sum_\ell m_\ell\le qm,\qquad
    \sum_\ell m_\ell^2\ll m^2+Lqm .
\]
For the second inequality use the unique first line through two *distinct* points, and \(q\) possible lines through a repeated point. This proves (1). For (2) apply the first ST pass to **both moments** over \(m_\ell\ge B\): dyadic integration gives
\[
 \sum_{m_\ell\ge B}m_\ell\ll L(m^2/B^2+m),\qquad
 \sum_{m_\ell\ge B}m_\ell^2\ll L(m^2/B+m\,m_{\max}),\qquad m_{\max}\le Ln.
\]
Indeed at level \(K\) the rich-line count is \(L(m^2/K^3+m/K)\), which is available for every \(K\ge B\) because the first characteristic-density term is absorbed. Substitute both in \(L\sum_{\ell}(m_\ell^2/B+Bm_\ell)\), using \(B\le m_{\max}\) for a nonempty dyad. This avoids the \(qm/B\) term altogether on this side, essential when the selected \(q\) is superlinear. Original \(p\)-attachments still cost only \(L\).

For \(B\ge n^\eta\), (1) is a power saving relative to \(m^2\) whenever \(B\le (m/q)n^{-\eta'}\). Bound (2) pays \(B\ge L^C m/q\) up to subpower factors. Summing over the exact marked stocks uses \(\sum m\le Ln^4,\ \sum m^2\le L E_8\) from the same positive setup. The remaining critical sector has profile-union size \(B\) on the scale \(m/q\), not merely native cell occupancy comparable to \(m/q\): the union of one profile can include several original \(p\)-cells. At \(B\asymp m/q\), the term \(Bqm\) in (1) is exactly \(m^2\), and the first characteristic term need not be absorbable. This is not a third incidence improvement hidden in the constants. In particular a subpower number of dyads in this transition band cannot be declared paid.

## 2. Exact scale consequence for the independently selected original prime banks

In the [true two-bank supply](original-superlinear-two-axis-ambient-exactification.md) and its [fixed-bank/band version](original-superlinear-first-band-and-two-prime-rings.md), take
\[
             p\asymp P=n^{1+\beta},\qquad q\asymp Q=n^{1+\gamma},
             \qquad 0<\beta<\gamma<\delta ,
\]
with \(\delta\) the hypothesized positive scalar excess. Here \(p\) is still the canonical old mark on the nonzero exact difference of the two real positive pair scores in the regrouped \(h\)-roster; \(q\mid h\) is still the genuine other original mark. The common ambient isolated set at \(q\) may be taken to include every \(q\)-clean physical root, independent of \(p\); the already selected pairs are a subset of this common stock. No old native signed upper is being transported to these larger primes.

At fixed \((h,q)\), the \(V_{h,q}\) cells of any one \(p\) are disjoint by the actual \(S\bmod p\) tag. All parent cells of occupancy \(a<m/(P n^\epsilon)\) therefore contain in total at most
\[
    \sum_{p} a_{\max}\sum_{\text{cells at }p}a\ll n^{-\epsilon}m^2
\]
actual positive comparisons over the first bank. Summing uses the already verified \(\sum_{h,q}m^2\le L E_8\). If a surviving parent cell supplies \(A\ge a n^{-\epsilon}\) distinct physical witnesses on a single common-head dual profile, the profile union in (2) has \(B\ge A/2\) in its dyad. Consequently
\[
              B\gg (m/q)n^{\gamma-\beta-2\epsilon-o(1)} .
\]
Choose \(\epsilon<(\gamma-\beta)/4\), so the supercritical ST condition is met whenever the witness count is power-sized. Indeed one can discard \(m<n^{1+\delta-\epsilon_0}\) by \(\sum_{h,q}m\le L n^4\), choosing \(\epsilon_0>0\) small and taking the actual subsequential excess exponent. On the remaining stocks choose \(\epsilon_0+4\epsilon<\delta-\beta\); then
\(A_{\min}\ge n^{\delta-\beta-\epsilon_0-2\epsilon-o(1)}\), enough both for the second ST absorption and for the original weighted loss below. If separately working on another smaller retained positive band, one must check its actual minimum \(A\) by the same ledger.

Choose one witness profile per qualifying parent cell. Equality of the **exact** \(S\)'s is a subpower fibre: it specifies the two genuine nonzero complementary pair sums \(S,S-h\) on the strict positive tail. Thus \(\gg A^2\) physical comparisons in that witness set have distinct exact \(S\); to pay the whole parent cell charge its at most \(a^2\) comparisons by the factor \(O((a/A)^2)\). A physical pair of distinct exact \(S\) can name only divisor-many actual \(p\)'s, and at each \(p\) has only one canonical \(S\bmod p\) cell. Summing (2) with the dyadic factors and using \(\sum m\le Ln^4\) and \(\sum m^2\le L E_8\) therefore pays
\[
                   L n^{2\epsilon}\bigl(n^5+E_8/A_{\min}\bigr).
\]
This is power-small against the original fixed excess under the stated choices. In this separated sector the **first** ST pass on \(m_\ell\ge A\) already gives the same estimate: forget the second line, charge each witness pair to its first whole line, and use \(\sum_{m_\ell\ge A}m_\ell^2\ll L(m^2/A+nm)\). Thus one native rich line suffices in the separated setup. The two-pass formula (1) is separately stronger below the first-port density threshold; it is useful, for example, on equal-scale banks where that first-pass absorption fails.

## 3. Why this is not a finite-field inverse theorem

[Murphy, *Upper and lower bounds for rich lines in grids*, Theorem 3](https://arxiv.org/pdf/1709.10438), applies to Cartesian grids and has the additional \(N^{1+\log(2/\alpha)/\log\log N}\le q\) upper-bound requirement over prime fields. Neither the Cartesian structure nor that field-size inequality is available for a sparse dual-profile stock at root-scale \(q\). [Bays–Martin, Theorems 1.1/7.1](https://arxiv.org/pdf/2104.04339), concern a fixed finitely generated field or valued field with finite residue field, not a uniform varying prime-field inverse (see their Remark 6.2 for explicit residue-size dependence). The classical four-dimensional Elekes–Szabó theorem likewise has complex Cartesian input. In fact even perfect projective line preservation need not confine the two slopes to a plane curve: \((u,g)\mapsto(u/g,1/g)\) sends \(g=\alpha u+\beta\) to a line of slope \(-\alpha/\beta\), giving all nonzero paired slopes. The argument here does not invoke any such inverse. When constrained to equal-scale banks the critical \(B\asymp m/q\) branch can persist; the superlinear scale separation, and the **already genuine** real near-full profile witnesses if used, are essential to §2.

[Exact regression](../experiments/support-unrestricted-two-port-double-st.js) enumerates 113 true \(h=45773\) rows with \(q=503\) on 150 positive roots, 64 private marked comparisons in six actual \(n<p<q\) primes, and all first-port weighted/squared incidences (56,839 and 70,355). It separately exercises a genuine unrestricted three-row profile at \(q=101,h=8181\). The finite regression does not test the asymptotic bank exponents or assume those three example rows are in one extra marked cell.
