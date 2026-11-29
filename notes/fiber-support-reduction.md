# Defect-support reduction

## Setup

Let \(Q\) be the admissible set of ordered four-variable blocks produced by the exact nondegenerate decomposition. For a block
\[
q=(x_1,x_2,y_1,y_2),
\]
write
\[
L(q)=P(x_1)+P(x_2)-P(y_1)-P(y_2),
\qquad
H(q)=x_1+x_2-y_1-y_2.
\]

For \(l,h\in\mathbb Z\), define
\[
c(l,h)=\#\{q\in Q:L(q)=l,\ H(q)=h\},
\qquad
r(l)=\sum_h c(l,h).
\]

The unrestricted four-vs-four collision count at a fixed cubic level has the standard form
\[
\sum_l r(l)^2.
\]
If the exact eight-variable nondegenerate conditions only remove tuples, then the desired count is bounded above by this quantity for a suitable enlarged local class \(Q\).

## Conditional lemma

Assume, uniformly in nonzero \(l\),

\[
\max_h c(l,h)\ll_\eta M^\eta
\tag{F}
\]
and
\[
|\operatorname{supp}_h c(l,h)|
\ll_\eta M^\eta |A|.
\tag{S}
\]

Then
\[
r(l)\ll_\eta M^{2\eta}|A|.
\]

Also
\[
\sum_l r(l)=|Q|\le |A|^4.
\]

Consequently
\[
\sum_l r(l)^2
\le \left(\max_l r(l)\right)\sum_l r(l)
\ll_\eta M^{2\eta}|A|^5.
\]

Taking \(\eta=\varepsilon/2\) gives the target \(M^\varepsilon|A|^5\).

## Why this is attractive

The recovered fixed-defect work is already very close to (F): divisor factorization controls solutions once both a cubic level and a linear defect are fixed.

Thus the genuinely new statement to target is (S): at one nonzero cubic level, only about \(|A|\) linear defects can occur in the surviving nondegenerate class.

This formulation avoids summing a worst-case fixed-\(h\) estimate over an ambient interval of length \(M\).

## Caveat

The exact private Lean statement is not currently present in this repository. Before formalizing (S), verify that:

1. the local class \(Q\) can be chosen so that the global eight-variable conditions only shrink \(\sum_l r(l)^2\);
2. the already-proved fixed-\(h\) result actually implies (F) for this \(Q\);
3. zero cubic levels and all previously separated degeneracies are excluded or handled separately.

## Relation to the six-chord reduction

If (S) fails, take many distinct \(h\)-fibers at one fixed \(l\). Pairing/energy arguments among those fibers naturally produces a higher-order configuration. The recovered \`#5737\` endpoint is exactly of this flavor: six cubic chords with twelve distinct endpoints and three additive relations among their chord values.

This suggests two equivalent attack surfaces:

- prove (S) directly; or
- prove that too many \(h\)-fibers force an impossible / sufficiently sparse full-length six-chord configuration.
