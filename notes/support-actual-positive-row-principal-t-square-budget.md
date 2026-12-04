# The actual positive row-principal source has a uniform full-\(t\) square budget

Date: 2026-12-04.

This strengthens
\`support-actual-positive-source-row-principal-is-tiny-row-only.md\`.

The previous note proved that, at one exact nonzero level \(t\), the
row-principal fraction in an original score row \(g\) is at most
\(M^{o(1)}/N_g\).

Here we sum the **actual principal mass over all exact levels before any
large/tiny-row split**.  For every fixed genuine first prime \(p\),

\[
 \boxed{
   \sum_{t\ne0} P_p(t)^2 \le M^{o(1)},
 }
\]

where \(P_p(t)\) is the squared Hilbert norm of the row-principal projection
of the true fixed-\(t\) positive source.

This is a per-prime theorem.  A later scalar integration must retain the
actual outer prime-pool averaging/normalization; no unnormalized
\(\sum_p\) claim is made here.

## 1. Exact row notation

Fix one genuine first prime \(p\).  Its original score rows are

\[
 \mathcal R_g,
 \qquad
 N_g=|\mathcal R_g|.
\]

For the exact integer cubic score \(\omega(c)\), put

\[
 C_g(t)
 =
 \#\{(c,c')\in\mathcal R_g^2:
      \omega(c)-\omega(c')=t\}.
 \tag{1}
\]

After any monotone physical deletions used by the live scalar source, the
same notation may denote the surviving count; every bound below only
improves.

The uniform binary cubic difference fibre gives

\[
 \boxed{
   C_g(t)\le D\,N_g,
   \qquad D=M^{o(1)},
 }
 \tag{2}
\]

uniformly in \(g,t\ne0\).

Also, before deletion,

\[
 \sum_t C_g(t)=N_g^2.
 \tag{3}
\]

After deletion we retain the upper bound

\[
 \sum_t C_g(t)\le N_g^2.
 \tag{4}
\]

## 2. Exact principal mass at one level

On

\[
 \mathsf H_g
 =
 \ell^2(\mathcal R_g^2,\omega_g),
 \qquad
 \omega_g={1\over n^2N_g},
\]

the true fixed-level source is

\[
 f_{g,t}
 =
 {\bf1}_{\{(c,c'):\omega(c)-\omega(c')=t\}}.
\]

The row-principal projection is

\[
 P_gf
 =
 \bar f_g\,\mathbf1_g,
 \qquad
 \bar f_g
 =
 {1\over N_g^2}
 \sum_{e\in\mathcal R_g^2}f(e).
\]

Hence, exactly,

\[
 \|P_gf_{g,t}\|_{\mathsf H_g}^2
 =
 {C_g(t)^2\over n^2N_g^3}.
 \tag{5}
\]

Define the total row-principal mass at \((p,t)\) by

\[
 \boxed{
   P_p(t)
   :=
   \sum_g
   {C_g(t)^2\over n^2N_g^3}.
 }
 \tag{6}
\]

This is not the full positive mass

\[
 W_p(t)
 =
 {1\over n^2}
 \sum_g{C_g(t)\over N_g};
\]

rather \(P_p(t)\le W_p(t)\) is the exact squared norm of the analytic
row-principal part of the true source.

## 3. First linearization: principal mass is controlled by the known \(J_t\)

From (2),

\[
 C_g(t)^2
 \le
 D N_g\,C_g(t).
\]

Therefore

\[
 \boxed{
 P_p(t)
 \le
 {D\over n^2}
 \sum_g{C_g(t)\over N_g^2}.
 }
 \tag{7}
\]

In the current C04 notation,

\[
 J_{p,t}
 :=
 \sum_g{C_g(t)\over N_g^2},
\]

so

\[
 \boxed{
   P_p(t)\le {D\over n^2}J_{p,t}.
 }
 \tag{8}
\]

Thus every existing hard-level upper for \(J_{p,t}\) automatically gives a
stronger source-specific upper for the true row-principal piece.

## 4. Cross-row exact-difference energy

For two original rows \(g,h\), use (2) and (4):

\[
\begin{aligned}
\sum_t C_g(t)C_h(t)
&\le
\bigl(\max_t C_g(t)\bigr)
\sum_t C_h(t)\\
&\le
D N_g\,N_h^2.
\end{aligned}
\]

Interchanging \(g,h\) gives

\[
\sum_t C_g(t)C_h(t)
\le
D N_h\,N_g^2.
\]

Hence

\[
 \boxed{
 \sum_t C_g(t)C_h(t)
 \le
 D\,N_gN_h\min(N_g,N_h).
 }
 \tag{9}
\]

No incidence theorem is used here; this is the exact-score fibre bound plus
the two row populations.

## 5. Full-\(t\) principal square budget at one prime

Square (7) and sum over \(t\):

\[
\begin{aligned}
\sum_tP_p(t)^2
&\le
{D^2\over n^4}
\sum_t
\left(
 \sum_g{C_g(t)\over N_g^2}
\right)^2\\
&=
{D^2\over n^4}
\sum_{g,h}
{\sum_t C_g(t)C_h(t)\over N_g^2N_h^2}.
\end{aligned}
\tag{10}
\]

Insert (9):

\[
\sum_tP_p(t)^2
\le
{D^3\over n^4}
\sum_{g,h}
{1\over\max(N_g,N_h)}.
\tag{11}
\]

Let

\[
 R_p=\#\{g:N_g>0\}.
\]

Every nonempty row has \(N_g\ge1\), so

\[
 \sum_{g,h}{1\over\max(N_g,N_h)}
 \le
 R_p^2.
\tag{12}
\]

Also

\[
 R_p
 \le
 \sum_gN_g
 \le
 n^2
\tag{13}
\]

because the score rows partition the ordered physical chord population.

Combining (11)--(13),

\[
 \boxed{
   \sum_tP_p(t)^2
   \le
   D^3
   =
   M^{o(1)}.
 }
 \tag{14}
\]

The \(t=0\) level may either be included in this estimate or removed by its
existing exact-zero payment; the live scalar branch uses \(t\ne0\).

## 6. A slightly sharper row-size summation

Equation (11) itself can be useful when the active row profile is known:

\[
 \boxed{
 \sum_tP_p(t)^2
 \le
 {D^3\over n^4}
 \sum_{g,h}
 {1\over\max(N_g,N_h)}.
 }
 \tag{15}
\]

For example, if every active row has \(N_g\ge H\), then

\[
 \sum_tP_p(t)^2
 \le
 {D^3R_p^2\over n^4H}.
 \tag{16}
\]

Thus the earlier large-row suppression is already contained in the
all-level square budget.

## 7. Vector-valued provenance

The formula (5) is scalar because the actual positive source coefficient is
the indicator of the exact-\(t\) graph.

If each live record carries an additional Hilbert vector \(u_e\), the
source-specific principal estimate remains valid in the form

\[
 \|P_g u_t\|^2
 \le
 {C_g(t)\over N_g^2}\|u_t\|^2
 \le
 {D\over N_g}\|u_t\|^2,
\tag{17}
\]

as already proved in the preceding note.

The full-\(t\) scalar square budget (14), however, is specifically the
ledger for the **original positive unit coefficient**.  An arbitrary
Hilbert decoration can change the cross-\(t\) correlations and should not
be substituted into (14) without a separate square-function theorem.

## 8. Relation to the scalar target

The current scalar ledger asks for a bound of the form

\[
 \sum_{p,t}W_p(t)^2
 \ll n^{1+o(1)}
\]

with the exact prime-pool normalization coming from the first-prime
extraction.

Equation (14) proves the much smaller principal contribution **for each
fixed first prime**.

It does not by itself justify the unnormalized step

\[
 \sum_p\sum_tP_p(t)^2
 \ll n^{1+o(1)},
\]

because the genuine first-prime pool may contain more than \(n\) primes at
some scales.  One must preserve the actual averaging coefficient from the
one-prime inverse before globalizing (14).

This guardrail is important: the row-principal source is now very small,
but the prime-pool sampling measure cannot be silently changed.

## 9. Status

**PROVED**

\[
 \boxed{
 P_p(t)\le {M^{o(1)}\over n^2}J_{p,t}
 }
\]

and

\[
 \boxed{
 \sum_tP_p(t)^2\le M^{o(1)}
 \quad\text{for every fixed genuine first prime }p.
 }
\]

This removes the large/tiny-row distinction at the level of one-prime
principal energy.

**OPEN**

Only the exact outer prime-pool integration / placement into the scalar
source remains before declaring the row-principal branch globally paid.

The multi-prime/complete-projector entropy upper itself remains CLOSED.


## 10. Prime-row cardinality gives a scale-sensitive strengthening

For a fixed first prime \(p\), the original score-row index is a residue

\[
                         g\in\mathbf F_p.
\]

Therefore

\[
 \boxed{
 R_p=\#\{g:N_g>0\}\le \min(p,n^2).
 }
 \tag{18}
\]

Returning to the sharper estimate (11) rather than discarding the row
cardinality,

\[
 \boxed{
 \sum_tP_p(t)^2
 \le
 D^3\,{\min(p,n^2)^2\over n^4}.
 }
 \tag{19}
\]

In particular, on one fixed-ratio prime bank

\[
                         p\asymp P\le n^2,
\]

\[
 \boxed{
 \sum_tP_p(t)^2
 \le
 M^{o(1)}{P^2\over n^4}.
 }
 \tag{20}
\]

If the bank contains \(M^{o(1)}P\) primes, even the completely
**unnormalized** bank sum obeys

\[
 \boxed{
 \sum_{p\asymp P}\sum_tP_p(t)^2
 \le
 M^{o(1)}{P^3\over n^4}.
 }
 \tag{21}
\]

Thus the row-principal source is automatically at the scalar target

\[
 \sum_{p,t}P_p(t)^2\le n^{1+o(1)}
\]

throughout every bank with

\[
 \boxed{
 P\le n^{5/3-o(1)}.
 }
 \tag{22}
\]

For a selectable superlinear bank

\[
 P=n^{1+\beta},
\]

the principal contribution is

\[
 M^{o(1)}n^{-1+3\beta},
\tag{23}
\]

so any fixed \(\beta<2/3\) is far below the fifth-scale allowance.

This scale statement uses no prime averaging.  If the surrounding
one-prime inverse carries its genuine normalized prime average, (20)
becomes still stronger.

For banks above \(n^{5/3}\), equation (19) remains the correct starting
point; no claim of automatic global payment is made without the actual
prime-sampling normalization or further row-population information.
