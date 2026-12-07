# A robust low-rank fitting limit on the same pooled wholly shallow native graph

**Unrestricted scalar fifth-power theorem OPEN.** On the actual singly assigned ordinary prime bank, choose the same common integer indices that retain the old winner and the known sparse-scale lower. At those indices **every** complex rank-\(\le r\) predictor (even fitted afterward) has few accurate entries, for any fixed \(r\) and any preassigned small error scale. In contrast to [the single-prime arithmetic-precision diagnostic](support-native-shallow-complex-rank-two-precision.md), this uses continuous-size small-ball estimates on rainbow minors, not exact cyclotomic separation. It neither infers a low-rank fit from coherent correlation nor gives a lower above sparse RMS.

Use exactly the [pooled wholly shallow graph](https://github.com/Su-long-ai/math/blob/95d69b7460de8362cc8b8f2eca0eadbc310a6bda/checkpoints/original-pooled-wholly-shallow-literal-sidon-bank.md) and its [common-index upper](https://github.com/Su-long-ai/math/blob/2224350969ffc0a2ba0fb3dc41722a5978e66f18/checkpoints/original-pooled-native-fourth-trace-and-high-walks.md): \(N\) old boxes of both width at most \(2U\), \(P\) the superlinear scale, \(R=U/P\), one genuinely assigned prime per surviving physical edge, and at most \(LR\) neighbours of any given colour at an actual row or column. Unit \(H'\bmod p\) here means its nonzero *additive digit* on the existing numerical-open chart; on each actual edge at its assigned prime this digit is nonzero. The three true tame words, the old witness \(\psi_0\), and the originally assigned physical dyad weights \(w_E,w_F\asymp w_0\) are unchanged. Whole failed prime components may be removed as in the cited proof. Put \(\rho=W/(N U^2 w_0^2)\) for the true retained box density, with the usual subpower guarantees, not assumed constant.

For any fixed \(k=r+1\ge2\) and \(0<\epsilon\le1\) take the polynomial interval for the four common indices large enough first (increase its exponent depending on \(k\)). There are same-mode successful indices for which, **simultaneously for every complex rank-\(\le r\) predictor on the original vertices** (even a separate predictor in each box), the mass of edges fitted to relative error \(\le\epsilon\) is at most
\[
    C_k N U^2 w_0^2
     \left[\epsilon^{1/k}+LR/U+P^{-1}+n^{-10}\right]^{1/k^2}.     \tag{1}
\]
Relative error is measured in units of the original \(w_Ew_F\); dividing rows and columns by these fixed weights does not change predictor rank. To bound a fraction of the original \(W\), (1) carries \(\rho^{-1}\), not just a constant. In particular any arbitrarily prechosen \(\epsilon=n^{-\eta}\) with fixed \(\eta>0\) gives a genuine power upper at the original normalization. A fixed absolute error gives a small absolute box density; if the stock density is only subpower, it need not exclude a fixed fraction of the surviving mass. No arithmetic-precision \(p^{-c}\) threshold is built into the method.

## 1. Count bad colour layouts on the actual graph

In an old box let \(m_p\) be its number of assigned-\(p\) edges. The physical degree cap gives \(m_p\le2ULR\) and \(\sum_p m_p\le4U^2\). For an ordered \(k\)-by-\(k\) complete live rectangle, call it rainbow if its vertices on each shore and all its \(k^2\) assigned prime names are distinct. Repeated vertices cost \(O_k(U^{2k-1})\). To count a repeated prime at two positions with disjoint endpoints, count those two edges first:
\[
        \sum_p m_p^2\ll LU^3R,
\]
then fill the other \(2k-4\) actual vertices. If the two positions share a vertex, the sum of squared coloured degrees over vertices and colours is \(O(LU^2R)\), and there are \(2k-3\) remaining choices. Thus the nonrainbow count is \(O_k(LU^{2k-1}R)\) in each real box. There is no resampling of edge colours or conditional row injection at the unassigned primes.

## 2. An actual rainbow determinant and its small-ball estimate

Condition first on all three common tame indices and their whole-prime failures; the fixed old edge phase is also known. For a fixed rainbow rectangle, the common additive integer sees by CRT \(k^2\) distinct primes. In the exact comparison law its \(k^2\) physical entries are independent uniform rotations of their respective prime-root groups, because each local \(H'\) is nonzero. The actual law in the polynomial interval differs in bounded-event average by at most \(O((2P)^{k^2}/D_0)\); choose the original interval \(D_0\) large enough for this to be \(n^{-10}\) as well as for the earlier source moments. This comparison is only on one fixed-size rectangle, so does not require an exponentially long common index or new independent choices per prime on the stock.

Condition on its off-diagonal additive digits. The determinant is a multi-affine polynomial in the \(k\) independent diagonal rotations, and its top monomial (the product of all of them) has coefficient \(1\) up to a unit. The following elementary induction is uniform in the other coefficients:
\[
 \Pr\bigl(|P(z_1,\ldots,z_k)|\le\epsilon\bigr)
                   \le C_k(\epsilon^{1/k}+1/P)                 \tag{2}
\]
when the \(z_i\)'s are independent uniform rotations on grids of size at least \(P\) and the full product coefficient has absolute value one. For \(k=1\), the possible \(z\) are in an arc of length \(O(\epsilon)\) or none. In general write \(P=z_k a+b\). With \(|a|\ge\epsilon^{(k-1)/k}\), the relevant circle arc has length \(O(\epsilon^{1/k})\), plus at most a constant number of extra grid points after rounding. With smaller \(|a|\), apply the same induction to \(a\), whose top product coefficient still has absolute value one. Multiplication by arbitrary already fixed unit old/tame factors does not affect this proof.

It follows by summation of (2) and the genuine repeated-colour count that the expected number \(Z\) of actual complete \(k\)-by-\(k\) rectangles with absolute minor \(\le C'_k\epsilon\), over all old boxes, is at most
\[
       C_k N U^{2k}\left[\epsilon^{1/k}+LR/U+P^{-1}+n^{-10}\right].
\]
The expectation is uniform conditional on the tame indices and their prime mask. Markov with a sufficiently large fixed constant joins the known constant-probability same-index signed lower, old winner, and active-index exclusions of the pooled proof. The diagnostic does not authorize postselection of arbitrary old edge phases, although after indices are chosen its conclusion holds for all newly fitted predictors.

## 3. Take all postfitted predictors at once

In any complete hit rectangle for an error-\(\epsilon\) predictor, its fitted unit-normalized entries are bounded by \(2\), its \(k\)-minor is zero, and the physical unit minor has absolute value \(\le C'_k\epsilon\) by multilinearity in its fixed-size entries. So the same counted \(Z\) bounds the complete rectangles of *every* postfitted predictor's hit graph. No union bound over such matrices is used.

If its hit edge count at an old box is \(e\), the number of ordered \(k\)-by-\(k\) rectangles (including repetitions) is at least \(e^{k^2}/(s^{k(k-1)}t^{k(k-1)})\) by two applications of Jensen to common-target counts. The repeated-source and repeated-target patterns were already charged above. Sum across the old boxes using concavity in their individual \(Z_B/U^{2k}\), and restore exactly \(w_Ew_F\). This proves (1).

The conclusion is a low-rank structural exclusion on the exact ordinary signed phase and original bank. A source-only sparse-scale signal, or even a bilinear correlation somewhat beyond that scale, need not force an entrywise accurate low-rank fit; no such inverse statement is claimed.

**Regression.** `node experiments/native_pooled_rainbow_minor_smallball.cjs` checks the circle-arc ledger on 2,000 rotated prime grids and illustrates the CRT comparison law on 50,000 independent nine-grid determinant draws. This is a check of the fixed-rectangle analytic comparison, not a simulation of the physical source or a substitute for the assigned-colour count.


## 4. Same-mode empirical old/raw/prime centering

One can subtract the **exact empirical** joint old/null mean on the pooled bank, not only a fixed analytic background. Partition by the true old box, assigned \(p\), its actual common residue \(G\bmod p\), and both full raw row residues mod \(Q\). The number of nonempty cells is at most \(LNP^2Q^4\): a prime name and a score residue each cost \(O(P)\), and each old raw score product has \(O(LQ^2)\) raw residues on each shore. For a cell \(D\), write \(W_D\) for its actual original weight, \(Z_D\) for its weighted sum of the unit decorated phase, and \(m_D=Z_D/W_D\). Freeze the old winner and condition on the other two tame indices. At fixed cell the common \(A,b_1\) orthogonality tests the exact shallow label \((H',I)\) at its one assigned prime. Each atom has at most \(LR\) physical edges by the literal \(180\) target bound per source, and the actual \(p\)-score roster cap \(LR\). Consequently
\[
  {\bf E}|Z_D|^2\ll LRw_0^2W_D+\text{negligible finite-interval error}.
\]
Cauchy over the real cells yields
\[
      {\bf E}Y:={\bf E}\sum_D W_D|m_D|
                  \ll LQ^2W/\sqrt R ,
\]
using \(U=PR\) and the actual subpower density. As in the main pooled protocol, whole-prime masks cannot increase this sum or change any retained cell's mean; cells include their assigned prime. A further fixed refinement with at most \(J_0\) names per cell costs only \(\sqrt{J_0}\), if desired.

At the same successful mode we can impose this bound on \(Y\) by another constant-probability Markov step. For every relative-error-\(\epsilon\) rank-\(\le r\) fit of the **empirically centered** matrix, cells with \(|m_D|>\epsilon\) cost at most \(Y/\epsilon\) of original mass. On the other cells its hits also fit the original uncentered matrix at relative error \(2\epsilon\), so (1) applies. Thus the robust bound for the empirical residual has the additional term \(LQ^2W/(\epsilon\sqrt R)\). In the scale \(Q^4\ll R\) with fixed power slack, choose \(\epsilon=n^{-\eta}\) within that slack to obtain a power upper on the original weighted mass. This argument works with the exact empirical mean, which can inspect the mode and both raw coordinates; it is not a claim for an arbitrary extra postfitted table on an arbitrary subset of each cell.
