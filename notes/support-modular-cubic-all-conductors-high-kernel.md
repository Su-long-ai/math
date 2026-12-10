# Complete cubic kernel over all additive conductors; weighted high band

This strengthens the verified prime high-arc argument in [main 07940526](https://github.com/Su-long-ai/math/blob/07940526/checkpoints/original-balanced-translated-prime-windows.md). There is no assumption of square-free modulus, ordinary prime size, derivative injectivity, bounded polynomial representatives, or small input translation. It does **not** claim a pointwise complete-kernel estimate on a sparse subset.

Let \(m\ge2\), \(1\le J\le m\), and \(P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\) with \((a,m)=1\). Let \(I\) be any cyclic interval of \(J\) residues in \(\mathbb Z/m\), and after translating its input set use \(I=[1,J]\) (the leading coefficient remains \(a\)). Use uniform probability measure on \(\mathbb Z/m\), and write \(K(s)=\sum_{x\in I}e_m(sP(x))\). For any fixed \(\epsilon>0\), \(L\) may denote \((mJ)^\epsilon\) with a corresponding constant and suitable smaller intermediate exponents. Then
\[
 \mathbb E_s|K(s)|^8\ll_\epsilon L\bigl(J^{11/2}+J^8/m\bigr).                 \tag{1}
\]
In particular the exact principal order is the upper bound throughout \(m^{2/5}\le J\le m\). The same kernel proves that for arbitrary complex raw weights \(z_x\) and \(F(s)=\sum_x z_xe_m(sP(x))\),
\[
 \mathbb E_s\{|F(s)|^8:|F(s)|\ge \sqrt 2\,\|z\|_2J^{3/8+\epsilon}\}
     \ll_\epsilon L\|z\|_2^8 \bigl(J+J^4/m\bigr).                          \tag{2}
\]
Here (2) is a true **high-band** bound only. It does not establish any of the missing weighted low band or force an arbitrary input into a tied raw window.

## 1. Conductors and the missing endpoint

Write \(Q=m/(m,s)\), \(s=(m/Q)s_0\), with \(s_0\in(\mathbb Z/Q)^\times\); allow \(Q=1\) for \(s=0\). Put \(s_1=as_0\bmod Q\), also a unit for \(Q>1\). On a dyad \(|K(s)|\gtrsim V\) with \(V\ge J^{3/4+\epsilon}\), the cubic specialization of [Baker–Chen–Shparlinski, Lemma 5.5, pp. 23–24](https://arxiv.org/pdf/2108.10439#page=24) gives integers \(q_2,q_3,b_3\), with \(q_3\) cube-full, \(q=q_2q_3\), and
\[
 W=q_2^{1/2}q_3^{1/3}\ll L J/V,\qquad
 |s_1/Q-b_3/q|\ll L/(V^3W^3).
\]
The bound is on the actual unweighted whole interval. The translation was included in the lower coefficients before applying the lemma.

Use the *integer* \(k=qs_1-b_3Q\) and \(d_0=(q,Q)\). If \(k\ne0\), it is a nonzero multiple of \(d_0\) of size at most \(LQq/(V^3W^3)\). Thus there are \(O(LQq/(d_0V^3W^3))\) possible \(k\), with no endpoint \(+1\) term. For each \(k\), \(q s_1\equiv k\bmod Q\) has at most \(d_0\) choices of \(s_1\); since \(a\) is a unit, the same is true of \(s_0\). These factors cancel; no coprimality of \(q\) and \(Q\) is assumed. For \(X\ge1\),
\[
 \sum_{W\le X}\frac q{W^3}
   \le \sum_{u\le X^2} u^{-1/2}
          \#\{v\text{ cube-full}:v\le (X/\sqrt u)^3\}
   \ll X\log(2X).
\]
Indeed \(v=A^3B^4C^5\) is possible with \(B,C\) square-free and coprime; the resulting upper bound is \(Y^{1/3}\sum B^{-4/3}C^{-5/3}\). The common-divisibility and cube-free restrictions on \(q_2\) only improve the estimate. Summing over \(Q\mid m\), using \(\sum_{Q\mid m}Q/m\le\tau(m)\), the nonzero-\(k\) tail has normalized size \(\ll LJ/V^4\).

For \(k=0\), primitivity gives \(Q\mid q\), even with arbitrary composite \(Q\) and with the trivial \(Q=1\). Hence \(Q^{1/3}\le q^{1/3}\le W\ll LJ/V\). Counting all primitive classes of that conductor gives two useful prices:
* The high eighth moment of the exact aliases costs at most \(\frac{LJ^8}{m}\sum_{Q\mid m}\phi(Q)Q^{-8/3}\ll LJ^8/m\). One can sum dyads first, or bound the largest permitted dyad of each \(Q\); no growing multiplicity is needed.
* For a tail estimate use \(\frac1m\sum_{Q\mid m,\ Q\le(LJ/V)^3}\phi(Q)\ll LJ^3/(mV^3)\).
The nonzero-\(k\) high eighth moment is at most \(LJ^5\). Thus the sharpened high unweighted bound is \(L(J^5+J^8/m)\); the full tail convenient for (2) is \(\ll L(J/V^4+J^3/(mV^3))\).

## 2. Independent true second moment without removing singular roots

Orthogonality says \(U_2=\mathbb E|K|^2=\#\{x,y\in I:P(x)=P(y)\bmod m\}\). For a nonzero signed raw gap \(h=x-y\), write \(g=(|h|,m)\), \(q_0=m/g\). The collision implies
\[
 Q_h(y)=(P(y+h)-P(y))/h=A y^2+B y+C=0\bmod q_0,\qquad A=3a.
\]
Thus \((2Ay+B)^2=B^2-4AC\bmod q_0\). For each \(r^e\parallel q_0\), the square roots of the right side lie in at most four progressions of pitch at least \(r^{\lceil e/2\rceil}\): for a zero right side the root is a multiple of \(r^{\lceil e/2\rceil}\); otherwise its valuation is \(2j<e\), divide by \(r^{2j}\) and use at most two unit square roots at odd \(r\), at most four at \(2\), giving pitch \(r^{e-j}\). Pulling back by \(2Ay+B\) loses at most \(2\cdot3\) from the CRT pitch, since \(a\) is a unit at all \(r\mid m\). Consequently there are at most \(4^{\omega(q_0)}\) congruence classes of original \(y\) of pitch at least \(\sqrt{q_0}/6\). Over the genuine input interval this costs \(L(1+J/\sqrt{q_0})\). Including the diagonal and grouping gaps by \(g\mid m\) now gives
\[
 U_2\ll L\left[J+\sum_{g\mid m}\frac Jg (1+J\sqrt{g/m})\right]
      \ll L(J+J^2/\sqrt m).                                                \tag{3}
\]
This does not require uniform fiber multiplicity mod a prime power, which can be false at singular scores. Estimate (3) is on the full physical interval.

Below \(J^{3/4+\epsilon}\), the eighth moment is at most \(LJ^{9/2}U_2\ll L(J^{11/2}+J^{13/2}/\sqrt m)\). The extra term is absorbed by \(J^{11/2}\) for \(J\le\sqrt m\) and by \(J^8/m\) for \(J>\sqrt m\). This proves (1).

## 3. Genuine weighted high-band TT* and actual composite leaf gluing

For \(V>0\) let \(\Omega=\{|F|\ge V\}\), \(\mu=|\Omega|\), and choose the exact phase of \(F\) on \(\Omega\) as a multiplier of modulus one. Cauchy in the raw weights gives
\[
 V^2\mu^2\le \|z\|_2^2\iint_{\Omega^2}K(s-t)\overline{\psi(s)}\psi(t)\,ds\,dt.
\]
If \(\mu>0\) and \(R=V^2/(2\|z\|_2^2)\ge J^{3/4+\epsilon}\), the part \(|K|\le R\) is absorbed on the left, and the true finite integral on the large part gives
\[
 \mu\ll R^{-1}\mathbb E(|K|1_{|K|>R})
   \ll L\left(J/R^4+J^3/(mR^3)\right).
\]
Here one must integrate the tail including \(R|\{|K|>R\}|\), not replace the kernel by its supremum \(J\). Since \(|F|\le\sqrt J\|z\|_2\), multiplication by \(V^8\) and dyadic summation give (2) with the exponent renamed. Arbitrary weights are only in the TT* input, never in the BCS kernel.

For the original integer problem let \(f\) be the fixed cubic with leading coefficient unit at \(m\). Allow arbitrary actual roots on leaves \(A_r\subset r+m[1,H]\) of sizes \(n_r\), with used \(r\) in any one cyclic raw interval \(I\) as above. Suppose the actual leaf upper \(T_8(A_r)\le LG n_r^4\) holds, with \(G=(1+H/m)(1+H^2/m)^{1/3}\); this is already supplied by the [true moment-plane lattice bound](https://github.com/Su-long-ai/math/blob/22e9cfc030c3f622b43cb8d64c9323cd75031c64/checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md) if the two corresponding gcds on the occupied leaves are bounded (or subpower). Let \(n=\sum_r n_r\), \(\rho=J\max n_r/n\). Expand the original physical eight-root count by leaf labels. Admissible terms must have score-congruent labels modulo \(m\). For those labels, use Hölder on the actual original circle on the eight leaf functions, then replace the nonnegative label weights \(\sqrt{n_r}\) by \(\sqrt{\max n_r}\). Estimate (1) thus gives the complete original integer count
\[
             T_8(A)\ll L G n^4\rho^4\bigl(J^{3/2}+J^4/m\bigr).              \tag{4}
\]
This is not treating the \(\theta\)-dependent weights of eight separate Fourier functions as pointwise balanced. When \(m\asymp H\asymp n\) and \(\rho\le L\), any \(J\le n^{5/12}\) suffices, with genuinely composite stride allowed. More generally for \(m\asymp n^{1-\eta}, H\asymp n^{1+\eta}\) and \(\rho\le L\) the stated sufficient exponent is \(\min(4/9-2\eta,5/12-\eta)\), retaining the previous arbitrary-weight or near-zero alternatives whenever better. No theorem supplies these residue windows automatically.


## 4. Typical raw placement with an arbitrary preassigned load profile

There is a different quantifier under which the balance factor is not needed. Let \(m\) be square-free and coprime to \(6a\). Choose any fixed complex sequence \(z_x\) on \(1\le x\le J\), \(J\le m\), **before** drawing a uniform translate \(r\bmod m\). Then
\[
 \mathbb E_r\mathbb E_s\left|\sum_{x=1}^Jz_x e_m(sP(x+r))\right|^8
 \ll_\epsilon L\|z\|_2^8\left((1+J^3/m)^{2/3}+J^4/m\right).               \tag{5}
\]
The weights can have any holes or load imbalance, but they cannot be chosen after seeing \(r\). This bound does not use a high/low split. Replace the weights by \(|z|\) on exact congruent octets. For a true defect \(v=(D_1,D_2,D_3)\), the translated scalar congruence is
\[
 a( D_3+3rD_2+3r^2D_1)+b(D_2+2rD_1)+cD_1=0\bmod m .
\]
For every prime \(\ell\mid m\) this polynomial has at most two roots unless \(\ell\) divides all three coordinates of \(v\); this follows by reading its coefficients successively. CRT bounds the probability by \(2^{\omega(m)}(m,D_1,D_2,D_3)/m\), with the same safe upper for the zero vector. Expand the gcd above by the positive majorant \(\sum_{d\mid m,\ d\mid D_1,D_2,D_3}d\). For each \(d\), the full vector has at most \(O(\prod_{i=1}^3(1+J^i/d))\) names in its actual integer box. By [weighted cubic full-twelfth restriction](https://arxiv.org/pdf/1512.01565), Hausdorff–Young on the three-torus legitimately puts the eight-defect coefficients in \(\ell^3\), of norm \(\le L\|z\|_2^8\). Pooling each box gives the factor
\[
           \frac1m\sum_{d\mid m}d\prod_{i=1}^3(1+J^i/d)^{2/3}.
\]
For \(d\le J\), the summand before the outer \(1/m\) is \(O(J^4/d)\); for \(J<d\le J^2\) it is \(O(J^{10/3}d^{-1/3})\le O(J^3)\); for \(J^2<d\le J^3\) it is \(O(J^2d^{1/3})\); for \(d>J^3\) it is \(O(d)\). Using \(d\le m\) and \(\tau(m)\le L\) proves (5).

For a prime \(m\) with \(16J^2<m\), one may instead only split the original vectors into nonpermanent with at most two \(r\), and permanent \(D_1=D_2=0,\ m\mid D_3\); this directly yields (5) at the exact two stated scales. For fixed weights the exceptional fraction with an extra factor \(m^\epsilon\) is \(O_\epsilon(m^{-\epsilon})\), by Markov with the asymptotic losses chosen smaller. A simultaneous prescribed menu of \(m^{o(1)}\) profiles is also possible. There is no union over all positions of a heavy profile that is fitted after translation.

In the critical original leaves of §3, prechoose any size profile and apply (5) at weights \(z_x=\sqrt{n_x}\). For most translates, (4) is replaced by \(L G n^4((1+J^3/m)^{2/3}+J^4/m)\) for **every** choice of the actual within-leaf roots having that profile and satisfying the same actual leaf bound \(G\). Thus at \(m\asymp n^{1-\eta}\), \(H\asymp n^{1+\eta}\), \(0\le\eta\le2/9\), the sharp \(J\lesssim n^{5/12-\eta}\) range holds for arbitrary preassigned profiles at typical placements. At that scale \(G\) has exponent \(1/3+3\eta\), the principal factor has exponent \(2/3-3\eta\), and the remaining exponent is \((1/6-4\eta/3)_+\), whose sum with \(1/3+3\eta\) is at most one. All of this remains conditional on the original leaf moment certificate at the occupied leaves. It does not assert that an adversarially fixed critical input has one of the typical placements.

### Audit ledger

The earlier incorrect coefficient step (Fourier \(\ell^{3/2}\) bound \(LJ^2\)) is not used: Hausdorff–Young maps \(L^{3/2}\) to \(\ell^3\), and the full physical four-defect coefficient array satisfies \(\|W\|_1=J^4\), \(\|W\|_2\le LJ^2\) via the full moment curve, hence \(\|W\|_{3/2}\ge J^{8/3}/L\). Main already corrected the prime argument to the second moment in 07940526. No proof of the unrestricted original theorem is claimed.
