# Strict Sidon genuine endpoints with no short PTE differences

These are **integer counterexamples to fixed short arities**, not to the open supplier in the [parent checkpoint](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#3-a-separate-consequence-on-arbitrary-low-folds-and-the-gap), where the arity can depend on the polynomial-height exponent. They do not provide a near-sixth cubic score example or refute a scalar moment bound.

Let \(H\) be a genuine integer raw set. An arity-\(l\) Prouhet–Tarry–Escott difference means \(\sum_i(x_i^3-y_i^3)\) for two true ordered \(l\)-tuples in \(H\) with equal first and equal second moments, with repetitions permitted. The constructions below force the tuples to be permutations for certain arities.

## 1. At strict critical height, arity three always gives zero on this family

For any prime \(p>5\), take \(i=1,\ldots,\lfloor p/4\rfloor\), let \(r_i\) be the least nonnegative residue of \(i^2\bmod p\), and put \(x_i=4pi+r_i\). The cardinality is \(\asymp p\) and the height \(\asymp p^2\). It is strict Sidon: true first-moment equality of two two-tuples yields equality of the index sums and separately of the sums of \(r_i\) (no base-\(4p\) carry); modulo \(p\) this fixes the first two index power sums, hence their elementary symmetric functions and unordered pair.

Now consider equal true first and second moments of two three-tuples of \(x_i\). With \(P_j\) the \(j\)-th power sum of their respective indices, and \(e_j\) their elementary symmetric functions in \(\mathbf F_p\), the first equality fixes \(P_1\) and \(P_2\) modulo \(p\), by the same no-carry argument. The second equality modulo \(p\) fixes \(P_4\). Newton's identities give
\[
    P_3=e_1P_2-e_2P_1+3e_3,\qquad
    P_4=e_1P_3-e_2P_2+e_3P_1.
\]
Thus \(P_4\), with \(e_1,e_2\) already fixed, determines \(4e_1e_3\). Since \(0<\sum i< p\) on each true tuple, \(e_1\ne0\) modulo \(p\). All \(e_j\) agree and the multisets of indices agree over the field, hence as actual integers in \([1,p/4]\). The arity-three difference set is exactly \(\{0\}\), as are the smaller arities by padding with the same actual root.

## 2. At height cubic in cardinality, even arity five can be zero

Take \(i=1,\ldots,\lfloor p/6\rfloor\), let \(r_i=i^3\bmod p\) in \([0,p)\), and put \(x_i=B i+r_i\) with \(B=20p^2\). True first-moment equality at arity at most five fixes \(\sum i\) and \(\sum r_i\) separately. From the expansion
\[
                       x_i^2=B^2i^2+2B i r_i+r_i^2
\]
the true second-moment equality first fixes \(\sum r_i^2\) by reducing modulo \(B\) (signed difference smaller than \(B\)). Dividing by \(B\) then fixes \(\sum i r_i\) and \(\sum i^2\) separately for the same reason. In particular the set is strict Sidon, already from \(P_1,P_3\) on two-tuples and the formula \(P_3=P_1^3-3P_1e_2\), with \(P_1\ne0\) modulo \(p\).

For the five-tuples the same exact digit equations give \(P_1,P_2,P_3,P_4,P_6\) modulo \(p\). Newton first fixes \(e_1,\ldots,e_4\). Since \(e_6=0\) and \(P_5=e_1P_4-e_2P_3+e_3P_2-e_4P_1+5e_5\), the coefficient of \(e_5\) in \(P_6\) is \(6e_1\ne0\), the other terms fixed. This determines the whole true multiset as before. Hence every bounded difference up to arity five is zero on this family. The height is \(\asymp p^3\).

Neither construction gives bounded difference counts for every fixed arity at its stated height. In particular the moment of order four at the critical-height family and orders above five in the second family are not covered by these arguments.

## 3. Scope relative to existent methods, and finite checks

[Croot, Mao, and Yip, arXiv:2609.05061](https://arxiv.org/abs/2609.05061), Theorems 1.1–1.2, give affirmative Wright-type PTE suppliers under explicit raw small-difference-set or density hypotheses. Their hypotheses do not follow from the polynomial-height condition or from strict Sidon structure; the fixed-arity examples here concern the opposite raw regime. No counterexample to their results is claimed.

The [finite fixture](../experiments/astra63_strict_sidon_short_pte_endpoints.py) passed [GitHub Actions #49004151045 / job #150727636726](https://github.com/Su-long-ai/math/actions/runs/49004151045/job/150727636726) at `4e3f9d6cddae8e6eb844803cd5d70fcc8ad73cff`. It exhaustively checked the proven arity-three range through 32 roots and the proven arity-five range through 16 roots, including every true equality of first and second moments and the ordinary strict Sidon condition. Further searches at arity four through 99 roots and arity six through 35 roots found no nonzero differences; these larger orders remain **finite observations only**.
