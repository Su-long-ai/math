# A true same-head centered-e3 ratio lattice without spectral completion

Fix a real signed \(4+4\) subtotal \(t\) and a genuine fifth known target head \(a\), in the fixed odd cubic chart. Let \(S=t-f(a)\) be the actual score of the other three target slots. Preselect any fixed number \(J\ge2\) of true target triples \(X_i\) at this same level and head, before the varying original source quartet \(E\) is read. Put
\[
 g_i=w(F_i)=G_{X_i}(f(a)),\qquad
 W=w(E),\qquad Z_i=g_i-W,
\]
using the [genuine bilateral centered-e3 code](support-bilateral-centered-e3.md). Assume the \(g_i\) are distinct and work off \(Z_i=0\). They can be chosen distinct and even root-private when the true triple roster has fixed-power size, since each exact \(g_i\), or one fixed real raw root in a triple, costs at most \(L=M^{o(1)}\) actual triples. Each fixed \(W\) costs \(L\) actual original source quartets at its exact \(t\). The references are genuinely from the same head and level; no new score values are inserted.

## 1. A sharp integer price for non-diagonal equal-length words

Fix a prime order \(\ell\), and integral exponents \(e_i\) with \(\sum e_i\equiv0\bmod\ell\), not all zero modulo \(\ell\). For any specified signed rational \(\ell\)-th-power class \(C\), there are only \(L\) actual \(E\)'s for which
\[
                             \left[\prod_i Z_i^{e_i}\right]_\ell=C.       \tag{1}
\]
This is unrestricted in the original heights, except for polynomial height of the fixed number of actual labels, and has no measured-prime input. In particular, post-normalization equal-length products of bilateral labels from two genuinely different score multisets have the same price unless their signed multiplicity vectors coincide modulo the chosen order.

To prove this, let \(D_0=\prod_{i<j}(g_i-g_j)\ne0\). Outside primes dividing \(D_0\), at most one of the actual \(Z_i\)'s is divisible by a given prime. For any active \(i\), the nonzero \(e_i\bmod\ell\) is invertible there, so (1) fixes the \(\ell\)-free part of \(Z_i\) outside \(D_0\), with a choice of sign where necessary. Inside \(D_0\) it has a menu of at most \(\ell^{\omega(D_0)}=L\) possibilities for this fixed \(\ell,J\). Any actually matched class has a signed representative of polynomial height, even though \(C\) was not assumed small in advance. Since \(\sum e_i\equiv0\), at least two distinct indices are active. Choose two of them and two of their \(L\) possible representatives; then the true integers obey
\[
                d_1u^\ell-d_2v^\ell=g_i-g_j\ne0 .
\]
A coefficient-uniform norm/divisor argument gives \(L\) such bounded-height solutions. For clarity, multiply by \(d_1^{\ell-1}\) to obtain \(X^\ell-Bv^\ell=N\) with \(X=d_1u\) and nonzero polynomial-height \(B,N\). If \(B\) is a rational \(\ell\)-th power, factor the nonzero difference and first fix its linear factor by divisors; the remaining univariate polynomial has bounded degree and nonzero leading coefficient. Otherwise use the norm of the algebraic integer \(X-v\sqrt[\ell]{B}\) in degree \(\ell\). Its ideal divides \((N)\), giving \(L\) choices, and in a fixed-degree field the bounded-height generators of a fixed principal ideal have only \(L\) unit translates. One may justify uniformity in the field by logarithmic packing of units: the nonzero height of a non-torsion unit of bounded degree has a uniform positive lower bound by Northcott, and all embeddings here have logarithm \(O_\ell(\log M)\) in absolute value by the height bound and nonzero norm. This includes the quadratic and imprimitive cases. Each solution reads the actual \(W\), then has at most \(L\) source lifts. A **single** active class (without the ratio/sum-zero condition) need not have this price: this argument relies on two distinct genuine shifted factors.

## 2. Robust all-order ratio saturation on the very same real fibres

The relevant vector is the prime valuation of the real ratio labels
\[
                 (Z_1/Z_J,\ldots,Z_{J-1}/Z_J),
\]
not arbitrary invented secants. Suppose \(M\le n^C\) and fix any early nonzero polynomial-height integer \(D\), allowed to depend on all the true \(g_i\)'s and the known \(t,a\), but not on \(E\). For any sufficiently small fixed \(\varepsilon>0\), outside \(Ln^\varepsilon\) source quartets, their prime rows generate all of \(\mathbb Z^{J-1}\) even after erasing all primes dividing \(D\) and any subsequently selected primes of product at most \(n^b\), for some fixed \(b>0\). This assertion excludes the \(O_J(L)\) zero-label rows as well.

For fixed \(\ell\), failure after such erasure would produce a nonzero word mod \(\ell\) on the ratio coordinates. Expanding it on the \(Z_i\) has exponent sum zero, hence falls under §1. The erased primes outside \(D\) give a signed \(\ell\)-free representative of size at most \(n^{(\ell-1)b}\); the erased early part gives at most \(\ell^{\omega(D)}=L\) representatives. Union the resultant actual menus by §1, costing \(Ln^{(\ell-1)b}\) true source quartets, not merely a conditional nonprincipal character estimate. Use this first with \(\ell=2\) and a fixed small erasure budget. The prime product of valuation rows with some very large coordinate can be made below half this budget by bounding the aggregate logarithmic size of the known polynomial-height ratios. After those deletions the rank mod 2 still gives one nonzero bounded-entry minor: its absolute value is bounded by a constant depending only on \(J,C\) and the chosen threshold. As in [the original robust integer lattice proof](https://github.com/Su-long-ai/math/blob/31137fddad3be402ea2d3a3cd659f36c0af170fc/notes/original-integral-valuation-saturation.md), this single actual minor pays every prime order beyond its constant bound. Now run the fixed-prime argument only for the finitely many smaller orders, choosing \(b\) so the common absolute bad count is \(Ln^\varepsilon\). This proves the full integral statement without an estimate uniform in growing \(\ell\).

At each \((t,a)\) where the original target triple roster is rich enough choose these real references once before the compared \(E\)'s. Count the original source–target products: the error just proved, multiplied by the **actual** number of target triples and summed, is at most \(Ln^{4+\varepsilon}\), since all those target rows together number at most \(n^4\). Only thin genuine head rosters have their separate old \(O(n^{5+\gamma})\) weight when emptiness or inability to pick the fixed \(J\) references matters. No extra tester multiplicity or \(n^5\) forecast factor is introduced. Arbitrary bounded original per-record weights do not increase this absolute deletion.

The relative valuation code is therefore already rich even on the exact same head/fixed-\(t\) component, independently of any old-prime transfer. This does not give a positive signed lower, a forecast of the late private prime names, or the scalar proof. If a true old signed argument forced a non-diagonal ratio word to be a rational power (or a power off a genuinely small-prime budget) on the original positive mass, this is its exact integer receiver. A character equality at one old prime is not such a hypothesis.

[Exact genuine same-head ratio and fixed-level score-fibre regression](../experiments/check_support_true_e3_ratio_word.py).
