# Global fixed high real correlation keys in many next-digit cosets

**A proved near-sixth, low-fold bridge, not the fifth-scale upper.** Let \(X\subset[1,M]\cap\mathbb Z\), \(M=n^{O(1)}\), \(n=|X|\), \(f\) a fixed integral cubic, \(S=f(X)\), \(F(\theta)=\sum_{x\in X}e(\theta f(x))\), and \(T_{2j}=\int|F|^{2j}\). Suppose \(T_8\ge n^{6-o(1)}\) and \(|kS|\le n^{2+o(1)}\) for each fixed \(k\). Fix \(h\ge1\), \(\beta>0\) with \(h\beta<2<(h+1)\beta\), and let \(p\asymp n^\beta\). At almost every prime in this dyad there are
\[
    B n^{-o(1)},\qquad B=n^{(h+1)\beta-2},
\]
distinct nonzero \(b\bmod p\), and for each \(b\) a **globally fixed** true rational shift \(s=(b+pa)/p^{h+1}\) for which
\[
          H(s)=\int_\mathbb T |F(\theta)|^4|F(\theta+s)|^4\,d\theta
                      \ \ge\ T_8 n^{-o(1)}.                                \tag{1}
\]
All these shifts are witnessed by genuine overlap of one common high-angle alphabet, independent of the prime and not determined after seeing the individual angle or the target tuple. This strengthens pointwise high neighbours on the same rational grids: pointwise existence alone does not imply (1) at an actual fixed shift.

At critical height \(M=n^{2+o(1)}\), \(h=2\) and \(E_+(X)\le n^{2+o(1)}\), the keys can be chosen so every real arc of length \(C/n^2\), for any fixed \(C\), contains at most \(Bn^{-c}\) of them at a typical \(p\), for some fixed \(c>0\).

## 1. Form one true high-angle alphabet in a common exact grid

Set \(q=p^h,\ q'=p^{h+1}\), and choose a positive integer \(V\) divisible by all \(q'\) in the finite prime bank, with \(V>16\max_{x\in X}|f(x)|+16\). This is a mathematical common grid, not a proposed finite simulation; its size has no role in an exponent loss. It may be increased if desired. Identify \(t\in\mathbb Z/V\mathbb Z\) with the true real angle \(t/V\bmod1\). The discrete fourth and eighth means are exactly the continuous ones, since the complete true score lags have absolute value \(<V\). For any displacement \(s\), the same is true of the true product \(|F(\theta)|^4|F(\theta+s)|^4\) averaged over \(\theta=t/V\).

The [general cubic fourth bound](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) gives \(T_4\le n^{2+o(1)}\). Choose levels slowly enough that the high set
\[
                       E=\{t\bmod V:\ |F(t/V)|\ge n^{1-o(1)}\}
\]
has \(|E|=Vn^{-2+o(1)}\), with a matching \(Vn^{-2-o(1)}\) lower. Indeed below this level the eighth mean is at most \(T_4\) times the fourth power of the level; choose the level low enough relative to the subpowers in the fourth upper and eighth lower. Each surviving value contributes at most \(n^8\).

On the score side form the true pair mass \(n^{-2}r_2(y)\), projected modulo \(V\). There are no aliases by the bound on \(V\), so the mass \(\mu\) has \(\|\mu\|_{4/3}^4\le n^{-2+o(1)}\) by \(\|r_2\|_{4/3}^4\le \|r_2\|_1^2\|r_2\|_2^2\). Its unnormalized Fourier transform is \(F(t/V)^2/n^2\). Weight \(1_E\) by the conjugate phase of \(\widehat\mu(t)\) to test the sum of its absolute values. Hölder and the discrete fourth expansion (discarding phases, not inventing positivity) yield
\[
                   (n^{-o(1)}|E|)^4
                              \le \|\mu\|_{4/3}^4\, V\,E_+(E).
\]
As \(|E|=Vn^{-2\pm o(1)}\), this implies \(E_+(E)\ge |E|^3n^{-o(1)}\). BSG in the **one common** cyclic group gives \(E_*\subset E\), \(|E_*|=Vn^{-2\pm o(1)}\), with \(|E_*+E_*|\le n^{o(1)}|E_*|\). Plünnecke–Ruzsa thus gives \(|3E_*-2E_*|\le n^{o(1)}|E_*|\), independent of \(V\). All later uses are of this same \(E_*\).

## 2. Packing and counting actual pairs on each prime grid

At almost every \(p\) the [typical prime-power theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) bounds the genuine pair-score kernels \(|(2S-2S)\cap q\mathbb Z|\le n^{2-h\beta+o(1)}\), \(|(2S-2S)\cap q'\mathbb Z|\le n^{o(1)}\). As a consequence of the **true** fourth means,
\[
 \#\{E\text{ points in a }q\text{-coset}\}\le n^{o(1)},\qquad
 \#\{E\text{ points in a }q'\text{-coset}\}\le B n^{o(1)}.                   \tag{2}
\]
A \(j\)-coset here means one translate of the subgroup of actual real grid angles with denominator dividing \(j\). For (2), the total fourth sum on an arbitrary such coset is at most \(jT_4\) times the cardinality of the corresponding integer score kernel; this follows by exact expansion, because each genuine two-against-two coefficient is at most \(T_4\).

Write \(G'=(V/q')\mathbb Z/V\mathbb Z\), of cardinality \(q'\), \(\pi:\mathbb Z/V\mathbb Z\to(\mathbb Z/V\mathbb Z)/G'\), and let \(K=(E_*-E_*)\cap G'\). By (2),
\[
               |\pi(E_*)|\ge |E_*|/(Bn^{o(1)}).
\]
Choose one true representative from each occupied coset. Its translate of \(K\) is contained in a fixed fold of \(E_*\) (indeed \(2E_*-E_*\)) and lies in a separate coset. The low-fold bound of §1 gives \(|K|\le B n^{o(1)}\). Thus the earlier size cap concerns one **global difference set**; it is not a separate short list chosen at each angle.

The total number of ordered pairs of \(E_*\) within common \(q'\)-cosets is at least \(|E_*|^2/(V/q')=|E_*|B n^{-o(1)}\), by Cauchy. By (2) only \(|E_*|n^{o(1)}\) of these have difference in the subgroup of denominator dividing \(q\). This is power-smaller. On the rest the difference is a unit numerator \(g\) modulo \(p^{h+1}\). With \(|K|\le Bn^{o(1)}\), a sufficiently small subpower threshold shows that at least \(Bn^{-o(1)}\) differences \(s=g/q'\) each have \(|E_*\cap(E_*-s)|\ge |E_*|n^{-o(1)}\), treating angles as their real grid labels. This yields (1) by the exact eighth-product identity in §1 and the actual high threshold of every constituent angle. Nothing is shifted onto the unshifted true score ledger.

Finally, the **original** \(H\) has Fourier coefficient \(\nu(D)=r_{2,2}(D)^2\), where \(r_{2,2}\) counts actual two-against-two score differences. Thus for every offset \(s_0\)
\[
              \sum_{a\bmod q}H(s_0+a/q)\le q\ T_4^2
                  |(2S-2S)\cap q\mathbb Z|\le n^{6+o(1)}.
\]
Only \(n^{o(1)}\) of the above winners can share the same \(b=g\bmod p\), proving the distinct-digit claim. No assertion is made about obtaining two nontrivial high shifts in the same shallower \(q\)-coset.

## 3. Optional real-arc nonconcentration and link to the old signed ledger

Under the critical raw assumptions, [real-arc dispersion](https://github.com/Su-long-ai/math/blob/4a3248b675040c5b8e16146c0251dcc7561c3fbb/notes/support-astra63-true-high-top-digit-neighbours.md#4-real-arcs-cannot-contain-the-new-population-at-critical-raw-height) holds uniformly in the base angle and bounds every interval of \(C/n^2\) for the same prime. For each fixed \(t\in E_*\), there are at most \(B n^{-c_0}\) candidate shifts in such an interval with \(t+s\in E_*\). Sum over \(t\) and divide by the minimum true overlap \(|E_*|n^{-o(1)}\) of an accepted key. This proves the real-arc statement with any smaller fixed \(c<c_0\).

Within the previously authorized ordinary native window at \(p\), any one of these actual shifts is eligible for the [true signed single-slot supplier](https://github.com/Su-long-ai/math/blob/7b925eb6/checkpoints/original-extremal-shore-expansion-and-physical-deficit.md#4-positive-signed-signals-on-genuinely-crossed-and-individual-raw-lags-not-solely-the-marked-lag), which uses the original balanced octets at \(p\). Sufficiently small fixed-power submenus at the same \(p\) can be specified before choosing the [early raw anchors](https://github.com/Su-long-ai/math/blob/2801fd55/checkpoints/original-early-raw-anchor-code-on-native-crossed-signals.md), within its stated finite list budget. This supplies genuine nonzero \(p^{h+1}\)-keys at a fixed real level; it does **not** identify a true source-dependent secant parameter, and cannot relabel a primitive \(p^{h+1}\)-shift as a shallow \(1/p\)-shift. In particular the known small-prime displacement cancellation does not contradict these new winners, since it acts within fixed lower numerator digits.

The proof uses no unproved extension of the one-step Fourier graph to infinite iteration. All packings and pair counts are on one finite mathematical angle grid with exact continuous readback.


## 4. Simultaneous true deep phase erasure on the original shallow matching ledger

Here specialize to \(h=2\), \(2/3<\beta<1\), near-sixth \(T_8\ge n^{6-o(1)}\), and the original native same-prime transverse ledger \(\mathcal L_p\) of [the early raw-anchor theorem](https://github.com/Su-long-ai/math/blob/2801fd55/checkpoints/original-early-raw-anchor-code-on-native-crossed-signals.md). Write its degrees \(d_U\), total \(W\), and assume the verified score-residue degree cap \(C_{\rm fib}\) uniformly for a fixed \(U\) and a specified target single-score residue. This cap can be taken as \(C_{\rm fib}\le n^{2-2\beta+\varepsilon+o(1)}\) with any sufficiently small *fixed* slack \(\varepsilon>0\), by choosing the native filter margin small enough, while \(W\ge T_8/p\) up to subpowers. The numerical slack required below is \(\varepsilon<2(1-\beta)\). If keeping Kummer words, use the old split-prime choice \(p\equiv1\bmod3\). The additive result alone does not require splitting.

At the same typical \(p\), a genuinely sampled independent ordered raw pair gives the physical anchor \(\zeta=f(a)-f(b)\). Its distribution \(\sigma\) modulo \(p^3\) satisfies
\[
               \|\sigma\|_2^2\le n^{-2+o(1)}.                             \tag{3}
\]
Indeed, collision of two such residues means an actual difference \(D\in(2S-2S)\cap p^3\mathbb Z\), of which there are \(n^{o(1)}\), and any particular exact \(D\) has probability at most \(T_4/n^4=n^{-2+o(1)}\). Thus the cost to transfer a uniform \(\mathbb Z/p^3\)-anchor bound to a genuine anchor is at most \(\sqrt{p^3}\|\sigma\|_2\le B^{1/2} n^{o(1)}\).

Let finitely many bounded complex test weights on \(\mathcal L_p\) be specified before the anchors, e.g. the true signed functions at a fixed small-power submenu of the nonzero \(H\)-keys in (1). For a single designated raw chord \(\delta_i\), apply the old word Fourier expansion, but use the actual deep shift
\[
                 s_{\bf a}=\sum_j a_j\zeta_j/p^3\bmod1,
             \qquad a_j\in\{-1,0,1\},\quad {\bf a}\ne0.
\]
Freeze all anchor variables except one with \(a_j\ne0\) and at fixed \(U\) expand the square of the normalized \(V\)-sum. Except for at most \(C_{\rm fib}\) other targets per reference \(V\), the chord difference \(\delta_i(V)-\delta_i(V')\) is nonzero modulo \(p\). For those nonexceptional pairs, the uniform sum over \(\zeta_j\bmod p^3\) is **exactly zero**, even in a nonprincipal Kummer word: the word factor only sees \(\zeta_j\bmod p\), while the deep additive phase changes nontrivially as the top anchor digit varies by \(p^2\). Bounds \(|w|\le1\) and \(|\chi|\le1\) handle the exceptional pairs. Therefore
\[
 \mathbb E_{\text{true anchors}}\sum_U {d_U\over W}|S_U|
 \ \le\ B^{1/2} n^{o(1)}
           \left(C_{\rm fib}n^4/W\right)^{1/2}
 \ \le\ n^{\beta-1+\varepsilon/2+o(1)}.                                   \tag{4}
\]
As in the original theorem, select \(c\log n\) actual distinct early pair anchors by averaging over the prime bank and all predeclared small-power test weights, word Fourier modes, schedules and nonzero digits. Use \(c\) smaller than a fixed constant times the available power margin in (4) and in the old word theorem. The same old primitive-mod-\(p\) distinctness guard for all nonzero sums of digits works, so the new displacements are genuinely primitive modulo \(p^3\). This yields fixed-power small individual-slot phase sums at the new real shifts, inside each selected word and against the original \(W\), not an assertion about an unweighted surrogate. No Hensel equidistribution of actual roots was assumed; (3) is sufficient.

**Important asymmetry.** Unlike the old shallow shifts, the new p-cube shifts do not leave the old native **two-slot** phase invariant: the physical two-slot lag is known to be a multiple of \(p\), not necessarily \(p^3\). Most importantly (4) does not assert there is a difference of two actual global \(H\)-keys in the small predetermined anchor code. The key family has order \(p^3/n^2\) while the genuine cancellation code extracted by this argument is only a small fixed power of \(n\); neither set may be assumed uniform or independent of the other. Thus this is real deep detuning on the matching original ledger, and not a central cancellation or a final proof.
