# One simultaneous physical container for every almost coherent original phase

**The unrestricted cubic eighth moment remains open.** This complements the [growing original moments](original-growing-moments-near-unit-full-chord-inverse.md). In that proof an unconditioned signed-sampling identity prices the entire growing moment. Here the input is instead a specified original band, and the deterministic output is a **single** integer progression containing *all* its almost coherent readings, including differences between adaptively chosen events on that same band. The initial amplitude of the original sum is unrestricted.

Let \(\nu\) be a probability density on the original circle, \(\int \nu^2\le W\le n^{C}\). In particular \(\nu=1_\Omega/\mu,\ W=1/\mu\) for an actual measurable band \(\Omega\) of measure \(\mu\). Write \(c_d=\int e(d\theta)\nu(\theta)d\theta\). Set \(0<\epsilon\le n^{-\beta}\) with \(\beta>0\) fixed, and
\[
              X_\epsilon=\{d\in\mathbb Z:|c_d|\ge1-\epsilon\}.
\]
There is **one** proper symmetric GAP \(Q\subset\mathbb Z\) with \(X_\epsilon\subset Q\), bounded rank \(r=O_{C,\beta}(1)\), and
\[
                        |Q|\ll_{C,\beta} W\,\epsilon^{r/2}. \tag{1}
\]
Rank zero is allowed when \(X_\epsilon=\{0\}\). Equally one may intersect \(X_\epsilon\) with a symmetric finite range of physical integer labels containing 0 before applying the statement; polynomial height is needed only if one wishes to normalize the generators for later arithmetic tests. No symmetry, connectedness or mean phase direction of \(\Omega\) is assumed.

**Proof.** Unit phases are considered up to a scalar of modulus one. For every \(d\in X_\epsilon\) choose \(u_d\) such that
\(\|e(d\theta)-u_d\|_{L^2(\nu)}^2=2(1-|c_d|)\le2\epsilon\).
The product telescoping identity and Minkowski, using unit moduli, give
\(\|e((d_1+\cdots+d_k)\theta)-\prod_i u_{d_i}\|_2\le k\sqrt{2\epsilon}\).
Thus \(|c_d|\ge 1-k^2\epsilon\) for all \(d\in kX_\epsilon\). Take \(k=\lfloor (2\sqrt{\epsilon})^{-1}\rfloor\), which grows by a fixed power, so Parseval gives \(|kX_\epsilon|\le 4W\), in particular \(X_\epsilon\) is finite. Since \(0\in X_\epsilon\), \(|kX_\epsilon|\le k^\gamma |X_\epsilon|\) for a suitable fixed \(\gamma\). [Nguyen–Vu, Theorem 3.2 (long-range inverse sumset theorem)](https://people.math.osu.edu/nguyen.1261/cikk/optimalILO-final.pdf#page=10) over the torsion-free group of the actual integers gives the proper symmetric GAP of size \(O_\gamma(k^{-r}|kX_\epsilon|)\). This proves (1); increasing constants handles bounded initial \(n\). It is the polynomial number of *sum* steps and Parseval on the actual circle, not a heuristic phase alignment or a doubling bound by itself, that supplies the rank.

**A full-octet use even at intermediate amplitude.** Compare any two chord phases by their \(L^2(\nu)\) distance up to a unit scalar. If their squared distance is \(\le2\epsilon\), their exact integer difference belongs to \(Q\), irrespective of when the comparison was chosen. For an original scalar four-against-four tuple any prescribed balanced four-slot cut
\(t=f(x_1)+f(x_2)-f(y_1)-f(y_2)\)
is also minus its complementary cut. Write \(a_t\) for the genuine four-root representation count of this integer by \(A\) on the stated shores (no modulo reduction). Then the entire population with \(|c_t|\ge1-\epsilon\), or more generally with \(|c_{t-d_0}|\ge1-\epsilon\) for any **one fixed** \(d_0\), is bounded by
\[
 \sum_{t\in d_0+Q}a_t^2 \ \le\  L\, n^4 W\epsilon^{r/2},\qquad L=M^{o(1)}. \tag{2}
\]
Indeed \(\sup_t a_t\le\int|F|^4\ll L n^2\) by integer orthogonality and the nonzero binary cubic-difference divisor bound, including the ordinary zero terms. This counts complete original octets before normalizing, not only coefficients of a positive leg. It covers chord-to-chord near proportionality on the same band when their signed difference is such a cut. A predeclared list of \(J\) translations costs at most \(J\) times (2); allowing a fresh free \(d_0=t\) for every tuple would destroy the assertion. Numerically the price is useful only when the displayed expression is small relative to the actual population in question. Even if a near-coherent four-cut is very rare, this does not imply a signed finite-field phase on the survivors.

**A deterministic weighted near-unit supplier.** If \(|F_w|\ge(1-\eta)n\) everywhere on this very \(\Omega\), with \(|w_x|\le1\), then
\(n^{-2}\sum_{x,y}|c_{f(x)-f(y)}|\ge(1-\eta)^2\) by expanding the second moment there and taking absolute values. Hence at most \(2\eta n^2/\epsilon\) actual directed pairs miss \(X_\epsilon\). When \(\eta\ll\epsilon\le n^{-\beta}\), (1) purchases *all* these individual high-coherence chord readings, their original complex directions (not necessarily \(+1\)), and other near-coherence tests on the same weighted band with one physical \(Q\). Their true intersection with any fixed anchor's neighborhood still obeys the normal missed-degree accounting. This does not require shifting \(\Omega\) to remove the coefficients. With \(\epsilon\asymp\eta\) a sufficiently large constant ratio gives a fixed captured proportion and (1) costs only that constant to the \(r/2\) power. The rank-one AP, every-rank binary-divisor and critical rank-two physical prices from the preceding growing-moment proof therefore apply directly to that same \(\Omega\). The present argument makes no high-weight claim when \(|c_d|\) is just bounded away from zero: the deterministic long-range sumset argument then has only bounded \(k\), and does not produce the bounded rank in (1).