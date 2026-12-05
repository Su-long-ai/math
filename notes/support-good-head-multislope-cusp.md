# A fixed good signed head can carry linearly many true multi-slope cusp rows

The [bounded-degree four-head reduction](https://github.com/Su-long-ai/math/blob/37da3a2148d024a0267d1ac9c4006d7023204b32/notes/support-four-head-walsh-carriers.md) leaves a real arithmetic occupancy problem. There is a particularly simple obstruction to trying to pay that problem **one fixed signed head at a time**: even with an irreducible local cubic and an absolutely irreducible degree-three slice, two allowed Newton slopes permit \(\asymp n\) original physical rows at one head. This survives the lower gap/cofactor being those of an actual second chord. It is not a counterexample to a bound \(M^\epsilon n\) on the entire carrier, and provides no fixed-power scalar eighth excess.

Work with pure cubes. The classical identity for two as a sum of three polynomial cubes, attributed to Werebrow in [A. Choudhry, Sums of Three Cubes, §2 following (2.12)](https://hrcak.srce.hr/file/497240#page=3), gives directly by expanding
\[
 (6s^3+1)^3-(6s^3-1)^3-(6s^2)^3=2 .
\]
For any positive integer \(s\ge2\), take the original actual quartet in its standard slots to be
\[
 (x,y,u,v)=(1,\ 6s^3-1,\ 6s^2,\ 6s^3+1).
\]
Its exact nonzero level \(x^3-y^3-u^3+v^3\) is **3**. The palette consisting of the one root \(1\) and the three stated roots for each of \(N\) consecutive parameters has exactly \(3N+1\) distinct positive roots, by their different classes \(0,-1,+1\bmod6\) and monotonicity in each class. The actual height is \(\asymp n^3\), and there are \(N\) different genuine rows at the one signed head \(z=x=1\); all four roots in each row are private.

Let \(j=x-y,\ k=u-v,\ g=x^3-y^3\) as usual, and put \(X=J-1\). The actual local cubic is
\[
          h_1(J)=G_1(J)-3=(J-1)^3-2,
\]
which is irreducible over \(\mathbb Q\) by Eisenstein at 2. The **actual** lower gap obeys the degree-three plane equation
\[
           C(J,K)=(K-X+2)^3-6(X-1)^2=0.                      \tag{1}
\]
Indeed \(X-1=-6s^3\), \(k-X+2=6s^2\). This cusp is absolutely irreducible: after an invertible affine change of coordinates it is \(B^3-6A^2=0\), irreducible over \(\mathbb C(A)\) by a root's fractional valuation \(2/3\) at \(A=0\). Its constant coefficient in \(K\) is exactly \(2-X^3=-h_1(J)\), since the quadratic terms cancel. The other three coefficients are \(3(2-X)^2,3(2-X),1\), none divisible by \(h_1\). Thus the genuine coefficient order vector is \((1,0,0,0)\), and the admissible slope set is **exactly \(\{0,1\}\)**. This is not the rational-root exception of the one-head proof, not a chart of the special form \(K^b=c h_1(J)^a\) discarded in the one-slope payment, and not an arbitrary divisor unrelated to a true chord. In particular \(Q(u,v)=u^2+uv+v^2\) is the actual positive cofactor from the stated roots; no congruence surrogate is used.

The cusp can even be part of the slice at \(z=1\) of an irreducible **global** carrier with both distinguished lines and multiple global slopes at both ends. Define
\[
 F(J,K,G)=J\{(3-G)+3(3-J)^2K+3(3-J)K^2+K^3\}
                      +K\bigl(G-G_1(J)\bigr).
\]
At \(G=G_1(J)\), this is \(J C(J,K)\). The global \(F\) is linear in \(G\) with coefficient \(K-J\); on \(K=J\) its part independent of \(G\) equals \(J(3+24J-6J^2)\ne0\). Hence it is primitive and irreducible over \(\mathbb C\). It vanishes identically on \(K=0,G=3\) and \(J=0,G=0\). At the first boundary the constant coefficient in \(K\) is \(J(3-G)\) and all the remaining nonzero coefficients are units at \(G=3\). At the second boundary the constant coefficient in \(J\) is \(KG\) and all remaining coefficients are units at \(G=0\); in particular the coefficient of \(J\) at \(G=0\) is \(3+24K+9K^2+K^3\). Thus the global admissible slope set at each boundary is again \(\{0,1\}\). The global polynomial has fixed coefficients independent of \(N\).

This shows the precise limit: **no** uniform \(M^\epsilon\) count for a fixed signed head and one genuinely multi-slope slice can hold for every \(\epsilon>0\) (take \(\epsilon<1/3\)), even with irreducible \(h_z\), actual lower chord and both global boundary lines. One must use variation across heads or a simultaneous four-head condition to improve the full carrier bound. There is no claim that all four slice components of this fixed carrier remain in the low-degree local multi-slope sector at each physical row. A proof paying \(O_\epsilon(M^\epsilon n)\) total rows can easily accommodate this one-head family.

## Low-degree full polynomial charts are nevertheless confined to divisor-many heads

There is a complementary restriction that uses **both the full actual endpoint polynomials and the fixed exact level**. In pure cubes, let a nonconstant rational polynomial parametrization of the three other signed physical root slots at a fixed signed head \(z\) have all three component degrees at most five. Its exact equality has the form
\[
            A(s)^3+B(s)^3+C(s)^3=c,\qquad c=z^3-t\in\mathbb Z
\]
after absorbing the fixed signs into the three polynomials. Then \(c\) is a **rational cube or twice a rational cube**. This elementary degree restriction does not assert that a polynomial parametrization of the two *gaps* automatically gives polynomial actual lower roots.

Proof: If all three nonconstant polynomials shared the highest degree, their rational leading coefficients would give a nonzero solution to the exponent-three Fermat equation. A sole highest degree also cannot cancel. Thus exactly two share the largest positive degree \(m\), and their leading coefficients are opposite. Write these terms as \(A^3-B^3\) with equal leading coefficients, with the third denoted \(C^3\). If \(A=B\), \(C\) is constant and \(c\) a cube. Otherwise put \(r=A-B\), \(d=\deg r<m\), and \(s_0=\deg C\). Exact leading degrees give
\[
                        d+2m=3s_0,\qquad s_0<m.
\]
In particular \(C\) cannot be constant. For \(m\le5\), the possibilities are only \((m,s_0,d)=(3,2,0),(4,3,1),(5,4,2)\). If \(d=1,2\), at any root \(\alpha\) of \(r\) one has \(C(\alpha)^3=c\). A field of degree at most two cannot contain a cube root of a noncube rational. If \(d=0\), use
\[
 C(s)^3+\tfrac34r(A(s)+B(s))^2=c-\tfrac14r^3.
\]
If the right side is nonzero, this is a nonconstant rational map from \(\mathbb P^1\) to a smooth genus-one curve, impossible by Riemann–Hurwitz in characteristic zero. Thus \(c=r^3/4=2(r/2)^3\). More generally if \(c\) is not a cube and \(r\) is nonconstant, all irreducible factors of \(r\) have degree divisible by three (the root field contains a cube root of \(c\)). Hence \(d\) is divisible by three and so is \(m\). This observation does **not** resolve \(m=6\).

For either coefficient \(d'=1,2\), if \(z^3-d' b^3=t\) with \(b\in\mathbb Q\), then \(b\) is an integer by examining its reduced denominator. There are only \(M^{o(1)}\) allowable heads \(z\) at this fixed nonzero \(t\). For \(d'=1\), factor the actual difference of cubes. For \(d'=2\), in the fixed field \(\mathbb Q(\sqrt[3]2)\) the norm of the algebraic integer \(z-b\sqrt[3]2\) is \(t\). Its ideal divides \((t)\), giving \(M^{o(1)}\) ideal choices; each has only \(O(\log(2M))\) generators in the stated polynomial-height range by the rank-one unit theorem and the bounds on the nonzero conjugates. A fixed head itself has \(M^{o(1)}n\) true rows, so **all** pure-cube rows at such low-degree full polynomial-chart heads can be paid at \(M^{o(1)}n\) globally at the fixed level, irrespective of how many different polynomial charts have been offered. The same holds when fixing any of the other signed heads by swapping chords or signs. Genus-positive lifts, rational charts with poles, and higher polynomials are not paid by this classification.

[Exact regression](../experiments/check_support_good_head_multislope_cusp.js): verifies the common exact nonzero \(t\), true private roots, gap/divisibility, cubic equation, and global carrier over 128 parameters using integer arithmetic.
