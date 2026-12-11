# Original crossed raw-lag marginals and a positive lift count on the same native stock

Let \(A\) be the true integer alphabet of size \(n\), of polynomial height, and \(f\) a fixed cubic. Use \(L=M^{o(1)}\); set \(r_2(u)=\#\{(x,y)\in A^2:f(x)-f(y)=u\}\), \(r_4=r_2*r_2\), and \(T=\sum_k r_4(k)^2\). On the original positive-shore recut write \(\delta_i=f(X_i)-f(Y_i)\). The genuine \(p\)-mark is
\[
 \delta_1+\delta_2=k,\qquad \delta_3+\delta_4=-k,\qquad p\mid k.
\]
Its full mass is \(W_p=\sum_{p\mid k}r_4(k)^2\). The following receipts use the actual four raw score differences on this same original stock, including after any further mask with weights in \([0,1]\) in §2. No typical-prime assumption is made in that section. The [same-stock lower in main, §4](https://github.com/Su-long-ai/math/blob/7b925eb6/checkpoints/original-extremal-shore-expansion-and-physical-deficit.md#4-positive-signed-signals-on-genuinely-crossed-and-individual-raw-lags-not-solely-the-marked-lag) remains the input; this note does not prove a deep upper for its one physical winning shift.

## 1. A sharper one-slot lift count from unmasked positivity, without a raw lift cap

Write \(S_{p,i}(d)=\sum_{\rm full\ marked}e(d\delta_i)\). Each of these is nonnegative real, by the exact positive-shore bin Gram (put \(w(X)=e(df(X_i))\), match the integer score and first binary residue, and sum squared bin sums). For every real offset \(s\),
\[
 \sum_{j\bmod p} S_{p,i}(s+j/p)=p\sum_{{\rm full\ marked}\,:\,p\mid\delta_i} e(s\delta_i)
 \le p Z_{p,i},
\]
with \(Z_{p,i}\) the unsigned mass on the right. If \(p\mid\delta_i\), the other slot in its original two-root group is also zero modulo \(p\). Put \(D_p=\sum_{u\ne0,\ p\mid u}r_2(u)\). By the elementary exact binary cubic divisor and the bounded fibre at zero, \(r_2(0)=O_f(n)\) and \(r_4(k)\le Ln^2\); hence
\[
            Z_{p,i}\ \le\ L n^2(n+D_p)^2.                    \tag{1}
\]
There is no deletion, no collapse of the original \(p\)-mark, and no change of offset in this inequality. For actual one-slot winners \(S_{p,i}(s+j/p)\ge\lambda T/p\) with \(\lambda>0\), positivity yields
\[
         \#\text{winners}\ \le\ \frac{L p^2 n^2(n+D_p)^2}{\lambda T}.           \tag{2}
\]
For a dyadic bank \(p\asymp P=n^{\Omega(1)}\), exact nonzero \(u\) has boundedly many bank prime divisors, so outside a small prime fraction \(D_p\le L n^2/P\) (absorb the logarithm and any fixed subpower exceptional fraction). At superlinear \(P\) this is \(L p^2 n^4/(\lambda T)\), not the corresponding \(\lambda^{-2}B^2\) upper from a per-source residue-cap Parseval. A proper signed ledger differs from the full one by its deleted absolute mass; any proper winners above that mass plus \(\lambda T/p\) are therefore included in (2).

This is an upper on the **one-slot transform itself**, even when \(H\) is small. If instead counting winners of the unmasked four–four \(H(s+j/p)\) directly, the previously proved \(\sum_j H(s+j/p)\le pW_p\) is stronger. Formula (2) does not exclude an individual high \(S_{p,i}(d)\) at an arbitrary late-picked offset.

## 2. Exact crossed atoms are thinner than their one-dimensional projections

Suppose the role alphabet is screened so that every raw score residue modulo \(p\) has at most \(B\) roots. On any actual masked stock with the above mark and all four \(\delta_i\ne0\) exactly, let \(U(u)\) be the histogram of \(\delta_1\), and \(J(u,v)\) the joint histogram of the crossed pair \((\delta_1,\delta_3)\). Then
\[
       \sup_u U(u)\ \le\ L\sqrt{nB\,W_p},\qquad
       \sup_{u,v}J(u,v)\ \le\ L nB,\qquad
       \sup_{u_1,u_2,u_3}\#(\delta_1,\delta_2,\delta_3)=(u_1,u_2,u_3)\ \le\ L .
       \tag{3}
\]
The third notation denotes the largest exact atom of that triple, not a cardinality of roots with prescribed phases. The three exact values fix the fourth using the single integer equality. Each nonzero exact binary lag has at most \(L\) actual raw representations: \(x-y\) is a signed divisor after fixed affine depression and then the remaining variable satisfies a nonzero quadratic. Exact zero with a nonidentical root pair is also uniformly bounded for fixed cubic, but this fact is not needed.

For the first estimate of (3), fix \(u\ne0\). It has at most \(L\) raw pair witnesses. Possible nonzero \(k-u\) occur among actual \(\delta_2\equiv -u\bmod p\), of total raw cardinality \(\le nB\), and each multiplicity is at most \(L\). The other two slots contribute \(r_4(k)\). Apply Cauchy to \(\sum_{p\mid k}r_2(k-u)r_4(k)\), with the zero-\(\delta_2\) term removed. For the second estimate fix \(u,v\ne0\). The two fixed exact lags give at most \(L\) raw witnesses. Choose the at most \(nB\) raw pairs in the \(\delta_2\) residue; then the exact remaining \(\delta_4\) has at most \(L\) lifts. This does not require the masked weight to factor across rows.

At \(W_p\asymp_L T/p\) and retained mass \(\asymp_L W_p\), with \(T\ge n^{5+\delta}\), \(p\asymp n^{1+\eta}\), and \(B=L\), these bounds give maximum normalized masses \(L n^{-(3+\delta-\eta)/2}\), \(L n^{-3-\delta+\eta}\), and \(L n^{-4-\delta+\eta}\) respectively. The joint bound is for the **literal ordered two-coordinate object**, not its projection \(u+v\) or a common-frequency diagonal; projecting or modular folding can lose the gain.

A precise illustration of the remaining folding term: put \(J_r(v)=\sum_{u\equiv r\bmod p}J(u,v)\) and \(J_r=\sum_v J_r(v)\). Fix the old prime and the old mask, before an independent fresh dyadic bank \(q\asymp Q=n^{\Omega(1)}\). Then
\[
 \mathbb E_q\sum_{r\bmod p,s\bmod q}
       \left(\sum_{v\equiv s\bmod q}J_r(v)\right)^2
 \ \le\ \sum_{r,v}J_r(v)^2+\frac{L}{Q}\sum_r J_r^2.            \tag{4}
\]
Indeed distinct physical \(v,v'\) agree modulo at most a bounded number of bank primes. With \(u\) folded but \(v\) fixed, the atom \(J_r(v)\le Ln^2B^2\): for fixed \(v\) choose its divisor-many witnesses, choose each of \(\delta_1,\delta_2\) through at most \(nB\) actual pairs in the required residue, then read exact \(\delta_4\ne0\). The first term in (4) divides by a mass squared to give \(L n^{-2-\delta+\eta}\) in the above regime, but the second involves the **actual old marginal**. One may bound
\[
   \sum_r J_r^2
   \le L nB\,W_p\sum_{r\bmod p}
          \left(\sum_{u\ne0,\ u\equiv r\bmod p}r_2(u)\right)^2 .
\]
For this, the restricted \(k\)-convolution of the two opposite residue lists has total mass at most the square of the one-list mass and cap \(LnB\) per \(k\); use Cauchy against \(r_4(k)\) as above. The final sum is \(\ll L(n^2+n^4/P)\) on a typical original prime by the divisor count for distinct exact binary lags. Thus even this actual dividend control does not remove the fresh folded alias term at superlinear \(P,Q\). It cannot be replaced with uniform distribution from the exact atom estimates alone.

## 3. Why a standard double-mark Loewner lower does not remove the same-row scale

One can impose, for example, \(p\mid\delta_1+\delta_2\) and a fresh \(q\mid\delta_1+\delta_3\), before applying whole-shore Jensen. If both *exact* recuts vanish on proper rows, then \(\delta=(u,-u,-u,u)\), \(u\ne0\), and that configuration costs only \(Ln^2\) by the binary divisor and the \(n^2\) possible \(u\)'s. This does not pay the unavoidable full same-row contribution; \(\delta=0\) includes \(n^4\) genuine self entries.

More generally, for any complex whole-shore weight \(w\), the unmarked score Gram obeys
\[
 \sum_{\text{true }v}\left|\sum_{X:\,\sum f(X)=v}w(X)\right|^2
       \ \le\ \max_v r_v\sum_X |w(X)|^2,\qquad r_v\le Ln^2 .
\]
The standard \(pq\)-bin PSD/Jensen lower therefore never exceeds \(Ln^2/(pq)\) times its exact self, even after any score-level weighting of this type. If both primes are superlinear it is below self at a fixed power. The *actual* double-mark energy can exceed that lower, but this would require a genuine extra collision or a positive cross-shore supplier, not the usual Loewner inequality. The one-prime raw lower of main is unchanged.
