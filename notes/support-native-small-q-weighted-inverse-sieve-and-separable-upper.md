# Weighted residue trimming on true heavy native cells, and a small-prime separable upper

**Proved.** A heavy actual fixed-\((p,t)\) cohort cannot put a noticeable fraction of its weight into residue buckets much heavier than average for its true upper or lower binary pairs, when the auxiliary prime bank is a sufficiently small *fixed power* of \(n\). The resulting real weighted caps give a power-saving discriminant operator bound on separable old vertex weights, including the score-free/offset transpose when its two shores really exist. This does **not** establish a coherent signed lower, and does not transfer to a root-scale one-per-column strip whose population is at most \(n\).

## 1. A weighted inverse-sieve estimate at one dyadic scale

Take a real fixed-\((p,t)\) cohort of \(N\) actual four-root records, with its fixed original one-prime native pads \(b_i\), \(W=\sum_i b_i\), and \(\max b_i/W\le n^{o(1)}/N\). For the extreme-scale use assume \(N\ge n^{1+\eta}\), \(M\le n^{C_0}\), and the usual true opposite-score divisor bound \(D=M^{o(1)}\). Fixed cubic coefficients/affine normalizations do not affect these powers. Push the probability \(b_i/W\) to the true binary raw label \((x_i,u_i)\), or to its actual ordinary sum and exact score
\[
 (S_i,J_i)=(x_i+u_i,f(x_i)+f(u_i)).
\]
Call this measure \(\mu\) on a two-dimensional integer box of coordinate height \(M^{O(1)}\). For every nonzero polynomial \(F\) of degree at most \(d\),
\[
 \mu(F=0)\ll n^{o(1)} d\,n/N .
\]
For raw labels this is the grid zero bound on \(A^2\), then the exact score fixes the opposite true pair up to \(D\) lifts. For moment labels the map from \((x,u)\) to \((S,J)\) is dominant (Jacobian \(f'(u)-f'(x)\) is not identically zero); thus the pullback is a nonzero polynomial of degree \(O(d)\), and the same grid argument applies. The lower-side labels obey the identical bound with the same actual fixed \(t\).

Let \(\mathcal P\) be any fixed positive-density prime bank in \([cQ,CQ]\) with \(Q=n^\gamma\), so \(|\mathcal P|\log Q\gg Q\). It may omit \(O(1)\) primes. For fixed \(0<\sigma<1/4\) let \(r_0=\lceil Q^{2-\sigma}\rceil\). At each \(q\) write \(B_q\) for the \(\mu\)-mass lying in **heavy** residue classes of measure at least \(1/r_0\). Then
\[
 \frac1{|\mathcal P|}\sum_{q\in\mathcal P} B_q
 \ll \frac{Q^{1-\sigma/2}\log(2M)}{Q}
       +\frac{n^{1+o(1)}Q^{1-\sigma/2}}{N}.              \tag{1}
\]
This is the weighted characteristic-set argument adapted from the proof of [Walsh, *The algebraicity of ill-distributed sets*, arXiv:1307.0259v2, Theorem 1.3 and §3](https://arxiv.org/pdf/1307.0259), not an application of its unweighted fixed polylogarithmic-bank statement.

In detail, sample \(r_0\) independent weighted actual labels, allowing repeats. A point in a heavy \(q\)-bucket matches at least one sample modulo \(q\) with probability \(\ge1-e^{-1}\). If the left average of (1) is \(\delta\), there is a sample for which a set of \(\mu\)-mass \(\gg\delta\) matches it at \(\gg\delta|\mathcal P|\) different primes: first average matches over the sample and points, then use that a fraction of matched primes is at most one. Choose a nonzero integer polynomial of degree \(d=O(\sqrt{r_0})\) vanishing on the sample, with coefficient logarithmic height \(O(d\log(2M))\). For example, choose \(d\) so the number of monomials is at least \(2r_0\), count the possible evaluations of all coefficient boxes of size \(M^{O(d)}\), and subtract two polynomials giving the same evaluation vector; repeated sample points only decrease the number of constraints. Its absolute integer value at all labels has logarithm \(O(d\log(2M))\). On each matching point it is divisible by \(\gg\delta|\mathcal P|\) distinct bank primes. Unless \(\delta\ll d\log(2M)/Q\) this forces exact zero. The curve-mass bound then gives the other term in (1).

In particular, for \(0<\gamma<\eta/10\), both terms in (1) are power-small. We may remove heavy residue vertices separately for each \((p,t,q)\) at \(o(1)\) average weighted loss. Repeat for any fixed selection of upper/lower and raw or moment versions; the resulting cap for each retained residue type is
\[
 B_{\max}\ll W\,Q^{-2+\sigma} .
\]
The cap is on actual folded weight, not merely the cardinality of occupied types; no globally \(q\)-root-injective set is posited when \(q\ll n\).

## 2. A genuine alternate small-prime positive graph with the old \(p\)-weights

Start from the actual heavy native \(p,t\) cohorts *before* the transversal \(q\) square. Take the small bank in (1) disjoint from the original root-scale \(p\)'s. This is a new choice of transversal scale, not a statement about previously frozen root-scale \(q\)'s. Remove per-vertex heavy types on both sides as above. For true nonzero exact pair scores \(J_i,J_i-t\), avoid the \(O(1)\) bank primes for which either is zero modulo \(q\); the exact score-zero lanes are the usual one-sign-tail exceptions. Likewise avoid \(q\mid t\) and any within-vertex raw or signed-score coincidences at \(q\) by their genuine bounded prime divisors. These are pre-binning vertex deletions; for each finite list the same averaging keeps \(1-o(1)\) of the weighted first source in the bank on each thick cohort.

Now co-bin by actual upper score \(C=J_i\bmod q\). At each \(q\) its Cartesian blocks have total positive pair mass
\[
 \mathcal B_q=\sum_C W_C^2\ge
    \big(\sum_C W_C\big)^2/q .
\]
By averaging before the square, \(\sum_q\mathcal B_q\ge n^{-o(1)}W^2\). This keeps the original \(p\)-weights; it does not import root-scale \(q\)-pads into this different transform. Summing over eligible \(t\)'s uses the same raw positive selection as the unbinned primary \(p\)-source. The old actual \(q\mid h\) mark is a consequence of these real bins. A canonical one-prime-per-edge collapse is **not** needed for the operator described below, and would create an arbitrary pair mask if done before it.

Within a block, exact coincident upper score has true degree \(\ll D^2\), actual shared roots have degree \(\ll nD\), and \(p\mid h\) has degree \(\ll nD\) by the primary \(p\)-mask (one choice of first upper root then unique residue-score mate, followed by exact opposite score lifts). Similar fixed exact score equalities have the \(D^2\) bound. These cost weighted maximum degree \(nD\max b_i\) in Schur norm when the symmetric pair exclusions are applied. In the normalized small-bank power regime this is well smaller than \(W/Q^{5/4-\sigma}\), since \(N\ge n^{1+\eta}\) and \(\gamma<\eta/10\). Cross-vertex \(q\) root or score clashes are also optional paid exclusions here without any global \(q\)-injective mask: fix the offending source root or score, and the offending target slot's score residue and its required total binary score leave only \(O(1)\) actual target ordinary-sum types on that side. The upper/lower cap from (1) then makes either weighted degree \(O(B_{\max})\). This applies to squared-score privacy as well (only a fixed number of residue roots per equation). An arbitrary late chart/pair mask does not have this cost and is not covered by this argument.

## 3. Separable exact-weight discriminant operator

At fixed \(q,C\ne0\), the actual q-binary pair is determined as unordered residues by its \((S,C)\), with the expected \(S\ne0\). Therefore the old resultant sign \(K_q(S,T)=\left(\frac{-3K}q\right)\) depends only on the two folded types. Apply the complete [same-score Jacobi large sieve](support-native-single-score-discriminant-jacobi-large-sieve.md). Its squared norm is \(\ll q+m\sqrt q\ll Q^{3/2}\) for \(m\le q\) distinct source types, and actual column restriction is allowed. For a separable weighted real operator
\[
 M_{ij}=\sqrt{b_i b_j}\,K_q(S_i,S_j)
\]
on a retained \(q,C\) block, fold each true row and column by its residue type with weight sum for that type. This gives exactly a weighted finite field matrix in the Hilbert norms: the lifting/aggregation operators have norm equal to the square root of the largest folded weight, not the raw number of roots. Thus
\[
 \|M\|_{\rm op}^2\ll Q^{3/2}B_{\max}^2
             \ll W^2 Q^{-5/2+2\sigma}.
\]
The specific paid pairwise exclusions in §2 preserve this upper via their weighted Schur cost. No arbitrary entrywise mask is inferred. For aggregate fourth powers, \(\|M_C\|_{HS}^2\le W_C^2\), hence
\[
 \sum_C\|M_C\|_{S_4}^4
 \ll W^2 Q^{-5/2+2\sigma}\mathcal B_q
 \ll \mathcal B_q^2 Q^{-3/2+2\sigma}
\]
on the good \(q\)'s with \(\mathcal B_q\gg W^2/Q\). The unphased coherent Cartesian benchmark \(\sum_C W_C^4\) is at least \(\mathcal B_q^2/O(Q)\). Thus there is a genuine fixed-power gain relative to that benchmark on this specified true separable small-\(q\) sign operator. This is **not** a matching above-trivial lower with the same discriminant sign. In particular no lower from the old q-order-one action is inserted here.

There is also a useful unrestricted source version using the [score-free Jacobi transpose](support-raw-endpoint-chaos-offset-jacobi-sieve.md). Suppose the source keeps its raw-pair cap \(A_{\max}/W_S\ll Q^{-2+\sigma}\) over **all** scores, and the target is an actual fixed score plane of weight \(W_T\) and raw-pair cap \(B_{\max}\); \(\kappa\) may be nonzero and the scores may truly be offset. Given a deterministic actual target vector \(v\), its folded coefficients satisfy \(\|c\|_2\le B_{\max}^{1/2}\|v\|_2\) and \(\|c\|_1\le W_T^{1/2}\|v\|_2\). Hölder in the actual source weights applied to that transpose's \(2k\)-estimate gives
\[
 \|M\|_{\rm op}^2 \ll_k W_S W_T
 \left[
 \left(\frac{Q^2 A_{\max}}{W_S}\right)^{1/k}\frac{B_{\max}}{W_T}
 +\left(\frac{Q A_{\max}}{W_S}\right)^{1/k}
 \right].
\]
It saves a power whenever \(B_{\max}/W_T\ll Q^{-\tau}\) with fixed \(\tau>0\) (choose \(k\) appropriately). At a fixed actual target score \(D\), the various offset source scores are disjoint row supports: for the **same** actual target input vector, the sum of squared actions of those offset pieces is the squared action of the unrestricted source operator, without a triangle loss. This does not authorize arbitrary offsets chosen independently per edge, and it does not manufacture the required coherent target input.

## 4. Boundary against the current switched probe

The [joint root-scale pair-atom lower](support-joint-large-probe-pair-atom-lower.md) uses a vertical book with one genuine vertex per q-column, of population at most the root-scale \(q\asymp n\), usually also divided into \(N\le\min(p-1,q-1)/4\) subblocks. Such a book is **not** the heavy unbinned \(N_t>n^{1+\eta}\) input here. A smaller probe also costs its own physical bias/binning, and that lower is at paired squared-atom scale rather than above-trivial coherent action. Therefore neither that lower nor a previously collapsed rainbow edge mask has been combined with this small-bank upper. The point of this note is a genuine average control of source/target folded multiplicities and the exact scope of an available weighted upper.

[Regression](../experiments/check_support_native_small_q_weighted_folding.js) demonstrates the sharp need for the large-cohort hypothesis: 500 true \(X^3-X\) fixed-\(t=1999800\) records in the linear family \((s+100,10s-1;10s+1,s-100)\) occupy only \(q\) raw-pair types at \(q=23\) and arise from a 1,700-root set. It also checks exact weight folding of a finite separable fourth trace, not a hypothetical signed lower. The unrestricted scalar moment remains open.
