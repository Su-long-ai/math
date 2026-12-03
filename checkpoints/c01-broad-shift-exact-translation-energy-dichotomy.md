# C01 checkpoint — broad critical shifts force broad exact outer translations unless the strip score energy is near maximal

**Status: PROVED synchronized shift/translation energy dichotomy. Scalar eighth remains OPEN at exact-carrier extraction from the broad (a,U,V) incidence.**

The current terminal CP73 inverse is stronger than the version used in C04 checkpoint 88:

- for one near-max partner center-pair f there are K^{1-o(1)} genuinely critical physical shifts a in G_q;
- for every such a, the left correspondence graph has K^{1-o(1)} physical edges;
- the same a^{-1} has a right correspondence graph of K^{1-o(1)} physical edges.

Checkpoint 88 decomposes one selected popular a_f by the literal exact outer score translation U=S(s')-S(s).

This checkpoint performs that decomposition for the ENTIRE broad critical shift menu at once.

The key point is elementary but strong: correspondence graphs belonging to different shifts a are edge-disjoint, because one ordered pair of physical label values has exactly one quotient. Therefore their fixed-U collision energies all fit under the single additive energy of the exact strip score set.

Consequently, for every fixed delta>0:

  either E_+(S_strip) >= K^{3-delta-o(1)},

  or K^{1-o(1)} critical shifts a simultaneously have polynomial effective support in literal outer translations U.

The same conclusion holds on the right port, and after intersection the SAME K^{1-o(1)} shift menu can be taken broad in both U and V.

---

## 1. Exact notation

Fix one terminal partner f and one port.

Let A_f be a critical shift set with

  |A_f| >= K/L,

where L=K^{o(1)}.

For every a in A_f let Gamma_a be the physical correspondence graph

  ell_{e0}(s) ell_f(s')^{-1} = a.

The broad-shift theorem gives

  E_a := |E(Gamma_a)| >= K/L

for every a in A_f after absorbing subpower losses into L.

Let S be the injective exact upper score map on the synchronized strip and define

  m_a(U)
  = #{(s,s') in E(Gamma_a): S(s')-S(s)=U}.

Then

  sum_U m_a(U)=E_a.

Define the effective exact-translation support

  R_a = E_a^2 / sum_U m_a(U)^2.

---

## 2. Different critical shifts have disjoint physical edge sets

For one fixed ordered physical pair (s,s'), the group quotient

  ell_{e0}(s) ell_f(s')^{-1}

is uniquely determined.

Hence

  E(Gamma_a) cap E(Gamma_b) = empty

whenever a != b.

For one exact translation U, let

  r_S(U) = #{(s,s') in B^2: S(s')-S(s)=U}.

Since all Gamma_a are subgraphs of the same ordered strip-pair set,

  sum_{a in A_f} m_a(U) <= r_S(U).

Therefore positivity gives

  sum_{a in A_f} m_a(U)^2
  <= (sum_a m_a(U))^2
  <= r_S(U)^2.

Summing U:

  boxed{
  sum_{a in A_f} sum_U m_a(U)^2
  <= E_+(S_strip).
  }

This is the exact coupling missing from a one-selected-shift analysis.

---

## 3. Reciprocal effective supports are controlled by exact score energy

Because E_a >= K/L,

  1/R_a
  = [sum_U m_a(U)^2]/E_a^2
  <= (L^2/K^2) sum_U m_a(U)^2.

Hence

  boxed{
  sum_{a in A_f} 1/R_a
  <= (L^2/K^2) E_+(S_strip).
  }

This identity is deterministic and uses no Fourier variable in U.

---

## 4. Subcritical exact score energy forces most shifts to be broad in U

Fix any constant delta>0 and suppose

  E_+(S_strip) <= K^{3-delta}.

Then Section 3 gives

  sum_{a in A_f} 1/R_a
  <= L^2 K^{1-delta}.

Let

  B_delta = {a in A_f : R_a < K^{delta/2}}.

Every a in B_delta contributes more than K^{-delta/2} to the left side, so

  |B_delta| K^{-delta/2}
  <= L^2 K^{1-delta}.

Thus

  |B_delta| <= L^2 K^{1-delta/2}.

Since |A_f|>=K/L and L=K^{o(1)},

  boxed{
  |A_f \ B_delta| = K^{1-o(1)}.
  }

For every retained shift

  boxed{
  R_a >= K^{delta/2}.
  }

In particular each such critical a is realized through at least K^{delta/2} distinct literal outer exact translations U.

---

## 5. Conversely, many narrow shifts force near-max exact score energy

The contrapositive is equally useful.

Suppose for some fixed rho>0 there are K^{1-o(1)} critical shifts satisfying

  R_a <= K^rho.

Then

  sum_U m_a(U)^2 >= E_a^2/K^rho >= K^{2-rho-o(1)}

for each such a.

Using Section 2 and summing over K^{1-o(1)} shifts gives

  boxed{
  E_+(S_strip) >= K^{3-rho-o(1)}.
  }

Thus a broad family of exact-translation-concentrated critical shifts automatically routes to the already-integrated integer-score BSG branch.

---

## 6. Simultaneous left/right broadness for the SAME shift menu

Apply Sections 1-4 independently to the left and right CP73 correspondence graphs.

The underlying exact score set is the same synchronized strip score set, so the same energy E_+(S_strip) controls both calculations.

Assume again

  E_+(S_strip) <= K^{3-delta}.

On the left, all but at most

  K^{1-delta/2+o(1)}

critical shifts have

  R_a^L >= K^{delta/2}.

On the right, all but the same-scale exceptional number have

  R_a^R >= K^{delta/2}.

The original common critical shift menu has size K^{1-o(1)}, so their intersection still has size

  boxed{K^{1-o(1)}}.

For every shift a in this common good set:

  R_a^L >= K^{delta/2},
  R_a^R >= K^{delta/2}.

Thus the SAME physical group translation is simultaneously broad in literal left translation U and literal right translation V.

---

## 7. A genuine broad (a,U,V) incidence family

Effective support is bounded by ordinary support, so every common good a has at least

  K^{delta/2}

distinct left U-values and at least

  K^{delta/2}

distinct right V-values.

The two ports are independent outer choices once the center pair and a are fixed. Therefore one may form at least

  K^delta

distinct supported translation pairs (U,V) for each good a.

Across K^{1-o(1)} good shifts this gives

  boxed{
  K^{1+delta-o(1)}
  }

distinct supported triples

  (a,U,V).

Every triple has genuine physical provenance in the SAME exact-h, fixed-p-row, root-private synchronized strip.

This is much stronger than support-only broadness of one selected a_f.

---

## 8. Interaction with the exact-score BSG branch

If

  E_+(S_strip)=K^{3-o(1)},

integer BSG already supplies a K^{1-o(1)} exact score core with subpower difference doubling.

If there is a fixed-power deficit

  E_+(S_strip) <= K^{3-delta},

Sections 4-7 instead force the broad three-coordinate incidence

  (a,U,V)

at scale K^{1+delta-o(1)}.

So the terminal broad-shift star now has a clean exhaustive refinement:

  A. near-max exact-score energy / exact low-doubling carrier;
  B. simultaneous broad absolute-shift x left-translation x right-translation incidence.

No selected-a pigeonhole is needed to obtain this split.

---

## 9. Exact successor

Branch A is already routed to exact-score / characteristic-zero carrier tools.

For Branch B, the next algebraic object should retain (a,U,V) as incidence variables and eliminate outer physical witnesses only after fixing the exact translations.

Because U and V are literal characteristic-zero score differences while a is the genuine physical label-group translation, any bounded-degree relation among these three coordinates is an exact-lift carrier candidate.

A successful next theorem may prove:

1. the supported (a,U,V) triples lie on O(K^{o(1)}) bounded-degree characteristic-zero surfaces/curves, one of which is power-rich; or
2. the physical map expands so that K^{1+delta-o(1)} supported triples are impossible outside the already-paid exact-score low-doubling branch.

No exact-shift Fourier projector or extra character is introduced.

No global STATUS.md or HANDOFF.md edit is made.