# Six-fold true cubic differences from ordinary intersection scores

**PROVED conditional raw-growth branch.** Let \(H\subset[-m^C,m^C]\cap\mathbf Z\), \(m=|H|\to\infty\), and suppose for every fixed \(j\ge1\) that \(|jH|\le m^{\rho+o(1)}\), where \(1\le\rho<3/2\). Then the genuine vertical set
\[
 \mathcal D_6(H)=
 \left\{\sum_{i=1}^6(t_i^3-u_i^3):
 t_i,u_i\in H,\quad \sum_i(t_i-u_i)=\sum_i(t_i^2-u_i^2)=0\right\}
\]
contains at least \(m^{6-3\rho-o(1)}\) distinct nonzero integers. Unlike the four-fold cube branch, one first forms a nontrivial **three-against-three** relation in a true overlap. The overlap itself may be a Sidon set. No modular rectification, assumed lift, or lower-degree host is used.

## 1. Exact count for an overlap

For a nonzero **true integer** \(h\), write \(B_h=H\cap(H-h)\), \(r_h=|B_h|\), and \(Q_h=|3B_h|\); ignore empty overlaps. Let \(M_0=\max(2,\max_{x\in H}|x|)\). For any integer \(S,Q\), a labelled triple \((a,b,c)\) with sum \(S\) and square sum \(Q\) satisfies
\[
           2(3Q-S^2)=(3a-S)^2+3(b-c)^2.
\]
If the right side vanishes, the original triple is determined. Otherwise the number of pairs on the right is \(O_\epsilon(M_0^\epsilon)\): \(u^2+3v^2\) is the norm of \(u+v\sqrt{-3}\) in the Eisenstein integers, which form a unique factorization domain, and each element of norm \(N\) divides the rational integer \(N\) in this ring. The number of such divisors is \(O_\epsilon(N^\epsilon)\) by rational prime factorization (at most two distinct Eisenstein prime factors above any rational prime), absorbing the degree-two height. The tuple is uniquely recovered from \(S,3a-S,b-c\).

Consequently there are \(\gg_\epsilon r_h^3 M_0^{-\epsilon}\) distinct true \((S,Q)\) for the triples in \(B_h\), and one *exact* first-sum fibre contains at least \(r_h^3/(LQ_h)\) distinct second sums, where \(L=O_\epsilon(M_0^\epsilon)\) is uniform in \(h\). Subtract the second sum of one genuine triple in that fibre. There are at least \((r_h^3/(LQ_h)-1)_+\) distinct nonzero \(\Delta_2\) there.

For both triples \(a_i,b_i\) in the same actual first-sum fibre, use the genuine six-against-six tuples
\[
 P=(a_1+h,a_2+h,a_3+h,b_1,b_2,b_3),\qquad
 Q'=(a_1,a_2,a_3,b_1+h,b_2+h,b_3+h).
\]
Membership is in the original \(H\), not just in an abstract model. The first difference vanishes directly; the second is \(2h\sum_i(a_i-b_i)=0\); the third is \(3h\sum_i(a_i^2-b_i^2)=3h\Delta_2\). Every such nonzero output is a true PTE difference. For a fixed nonzero output, the number of possible signed \(h\)'s is \(M_0^{o(1)}\) by the usual integer divisor bound, irrespective of how many root tuples give the output at that \(h\).

Thus, with subpower losses in polynomial height, an unconditional useful form of the receiver is
\[
 |\mathcal D_6(H)\setminus\{0\}|
    \ \ge\ M_0^{-o(1)}
           \sum_{h\ne0:r_h>0}\left(\frac{r_h^3}{M_0^{o(1)}\,Q_h}-1\right)_+ . \tag{1}
\]
All subpower factors mean that an arbitrarily small fixed loss is available, with its constants then fixed. In particular set \(Q_0=|3H|\), \(W=|H-H|\). If \(W Q_0^{1/3}\le m^{2-\eta}\) for some fixed \(\eta>0\), discard \(r_h\le (2LQ_0)^{1/3}\). Their total \(r_h\)-mass is \(o(m^2)\), and the diagonal \(h=0\) contributes only \(m\). Hölder gives \(\sum_{\mathrm{remaining}}r_h^3\gg m^6/W^2\). Formula (1) therefore gives
\[
                   |\mathcal D_6(H)\setminus\{0\}|
                       \gg_\epsilon m^{-\epsilon}\frac{m^6}{Q_0W^2}. \tag{2}
\]
The same argument yields \(\gg_\epsilon m^{-\epsilon}E(H)^2/(m^2 Q_0)\) when the ordinary additive energy \(E(H)=\sum_h r_h^2\) exceeds \(m^{2+\eta}Q_0^{1/3}\): low \(r_h\)'s contribute at most \((2LQ_0)^{1/3}m^2\), and Cauchy on the remaining \(r_h\) gives the third moment bound.

## 2. Raw-fold consequence and limits

Under the displayed low-fold hypothesis, \(Q_0\le m^{\rho+o(1)}\). Also \(W\le m^{\rho+o(1)}\). To see the latter without any claim about \(|H+H|\) being small relative to \(m\), translate \(H\) to contain zero. Pass to a subsequence on which \(b_j=\lim\log_m|2^jH|\) exists for each fixed \(j\); it increases to \(b\le\rho\). Choose \(j=j(m)\) sufficiently slowly that \(Y=2^jH\) and \(2Y\) both have size \(m^{b+o(1)}\). As \(H\subset Y\), Ruzsa's triangle inequality gives \(W\le |Y-Y|\le |2Y|^2/|Y|=m^{b+o(1)}\). The subsequence criterion gives the asserted \(W\) bound. With \(4\rho/3<2\), (2) proves the stated exponent. One may replace \(\rho\) by the stabilized exponent \(b\) when it exists.

There is a fixture where \(B_h=\{0,1,4,10,12,17\}\) is strictly Sidon, so that at this particular nonzero step no two-against-two nontrivial relation can complete a true cube. It nevertheless has the equal triples \((1,4,17)\) and \((0,10,12)\), whose common first sum is 22 and whose second sums differ by 62. With \(h=100\) and \(H=B_h\cup(B_h+h)\), the twelve actual root positions give the nonzero cubic difference \(18{,}600\).

This only prices true overlaps large enough to activate the three-root norm count. Very low raw energy or raw Sidon behaviour in the arbitrary class from the [parent cube-modulus checkpoint](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md) may have no such overlaps. Neither the unrestricted vertical supplier nor the original scalar eighth-moment bound follows.

**Branch regression.** [GitHub Actions 49003146439 / job 150724400913](https://github.com/Su-long-ai/math/actions/runs/49003146439/job/150724400913) passed 9,394 exact integer norm checks and the simultaneous exact first- and second-moment tests. It confirmed the twelve-distinct-root Sidon-step output 18,600, and found 262 distinct nonzero outputs on the translated progression and 64 on the 3AP-free ternary digit fixture. The deliberately sparse nonuniform fixture yielded no nonzero output through this receiver. The fixture claims no asymptotic numerical proof.
