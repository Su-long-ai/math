# Existing supersingular source already supplies a genuine same-slot composite, but it is subcritical

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** positive interface extracted from an existing hereditary pure-cube source.  It is a genuine multi-divisor same-slot supplier of depth \(n^{1+\theta}\), but leaves a fixed-power lift deficit at critical height.  Scalar eighth remains OPEN.

The note
\`support-pure-transverse-supersingular-axes.md\` is usually read as a
geometric source of many common supersingular models.  Its optional
common-score strengthening contains a direct five-root supplier which is
worth isolating.

## 1. Fixed label tuple

Assume the hereditary pure-cube excess
\[
                         T\ge n^{5+\delta-o(1)}.
\]
Fix
\[
                         0<\theta<\delta/4.
\]
The source constructs, for nearly all eligible fixed label tuples,

* one root-scale scalar prime \(p\asymp n\);
* one independent root-scale transverse prime \(q\asymp n\);
* a squarefree product
  \[
       R_{\rm sc}=\prod_{i=1}^{m}r_i
             =n^{\theta+o(1)},
       \qquad r_i\equiv11\pmod{12},
  \]
  with all labels fixed before the final target comparison.

The actual source/target rows have the same exact nonzero scalar \(t\).

The base theorem has
\[
                         pR_{\rm sc}\mid t.                 \tag{1}
\]
Its optional common-binary-score version also keeps
\[
                         R_{\rm sc}\mid h_{\rm score},      \tag{2}
\]
where
\[
 h_{\rm score}
  =T_{\mathbb Z}(x_+)-T_{\mathbb Z}(y_+)
\]
is the exact difference between the source and target upper binary cube
scores.  The original transverse mark remains
\[
                         q\mid h_{\rm score}.               \tag{3}
\]

Since the prime banks are disjoint,
\[
                         (q,R_{\rm sc})=1.
\]

## 2. Five-root same-slot interpretation

Expose the complete source quartet \(x\), hence its exact upper pair score
\[
                         S=T_{\mathbb Z}(x_+),
\]
and expose one positive target root \(a\) from \(y_+\).

For one of the fixed marked tuples \((p,q,R_{\rm sc})\), equations
(2)--(3) give
\[
                 T_{\mathbb Z}(y_+)
                    \equiv S\pmod{qR_{\rm sc}}.             \tag{4}
\]

Write the other target upper root as \(w\).  Then
\[
                 w^3
                    \equiv S-a^3\pmod{qR_{\rm sc}}.         \tag{5}
\]

Every prime factor \(r_i\equiv11\bmod12\) is inert for cubing, so the
\(r_i\)-part of (5) has exactly one root.  The transverse \(q\)-part has at
most three roots at a good prime.  Therefore CRT gives only \(O(1)\)
residue classes
\[
                         w\bmod qR_{\rm sc}.                \tag{6}
\]

The number of actual integer candidates in the physical interval is
\[
 \boxed{
 O\!\left(1+{M\over qR_{\rm sc}}\right).
 }                                                            \tag{7}
\]

Once an actual \(w\) is fixed, the target lower pair has exact integer
score
\[
                         a^3+w^3-t,                         \tag{8}
\]
and the uniform exact binary pair-score fibre gives only \(M^{o(1)}\)
actual lower pairs.

Thus the optional supersingular source is a literal instance of the
same-slot five-root supplier theorem.

## 3. Projection order is legitimate on the per-label source

It would be wrong to start from an unlabelled target, factor its unknown
\(h_{\rm score}\), choose \(q\) afterward and call (4) prefix-known.

That is not what the existing positive theorem does.

It proves a lower for nearly all **fixed**
\[
                         (p,q,R_{\rm sc})
\]
label tuples.  On such a cell the upper may fix these labels before the
source quartet and target anchor are decoded.  The target-dependent
attachment has already been paid in the positive extraction.

So (4) is a genuine pre-supplied same-slot test on that labelled corpus,
not the prime-selection-entropy shortcut.

## 4. Critical-height exponent

At
\[
                         M\asymp n^2,
\qquad q\asymp n,
\qquad R_{\rm sc}=n^{\theta+o(1)},
\]
equation (7) becomes
\[
 \boxed{
 \#\{w\}
      \ll n^{1-\theta+o(1)}.
 }                                                            \tag{9}
\]

The original bare transverse \(q\)-row leaves \(n^{1+o(1)}\) lifts.
The additional attached composite therefore gives a genuine fixed-power
improvement
\[
                         n^{-\theta+o(1)}.
\]

However the construction requires
\[
                         \theta<\delta/4.                   \tag{10}
\]
For the arbitrarily small excess exponent needed by the final theorem,
\[
                         qR_{\rm sc}
                            =n^{1+\theta+o(1)}
                            \ll M=n^2.                       \tag{11}
\]
Hence this supplier does not reach the full fifth-scale terminal.

The remaining positive-root lift deficit is
\[
                         n^{1-\theta-o(1)}.                 \tag{12}
\]

## 5. The resultant congruence at the same \(R_{\rm sc}\) is not a second independent depth factor

The same supersingular source also retains
\[
                 \mathcal R_x
                     \equiv\mathcal R_y
                     \not\equiv0
                     \pmod{R_{\rm sc}}.                     \tag{13}
\]

One must not multiply (13) by the score-row depth
\(R_{\rm sc}\) as though it supplied an independent second copy of the
same modulus.

Both pieces were obtained from the same \(R_{\rm sc}\)-bank, and at every
factor the target still has a one-dimensional family of possible lower
pair residues after the upper score has been fixed.  The unit-resultant
condition is additional arithmetic structure, but it does not increase the
integer spacing of \(w\) beyond modulus \(qR_{\rm sc}\).

In particular the ordinary lift count (7) remains the honest direct
five-root price.

Any extra saving from (13) must be proved by a separate incidence/inverse
argument, not by multiplying CRT depths.

## 6. Strongest current positive supplier ledger

For the pure-cube hereditary source, the current genuine same-slot
measurements can therefore be ranked as follows.

| supplier | modulus on unread positive root | critical lift width |
|---|---:|---:|
| bare transverse row | \(q\asymp n\) | \(n^{1+o(1)}\) |
| optional supersingular common-score row | \(qR_{\rm sc}\asymp n^{1+\theta}\) | \(n^{1-\theta+o(1)}\) |
| hypothetical two root-scale prefix rows | \(q_1q_2\asymp n^2\) | \(M^{o(1)}\) |
| historical p-active large row | \(p\asymp M\) | \(M^{o(1)}\) |

The second line is already proved on a positive excessive source.  It is
the strongest currently identified genuine multi-divisor same-slot
supplier below the terminal threshold.

## 7. Exact successor

The supplier problem on this branch has been reduced to finding a
**genuinely independent** additional measurement of size
\[
                         n^{1-\theta-o(1)}                  \tag{14}
\]
or better on the same fixed \((p,q,R_{\rm sc})\) corpus.

It cannot be

* another use of the same \(R_{\rm sc}\)-resultant congruence counted as
  fresh CRT depth;
* another scalar divisor with no target measurement;
* or a prime selected only after reading the target completion.

A second score-row modulus, a physical prime-square matching, or a new
low-height raw selector on the same atoms would be sufficient.
