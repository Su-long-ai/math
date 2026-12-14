# Single generic fibre · branch log

**CLAIM / IMPACT.** The [paper proof](notes/original-cubic-lang-global-argument.md)
of the unrestricted sparse integral uses weak rational non-density.
This branch moves the Lean boundary from uniform counting all the way to a
single geometric obstruction; see [the note](notes/original-lang-generic-sequence.md).
The paper rules it out. The new files do not give an end-to-end Lean proof.

**MECHANISM / EXPONENTS.** A directed ultrapower turns failure of
one principal open into individually generic columns in a single fibre.
Maximizing the ideal of an infinite subsequence gives geometric integrality
and positive dimension after extension. The direct count is unchanged:
$G=O(M^{2/d})$, $B=O(n^2)$, $T_8\le 2Gn^5+3B^2n$.

**OBSTRUCTIONS / FILES / NEXT.** A reducible union can separate
dominance from positive dimension. Avoid it in
[DenseColumns](GoldbachResearch/Lang/DenseColumns.lean),
[BaseChange](GoldbachResearch/Lang/BaseChange.lean).
The first geometric reduction passed [Lean](https://github.com/Su-long-ai/math/actions/runs/49402981122).
The [explicit piece and level derivative passed](https://github.com/Su-long-ai/math/actions/runs/49404584838).
See [the checkpoint](checkpoints/original-lang-generic-sequence.md)
for priority and proof boundaries. Next independently rebuild the
earlier upstream integral theorem against the exact requested statement.
