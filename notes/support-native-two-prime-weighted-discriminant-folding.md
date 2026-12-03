# Independent small native primes: a true two-colour weighted discriminant estimate

**Proved.** On heavy actual fixed-\((p,t)\) records one can run the weighted residue trimming sequentially at two independent small-prime banks, on different physical halves of the same old vertices. The true Cartesian recut then has independently testable upper and lower quartic-discriminant signs, with a fourth norm close to the ambient rank scale. One gets all sign patterns in the positive old weighted sum, not a signed lower or an upper on the canonically collapsed root-scale graph.

## 1. Two-stage trimming retains the actual old weights

Use the input and conventions of the [weighted one-bank lemma](support-native-small-q-weighted-inverse-sieve-and-separable-upper.md): \(N\ge n^{1+\eta}\) genuine fixed-\((p,t)\) records, \(M\le n^{C_0}\), a single dyadic old positive pad \(b_i\) with \(\max_i b_i/W\le n^{o(1)}/N\), \(W=\sum_i b_i\), and opposite exact score divisor multiplicity \(D=n^{o(1)}\). The upper/lower binary scores are the exact \(J_i,J_i-t\), with the exact zero cases already cut as in the one-bank lemma. Write \(S_i^+,S_i^-\) for the corresponding ordinary sums. All statements below concern these same old physical vertices.

Fix two disjoint positive-density prime banks at \(Q=n^\gamma\) with \(0<\gamma<\eta/40\), disjoint from the root-scale \(p\)'s. Their primes \(q_+,q_-\) are comparable to \(Q\); put \(R=q_+q_-\). Let \(0<\sigma<1/16\). For \(q_+\), use the one-bank proof to remove overweight upper types \((S_i^+,J_i)\bmod q_+\) with power-small cost averaged over \(q_+\). Before freezing this mark, remove the within-vertex bad primes and avoid zeros of the native score or slope as in the same proof. A fixed live real record has \(O(1)\) such prime factors among these banks. No pair selection is made.

For each \(q_+\) separately, partition the retained vertices by their true upper type \((S_i^+,J_i)\bmod q_+\). There are \(O(Q^2)\) groups. Delete the groups of true size \(<n^{1+\eta/2}\): the old weighted loss is at most \(O(W n^{2\gamma-\eta/2+o(1)})\). Every surviving group has normalized dyadic weights at most \(n^{o(1)}\) times the reciprocal of its own original cardinality. It retains the fixed old \(p,t\) labels and the exact opposite score lifts. In particular its lower raw moment labels \((S_i^-,J_i-t)\) still satisfy the one-bank curve-mass bound with that **conditional** cardinality \(N_{\rm group}\), not with \(N\). Apply the one-bank estimate in each such group over \(q_-\) independently chosen from the second bank. Sum its power-small expected exclusions weighted by the old group masses. The same averaging handles the finite list of mandatory within-vertex nonzero conditions at \(q_-\).

Thus, for a proportion \(1-o(1)\) of ordered prime pairs, the surviving corpus has weight \((1-o(1))W\). For every surviving residue type its total old weight is at most
\[
 B_* \ll W R^{-2+\sigma},\qquad
 \text{type}=(S_i^+\bmod q_+,\,S_i^-\bmod q_-,\,J_i\bmod R).          \tag{1}
\]
Indeed the upper cell weight is at most \(O(Wq_+^{-2+\sigma})\), and inside that cell the lower type cap multiplies this by \(O(q_-^{-2+\sigma})\). We do not use two separate selections on two copies of a pair: these are nested deletions on the same genuine vertices. A product of marginal prevalence estimates on unrelated copies would not prove (1). This reasoning also admits any fixed number of independent comparable or different-scale primes of total exponent below \(\eta/20\), with any choice of physical half at each stage and harmless fixed multiplicative constants.

Now group the surviving vertices by the actual upper score \(J_i\bmod R=C\). On each of these new Cartesian cells the old exact nonzero primary carry is still \(t\), and a pair of physical vertices has both \(q_+\mid(J_i-J_j)\) and \(q_-\mid(J_i-J_j)\); the lower score difference is the same exact integer. No canonical one-divisor-per-edge cut has been taken. The unmasked positive pair mass \(\mathcal B=\sum_C W_C^2\) is \(\gg W^2/R\). If wanted, exclude any true shared slot, exact \(h=J_i-J_j=0\), or primary \(p\mid h\) as in the one-bank proof: each true bad pair mask has weighted maximum row and column degree \(O(nD\max b_i)=W n^{-\eta+o(1)}\). Exact old vertex pads are not changed. Further sign-zero/privacy exclusions concerning just the marked binary pair at its own prime are discussed below.

## 2. Exact sign kernel and its fourth norm

For fixed \(C\) let \(C_+=C\bmod q_+\), \(C_-=(C-t)\bmod q_-\). On each chosen prime the marked physical half is a true equal-score pair; its unordered pair is represented by its actual ordinary sum. On a physical edge test the product
\[
 \mathcal K_{ij}=
 \left(\frac{-3(x_i-x_j)(x_i-u_j)(u_i-x_j)(u_i-u_j)}{q_+}\right)
 \left(\frac{-3(y_i-y_j)(y_i-v_j)(v_i-y_j)(v_i-v_j)}{q_-}\right),       \tag{2}
\]
where the two genuine halves are \((x_i,u_i)\) and \((y_i,v_i)\). This uses the literal resultants of the old halves, not new endpoint variables in the old score relation. At its own prime each sign is the true discriminant divided by a square, with the zero sign kept when the literal resultant vanishes. Before optional edge masks, (2) folds exactly onto the tensor \(K_{C_+}\otimes K_{C_-}\) on the two ordinary-sum types. We extend by zero away from occupied types and use separable old vertex weights \(\sqrt{b_i b_j}\). Each aggregation map from physical scores to finite types has squared norm at most \(B_*\) from (1). Hence a Schatten bound for the full tensor gives an upper with the actual weighted source and target type multiplicities (no multiplicative model for the joint weight is assumed).

For a fixed prime \(q\) and fixed nonzero true binary score, the [native Jacobi computation](support-native-single-score-discriminant-jacobi-large-sieve.md) gives the full Gram \(G=KK^*\) with \(G_{S,T}=O(\sqrt q)\) except the diagonal and \(O(1)\) exceptional \(T\) per row, where it is \(O(q)\). Indeed a square product of two row-polynomials must share an odd branch root of the first row, and a nonzero branch occurs in at most four rows. Deleting the physical diagonal changes each Gram entry by at most two. The true finite target subset is a column compression of this computation. Consequently
\[
 \|K\|_{S_4}^4=\sum_{S,T}|G_{S,T}|^2\ll q^3,\qquad
 \|K\|_{\rm op}\ll q^{3/4}.
\]
By the Schatten ideal and tensor identities, \(\|M_C\|_{S_4}^4\ll B_*^4R^3\) for the actual weighted matrix. This improves the raw operator-norm times Hilbert-Schmidt estimate. Summing over \(C\) gives
\[
 \boxed{\ \sum_C\|M_C\|_{S_4}^4
         \ll W^4 R^{-4+4\sigma}
         \ll \mathcal B^2 R^{-2+4\sigma}. \ }                       \tag{3}
\]
The one-bank statement inherits the analogous improvement with \(R=q\). The exact old exclusions above preserve (3): writing \(E_C\) for the matrix deleted in each cell and \(d_{\rm bad}\) for the weighted maximum degree, \(\|E_C\|_{\rm op}\le d_{\rm bad}\), \(\|E_C\|_{HS}^2\le W_Cd_{\rm bad}\), and \(\sum_C\|E_C\|_{S_4}^4\le W d_{\rm bad}^3\). This is power-smaller under \(2\gamma<\eta/20\), and the direct sum Schatten triangle inequality applies. For optional cross-vertex privacy at a prime on its own marked half, a fixed source offending slot fixes \(O(1)\) target sums on that half at its fixed score; the other half still has \(O(R/q_\pm)\) types. The weighted maximum degree thus costs \(\ll B_*R/\min(q_+,q_-)\), enough for the same Schatten correction for these two comparable banks, and also covered by applying the mask on that single tensor factor. No arbitrary late pair mask can be removed with this argument.

## 3. Genuine positive-weight two-colour consequence and boundary

Each sign in (2) separately, and their product, have power-small mean in the original positive mass on these cells. For a nonempty set \(I\) of active prime tests, the complete tensor uses \(K\) for each activated coordinate and the all-ones matrix otherwise. Its operator norm is \(\ll R(\prod_{q\in I}q)^{-1/4}\). After folding with (1), test on the deterministic physical vector of square roots of the old weights; summing the resulting quadratic-form bounds gives
\[
 \left|\sum_C \sum_{i,j\in C}b_i b_j\prod_{q\in I}\mathcal K^{(q)}_{ij}\right|
 \ll W^2 R^{-1+\sigma}\big(\prod_{q\in I}q\big)^{-1/4}.
\]
The exact allowed mask costs above and the sign-zero mass are \(o(\mathcal B)\) by their weighted max row degrees. Thus the four true nonzero sign pairs have proportions \(1/4+O(Q^{-\rho})\) for some \(\rho>0\) (for example the sign term contributes \(O(Q^{-1/4+2\sigma})\)). The sign-zero argument does not require all eight roots globally injective modulo either small prime. This makes a restricted upper for any independently selected old vertex supports, or for predetermined finite rectangle decompositions with their corresponding vector norms. It does not give the same normalization on an arbitrary entrywise selector.

The two probes are independent auxiliary small-prime banks and prove signs at different places, **not** two colours at the same original root-scale \(q\), nor a second original native \(q\) pad. Even though old \(p\)-weights and exact \(t,h\) are kept, no old H/Q character lower has been identified for (2); multiplying two independently selected one-colour coherent lower bounds would be invalid. The unrestricted scalar eighth target remains open.

[Finite check](../experiments/check_support_native_two_prime_discriminant_folding.js): an exact non-pure fixed-\(t\) real four-slot deck at \(q_+=23,q_-=31\) checks equality of both individual direct integer resultants with the folded kernels, the two genuine divisibility conditions, and equality of the physical/folded weighted fourth moments. The finite deck checks identities, not the asymptotic size hypothesis.
