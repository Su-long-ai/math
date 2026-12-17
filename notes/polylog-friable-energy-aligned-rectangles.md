# Aligned rectangles and rooted determinant dispersion

17 December 2026 UTC. **A powered upper on compressed sectors of the actual S01 receiver, not a proof of S01.** The
[polynomial biclique core](polylog-friable-energy-polynomial-bicliques.md)
forces two orientations through almost every edge but does not align their second anchors. Here both axes have polynomial common neighborhoods on the **same actual rainbow rectangle**. Averaging independent ordinary prime moduli in the actual row squares then gives powered non-concentration of the two true cofactor displacements' product at nearly every original edge.

Use the same actual \(C,D,h=CDj\ne0\) with genuine rich color \(b=Cx-Dz\), actual squarefree cofactors and their true time translates, and the same near-critical parameters \(v_C,v_D,v,t,\rho,\beta\). Write \(L_0=\mathcal E T^{-t}\) for the required aggregate scale and \(\mathcal E\ge T^\beta\) for the true height envelope. The estimates apply to an arbitrary positive subset of those comparisons; in that case the certified shapes lie inside that subset. Split each shore by the previous at-most-three time-conflict colors (no two starts differing by the actual time step in one class). All physical roots in the rectangles and fans are then distinct across the two time levels and across shores, using also the opposite-label unit restrictions.

## 1. Simultaneous common neighborhoods at the same rectangle

In one actual cell put \(N=n_X+n_Y\) with \(e\) edges. Write \(c_X(x,x')\) for the true common-neighbor count of ordered distinct first-shore vertices, and \(P_X=\sum_{x\ne x'}c_X(x,x')\); define \(c_Y,P_Y\) symmetrically. The ordered rectangle count is
\[
 W_4=\sum_{x\ne x'}c_X(x,x')(c_X(x,x')-1)
    =\sum_{z\ne z'}c_Y(z,z')(c_Y(z,z')-1).
\]
For \(e\ge2N\) the degree Cauchy bound gives \(P_X\ge e^2/(2n_Y)\) and \(P_Y\ge e^2/(2n_X)\). If \(e\gg\sqrt s\,N^{3/2}\), a second Cauchy gives \(W_4\ge P_X^2/(2n_X^2)\) and the symmetric lower; here the linear term in the square is genuinely smaller. In particular \(W_4\gg e^4/N^4\).

Call a rectangle **central** if it is rainbow and its two opposite-shore pairs each have at least \(16s+16\) common neighbors. Failure of the first-shore condition costs at most \((16s+16)P_X\); similarly for the second shore. Repeated colors cost at most \(2P_X\): after fixing a pair of rows and one common neighbor, properness allows at most two other neighbors whose two-color sets intersect. Since \(P_X/W_4\ll N^3/e^2\) and similarly for \(Y\), the three bad sectors are a small fraction when \(e\) exceeds a large constant times \(\sqrt s\,N^{3/2}\). Thus there are \(\gg e^4/N^4\) central rectangles.

A central rectangle extends to an **aligned cross**: choose \(s\) extra right neighbors of the same two left roots and \(s\) extra left neighbors of the same two right roots. First keep the four central colors and drop the constant number of candidates confusing them. Within each fan a candidate conflicts with at most two others; between the two fans each selected vertex rules out at most four candidates of the other fan, by properness on each of its two stars. Thus choose a rainbow first fan of size \(s\), discard at most \(4s\) from the other pool, and choose a rainbow second fan of size \(s\). The union is rainbow. No edge between two extra outer vertices is claimed.

Set \(J=\lfloor s^{3/2}\sqrt N\rfloor\). In the **full** cell form the static subgraph of edges which are central edges in fewer than \(J\) central rectangles. Any rectangle central in this subgraph is central in the full graph, so its central count is at most \(J e_{\rm bad}/4\). If it exceeds the usual density threshold, the preceding lower gives \(e_{\rm bad}\ll(J N^4)^{1/3}\ll\sqrt s\,N^{3/2}\). Thus the same cap always holds. One may assume \(s\le N\) or the cap is trivial. This proves powered **rooted** supersaturation in the full cell. It is not a stable central-edge deletion assertion: one could lose an outer fan edge before deleting any of the four central edges. If only membership *anywhere* in the whole cross is required, stable deletion by the first deleted edge of a full shape is valid.

## 2. Independent residue banks with half the cost

Take independent ordinary prime moduli \(m,n\in[P,2P]\), \(P=T^\omega\) with fixed \(\omega>0\), on the first and second shores respectively. One may omit \(m=n\) at negligible bank measure. Partition into the literal cofactor residues in the two genuine time rows. With
\[
 F_{1,X}=T^{t+A_X+o(1)},\quad
 A_X=\{2(1-v_C)-(1+\delta)v_D\}/3,\quad
 F_{2,X}=\mathcal E T^{-(\beta-1/3)v_C+o(1)}
\]
as in the [aggregate row bounds](polylog-friable-energy-polynomial-bicliques.md#1-a-joint-second-row-moment-with-no-second-label-tax), write \(N_X(a;m)\) for the true first-row size at residue \(a\bmod m\) (indices \(C,D,h\) suppressed). Then
\[
 \mathbb E_m\sum_{\mathcal I,h,a\bmod m}N_X(a;m)^2
 \ll F_{1,X}+T^{-\omega+o(1)}F_{2,X}.                       \tag{1}
\]
Indeed two starts in one residue have real displacement \(\ell\). The actual \(\ell=0\) term is exactly the first moment. Off the diagonal, \(m\mid\ell\ne0\) and the time translates have this same displacement. Fix \(C\); the genuine nonzero time difference of cofactors \(g=h/C=Dj\) pays its opposite labels by the actual divisors \(D\mid g\). Only then enlarge the count at fixed \(C\) to
\(T^{o(1)}\sum_{\ell\ne0:m\mid\ell}r_{S(T/C)}(\ell)^2\).
A real nonzero polynomial-height \(\ell\) has only \(O_\omega(1)\) prime divisors in the bank. Averaging and summing the actual native \(C\) menus proves (1); the other shore is symmetric. No divisor estimate is applied at zero.

Let \(N_{a,b}\) denote the refined cell order. The first-shore part of \(\sum_{a,b}N_{a,b}^{3/2}\) is copied at most \(2P\) times across the other shore. Cauchy on the true rows and again on the bank average gives
\[
 \mathbb E_{m,n}\sum_{\mathcal I,h,a,b}N_{a,b}^{3/2}
 \ll T^{o(1)}\sum_{i=X,Y}
            \{P F_{1,i}+P^{1/2}(F_{1,i}F_{2,i})^{1/2}\}.    \tag{2}
\]
In the limiting worst bin the two normalized exponents against \(L_0\) are at most \(\omega-1/24\) and \(\omega/2-1/192\) (the true first-moment \(\delta\) allows extra slack). For the first one maximize \(2t+A_i-\beta\) using \(t\le v_C+v_D-2\rho\); its limit is \(-1/24-\delta/24\). The second is the prior \(3/2\)-moment saving plus half the bank exponent. With \(s=\lceil T^\eta\rceil\), the averaged static deletion from Section 1 is powered whenever
\[
                            \eta+\omega<1/96               \tag{3}
\]
with fixed slack and sufficiently near-critical parameters.

Cells of order below \(T^\nu\) contain at most \(T^\nu\sum N_{a,b}\ll T^\nu P\sum_i F_{1,i}\) comparison edges, so these too are powered if \(\nu<1/24-\omega\) with fixed slack. Double count the actual edge–modulus-pair deletion incidence. Outside a power-small original edge set, each individual edge is good in all but a power-small fraction of modulus pairs. This is not a claim that one fixed pair works for every edge.

## 3. A rooted product menu cannot be small

Fix a good original edge \((x,z)\) with its true labels and time. Every good modulus pair supplies \(T^{3\eta/2+\nu/2-o(1)}\) distinct central rectangles with other roots \(x',z'\). Each gives
\[
 K=(x'-x)(z'-z)\ne0,\qquad m\mid(x'-x),\quad n\mid(z'-z).
\]
The four physical intercepts have cross determinant \(CDK\), with the sign fixed by orientation. Neither difference is replaced by its residue. Each fixed \(K\) determines at most divisor-many signed splits, each fixing the actual other two roots of the original edge. It can occur for at most divisor-many bank pairs, since both moduli divide \(K\). Consequently there are at least
\[
                         T^{3\eta/2+\nu/2+2\omega-o(1)}
\]
distinct rooted \((x'-x)(z'-z)\) values for almost all original edges. By taking \(\eta+\omega\) close to \(1/96\) and \(\nu\) close to \(1/24-\omega\), this gives any fixed exponent \(\chi<7/192\).

In particular a positive comparison sector whose full set of central products through each edge in that sector lies in an edge-dependent menu of at most \(T^\chi\) values, for fixed \(\chi<7/192\) with suitable slack, is powered below \(L_0\). The menu can be chosen after seeing the entire original edge. A fixed-size menu of physical determinant intervals of total width \(T^{v+\chi}\) is also paid, since each physical determinant is a literal multiple of \(CD\). This is an upper on **concentration of the whole family**, not a bound on all rectangles that happen to contain one particular product.

## 4. What remains of the background joint upper

Fix one entire actual rainbow cross. For any \((2s+2s+O(1))\) actual rich colors choose independently genuine background witnesses represented as \((W_i,W_i-b_i)\), of true row size at least \(K_0=T^{b_*-\epsilon}\). A prescribed affine system in these actual witness roots and fixed receiver constants reduces to a system in the genuine anchors \(W_i\). If it has rank \(r\) on those anchors, condition on all nonpivots: at most one tuple of pivots solves it, so its relative weight is at most \(K_0^{-r}\). Summing over \(O(s^m)\) placements of \(m\) distinct colors gives a fixed-power upper whenever \(m\eta<r(b_*-\epsilon)\). This applies, for example, to extra repeated translations or affine parallelogram conditions on up to eight distinct witness colors with positive rank, allowing fixed slack and a fixed finite choice of rules. The coefficients may use all already fixed receiver roots. If a compatible interval instead restricts each pivot, charge the product of the actual true smooth capacities after conditioning.

The original color parallelogram has anchor rank **zero** after substitution. Also for any two different colors the two corresponding witness-endpoint displacements differ by the nonzero color shift; they are not two equal translations forming an automatic second rectangle. Thus the forced aligned crosses and powered menu dispersion do not by themselves bound the general well-dispersed independent background. Its joint upper with both full marked time layers remains open.

[Exact finite replay](../experiments/polylog_friable_aligned_rectangles.mjs)
checks the static central count, the actual two-shift residue transpose with clean diagonal, true color conflicts, and rooted product recovery.
