# One true pole axis per fresh prime on the original additive word

**Status.** On genuine thick \(t\)-rosters one can remove a single polynomial-height prime support known before the true pair is drawn, and make the average **full common prime-power logarithm of the two actual gap differences** arbitrarily small. Combined with the [positive exact denominator theorem](support-additive-word-denominator-gcd.md), the literal additive word has genuine disjoint pole packets on both physical chord ports; each retained prime marks exactly one axis. These are positive arithmetic facts, not measured-prime names, a large individual prime on each side, or an old signed lower.

Let \(E=(x,y,u,v)\), \(F=(a,b,c,d)\) have the same original exact nonzero \(t\) and the original private real chart with nonzero binary scores. Write \(j=x-y,\ k=u-v,\ r=a-b,\ s=c-d\), \(w=j-r,\ z=k-s\), \(D=f(x)-f(y)-f(a)+f(b)\), \(f(X)=c_3X^3+c_1X\). The same \(D\) also compares the actual two lower scores. As before the additive word with its specified vertical gauges removed is
\[
         H=D\left(\frac{j}{w}+\frac{k}{z}-1\right).
\]
All heights are polynomial in \(M\), with \(M\le n^{O(1)}\) on the original affine stock.

## 1. Arbitrary bounded-degree exact gap curves cost only \(Ln\) at fixed nonzero \(t\)

This concerns exact integer gap coordinates \((r,s)\) of a true \(t\)-row, not a native-prime plane curve with a prescribed principal phase. Let \(P(r,s)\) be any nonzero integer polynomial of fixed degree \(d\) and polynomial coefficient height. Factors \(s=0\) can be removed on the live chart. The \(O_d(1)\) horizontal lines \(s=s_0\) on which \(P(r,s_0)\) vanishes identically each have \(Ln\) actual rows: choose a true lower endpoint, determine its mate and exact score, then use the complementary nonzero exact upper score. The same direct bound applies to vertical lines if treated separately.

For every other row fix its actual upper tail \(b\). The exact lower score is \(F_b(r)-t\), where \(F_b(r)=f(b+r)-f(b)\), and is divisible by the true signed lower gap \(s\). Also \(P(r,0)\equiv P(r,s)=0\bmod s\). Hence
\[
                        s\mid \operatorname{Res}_R(P(R,0),F_b(R)-t).
\]
The assertion follows from the integral resultant combination (including a nonzero constant \(P(R,0)\)). This resultant is a nonzero polynomial in \(b\): for each of the finitely many algebraic roots \(r_0\) of \(P(R,0)\), if \(r_0=0\) the other factor is \(-t\ne0\); otherwise \(F_b(r_0)-t\) has nonzero quadratic coefficient \(3c_3r_0\). The resultant has degree \(O_d(1)\) and polynomial height. For a nonexceptional true \(b\), first enumerate divisor-many \(s\), then at most \(d\) possible \(r\) for a nonhorizontal \(s\). Read the upper partner and use the now prescribed nonzero exact lower score to lift the two lower endpoints. For each of the \(O_d(1)\) exceptional actual \(b\)'s, use at most \(n\) upper partners and the same lower-score bound. Thus
\[
      \#\{\text{true }t\text{-rows with }P(r,s)=0\}\ll_d L n .
      \tag{1}
\]
There is no restriction on which plane component or which axis intersections occur. The polynomial may be selected from any fixed bounded number of true rows, and its coefficients need not be frozen across \(t\).

## 2. Averaged common prime-power bound in the exact same row product

Let \(\mu_t\) be the actual product-roster probability on \(U\ge n^{1+\delta_0}\) rows for a fixed \(\delta_0>0\); allow a comparable dyadic weight with maximum \(L/U\). For each fixed \(\eta>0\) there is an integer \(K_t=M^{O_\eta(1)}\) known from this entire **true** roster and \(t\), such that, for two independent actual rows,
\[
    \mathbb E_{\mu_t\times\mu_t}
       \log\big(\gcd(w,z)_{\mathrm{outside}\ K_t}\big)
                    \le \eta\log n .                               \tag{2}
\]
In the expectation set the gcd to \(1\) if either exact difference \(w,z\) is zero. Those exact aliases individually cost \(Ln/U=o(1)\), by the genuine fixed-gap fiber. They can be separately removed before using (2).

Construct the same level-only heavy support as in [the private graph-pole proof, §1](support-additive-graph-private-poles.md#1-exact-normalization-and-heavy-denominator-support-known-at-each-level): for each \(p\), form the sum of the two weighted gap-residue collision probabilities, **excluding exact coincidences in the respective gap**, and put \(p\mid K_t\) if this sum exceeds a fixed \(\tau>0\). The sum of these probabilities weighted by \(\log p\) is \(O(\log M)\) because each actual nonzero gap difference has radical at most its height. Therefore the early support has polynomial height \(M^{O(1/\tau)}\). At any prime outside it the largest single-gap residue mass is \(\le\sqrt{\tau+Ln/U}\). In particular a prescribed pair of simultaneous residues costs at most this bound; no artificial independence of the two gap coordinates is assumed.

Suppose, toward contradiction, that (2) fails on this exact level. Take \(R\) independent genuine reference rows \(E_i\) and an independent genuine target \(F\). Define \(m_i\) to be the full common gcd of the two true gap differences between \(E_i\) and \(F\), stripped of \(K_t\), under the above nonexact conventions. Let \(m_i^\circ\) keep all powers of each prime that occurs in \(m_i\) but in no other \(m_h\). Given \(F,E_i\) and one such prime in \(m_i\), the probability it also occurs in any independent \(m_h\) is at most \(\sqrt{\tau+Ln/U}\). With the full weight \(v_p(m_i)\log p\) this gives
\[
 \mathbb E\sum_i\log m_i^\circ
    \ge R\eta\log n-O(R^2\sqrt{\tau+Ln/U}\log M).
\]
Choose a fixed \(R\) sufficiently large below, and then fixed \(\tau\) sufficiently small depending on \(R,\eta\) and the height exponents. For all sufficiently large \(n\) the mean is \(\ge R\eta\log n/2\). Each \(m_i\) has polynomial height with a fixed exponent, so a positive probability bounded below depending on \(\eta\) has \(\sum_i\log m_i^\circ\ge R\eta\log n/4\).

For each fixed reference sample, take a nonzero integer polynomial \(P(j,k)\) of degree \(d=O(\sqrt R)\) vanishing at all its true gap pairs, with \(\log\) coefficient height \(O(d\log M)\). Here is the uniform height argument: use more than \(2R\) monomials up to degree \(d\). Their evaluations have height \(M^{O(d)}\). The box of nonnegative integer coefficient vectors of side a large fixed multiple of the maximum evaluation times the number of monomials has more vectors than possible \(R\)-coordinate integer evaluation outputs. Subtract two giving the same output. Repeated references cause no difficulty. For \(F\) with large private product, since each \(m_i^\circ\) divides both gap differences and the factors are pairwise coprime, their entire product divides the actual integer \(P(j(F),k(F))\). Its absolute value is at most \(M^{O(d)}\). Choose fixed \(R\) large enough that \(R\eta/4>C\sqrt R\) for the uniform exponent relative to \(n\). The large-product event then forces \(P(j(F),k(F))=0\). But (1) excludes this event up to \(L_d n/U=o(1)\) for **every** fixed reference sample, contradicting the fixed positive probability. This proves (2).

The argument cannot be imitated by summing a fixed-modulus \(m^{-\epsilon}\) estimate over all unknown modulus names. Here the probe reference rows are independent full real \(t\)-rows, the divisor weights attach before interpolation, and one true plane equation of controlled height covers the resulting targets. At fixed \(\eta,\tau\) the cost in (2) is a bound on mean logarithm; obtaining high probability with any specified fixed small error uses Markov, not an asserted power-small error.

## 3. Bilateral genuine single-axis poles of the literal word

Outside the early \(K_t\), or outside its enlargement by any polynomial-height support given from a complete actual \(E\), each single raw gap difference has radical \(>n^{\delta_0-\zeta}\) for all but \(o(1)\) of the original thick pair probability, for any fixed \(\zeta>0\). Indeed, for fixed complete \(E\), a small exterior radical of \(j(E)-j(F)\) proposes at most \(n^{\delta_0-\zeta}\) radical integers. For each, the Rankin cutoff gives \(L\) integral differences after accounting for all exponents and earlier support. Each fixes the exact upper gap of \(F\) and incurs \(Ln\) actual rows. The same is true for \(k\).

Enlarge the support by \(3c_3jk(x+y)(u+v)\) and the common affine scale. The four sign-compatible gcd removals from the denominator theorem are on the same original pair marginal and give the two \(\gcd(D,w),\gcd(D,z)\) exterior factors \(\le n^{2\gamma}\). Thus removing the radical primes dividing \(D\) has log cost at most \(2\gamma\log n\) on each side (this does not bound the entire prime power lost in the denominator). Apply (2) with \(\eta\) much smaller than any chosen fixed \(\lambda>0\): outside \(K_t\) the overlap has log at most \(\lambda\log n\) with probability as close to one as desired. After removing all overlap and \(D\)-bad primes, the original pair has two coprime squarefree moduli \(R_+,R_-\), respectively supported on \(w\) only and \(z\) only, with
\[
              R_+,R_-\ \ge n^{\delta_0-\zeta-\lambda-2\gamma}.
\]
The estimate is meaningful with positive exponent. On the original squared-level distribution under \(T\ge n^{5+\delta}\), thicken the rosters as in the graph-pole proof, then use the denominator radical bound there. Their joint product can also be taken \(\ge n^{1+\delta-4\gamma-\zeta-\lambda-4\gamma}\), by subtracting the common radical once and the two \(D\)-bad radical supports from the genuine fresh denominator product. Equivalently choose the fixed margins arbitrarily small relative to \(\delta\). This is one actual simultaneous two-port supply, not two independent counting experiments. On any fixed genuine product graph the existing heavy-support Markov argument can remove exposure to the **raw** gap differences on other edges too (not just their actual final denominators), losing another arbitrarily small fixed log fraction. Its original external \(t\)-weight remains squared-level, since all edges are marginals of the same true row product.

For a clean upper prime \(p\mid R_+\), put \(e=v_p(w)>0\). Then \(p\nmid D j z\), so \(v_p(H)=-e\) and the literal regularized first digit is
\[
                 p^e H \equiv \frac{D j}{w/p^e}\pmod p .
\]
At this same prime the actual upper Mellin determinants simplify: set \(Q(A,B)=c_3(A^2+AB+B^2)+c_1\),
\[
 N=jQ(a,b)-rQ(x,y),\qquad B'=(a-x)Q(b,y)-(b-y)Q(a,x).
\]
As \(j=r\bmod p\) and \(a-x=b-y\bmod p\), the exact identities on the original roots give \(N\equiv-D\), \(B'\equiv D\), and \(N/B'\equiv-1\bmod p\). The same proof applies at a clean lower prime. This compares the literal cofactor, not a surrogate. A head-score factor or vertical gauge may still vanish there; no extra general claim is made about all Mellin units. The finite field formula for \(H\) on a live old prime cannot be evaluated at these very poles without an actual change of projection; its old signed lower is not inferred.

The [physical regression](../experiments/support-additive-single-pole-axes.py) checks eight exact physical pairs, two upper and three lower clean regularized digits, and five genuinely surviving \(D\)-unit double-axis poles before the de-duplication. It also verifies the literal determinant signs. No prime in these packets has been named or paid globally, and no lower on the size of an individual prime follows from the displayed products.
