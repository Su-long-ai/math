# Original fifth-power price for a balanced triple-head product cut

**Unrestricted cubic eighth moment OPEN.** This is an actual integer subclass of the [exceptional triple-head product top](https://github.com/Su-long-ai/math/blob/21887a6f9c9880d07ddc92f6e4b0b10306ec5789/notes/support-simultaneous-raw-head-stein-loss-pricing.md#2-compute-simultaneous-degree-loss-on-the-same-actual-infinity-divisor), not a price for its entire lower coefficient family. It works at every height and for any fixed depressed cubic (pure or nonpure), with no auxiliary modulus or selected congruence names.

Use signed four-root coordinates \(x,y,z,w\) for which the genuine level is \(f(x)+f(y)+f(z)+f(w)=C\), \(f(v)=v^3+\kappa v\). Use the actual top-product cubic carrier after normalization,
\[
                          xyz+Q_2(x,y,z,w)=0
\]
with \(Q_2\) of raw total degree at most two and polynomial coefficient height. Write \(p=x+y+z,\ q=xy+yz+zx,\ r=xyz\). The sufficient balance condition is that for some rational \(\beta\),
\[
                  (Q_2-\beta q)\big|_{p=-\beta}
                         \text{ depends on }w\text{ alone}.
\]
It includes, but is not limited to, every lower part invariant under permutation of the three selected heads. The rational \(\beta\) has polynomial height: substitute \(z=-\beta-x-y\) and compare the \(x^2\) coefficient. The contribution from \(Q_2\) to that coefficient is independent of \(\beta\), and the contribution of \(-\beta q\) is \(+\beta\). Then the condition gives an exact polynomial identity
\[
                  Q_2=\beta q+F(w)+(p+\beta)L(x,y,z,w)
\]
with \(F\) univariate quadratic or lower and \(L\) affine linear, both of polynomial height by division by the monic linear form \(p+\beta\). In particular asymmetric lower coefficients can remain, provided their asymmetric part has this actual factor.

The genuine cubic level \(p^3-3pq+3r+\kappa p+f(w)=C\) and true carrier equation give
\[
                       3(p+\beta)(q+L)
                           = p^3+\kappa p+f(w)-C-3F(w)
                           =:\mathscr H(p,w).
\]
For a fixed actual fourth root \(w\), this reads a short list of genuine \(p\)'s even though \(L\) still depends on all three unknown roots. Clear all fixed coefficient denominators by a positive integer \(D\), so \(D(q+L)\in\mathbb Z\), \(D\beta\in\mathbb Z\), and \(D\mathscr H\) has integral coefficients. Then \(\pi=Dp+D\beta\) divides \(D^2\mathscr H(p,w)\), and the congruence \(Dp\equiv-D\beta\bmod\pi\) gives
\[
                              \pi\mid D^4\mathscr H(-\beta,w).
\]
Here the exponent four suffices because the \(p^3\) coefficient is one and the only other \(p\)-dependent term is the fixed linear \(\kappa p\). Equivalently multiply the cleared polynomial of degree at most three by \(D^3\) before substituting for \(Dp\), which gives the same \(D^4\) receipt since \(\pi\) already divides \(D^2\mathscr H\) and \(D^4\mathscr H(p,w)\) is its multiple. The right side is a nonzero cubic polynomial in \(w\) (leading coefficient \(D^4\)), so only three actual fourth roots are exceptional. A zero \(\pi\) itself can occur only at those same exceptional roots. For every ordinary \(w\) there are just \(M^{o(1)}\) nonzero integer divisors \(\pi\) at polynomial height, hence that many \(p\).

Given the resulting **true** \(w,p\), the original level alone gives the exact product
\[
              (p-x)(p-y)(p-z)
                      =pq-r
                      ={p^3+\kappa p+f(w)-C\over3}.
\]
On private signed rows it is nonzero: otherwise one of the three actual pair sums vanishes and repeats an unsigned physical letter. For a nonzero product the ordinary divisor bound reads the three roots up to \(M^{o(1)}\), including signs and order. Each exceptional \(w\) costs \(Ln\) by a fixed true ternary level (expose another actual root and use the nonzero complementary binary score; its exact zero exceptions are paid separately). Thus the complete sole-carrier price is \(Ln\). For \(J\) such supplied surfaces per exact level, insertion of the actual opposite weights gives \(LJ n^5\), using \(\sum_Cm_C\le n^4\). No Stein, genus or normality condition enters this arithmetic once a given balance identity is supplied.

[Exact regression](https://github.com/Su-long-ai/math/blob/6273657c3b715668624b0f95e1622fa2fd805c5c/experiments/check_support_balanced_triple_head_cubic.py) checks the nonpure symbolic identity, genuine signed complementary product and rational denominator clearing.
