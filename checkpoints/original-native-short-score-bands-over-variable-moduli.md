# True marked owners in short score bands over variable native powers

**Proved arbitrary-input receiver, not a supply or the unrestricted moment bound.** One native power alone admits [top-digit modular aliases](../notes/original-native-cubic-top-digit-alias.md). A typical independent power cannot do so on a substantial part of the same true marked book at the width below. Centers may be chosen independently per physical source, after both primes, without violating the bound. This uses an integer variable-modulus estimate, not a probabilistic replacement for equality of the true four-slot totals.

Use the fixed integer cubic \(f\), \(A\subset[1,M]\), \(n=|A|\), \(M\le n^{C_*}\), and \(T=\int_0^1|F|^8\ge n^{5+\delta}\). An owner \(P\in A^4\) has true total \(H(P)=\sum_\nu f(P_\nu)\), old integer binary mark \(s_0(P)=f(P_1)+f(P_2)\), and old row \(i(P)=(H(P),s_0(P)\bmod p)\). Put \(\mathcal W=\sum_i m_i^2\) for the full matched rows, so \(\mathcal W\ge T/p\). Let \(s(P)\) be **any fixed binary slot sum** \(f(P_j)+f(P_k)\), \(j\ne k\), in particular one crossed with \(s_0\). All scores here are actual integers. Write \(L=n^{o(1)}\).

Fix polynomial dyads \(p\asymp n^\beta,\ q\asymp n^\gamma\), with \(0<\beta<1+\delta\), \(\gamma>0\); fix \(m\ge1\) and \(0<\eta<\min(\gamma m,1+\delta)\). For a width \(V\ge1\) with
\[
             V\le \min(n^{1+\delta-\eta}, (n^\gamma)^{m-\eta/\gamma}),
\]
there is \(c>0\) depending only on the fixed parameters such that the following holds for almost every prime \(p\) in its dyad and then almost every prime \(q\) in its independent dyad. For each actual source \(P\) choose at most \(J\) cyclic intervals of length at most \(V\) in \(\mathbf Z/q^m\mathbf Z\), even after observing \(P,p,q\). Count original matched pairs \((P,Q)\), \(i(P)=i(Q)\), with \(s(Q)\bmod q^m\) in the selected intervals. This absolute count is
\[
                             \ll L \sqrt J\, n^{-c}\mathcal W.          \tag{1}
\]
Any weight of absolute value at most one, including the original signed phase at a real displacement, is bounded by this absolute count. The same bound holds if there are finitely many permitted binary orientations selected per source, with a fixed multiplicative loss. No test with independently chosen intervals **per target edge** is claimed.

## 1. A reciprocal-power interval estimate for a single true difference

Let \(Q_0\) be a large scale, \(m,K\ge1\) fixed, \(V\le Q_0^{m-\epsilon}\) for a fixed \(\epsilon>0\). For any fixed integer \(D\) with \(2V<|D|\le Q_0^K\),
\[
 \#\{q\in[Q_0,2Q_0]\cap\mathbf Z:
                         \|D/q^m\|\le V/q^m\}\ll Q_0^{1-c_0},          \tag{2}
\]
for a fixed \(c_0>0\); the constants are uniform in \(D\). It is important that the modulus varies here while \(D\) is fixed.

Indeed for \(0<\zeta<1/4\), if \(|D|\le Q_0^{m+\zeta}\), the condition is \(\big||D|-kq^m\big|\le V\) with \(1\le k\ll Q_0^\zeta\). For each \(k\) its \(q\)-interval has length \(\ll_m V/(k Q_0^{m-1})\) by the mean-value theorem. Summing the lengths plus one for each interval gives \(O(Q_0^\zeta+V Q_0^{1-m}\log Q_0)\), a fixed power saving.

For \(|D|>Q_0^{m+\zeta}\), use Erdős–Turán on \(D/q^m\bmod 1\) with harmonic cutoff \(R=\lfloor Q_0^\zeta\rfloor\), and an interval of width \(2V/Q_0^m\). For each harmonic \(1\le r\le R\), the phase \(rD u^{-m}\) has \(k\)-th derivative of one sign and magnitude comparable to
\(\lambda_k=|rD|Q_0^{-m-k}\) throughout the dyad. Choose a fixed \(k\ge3\) with \(m+k>K+\zeta+1\). Then \(\lambda_k\ll Q_0^{-1}\) and \(Q_0^k\lambda_k\gg Q_0^\zeta\). [Heath-Brown's \(k\)-th derivative theorem, Theorem 1](https://arxiv.org/abs/1601.04493) bounds all these incomplete sums by \(O(Q_0^{1-c_1})\): its three terms after the \(Q_0^{1+\varepsilon'}\) factor are powers of \(\lambda_k\), \(Q_0^{-1}\), and \((Q_0^k\lambda_k)^{-1}\), with \(k\) fixed and \(\varepsilon'\) sufficiently small. The cutoff, window width and \(O(\log Q_0)\) total harmonic weights finish (2). Taking primes instead of all integers leaves the same power saving up to a logarithm relative to their number in the dyad.

## 2. Near-zero true differences and the old rows

The original true two-score divisor bound gives \(L\) representations of a prescribed binary sum. One can discard the fixed finite input prefix or include it at a constant loss by fixing a prefix root; on the late tail the affine depressed binary sum factors and is nonzero. At fixed true \(H\) and fixed \(s\), the two binary sums are prescribed, so there are \(L\) true owners. Thus the number of unmarked same-total pairs with \(|s(P)-s(Q)|\le2V\) is \(\ll Ln^4(V+1)\), for **every** binary orientation \(s\). This estimate needs neither a residue restriction nor an extra reveal of a root.

Among these, the pairs with exact old integer mark \(s_0(P)=s_0(Q)\) are at most \(T_4^2\le Ln^4\) across all totals, by factoring the two binary representation counts. For every other near pair, \(s_0(P)-s_0(Q)\) is a fixed nonzero integer of polynomial height and has only divisor-many \(p\)'s in the dyad. Average before any new prime, phase or interval is chosen. Markov yields, for typical old \(p\),
\[
   \#\{(P,Q): i(P)=i(Q),\ |s(P)-s(Q)|\le 2V\}
                           \ll L n^4(1+V/p).                           \tag{3}
\]
This also works for a crossed \(s\): no claim that crossed scores inherit the old \(s_0\bmod p\) is needed. If \(s=s_0\), (3) holds individually for every \(p\), by counting short integer scores in the old class.

## 3. Different interval centers, source-adaptive choices, and applications

Now freeze the old rows. By (2) applied to each nonzero true difference \(s(P)-s(Q)\) outside (3), averaging the new \(q\) gives, for typical \(q\),
\[
 \mathcal B_q:=
 \#\{(P,Q):i(P)=i(Q),\ \|(s(P)-s(Q))/q^m\|\le V/q^m\}
 \ll L n^4(1+V/p)+q^{-c_2}\mathcal W .
\]
All differences counted in this step are from the unchanged actual old ledger. Exact near differences and the independently sampled alias remainder are not equated. Using \(\mathcal W\ge T/p\), the ratio of the first term to \(\mathcal W\) is at most \(L(p+V)/n^{1+\delta}\), another fixed saving under the assumptions. The divisor selections may be made simultaneously for the six binary readings and dyadic widths with adjusted subpower factors.

For each row take the greatest number \(b_i\) of its owners in a union of \(J\) admitted bands. This maxima convention already dominates each source-dependent choice. Assign each captured owner to one of its bands, forming disjoint assigned parts. Within each part all pairs have circular separation at most \(V\) modulo \(q^m\), so row Cauchy gives \(\sum_i b_i^2\le J\mathcal B_q\), even if the chosen bands overlap. Source Cauchy gives \(\sum_i m_i b_i\le\sqrt{\mathcal W\sum_i b_i^2}\), proving (1). Finitely many orientations can be summed, preserving the asserted power.

For comparison, an unmarked version for **any fixed fold** \(\ell\) of actual scores is even simpler. The close-difference count is \(\ll n^{2\ell-1}(V^{1/3}+1)\) by fixing \(2\ell-1\) raw roots and using the uniform cubic preimage count in a true interval of width \(O(V)\). Together with (2), it prevents a fixed positive fraction of the \(\ell\)-word stock from residing in a single width \(V\ll n^{3-\eta}\) interval modulo \(q^m\) at typical independent \(q\) (assuming also \(V\le Q_0^{m-\epsilon}\)). The signed marked argument above uses its original true level and has a different effective width. Neither result supplies a short score band from the unrestricted excess, and the independent new prime must not be silently identified with the old prime controlling an arbitrary crossed reading.


## 4. Preset source-dependent polynomial rebalancing

The same receiver permits every actual source \(P\), **after the old prime but before the independent new prime**, to fix an integral polynomial \(\ell_P(U)\) of bounded degree and polynomial-height coefficients. We now test the residue
\[
                                 \ell_P(q)s(Q)\pmod{q^m}
\]
rather than \(s(Q)\). The intervals and the choice of one or several intervals may still be made after \(q\) and after seeing \(P\). The only new restriction is that each \(\ell_P(U)\) have nonzero remainder modulo \(U^m\); an identically zero multiplier really would capture the entire row. There need not be a small list of polynomials across the sources. A source-dependent integral translation of the tested residue can be absorbed in the interval center. This does not assert the bound for arbitrary polynomials individually picked **after** the new prime.

We first give the uniform replacement for (2). For fixed \(m,K,\epsilon\), and any fixed integer polynomial \(\ell\) with coefficients \(\ll Q_0^K\) and nonzero remainder modulo \(U^m\), one has
\[
 \#\{q\in[Q_0,2Q_0]\cap\mathbb Z:
                   \|D\ell(q)/q^m\|\le V/q^m\}\ll Q_0^{1-c_3}
                 \qquad(2V<|D|\le Q_0^K).                              \tag{6}
\]
Integer quotient terms of \(\ell\) modulo \(U^m\) can be deleted. Write its nonzero remainder as \(L_0(u)=\sum_{j<m}a_j u^j\). If it is constant, apply (2) with \(D L_0\) (which is still polynomial height and larger than \(2V\)). Otherwise put \(Z=|D|\max_j |a_j|Q_0^{j-m}\).

Suppose first that \(Z\le Q_0^\zeta\) with fixed \(\zeta<1/(4m)\). The condition is \(|D L_0(q)-kq^m|\le V\) for one of \(O_m(Q_0^\zeta+1)\) integers \(k\). In the rescaled variable \(u=q/Q_0\in[1,2]\), the polynomial has coefficient norm at least
\[
                      |D|\max_{j<m}|a_j|Q_0^j > 2VQ_0 ,
\]
since the remainder is nonconstant and partly integral. This bound does not require \(k\ne0\), because its term is of the different degree \(m\). For a degree-\(\le m\) real polynomial on \([1,2]\) with coefficient norm \(B\), the sublevel \(|P(u)|\le V\) has length \(O_m((V/B)^{1/m})\): within a measurable set of length \(s\), choose \(m+1\) points separated by \(\gg_m s\) and use univariate Lagrange interpolation to get \(B\ll_m V s^{-m}\). The sublevel is a union of \(O_m(1)\) intervals, so it contributes \(O(Q_0^{1-1/m}+1)\) integer values of \(q\). Sum over \(k\).

Suppose now \(Z>Q_0^\zeta\) and let \(\Phi(u)=D L_0(u)/u^m\). For any fixed \(k\ge3\), the polynomial
\[
                  Q_0^k s^{m+k}\Phi^{(k)}(Q_0s)\qquad(1\le s\le2)
\]
has degree at most \(m-1\) and coefficient norm comparable to \(Z\): each monomial survives \(k\) differentiations since \(j-m<0\), and the different degrees remain distinct. By the same sublevel inequality one can discard \(O(Q_0^{1-c_4})\) integers \(q\) where the magnitude of the \(k\)-th derivative is \(<Z Q_0^{-k-\zeta/2}\) up to bounded constants. On the rest dyadically subdivide its magnitude and remove the intervals shorter than \(Q_0^{1-\zeta/(8k)}\). There are \(O_{m,k}(\log Q_0)\) intervals: after clearing the positive denominator each magnitude/sign endpoint is a root of a polynomial of degree \(\le m+k\). On every remaining interval of length \(N\), for harmonics \(1\le r\le Q_0^\zeta\), the derivative of \(r\Phi\) has one sign and lies in a fixed-comparability dyad of size \(\lambda_k\), with
\[
            N^k\lambda_k\gg Q_0^{3\zeta/8},\qquad
            \lambda_k\ll Q_0^{-1}
\]
by choosing \(k\) sufficiently large in terms of the fixed height bounds. Apply the same Heath-Brown derivative theorem on each interval. The discarded sets, dyadic summation and Erdős–Turán now prove (6). Neither a fixed sign of the original coefficients nor a noncanceling leading real derivative was assumed.

For the marked application let \(N_{P}\) be the number of its permitted target owners, and split it disjointly among the selected \(J\) intervals. The product of two target indicators in the same assigned part gives
\[
 \left\|\frac{\ell_P(q)(s(Q)-s(Q'))}{q^m}\right\|\le V/q^m .
\]
Source Cauchy with weights \(m_{i(P)}\) therefore yields
\[
 \left(\sum_P N_P\right)^2
 \le J\mathcal W\!
       \sum_P\frac1{m_{i(P)}}
       \sum_{Q,Q':\,i(Q)=i(Q')=i(P)}
          1_{\{\|\ell_P(q)(s(Q)-s(Q'))/q^m\|\le V/q^m\}}.                \tag{7}
\]
For the near differences \(|s(Q)-s(Q')|\le2V\), simply remove the indicator: summing all \(P\) in the row cancels \(m_{i(P)}^{-1}\), so precisely (3) pays this part. For all other terms apply (6) with the polynomial actually assigned to that \(P\), and average over \(q\) while all rows and all assignments are frozen. Once more the normalization sums to the original \(\mathcal W\); the non-near part is \(\ll q^{-c}\mathcal W\) at typical \(q\). This proves (1) in the stated extension. The residue of \(s(Q)\) itself need not concentrate, and there is no hypothesis that the source polynomials or the band centers are related across rows.
