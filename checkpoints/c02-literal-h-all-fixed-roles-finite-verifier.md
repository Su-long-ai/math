# C02 finite verifier — common-h two-prime books stay cross-center collision-free for all 16 fixed port-role patterns

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** FINITE EVIDENCE ONLY, not an asymptotic theorem.

C08 previously checked five genuine two-prime, common-literal-h,
fixed-p-row, root-private CRT books using the lexicographically first live
outer chord. Every complete joint word label
\[
(\tau,H,\nu)
\]
was cross-center injective.

A possible weakness was the deterministic role rule itself.

The regression
experiments/c02_literal_h_all_fixed_roles_word_dispersion.py
removes that concern for the same five books.

For every book and every **global fixed physical role pattern**
\[
(i_L,i_R)\in\{0,1,2,3\}^2,
\]
where the four indices are the four positive-negative outer chords
\[
(x,y),(x,z),(w,y),(w,z),
\]
it recomputes every live two-port walk and every live complete word, always
using the same left/right role indices on both centers of a compared word.

Across all
\[
5\times16=80
\]
book/role tests, no joint cell contains two different ordered center pairs.

Thus the observed separation between

- the pure q-native finite-field counterexample, and
- genuine common-h, fixed-p-row CRT books

is not an artifact of the lex-first role convention on these fixtures.

This still does **not** prove that common literal h and a fixed p-row force
joint-label injectivity asymptotically. The correct live target remains an
exact integer/CRT obstruction for a collision
\[
W(R_2)W(R_1)^{-1}=W(R_4)W(R_3)^{-1}
\]
with equal native shift, where the two exact center-score increments differ
by a multiple of pq.

The regression is intended only as an adversarial falsification check before
attempting that characteristic-zero elimination.
