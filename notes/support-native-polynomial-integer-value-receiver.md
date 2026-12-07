# A one-variable integer-value receiver for high-degree native critical forecasts

**Unrestricted scalar eighth moment OPEN.** This is an unconditional exact supplement to the [least-counterexample denominator receiver](https://github.com/Su-long-ai/math/blob/27a5323a/checkpoints/original-uniform-general-cubic-critical-denominator-descent.md), not a use of minimality. It prices sufficiently high-degree source-adaptive polynomial forecasts for the literal integer critical quartic \(K\) without controlling its individual prime factors. It does not say such forecasts are supplied.

For a genuine source and target at the same exact nonzero signed level \(t\), set \(f(z)=z^3+\kappa z\),
\[
 G=f(a)-f(c),\quad s=a+b-c-d,\quad q=a^2+b^2-c^2-d^2,\quad
 K=3q^2+s^4+4\kappa s^2-4ts=12(a-c)(a-d)(b-c)(b-d).
\]
Treat the standard noninjective and zero binary score diagonals separately; all uses below are on genuine private rows and polynomial-height fixed-degree rational coefficients. Let \(U\) be any valid bound on \(|K|\) on the signed physical substock, such as \(12(2M)^4\) on raw roots of height \(M\). Write \(L=M^{o(1)}\) for fixed degree.

## 1. Combine the actual rational denominator with the archimedean interval

For any rational polynomial \(P=F/H\) of degree \(d\ge1\), use \(F\in\mathbb Z[X]\) and the minimum common denominator \(H\ge1\). For any \(Y\ge1\),
\[
              \#\{x\in\mathbb Z:P(x)\in\mathbb Z,\ |P(x)|\le Y\}
                     \ll_d L(1+Y^{1/d}).                          \tag{1}
\]
In particular the bound is independent of the leading coefficient and of the size of the denominator apart from the subpower divisor factor. Its height restriction is only that \(H\) be polynomial in \(M\).

For each actual \(p^e\Vert H\), the Gauss norm of \(F\) is \(1\) over \(\mathbb Q_p\), by minimality of \(H\). Factor over a finite extension where \(F=b\prod_i(X-\alpha_i)\). The Gauss norm is multiplicative (normalize each factor to unit norm, then reduce the product in the residue field), so
\[
                       v_p(b)+\sum_i\min(0,v_p(\alpha_i))=0 .
\]
For integer \(x\), any root of negative valuation contributes exactly \(v_p(\alpha_i)\) to the value, rather than a spurious nearby root class. Thus if \(p^e\mid F(x)\), at least one integral-valued algebraic root has \(v_p(x-\alpha_i)\ge e/d\). Integer inputs attached to the same algebraic root then agree modulo \(p^{\lceil e/d\rceil}\). Therefore all solutions occupy at most \(d\) classes at that pitch, **even if the leading coefficient is not a unit or there are repeated roots**. Combining the actual primes, they occupy at most \(d^{\omega(H)}=L\) residue classes of a single pitch at least \(H^{1/d}\).

Over \(\mathbb C\), \(|F(x)|\le HY\) puts \(x\) within \((HY)^{1/d}\) of one of at most \(d\) complex roots since the integer leading coefficient has size at least one. Project to the real axis to get at most \(d\) intervals of length \(O((HY)^{1/d})\). These real intervals and the actual common pitch prove (1). The cancellation of the \(H^{1/d}\) terms is essential; bounding roots only modulo the radical of \(H\) does not give it.

## 2. Literal payoff on the original positive weights

If an early test \(K=P(G)\) is chosen separately after each full actual opposite quartet, then (1) gives \(L(1+U^{1/d})\) possible exact \(G\)'s. A fixed nonzero true \(G\) and exact \(t\) fix both genuine binary scores, each divisor-thin. Thus the original weighted count is
\[
                     W\ll L n^4(1+U^{1/d}).
\]
At the critical height \(M\le n^{2+o(1)}\), a fixed \(d\ge8\) gives \(Ln^5\) (absorb the subpower height drift). A genuine short-cross-span budget can replace \(U\) without recasting the equation. The result does not require a polynomial of fixed degree to vary uniformly over all \(t\)'s or all opposite rows. A constant forecast has the prior fixed moment-plane price, and a rational function with a nonconstant reduced denominator has the [single integrality divisor price](https://github.com/Su-long-ai/math/blob/f58f144a0a52ed4f21376816928705c6f1cfab4a/notes/support-critical-double-recut-rational-terminal.md).

If the forecast is chosen after a **fifth actual head \(a\)**, compose with the literal cubic \(G=f(a)-f(c)\). The degree is now \(3d\), and (1) gives \(L(1+U^{1/(3d)})\) possible actual \(c\)'s per prefix, followed by the same nonzero binary completion. If \(P(0)=0\), use more: divide the actual nonzero integer \(K\) by the **true ordinary gap** \(a-c\) before the price,
\[
   \frac{K}{a-c}
      =Q(a,c)\,(P/G)(f(a)-f(c)),\qquad Q(a,c)=a^2+ac+c^2+\kappa .
\]
This is a polynomial of degree \(3d-1\) in the missing actual \(c\), with integer value of size at most \(O(M^3)\). Thus
\[
            W_{\rm five}\ll L n^5\bigl(1+M^{3/(3d-1)}\bigr).
\]
At the critical height it saves against every fixed excess exponent \(\delta\) with \(6/(3d-1)<\delta\). This is a fifth-head **power-excess** price, not an \(Ln^5\) assertion at every fixed degree. If \(P(0)\ne0\), after clearing its fixed coefficients the true \(a-c\) divides a fixed nonzero evaluation \(F(0)\), so the existing boundary price is stronger. Only unchanged original roots, scores and weights are used in all of these counts.

The [executable regression](https://github.com/Su-long-ai/math/blob/927f6fe6ed91e7c7d06b7b47628c888a684e583f/experiments/check_support_native_polynomial_integer_values.py) exercises repeated prime powers and leading nonunits, and verifies the composed forecast and exact gap division on a genuine eight-distinct-root fixed level with two live boundaries. It is not a high-degree forecast supplier.
