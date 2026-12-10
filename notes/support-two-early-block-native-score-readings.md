# Two independent early-block readings on the original octets

Let \(f\in\mathbb Z[X]\) be a fixed cubic, \(A\subset[-M,M]\cap\mathbb Z\) the genuine alphabet, and \(n=|A|\). Let \(L=M^{o(1)}\), or \(L=M^\eta\) with an arbitrarily small fixed \(\eta>0\). For a fixed sign chart \(\sigma\in\{\pm1\}^4\), write
\[
 g_i(E)=\sigma_i f(e_i),\qquad H(E)=\sum_{i=1}^4g_i(E),\qquad
 r_H=\#\{E\in A^4:H(E)=H\},\qquad T=\sum_Hr_H^2.
\]
Thus \(T=\int_0^1|F(\theta)|^8\,d\theta\) with \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), in **every** common sign chart. We use actual ordered raw rows and actual ordered pairs \((E,F)\) of the same exact \(H\), not formal score labels with multiplicities suppressed. Split the early row into its genuine blocks \((e_1,e_2)\) and \((e_3,e_4)\). A forecast from one early block cannot inspect the other early block or the target row.

## 1. One genuinely native superlinear p and a distinct q

Set
\[
 U(E)=g_1(E)+g_2(E),\qquad V(E)=g_3(E)+2g_4(E).
\]
Use exactly the same formulas on the target row \(F\). At chosen distinct primes \(p,q\), mark each actual original pair satisfying
\[
 U(E)\equiv U(F)\pmod p,\qquad V(E)\equiv V(F)\pmod q.                 \tag{1}
\]
Each residue on the right is forecast by the corresponding earlier pair only. The two target forms, together with the true total, have rank \(3\) in the four signed score coordinates, in characteristic zero and over every field: the row vectors are \((1,1,1,1),(1,1,0,0),(0,0,1,2)\). In particular the second reading is not the forced ordinary complementary reading at \(p\). We call \(p\) native here in the literal sense that it divides the **ordinary** nonzero lag \(t=U(E)-U(F)\) for this recut; it is not a modulus appended to an unrelated pair.

For disjoint dyadic prime banks \(\mathcal P,\mathcal Q\) of scales \(P,Q\ge n^c\) for some fixed \(c>0\), if \(M\) is polynomial in \(n\), \(T\ge n^{5+\delta}\), and
\[
                         P Q\le n^{1+\delta-\varepsilon},           \tag{2}
\]
then (1) has \(\gg T/(\log P\log Q)\) original properly screened incidences \((p,q,E,F)\). Screening here requires every true raw root to be distinct across all eight slots, the centered scores nonzero with no two equal up to sign, and both true integer differences \(U(E)-U(F)\) and \(V(E)-V(F)\) nonzero. The same proof allows deletion of any old bad original subfamily of absolute mass \(\ll L n^2\sqrt T\) independently of the prime names, or a subfamily with a separately verified pooled bound. Each retained original pair is counted for at most \(O(1)\) pairs of prime names, with constants depending on the height exponent and \(c\). For all but an \(o(1)\) fraction of prime pairs in these banks the surviving mass is \(\gg T/(P Q)\). In particular one may take \(P=n^{1+\beta}\), \(Q=n^\gamma\), \(0<\beta,\gamma\), \(\beta+\gamma<\delta\), using power margin in (2).

**Original square counts and the cost of screening.** For a fixed \(p,q\), let \(r_{H,a,b}\) count the true rows with reductions \(a=U(E)\bmod p,b=V(E)\bmod q\), and put \(D_H=\sum_{a,b} r_{H,a,b}^2\). Then
\[
                        D_H\ge r_H^2/(pq)                            \tag{3}
\]
exactly. The principal mass summed over the two prime banks is \(\gg T/(\log P\log Q)\) by the prime number theorem. This is the untrimmed original square, not a claimed Cauchy lower bound on an arbitrary directed mask.

For either \(W=U,V\), the whole unmarked family \(W(E)=W(F)\) costs \(T_4^2\ll L n^4\), where \(T_j=\int|F|^j\). Indeed its first four raw slots (the two selected slots from each row) satisfy one weighted integral score equation with four nonzero coefficients, costing at most \(T_4\) by Hölder and Haar invariance under nonzero integer dilations. For each such four raw slots the remaining four satisfy an ordinary signed exact sum, again costing at most \(T_4\). This does not use a pointwise weighted binary Thue bound. In the prime-pair sum, the two integer equalities together therefore cost \(Ln^4 P Q\). Just the first equality costs \(Ln^4 P\), because the other nonzero polynomial-height difference has \(O(1)\) divisors in \(\mathcal Q\); just the second costs \(Ln^4Q\).

For the other deletions center \(f\) once and for all: if \(f(x)=a x^3+b x^2+c x+d\), then
\[
 27a^2 f(x)=(3ax+b)^3+\kappa(3ax+b)+C_0
\]
for fixed integers \(\kappa,C_0\). The centered cubic is odd. A prescribed pair of equal raw roots, or a prescribed pair of equal/opposite centered scores, gives a two-raw-root graph with \(O(n)\) edges since each score has at most three roots. Its original octets cost \(O(nT_6)\). A root with zero centered score costs \(O(T_7)\). The usual divisor \(T_4\ll L n^2\), interpolation \(T_6\le\sqrt{T_4T}\), \(T_7\le T_4^{1/4}T^{3/4}\), and \(T\ll L n^6\) give a total \(\ll Ln^2\sqrt T\). For clarity, the divisor \(T_4\) also holds before removing centered score aliases: for a nonzero centered binary sum \(F_0(x)+F_0(y)\) use \(x+y\) and the quadratic residual; for a difference use \(y\mapsto-y\). The one zero fiber is \(O(n)\). The \(T_8\) estimate here is just \(T\le n^4T_4\). After the two exact read equalities have already been charged, every remaining octet carries at most a bounded number of prime pairs, so the other bad mass still costs \(\ll L n^2\sqrt T\) in the **whole** bank. The pooled bound
\[
             L(n^4(P+Q+PQ)+n^2\sqrt T)
\]
is power-small relative to the principal sum under (2). Since the per-prime-pair untrimmed lower (3) is uniform, Markov also gives the assertion for nearly every pair. Allowing a fixed sign chart or a fixed collection of charts changes no exponent. It does not identify a signed old nonprincipal weight with this positive count.

## 2. A single common p and a genuinely different native recut

Change the first reading to \(U_*(E)=g_1(E)+2g_2(E)\), while keeping \(V\) as above. Both forecasts again use their own physical early block, and the two rows plus the total have rank three. In the single-prime board use
\[
                  U_*(E)\equiv U_*(F),\qquad V(E)\equiv V(F)\pmod p.
\]
Here the exact identities
\[
         U_*(E)+V(E)-H(E)=g_2(E)+g_4(E),\qquad H(E)=H(F)
\]
make the **same prime** divide the ordinary recut lag
\[
                  t_*=(g_2(E)+g_4(E))-(g_2(F)+g_4(F)).
\]
Nothing is transplanted from the first recut in §1. Full positive counting gives \(\sum_{p\in\mathcal P}\sum_HD_H\gg T/(P\log P)\), since the board has \(p^2\) colors even though there is only one prime. Both exact read differences zero cost \(Ln^4P\). Just one of them zero costs \(Ln^4\). Having deleted these, a true pair admits \(O(1)\) such \(p\). In particular the \(t_*=0\) pairs cost only \(Ln^4\), by the original four-root sum on selected slots and the remaining four-slot binary-shore balance, or directly by \(T_4^2\). The other raw/score violations cost \(Ln^2\sqrt T\), as before. Thus if
\[
                            P\le n^{(1+\delta)/2-\varepsilon},        \tag{4}
\]
the \(p\)-marked post-screened count remains \(\gg T/(P\log P)\), and for nearly every bank prime it is \(\gg T/P^2\). The same actual native lag is nonzero for all retained pairs; no shallow valuation is claimed. Condition (4) does not at any \(\delta<1\) give a superlinear same-prime bank.

**An exact obstruction to keeping §1's complementary geometry at one injective prime.** Retain \(U=g_1+g_2\). Try to use the very same \(p\) for an independent reading \(V_{\alpha,\beta}=\alpha g_3+\beta g_4\) with \(p\nmid(\alpha-\beta)\). Since the exact total matches, the ordinary \(p\)-congruence on \(U\) implies that the residue sum of slots \(3,4\) also matches. Imposing \(V_{\alpha,\beta}\) forces the two **separate** signed scores in that block to match modulo \(p\). At a prime where the true scores are injective on the actual alphabet, this forces the two physical rows to agree in those slots. Thus the proper stock is empty at such a prime. If \(\alpha=\beta\bmod p\), that attempted second reading was dependent. This obstruction is conditional on score injectivity, not an assumption that every genuine native prime is injective; finite tests include actual injective pure primes \(p\equiv2\bmod3\) with the raw alphabet injective below \(p\).

## 3. Exact calibration of the old level measure, not the mixed signed phase

For either configuration and each fixed choice of the prime names, let \(Q_0=pq\) in §1 and \(Q_0=p^2\) in §2. Define
\[
            \lambda_H=\begin{cases} r_H^2/(Q_0D_H),&D_H>0,\\
                                     0,&D_H=0.\end{cases}
 \qquad 0\le\lambda_H\le1 .
\]
This depends on the old exact level alone at those prime names. A common cutoff or arbitrary complex observable \(\omega(H;\vartheta)\) of modulus at most \(1\) can be fixed before seeing the paired rows, including every Fourier frequency \(\vartheta\) on the same old \(H\)-axis:
\[
    \sum_H\omega(H;\vartheta)\lambda_H D_H
                  ={1\over Q_0}\sum_H\omega(H;\vartheta) r_H^2.       \tag{5}
\]
Thus relative to the *untrimmed* count, the normalized level measure and its full genuine scalar Fourier transform agree exactly. For the original deletions let \(B_H\) be the number of bad marked pairs in that level. Retain the same \(\lambda_H\), obtained before deleting pairs. The error in (5) is then at most \(\sum_H B_H\), uniformly in \(\vartheta\) and either sign or real/imaginary component of the observable; indeed the error measure has total variation \(\sum_H\lambda_H B_H\le\sum_HB_H\). The same holds for any two prechosen complementary level masks or integrals over the same old window. The bounds in §§1–2 apply to this absolute error summed over the genuine banks or to almost every choice by Markov.

This preserves only prescribed observables **of the original total \(H\)** (or the same such observable with a fixed dependence on the prime names). It cannot preserve arbitrary cross-shore or shape-dependent phases, arbitrary signed paired weights depending on \(E,F\) within an \(H\) level, rotations of a different native angle, or a new lower bound beating a principal/zero term. In particular a nonprincipal observable with size smaller than the absolute error is not certified.

**Hermitian extension, with a literal low-digit port.** At fixed prime names let \(w_E\) be any preassigned complex weight on a true row with \(|w_E|\le1\), the same rule on both shores (with complex conjugation on the second shore). Replace \(r_H\) by \(\sum_{H(E)=H}w_E\), and \(D_H\) by \(\sum_{\mathrm{color}}\lvert\sum_{\mathrm{color}}w_E\rvert^2\). Cauchy and the corresponding nonnegative calibration still give (5), with \(r_H^2\) replaced by \(|\sum w_E|^2\). The pairwise error is still bounded in absolute value by the same bad-edge count. For example in §1 fix any integer \(a\) and \(j\ge1\) and take \(w_E=e_{p^{j+1}}(aU(E))\), where \(e_m(x)=\exp(2\pi i x/m)\). On genuinely marked pairs the weight is exactly \(e_{p^j}(a t/p)\), the original additive phase of the native quotient. The untrimmed comparison is to the old **Hermitian** \(p^{j+1}\)-Gram on the full level, not to the full positive \(T\) at that \(a\). Accordingly this transfer is quantitative only if that specific untrimmed Gram has established mass exceeding the deletion error or the specified baseline. The calibration here depends on the fixed row-weight rule; it is not one universal calibration for varying non-Hermitian phases.

## 4. Quantities not supplied here

These are two original modular readings from independently chosen earlier blocks, not exact readings or forecasts of the full late factorizations. Condition (2) can give superlinear \(p\), but it never gives a product exceeding the whole critical raw interval \(M\asymp n^2\) when \(\delta<1\). No replacement by an overheight CRT, an arbitrary different \(p\), an old Mellin mode, or an optimally chosen mixed phase follows. This is a positive selection theorem inside original eight-root energy, not an unrestricted upper for that energy.


## Exact physical regression

[GitHub Actions run 48623432339, job 149427587464](https://github.com/Su-long-ai/math/actions/runs/48623432339/job/149427587464) ran the [exact fixture at 7544050d](https://github.com/Su-long-ai/math/blob/7544050d7a5718cb47d190dda94163354c78a797/experiments/support-original-four-weighted-spectral-chords.js) on the full \(A=[1,17]\) original ordered row stocks for \(x^3\) and \(x^3-7x\), with all-positive and alternating signed charts respectively. It verified 24,640 proper two-prime incidences, 69,196 proper same-prime incidences, and 105,054 exact level-board calibrations. The obstructed same-prime board in the pure example had 166,753 matches, all failing the required two physical coordinate distinctions. One actual proper pure mixed \(p=23,q=5\) witness is \((1,10,9,14;2,3,16,7)\) at \(H=4474\), \(t=966\), with true extra difference \(1435\). For the nonpure signed chart a mixed \(p=23,q=5\) witness is \((1,9,10,12;16,17,11,13)\) at \(H=42\), \(t=138\), with extra difference \(-600\). These fixtures verify identities, actual labels and masks, not the asymptotic inequalities or any eighth-moment excess.


The [expanded Actions run 48623624114, job 149428281187](https://github.com/Su-long-ai/math/actions/runs/48623624114/job/149428281187) reran the same physical fixtures at [f7cca67d](https://github.com/Su-long-ai/math/blob/f7cca67d68cfa82038de463aad75d51b9afa9339/experiments/support-original-four-weighted-spectral-chords.js). It also verified 104,569 nonzero Hermitian level-board calibrations and 485 zero-Gram cases with genuine complex unit row weights, plus 187,672 exact first/second lifted native additive-phase congruences on those same proper marked edges.
