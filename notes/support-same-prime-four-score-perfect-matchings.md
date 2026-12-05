# The same-small-prime four-column diagonal: literal score perfect matchings

This pays a genuine part of the four-active-column diagonal left open by [the common-small-prime pair-dispersion theorem](https://github.com/Su-long-ai/math/blob/66bc8fb122a45779c2d859aba70333f4e728ab0d/notes/original-common-small-prime-pair-dispersion-and-three-columns.md). It uses **all four physical score coordinates on each shore at the same prime**, with their true cubic level, not four independent measuring primes. It is a spectral calculation for a perfect matching, not for an arbitrary full 4-by-4 interaction graph.

At an actual exact signed four-plus-four subtotal \(t\), keep the true weighted four-root rosters. At a measuring prime \(p>3\), suppose that after a paid true shore deletion every two-coordinate **raw** residue cell has probability \(O(p^{-15/8})\) (subprobabilities, not renormalized). The linked algebraic sieve proves this with a power-small total deletion on actual energy-typical levels at a common small prime \(p\asymp n^\beta\), \(\beta>0\) suitably small. The calculation below is pointwise at \(t,p\); it does not assume \(t\not\equiv0\bmod p\). An adaptive/nominated prime would still require this actual paired marginal hypothesis.

Choose any true perfect matching of the two shores and on each matched pair choose **one** of its two native cubic-score sum/difference forms. For any mode using a nontrivial multiplicative character on **each** of the four chosen ports, the normalized original signed sum is \(O(p^{-1/8})\), with arbitrary bounded separate true-quartet preweights and with the already paid deletion compared against the original \(A_t^2\). Modes with fewer than four active edges follow from the old at-most-three-column theorem on the same stock. In particular all \(2^4\) Legendre patterns of the four selected ports are fair at the same small prime. This allows arbitrary multiplicative orders, any matching permutation and all native \(\pm\) orientations. It does not assert the mode with *both* port factors active on one matched pair, or four columns of arbitrary raw or mixed edges.

## 1. From actual raw marginal bounds to linear score planes

Write the native signed scores on one shore as \(u_i=\epsilon_i f(x_i)\bmod p\). On the other similarly write the signed scores, then reflect individual coordinates, permuted into matching order, to put the specified forms \(u_i-v_i\) up to known sign factors. Thus the two complete *score* supports lie in affine planes with normals \(\mathbf e=(1,1,1,1)\) and \(\mathbf s=(s_1,\dots,s_4)\), \(s_i\in\{\pm1\}\), and possibly different constants depending on \(t\). The score support is allowed to be a small weighted subset of either plane. The coordinate maps from raw inputs are degree three, so every two-score cell has actual probability \(O(p^{-15/8})\) after only a bounded factor loss. This is also an upper bound for every full score cell. Consequently an actual weighted probability vector \(w\), retaining arbitrary separate preweights of absolute value at most one before projection, satisfies
\[
     \|w\|_2\ll p^{-15/16}.
\]
Additionally the pushforward by any signed sum of two specified score coordinates has maximum mass \(O(p^{-7/8})\), since one such sum has at most \(p\) cells. All these bounds apply to the positive measure dominating the complex weighted vector. Unit zeros are negligible when producing sign-pattern densities: across the true Cartesian shores the two-coordinate cap gives a one-coordinate raw cap \(O(p^{-7/8})\), hence likewise for scores, and each matching equality has that upper. No pairing of independent fake field roots is required.

## 2. Parallel score planes: only three exceptional dual lines

Put \(K(w)=\prod_{i=1}^4 \chi_i(w_i)\), each \(\chi_i\) nontrivial with \(\chi_i(0)=0\). On parallel affine score planes, the linear convolution acts on the corresponding difference plane \(\mathbf e\cdot w=\tau\). Its characters are indexed by \(\xi\in \mathbb F_p^4/\langle\mathbf e\rangle\). Using \(e_p\) with either consistent Fourier convention, the convolution multiplier is
\[
 m(\xi)=\frac{\prod_i G(\chi_i)}{p}
          \sum_{s\in\mathbb F_p} e_p(-\tau s)\,
                     \prod_i\overline{\chi_i}(\xi_i+s).
\]
Indeed expand the single score equation by additive orthogonality and use four Gauss transforms; affine origins change only scalar phases. All four Gauss sums have modulus \(\sqrt p\). The pure or hybrid one-variable [Weil estimate](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives \(O(p^{3/2})\) for the multiplier unless the Kummer divisor is geometrically trivial. This bound is uniform in all the actual character orders by grouping representatives with the same root and counting ramified places, not exponents. Zeros from geometrically trivial groups have at most four holes.

If the Kummer divisor is trivial, grouping the \(\xi_i\)'s into equal values cannot have any singleton, since each \(\chi_i\) is nontrivial. Thus all four \(\xi_i\) are equal (the origin in the quotient) or there are two equal pairs. This exceptional set lies in the union of **three lines** in the dual of the actual score plane, corresponding to the three two-plus-two partitions. There \(O(p^2)\) is a sufficient trivial upper, independent of whether \(\tau\) vanishes. The dual line for one fixed partition is the one-variable projection by the corresponding pair-score sum. With normalized \(\ell^2\) Fourier on a plane of size \(p^3\), the squared norm of an actual weighted vector restricted to this dual line is
\[
            p^{-2}\sum_c |\textstyle\sum_{w:L(w)=c} w(w)|^2
                \ll p^{-2}p^{-7/8},
\]
where \(L\) is that two-score sum up to a shift/nonzero scale. This identity is simply one-dimensional Parseval after grouping the **actual** vector, not an assumed additive completeness on a physical roster. Hence the exceptional multiplier contributes \(O(p^{-7/8})\), summed over finitely many lines. The generic multiplier contributes \(O(p^{3/2-15/8})\).

## 3. Nonparallel sign orientations: \(p^{7/4}\) block norm off one reciprocal pair block

Let \(H_{\mathbf e},H_{\mathbf s}\) denote the two affine score planes. The restriction of the four-dimensional convolution to functions on these two planes can be calculated by their unitary Fourier embeddings. Choose origins \(o_{\mathbf e}, o_{\mathbf s}\) on the two planes. Extending a function on \(H_{\mathbf e}\) by zero to \(\mathbb F_p^4\) gives Fourier transform
\[
      \widehat{E_{\mathbf e}f}(\xi)
        =p^{-1/2}e_p(\xi\cdot o_{\mathbf e})\,\widehat f_{\mathbf e}([\xi]).
\]
The \(\mathbf s\) formula is identical. Thus a matrix entry in the restricted Fourier bases is \(p^{-1}\) times the full-space multiplier, including an affine-origin phase, at the intersection of the two normal cosets. If these cosets do not intersect the entry is zero; since \(\mathbf e,\mathbf s\) are independent, if they intersect it is at one point. The matrix accordingly splits into \(p\times p\) blocks indexed by \(\xi_0\bmod\langle\mathbf e,\mathbf s\rangle\), with the shared point
\(\xi_0+a\mathbf e+b\mathbf s\) at block indices \(a,b\). The full multiplier is the product of four Gauss transforms and has factor \(p^2\), so after the origin phases (separate row/column scalars) the block is \(p\) times
\[
                 F_+(a+b)F_-(a-b),\qquad
                 F_\pm(z)=\prod_{i:s_i=\pm1}\overline{\chi_i}(\xi_{0,i}+z).
\]
Switching \(a,b\), signs, or replacing either function by its conjugate does not affect the norm estimate.

Suppose at least one \(F_\pm\) has a nontrivial Kummer divisor after equal root merging. For any fixed row \(a\), form its inner product with row \(a'\). At a fixed private root of \(F_+\) (or \(F_-\)) in the \(a'\)-row, its location in column \(b\) is affine in \(a'\) with coefficient \(-1\) (or \(+1\)). It cannot collide with another different root of the same group there; it can meet the opposite moving group only at one \(a'\) per root (as \(2\ne0\)), and a fixed \(a\)-row root at only one \(a'\) per root. Thus off \(O(1)\) row indices \(a'\), this private divisor survives in the Gram sum over \(b\) and Weil gives \(O(\sqrt p)\). The \(O(1)\) exceptional indices cost \(O(p)\). The Gram absolute row sum is \(O(p^{3/2})\), so the matrix without its prefactor has operator norm \(O(p^{3/4})\), uniformly in the block. The generic portion of the actual weighted sum therefore costs \(O(p^{7/4-15/8})=O(p^{-1/8})\).

If both \(F_\pm\) have trivial Kummer divisors, neither nonempty sign group can have a singleton; hence the two groups both have size two, each two shifts coincide, and their two characters are inverse within each group. In particular \(\xi_0\) is constant on each group, i.e. represents the zero class of the block quotient. Only this one block has not been paid above, and it has trivial op \(O(p^2)\). Its domain and range lie in the respective dual lines of the relative normal. On either score plane the relative normal's projection differs by an affine constant and a nonzero factor from the corresponding two-score sum, because both sign groups have size two. Apply the same genuine one-dimensional Parseval estimate as in §2; this block also costs \(O(p^{-7/8})\). This proves the claim for all four active sign patterns.

The [independent finite regression](../experiments/check_support_four_score_matched_planes.js) verifies 120 parallel multipliers, 72 nonparallel Fourier entries from direct true-plane sums vs. the normal-coset formula, and the actual parallel and nonparallel degeneracy classifications. It does not replace the earlier physical small-prime sieve or the weighted operator proof. The unpriced gap is arbitrary same-prime four-by-four raw/score graph modes and the connection to the old scalar positive main bound.
