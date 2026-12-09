# Signed ordinary Fourier reading on the complete true native lag

**The unrestricted cubic eighth moment remains open.** A measured scalar coefficient on the **entire integer lag** of a proper native octet, using the same original dominant circle band. This is neither the [original double-angle autocorrelation](../checkpoints/original-eighth-weighted-sparse-minor-above-self.md), which generates an actual scalar angular difference without a native-prime assignment, nor the [signed chord-label/native three-recut theorem](../checkpoints/original-three-spectral-chords-one-native-prime.md), which reads separate chord labels but did not in itself read their common full difference. No literal finite-field \(H',I\), nonprincipal character or geometric completion is used by the measurement here.

## 1. An ordinary signed whole-lag lower at each typical physical prime, on a high band

Let the original fixed integral cubic be \(f\), on the usual strictly monotone positive-score tail; \(A\) is the original palette of \(n\) roots of height \(M\le n^{C_0}\), \(L=n^{o(1)}\), and
\[
 F(\theta)=\sum_{a\in A}e(f(a)\theta),\quad T=T_8\ge n^{5+\delta},\quad T_j=\int |F|^j.
\]
Let \(\Omega=\{V\le|F|<2V\}\) be one even dominant band, of measure \(\mu\), with \(T_B=\int_\Omega |F|^8\asymp \mu V^8\gg T/L\). Put \(c_j=\mu^{-1}\int_\Omega e(-j\theta)\,d\theta\); real, even, potentially signed, and \(|c_j|\le1\). By the exact binary divisor bound \(T_4\ll Ln^2\), so \(T_6\le\sqrt{TT_4}\) and \(T\ll Ln^6\).

Take sufficiently small \(b,g>0\), \(V\ge n^{1-g}\), a common ordinary auxiliary prime \(\ell\asymp n^b\), and a native bank \(p\in[P,2P]\), \(P=n^{1+\beta}\), satisfying
\[
 4b+4g<\beta,\qquad \beta+2b+4g<\delta
\]
with strict power margins. Choose \(\ell\) for which the number \(N_\ell\) of genuine directed distinct-root chords with \(\ell\mid a-y\) is at most \(Ln^2/\ell\). This is possible for \(1-o(1)\) of auxiliary primes after enlarging \(L\): a true nonzero raw difference has \(O(1)\) prime divisors in the bank. In particular \(\ell\) may be intersected with any earlier density-one auxiliary-prime choice. This clause does not identify the populations of two different native suppliers.

Let \(r_\ell(d)\) count those true chords of exact score \(d=f(a)-f(y)\), so \(r_\ell(0)=0\) and \(r_\ell(d)\le L\). Write
\[
 B_\ell=\sum_{j\bmod\ell}\left|\sum_{a\equiv j\,(\ell)}e(f(a)\theta)\right|^2=n+\sum_d r_\ell(d)e(d\theta),\qquad
 Q_\ell=(B_\ell-n)*({\bf1}_\Omega/\mu).
\]
Pointwise \(B_\ell\ge|F|^2/\ell\) by Cauchy across input residue classes. Therefore, on this actual band,
\[
 S_\ell:=\sum_d r_\ell(d)c_d^2\gg V^4/(L\ell n^2),\qquad \mu^{-1}\int_\Omega Q_\ell=S_\ell .
\]
Indeed the first-band mean of \(B_\ell-n\) is at least \(V^2/\ell-n\); apply weighted Cauchy with \(N_\ell\). Under the stated exponents \(V^2/\ell\gg n\).

Use actual four-root rows \(E\) made of two such chords, upper score \(G(E)\), lower score \(G(E)-C\), and exact level \(C\); initially allow internal coincidences between the two chords. Define their exact level vector
\[
 s_C=\sum_{E:\,C(E)=C} c_{G(E)}
     =\sum_d r_\ell(d)r_\ell(d-C)c_d .
\]
Parseval and Jensen on the original band give
\[
 \sum_C|s_C|^2=\int |Q_\ell|^2|B_\ell-n|^2
 \ge \mu\,(V^2/\ell-n)^2 S_\ell^2
 \gg X:=T_B V^4/(L\ell^4 n^4).
\]
The positive-band restriction preserves the lower even if \(Q_\ell\) takes either sign. Neither its Fourier coefficients nor \(c_j\) were obtained from a finite-field phase.

We now make the vector physical before positive Cauchy. Deleting rows with an internal duplicate root has squared-vector cost \(Ln^4\): an opposite-sign slot coincidence gives at most \(n r_{\rm full}(C)\) rows, with squared norm \(\le n^2 T_4\); a same-sign coincidence gives at most \(Ln\) rows per \(C\) by one true head and the nonzero signed binary sum (the one-sign tail excludes zero), and at most \(n^3\) over all \(C\). There are finitely many slot choices. The zero level also costs at most \(L N_\ell^2\) in squared vector norm, because its count is \(\sum_d r_\ell(d)^2\le LN_\ell\). Both are \(o(X)\). From now on all rows have four distinct true names and \(C\ne0\).

For each native \(p\), delete any row containing a true raw root or true score that has a nontrivial alias modulo \(p\) anywhere in the original palette. Each given row is affected at only \(O(n)\) primes, since true nonzero differences have bounded polynomial height. If \(s_{C,p}\) are the newly retained vectors, Cauchy at each \(C\) in counting removed rows gives
\[
 \sum_p\sum_C|s_{C,p}-s_C^{\rm proper}|^2\ll n T.
\]
This is a bound on the genuine full row ledger: a bad row at level \(C\) is charged by the original \(m_C\), and \(\sum_Cm_C^2=T\). There are \(J\asymp P/\log P\) primes, and \(nT=o(JX)\) since \(\beta>4b+4g\). Thus at \(1-o(1)\) of native primes the surviving vector still has squared norm \(\gg X\).

At such \(p\), group the surviving rows in actual bins \((C,G(E)\bmod p)\). For each bin, \(\int_{\Omega}|\sum_{E\in{\rm bin}}e(G(E)\theta)|^2/\mu\) is exactly the sum of \(c_t\) over its ordered physical pairs, \(t=G(E)-G(E')\). Jensen inside each bin and Cauchy over the at most \(p\) bins at a level give the whole signed total \(\gg X/p\). There are two final absolute errors:
* \(t=0\) contributes \(\le LN_\ell^2\), since given \(C,G\) both nonzero true chord scores are fixed.
* For fixed \(E\), prescribing one of its actual roots in any target slot reads that chord's mate modulo \(p\) from \(C,G\bmod p\), by score isolation. This determines its exact score, and the other true chord is then a divisor fibre. Thus at most \(L\) targets \(E'\) meet a physical source root, and their total absolute contribution is \(\le LN_\ell^2\). This uses actual residue isolation, not independent formal roots.

Both errors are \(o(X/p)\) by \(\beta+2b+4g<\delta\). Independently, the total of **all** repeated-root nonzero-\(t\) original octets across the whole native bank, even before its score-isolation and congruent-input screens, is \(\ll L nT_6\): freeze a specified repeated physical root in \(n\) ways, and the original same-level exact equation is a prescribed sum of six signed cubic scores. The corresponding Fourier coefficient in absolute value is \(\le\int|F|^6\), whether the repeated slot cancels or doubles. Each nonzero \(t\) has \(O(1)\) native prime names. Comparing with \(JX/P\) leaves a ratio at most \(L\ell^4 n^6/(\sqrt T V^4)\ll n^{4b+4g-1/2-\delta/2+o(1)}=o(1)\), since \(4b+4g<\beta<\delta\le1\). This same-cut \(T_6\) budget is compatible with the stronger local bound; do not multiply it by the number of primes.

Consequently, at almost every genuine native \(p\),
\[
 \sum_{\substack{\text{proper actual octets}\\
                  C\ne0,\ t\ne0,\ p\ell\mid t\\
                  \text{each of the four raw chords is }\ell\text{-congruent}}}
      c_t\ \gg\ \frac{T_B V^4}{L p\ell^4 n^4}
 \ \gg L N_\ell^2\,n^{\epsilon}
\]
for some fixed margin \(\epsilon>0\), restricted to the actual isolated ledger above. The last comparison absorbs recurring subpower factors in the two budgets. The prime \(\ell\) really divides the same \(t\), because both upper scores are differences along true congruent input pairs. The sum being positive need not say each \(c_t\) is positive; one can of course retain its positive substock. The construction does not assert any nonzero \(H'\) or \(I\) sign, geometric monodromy condition, nor that data-adaptive edge erasures without a budget preserve this lower.

## 2. A separate weighted \(c_t\) criterion on the actual signed three-recut bank

Use the existing [physical signed triangles and their two-reference stars](../checkpoints/original-three-spectral-chords-one-native-prime.md) on the same band \(\Omega\). Freeze an actual reference pair \(C_1,C_2\) with private reference roots, and choose the real signed upper-score dyad \(d\) with \(|c_d|\asymp\tau_U\) and common sign. A star consists of actual directed chords of exact scores \(d,d-C_1,d-C_2\). Keep its original individual root masks and fix physical representatives before forming pairs. Set \(a_d=|c_d|\ge0\). For any native bin \(D\) (same \(d\bmod pQ_0\), and same old fixed unary tags), the precise inequality is
\[
 \int_\Omega\left|\sum_{d\in D}a_d e(d\theta)\right|^2\frac{d\theta}{\mu}
  =\sum_{d,d'\in D}a_d a_{d'} c_{d-d'}
  \ge \left(\sum_{d\in D}|c_d|^2\right)^2 .
\]
No sign of a completed \(H'\) or \(I\) is used. By Cauchy over at most \(O(pQ_0)\) bins with the fixed finite reciprocal tags, the lower summed in this two-reference history is \(\gg R_{12}^2/(pQ_0)\), with \(R_{12}=\sum_d |c_d|^2\asymp \tau_U^2 m_{12}\) on its surviving stars.

Exact equality \(d=d'\) and shared physical target names cost \(LR_{12}\): fixing one raw endpoint in a role of a co-bin star reads its exact mate by native isolation, which reads its exact \(d'\) and all chord labels. Thus its overlap degree is \(O(L)\). Each star was already proper and disjoint from the immutable references. Multiplying its actual dyadic weights, or using \(2a_da_{d'}\le a_d^2+a_{d'}^2\), gives the claimed absolute budget. If \(\tau_U^2(z/w)\Lambda\gg P Q_0\) by a power margin in the earlier thick two-reference substock, choose those same thresholds with slack in that construction. Its alias cleanup and the above absolute costs then leave a true weighted \(c_t\) lower beyond self on the **same** native-\(p\) three recuts, with the same eight measured true chord labels and the newly measured signed entire lag. This is an extra threshold, not a consequence of \(\Lambda>n\) alone. Finite-field sign information can only be supplied separately.

For a single recut, an alternative sufficient high-spectrum condition follows from the signed triangle count \({\cal N}\gg \mu S^3/(L\tau_U\tau_W\tau_Z)\). Keeping references \(C\) with degree a constant fraction of \({\cal N}/w\) gives \(R_C\gg\mu S^2\tau_U\tau_W/(L\tau_Z)\). Reorienting the same true triangle can put the smallest coefficient in \(Z\), so this threshold is available when \(\mu S^2\max_i\tau_i\gg P Q_0\) with margin. For each fixed such reference the internal raw overlaps cost \(Ln\) stars (a shared head leaves a fixed nonzero unit binary sum or difference), negligible since the retained degree already exceeds \(P\) by a power. The usual \(O(n)\)-bad-prime-per-star bound charged against its whole reference square pays score-alias deletion on typical primes. Then apply the same fixed-bin identity to the same old coefficient dyad. None of these upper-band criteria proves an unrestricted global count.

## 3. An all-band version for four actual roots

The same raw-congruent chord bank gives a simpler result on **two actual chords**, with no near-maximum amplitude requirement. On any dominant \(\Omega\), \(V^4\gg T_B/T_4\gg T/(Ln^2)\), so the argument before the level vector gives \(S_\ell\gg T/(L\ell n^4)\). Choose one common signed magnitude dyad of actual nonzero \(c_d\)'s carrying \(S_\ell/L\) in genuine chord occurrences, and use chord weight \(a_d=|c_d|\). This dyad exists by the finite number of relevant scales and signs; magnitudes below \(n^{-30}\) are negligible. Unlike an unsigned raw mean, the dyad's weighted band contraction is exactly \(\left|\sum a_d c_d\right|=\sum a_d^2\). Each individual chord loses only \(O(n)\) primes upon requiring original \(p\)-score isolation for both its roots. Thus the lost weighted contraction averaged over \(J\asymp P/\log P\) primes is an \(O(n/J)=o(1)\) fraction.

At any of the resulting typical primes, use the bin identity of §2 directly on that dyad's chord occurrences, with at most \(p\) bins and no reference requirement. It gives a signed total \(\gg (S_\ell/L)^2/p\). Exact score ties cost \(LS_\ell\) by the true chord divisor bound. For a given directed chord, a shared actual root at either end of the other chord reads its mate by \(p\)-isolation; the absolute shared-root cost is also \(LS_\ell\). Thus if \(\beta+b<\delta\) with a fixed margin, typical original primes have a positive above-self same-band signed reading of \(c_t\) with **four distinct actual roots**, \(t=d-d'\ne0\) and \(p\ell\mid t\), and both physical chord-label readings \(c_d,c_{d'}\) on that same band and dyad. This version does not add the lower two chords at the same \(C\): that is precisely what the level vector in §1 or the thick references in §2 do, at additional thresholds.

## Verification boundary

The finite regression measures the actual original sum on a symmetric discrete circle, selects one of its true amplitude bands and reads the exact integer frequencies from that single band. It checks the convolution contraction, native bin squares, exact diagonal and contact budgets, and a proper true octet with nonzero \(p\ell\)-marked lag. A separate true three-recut fixture checks the weighted square; a finite calibration cannot demonstrate a power-excess hypothesis or an asymptotic native lower.
