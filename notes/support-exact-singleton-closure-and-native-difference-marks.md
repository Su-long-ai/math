# Singleton closure, uniform phase rigidity, and actual two-word native marks

**The unrestricted cubic eighth moment remains open.** This note distinguishes exact original singleton octets, adaptive residue packets on those octets, and true native-zero differences of two singleton octets. It does not replace one with another for an original eight-root counting bound. All weights below count actual raw tuples unless the distinct auxiliary weighted closure is explicitly stated.

## 1. Each nonzero tag has many true proper singleton witnesses

Let \(A\) be a polynomial-height alphabet of \(n\) actual roots for a fixed integral cubic \(f\), and suppose \(A\) maximizes the genuine Haar ratio \(T_8(B)/|B|^5\) over its nonempty true subalphabets. Put \(T=T_8(A)\ge n^{5+\delta}\), \(L=n^{o(1)}\). For \(D\subset A,\ e=|D|/n\), \(K=A\setminus D\), exact extremality gives \(T_D\le e^5T,\ T_K\le(1-e)^5T\). Real proper means eight distinct raw roots and no nonempty proper zero signed subsum, with the same original four-plus-four signs.

Deletion loses at least \([1-(1-e)^5]T\) actual original octets. Each fixed signed slot-type with \(j\ge2\) roots in \(D\) has total at most \(T_D^{j/8}T_K^{(8-j)/8}\le e^{5j/8}T\) by the usual absolute integral and Hölder. Consequently there are \((5-O(e^{1/4}))eT\) exactly-one-\(D\) original octets, for \(e\) below a sufficiently small absolute constant.

In fact if no tagged root in \(D\) has \(f(d)=0\), the improper part is \(o(eT)\) **even for \(D\) a singleton**. Here are the actual six/split slot costs. The absolute \(I_4(B)\le L|B|^2\) follows from the genuine binary divisor bound for each real subalphabet. On the ratio-extremal input \(I_6(A)\le Ln\sqrt T,\ I_6(D)\le Le^{7/2}n\sqrt T\) by interpolation. A repeated raw pair cannot contain the unique \(D\) root, so fixing one repeated \(K\) root gives at most
\[
   n\,I_6(D)^{1/6}I_6(A)^{5/6}
      \le L e^{7/12}n^2\sqrt T=o(eT).
\]
For a \(2+6\) exact zero split, the \(D\)-containing two-slot case costs \(O(|D|)\) because a prescribed equal or opposite score has at most three roots, then \(I_6(A)\); if \(D\) is in the six-slot part use the last displayed bound. For a \(3+5\) split use \(I_3(A)\le Ln^{3/2}\), \(I_5(A)\le Ln^{3/2}T^{1/4}\); the side containing \(D\) gains at least \(e^{1/2}\) from Hölder and the same subset moment bounds. The cost is \(\le Le^{1/2} n^3T^{1/4}\). A \(4+4\) split costs \(\le Le^{1/2}n^4\). For a singleton zero subsum in \(K\), its at most three actual roots cost a constant and the residual one-tag seven-slot estimate is \(\le Le^{1/2}n^{1/2}T^{3/4}\), by \(I_4(D)^{1/4}T^{3/4}\). Each bound is \(o(eT)\) for \(e\ge 1/n\), using \(T\ge n^{5+\delta}\). Overlap of these bad types is harmless. Thus every nonzero-score root has \((5-o(1))T/n\) genuine proper original singleton witnesses. A tagged zero-score root is necessarily improper and is not covered by this claim.

For instance every nonzero tag \(d\) needs at least \(\sqrt T/(Ln^2)\) **different actual comparable peers** \(x\) with \(|f(x)|\ge |f(d)|/7\). A conservation equation needs such a peer, and once it is fixed the remaining six raw count is \(\le I_6(A)\le Ln\sqrt T\). This is an actual rare-row incidence restriction, not a uniform pointwise residue distribution of those peers.

## 2. Near-full score closure and same-angle phase rigidity

For any true \(K\subset A\) define
\[
 K^+=\{x\in A:f(x)\in 4 f(K)-3 f(K)\}.
\]
It contains \(K\). Every original octet meeting \(U=A\setminus K^+\) has at least two actual slots outside \(K\): a singleton conservation equation would put the tag score in the displayed true seven-score set (the negative-tag orientation gives the same formula). Deleting \(U\) thus loses \(O(e^{5/4})T\), \(e=1-|K|/n\), whereas exact extremality requires at least \((|U|/n)T\). Consequently
\[
     1-|K^+|/n\ \ll\ (1-|K|/n)^{5/4}.
\]
From any fixed sufficiently small exceptional fraction one reaches all true roots in \(O(\log\log n)\) steps. If \(f(K)\) was already in a real integer GAP, all the final scores lie in its **same affine host**, with side lengths enlarged by at most \(7^{O(\log\log n)}\), hence only a polylogarithmic volume loss at fixed rank. There is no claim to build that initial near-full core from an arbitrary macroscopic compact subalphabet.

The identical closure holds for a physical phase aperture around **one fixed unit scalar**: products of four copies of that scalar and three inverse copies give the same scalar. The aperture grows at most sevenfold per step, without choosing a new angle. In particular if \(|F_A(d)|\ge (1-\eta)n\) at one actual \(d\), a sufficiently large fixed multiple of \(\sqrt\eta\) around the actual resultant contains all but a small fixed fraction of roots by the exact phase-variance identity. Closure gives
\[
       \max_{x\in A}|e(df(x))-\zeta|\ll (\log n)^C\sqrt\eta
\]
for that same \(d,\zeta\). The same works if the initial near-full \(K\), not necessarily all \(A\), has that relative near-unit amplitude. Iterating the tail inequality \(\mathbb P\{|e(df(x))-\zeta|>7s\}\ll\mathbb P\{|e(df(x))-\zeta|>s\}^{5/4}\) also gives stretched-exponential root tail from the initial variance whenever it is small. Thus **true exact hereditary cannot leave isolated order-one phase jumps** under an actual power-near-unit phase. This excludes the rare-jump mechanism of the [two-core conditioned endpoint](https://github.com/Su-long-ai/math/blob/4bfa8f9b94a2e4c31e6729f248ecafd5e82f4073/notes/support-true-conditioned-time-sieve-critical-rms-obstruction.md) on this stronger branch. It does not supply a power-near-unit phase from a fixed-fraction or \(n^{1-o(1)}\) lower, or suppress wrapping at a time when the total centered variance is already of size \(q^2\).

There is also a direct individual closure when \(|A\setminus K|\ll L^{-1}\sqrt T/n^2\): for a fixed tag the total count that uses another actual outside root in the other seven slots is at most \(L|A\setminus K| n\sqrt T=o(T/n)\), by fixing the other root and applying \(I_6\). Hence every nonzero-score tag has an actual proper representation using seven \(K\)-roots at once. The global closure above does not require this much initial coverage and includes score zero by untrimmed counts.

## 3. Signed shifted-residue singleton packets at real squarefree units

Here assume additionally one actual high band \(E\) with \(\int_E |F_A|^8\ge T/L\), and that the entire genuine four-score lag support \(S=2f(A)-2f(A)\) satisfies \(|k S|\le L_k W\) for fixed \(k\), \(W=n^8/T\). Section 2 supplies the latter from a near-full true host, but does not assert the former survives unconstrained hereditary selection. Let \(N_D(t)\) count **all** actual proper exactly-one-\(D\) octets with true lag \(t\) in one fixed four-root split, and \(V=\sum_t N_D(t)\gg eT\) from §1. This count is symmetric under exchanging shores, and \(t=0\) cannot occur in a proper octet.

For each primary \(p\), pigeonhole a true heavy residue \(a_p\bmod p\) capturing \(V/p\) mass of \(N_D\). Include the actual reflected residue \(-a_p\) (if distinct), preserving the true even Fourier test. For typical auxiliary \(q\) remove \(q\mid t\), which costs \(o(1)\) fraction of that given packet by actual nonzero integer prime-divisor averaging with \(p,a_p\) already fixed. This is an adaptive residue packet, **not** a claim \(a_p=0\).

Here is the signed sampler, to distinguish actual lower from an unsigned count. Put \(g=1_E|F_A|^4\), \(H(d)=\int_{\mathbb T}g(\theta)g(\theta+d)\,d\theta\). The nonnegative Fourier measure of \(H/T\) has submass \(\ge1/L\) on \(S\): Cauchy in the exact score histogram applied to \(\int g |F_A|^4\ge T/L\) gives it. The ordinary \(|F_A|^8/n^8\) spectrum is nonnegative and supported on \(2S\). For the actual marked symmetric packet, its real normalized Fourier test \(\Phi(d)\) is bounded by 1 and has nonnegative coefficients supported on \(S\), though its values can be negative. Use the genuine flat kernel
\[
   K_0(d)=\frac{|\sum_{u\in 5S}e(ud)|^2}{|5S|^2}.
\]
For every \(z\in4S\) one real copy \(S+z\) is in \(5S\), so \(\widehat K_0(z)\ge |S|/|5S|^2\gg1/(LW)\); here \(|S|\ge W\) by exact Cauchy. The average of \(K_0(d)(H(d)/T)(|F_A(d)|^8/n^8)\Phi(d)\) on the actual grid \(d=\ell/(pq)\) is at least its genuine zero coefficient, \(\gg1/(LW)\). At typical squarefree tuples the kernel's whole grid mean is \(\ll L/W\), and either nonunit axis costs at most \(L(1/(pq)+1/(pW))\) or \(L(1/(pq)+1/(qW))\) by actual nonzero prime divisors of its fixed frequency support. This holds uniformly even after the packet has been chosen. If the disjoint prime banks are of polynomial sizes and \(PQ\gg W\) by a power, the nonunit deletion is negligible. Consequently one actual unit \(\ell\) has \(H(d)\ge T/L,\ |F_A(d)|\ge n/L\) and the positive **uncentered real** packet reading \(\gg V/(Lp)\).

At this same winner take just the original oriented heavy residue. Its normalized complex reading \(Z\) has \(\Re Z\gg1/L\) by original reflection symmetry. For a real actual reference lag \(t_0\) selected **among this very oriented packet at the winner**, the average of \(\Re(e(-t_0d)Z)\) is \(|Z|^2\). Hence one such physical anchor gives signed positive centered reading with exact primitive q-mode \(e(((t-t_0)/p)\ell/q)\). The original uncentered real sign remains the previous one. This centering is not a previously known shift, and doesn't quietly set the original mark \(p\mid t\).

At cheap superlinear \(p\ll T/n^{4+\varepsilon}\) these centered signed readings can discard \(t=t_0\). Indeed for fixed tag head and fixed lag \(t\), choose one other true head (at most \(n\)); the leftover binary score fibre is \(\le L\) by divisor factorization apart from one fixed reflected score subtotal, which costs \(O(n)\) for just \(O(1)\) choices of that head. Thus the one-tag quartet count at fixed \(t\) is \(\ll L|D|n\), and \(N_D(t)\ll L e n^4\) by the opposite quartet bound \(Ln^2\). Its relative atom \(\ll Lp n^4/T\) in the heavy packet is power-small. No 16-root privacy is implied by the adaptive anchor construction.

## 4. Unshifted actual native differences, with two genuine singleton octets

One can instead dispense with the residue name and the physical anchor, by keeping **two** actual independently counted singleton octets. Mark their true difference \(\Delta=t-t'\) by \(p\mid\Delta\). At any physical angle \(d\), including a signed winner,
\[
 \sum_{p\mid t-t'} N_D(t)N_D(t')e((t-t')d)
   =\sum_{a\bmod p}\Big|\sum_{t\equiv a\bmod p}N_D(t)e(td)\Big|^2
   \ge \frac1p\Big|\sum_t N_D(t)e(td)\Big|^2.
\]
This is exact physical nonnegative Gram, not positivity of a masked original 8-root sign sum. The exact \(\Delta=0\) costs at most \(\max_tN_D(t)\,V\ll L e n^4 V=o(V^2/(Lp))\) at cheap superlinear \(p\). All nonzero differences reusing any one true raw root between the two words cost at most \(O(L n^{1/2}T^{3/4} V/P)\) for typical primary primes: before applying the prime, sum over shared root labels \(x\), using \(\sum_x V_x=8V\) and \(V_x\le L n^{1/2}T^{3/4}\) by the true fixed-one-root \(I_7\) bound. Each nonzero polynomial-height lag difference has only \(O(1)\) prime names in the dyad. This is power-small relative to \(V^2/P\) if \(e\gg n^{-3/4-\delta/4+\varepsilon}\). The \(pq\mid\Delta\ne0\) overlap is \(\ll L V^2/(PQ)\) on typical pairs by the same actual divisor argument. Thus after all these static deletions one has genuinely **all 16 distinct raw roots**, original proper singleton words on both sides, and \(p\mid\Delta,\ q\nmid\Delta,\ \Delta\ne0\).

Apply the sampler of §3 to the unmarked symmetric singleton transform (which needs no residue selection). It yields one physical unit with original \(H,F\) wins and singleton absolute Fourier size \(\gg V/L\). The exact Gram inequality survives the three separately paid losses, giving on the whole remaining true 16-root population positive signed \(\gg V^2/(Lp)\) at native phase \(e((\Delta/p)\ell/q)\). To additionally keep an expensive full-\(A\) original **q-only** proper signed winner at this very unit, put its signed transform and the **square** of the unmarked singleton transform in the compact-kernel product instead. For typical q near but below \(n^2\), the full q-only proper count is \(\gg T/(Lq)\) by the [original nonzero marked count](https://github.com/Su-long-ai/math/blob/c92bd5fa95ceadd3f9c17d61b9bdf67fd0099790/checkpoints/original-squarefree-marked-lags-beyond-self.md). Use the compact polynomial built from \(7S\), so its Fourier coefficient has the required lower on all of \(6S\). The positive Fourier compact coefficients then give the q sign and the singleton magnitude jointly. The Gram again supplies the separate p difference sign. E.g. the asymmetric banks \(p\asymp n^{1+\delta/3}\), \(q\asymp n^{2-\delta/3}\) have all the required margins. The p-zero label is **a difference of two original eight-root lags**, not a proof of p-divisibility of either uncentered singleton lag.

## 5. Optional weighted compact closure starting from a merely macroscopic core

This is a distinct physical *kernel-weighted* objective, not the exact original singleton graph. Suppose one solid band has a true compact core \(C\), \(|C|\gg n\), in a bounded-rank actual score GAP, with a genuine set of measure \(\gg T/n^8\) on which both \(|F_C|,|F_A|\gg n\). Fix an integer \(m_0\ge4\), and use \(w=|F_C|^{2m_0}\). Its coefficients are true nonnegative convolution counts in \(m_0(f(C)-f(C))\). Put \(T_w(B)=\int w|F_B|^8\). One has \(T_w(A)\gg n^{2m_0}T\) and \(T_w(A)\gg n^8\int w\) by that same overlap and \(\int w\le n^{2m_0-8}T\).

Choose \(B\subset A\) maximizing \(T_w(B)/|B|^\beta\) for fixed \(\beta<8\). The bound \(T_w(B)\le |B|^8\int w\) forces \(|B|\gg_\beta n\); also \(T_B\gg_\beta T\) by \(w\le n^{2m_0}\). Moreover \(\int w|F_B|^2\gg |B|^2\int w\), since \(T_w(B)/(|B|^8\int w)\) has a lower constant **independent of \(\beta\)** (the factor \((|B|/n)^{\beta-8}\ge1\)). Fourier coefficients \(\widehat w(z)\le\int w\) then give \(\gg|B|^2\) actual \(B\)-pairs with score difference in \(\operatorname{supp}\widehat w\). Fix one true endpoint to get a finite-density seed \(K\subset B\) in an actual translate of the same GAP, with seed fraction bounded below independently of \(\beta\).

Each one-outside weighted word now puts its true outside score in \(4 f(K)-3 f(K)+\operatorname{supp}\widehat w\), retaining that affine GAP center. For \(c=|K|/|B|,\ e=1-c\), the upper for all patterns with **no** single outside slot, normalized by \(T_w(B)\), is at most
\[
    c^\beta+\sum_{j=2}^8\binom8j c^{\beta(8-j)/8} e^{\beta j/8}
\]
by weighted Hölder and optimality. At \(\beta=8\) this equals \(1-8ec^7<1\). On any fixed interval with \(c\) above the seed fraction and \(e\) above a small cutoff, choose \(\beta<8\) sufficiently close to 8 for a uniform gap. Then a fixed fraction of true roots is added each step (the singleton subtotal supported on added roots of fraction \(u\) is at most \(8 u^{\beta/8}T_w(B)\)). Once \(e\) is small, the actual unreachable roots have at least two outside slots in every kernel-balanced word touching them; weighted optimality gives the superlinear recurrence \(e^+\ll e^{\beta/4}\). Thus after \(O(\log\log n)\) expansions all real \(B\) scores lie in the same affine host with polylogarithmic enlargement, and \(T_w(C')\gg (|C'|/|B|)^8 T_w(B)\) for its true subalphabets by weighted Minkowski on the complement. The scored relations include the stated bounded true kernel shift; this does not assert unweighted original p-native singleton supply nor preserve a preexisting whole-\(A\) signed winner. The reflected core and signed shifted packet statements above do not use this auxiliary objective.


## 6. Two tagged, original eight-root return: unit weights, and arbitrary private masks

The preceding 16-root return has an eight-root receiver. The native lag now has **two** opposite-sign tags from \(D\) on one shore; this does not prove the canonical native lag of an exactly-one-tag octet. We give a literal unmasked identity and then the physical inverse-load argument, which also works for masks that do not factor as root polynomials.

### Unit-weight return at the same physical angle

Choose one true singleton slot, say the first positive slot on the shifted shore. Write \(F_B(u)=\sum_{x\in B}e(u f(x))\) and put
\[
 U_D(d)=\int F_D(u+d)\overline{F_K(u+d)}
             |F_K(u+d)|^2 |F_K(u)|^4\,du,\qquad
 H_{D,K}(d)=\int |F_D(u+d)|^2|F_K(u+d)|^2|F_K(u)|^4\,du.
\]
The exact coefficients of \(U_D\) count the literal one-tag slot-pattern; by symmetry of the real positions and conjugation the identical total count is in each slot. In particular \(U_D(0)\gg eT\). These coefficients are nonnegative, but \(U_D(d)\) need not be nonnegative or even real. Cauchy–Schwarz, with weight \(|F_K(u)|^4\), gives
\[
 |U_D(d)|^2\le H_{D,K}(d)
           \int |F_K(u+d)|^4|F_K(u)|^4\,du
 \le T H_{D,K}(d).
\]
The whole \(H_{D,K}\) is nonnegative at **every** real translate of \(d\). Therefore the genuine native p-marked, unit-weight eight-root sum is
\[
 \sum_{p\mid t}N_{D,K}(t)e(dt)
   =\frac1p\sum_{j\bmod p}H_{D,K}(d+j/p)
   \ \ge\ \frac{|U_D(d)|^2}{pT}.                 \tag{6.1}
\]
Here \(N_{D,K}(t)\) is precisely the original two-tag count, one positive and one negative in the first shore, and six remaining roots from \(K\), with original exact equality between the shores. It is symmetric in \(t\). No anchor, additional rotation, phase-tail selection, sign cull, or division of a weighted positive real part by a maximal multiplicity is involved.

For the physical proper return, the full \(t=0\) count costs \(Le n^4\): the left exact zero lag is \(\sum_h r_{D-D}(h)r_{K-K}(-h)\le |D|\cdot O(n)+L|D|^2\) by the fixed binary divisor bound for all nonexceptional \(h\); the right 4-slot zero count is \(Ln^2\). For arbitrary proper defects, choose beforehand to avoid the \(O_f(1)\) roots whose signed scores see one of the finite exceptional binary targets, namely zero or the reflected binary center of the fixed cubic. The portion using any such root is accounted for directly: when the exceptional root is a tag the remaining seven slots cost at most \(Le^{17/28}n^{1/2}T^{3/4}\), using \(I_7(D)\le Le^{17/4}n^{1/2}T^{3/4}\) by \(I_4,I_8\)-interpolation. With an exceptional \(K\) root there is an additional factor \(e^{17/28}\). The same estimates express the error when the terms are included in (6.1) before deletion.

Every repeated physical pair or exact \(2+6\) zero split costs in aggregate \(\ll Le n^2\sqrt T\) before the prime restriction: a forbidden pair involving a tag has \(O(en)\) choices, and if neither involved root is a tag then \(O(n)\) choices are followed by a six-slot integral with two tag factors, costing \(\ll Le^{7/6} n\sqrt T\). An exceptional true three-slot zero has already had its fixed exceptional root paid. In the nonexceptional remainder a zero triple uses at most \(Ln\) choices, and at most \(Len\) if a tagged head is in the triple, by exposing this head before the binary divisor step. With no tag in the triple the true five-slot integral gains \(e^{11/10}\) by \(I_5(D)\le Le^{11/4}n^{3/2}T^{1/4}\). Thus \(3+5\) costs \(\ll Le n^{5/2}T^{1/4}\le Le n^4\). The \(4+4\) types cost \(\ll Le n^4\) by \(I_4\) and their two tags. All these are upper bounds for original raw tuple counts, not for the coefficients after a phase selection.

On the nonzero true lags, divisor averaging over ordinary primes in a dyad \(p\asymp P\) saves \(P/L\) on each of the preceding absolute errors; separate \(t=0\) first. A further \(q\mid t\) error on different banks costs at most \(Le^{5/4}T/(PQ)\) on typical pairs, since \(N_{D,K}\) has total \(\le e^{5/4}T\) and each fixed nonzero lag has only a bounded number of actual prime names in either polynomial-size bank. For example \(P=n^{1+\sigma}\), \(0<\sigma<\delta\), and \(e\ge n^{-\gamma}\) with \(\gamma<\min(\delta-\sigma,5\sigma/8)\) and fixed margin suffice, with \(Q=n^{2-\sigma}\). The zero cost then is \(o(e^2T/(LP))\), as are the nonzero defective and overlap costs. This branch does not require injection of the actual score palette modulo \(p\).

Under the original §3 compact-support and high-band hypothesis, multiply the compact sampling kernel against the original positive \(H,F\) factors, the expensive original q-only proper signed transform and \(|U_D|^2\) normalized by \(U_D(0)^2\). The latter two have nonnegative Fourier coefficients and lag support in \(S\) and \(2S\), respectively; their positivity in this sampler is **not** a choice of signs for the original modes. Build the compact polynomial from \(7S\), so its Fourier coefficient has the required lower over the product's whole \(6S\). This forces an actual common primitive \(d=\ell/(pq)\) with \(|U_D(d)|\gg U_D(0)/L\) and the already required q-only win, simultaneously with \(H,F\). Equation (6.1) and the separately paid absolute errors give a proper two-tag, unweighted p-only signed sum \(\gg e^2T/(Lp)\) at that same \(d\). Its genuine phase is \(e((t/p)\ell/q)\). At \(d=0\) the original two-tag native count uses no compactness. No conclusion here ensures a primitive nonzero lag for one tag alone.

### Inverse true anchor load for an arbitrary selected singleton substock

For flexibility, start with a true proper one-tag integer stock of size \(V\gg eT\), retaining any preassigned nonnegative weight \(\le1\), with the tag in the first positive active slot. Choose an actual eight-colouring of the raw alphabet into disjoint physical roles, preserving a fixed positive fraction of the proper stock, plus one true representative from each absolute-score class (\(\le6\) roots). Exact absolute-score collisions between distinct old positions cost \(Ln^2\sqrt T=o(eT)\) at the stated exponents; the other tuples survive a random independent representative selection and colouring with constant probability. These choices precede the tested phase. On each shore take one positive and one negative \(K\)-slot as anchors, so the two remaining active slots are still balanced on each shore.

Write the true anchor quartet as \(P_0=(A_+,A_-;B_+,B_-)\), its two signed scores as \(a,b\), and let \(s=b-a\). Write active chord scores \(X,Y\), so \(X-Y=s\), with original lag \(t=a+X=b+Y\). Let \(R_s\) be the number of actual anchor quartets having score \(s\) in these four role pools (the prior physical alphabet, before p). Then
\[
 \sum_{P_0}R_{s(P_0)}=\sum_s R_s^2\le T.
\]
The inequality is the true eight-slot conservation law, regardless of alias in the image of \(s\). Remove score classes with \(R_s<cV/(e n^4)\), losing at most \(cV\): each of at most \(e n^4\) actual active quadruples could extend to fewer than this many anchors in a rejected class.

A typical \(p\) has at most \(Ln^2/P\) raw roots participating in modular signed-score aliases with distinct roots; the exact aliases have already been removed. Clear those roots *before* testing phases, at total old-stock cost \(\ll L(n/P)^{5/8}T=o(V)\) by true ratio extremality and Hölder. Keep the original \(R_s\) for all denominators. In the remaining stock make the physical complex sum \(G_{P_0,a_0}(d)\) over the old octets of each anchor and lag residue \(a_0\bmod p\), with their original weights. Weighted Cauchy–Schwarz then gives
\[
 \sum_{P_0,a_0}\frac{|G_{P_0,a_0}(d)|^2}{R_{s(P_0)}}
 \ \ge\ \frac{|\sum_{P_0,a_0}G_{P_0,a_0}(d)|^2}{pT}.       \tag{6.2}
\]
A pair in a summand has the *same four actual anchor roots*. Cancel them, and take \(X-X'=Y-Y'=t-t'\) in the remaining real eight slots, with the second old chord reversed. This is exactly an original octet, with two opposite-sign tags confined to the first shore. The output determines its two active quadruples in their fixed roles and determines \(s\) from either one. There are at most \(R_s\) original lifts; the total output weight from (6.2) is therefore \(\le1\). If the global raw convention forgets the fixed role ordering, at worst the number of the finitely many conventional permutations must also be divided out. The weight is fixed by the observed outputs, prime and original selection, **not** by the tested angle. An arbitrary input weight leaves a bounded output mask, not an unweighted signed return.

For one \(P_0,t\), the active true binary scores are fixed and nonexceptional by original properness and the fixed root gate. There are \(\ll L\) old partners. Hence the exact self-return weight is \(\ll LV/R_{\min}\ll Le n^4\). If a raw root repeats between the two active quadruples, it is in the same fixed role and its same-shore companion has equal score modulo \(p\). Actual modular raw-score injection forces equality of the companion, so the lag difference is zero and has already been paid. All improper remaining outputs and all q overlaps are paid by the same actual upper counts given above, since the lift mask is bounded by 1. When the compact sampler is used to force a modulus of the prime-specific selected singleton transform, square it first: the Fourier coefficients are nonnegative even for this non-symmetric slot colouring. The same actual-phase argument then gives a genuinely signed bounded-mask p return at \(V^2/(LpT)\). This is a separate benefit of (6.2): pointwise (6.1) does not preserve an arbitrary selected singleton mask.

### Finite arithmetic evidence

The independent [GitHub run 48809249849](https://github.com/Su-long-ai/math/actions/runs/48809249849) at source fcead827c6893236788cc427b3038a9dd14527c6 checked §2–4 on actual cubes, including 1,086,336 proper ordered singleton octets, a true \(p=43,q=10009\) shifted residue packet and 3,808 fully private 16-root pairs after exact/shared-root filtering. It tests identities, signs and physical filtering, not the asymptotic excess hypothesis.


## 7. A fixed-rank affine host gives one actual unit with all the signs

When the **entire actual lag support** is in a fixed-rank integer GAP of volume \(\le LW\), the simultaneous sign issue in §3 can be resolved without multiplying two signed tests. The host may be nonproper. Represent zero once and subtract its representation, writing every \(t\in S\) as \(\sum_{i=1}^{r}c_i g_i\) with \(|c_i|\le H_i\) and \(\prod_i(1+H_i)\le LW\). This condition follows from the near-full exact closure in §2 when the seed host has fixed rank and appropriate volume; it is stronger than the bounded-order cardinality assumption of §3.

Take the exact grid \(G=\mathbb Z/(pq)\). In the true image of \(\ell\mapsto (\ell g_i/(pq))_{i=1}^r\), partition the \(i\)-th circle into \(O_r((1+H_i)/\epsilon)\) half-open boxes, with fixed small \(\epsilon>0\). Among all \(pq\) actual grid labels there are at least \((pq)^2/[O_r(\epsilon^{-r})LW]\) ordered pairs in the same box. Each actual integer difference \(\ell-\ell'\) has at most \(pq\) lifts, even if the vector image has aliases. Therefore the actual Bohr set
\[
 \mathcal B=\{\ell\in G:\|\ell g_i/(pq)\|\le \epsilon/[r(1+H_i)]\ \forall i\}
\]
has size \(\gg_r \epsilon^r pq/(LW)\), after fixing a harmless box factor depending on \(r\). Let \(\nu\) be uniform on this set and \(\pi=\nu*\widetilde{\nu}\). Its mass is supported in the doubled Bohr set, each atom is at most \(1/|\mathcal B|\), and for every actual \(t\in S\) its Fourier coefficient on \(G\) is \(|\widehat\nu(t)|^2\ge (1-O(\epsilon^2))\). Every point in that doubled set satisfies \(\Re e(\ell t/(pq))\ge1-O(\epsilon^2)\) for every such \(t\).

For \(H\) as in §3, the continuous-circle coefficients \(\widehat H(t)\) are nonnegative at every integer. Reduction modulo \(pq\) aliases them **positively** when evaluating against \(\pi\). In particular
\[
      \mathbb E_{\ell\sim\pi} H(\ell/(pq))
          \ \ge\ (1-O(\epsilon^2))\sum_{t\in S}\widehat H(t)
          \ \gg\ T/L.
\]
Also \(|F_A(\ell/(pq))|\ge (1-O(\epsilon^2))n\) on the entire doubled set, by anchoring one actual score and using \(f(x)-f(x_0)\in S\).

To exclude the axes, on this doubled Bohr set the true finite polynomial \(K_S(d)=|\sum_{t\in S}e(dt)|^2/|S|^2\) is \(\ge1/2\). For typical ordinary primes in the two polynomial-size banks, the number of labels of the p-axis lying in the doubled set is therefore \(\ll L(1+p/W)\): sum \(K_S\) on the p-grid, and use the actual \(p\mid(t-u)\), \(t\ne u\) residue collision count \(\ll L|S|^2/P\) for \(p\asymp P\), with \(|S|\ge W\). The same argument holds for q. These properties concern only \(S\); one can put the p-axis condition in a dense prime bank **before** any tag or ratio optimization, and choose a typical q after fixing an admissible p. Multiplying by the maximal atom gives the total axis mass
\[
    \ll_r L\epsilon^{-r}\bigl(W/(pq)+1/p+1/q\bigr).
\]
If this is power-small and \(H\le T\), the mean of \(H\) survives on primitive units. This permits \(\epsilon=n^{-a}\) when there is room in all three exponent gaps, though it makes **no** assertion that the original high-band mass comes from such power-near-unit angles. A fixed \(\epsilon\) suffices here.

Thus any actual p-native proper tag stock and any actual q-native proper original stock that have already been counted (including deleting the opposite-divisor overlap) give **simultaneously positive unweighted real readings**, indeed \((1-O(\epsilon^2))\) times their own unsigned totals, at the same primitive physical \(d=\ell/(pq)\) with \(H\gg T/L\) and \(|F_A|\gg n\). For the p stock its phase is \(e((t/p)\ell/q)\), and conversely for q. This statement is a signed transfer of real counts, not another supplier of those counts. In particular it may be paired with an independently proven exactly-one-tag native stock chosen on a common actual subalphabet \(B\subset A\); there is no need for \(B\) to recover the high band of \(A\). The construction does not ensure detuning away from a rich host, which may in fact account for all its angles, nor does it replace the full-support host requirement by small fixed iterates.
