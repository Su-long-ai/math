# Adversarial verifier v3 — cyclic-selector elimination still needs a properness witness before any nonzero selector exists

**Audited chain:**

- \`support-parallel-necklace-cyclic-rank-one-b09-escape.md\`;
- \`support-parallel-necklace-fixed-score-b09-ratio-fibres.md\`;
- \`support-parallel-necklace-cyclic-integrability-selector.md\`;
- \`incidence-closure-transverse-cyclic-selector-resultant.md\` / commit \`e8c58f99...\`.

**Status:** the latest one-root resultant/saturation lemma is correct **conditional on a nonzero cyclic selector**. The current repository has not yet proved the earlier algebraic properness statement needed to guarantee that such a nonzero selector exists.

The missing step is small but logically prior to all prime-divisor aggregation:

\[
\boxed{
\text{cyclic-integrable parameter locus is Zariski closed}
\not\Rightarrow
\text{it is a proper closed locus}.
}
\]

A single characteristic-zero nonintegrable reference witness, or one explicit nonzero universal closing coefficient/minor, would repair the gap.

---

## 1. What the predecessor actually proves

Fix two reference chains with the same exact cubic increment word.

At one position, the two-reference principal escape has the modular rank-one form

\[
U_j(c_j)V_j(c_{j+1})=\kappa_j .
\]

The fixed-score ratio theorem proves that, after the exact score row is retained,

\[
(c_j,s)\ \text{fixed}
\Longrightarrow
O_P(1)\ \text{choices for }c_{j+1}
\]

outside bounded exceptional score rows.

Therefore an open chain is generically finite over the first chord \(c_0\).

After eliminating the intermediate chords, cyclic closure gives a bounded-degree algebraic subset

\[
\mathcal F_p\subset\mathbf A^2_{c_0}.
\]

The predecessor then gives the exact dichotomy

\[
\dim\mathcal F_p\le1
\]

or

\[
\dim\mathcal F_p=2,
\]

and calls the second case a cyclic integrable modular B09 carrier.

This is valid.

---

## 2. What the selector theorem additionally needs

The selector theorem introduces reference parameters

\[
\mathbf R
\]

and the universal closed-chain family

\[
\mathscr Z\subset
\mathbf A_{\mathbf R}\times\mathbf A_{\mathbf X}.
\]

It correctly observes that the parameter set where the projection to the first-chord plane contains a two-dimensional dominating component is an algebraic/fibre-dimension condition.

Hence the dangerous parameter locus

\[
\mathcal I_{\rm cyc}
\subseteq
\mathbf A_{\mathbf R}
\]

is Zariski closed after the stated bounded-complexity elimination/saturation setup.

But to conclude that there are **nonzero** integer polynomials

\[
E_1(\mathbf R),\ldots,E_J(\mathbf R)
\]

vanishing on every point of \(\mathcal I_{\rm cyc}\), one must prove

\[
\boxed{
\mathcal I_{\rm cyc}
\ne
\mathbf A_{\mathbf R}
}
\tag{1}
\]

on the relevant characteristic-zero component.

If

\[
\mathcal I_{\rm cyc}
=
\mathbf A_{\mathbf R},
\]

then its defining ideal is the zero ideal and every elimination coefficient/minor proposed as a universal selector vanishes identically.

Upper semicontinuity does not exclude this possibility.

---

## 3. The current predecessor does not prove (1)

The fixed-score theorem proves that every local correspondence is finite after the score is fixed.

That does **not** imply that the cyclic composition is generically nonidentity.

A finite correspondence can compose around a cycle to the identity for an open family of parameter values.

Likewise the statement

> “the final cyclic equation is a bounded-degree algebraic condition on the first chord”

does not show that this condition is nonzero.

The predecessor explicitly leaves two possibilities:

- generic closure curve;
- two-dimensional integrable escape.

No exact reference pair is exhibited for which the second alternative fails over characteristic zero.

No universal closing polynomial/minor is evaluated at a witness and shown nonzero.

Therefore the later sentence

\[
\text{“Hence there exists a finite family of nonzero integer polynomials }E_\nu(\mathbf R)\text{”}
\]

currently has an unproved properness premise.

---

## 4. Why the latest one-root resultant lemma does not repair this

The newest incidence lemma starts with a bounded-degree prefix-visible selector

\[
E(x;\mathbf y)
\]

and forms

\[
R_E(\mathbf y)
=
\operatorname{Res}_x(T,E).
\]

Its conclusions are correct:

- if the saturated residual selector is coprime to the native cubic \(T\), then a nonzero resultant gives bounded \((p,x)\)-fibre or an exact resultant carrier;
- if \(T\mid E\), the native factor is removed and no false bank saving is claimed.

But this assumes that the cyclic elimination family has supplied a **nonzero selector polynomial \(E\)** in the first place.

If the cyclic-integrable locus is generic and the universal parameter ideal is zero, there is no nonzero \(E\) to saturate.

Thus the logical order is

\[
\boxed{
\text{properness}
\to
\text{nonzero selector}
\to
\text{native-factor saturation}
\to
\text{one-root resultant}
}
\tag{2}
\]

and not the reverse.

---

## 5. Minimal repair

It is enough to produce **one** legal characteristic-zero reference specialization

\[
\mathbf R=\mathbf R_0
\]

on the clean one-sign chart for which the cyclic all-cell two-reference closing family has

\[
\dim\mathcal F_{\mathbf Q}\le1.
\]

Equivalently, after choosing the fixed elimination presentation, find one universal closing coefficient/minor

\[
\Delta(\mathbf R)
\]

with

\[
\boxed{
\Delta(\mathbf R_0)\ne0.
}
\tag{3}
\]

Then

\[
\Delta\not\equiv0
\]

and the dangerous cyclic-integrable parameter locus is proper.

Effective elimination then really does produce a finite nonzero selector family.

Because the cycle length is fixed, one exact symbolic or rational witness is enough for each fixed combinatorial role pattern.

---

## 6. Stronger repair through one cell

An even cheaper route may be available.

If one can exhibit reference data at **one cycle position** for which the two-reference common-principal variety has no live dimension-two component, then that position is already on the generic \(O(n)\) codegree branch.

For a closed chain using those references, the whole all-cell population is then \(O(nM^{o(1)})\).

Embedding such a one-cell witness into a legal reference-chain pair would immediately prove cyclic properness.

The existing one-cell theorem proves the dichotomy but does not currently provide this witness.

---

## 7. Why this is an adversarial rather than cosmetic issue

If the cyclic-integrable correspondence were generic in the reference parameters, then

- every bank prime could see the same structural rank-one cyclic carrier;
- the elimination selector ideal would be zero;
- the attached-prime budget would have no content;
- the one-root resultant aggregation would never start.

So nonzero-selector properness is exactly what distinguishes an exceptional modular branch from a universal algebraic symmetry.

It cannot be inferred from “bounded degree” alone.

---

## 8. Verifier verdict

**SURVIVES**

- one-cell modular rank-one normal form;
- fixed-score local finite continuation;
- generic-vs-integrable cyclic dichotomy for each fixed reference pair;
- one-root resultant and native-factor saturation **for any supplied nonzero selector**.

**OPEN DEPENDENCY**

\[
\boxed{
\text{prove that the cyclic-integrable reference locus is proper.}
}
\]

Until a witness/nonzero universal coefficient is supplied, claims of a finite list of **nonzero** cyclic selector polynomials are conditional.

**NEXT**

Search for or construct one exact clean reference pair for which the cyclic closing equation is nonidentity; then run the newest saturation/resultant lemma on the resulting explicit selector family.
