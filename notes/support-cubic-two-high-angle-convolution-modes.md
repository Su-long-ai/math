# Two true high angles: positive convolution powers suppress the original mixed modes below \(T^{1/6}\)

This result uses actual cubic scores, actual original eight-root equations and two independent draws from **one genuine high-amplitude band**, not from circle Haar. It proves power gain in a fixed-width band above the fourth-moment-forced lower amplitude. It does not prove that the dominant scalar band must fall in that width. Throughout \(f\in\mathbb Z[X]\) is a fixed cubic, \(A\subset[-M,M]\), \(n=|A|\), \(M\le n^{O(1)}\), \(L=n^{o(1)}\) is a subpower factor, \(F(x)=\sum_{u\in A}e(f(u)x)\), and \(T=\int_{\mathbb T}|F|^8=n^{\beta+o(1)}\) with \(5\le\beta\le6\). Write \(\Omega\subset\mathbb T\) for a measurable set, \(\mu=|\Omega|>0\), and assume \(|F|\ge V\) on it. Normalized measure on \(\Omega\) has actual Fourier coefficients
\[
 c(k)=\mu^{-1}\int_\Omega e(kx)\,dx .
\]

## 1. A recurrence forced by the original scalar on the same band

Let \(r(d)=\#\{(x,y)\in A^2:f(x)-f(y)=d\}\). Then \(r(0)\le3n\) and \(r(d)\ll L\) for \(d\ne0\): \(x-y\mid d\), and fixing this genuine nonzero raw gap makes the quotient a nonconstant quadratic. Hence \(\int|F|^4\ll L n^2\). Define \(A_j=\sum_{k\in\mathbb Z}|c(k)|^{2j}\), so \(A_1=\mu^{-1}\). For \(j\ge2\), use the nonnegative real convolution
\[
 K_j=1_\Omega^{*j}*1_{-\Omega}^{*(j-1)},\qquad
 \int_\Omega K_j=\mu^{2j} A_j .
\]
Its Fourier coefficients are absolutely summable since \((c(k))\in\ell^2\) and \(|c(k)|\le1\). Directly using the actual \(|F|^2\) on the same \(\Omega\) and then its true chord coefficients gives
\[
 V^2\mu^{2j}A_j\le \int |F|^2K_j
 \le \mu^{2j-1}\big(3n+L\sum_{d\ne0:\,r(d)>0}|c(d)|^{2j-1}\big).
\]
Cauchy on the last sum and the quadratic inequality therefore give
\[
 \boxed{\quad A_j\ll L\left(\frac n{\mu V^2}+
                       \frac{A_{j-1}}{(\mu V^2)^2}\right).\quad}       \tag{1}
\]
In particular \(A_2=E(\Omega)/\mu^4\), where \(E(\Omega)=\|1_\Omega*1_{-\Omega}\|_2^2\). The first-step quantitative gain is \(A_2\ll L(n/(\mu V^2)+1/(\mu^3V^4))\), not the measure-only \(1/\mu\). The higher steps run on the **same** original band and never require changing the high angles, convolving physical input sets, or invoking an inverse theorem on an auxiliary frequency model.

## 2. Actual one-reading differences and arbitrary two-angle modes

Let \(\mathscr O\) be the full ordered original exact octet set. On it the first equation reads \(\sum_i \sigma_i f(x_i)=0\) with four plus and four minus signs. An integer score reading \(H=\sum_i a_i f(x_i)\) is **conservation** if the signed-normalized \(a_i\sigma_i\) are all equal. It is **single-slot** if seven are equal and the eighth differs. All other readings are called multi-slot here. For the true normalized histogram \(p_H(t)=\#\{E\in\mathscr O:H_E=t\}/T\), put
\[
 M_H=\sum_{d\in\mathbb Z}(p_H*\widetilde p_H)(d)|c(d)|^2
    = \mathbb E_{\alpha,\gamma\in\Omega}
       \left|T^{-1}\sum_{E\in\mathscr O}e((\alpha-\gamma)H_E)\right|^2 .
\]
The two \(\Omega\)-angles in this actual difference law are independent, not circle-Haar. For multi-slot \(H\), the [original integer histogram bound](https://github.com/Su-long-ai/math/blob/1c04da08fd37f84922e9df397b9be2c168a4127a/checkpoints/original-global-independent-linear-reading-fibres.md) gives
\[
 b:=Ln^4/T\ \ge\sum_t p_H(t)^2\ \ge
       \sup_d(p_H*\widetilde p_H)(d).
\]
For any \(0<\rho<1\), small affine spectrum costs at most \(\rho^2\) by total histogram-pair mass one, and large spectrum is bounded using (1):
\[
 M_H\le \rho^2+b\rho^{-2(j-1)}A_j.                                  \tag{2}
\]
In the single-slot case actual \(H=kf(x_i)\) on the original equation, \(k\ne0\). The weight for any true score is at most
\[
 p_*\ll T_7/T\ll L n^{1/2}T^{-1/4}.
\]
The first bound follows by completing the other seven slots (and at most three choices of root in a fixed score); the second is interpolation between fourth and eighth moments. Here \(d=0\) costs at most \(p_*\); for any \(d\ne0\) the true unit-free bound \(r(d/k)\ll L\) shows that \((p_H*\widetilde p_H)(d)\le Lp_*^2\), or zero if \(k\nmid d\). Thus
\[
 M_H\le p_*+\rho^2+Lp_*^2\rho^{-2(j-1)}A_j.                         \tag{3}
\]
For \(\beta\le6\), \(Lp_*^2\le L n^4/T\) after adjusting subpower factors. Conservation instead gives \(M_H=1\).

Now fix any genuine complex weights \(|w_E|\le1\) on these same original octets, before choosing angles, and any two readings \(H,J\). Expanding the squared modulus and taking entrywise absolute values on pairs of octets gives the exact comparison
\[
  \mathbb E_{\alpha,\gamma\in\Omega}
       \left|T^{-1}\sum_E w_E e(\alpha H_E+\gamma J_E)\right|^2
  \le T^{-2}\sum_{E,E'} |c(H_E-H_{E'})|\,|c(J_E-J_{E'})|
  \le \sqrt{M_H M_J}.                                               \tag{4}
\]
The last inequality is just Cauchy in the **same original pair** \((E,E')\). No separation rank of the actual mixed phase or weights is needed. This applies to a prespecified subset by zero extension; if it has total weight \(T/L\) or more, one may normalize by its own total at subpower cost. This does not claim the same bound after allowing the weights themselves to look at the sampled two angles. It also does not claim that a third separately conditioned difference signal survives the same sample without its own mass comparison.

## 3. Exact amplitude interval of the unconditional gain

Suppose \(\Omega\) is a true dominant dyad, \(\mu V^8\ge T/L\), \(V=n^{a+o(1)}\). The range \(a<( \beta-2)/4\) with a fixed margin cannot be dominant: on a dyad \(|F|\asymp V\), its original eighth mass is at most \(O(L n^2 V^4)\). This places the original lower endpoint at \((3+\delta)/4\) when \(\beta=5+\delta\).

For any fixed \(\epsilon>0\) and
\[
                    a\le \beta/6-\epsilon ,
\]
put \(s=\beta-6a\ge6\epsilon\). Then \(\mu V^2\ge n^{s-o(1)}\) and \(\mu^{-1}\le n^{8a-\beta+o(1)}\). Iterating (1) a fixed \(j=j(\epsilon)\) times gives \(A_j\ll L n^{1-s}\); indeed the initial term is at most \(L n^{8a-\beta-2s(j-1)}\), which is \(\le L n^{1-s}\) as soon as \(2s(j-1)\ge2a-1\). In (2) and (3) choose \(\rho=n^{-\eta}\) with \(0<\eta\le s/(4j)\) and small fixed \(\eta\). Their large-spectrum term is \(\ll L n^{5-\beta-s/2}\). The diagonal of (3) is already power-small. Consequently (4) saves a power whenever at least one component is not conservation, on **one and the same pair of true scalar high angles** simultaneously for all modes in a sufficiently small fixed-power coefficient box. Indeed Markov and the union bound over \(O(R^{16})\) modes give that almost every pair works once \(R=n^c\) and \(c>0\) is sufficiently small in the fixed amplitude margin. For \(\beta=5+\delta<6\), the proved upper threshold is \((5+\delta)/6\), above the forced lower threshold by \((1-\delta)/12\).

For the special one-reading trace one can already see the strict gain at the lower endpoint without high powers: Cauchy on the normalized true difference law gives \(M_H\le \sqrt{b A_2}\) for a multi-slot \(H\), since the normalized Haar fourth moment of its trace is at most its normalized Haar second moment \(b\). When \(a=(3+\delta)/4\), (1) gives \(A_2\ll L(n^{(1+\delta)/2}+n^{2\delta})\), hence \(M_H\ll L n^{-\min((1+\delta)/4,(1-\delta)/2)}\). This is a genuine angular-energy gain on the two high angles, not the Haar plus measure-loss estimate.

## 4. The tall-band obstruction in the actual integer pair spectrum

At \(a\ge\beta/6\) the recurrence factor \((\mu V^2)^{-2}\) need not contract by a power. It does not force a sign correlation or a compact angular band. There is, however, a specific physical certificate when a multi-slot \(H\) has a large conditioned trace, applicable even in this range. If \(M_H\ge\lambda>0\), take \(\rho^2=\lambda/2\) and
\[
 S=\{d\in\operatorname{supp}(p_H*\widetilde p_H): |c(d)|>\rho\},\qquad
 C_S=\sum_{d\in S}|c(d)|^2\ge \lambda/(2b).
\]
This menu is in the actual \(H\)-pair spectrum, not a newly chosen integer coordinate. Testing the true scalar \(|F|^2\) against \(P_S(x)=\sum_{d\in S}\overline{c(d)}e(dx)\) gives the fixed-domain Schur comparison
\[
   \mu V^2 C_S
      \le r(0)+\max_{u\in S}\sum_{\substack{v\in S\\v\ne u}} r(u-v).
                                                                    \tag{5}
\]
Indeed Jensen on \(\Omega\) bounds the original integral below by \(\mu V^2 C_S^2\), while the actual physical chord Gram of \(P_S\) bounds it above using a row sum. After subtracting \(r(0)\le3n\), (5) forces \(\gg\lambda\mu V^2 T/(Ln^4)\) genuine nonzero original two-root chords in one \(S\)-row whenever that quantity dominates \(n\). On a dominant dyad with \(\lambda\ge n^{-\eta}\), this is a strict constraint through \(6a<2\beta-5-\eta\) with a fixed margin, including some of the tall strip.

As a converse, if the actual \(S\) above lies inside \(L\) translated integer progressions of arbitrary strides and individual index length \(\le L n^{\beta-4}\), the [original centered chord progression receiver](https://github.com/Su-long-ai/math/blob/c057343ae6c913cba95dd3d6585013e38f8ff67c/checkpoints/original-centered-cubic-chord-progression-upper.md) applied separately on each piece of \(S\) gives
\[
   C_S\ll L\frac{n+n^{2(\beta-4)/3}}{\mu V^2}.
\]
Combined with \(C_S\ge\lambda/(2b)\), this rules out \(M_H\ge n^{-\eta}\) for sufficiently small fixed \(\eta>0\) throughout
\[
                a<\min\bigl((2\beta-5)/6,(2\beta-2)/9\bigr)
\]
with fixed margins. For \(5<\beta<6\) this extends strictly above \(\beta/6\) on that supplied compact integer-pair branch. The same original receiver already excludes one efficient rational comb covering positive dominant high-angle mass at every excess amplitude; it gives no such cover for a general high band. Nor does a large \(C_S\) give a near-full physical root set in an integer GAP. A generic combinatorial replacement would have to prove structural supply in this same spectrum; applying [Green–Ruzsa Theorem 1.1](https://arxiv.org/pdf/math/0505198) or [Sanders Theorem 1.1](https://arxiv.org/pdf/1011.0107) at polynomial doubling would not give a subpower-size fixed-rank menu. The known [top-band genuine cubic example](https://github.com/Su-long-ai/math/blob/3437ee3c865a3f1ac396cfddbd14a951c21dd682/notes/support-common-angle-top-band-transfer-and-gram-obstruction.md) lies on \(T=n^{5+o(1)}\), with a genuine coherent tall band; neither it nor the recurrence determines the unrestricted tall-excess branch.

## 5. All-amplitude escape requires heavy actual four-root shifts

For a fixed \(\delta=\beta-5>0\), we can convert failure of (4) at **any** dominant dyad into a concrete additional original arithmetic condition. Let
\[
 r_4(d)=\#\{(x_1,x_2,y_1,y_2)\in A^4:
                      f(x_1)+f(x_2)-f(y_1)-f(y_2)=d\};
\]
these are the actual coefficients of \(|F|^4\), or \(r*r\). We have \(r_4(0)\ll Ln^2\), \(r_4(d)\le r_4(0)\), and \(\sum_d r_4(d)=n^4\). Put \(K_4=\mu V^4\ge n^{\beta-4a-o(1)}\) and take a small fixed \(\zeta>0\). Fix any optional set of at most \(n^{\delta-2\zeta}\) forbidden true roots per nonzero \(d\); it need not be the same set for every \(d\). Let \(r_4^{\rm priv}(d)\) keep only genuine quartets avoiding that set, raw repetitions and centered antipodes. The physical divisor argument below shows that the deleted coefficient at any nonzero level is \(\ll Ln^{1+\delta-2\zeta}\), which is \(O(K_4 n^{-\zeta})\) because \(a\le1\). Use the same positive \(K_j\) as in §1, now with the genuine fourth power. Keep the actual real sign on the heavy part:
\[
 K_4 A_j\ \le\ r_4(0)+
   O(K_4 n^{-\zeta}\sqrt{A_j A_{j-1}})+R_j,\qquad
 R_j=\sum_{\substack{d\ne0\\r_4(d)>K_4 n^{-\zeta}}}
                 r_4^{\rm priv}(d)|c(d)|^{2j-2}\Re c(d).                               \tag{6}
\]
All zero-shift weight is explicitly isolated. The lost private-root terms are included with the light terms in the Cauchy error; no estimate of a filtered trigonometric polynomial by a positive function is used. If \(R_j\le K_4 A_j/2\), (6) gives
\[
 A_j\ll Ln^2/K_4+O(n^{-2\zeta})A_{j-1}.                             \tag{7}
\]
In contrast to (1), the floor in (7) divided by \(T/(L n^4)\) is already \(\ll L n^{-2\delta}\) **at every amplitude**: \(V\le n,\ \mu V^8\ge T/L\).

Here is a uniform quantitative extraction. Start at a fixed \(j_0\ge2\) with \((2j_0-1)\zeta>10\), and let \(m-j_0\) be a sufficiently large fixed multiple of \(1/\zeta\). If \(M_H\ge n^{-\eta}\) for any nonconservation reading, (2) or (3) with the cut at a small fixed multiple of \(n^{-\eta/2}\) gives
\[
 A_j\ge A_m \gg L^{-1}n^{\beta-4-m\eta}\qquad(j_0\le j\le m),
\]
provided \(\eta>0\) is sufficiently small and \(m\eta<\delta/4\). If (7) held throughout this range, starting from \(A_{j_0-1}\le\mu^{-1}\le n^{3-\delta+o(1)}\), the geometric contraction and the floor would contradict this lower bound. Thus some \(j\in[j_0,m]\) has \(R_j>K_4 A_j/2\). Terms with \(|c(d)|\le n^{-\zeta}\) contribute in absolute value at most \(n^4 n^{-(2j_0-1)\zeta}\) and can be deleted. The remaining signed, private real sum is still positive of order \(K_4 A_j\), since its sign is the original band Fourier sign \(\Re c(d)\). In particular the same true band supplies
\[
 \sum_{\substack{d\ne0,\ r_4(d)>K_4 n^{-\zeta}\\ |c(d)|>n^{-\zeta}}}r_4(d)
         \gg L^{-1} n^{2\beta-4-4a-m\eta},
 \qquad
 \#\{\text{such distinct }d\}
         \gg L^{-1} n^{2\beta-6-4a-m\eta}.                          \tag{8}
\]
At the tallest possible \(a=1\), the number is still at least \(n^{2\delta-m\eta-o(1)}\), with \(r_4(d)\ge n^{1+\delta-\zeta-o(1)}\) separately on each one of these nonzero original shifts. This extraction also follows when a genuinely nonconservation mixed mode in (4) is large in mean square: at least one nonconservation coordinate then has \(M_H\) at least the square of that mean. It does not require a target frequency chosen after inspecting four raw roots, or any prime names.

**Physical privacy.** In each \(r_4(d)\) fibre with \(d\ne0\), prescribing any raw root (in any slot) costs \(\ll Ln\) completions. Choose a second raw root; the remaining pair must have one specified nonexceptional exact signed sum or difference, whose fibre is \(\ll L\). A binary difference has the sole equal-score exception; a sum has the sole affine reflection score exception, since the fixed affine normalization makes the nonconstant part of \(f\) odd and gives the divisor factorization on the centered sum. The exceptional binary level arises for only \(O_f(1)\) choices of the second root and then costs \(O_f(n)\). For an internal repetition or centered antipode the cubic scores cancel to a constant or form twice one score. The same argument costs \(\ll Ln\); in the constant case the remaining pair has a nonexceptional level precisely because \(d\ne0\). Therefore each heavy \(d\) in (8) contains \(\gg r_4(d)/(Ln)\) internally private and mutually raw-disjoint physical four-root records, after forbidding any given earlier \(n^{\delta-2\zeta}\) roots when \(\zeta<\delta/10\) and \(n\) is large. This includes the case of forbidding whole earlier true octets. This is a property of each shift, not a claim that all shifts share a common four-tuple, prime, or additional signed weight.

Equation (8) reduces tall escape to a genuine high coefficient coincidence with many heavy nonzero \(2+2\) score levels. The mere estimate \(\sum_d r_4(d)^2=T\) does not exclude that coincidence: via Cauchy, (6) forces only \(\sum_{\rm heavy}r_4(d)^2\gg L^{-1}n^{3\beta-4-8a-m\eta}\), which need not exceed \(T\), e.g. at \(a=1,\ \delta<1\). Thus a global bound on the actual aligned heavy shifts, or a direct upper for tall spectrum, is still needed.

## 6. Regression

The [immutable script](https://github.com/Su-long-ai/math/blob/7292a8073932525d1fbc8f6223f1b09efa10c5f7/experiments/support_cubic_high_band_difference_gram.js) passed in [GitHub Actions job 149425561903](https://github.com/Su-long-ai/math/actions/runs/48622852208/job/149425561903). It checks the original exact cubic octets, low powers of the real nonnegative kernel on one finite Fourier grid, the exact difference Gram identity, joint premasked signed weights, and the physical chord neighbourhood constraint. It also separately thickens the same high grid centres to genuine high circle arcs by a derivative bound and evaluates their exact Fourier integrals at the literal original reading differences. On the sparse pure fixture it retains 2328 presigned true octets out of 2716, and checks 18 heavy nonzero fourth-root shifts. After deleting raw collisions and centered antipodes the tested (j=2) signed private contribution is still positive (approximately 0.7593 in the finite normalization). The continuous arcs are checked separately by actual trigonometric integral, including two nonpure fixtures and one score-folded case. The real-circle theorem above uses the analytic identities, not a sampling limit of the fixtures.
