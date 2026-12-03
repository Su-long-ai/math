# Padded composite five-root route: exact-shift dispersion forces a short-menu / Hilbert-synthesis dichotomy

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** synthesis theorem / routing result.  It shows that a short composite score-shift menu cannot be the generic closure mechanism on an exponent-relevant same-level residual; the generic branch must be handled by weighted synthesis across original row pairs.  Scalar eighth remains OPEN.

The padded-composite five-root terminal has a very strong local statement:

* at fixed/subpower amplitude the original positive inverse supplies a legal
  source-known composite
  \[
                           m=pq=M^{1-o(1)},                 \tag{1}
  \]
  with \(m\mid t\);
* if, after fixing one source quartet and one target root, the exact
  cross-pair score shift
  \[
                           \tau=C_{\rm target}-C_{\rm source}
  \]
  belongs to an \(M^{o(1)}\) prefix menu, then the unread target mate is
  recovered modulo \(m\), hence with \(M^{o(1)}\) integer ambiguity.

The remaining question was whether the generic same-level source can be
compressed to such a short \(\tau\)-menu.

The exact-shift dispersion theorem in
\`notes/c02-exact-pair-score-shift-dispersion.md\` shows that the answer is
**no on every exponent-relevant generic branch**: broad \(\tau\)-support is
forced locally.

## 1. Fixed exact \(\tau\) is already fourth scale

Write a physical four-root record as
\[
              q=(U,V),
\qquad
              D(q)=T(U)-T(V),
\]
where \(T\) is the exact same-sign binary cubic pair score.

For two records \(q_0,q_1\) with
\[
              D(q_0)=D(q_1),
\]
put
\[
              \tau=T(U_1)-T(U_0)=T(V_1)-T(V_0).            \tag{2}
\]

The uniform exact binary pair-score fibre theorem implies that, for one
fixed base record \(q_0\) and one exact integer \(\tau\),
\[
 \boxed{
 \#\{q_1:\ D(q_1)=D(q_0),\ \Delta T=\tau\}
 \le M^{o(1)}.
 }                                                           \tag{3}
\]

Summing over all \(O(n^4)\) base records,
\[
 \boxed{
 \mathcal E_\tau
 \le M^{o(1)}n^4.
 }                                                           \tag{4}
\]

Therefore any **global exact shift menu**
\[
                         \mathcal T
\]
of size \(K\) contributes at most
\[
 \boxed{
 \sum_{\tau\in\mathcal T}\mathcal E_\tau
 \le M^{o(1)}K n^4.
 }                                                           \tag{5}
\]

In particular
\[
                         K\le n^{1-o(1)}
\]
is already fifth scale before using the critical composite \(m\).

So a genuine exact-\(\tau\) compression of the generic same-level family
would not merely feed the five-root terminal; it would pay the branch by
the simpler exact pair-score theorem.

## 2. A super-fifth branch is locally broad in exact \(\tau\)

Suppose a same-level physical subfamily has
\[
                         E\ge n^{5+\delta-o(1)}.             \tag{6}
\]

Let \(N\le n^4\) be the number of base records occurring in it.
After deleting vertices below half the average target degree, a positive
fraction of the pair mass lies at base records \(q_0\) with
\[
                         d(q_0)\gg E/N.
\]

By (3), one exact \(\tau\) accounts for only \(M^{o(1)}\) targets at that
base.  Hence every retained high-degree base sees at least
\[
 \boxed{
 d(q_0)M^{-o(1)}
 }
 \tag{7}
\]
different exact score shifts.

In the extremal \(N\asymp n^4\) case, (6) gives
\[
 \boxed{
 \#\operatorname{supp}_{q_0}(\tau)
 \ge n^{1+\delta-o(1)}
 }                                                           \tag{8}
\]
on a positive fraction of the pair mass.

This is stronger than a merely global support lower.  The shift broadness
is anchored at the actual source record itself.

Consequently a prefix menu of size \(M^{o(1)}\), or even
\(n^{1-o(1)}\), cannot cover a power-dense part of a genuine super-fifth
generic residual.

## 3. Short-menu branch versus broad-shift branch

The padded-composite route therefore has a canonical dichotomy.

### Branch A — exact \(\tau\)-compressed

For a positive subfamily, after fixing the source quartet and target
anchor, the admissible exact shifts lie in a menu of size
\[
                         K\le n^{1-o(1)}.
\]

Then (5) already gives
\[
                         M^{o(1)}n^5.                       \tag{9}
\]

If the menu is only modular modulo the legal critical composite
\(m=pq=M^{1-o(1)}\), the five-root padded-composite terminal converts it to
the same fifth-scale conclusion.

This is a closed / payable structural branch.

### Branch B — exact \(\tau\)-broad

Every exponent-relevant base record sees
\[
                         n^{1+\delta-o(1)}
\]
or the corresponding local-degree number of different exact shifts.

On this branch, searching for a short \(\tau\)-forecast is the wrong
successor.  The broadness itself must be exploited by an operator/incidence
theorem.

## 4. Why the four-state \((\tau,z)\) code does not rescue a pointwise menu

The anchored four-state rank calculation gives a second independent
reason not to search for an algebraic short code.

With one source quartet and one target root fixed, the remaining target
surface has two algebraic degrees of freedom, and
\[
                        (\tau,z)
\]
has generic Jacobian rank two.

Thus the same-level equation does not force the code onto a bounded family
of curves.  The fixed-carry theorem's
\[
                        \ell^2_{\tau,z}
\]
upper cannot be converted to a short-support statement by formal
elimination.

The exact-shift theorem above says more: on a genuinely excessive branch,
the first coordinate \(\tau\) must actually be broad at almost every hard
base.

So both the algebraic and positive-energy viewpoints point to the same
routing decision.

## 5. The broad-\(\tau\) branch is already controlled inside one original row pair

The new integrator theorem
\`notes/integrator-fixed-row-pair-all-score-energy.md\`
changes the broad-branch target substantially.

Fix

* one exact nonzero scalar level \(t\);
* one ordered pair of original native rows \(g,h\);
* their row populations \(N_g\asymp G,\ N_h\asymp H\).

For the physical four-state array, after summing **all alternate score
planes** with the same exact/modular shift \(\tau\), the fixed-row-pair
product-difference incidence obeys
\[
 \boxed{
 I^{(t)}_{g,h}(\tau,c)
 \le M^{o(1)}\min(G,H).
 }                                                           \tag{10}
\]

More importantly, its complete squared energy satisfies
\[
 \boxed{
 \sum_{\tau,c\ne0}
 |\mathcal N^{g,h}_{\tau,c}|^2
 \ll
 M^{o(1)}
 {n^{-8}\over\max(G,H)}.
 }                                                           \tag{11}
\]

No alternate-score occupancy factor \(d_C\), no score-plane Cauchy and no
short \(\tau\)-support is used.

Thus broad exact \(\tau\) is **not** an obstruction once the original row
pair is retained.

The only remaining loss is synthesis across distinct original row pairs:
\[
                         \mathcal N_{\tau,c}
   =\sum_{g,h}\mathcal N^{g,h}_{\tau,c}.                    \tag{12}
\]

## 6. Strongest replacement for the padded supplier P0

The generic padded-composite route should therefore no longer be phrased as

> prove a short five-root \(\tau\)-menu.

The correct replacement is

> **prove a Hilbert-valued synthesis theorem across original row pairs,
> retaining the row-normalized coefficients \(1/(n^2N_g)\), whose diagonal
> row-pair blocks use (11) and whose off-diagonal blocks use the existing
> cross-row Gram / cross-\(\delta\) bound.**

If such a synthesis has only square-root / \(M^{o(1)}\) loss across the
active row-pair family, the broad-\(\tau\) generic stratum reaches the
required physical energy scale directly.

The critical composite \(m=pq\) then remains useful in exactly the right
role:

* it closes any exceptional branch on which \(\tau\) genuinely compresses;
* it is not forced to serve as the generic mechanism.

## 7. Supplier interpretation

This produces a clean supplier dichotomy at the current frontier.

\[
\boxed{
\begin{array}{ll}
\text{prefix / exact shift compresses}
   &\Longrightarrow \text{ five-root CRT or exact-\(\tau\) fourth-scale payment},\\[2mm]
\text{shift remains broad}
   &\Longrightarrow \text{ row-pair Hilbert synthesis, not another prime/menu search}.
\end{array}
}
\tag{13}
\]

So the absence of a generic short \(\tau\)-menu is no longer merely an
obstruction.  It identifies the exact alternative analytic object that
must carry the remaining mass.

This also explains why global pair-score sparsity, fixed-carry
\(\ell^2\)-control and algebraic code elimination all failed to finish the
padded route: the unresolved information is in the coherent sum over
**different original row pairs**, not inside one score plane or one
five-root fibre.
