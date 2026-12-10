# Six full native radicals: the whole high CRT slice is nearly an exact-score diagonal

This concerns the genuine four-source-head refinement of the [full-stock high-order test](https://github.com/Su-long-ai/math/blob/d75139b7060f4e56518a9e0adb30e498af6ca630/checkpoints/original-double-native-full-pivot-nonprincipal-signal.md). It gives an upper on the distinct-score part of **the same full, unfiltered-in-moduli** six-factor population, not an upper for the original eighth moment. No new modulus supply or substitute phase is assumed.

## 1. Setup and per-cell signed upper

Fix the four physical source roots \(\xi_1,\ldots,\xi_4\), \(H=\sum f(\xi_i)\) and the six actual scores \(h_I=\sum_{i\in I}f(\xi_i)\), \(|I|=2\), with distinct \(h_I\). The target true middle score is \(s=f(y_1)+f(y_2)\) and the full residual mass at \(s\) is
\[
                 w(s)=r_{++}(s)r_{++}(H-s).
\]
We only discard the \(s=h_I\) lines needed for the nonzero radicals and the standard exceptional signed-binary score, not any \(q_I\)-dependent subset of the original population. Away from the exceptional score, the elementary cubic binary factorization gives \(\|w\|_\infty\le L=M^{o(1)}\). All physical \(s\)'s lie in an integer interval of diameter \(\Delta\ll_f M^3\). Centered binary exceptions can be removed globally at \(Ln^5\) as in the original full-prime-support theorem.

For any **actual** seed \(s_0\) with \(w(s_0)>0\), let \(q_I\mid h_I-s_0\) be its pairwise coprime native squarefree divisors; in the main application these are the full radicals stripped at the support of \(\prod_{I<J}(h_I-h_J)\). Set \(Q=\prod_I q_I\). The result below is conditional only on those actual moduli, and allows an independent cutoff for each coordinate. Write
\[
 L_q(d)=q^{-1}\!\sum_{\substack{a\bmod q\\ \operatorname{ord}(a/q)\le \lambda q}}e(ad/q),
 \qquad g_q(d)={\bf1}_{q\mid d}-L_q(d),\qquad
 \alpha=\prod_I(1-L_{q_I}(0)).
\]
Here \(0<\lambda<1\); the \(\lambda\)'s can vary. For each \(q\), grouping by exact order and using the elementary Ramanujan sum formula yields
\[
 |L_q(d)|\le q^{-1}\!\sum_{\ell\mid q,\,\ell\le\lambda q}|c_\ell(d)|
 \le \tau(q)\,\frac{(q,d)}q,\qquad 0\le L_q(0)\le\lambda\tau(q).
\]
The corresponding bound for \(|g_q(d)|\) is \((1+\tau(q))(q,d)/q\). Since \(q_I\mid s_0-h_I\), the genuine six high-order factors satisfy, for every original integer score \(s\),
\[
 \left|\prod_I g_{q_I}(s-h_I)\right|
         \le L\,\frac{(Q,s-s_0)}{Q}.
\]
The product of gcd's is **exactly** the gcd with \(Q\), by coprimality. The total distinct-score weight is bounded individually per cell, with no averaging or degree assumption on the set of active cells:
\[
 \sum_{s\ne s_0}|w(s)|\left|\prod_I g_{q_I}(s-h_I)\right|
 \le \frac{L\|w\|_\infty}{Q}\sum_{0<|d|\le\Delta}(Q,d)
 \ll \frac{L\|w\|_\infty\Delta}{Q}.
\]
Indeed \((Q,d)\le\sum_{r\mid Q,r\mid d}r\), and for nonzero integers with \(|d|\le\Delta\) each divisor \(r\) contributes at most \(2r\lfloor\Delta/r\rfloor\). The exclusion of \(d=0\) legitimately removes the \(+1\) in this divisor estimate.

Thus the actual normalized high-order six-factor mean of the whole original \(w\) is
\[
               G=\alpha w(s_0)+O\bigl(L\Delta/Q\bigr).
\]
The bound is an **absolute** sum of individual distinct-score contributions, not just cancellation pooled across anchors. At critical height \(M\asymp n^2\), the main genuine supply \(q_I>n^{1+\delta-\epsilon}\), \(\epsilon<\delta\), gives \(Q>\Delta\) by a power. The unrestricted congruence count is exactly \(w(s_0)\), since \(s_0\) is the sole feasible integer score in the full interval for that CRT class. For the chosen \(\lambda=n^{-\eta}\), \(\alpha=1-O(L n^{-\eta})\). Each active unweighted cell consequently has \(G=(1+O(Ln^{-\eta}+L\Delta/Q))w(s_0)\), as \(w(s_0)\ge1\). In particular the high-order mean cannot have power-smaller size than the selected original mass: the entire main term is the exact **same \(s\)** contribution. Real distinct octets may occur at that same \(s\); this result does not count them as distinct scores.

## 2. Operator and maximum versions

For arbitrary complex \(u,v\) on the actual integer score interval, let \(\widehat u(\theta)=\sum_s u(s)e(s\theta)\). The normalized mixed sesquilinear form across the same six high-order components, of total denominator \(Q\), has kernel \(K(s,s')=\prod_I g_{q_I}(s-s')\). Its off-diagonal row and column \(\ell^1\) sums are \(O(L\Delta/Q)\) by the preceding elementary divisor sum, and its diagonal is \(\alpha\). Schur's test gives the exact normalization
\[
 \frac1Q\sum_{\vec a\text{ all high}}
 \widehat u\!\left(\sum_I a_I/q_I\right)
 \overline{\widehat v\!\left(\sum_I a_I/q_I\right)}
 =\alpha\langle u,v\rangle
      +O\!\left(\frac{L\Delta}{Q}\|u\|_2\|v\|_2\right).
\]
Thus even coupled raw weights and two different genuine vectors do not create a distinct-score Gram gain on the complete high slice. Insert the single genuine translation phase \(e(-r\sum_I a_I/q_I)\) and the main term is the *ordinary* shifted overlap \(\alpha\sum_s u(s)\overline{v(s-r)}\), with error \(O(L(\Delta+|r|)\|u\|_2\|v\|_2/Q)\). The same row bound uses the larger interval of possible nonzero \(s-s'-r\). Any progress from such a twist must come from that exact integer overlap.

There is also an unconditional counter to a pointwise or supremum cancellation claim based on the same six high-order conditions. By CRT the exact combined angle \(1/Q\) has individual residues \(a_I=(Q/q_I)^{-1}\bmod q_I\), all of **full** order \(q_I\). Its offset relative to the actual seed \(s_0\) is coherent with the entire original nonnegative \(w\):
\[
       \Re\left[e(-s_0/Q)\widehat w(1/Q)\right]
       \ge \bigl(1-O((\Delta/Q)^2)\bigr)\sum_s w(s).
\]
More generally every scalar angle is within \(L/Q\) of a full-order CRT grid point: an interval of \(K\) consecutive integers has \(K\varphi(Q)/Q+O(2^{\omega(Q)})\) units, and \(\varphi(Q)/Q\ge 2^{-\omega(Q)}\). The actual polynomial-height \(\widehat w\), after removing an irrelevant common phase, changes by at most \(O(L\Delta W/Q)\) under such an approximation. Thus the large *individual* component orders do not force the combined real angle away from any coherent arc. This does not assert a large contribution on a positive fraction of the high grid; it rules out using large component orders alone for any uniform or maximum gain.

## 3. Exact arithmetic cost of two natural anchor shifts

This gives concrete original-population upper bounds for the shifted problem isolated by §2. Write \(r=r_{++}\) with the standard exceptional binary score omitted, and for this comparator use \(w_H(s)=r(s)r(H-s)\) before any of the six additional anchor-dependent zero cuts. Those cuts only reduce the nonnegative shifted counts below. Set
\[
 A_H(d)=\sum_s w_H(s)w_H(s+d),\quad
 B_d(s)=r(s)r(s+d),\quad C_2(d)=\sum_s B_d(s).
\]
Then exactly \(A_H(d)=(B_d*B_d)(H-d)\), and \(\sum_H A_H(d)=C_2(d)^2\). In particular \(\sum_{H,d}A_H(d)\le T\), with equality for the fully untrimmed binary data. This is a statement about actual ordered roots, not a heuristic density model.

* **Adjacent anchor change.** If \(d=f(a_1)-f(a_2)\ne0\) is an actual one-root swap of an anchor pair, fix \(a_1,a_2\) and then group the two other original anchors by \(H\). Their true binary multiplicity is at most \(L\), outside one reusable exceptional binary score. This part of the sum can therefore be bounded by \(LC_2(d)^2\) for each fixed adjacent pair. The real cubic difference \(d\ne0\) has at most \(L\) actual lifts \(a_1,a_2\), yielding the genuine weighted bound
\[
       \sum_{\text{actual anchors at a nonzero adjacent shift}} A_H(d)
       \le L \sum_{d\in f(A)-f(A),\,d\ne0} C_2(d)^2\le LT .
\]
The estimate does not bound the exceptional part of this twelve-root statistic unless that part is cut; the main original eight-root binary exception has its own \(Ln^5\) payment.

* **Disjoint anchor-pair change.** With two disjoint complementary anchor pairs let their actual scores be \(z\) and \(H-z\), so \(d=2z-H\). Their original multiplicity is exactly \(w_H(z)\). The symmetry \(w_H(z)=w_H(H-z)\) shows that the untrimmed comparator of this real anchor-weighted statistic is
\[
 \sum_{H,z} w_H(z) A_H(2z-H)
  =\sum_{H,z,j} w_H(z-j)w_H(z)w_H(z+j)
  =\sum_j C_3(j)^2,
 \qquad C_3(j)=\sum_s r(s-j)r(s)r(s+j).
\]
Thus this natural attempt at a nonzero-shift Gram is exactly a *weighted three-term progression count* in the actual two-cube score set, squared by the second true pair. Its \(j=0\) term is \((\sum_s r(s)^3)^2\le L T_4^2\ll Ln^4\). Nonzero offsets give \(C_3(j)\le L C_2(j)\) by the uniform binary cap, hence at most \(LT\) total, not a power saving below \(T\). The formula includes some \(d=0\) anchors; deleting those or the six zero cuts only lowers this comparator. One also has the correct but insufficient \(\sum_j C_3(j)\le T_6\) by Hölder on \(\int F(\theta)^4\overline{F(2\theta)^2}\), for the untrimmed binary data (trimmed counts are bounded above by them).

The linked upper-bound inputs do not resolve the remaining proper shifted overlap. For example [Wooley, *Sums of two cubes*, pp. 1–3](https://www.math.purdue.edu/~twooley/publ/1995%20T3P.pdf) estimates equal cube scores at a **shift in the raw linear sum**, not the shifted score equality here. [Brüdern–Wooley, *A Montgomery–Hooley theorem for sums of two cubes*](https://link.springer.com/article/10.1007/s40879-021-00495-4) treats the variance over ordinary progressions for complete positive intervals; it does not fix true four-root anchors or give the arbitrary sparse \(C_3\) overlap with this exact pairing. The \(LT\) comparisons above do not supply a proper shifted positive signal. No unrestricted eighth-moment closure follows.

## 4. A precise sixth-moment threshold for a real shifted saving

Let \(T_6\) be the **full actual** sixth for the same \(A,f\). The untrimmed \(C_2\) is the Fourier coefficient sequence of \(|F|^4\), and it pointwise majorizes the nonnegative trimmed \(C_2\). Hausdorff–Young gives \(\|C_2\|_{\ell^3}\le T_6^{2/3}\). Consequently the adjacent reflected sum in §3 is at most
\[
       L\min\!\left(T,\ n^{2/3}T_6^{4/3}\right)
\]
by Hölder on at most \(n^2\) actual score differences. For disjoint anchor pairs, \(C_3\le L C_2\) and \(\|C_3\|_1\le T_6\). Interpolating between these actual \(\ell^1,\ell^3\) norms yields the upper
\[
                         L\min\!\left(T,\ T_6^{3/2}\right)
\]
for the whole anchored progression comparator, including harmless diagonals. Thus a fixed-power saving below \(T=n^{5+\delta}\) would follow from a true sixth below \(n^{(13+3\delta)/4}\) in the adjacent case or \(n^{(10+2\delta)/3}\) in the disjoint case, with fixed-power slack. The general \(T_6\le \sqrt{T_4T}\ll L n\sqrt T\) gives no such power when \(T\le Ln^6\). We do not replace this full sixth by the norm over any selected arc; such a replacement would require a proven transfer for the actual positive integer coefficient vectors.

## 5. Regression over actual source and target octets

[GitHub Actions 48613662532](https://github.com/Su-long-ai/math/actions/runs/48613662532/job/149392525794) checks 1,112 actual true cubic full-stripped cells (940 with every one of six factors larger than its actual alphabet size), 1,112 CRT exact-score singletons, and target stocks with up to 54 distinct exact scores. The test checks 10,028 distinct-score summands, 30,084 physical Gram entries, 1,986 direct modular DFTs, and 1,112 actual shifted forms, plus 1,464 binary and 170 progression identities. These fixtures certify the scope and exact arithmetic but are not examples of \(T\ge n^{5+\delta}\).

## 6. All true raw overlaps in the anchor-shift comparison are power-small

This part does not improve the completely private residual upper. It shows that any substantial shifted comparison at genuine excess would have to be about **twelve different physical roots**, not just unequal scores. Let \(r_-(d)=\#\{(a,b)\in A^2:f(a)-f(b)=d\}\) and keep the earlier reusable binary exceptions out of every participating true binary. The original identities are
\[
  \sum_d r_-(d) C_2(d)\le T_6,\qquad
  \sum_d r_-(2d) C_2(d)\le \int |F(\theta)|^2|F(2\theta)|^4\,d\theta\le T_6.
\]
For untrimmed binary data the first two displayed inequalities are equalities up to the last Hölder inequality. The second follows directly by comparing genuine Fourier exponents \(x+2d=0\), and only uses measure preservation of the fixed integer dilate.

**Adjacent shift.** Keep the actual changed pivots \(a_1,a_2\) fixed, with \(d=f(a_1)-f(a_2)\ne0\). The eight residual slots make two independent ordered transitions \(C_2(d)\), \(C_2(-d)\) before requiring the anchor total \(H\). Given those transitions, the two other source anchors \(a_3,a_4\) have their true binary score fixed and multiplicity \(\le L\). A transition with a specified physical root \(z\) in any fixed slot has at most \(Ln\) realizations: choose its pair mate and the other pair has a prescribed score. Thus a cross-transition root overlap costs at most \(Ln C_2(d)\) before the \(L\) anchor factor (sum over \(z\) in one transition, use the bound in the other). For an overlap within a transition, either a binary uses the same root twice (cost \(Ln\) for the transition), or the two bins at separation \(d\) share a root (cost \(n r_-(d)\le Ln\)). A residual slot equal to \(a_1\) or \(a_2\) is paid by the same fixed-root bound.

If one of \(a_3,a_4\) equals a residual slot, choose the transition containing that slot in \(C_2(d)\) ways, thereby fixing that anchor, then choose the other anchor (\(n\) choices). The resulting exact \(H\) prescribes both binary scores in the other transition, with \(\le L\) completions. An anchor-only overlap also leaves at most \(O(n)\) choices for \((a_3,a_4)\) at fixed \(a_1,a_2\); after the first transition the second is determined to \(\le L\) multiplicity. Summing over the true pivot pairs via \(r_-(d)\) proves \(LnT_6\) for the union of all these finitely many overlap cases.

**Disjoint shift.** In §3's two ordered three-term progressions, a fixed root in one of the six slots of one progression, at fixed step \(j\), gives a true one-progression count \(\le Ln\) (one mate determines its three exact binary scores). Summed over the fixed root, this is the actual \(C_3(j)\). An overlap between the two progressions therefore costs \(Ln\sum_j C_3(j)\le LnT_6\). A repeated root within one of the six individual binary pairs has the same bound. For an overlap between different binaries of one progression and \(j\ne0\), choose the shared root, then the displaced score difference is either \(j\) or \(2j\). The count is at most \(Ln r_-(j)\) or \(Ln r_-(2j)\); the remaining binary in that progression has prescribed score. Pair against \(C_3(j)\le L C_2(j)\) on the opposite progression and use the two preceding displayed estimates. The centered \(j=0\) stock is still \(\ll Ln^4\) by §3 and is not claimed to have twelve different roots.

Since \(T_6\le Ln\sqrt T\), the reusable total \(LnT_6\) is \(Ln^2\sqrt T=o(T)\) at \(T\ge n^{5+\delta}\), with polynomial ambient height. This charges actual, finitely many physical role equalities in the original translated-weight statistic, not an abstract diagonal of a moment. It cannot be used to remove the same-exact-\(s\) term of §1: that term is a different comparison, present even if the complete original octet has eight distinct roots.

The all-role check ran in [Actions 48614587642](https://github.com/Su-long-ai/math/actions/runs/48614587642/job/149395827768): 2,135,944 adjacent actual anchor records and 194,900 disjoint nonzero-step progression records in the small grids, including the source/target-only and cross-progression-only coincidences. All these small records overlapped physically, but the completely private survivor is not empty. [Actions 48614866453](https://github.com/Su-long-ai/math/actions/runs/48614866453/job/149396836397) finds it for both pure and nonpure cubics in the real alphabet \([1,72]\). For \(f(x)=x^3\), the actual four anchors \((2,21;\ 7,22)\) have \(H=20260\) and disjoint-pair shift \(-1722\); the two actual target quartets \((4,13;\ 18,23)\), \((3,8;\ 16,25)\) give \(s=2261,539\), both nonzero and different from the six anchor pair scores. All twelve raw roots are distinct. This is a proper shifted fixture, not an original-excess claim.
