# An arithmetic-precision rank-two diagnostic for the true shallow mixed phase

**Original scalar fifth-power theorem OPEN.** A complex rank-two table cannot approximate the actual old-phase-decorated shallow native kernel on more than \(LW/R^{1/8}\) of the original dyad when the required *relative entry accuracy* is an inverse-cubic power of the actual root-of-unity order. The additive part tested is the literal \(H'\), not a numerator or shifted scalar. This is not an operator norm, not a constant-error approximation theorem, and not an excess-specific signed lower.

Use an eligible pure or deformed \((C,G\bmod Qp)\) physical box for the [literal relative additive theorem](support-native-additive-only-relative-fourth.md); the optional ordinary all-prime rerun is justified by the [geometric rank result](support-deformed-shallow-trigonal-rank.md#5-optional-rerun-without-an-inertness-restriction). We use only its fixed-target triple histogram bound
\[
                  \sum_{F_0,F,h}n(F_0,F;h)^3\ll Lm^4,\qquad m=s+t,              \tag{1}
\]
where \(n\) is the number of actual sources with both live edges and prescribed literal difference \(H'(E,F)-H'(E,F_0)=h\). In the ordinary rerun the same proof follows from the geometric rank-zero (two relative equations) coefficient condition; the arbitrary literal values are still taken at the same true \(p\).

Fix \(\alpha\ne0\bmod p\). Let the unit decoration \(b(E,F)\) have order dividing a common integer \(J\) coprime to \(p\). This includes the entire frozen, live old-\(Q\) mode and a shallow Mellin factor at \(p\) of order dividing \(p-1\), by taking a common \(J\); a wild Mellin factor at this same \(p\) is not being put inside \(J\). Set \(N=pJ\). Consider the physical kernel
\[
       w_Ew_F\,b(E,F)e_p(\alpha H'(E,F)).
\]
Allow any complex matrix \(K^*\) of rank at most two on the original two physical shores. An edge is a hit if its approximation error is at most \(c_0 N^{-3} w_Ew_F\), for a fixed sufficiently small absolute \(c_0>0\). The two-shore weights are the original dyad weights. The claim is \(O(Lm^{15/8})\) hits in a box, and hence \(LW/R^{1/8}\) on the true dyad. No assumption of independent prime bins, real coefficients, or a separable old decoration is made here.

## 1. A small complex minor cannot have an intermediate arithmetic size

Divide each row and column by its original positive dyad weight; this keeps the rank of the predictor. Every tested kernel entry is now an \(N\)-th root of unity. Normalize a \(3\times3\) kernel submatrix by row and column units to make its first row and column identically \(1\). It changes the determinant only by a unit. Its determinant is then
\[
     (e_N(A)-1)(e_N(D)-1)-(e_N(B)-1)(e_N(C)-1).
\]
If this is nonzero its magnitude is at least \(c_1N^{-3}\), uniformly for every integer \(N\ge3\). Indeed if one product vanishes, every nonzero factor is at least \(2\sin(\pi/N)\). Otherwise use representatives \(1,\ldots,N-1\) and the formulas
\[
   (e_N(A)-1)(e_N(D)-1)
       =-4e^{\pi i(A+D)/N}\sin(\pi A/N)\sin(\pi D/N).
\]
If the two sums differ modulo \(N\), the sine of the angle difference is at least \(\sin(\pi/N)\). If they differ by \(N\) as integers, the two product directions are opposite. If they are equal as integers, use the product-to-sum formula and \(A+D=B+C\); the difference of the sine products is, up to sign, \(\sin(\pi(A-B)/N)\sin(\pi(A-C)/N)\). Either it vanishes or it has magnitude at least \(\sin^2(\pi/N)\). In particular if all four entries have nonzero numerical exponents and the determinant is zero, then \(\{A,D\}=\{B,C\}\). This proof does not require any cyclotomic linear independence and applies to the composite \(pJ\) relevant to the actual mixed mode.

The determinant is Lipschitz with an absolute constant on \(3\times3\) matrices of entry magnitudes at most \(2\), by its six products. Therefore every \(3\times3\) **complete hit** rectangle has zero physical kernel minor: its predictor minor is zero and its difference is smaller than the separation just proved.

## 2. Exact rank two on a strip forces a binary numerical structure

Take any four distinct actual sources with a common set of hit targets. With at least three such targets, all minors on that strip vanish, so the physical unit kernel on the entire strip has complex rank at most two. With fewer targets the relative pair count below loses only an absolute constant, using repeated targets if necessary.

Normalize with a first source and target on the strip. For the numerical exponent matrix modulo \(N\), its first row and column are zero. The subsequent complex matrix with entries \(e_N(A_{ij})-1\) has rank at most one by subtracting off the normalized first row and column. Its nonzero support must be a Cartesian rectangle. On that support the preceding minor classification gives, in any \(2\times2\), either both rows constant or both columns constant. If a row varies between two nonzero support columns, comparison with that row shows every other row agrees with it there. Comparing each remaining support column with one of the two different values shows agreement with that row on every support column. If no row varies, each row is constant on the support. Consequently either the centered numerical exponents have at most two possible **row** profiles (a common support profile and zero), or at most two possible **column** profiles, including the zero profiles of the normalizing row and column. This conclusion also covers a support of width or height one.

The reduction of numerical exponents modulo \(p\) removes every \(b(E,F)\), since it has order dividing \(J\). What remains is \(J\alpha H'\) with exactly the same row–column normalization. Multiplication by \(J\alpha\) is invertible modulo \(p\). In the row-binary case every pair of common targets has at most two distinct actual relative \(H'\) values among the four sources. In the column-binary case a fixed positive proportion of the ordered pairs of common targets (including repeats) lie in one profile class, and therefore have equal actual relative \(H'\) across all four sources.

## 3. Price only true pairs and aggregate the original weights

If \(t_{\mathbf E}\) is the number of common hit targets of an ordered four-source tuple, the preceding branch shows that at least a constant fraction of its \(t_{\mathbf E}^2\) ordered target pairs give at most two relative values. For a fixed pair of targets, the four-source tuples of that type are bounded by an absolute multiple of
\[
   \sum_h n(h)^4+s\sum_h n(h)^3+\left(\sum_hn(h)^2\right)^2
          \ \ll\ s\sum_hn(h)^3 .
\]
The three terms allow occupancy patterns \(4,\ 3+1,\ 2+2\), respectively; Cauchy and \(\sum_hn(h)\le s\) give the last bound. Summing with (1) costs \(Lm^5\). Repeated sources have at most \(O(s^3t^2)\) tuples and are also paid. Target repetitions only increase the positive count and are already compatible with (1). Thus the original hit graph has
\[
              \sum_{F_0,F}d(F_0,F)^4
                =\sum_{\mathbf E}t_{\mathbf E}^2\ll Lm^5
\]
where \(d(F_0,F)\) counts genuine common hit sources. If \(e\) is the number of hit edges, two ordinary applications of Jensen give the matching combinatorial lower
\[
     \sum_{F_0,F}d(F_0,F)^4
       \ \ge\ \frac{(\sum_{F_0,F}d(F_0,F))^4}{t^6}
       \ \ge\ \frac{e^8}{s^4t^6}.
\]
Therefore \(e\ll Lm^{15/8}\). Restoring the original weights and summing boxes with \(m\le LR,\ \sum m\ll NU,\ W\gg NU Rw_0^2/L\) costs at most \(LW/R^{1/8}\).

This conclusion does not rule out a small but extensive fixed-mode correlation without entrywise arithmetic-precision approximation. In particular there is no inference from the presently known sparse-row lower to a rank-two predictor satisfying the required error.

**Regression.** `node experiments/native_shallow_complex_rank_two_minors.cjs` checks over 1.4 million centered root minors of both prime and composite orders, including 16,019 exact equalities, against the arithmetic equality classifications above. It does not replace the analytic minor separation or the physical star bound.
