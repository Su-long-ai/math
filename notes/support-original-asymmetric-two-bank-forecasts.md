# Two asymmetric true CRT forecast receivers and exact primitive elimination

**Status:** proved counting receivers on the original complete binary-score CRT carrier. No claim that a positive scalar excess supplies their forecasts. This is a reading-order complement to [the fixed crossed forecast](https://github.com/Su-long-ai/math/blob/d14fc0ad0d49a8d3d1e7bd774a76881aea5ad0bb/notes/support-original-crt-primitive-crossed-forecast.md); it does not add a third prime or strengthen a spectral lower.

Let the literal ordered rows be \(R=(x,w;y,z)\), \(R'=(a,b;c,d)\), same nonzero exact vertical cubic score \(h\). The old transverse (same-sign) difference is the nonzero integer
\[
        T=f(a)+f(b)-f(x)-f(w).
\]
The actual prepared matrices supply \(p\mid T\) and \(q\mid h\), with dictionary \(A_p\) signed score-injective at \(p\), \(B_q\) signed score-injective at \(q\), each fixed per mark and independent of the other mark as a dictionary. Every root lies in the actual ambient set \(A\), and opposite exact binary sums on the one-sign tail have \(L=M^{o(1)}\) lifts. More generally the two score dictionaries may have bounded/subpower uniform fibers at the indicated queries. Normalize all bounded-degree rational forecasts by clearing denominators; a forecast used below is integer, bounded degree and polynomial height. Live denominators must have been excluded or incorporated into the elimination, not implicitly given by an outside operand.

## 1. Four exposed roots, different unread roots at the two marks

Expose \(x,w,y,a\), three from the source and one real target head. Once \(p,q\) are fixed, they read both rows up to \(L\):
1. \(q\mid h\) reads \(z\) in \(B_q\) through \(f(z)\equiv f(x)+f(w)-f(y)\pmod q\).
2. \(p\mid T\) reads \(b\) in \(A_p\) through \(f(b)\equiv f(x)+f(w)-f(a)\pmod p\).
3. The now exact \(h\) fixes \(f(c)+f(d)\), with \(L\) lifts.

Step 2 does not infer raw \(b\) from the first mark in step 1; it is a separate physical root and original row dictionary.

Fix for each actual \(p\) and each exposed \(x,w,y\) a nonzero univariate polynomial \(F_{p;x,w,y}(X)\), allowed to depend arbitrarily on exactly those displayed data, never on \(q\) or hidden roots. If \(q\mid F_{p;x,w,y}(a)\) on comparisons of interest, their global marked number is \(\ll L|\mathcal P| n^4\). Indeed enumerate \(p,x,w,y,a\), attach \(q\) by divisors if the value is nonzero, then use the two real reads. If it vanishes over the integers, there are \(O(1)\) true \(a\) per triple and \(p\); choose \(z\) first (\(n\)) and then attach \(q\mid h\ne0\). Thus arbitrary size of the measuring bank \(\mathcal Q\) is harmless, but the \(|\mathcal P|\) factor is real: this gives a fifth-power receiver when the outer bank \(|\mathcal P|\ll Ln\), not automatically at an arbitrary superlinear \(\mathcal P\).

When a fixed nonzero forecast on the four exposed roots is independent of *both* marks, there is an \(Ln^5\) bound for arbitrary bank sizes: attach \(q\) first, read \(z\), select the true \(b\) (\(n\)) before attaching \(p\mid T\ne0\). The exact-zero branch first uses the ordinary polynomial bound \(O(n^3)\) on its four exposed roots, then chooses the two hidden actual roots \(z,b\) before attaching \(q,p\) in this order. That case does not assert the same loss for an arbitrary p-indexed polynomial.

## 2. Five exposed roots, no cardinality factor for either bank

Expose the entire physical \(R=(x,w;y,z)\), and one physical target head \(a\). Now true \(h\ne0\) is known before attaching \(q\), so the forecast may depend arbitrarily on \(R,q\): fix a nonzero bounded-degree integer \(F_{R,q}(X)\) of polynomial height for each actual \(R,q\), but independent of \(p,b,c,d\). On the original positive comparisons satisfying
\[
                     p\mid F_{R,q}(a)
\]
there are only \(Ln^5\) marked records, for both banks of any cardinality. Choose \(R\) (\(n^4\)), attach \(q\mid h\) (divisors), choose actual \(a\) (\(n\)), attach \(p\) by the nonzero integer forecast (divisors), use \(A_p\) to read \(b\), then use the exact binary sum. If the forecast vanishes over the integers, there are only \(O(1)\) true \(a\)'s per \(R,q\); choose the true \(b\) before reading \(p\mid T\ne0\), with the same fifth-scale total. A specified bounded menu of such polynomials has only that multiplicative cost. This is a forecast on the **transverse** original p-row, not on the old q-native phase whose definitions may require \(q\mid h\).

An immediate instance is a p-canonical target pair relation \(F_{R,q}(a,b)=0\bmod p\) whose resultant in \(b\) with \(f(a)+f(b)-f(x)-f(w)\) is a **nonzero** polynomial in \(a\). The resultant has bounded degree and polynomial height as all matrix sizes are bounded. The resultant chosen here uses the actual same-sign p-score equality, not an unrelated congruence.

## 3. More general finite-projection reduction, with honest denominator scope

The same \(4+1\) receiver applies when a bounded collection of actual target equations modulo \(p\) is prescribed by \(R,q\), and its characteristic-zero live algebraic closure projects to a **finite** set of head values \(a\), possibly empty. Here the equations include only actual constraints known in this receiver, e.g. the two p-score equations for the target positive/negative pairs. The stated finite-head hypothesis is required; merely writing two usual cubic-score equations and one arbitrary phase forecast does not make the head projection finite.

For completeness the elimination certificate can be chosen with uniform polynomial height even if the input coefficients change with \(R,q\). For a fixed product \(D\) of the actual unit polynomials that define the live chart, adjoin an inverse variable via \(v D-1=0\). Now over \(\mathbf Q(a)\), the system in the bounded number of unknown target variables has no common zero over the algebraic closure, by the finite-head hypothesis. Apply [Kollár, Sharp Effective Nullstellensatz, Corollary 1.9](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Kollar/kollarnullstellen.pdf) to find a degree-bounded certificate of \(1\) (cube each nonconstant generator first to avoid the degree-two hypothesis; a nonzero constant in \(\mathbf Q(a)\) has an immediate certificate). The resulting fixed-size linear system for the certificate coefficients is over \(\mathbf Q(a)\), with bounded-degree polynomial entries of polynomial height. Choose independent columns and a nonzero full-rank minor; Cramer's rule yields, on multiplying through by a common nonzero denominator, an exact identity
\[
 G_{R,q}(a)=\sum_i H_i(a,b,c,d,v) F_i(a,b,c,d,v)
\]
with \(G_{R,q}\in\mathbf Z[a]\) nonzero, bounded degree and polynomial height (the cubed generators are absorbed in the \(H_i\)). Actual modular roots satisfying the unit conditions make \(p\mid G_{R,q}(a)\). This implication holds even at primes at which the height-bounded coefficient matrix degenerates; those are not discarded by assuming flatness. Once \(G_{R,q}\) is selected it is an exact application of §2, including its integer-zero lane. Nothing says an actual original signed phase has been forecast early enough.

## 4. Check on two actual rows

The [exact regression](../experiments/support-original-asymmetric-two-bank-forecasts.js) verifies the real pure-cubic rows \((22,213;155,181)\) and \((51,73;20,79)\) at true \(p=131,q=421,h=20629\), literal \(T=-9152577\ne0\), original signed raw/score masks and genuinely different reads of \(z=181\) and \(b=73\). Its four-root p-indexed forecast equals \(-421\), its five-root q-indexed forecast equals \(-1048\), and eliminating a real same-sign mate prediction gives nonzero integer \(-6782265882\) divisible by the same measuring \(p\). The test separately keeps an integer-zero head prediction, whose correct rule is to choose the corresponding missing real root before attaching the mark.
