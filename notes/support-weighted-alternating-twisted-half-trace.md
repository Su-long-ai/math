# Weighted alternating half-traces allow arbitrary local phases without a common Gram dilation

**Status: proved positive-majorant Schatten bound for a typed alternating edge-state path and one literal closure. The unrestricted scalar eighth remains OPEN.** This is a supplement to [weighted incidence](https://github.com/Su-long-ai/math/blob/3591c10c/notes/integrator-weighted-overlapping-cycle-incidence.md) and [overlapping-cycle Schatten trace](https://github.com/Su-long-ai/math/blob/3591c10c/notes/support-general-private-necklace-overlapping-cycle-schatten-trace.md). No new signed lower or representation of the actual original scalar is claimed.

## 1. Setup in exactly the original edge weights

Take a finite simple weighted bipartite graph \(G=(L,R,E)\) with the original physical edge weights \(b_e\ge0\). Write \(B(x,y)=b_{xy}\) on edges and 0 otherwise. With the usual maps \(I_X(x,e)=\sqrt{b_e}\mathbf1_{x=X(e)}\), let \(P_X=I_X^*I_X\) on physical edge states. Its entry is
\[
 P_X(e,f)=\mathbf1_{X(e)=X(f)}\sqrt{b_eb_f}.
\]
Let \(d_X(x)=\sum_{e:X(e)=x}b_e\), \(D_X=\max_x d_X(x)\), \(Q=P_L^{1/2}P_RP_L^{1/2}\), and
\[
 T_j=\operatorname{tr}Q^j=\operatorname{tr}(BB^*)^j,\quad j\ge1,
 \qquad r=\operatorname{rank}B\le\min(|L|,|R|).
\]
The moments here count **all overlapping** closed walks with their actual product weights.

For one fixed supplied common character, suppose each genuine *local* adjacency factor has matrix \(A_i\) with \(|A_i(e,f)|\le P_{X_i}(e,f)\) entrywise, and successive \(X_i\) alternate. The \(A_i\) can be unrelated complex matrices: literal local character values, their conjugates, and genuine pair masks are allowed. Neither \(A_i\) nor any combination of two is assumed PSD.

## 2. Half-path bound, exact endpoint resolution

For a path of \(m\ge2\) factors and \(P=P_{X_1}\cdots P_{X_m}\),
\[
 \|A_1\cdots A_m\|_{S_2}^2
 \le \sum_{e,f} P(e,f)^2
 \le D_{X_1}D_{X_m}T_{m-1}. \tag{1}
\]
The first inequality uses entrywise nonnegative matrix-product majorization. For the second, expand the positive \(\operatorname{tr}(P P^*)\). The two endpoints in its cyclic turn sequence are consecutive same-side pairs. Entrywise \(P_X^2(e,f)=d_X(X(e))P_X(e,f)\) on its support, so each pair can be collapsed to one \(P_X\) at cost \(D_X\). After both collapses the trace is an alternating \(2m-2\)-turn trace, exactly \(T_{m-1}\). This also proves (1) for \(m=2\); no \(T_0\) is used.

A stronger endpoint-resolved form retains the genuine loads instead of the maxima. Put \(\mathscr D_X(e,e)=d_X(X(e))\) on positive-weight edges, and let \(C_m\) be the alternating product of \(m-1\) ordinary vertex transfers \(B,B^*\) from side \(X_1\) to \(X_m\), in that order and orientation. Then
\[
 \|A_1\cdots A_m\|_{S_2}^2
 \le \sum_{x,y}d_{X_1}(x)d_{X_m}(y)|C_m(x,y)|^2,\qquad
 \|\mathscr D_{X_1}^{-1/2}A_1\cdots A_m\mathscr D_{X_m}^{-1/2}\|_{S_2}^2
 \le T_{m-1}. \tag{2}
\]
Indeed \(P=I_{X_1}^* C_m I_{X_m}\). The normalized incidence maps \(I_X\mathscr D_X^{-1/2}\) are coisometries on the live vertex range, so the positive normalized majorant has Hilbert--Schmidt norm \(\|C_m\|_{S_2}=T_{m-1}^{1/2}\), also for odd \(m\).

For an arbitrary insertion \(K\) closing an alternating \(m\)-turn open path, cut at \(j\) with \(2\le j\le m-2\). Applying (2) to the two halves gives the completely weighted bound
\[
 |\operatorname{tr}(K A_1\cdots A_m)|
 \le
 \|\mathscr D_{X_m}^{1/2}K\mathscr D_{X_1}^{1/2}\|\,
 \max_{e}\sqrt{d_{X_j}(X_j(e))d_{X_{j+1}}(X_{j+1}(e))}\,
 \sqrt{T_{j-1}T_{m-j-1}}. \tag{3}
\]
This keeps the actual inside join and the genuine outside endpoints of \(K\). It is useful if the known physical Schur bound is strongest with these original endpoint weights.

## 3. An extra dimensionless closure and a replaced graph turn are different

For \(m=2k\), cut into \(k+k\) factors. Schatten Hölder and (1) imply
\[
 \|A_1\cdots A_{2k}\|_{S_1}\le D_LD_R T_{k-1}.
\]
If \(D_LD_R\le \Xi\lambda_{\max}(Q)\), Hölder on the nonnegative spectrum gives \(T_j\le r^{1-j/k} T_k^{j/k}\) for \(1\le j\le k\), hence
\[
 \boxed{
 |\operatorname{tr}(K A_1\cdots A_{2k})|
 \le \|K\|\Xi r^{1/k} T_k.} \tag{4}
\]
This is an **extra dimensionless insertion** \(K\), as in the proposed \(\operatorname{tr}(KQ^k)\) receiver, not a relabeling of one original graph turn. At \(r\le n,\ \Xi=M^{o(1)}\), a physical \(K\) of norm \(O(n^{-1})\) gives a fixed power for any \(k\ge2\). No common positive Gram dilation for the signed local transitions is necessary.

For \(m=2k-1\) with \(k\ge3\), the first and last local factors live on the same side, say \(L\); \(K\) has **replaced** an \(R\)-turn. The cut into \(k\) and \(k-1\) factors gives instead
\[
 \boxed{
 |\operatorname{tr}(K A_1\cdots A_{2k-1})|
 \le \frac{\|K\|}{D_R}\,
       \Xi^{3/2}r^{3/(2k)}T_k.} \tag{5}
\]
The endpoint cost before this normalization is \(D_L^{3/2}D_R^{1/2}\sqrt{T_{k-1}T_{k-2}}\). The missing star factor is real: on the single-edge graph \(B=[b]\), the two expressions before inserting \(K\) are \(b^{2k}\) and \(b^{2k-1}\). An absolute \(n^{-1}\) operator estimate does not imply a power saving in (5) if \(D_R\) is smaller. Conversely the native \(K\) may provide the necessary *relative* contraction after its actual endpoint weights are checked in (3). Do not use (4) when the physical term is (5).

## 4. Positive dyadic graph regularization without changing weights

Assume nonzero original weights have polynomial upper/lower bounds (as for the row-normalized weights on these graphs). Before building a new positive cycle lower, partition vertices on each shore by dyads of their original weighted degrees; there are \(O(\log M)\) classes per shore. Some genuine pair of classes retains a subpower fraction of the original edge \(L^1\) mass. Retain only those actual edges, with original \(b_e\) unchanged. To check regularity, let \(W,W'\) be original and retained total mass and \(d_L,d_R\) the two original dyad lower endpoints. The sizes of the retained vertex sets are at most \(W/d_L,W/d_R\), and the retained maxima are at most \(2d_L,2d_R\). Testing \(B'\) on the normalized constant vectors gives
\[
 \lambda_{\max}(Q')=\|B'\|^2\ge (W'/W)^2d_L d_R,
 \quad D'_L D'_R\le 4(W/W')^2\lambda_{\max}(Q').
\]
Thus \(\Xi=M^{o(1)}\) is available in the newly built weighted positive reservoir. This operation preserves \(L^1\) mass on a polylogarithmic scale **before** cycle extraction. It does not say some fixed previously signed global moment survives deletion, nor even that this dyad retains a comparable fraction of an arbitrary already-selected cycle corpus.

## 5. Scope for the original scalar placement

The argument covers actual scalar local phases and pair masks, for a fixed supplied shared frequency, or after averaging over an **already present** shared normalized Fourier parameter. An auxiliary trace of freely enlarged dimension or a hidden nonlocal mask is not included. A global private-cycle mask cannot be inserted entrywise as though it were a local turn condition. A genuine finite/rank-controlled encoding must first be given if that mask must appear inside the signed path. The positive denominator \(T_k\) includes all overlapping walks, and the genuine private-cycle estimate supplies a lower on it, not on an arbitrarily twisted sum.

Thus the P0-C remaining structural check is exactly whether the **already centered original** scalar produces the same-weight inserted form (4), the relative-closure form (5), or neither. No new Haar variable, signed lower, copy refund, or fourth-to-eighth proof is inferred. The [exact Gaussian-integer regression](../experiments/support_weighted_twisted_path_half_trace.py) checks both parities, both sides, arbitrary local complex phases/masks and the missing-star boundary over unequal actual star loads.
