# The critical short rows can be chosen almost Sidon

**Proved conditional supply in the critical near-sixth low-fold model. The unrestricted eighth moment remains open.** The actual first-two-moment rigidity need not be tested on an arbitrary short raw row. Most original roots lie in rows with the right count, a nearly diagonal raw fourth moment, a scale-resolved raw gap bound, and near-injective independent projections above the row size. This does not yet supply an order-bounded first-two-moment collision with a different cube sum.

Write \(M=n^{2+o(1)}\), \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), \(S=f(X)\) for a fixed integral cubic, and assume \(|kS|\le n^{2+o(1)}\) for each fixed \(k\). Write \(L=n^{o(1)}\) for varying subpower factors. Use the [all-grid raw gap estimate](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-critical-all-grids-and-raw-square-lifting.md) on the original root set:
\[
    m(g)=\#\{x,x+g\in X\},\qquad
    \sum_{0<|j|\le K}m(Dj)^2\le L\max(n,K).                                      \tag{1}
\]
Every statement below concerns true integer roots and true raw gap multiplicity.

## 1. A simultaneous mass statement, not only a witness row

Fix a positive integer pitch \(p\), an integer \(H=n^{1+\eta+o(1)}\) with a fixed \(\eta>0\) and \(pH\le M\), and at most \(L\) colors, possibly chosen after \(p\). Split the true roots by
\[
 \bigl(\lfloor x/(pH)\rfloor,\ x\bmod p,\ {\rm color}(x)\bigr).
\]
For each nonempty cell normalize its actual roots as \(x=x_i+pt\), \(0\le t<H\), and let \(Y_i\) be the set of these \(t\)'s, \(m_i=|Y_i|\), and \(m_i(h)=\#\{t,t+h\in Y_i\}\). Put \(m_*=H/n\). There are at most \(LM/H\) cells. Apart from \(o(n)\) **actual roots**, the cell containing the root satisfies all of
\[
 \begin{split}
 L^{-1}m_*&\le m_i\le Lm_*;\\
 \sum_{h\in\mathbb Z}m_i(h)^2&\le Lm_i^2;\\
 \sum_{0<|h|\le K}m_i(h)^2&\le L\left(m_*+m_*^2\,K/H\right)
                         \quad(1\le K\le H).                              \tag{2}
 \end{split}
\]
For each preassigned dyadic bank \([D,2D]\), \(1\le D\le n^{O(1)}\), we may add, on the same retained cells, the assertion for all but an \(o(1)\) proportion of **integers** \(d\in[D,2D]\),
\[
                     \sum_{h\ne0:d\mid h} m_i(h)^2\le Lm_*^2/D.            \tag{3}
\]
The same holds for a prime bank whenever it has \(D^{1-o(1)}\) primes. A fixed list, or any logarithmic number, of such preassigned banks can be treated simultaneously with different subpower factors. The exceptional moduli in (3) may depend on the cell. If \(D\ge n^\epsilon m_*\), then at each good modulus the projection of the actual \(t\)-roots is injective after deleting \(o(m_i)\) roots. This is exact injectivity on the retained true row, not injectivity of its nonlinear score sums.

Indeed, for each \(h\ne0\), \(\sum_i m_i(h)\le m(ph)\). Nonnegativity yields
\(\sum_i m_i(h)^2\le m(ph)^2\), even with arbitrary colors and interval boundaries. For the omitted diagonal terms,
\[
 \sum_i m_i^2
 =n+\sum_{0<|h|<H}\sum_i m_i(h)
 \le n+(2H)^{1/2}\left(\sum_{0<|h|\le H}m(ph)^2\right)^{1/2}\le LH.
\]
In particular \(\sum_i E_+(Y_i)\le LH\). Cells smaller than \(m_*/L'\) carry \(o(n)\) actual roots when the new subpower \(L'\) sufficiently dominates previous losses. Cells above \(L'm_*\) carry at most
\(\sum_i m_i^2/(L'm_*)=o(n)\). For each dyadic \(K\), the global nonzero budget is \(L\max(n,K)\). A cell whose nonzero budget exceeds
\(L'(\max(n,K)H/M)\) is exceptional. The number of exceptional cells times the existing bound \(Lm_*\) for a surviving cell is \(o(n/\log n)\), on increasing \(L'\) independently of \(K\). Monotonicity gives the last line of (2), and \(K=H\) gives its middle line.

For (3), each true nonzero \(h\) has at most \(L\) divisors. Hence the sum of these local nonzero energies over *all* cells and moduli in the bank is at most \(LH\). Apply Markov first to the per-cell average across moduli, with the same actual-root mass conversion, then to the moduli within each surviving cell. There is no average over the pitch \(p\) in this argument. Any offending pair at a good modulus can be hit by deleting one of its endpoints, at cost at most the left side of (3).

## 2. The genuinely rigid short rows are included

Take \(p=n^{\beta+o(1)}\), \(1/3\le\beta\le2/3\), and choose \(H\) comparable up to subpower factors to \(\min((Mp)^{1/2},M^{2/3},M/p)\), small enough to satisfy all three upper bounds. Then \(m_*=p^{1/2+o(1)}\). Choose a good \(p\) and a common subpower hash prime \(q\) from the [sharp short comb theorem, (2)](https://github.com/Su-long-ai/math/blob/872954c8/checkpoints/original-exact-mixed-combs-and-true-high-digit-supply.md#2-one-additional-denominator-simultaneous-for-almost-all-moduli), and color by \(f(x)\bmod q\). The estimates in §1 now hold on these same original score-color cells.

For two lists of the same fixed bounded length in a retained \(Y_i\), write \(\Delta_j\) for the difference of their \(j\)-th power sums, and \(\Delta f\) for the score difference at the actual roots. If \(\Delta_1=0\) and \(p\mid\Delta_2\), then
\[
 \Delta f=p^2(3ax_i+b)\Delta_2+ap^3\Delta_3
         \equiv0\bmod qp^3,\qquad |\Delta f|\ll_f M^2p^3
\]
using \(H^2\le Mp\), \(H^3\le M^2\), and the common color. The short comb theorem, with a constant enlarged for the tuple length, implies \(\Delta f=0\). In particular
\[
     a\Delta_3=-(3ax_i+b)\Delta_2/p.                                      \tag{4}
\]
This last exact identity, not equality of the two integer second sums, is obtained if the second reading is only given modulo \(p\).

There are genuine nontrivial equal-label pairs on each retained row once the fixed list length is chosen sufficiently large: the labels \((\sum t,\sum t^2\bmod p)\) have \(O_\ell(Hp)\) values while there are \(\gg_\ell m_i^\ell\) multisets of length \(\ell\). Here any fixed \(\ell>3+2/\beta\) suffices. Cancel common entries to make the two resulting multisets disjoint in support. They have equal true scores by (4). With the label \((\sum t,\sum t^2)\) instead, use \(\ell>3+6/\beta\) to guarantee an equal-label pair, since the label universe has size \(O_\ell(H^3)\); (4) then forces equal cube sums. These constructions work in every subset of a retained row of size at least a fixed positive fraction of its size, so bounded-length witnesses of either type can be chosen on \(\gg m_i\) disjoint root groups. **They are not the needed PTE witnesses with a different cube sum.**

The useful reduction is thus to fixed-order separation of the lower and cubic readings for short, nearly Sidon integer rows with (2)–(3), or to a truly global alternative. Neither small raw doubling nor a dense raw arithmetic row is implied; the raw fourth moment in (2) is near the *diagonal* scale. The [exact regression](../experiments/original_near_sidon_short_rows.py) checks the raw partition, divisibility-bank and Taylor accounting on finite actual inputs and does not assert an asymptotic counterexample or closure.
