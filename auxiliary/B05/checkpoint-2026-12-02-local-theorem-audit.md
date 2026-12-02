# B05 local theorem audit — row positivity and short real chord bands

**Date:** 2026-12-02  
**Source pin:** main notes/translated-comb-local-restriction.md, blob d77a7aaff166748fd44c83af942c8e55f7fc1668.  
**Status:** the local theorem is independently checked at the row-positivity and short-chord layer; its full valuation/critical-point partition is pinned to the source proof. The global scalar eighth remains open.

## 1. Exact quantifiers and theorem

Let P be any fixed integer cubic, A subset [1,M]∩Z with n=|A|>=1, and
\[
F(\alpha)=\sum_{x\in A}u_xe(\alpha P(x)),\qquad |u_x|\le1.
\]
For every integer q>=1, every real center beta, and every circular interval I of length ell, define
\[
U(q,\beta,I)=\bigcup_{a\bmod q}(\beta+a/q+I).
\]
For every fixed real p>=4 and eta>0,
\[
\boxed{
\int_{U(q,\beta,I)}|F(\alpha)|^p\,d\alpha
\ll_{P,p,\eta}M^\eta\big(n^{p-3}+q\ell n^{p-1}\big).
}
\tag{1}
\]
All moduli are allowed: no restriction on q, its radical, or its powerful part. The estimate is uniform in the arbitrary translate beta and in all complex weights with |u_x|<=1. It is for one complete translated comb; it is not a theorem about summing arbitrarily many comb integrals without charging their overlap.

For p=8 this reads
\[
\int_U|F|^8\ll M^\eta(n^5+q\ell n^7).
\]
Thus a single comb with nominal measure q ell<=n^-2 is paid at the n^5 endpoint.

## 2. Exact row positivity identity

For each alpha,
\[
F(\alpha+a/q)=
\sum_{r\bmod q}e(ar/q)
\sum_{\substack{x\in A\\P(x)\equiv r\ (q)}}u_xe(\alpha P(x)).
\]
Summing the squared modulus over all numerators and using exact finite Fourier orthogonality gives
\[
\boxed{
\sum_{a\bmod q}|F(\alpha+a/q)|^2
=q\sum_{r\bmod q}
\left|
\sum_{\substack{x\in A\\P(x)\equiv r\ (q)}}u_xe(\alpha P(x))
\right|^2.
}
\tag{2}
\]
This is the positive row decomposition: cross terms between unequal score residues vanish exactly, not approximately. Integrating (2) over beta+I reduces the local problem to short real chord sums inside the actual residue rows.

## 3. Short real chord band lemma

Suppose a row class contains t actual roots whose distinct scores \(\lambda_1<\cdots<\lambda_t\) are separated by at least Delta>0. For arbitrary complex weights |v_j|<=1,
\[
\begin{aligned}
\int_I\left|\sum_{j=1}^t v_je(\alpha\lambda_j)\right|^2d\alpha
&=\ell\sum_j|v_j|^2+
\sum_{i\ne j}v_i\overline{v_j}
\int_Ie(\alpha(\lambda_i-\lambda_j))d\alpha\\
&\le \ell t+
C\sum_{i\ne j}\min\{\ell,|\lambda_i-\lambda_j|^{-1}\}\\
&\ll \ell t+\frac{t\log(2t)}{\Delta}.
\end{aligned}
\tag{3}
\]
The last step uses \(|\lambda_i-\lambda_j|\ge |i-j|\Delta\) and the harmonic sum. This is the short real chord saving; it requires neither a complete exponential-sum estimate nor positive coefficients.

On each archimedean/valuation class in the pinned proof, the actual score gap is
\[
\Delta\gg_P X^2 h d,
\]
where X is the dyadic root scale, h is the valuation dilation, and d is the residual modulus. Substitution into (3), followed by the exact row identity (2), gives the source's local second-moment estimate
\[
\sum_{a\bmod q}\int_{\beta+I}|F_{\rm cell}(\alpha+a/q)|^2d\alpha
\ll M^\eta m\left(q\ell+\frac{g}{X^2h}\right),
\tag{4}
\]
for a cell of m roots and g=gcd(q,h^3) in the pure-cube case. For distinct critical points the source uses h from P'(x), fixes the horizontal residue x mod h, and obtains g=gcd(q,h²); the same real gap hd and the same estimate follow. Repeated-critical cubics reduce by y=3ax+b. Exact integer critical roots are isolated.

Multiplying (4) by the cell size m^{p-2} and using mh<=2X and g<=h³ pays the spacing term by m^{p-3}. Summing the M^{o(1)} archimedean and valuation cells with Holder gives (1). This audit independently reconstructs the row positivity and the real-chord step; the detailed local root-class counting for all critical configurations is pinned in the cited source, not silently replaced by a pure-cube-only argument.

## 4. Weak-level form and charged families

The same source proof establishes, for 1<=V<=n,
\[
|U(q,\beta,I)\cap\{|F|\ge V\}|
\ll M^\eta(V^{-3}+nq\ell V^{-2}).
\tag{5}
\]
For a family of N complete translated combs with total nominal measure
\[
\Lambda=\sum_{s=1}^Nq_s\ell_s,
\]
and dyadic band \(B_V=\{V\le|F|<2V\}\), the union bound and (5) give
\[
\int_{B_V\cap\cup_sU_s}|F|^8
\ll M^\eta(NV^5+n\Lambda V^6).
\tag{6}
\]
The independent measure bound gives
\[
\int_{B_V\cap\cup_sU_s}|F|^8\le (2V)^8\Lambda.
\]
Hence the correct charged-cover statement is
\[
\boxed{
\int_{B_V\cap\cup_sU_s}|F|^8
\ll M^\eta\min\{\Lambda V^8,\;NV^5+n\Lambda V^6\}.
}
\tag{7}
\]
If every point of the set being integrated lies in at least r members of the family, divide the right side by r. This is the precise overlap payment; no disjointness is assumed.

## 5. What transfers, and what does not

- A single translated comb with q ell<=n^-2 is paid at n^5.
- A family of many combs is paid only through N, total charge Lambda, and any genuine multiplicity r as in (7).
- At q=1 and ell=1, the local eighth estimate alone is O(M^eta n^7), not n^5. The weak-level form does pay all bands V<=n^(2/3), since \(V^5+nV^6\le2n^5\).
- The prime-cube construction in the charged-cover checkpoint shows why one cannot replace the level-dependent N and Lambda by a universal O(1)-comb assumption.
- The local theorem is therefore a valid and strong input, but by itself it does not control an arbitrary whole-circle high spectrum.

No unrestricted scalar eighth-moment theorem is claimed.
