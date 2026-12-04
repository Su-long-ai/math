# A flexible superlinear first-prime scale pays the full row-principal bank

Date: 2026-12-04.

This note combines:

- the proof of \`one-prime-ell2-heavy-mass-inverse.md\`;
- the source-specific row-principal square budget in
  \`support-actual-positive-row-principal-t-square-budget.md\`.

The key observation is that the one-prime inverse does not need the first
prime scale to sit at the **largest** admissible value
\(\lambda^4n^2/D\).

For a band amplitude

\[
                         \lambda\ge n^{-\sigma},
 \qquad
                         0\le\sigma<1/5,
\]

one may choose a fixed superlinear bank

\[
                         P=n^{1+\beta}
\]

with

\[
 \boxed{
   \sigma<\beta<
   \min(1-4\sigma,\,2/3).
 }
 \tag{1}
\]

The interval is nonempty precisely because \(\sigma<1/5\).

At this scale:

1. the one-prime conditioning/Cauchy proof remains valid after the obvious
   scale substitution;
2. the true prime-pool collision deletion remains negligible;
3. the light/heavy threshold and Parseval upper adjust transparently;
4. the **entire unnormalized row-principal prime-bank square** is already
   below the scalar fifth-scale target.

Thus the source-specific principal zero mode does not require the maximal
first-prime scale.

## 1. Parameterize the first-prime bank by an arbitrary \(P\)

Use exactly the two-role preparation of
\`one-prime-ell2-heavy-mass-inverse.md\`.

Let

\[
 \mathcal P(P)
 =
 \{p\in[cP,CP]:
   p\equiv11\pmod{12}\}
\]

after deleting the finitely many coefficient-bad primes.

For any polynomial scale \(P=n^{1+\beta+o(1)}\),

\[
 \boxed{
   N_{\mathcal P}:=|\mathcal P(P)|
   \gg {P\over\log n}.
 }
 \tag{2}
\]

Every nonzero polynomial-height exact score difference has only \(O(1)\)
prime divisors in this fixed-ratio bank.

The fixed congruence class preserves all current C01 compatibility:

\[
                         p\equiv3\pmod4,
 \qquad
                         p\equiv2\pmod3.
\]

## 2. The residue-conditioning error gives the upper scale constraint

After the physical root-collision deletion, the first conditioning step
partitions an actual two-role chord polynomial by its exact score modulo
\(p\).

The weighted Cauchy lower is

\[
                         |U_p|^2-{pD\over n^2}.
 \tag{3}
\]

On the amplitude band,

\[
                         |U_p|\gg\lambda^2.
\]

Hence the same pointwise \(\gg\lambda^4\) lower survives whenever

\[
 \boxed{
   {PD\over n^2}
   \le c_0\lambda^4
 }
 \tag{4}
\]

for a sufficiently small fixed \(c_0\).

Equivalently,

\[
 \boxed{
   P\ll {\lambda^4n^2\over D}.
 }
 \tag{5}
\]

The old note chose \(P\) comparable to the right side.  Nothing in this
Cauchy step requires equality.

## 3. The root-collision deletion gives the lower scale constraint

For one prime \(p\), delete roots belonging to a nontrivial collision

\[
                         P(x)\equiv P(y)\pmod p.
\]

Summed over the whole bank, the number of lost root incidences is

\[
                         M^{o(1)}n^2
 \tag{6}
\]

because each nonzero exact polynomial difference has only \(O(1)\) bank
prime divisors.

Therefore the average loss per retained prime is

\[
                         M^{o(1)}{n^2\over N_{\mathcal P}}
 \ll
                         M^{o(1)}{n^2\log n\over P}.
 \tag{7}
\]

To keep both role sums larger than a fixed fraction of
\(\lambda n\), it is enough that

\[
 \boxed{
   P\gg n\lambda^{-1}\log n\,M^{o(1)}.
 }
 \tag{8}
\]

At

\[
 \lambda\ge n^{-\sigma},
 \qquad
 P=n^{1+\beta},
\]

this is exactly

\[
                         \beta>\sigma
\tag{9}
\]

with fixed slack.

## 4. Flexible light/heavy threshold

Let \(H_P(L)\) denote the total true heavy mass with \(c_t>L\) which is
actually seen by at least one retained prime in \(\mathcal P(P)\) and
passes the same six nonzero physical score-contrast masks.

The total discarded base weight summed over the first-prime bank is

\[
                         O\!\left({H_P(L)\over n^2}\right).
 \tag{10}
\]

To retain a positive proportion of the \(N_{\mathcal P}\) primes with
discarded weight at most a fixed fraction of the pointwise
\(\lambda^4\) lower, it suffices that

\[
 \boxed{
 H_P(L)
 \le
 c_1\,\lambda^4n^2N_{\mathcal P}
 \asymp
 c_1\,{\lambda^4n^2P\over\log n}.
 }
 \tag{11}
\]

This is the scale-flexible version of the old hypothesis.  At the maximal
choice

\[
 P\asymp{\lambda^4n^2\over D},
\]

(11) becomes the previous threshold

\[
                         H(L)
 \ll
 {\lambda^8n^4\over D\log n}.
\]

Thus no proof step is changed; only the chosen bank size changes the
light/heavy threshold.

If (11) fails, the large **marked** heavy branch is already present at the
chosen scale \(P\), which is precisely the positive supplier alternative
wanted from the inverse.

## 5. Flexible Parseval upper on the light branch

After deleting the marked heavy levels, each retained prime has a real
test \(V_p\) with

\[
                         |V_p|\gg\lambda^4
\]

on the common band subset \(E'\), spectrum in
\(p\mathbb Z\setminus\{0\}\), total positive weight at most one, and each
actual scalar coefficient bounded by \(L/n^2\).  Hence

\[
                         \|V_p\|_2^2\le {L\over n^2}.
\tag{12}
\]

Average over the \(N_{\mathcal P}\) good primes.  A nonzero exact frequency
belongs to only \(M^{o(1)}\) bank supports, so

\[
 \left\|
 {1\over N_{\mathcal P}}
 \sum_pV_p
 \right\|_2^2
 \le
 M^{o(1)}
 {L\over n^2N_{\mathcal P}}.
\tag{13}
\]

Therefore

\[
 \boxed{
 |E'|
 \le
 M^{o(1)}
 {L\over\lambda^8n^2N_{\mathcal P}}
 \ll
 M^{o(1)}
 {L\log n\over\lambda^8n^2P}.
 }
 \tag{14}
\]

At the old maximal scale this specializes to the published

\[
                         D L\lambda^{-12}\log n/n^4.
\]

Thus the one-prime inverse proof is genuinely scale-flexible.

## 6. A legal superlinear window for every \(\sigma<1/5\)

Set

\[
                         P=n^{1+\beta}.
\]

Condition (8) requires

\[
                         \beta>\sigma.
\]

Condition (5), using \(\lambda\ge n^{-\sigma}\), requires

\[
                         \beta<1-4\sigma
\]

with fixed slack, since \(D=M^{o(1)}\).

For the principal-bank payment below we additionally impose

\[
                         \beta<2/3.
\]

Hence choose

\[
 \boxed{
 \sigma<\beta<
 \min(1-4\sigma,2/3).
 }
 \tag{15}
\]

This interval is nonempty because

\[
 \sigma<1-4\sigma
 \quad\Longleftrightarrow\quad
 \sigma<1/5,
\]

and \(\sigma<1/5<2/3\).

So the full amplitude range of the current one-prime inverse admits a
superlinear first-prime bank below \(n^{5/3}\).

## 7. Full unnormalized principal-bank payment

For the true exact-level positive source, define

\[
 P_p(t)
 =
 \sum_g{C_{p,g}(t)^2\over n^2N_{p,g}^3}.
\]

The source-specific principal theorem gives

\[
 \sum_tP_p(t)^2
 \le
 M^{o(1)}
 {R_p^2\over n^4}.
\tag{16}
\]

Because the score-row index lies in \(\mathbf F_p\),

\[
                         R_p\le p\asymp P.
\]

Therefore

\[
 \boxed{
 \sum_tP_p(t)^2
 \le
 M^{o(1)}
 {P^2\over n^4}.
 }
 \tag{17}
\]

The bank contains \(M^{o(1)}P\) primes.  Even without using the normalized
prime average from §5,

\[
 \boxed{
 \sum_{p\in\mathcal P(P)}
 \sum_tP_p(t)^2
 \le
 M^{o(1)}
 {P^3\over n^4}.
 }
 \tag{18}
\]

At \(P=n^{1+\beta}\),

\[
                         {P^3\over n^4}
 =
                         n^{-1+3\beta}.
\tag{19}
\]

For every fixed \(\beta<2/3\),

\[
 \boxed{
 \sum_{p,t}P_p(t)^2
 \le
 n^{1-o(1)}
 }
 \tag{20}
\]

with room to spare after choosing fixed slack.

Thus the row-principal contribution satisfies the current scalar
fifth-scale prime/level square budget on the same legal bank used by the
one-prime inverse.

## 8. What this closes and what it does not

This closes the **source-specific row-principal bank** in the
upper-amplitude regime covered by the one-prime inverse, provided the first
prime is selected at any scale in the legal window (15).

It does not prove that every later argument written for the maximal prime
scale can be transplanted automatically.  A downstream theorem which
explicitly requires

\[
                         p\asymp\lambda^4n^2/D
\]

for a geometric reason must be rechecked.

But the first-prime inverse itself, the injective-root cleanup, the
\(p\equiv11\pmod{12}\) restrictions, and the true fixed-level
row-principal scalar ledger are all compatible with (15).

The centered \(Q_g\) source and the current zero-curl / broad-code P0
remain separate issues.

## 9. Updated division of labor

For this one-prime source:

\[
 \boxed{
 \begin{array}{ll}
 \text{multi-prime / complete-projector entropy upper}
   & \textbf{CLOSED},\\[1mm]
 \text{actual row-principal zero mode}
   & \textbf{PAID on a legal flexible bank},\\[1mm]
 \text{row-centered / broad-code source routing}
   & \textbf{still the live scalar problem}.
 \end{array}
 }
\]

The unrestricted scalar eighth remains OPEN.
