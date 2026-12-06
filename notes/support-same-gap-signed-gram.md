# Fresh true same-gap marks on a fixed-mode Gram, and the literal same-gap spectrum

This concerns the actual unreversed horizontal word \(H\) and actual full checkerboard \(V\) of [the old full-word Gram](https://github.com/Su-long-ai/math/blob/84d799ed2e080fbc5b5abc5c8f43bd6fe8a37b3a/notes/support-old-full-v-restored-horizontal-gram.md). A true same-prime gap mark can be inserted on the two copies of one shore of its Gram with no independent-prime hypothesis, **if a lower for that Gram is already supplied**. The principal-Mellin/nonzero-additive completion then has exact orthogonality; a separate fixed mixed-mode bound uses both physical chord factors. This is not the CP50 quotient voltage, not a fresh gap comparison on one of the four crossing edges, and not an unmasked original scalar signed lower. Unrestricted E8 remains open.

## 1. PSD placement, exact diagonal, and harmonic normalization

Let \(\mu_t\) be the original probability distribution on actual four-root rows with true \(t\). For the original indicator reservoir write \(U_t\) for its size and \(\mathcal T=\sum_t U_t^2\). Use the original weights \(U_t^2/\mathcal T\) on exact levels. Let \(M_{q,t}\) be the actual finite matrix with entries
\[
       M(E,F)=\sqrt{\mu_t(E)\mu_t(F)}\,m_{q,t}(E,F),\qquad |m_{q,t}|\le1 .
\]
Independent left/right weights with the same normalizing reservoir are also allowed. A row restricted away can be set to zero; do not renormalize separately after the prime-dependent deletion. The inner kernel can include the actual level, a fixed nonzero additive mode or a fixed Mellin mode at \(q\), and prime-dependent unit masks. Write \(A=MM^*,\ S=\operatorname{Tr}(A^2)\). If \(v_E\) is the row of \(M\) tensored with its conjugate, then
\[
        \langle v_E,v_{E'}\rangle=|A(E,E')|^2.
\]
For the **same prescribed real source gap** \(j(E)=x-y\) on both copies, let
\[
 S^{\rm coarse}_{q,t}=\sum_{E,E':\,j(E)\equiv j(E')\ (q)}|A(E,E')|^2.
\]
This equals \(\sum_{b\bmod q}\|\sum_{j(E)\equiv b}v_E\|^2\). Hence
\[
                        S^{\rm coarse}_{q,t}\ \ge\ q^{-1}S_{q,t}.       \tag{1}
\]
The four original remaining edge factors are phase-bearing; the mark is on the two opposite *source copies*. No step asks one such phase to be independently distributed from its actual prime. In particular \(M_{q,t}\) and its actual frequencies may change with \(q\). This is a PSD binning argument, not an additive large sieve with varying amplitudes. Using an unrelated gap on the second source copy would invalidate the squared-norm identity.

If \(S^{\rm new}\) also requires \(j(E)\ne j(E')\) as integers, the loss is at most \(C_t=\sum_j\mu_t(j)^2\) because \(|A(E,E')|^2\le \mu_t(E)\mu_t(E')\). For the original indicator (or uniformly comparable-weight) squared-level law, the [same real gap exact alias estimate, §4 (3)](https://github.com/Su-long-ai/math/blob/e310cc2408c2f4960a080507a7ffd161470045b8/notes/support-denominator-gap-overheight-packet.md) gives
\[
              \mathcal T\,\mathbb E_t C_t\ll Ln^4,\qquad L=M^{o(1)}.     \tag{2}
\]
In brief, compare two true directed chords \((y+j,y),(y'+j,y')\) of the same gap. Their actual score difference, unless zero, factors as \(3j(y-y')(y+y'+j)\), with divisor-many possibilities across *all* \(j\). The other two true chords cost \(n^4\) in total. The zero-gap/zero-difference parts are accounted separately in the cited bound. Thus over a bank \(\mathcal Q\subset[Q,2Q]\),
\[
 \sum_{q\in\mathcal Q}\mathbb E_t S^{\rm new}_{q,t}
 \ \ge\ \sum_{q\in\mathcal Q}\mathbb E_t S_{q,t}/q
       -O(|\mathcal Q| L n^4/\mathcal T).                           \tag{3}
\]
For example if \(\mathcal T\ge n^{5+\delta}\), a bank average Gram lower \(n^{-\eta}\) at \(Q\asymp n\) survives with margin when \(\eta<\delta\). Every retained mark is a divisor of the nonzero actual gap difference of the two source copies. If the prime set is restricted to divisors of \(t\) one must instead use its actual harmonic sum; (3) does not supply a full bank of those primes. A trace supported on the exact gap alias can saturate (1); the test for genuinely fresh marks is (3), not (1) alone.

There is an even-path version: expand a trace as a squared norm of its true half-path amplitude, for each fixed pair of outer endpoints. On the two adjoint copies choose the same \(J\) specified distinct internal vertex positions and the same true gap projection in each matched pair. Binning each half-path before its square by its full \(J\)-tuple of residues at this very \(q\) costs at most \(q^J\), even if frequencies and prime-dependent couplings are part of the original path amplitude. In a fixed bank, the error from at least one exact equality among the marked real gaps is \(O_J(C_t+|\mathcal Q|C_t^J)\) after summing \(q\): with a nonzero gap difference there are \(O_J(1)\) bank primes per actual pair of paths (polynomial height and \(Q\ge n^\rho\)); if all \(J\) are exact, their probability is \(C_t^J\) under the original product of the distinct interior position measures. This last charge takes absolute values of the actual edge factors and uses the original outer normalization. With different prescribed one-shore gap distributions one can use the largest corresponding \(C_t\). It does not assume the actual paths are independent after imposing marks. For \(J>1\), a single bank only returns one prime-name factor, not \(J\); its aggregate cost remains of order \(Q^{1-J}\) up to the bank density. No invented path, alternate orientation, or lower at fixed \((q,t)\) is asserted.

## 2. Exact nonzero-additive completion for a common source gap

Let \(q>3\), \(f(x)=x^3+\kappa x\), and fix one common source gap \(j\ne0\) in \(\mathbf F_q\). Use literal directed source scores \(G=f(x)-f(y)\), \(k=u-v\), and target \(r,s,S\). Both whole rows retain their original exact \(t\); their lower scores are \(G-t,S-t\), with reduction only after that equality. The actual literal additive word is
\[
 H=(G-S)\left(\frac{j}{j-r}+\frac{k}{k-s}-1\right),\qquad
             r,s,k\ne0,\quad r\ne j,\ s\ne k .
\]
When \(a\ne0\), remove one true unary phase from each shore (depending also on this fixed \(j\)). Writing \(R=j/(j-r)\), the remaining phase is
\[
                  e_q(aG R)\ e_q\big(a(G-S)k/(k-s)\big).              \tag{4}
\]
Complete \(R\) and \(S\) to \(\mathbf F_q\), keep \(s\ne0\), and give every entry \(s=k\) weight zero. Completing \(R\) is just an upper: the actual target values \(r\ne j\) correspond to a subset of \(R\) via the indicated injective map. In a row Gram for (4), the \(R\)-sum is zero unless \(G=G'\). When \(G=G'\), \(k\ne k'\), and \(s\ne0,k,k'\), the \(S\)-sum is zero since \(k/(k-s)-k'/(k'-s)\ne0\). The diagonal is at most \(q^3\). Thus its counting operator norm is \(\le q^{3/2}\). On actual raw finite-field states, each score and nonzero directed gap determines a midpoint up to two choices, since the score equals \(j(3(x+y)^2+j^2+4\kappa)/4\). Each whole-row gap/score state lifts at most four times. Restricting true separately weighted shores and restoring unary phases is lawful; it gives at most an absolute constant factor in the counting norm.

The \(O(q^{3/2})\) bound also holds on the literal standard unit chart, with principal Mellin equal to \(1\) on this chart. To see this, subtract the exclusions one at a time; each forbidden support has the same norm bound even for an arbitrary bounded matrix supported there.
* The two optional \(H=0\) axes \(G=S\) and \(jk=rs\) split into disjoint blocks of at most \(O(q)\) rows by \(O(q^2)\) columns, grouping by \(G\) or \(k\). Raw or cubic-score equality of any specified source and target slots has the same block bound, grouping by the shared value. A fixed raw source slot leaves at most \(O(q)\) whole rows on this fixed-\(j\) chart: fixing an upper slot fixes its partner and \(G\); fixing a lower slot leaves its mate, which determines \(G\), and then at most two upper lifts. The analogous target count is \(O(q^2)\). A cubic-score slot has at most three raw values.
* The literal upper and lower \(\phi\) numerator cofactor zeros are exactly \(G/j^2=S/r^2\) and \((G-t)/k^2=(S-t)/s^2\), respectively. These are also such disjoint blocks. The head-score factors are already covered above. Vertical cuts are unary.
* For the literal upper cubic denominator \(B=(z-x)Q(w,x-j)-(w-x+j)Q(z,x)\), with \(Q(u,v)=u^2+uv+v^2+\kappa\) and \(d=z-w\), the coefficients in \(x^2,x\) are \(2d+j\) and \(d(z+w)-j(3z-w)-j^2\). For every fixed \((z,w)\) this is a nonzero polynomial in \(x\) except possibly \(d=-j/2,\ (z,w)=(-j/4,j/4)\); there the remaining constant is \(-3j(3j^2+16\kappa)/32\). A nonexceptional column therefore has \(O(q)\) bad source rows (bounded choices of \(x\), then one free lower gap or endpoint). A fixed source has \(O(q)\) bad upper target chords by degree in \((z,w)\), hence \(O(q^2)\) target records after its complementary score. At the one exceptional target chord there are only \(O(q)\) target rows, and there are \(O(q^2)\) sources in total. Each piece gives the claimed norm by the row/column Schur bound. For the lower \(B\) the source lower chord varies in the full plane (there is no fixed lower gap); the polynomial of the complementary source chord is nonzero from the highest-degree part, and a fixed lower chord lifts at most two upper chords. This gives the same \(O(q)\) column, \(O(q^2)\) row count. For either direction the highest-degree part in the varying raw pair is a nonzero multiple of the product of the two variables and their difference.

No arbitrary extra pair mask can be inserted by calling it principal Mellin.

## 3. Arbitrary fixed mixed character, using both complete true score curves

For \(a\ne0\), arbitrary \(\chi\) of this same \(q\), take the literal matrix \(e_q(aH)\chi(V)\) on its unit chart, with the two physical \(\phi\) numerators and denominators, not a head-only substitute. The source and target vertical factors of \(V\) are unary. On one fixed source \(j\), the resulting counting operator is
\[
                             O(q^2).                                 \tag{5}
\]
This weaker exponent than (4) is pointwise in the mixed mode and does not use an additive Haar average. It is not meant to supersede the separate [two-curvature atom mixed Haar estimate](support-full-v-two-curvature-atom-gram.md).

Here are the complete Gram details. For fixed target score \(S\), the target upper and lower chord variables lie independently on their two actual finite-field score curves \(C_S,C_{S-t}\), where \(C_b:f(z)-f(w)=b\). If \(b\ne0\), \(C_b\) has a geometrically integral normalization: for gap \(d=z-w\), \((z+w)^2=(4b-d^3-4\kappa d)/(3d)\) has a simple pole at zero. The gap is then a separable degree-two function, so above a fixed nonzero finite gap its ramification index is at most two. These curves and their chart masks have uniformly bounded algebraic complexity. For two source rows with common \(j\) and \(G\ne G'\), the upper relative additive phase on \(C_S\) is \(a(G-G') j/(j-r)\), apart from a constant. It has a genuine pole of order one or two at \(r=j\). On \(C_{S-t}\) the lower relative phase is
\[
                 a\left((G-S)\frac{k}{k-s}
                       -(G'-S)\frac{k'}{k'-s}\right).
\]
If \(k=k'\) it has a pole at \(s=k\) since \(G-G'\ne0\). If \(k\ne k'\), at least one of the two displayed poles is present since \(S\) cannot equal both \(G,G'\). On each curve the pole order is strictly between 0 and \(q\), so the rank-one Artin–Schreier sheaf is geometrically nontrivial there, and tensoring with the literal Kummer quotient cannot cancel its wild inertia. The appropriate \(q\)-complete sums are separately \(O(\sqrt q)\), by [Deligne, Weil II, Thm. 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/) and the tame-plus-bounded-Swan Euler-characteristic bound. Removing the finitely many forbidden points is part of this complete curve sum; if a factor's chart kills the entire score slice its contribution is simply zero. The relative gauges introduce a scalar, not a wild pole replacement.

For \(S\notin\{0,t\}\) their product is \(O(q)\), so the full sum over \(S\) is \(O(q^2)\). The at most two excluded score slices each have \(O(q^2)\) target states by the elementary cubic plane bound and need no cancellation. If \(G=G'\) but \(k\ne k'\), only the lower sum is known square root, apart from \(S=G\); the total is \(O(q^{5/2})\). A fixed source has only \(O(q)\) other sources with \(j,G\) fixed. The remaining \(j,k,G\) aliases have at most four actual finite-field lifts and cost at most \(q^3\) each. There are at most \(O(q^2)\) total source states at this \(j\); the Gram Schur sum is \(O(q^4)\), proving (5). One may complete with independent unary target cuts by restriction afterwards, not by inserting arbitrary weights inside the complete curve sum. Optional cross raw/score inequality masks and the two \(H=0\) masks can instead be removed by the separate support bounds of §2. There is no claim for an extra arbitrary coupled mask.

## 4. True weighted upper and exact scope

Let \(a_q,b_q\) be maximum masses of actual finite-field raw states on the two shores (the corresponding maxima on \((j,k,G)\), \((r,s,S)\) also suffice), with the original \(t\) normalization in §1. Weighted pushdown to the raw states multiplies operator norms by at most \(\sqrt{a_q b_q}\); unary phases depending on an entire original lift remain diagonal unitaries before that pushdown. For each source class \(j\) sum the Schatten fourth powers using \(\|B\|_{S_4}^4\le \|B\|_{\rm op}^2\|B\|_{S_2}^2\) and \(\sum_j\|P_jM\|_{S_2}^2\le1\). On the indicated charts this gives
\[
 S^{\rm new}_{q,t}\le S^{\rm coarse}_{q,t}
       \ll
       \begin{cases}
            q^3 a_q b_q,&a\ne0,\ \chi=1,\\
            q^4 a_q b_q,&a\ne0,\ \chi\text{ arbitrary}.
       \end{cases}                                                    \tag{6}
\]
It also gives an unmarked upper through (1) with one additional factor \(q\). In particular the marked calculation compares a supplied lower against \(S/q\), not \(S\); a two-coordinate atom cap \(q^{-7/4}\) does **not** close this. For the full mixed result one needs genuinely stronger state control or a smaller upper on the original measure and a lower on its same literal phase. The principal additive mode \(a=0\) is not included. This note does not identify an ordinary-gap mark with a unit on one of the four \(H,V\) crossing edges.

[Finite regression](../experiments/support-same-gap-signed-gram.js): 40,272 exact denominator coefficient checks, 955,116 exact completion exponents, and six actual 16-distinct-integer rectangles at the same exact \(t=368\), both \(q\mid t\) and \(q\nmid t\), for \(\kappa=0,1,-5\). On the two source copies the gaps are genuinely unequal but equal mod \(q\); all four crossing literal \(\phi\) factors are live. Both principal Mellin and Legendre phases agree with the actual Gram placement. The fixture checks finite arithmetic, not a new scalar lower.
