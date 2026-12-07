# Repeated physical slopes on the actual ordinary-moment quadric

**Unrestricted scalar eighth moment OPEN.** The [two-recut mixed degree four rigidity](https://github.com/Su-long-ai/math/blob/de19e5767a2f0bddcc8df970a9003bf69ebc2573/notes/support-bilateral-mixed-quartic-recut.md) leaves a supplied quadric with top in the span of ordinary first/second moments. The repeated-slope part of that remaining physical carrier has an actual divisor price, not just a bounded field degree.

Use signed actual slots \(a,b,c,d\in A\cup(-A)\), \(h=a+b+c+d\), fixed \(\sum f(a_i)=C\ne0\), \(f(z)=z^3+\kappa z\). The second raw moment is \(\sum\epsilon_i a_i^2\) with the signs of the original physical slots (two of each), not the sum of squares of the signed values. Take a specified quadratic equation with bounded polynomial-height rational coefficients
\[
 \lambda\sum_i\epsilon_i a_i^2+\mu h^2+
       \alpha_a a+\alpha_b b+\alpha_c c+\alpha_d d+\beta=0.           \tag{1}
\]
Suppose \(\alpha_b=\alpha_c\). If \(\lambda=0,\ \mu\ne0\), no further condition on these slots is needed. If \(\lambda\ne0\), suppose the two repeated slots have opposite second-moment signs, \(\epsilon_b=-\epsilon_c\) (then also \(\epsilon_a=-\epsilon_d\)). Both cases give at most \(L n\) true rows per supplied \(C\) and quadric, without supplying the other roots or a late name. The all-distinct case and the same-sign-only repeat when \(\lambda\ne0\) are not claimed paid.

## 1. Exact ordinary divisor

Let \(s=h-a\), and \(\ell=b+c\), so \(d=s-\ell\). For nonzero actual \(\ell\) the cubic identity gives
\[
       \ell\mid f(b)+f(c)\quad\Longrightarrow\quad
       \ell\mid G_a(h):=C-f(a)-f(h-a).
\]
The cubic \(G_a(h)\) is irreducible over \(\mathbb Q(a)\): a rational root would give \(f(R(a))=f(-a)+C\), and comparison of poles, leading coefficient and quadratic coefficient makes \(R(a)=-a\), contradicting \(C\ne0\).

If \(\lambda\ne0\), reduction of (1) at the exact integer \(\ell\) gives, after clearing the fixed denominators,
\[
 \ell\mid P_a(h),\qquad
 P_a(h)=\lambda\epsilon_a(a^2-(h-a)^2)+\mu h^2+
                       \alpha_a a+\alpha_d(h-a)+\beta.              \tag{2}
\]
Indeed \(b^2-c^2=\ell(b-c)\), the repeated linear term is \(\alpha_b\ell\), and \(d\equiv h-a\bmod\ell\). The \(h\) coefficient \(2\lambda\epsilon_a a+\alpha_d\) is nonconstant, so \(P_a\not\equiv0\) over \(\mathbb Q(a)\). Its degree is at most two. Therefore the integer resultant of \(G_a\) and the cleared \(P_a\) is nonzero, with bounded degree and coefficient height. The integral resultant identity gives \(|\ell|\) among its actual divisors, at most \(L\) possibilities per physical \(a\) outside boundedly many exceptions. This still works when the leading \(h^2\) coefficient cancels or when \(P_a\) is a nonzero constant at a particular permissible \(a\).

For each fixed nonzero \(\ell\) and \(a\), (1) determines \(b-c\) as a polynomial in \(h\) of degree at most two, divided by the fixed nonzero \(\lambda\epsilon_b\ell\). Apply the actual exact equality
\[
    f(d)+\ell\bigl(\ell^2+3(b-c)^2+4\kappa\bigr)/4=C-f(a),
                    \qquad d=h-a-\ell .
\]
If the numerator for \(b-c\) has degree two, the equation has nonzero degree-four term from its square, since \(\ell\ne0\); otherwise it has nonzero degree-three term from \(f(d)\). At most four \(h\), and each fixes \(b,c,d\).

## 2. Pure square of the ordinary first moment

Now let \(\lambda=0,\ \mu\ne0\). If \(\alpha_d\ne\alpha_b\), (1) solves \(d=D_a(h)\) as a genuine quadratic in \(h\) for fixed \(a\). The genuine integer \(\ell=h-a-D_a(h)\) is then a quadratic value. Clearing its fixed denominator gives the second polynomial \(P_a(h)\) for the divisor method above. A nonzero \(\ell\) is again a divisor of the nonzero resultant, and each \((a,\ell)\) gives at most two \(h\) from this quadratic. The sum and score of \(b,c\) determine them up to order. 

If \(\alpha_d=\alpha_b\), fixing \(a\) makes (1) a genuine quadratic equation for \(h\), so there are at most two possible \(s=h-a\). These give
\[
        (b+c)(b+d)(c+d)
              =\bigl(s^3+\kappa s-C+f(a)\bigr)/3.
\]
For nonzero product, factorization in integers gives \(L\) triples of pair sums, each fixing the three actual roots. If the product vanishes, one of the same three pairs cancels. Its complement has nonzero actual binary score \(C\) and costs \(L\) possible ordered pairs. The cancelling pair has at most \(2n\) choices. This is \(Ln\) for the whole zero-product branch, not \(Ln\) for each \(a\).

In both sections the isolated \(\ell=0\) alternatives similarly cost \(Ln\) globally at fixed \(C\) because \(b=-c\) and \(f(a)+f(d)=C\). An exceptional physical \(a\) from the resultant costs \(Ln\) by choosing the other true head \(d\) (at most \(2n\) options), then using its genuine binary score to read \(b,c\). The zero binary score occurs for only boundedly many \(d\) with \(f(d)=C-f(a)\); any additional non-antipodal zero-sum solutions satisfy a fixed quadratic norm \(b^2-bc+c^2=-\kappa\) and are already \(L\). For a nonzero binary sum, writing \(f(b)+f(c)=(b+c)(b^2-bc+c^2+\kappa)\) gives the claimed uniform divisor bound, and any specified nonzero physical \(b+c\) and score fixes \(b,c\) up to order.

The chosen early complementary head and ordinary chord sum are physical; this argument never treats a root produced only after seeing the two rows as an early observation. Summing \(Ln\) per supplied surface and exact \(C\) with the original opposite row weight gives \(LJ n^5\) for at most \(J\) such surfaces per \(C\). In the opposite-sign case \(\ell\) is itself a true ordinary chord difference, so the original [positive early adaptive gap price](https://github.com/Su-long-ai/math/blob/53e3345d4511c3e158e54ee54c432178e96e7e57/notes/support-positive-raw-gap-and-opposite-head-menus.md) is also available (constant exceptional-head branches paid separately). None of this assumes the original excess supplies these repeats.

## 3. Exact physical regressions

The [companion regression](https://github.com/Su-long-ai/math/blob/73e0ad951d648dae7f5f66a88bb2d34107976595/experiments/check_support_repeated_ordinary_quadric.py) uses a two-repeat pure-square and a three-repeat pure-square on the true \(C=176\) row \((a,b,c,d)=(9,-7,-6,2)\); and a genuine mixed ordinary-moment quadric with the repeated slots of opposite signs, \(C=448\), \((10,-7,2,-6)\). It evaluates the actual resultants on the true early head, checks the nonzero ordinary factor at the physical row, reconstructs the completion using the very same \(C,\ell\) and verifies nonvanishing primes are not needed. The all-distinct fixture in the recut note is unaffected.
