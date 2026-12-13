# A uniform physical Fourier gap at every excess level

**Proved for arbitrary true cubic inputs in the indicated level regime.** No low-fold model, binary decoder or almost-unit hypothesis on the *original* exponential sum is required. It concerns actual real sets and weighted waves, not only the density of finite combinatorial labels. It does **not** show the existence of a prohibited nearly invariant wave from moment excess alone.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n,\ M\le n^{C_*}\) for a fixed \(C_*\), \(f\) a fixed integral cubic, \(F(v)=\sum_{x\in A}e(vf(x))\), and \(T=\int |F|^8\ge n^{5+\delta}\) for fixed \(\delta>0\). A dominant true level has height \(V\le n\) and scale \(C=V^8/T\). Let \(E\) be **any** measurable set where \(|F|\ge V/L\), \(L=n^{o(1)}\), and \(G\) any square-integrable function vanishing off \(E\), with arbitrary complex phases or further cuts. Let \(\mu\) be any probability on the circle, independently or adaptively chosen, of either type:

* a density with \(\int|\mu|^2\le LC\), e.g. the uniform probability of a measurable set of measure at least \(1/(LC)\);
* a probability on a translate of a \(D\)-grid, with \(D\sum_j\mu_j^2\le LC\), where \(D>\max_{x,y}|f(x)-f(y)|\). This includes the uniform probability on the selected actual teeth in a good deep coset of the [truncated level bank](original-truncated-level-native-angle-bank.md), choosing a fixed sufficiently high power \(P=p^r\) for this use. The shorter-band parameters of that note are a separate choice, not required simultaneously.

For every \(\xi>0\) there is a **fixed** \(u>0\) depending only on \(f,C_*,\xi\) such that
\[
 \boxed{\quad \sum_{|\widehat\mu(H)|\ge1-u}|\widehat G(H)|^2
              \ll n^{\xi+o(1)}
                  (n^3V^2/T)^{1/3}\,\|G\|_2^2 .\quad}              \tag{1}
\]
Take \(\xi<\delta/3\). The right side is power-small. In particular for large \(n\), even for a wave chosen **after** the shifts,
\[
            \|\mu*G\|_2^2\le (1-c)\|G\|_2^2                         \tag{2}
\]
with a constant \(c=c(f,C_*,\delta)>0\). This last gap is a fixed fraction, not a power saving on the full convolution. It is not a bound on an untouched central value of the original angular correlation. Translation of \(E\), or using a true displaced factor \(F(v+d)\) in place of \(F(v)\), makes no difference.

## 1. Uniform near-unit preimages in every translated cubic row

For any fixed integer \(R\) and \(S=\{x\in A:|\widehat\mu(R+f(x))|\ge1-u\}\), one has
\[
                       |S|\ll n^{\xi+o(1)} C^{1/3}.             \tag{3}
\]
If \(S\ne\varnothing\), choose complex units \(c_x\) to align the phases. Then
\[
 \int \operatorname{Re}\sum_{x\in S} c_x e((R+f(x))v)\,d\mu(v)
                                   \ge (1-u)|S|.
\]
At least half the probability therefore has real part at least \((1-2u)|S|\). Fix one such \(v_0\). For every other \(v\) there, the vectors of phases at \(v,v_0\) are each at squared Euclidean distance at most \(4u|S|\) from the all-ones vector. By the triangle inequality their mutual squared distance is at most \(16u|S|\). Taking the real part of the inner product and discarding the common modulation gives
\[
                 \left|\sum_{x\in S} e((v-v_0)f(x))\right|
                                             \ge(1-8u)|S|.
\]
By Cauchy, these differences occupy a set of measure at least \(1/(4LC)\), or a fraction at least \(1/(4LC)\) of the \(D\)-grid. For a continuous probability, apply the [fixed near-unit window theorem](original-all-sublog-rank-and-fixed-near-unit-width.md) to the actual subset \(S\), with the exponent loss chosen small relative to \(\xi/C_*\). This gives (3). No requirement that \(S\) be a fixed fraction of \(A\) is used.

For clarity, the same near-unit theorem for grid fraction holds at \(D>\operatorname{diam} f(A)\). In the sampling proof of §2 there use the discrete uniform probability of the good grid indices in place of normalized Lebesgue probability. The initial average over true score differences is unchanged. For the Parseval exceptional-count step, take \(H_0=\max(2,\operatorname{diam}f(A))\) and \(|t|\le H_0\). For \(1\le k\le K\) fixed in that proof each residue \(kt\bmod D\) occurs at most \(O(k+1)\) times in this interval. The sum of the squared transforms over one period is the reciprocal of the good fraction. Hence the exceptional-integer count costs at most a further \(O(K+1)\) constant, with \(K\) depending only on the fixed window. The independent-sampling estimate and the rank-\(O(\log H_0/\log(1/u))\) convex progression argument are unchanged. Bounded diameters can be paid directly. This proves the grid claim without using an approximate angular thickening.

## 2. Strip one actual slot before counting the physical frequencies

Set \(G_3=G/F\) on \(E\), zero elsewhere, so
\(\|G_3\|_2^2\le L^2 V^{-2}\|G\|_2^2\). For any set \(Q\subset\mathbb Z\),
\[
 \begin{aligned}
 \sum_{H\in Q}|\widehat G(H)|^2
 &\le n\sum_{H\in Q}\sum_{x\in A}|\widehat G_3(H-f(x))|^2\\
 &= n\sum_R |\widehat G_3(R)|^2\,
                     |\{x:R+f(x)\in Q\}|.
 \end{aligned}
\]
The convolution is finite in the stripped slot, and all squared sums are nonnegative. Using (3) with \(Q=\{H:|\widehat\mu(H)|\ge1-u\}\) and Parseval proves (1), since \(nC^{1/3}/V^2=(n^3V^2/T)^{1/3}\). Off that set the Fourier multiplier has modulus \(\le1-u\), proving (2). The same stripping calculation applies to **every translate of every small-rank convex progression** with at most \(LC\) readings, by the occupancy theorem in the same reference. More generally the same bound holds for sets or grids at density \(\ge1/(LC n^\beta)\), \(\beta\ge0\), with the right side multiplied by \(n^{\beta/3}\). Thus a union of \(n^\gamma\) such charts is still power-small when \(\gamma<\delta/3\), choosing the rank coefficient sufficiently small in terms of the margin.

Using the **untruncated** four-slot transform and summing the trivial multiplicity of each true difference would not give the same conclusion for all \(\delta>0\). Matching the remaining third-order squared norm to the actual height \(V\) is essential. For instance \(G=1_E|F|^2|F(\cdot+d)|^2\) works with exactly the same \(d\) as a dominant real pair; \(G_3\) need not be a short trigonometric polynomial.

## 3. A consequence on true return probabilities and its limit

For any non-null \(E\) as above, take \(G=1_E\) and \(\mu\) uniform on a real set \(B\) of measure \(\ge1/(LC)\). Equation (2) says
\[
       \mathbb E_{b,b'\in B}|E\cap(E+b-b')|\le(1-c)|E|.
\]
Likewise the average over a single shift is at most \(\sqrt{1-c}|E|\) by Cauchy, even for an independently translated test set of the same measure in the second slot. Taking any fixed \(\beta<\delta\), and adjusting the gap constant to the remaining margin, a set of shifts with overlap \(>(1-c/4)|E|\) has measure less than \(1/(C n^\beta)\) for large \(n\). The same argument for \(G=1_E\) and \(G'=1_{E'}\), \(|E'|=|E|\), controls the weighted number of three-term additive configurations in **arbitrary** such large sets. It rules out near-perfect invariance, not a subpower or constant overlap below the gap. In particular the exact partial permutations in the bank do not supply this forbidden near-perfect invariance under a common shift. No inference of an unrestricted \(T\ll M^\epsilon n^5\) is made.

The [finite regression](../experiments/original_truncated_level_bank.py) checks the stripped Fourier identity, maximum translated preimage bound, level support comparison and comb partial permutations on a discrete true cubic test. All asymptotic losses above come from the separate mathematical arguments.
