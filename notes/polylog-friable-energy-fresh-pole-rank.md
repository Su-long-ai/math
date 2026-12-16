# Adaptive fresh poles on one exact product fiber

16 December 2026 UTC. **Conditional local rank theorem, not an energy estimate.** The [private-quotient collision lemma](polylog-friable-energy-private-quotient-collisions.md) produces one exact product collision with a nonzero reciprocal moment and, more strongly, a positive total ordinary pole gap. Here all the witnesses belong to **one fixed** authentic product fiber. The reciprocal moments of their differences have independently certified rank, beyond the degree of each individual endpoint curve.

## 1. Input and output

Let \(X^c\le T\le X^{C_1}\) for fixed positive \(c,C_1\), put \(L=\log T\), and freeze the root cutoff \(y\ll(\log X)^{3/2}\ll L^{3/2}\). Fix one actual positive smooth native label \(d\) of size \(T^{\nu+o(1)}\) in the trace. For at least \(T^{\kappa-o(1)}\) distinct positive integers \(k_i\le T^{u+o(1)}\), \(u=1-\nu\), suppose there is a genuine primitive signed book
\[
 x_i-y_i=d k_i,\qquad 1\le |x_i|,|y_i|\le C_0T,\qquad
 (|x_i|,|y_i|)=1,\qquad |x_i|,|y_i|\text{ are }y\text{-smooth}.
\]
Choose one book per score; negative orientations can be reversed before this selection. Define \(z_i=y_i/k_i\). Its denominator consists of the **actual** score factors, since \((y_i,k_i)=1\). No model for independent ordinary primes is assumed. In particular, this is a fixed-native-divisor \(d\) trace, not a fixed-\(x_i+y_i\) row. The gap is the actual \(d k_i\); all exponents and pole sizes below are measured relative to \(T\), not relative to \(d\) or \(X\).

Let \(s=\lfloor\sqrt L\rfloor\), \(M=L^C\), \(J=\lfloor L^B\rfloor\), \(g=u-\kappa\ge0\), and assume
\[
 \begin{gathered}
 B>0,\quad C>3/2,\quad 0<\alpha<1,\quad C\alpha>2B+1/2,\quad
 0<\rho<u,\quad (u-\rho)/C>g,\\
 0<\beta<\rho,\quad (1-\alpha)(\rho-\beta)>2g,\quad 0<c_0<1,\quad
 \eta>0,\quad (1-\alpha)\eta>g,\quad
 0<\epsilon<1,\quad c_0\beta>\eta+\epsilon u .              \tag{1}
 \end{gathered}
\]
Then there is a single pair of signed product values \(X_*,Y_*\), and there are \(J\) pairs \(I_j,J_j\) of authentic \(s\)-subsets, each of the \(2J\) subsets satisfying
\[
                   \prod_{i\in I} x_i=X_*,\qquad
                   \prod_{i\in I} y_i=Y_*,
\]
for which the \(J\times J\) rational matrix
\[
 U_{j,a}=\sum_{i\in I_j}z_i^a-\sum_{i\in J_j}z_i^a,
                    \qquad 1\le j,a\le J,                 \tag{2}
\]
has every leading principal determinant nonzero. Each row uses at most \(2s\) distinct authentic books with coefficients \(0,\pm1\). More generally, any nonzero integral linear combination of the selected rows with coefficient magnitudes \(<M\) has nonzero first moment.

An explicit range near the top of the medium band is
\[
 \begin{gathered}
 .7495\le\nu\le .7515,\qquad \kappa=\lambda_*(\nu)-.0001,
 \qquad \lambda_*=2(.7496)-.7498-(.334+1/3)\nu,\\
 0<B\le20,\quad C=100,\quad \alpha=.45,\quad \rho=.10,\quad
 \beta=.04,\quad c_0=1/2,\quad\eta=.006,\quad\epsilon=.02 .
 \end{gathered}
\]
All margins in (1) are strict throughout this range. As in the preceding note, the row hypothesis is exactly what a sufficiently large, normalized trace stock in this band would give after the true score-menu test (4) in [trace-marked cycles](polylog-friable-energy-trace-marked-cycles.md#actual-short-quotient-graph-upper-without-cycle-regularization). The exponent \(B\) is parameter-dependent: this example provides rank \(L^{20}\), not unbounded polynomial exponents for fixed \(g>0\).

## 2. One large fiber, retained for the entire induction

First remove scores with \((k_i)_{>M}<T^\rho\); the elementary small-prime Euler trim from the [collision proof](polylog-friable-energy-private-quotient-collisions.md#2-trim-the-small-prime-part-of-the-actual-score) discards at most \(T^{u-(u-\rho)/C+o(1)}\) scores (or use any small fixed loss in this exponent). This is below the actual stock exponent by (1). Thin to \(N=T^{\kappa-o(1)}\) remaining rows. Frozen-cutoff Rankin gives
\(\log \Psi((C_0T)^s,y)=o(sL)\); for example take \(\sigma=4\log\log L/\log L\) in its Euler product. The two signed root products therefore admit only \(\exp(o(sL))\) keys. Fix a maximal fiber \(\mathcal F\) now, before choosing any witnesses. It has \(\exp((\kappa-o(1))sL)\) distinct \(s\)-subsets since \(\binom Ns\) has this size. It will not be changed at any later stage.

At step \(j\) suppose the leading \((j-1)\times(j-1)\) determinant of (2) is nonzero (use the determinant \(1\) at step one). Form a forbidden pool \(\mathcal P_j\) of primes \(p>M\) dividing either earlier scores \(k_i\) used by any witness or the reduced numerator or denominator of that determinant. Every row of (2) can be cleared with denominator \(\prod k_i^J\) over its at most \(2s\) scores; after row clearing, the numerator entries have logarithmic height \(O(JsL)\), since \(|z_i|\le C_0T\). Hadamard or the determinant expansion therefore bounds the logarithmic heights of reduced numerator and denominator by \(O(J^2sL)\). The union of earlier score factors has no larger logarithmic budget. Hence
\[
       |\mathcal P_j|=O(J^2 sL/\log L),\qquad
       \log\prod_{p\in\mathcal P_j}(1-p^{-\alpha})^{-1}
         =O(L^{\,2B+3/2-C\alpha}/\log L)=o(L).              \tag{3}
\]
All estimates are uniform in the adaptive choices.

## 3. A fresh pole is available inside this same fiber

Call a score bad at this step if \(\prod_{p\in\mathcal P_j}p^{v_p(k_i)}\ge T^\eta\). Summing reciprocal divisors supported on the pool using (3), its entire bad score menu has size
\[
                     \le T^{u-(1-\alpha)\eta+o(1)}
                      \le T^{\kappa-\delta+o(1)}
\]
for the fixed positive margin \(\delta=(1-\alpha)\eta-g\). Among *all* \(s\)-subsets of our row, those using at least \(\epsilon s\) bad scores are at most \(\exp((\kappa-\epsilon\delta+o(1))sL)\), by selecting the bad scores and then the others. This is negligible compared with the already fixed \(\mathcal F\). At this step keep its subsets using fewer than \(\epsilon s\) bad scores, without removing them from consideration at other steps. There remain \(\exp((2\kappa-o(1))sL)\) ordered pairs of kept subsets in \(\mathcal F\).

For a pair cancel its common rows, leaving \(j'\) scores per side and defining the gap
\[
       E=\sum_{p>M}\bigl(m_1(p)-m_2(p)\bigr)\log p,
\]
where the two largest valuations \(m_1,m_2\) count multiplicities. The global overlap count from the collision note (or its sequential lcm proof) bounds pairs with \(E\le2j'\beta L\) by
\[
 \exp\!\big((\max\{\kappa,2u-(1-\alpha)(\rho-\beta)\}+o(1))sL\big).
\]
Here \(s=\lfloor\sqrt L\rfloor\): the proof of that particular overlap count uses only the Euler bound for the preceding prime pool, which is \(o(L)\) because \(C\alpha>1/2\). It does not use the earlier assumption \(s=L^a\) with \(a<1/2\) for the separate endpoint-product count. Also pairs with \(j'\le c_0s\) have size at most \(\exp((\kappa(1+c_0)+o(1))sL)\) by choosing the first subset and its replacements. Both are negligible among the retained pairs by (1). Thus one finds a pair with \(j'>c_0s\) and \(E>2c_0s\beta L\).

The part of \(E\) in the forbidden pool is bounded above by the total pool mass of the two retained subsets, even before cancellation. Nonbad rows contribute at most \(\eta L\) each; at most \(\epsilon s\) bad rows per subset each contribute at most \((u+o(1))L\). Total forbidden mass is at most \(2(\eta+\epsilon u+o(1))sL<E\). Consequently a prime \(p_j>M\) **outside** \(\mathcal P_j\) has an ordinary unique maximum \(e_j>0\) on the uncancelled scores of the chosen pair.

## 4. Triangular valuation and scope

Because \(p_j>y\), its unique-max row dominates in every power \(a\ge1\): the new moment has valuation \(v_{p_j}(U_{j,a})=-a e_j\), also for signed roots. Every cofactor in expansion along this row is \(p_j\)-integral, as the earlier score denominators avoid \(p_j\), and the cofactor for \(a=j\) is the preceding leading determinant up to sign, a \(p_j\)-unit. That term has unique least valuation \(-j e_j\); all others have valuation at least \(-a e_j\) with \(a<j\). The new determinant cannot vanish. This also proves the stated first-moment claim by taking the latest nonzero row of a short combination, since its coefficient is a \(p_j\)-unit while all earlier first moments are \(p_j\)-integral.

Compared to a single pole witness or a curve rank bound \(O(s)\), (2) gives rank \(L^{20}\) in **power moments** on the very same product fiber at \(s\asymp\sqrt L\); the moments are not restricted to the \(s+1\) polynomial coefficients of a single \(F_I(t)=\prod_{i\in I}(y_i+t k_i)\). This theorem is a nonvanishing endpoint, not the needed arithmetic compression theorem. In particular, if high-order trace arithmetic were to force the affine rank of \((\sum_{i\in I} z_i^a)_{1\le a\le J}\) below \(J\) on every exact fiber of such a row, these witnesses would rule out the true high score-menu branch in the stated band. Merely proving equality of the two endpoint products controls none of these independent ordinary poles, and no such rank upper bound is proved here.

[Finite exact replay](../experiments/polylog_friable_fresh_pole_rank.py) checks two independent witnesses within one genuine product key, the adaptive exclusion including the cofactor numerator, the least-valuation step, and the uniform parameter margins. It is not the asymptotic proof.
