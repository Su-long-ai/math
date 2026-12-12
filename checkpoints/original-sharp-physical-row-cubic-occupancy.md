# Uniform true cubic hits in combs of real intervals: the sharp volume exponent across the balanced critical shell

**Status.** Proved occupancy bound and a conditional fifth-scale spectral application. The unrestricted original eighth moment is **open**. This uses actual integer inputs and a single real row pitch, not a random-pitch statement or a change in the input alphabet. The short direction below is a physical *width*, not the cardinality of a highly dilated short coordinate.

Let \(f\) be a fixed real cubic, \(M\ge2,\ Z\ge1\) integers, \(w\ge1\) real, and \(a,D\) arbitrary real numbers. For a constant depending only on \(f,\epsilon\), the number of distinct \(x\in[-M,M]\cap\mathbb Z\) for which
\[
       |f(x)-a-Dz|\le w \qquad (z\in\{0,\ldots,Z-1\})
\]
is at most
\[
 \boxed{\quad M^{o(1)} R,\qquad
 R=\max\{2,\ (Zw)^{1/3},\ Z^{7/12},\ (M Z)^{4/15},\ (M Z^3)^{1/7}\}.\quad}       \tag{1}
\]
Here and below \(M^{o(1)}\) allows \(O_{f,\epsilon}(M^\epsilon)\) for each positive \(\epsilon\). In particular at \(M\le n^{2+o(1)}\), no pitch or translate can capture \(n^{1-o(1)}\) integer inputs if \(Zw\le n^{3-\delta}\) and \(Z\le n^{5/3-\eta}\) for any fixed \(\delta,\eta>0\). More precisely the saving in the exponent of \(n\) is at least
\[
 \min\{\delta/3,\ 1/36+7\eta/12,\ 1/45+4\eta/15,\ 3\eta/7\}-o(1).
\]
For \(Z,w\asymp n^{3/2}\) and \(M\ll n^{9/4}\) this gives the sharp \(O(M^{o(1)}n)\) for every choice of \(a,D\): consecutive touching intervals already attain this order near the origin for a pure cube. It improves the [general fixed-rank quotient argument](original-fixed-rank-cubic-score-prime-quotient.md) on these rank-two boxes of unit short stride. For a large second stride \(b\) and short coefficient length \(Y\), simply enlarging to \(w\asymp 1+|b|Y\) pays for the stride. A power loss in that enlargement is **not** discarded.

## 1. Geometry in one raw shell

We may assume \(R<M\). Reverse the row index if necessary so \(D\ge0\). Count one witnessing \(z\) per input. Inputs of size \(O_f(R)\) are harmless. Reflect either axis and use \(O(\log M)\) shells so the remaining \(x\)'s are in \([N,2N]\), with \(R\le N\le M\) and \(f'(x)\asymp_f N^2,\ f''(x)\asymp_f N\), both positive. If \(Z\le R\), count \(O_f(1+w/N^2)\) inputs per row to get \(O_f(R)\). Otherwise \(w\le R^2\). A zero pitch or a total span \(D Z\ll_f R N^2\) costs \(O_f(R)\) by the first derivative. If \(D\ge N^3/R\), at most \(O_f(R)\) rows meet the shell, each with \(O_f(1)\) inputs. We may therefore take
\[
 X=\min(N,DZ/N^2),\quad K=\min(Z,N^3/D),\quad DK=N^2X,\quad
 R\le X\le N,\quad R\le K\le Z .
\]
All the inputs are in a common interval \(I\) of length \(O_f(X)\); the row indices lie in an interval of length \(O_f(K)\). Always \(Kw\le R^3\).

Break \(I\) into intervals of length \(cX/R\) with a sufficiently small fixed \(c=c(f)>0\). If \(XK\le R^3\), the integer determinant with columns \(1,x,z\) on any three points in one interval has magnitude
\[
 \ll_f (cX/R)\{N(cX/R)^2/D+w/D\}
 \ll_f c^3 XK/R^3+c K w/(R N^2)<1.
\]
Here we subtracted a tangent to \((f(x)-a)/D\); \(X\le N\) was used. Thus each interval lies on one line (or has fewer than three points). On a nonvertical line \(z=\ell(x)\), the sublevel condition \(|f(x)-a-D\ell(x)|\le w\) confines \(x\) to at most two intervals of lengths \(O_f(\sqrt{w/N})\), by a midpoint secant comparison with the lower bound for the second derivative. Vertical lines cost only one \(x\). This proves (1) on this branch if \(w\le N\).

### Wider rows

For \(w>N\) we automatically have \(NK\le R^3\). If \(K\le N X/R^2\), use the preceding lines: on each short sublevel interval the permissible integer \(z\)'s lie in an interval of length
\[
 \ll_f (K/X)\sqrt{w/N}+w/D
 \le \sqrt{K R^3/(N X^2)}+ R^3/(N^2 X)\ll1.
\]
Each \(z\) costs \(O_f(1)\) again. In the remaining case \(K>NX/R^2\), use the ordinary second derivative estimate with \(\lambda=N/D=K/(NX)\) on \(I\) intersected with the shell (see [Heath-Brown, (1), \(k=2\)](https://arxiv.org/pdf/1601.04493#page=1)). With \(H=\max(1,\lfloor X/R\rfloor)\), counting \(\|(f(x)-a)/D\|\le w/D\) costs
\[
 \ll_f X w/D+X/H+X\sqrt{H\lambda}+\lambda^{-1/2}\ll_f R.
\]
For clarity, use a Fejér kernel of order \(H'=\min(H,\lfloor D/(4w)\rfloor)\) when \(w/D\le1/4\), otherwise use the trivial count. The order-\(H'\) kernel is \(\gg H'\) on this arc; sum the second derivative estimates \(O_f(X\sqrt{h\lambda}+1/\sqrt{h\lambda})\) for \(1\le h<H'\), divide by \(H'\), and account for the zero mode. The last display follows from \(Xw/D=Kw/N^2\), \(X\sqrt{H\lambda}\ll\sqrt{NK/R}\), and the present lower bound for \(K\). No irrationality hypothesis on \(D\) is needed.

## 2. Six actual points force a conic on every remaining short arc

Now \(w\le N,\ XK>R^3\). Fix an arc of length \(cX/R\) and translate/scale \(s=(x-x_0)/X\), \(u=(z-z_0)/K\), using \(z_0=(f(x_0)-a)/D\). Then
\[
       u=P(s)+e,\quad |s|\le c/R,\quad |e|\le \Delta=w/(N^2 X)\le R^{-2}.
\]
The coefficients of the degree-three \(P\) are \(O_f(1)\) since \(X\le N\). The integer determinant of \(1,x,z,x^2,xz,z^2\) on any six chosen points is bounded in absolute value by
\[
    O_f\!\left(X^4K^4\left[(c/R)^{15}+(c/R)^{10}\Delta+
                      c\,R^{-7}\Delta^2\right]\right).                 \tag{2}
\]
Indeed the coordinate change contributes \(X^4 K^4\). Expand each normalized column as monomials \(s^i e^j\) with \(j\le2\). Repeated monomials give zero. Six distinct pairs \((i,j)\) with \(\sum j=0\) have \(\sum i\ge15\), and with \(\sum j=1\) have \(\sum i\ge10\). The six smallest possible weights \(i+2j\) are \(0,1,2,2,3,3\). Thus if \(\sum j\ge2\), keep two powers of \(\Delta\) and use \(\Delta\le R^{-2}\) on the rest. At least one \(i\) is positive because \(j\le2\).

The terms without their factors of \(c\) are bounded, respectively, by
\[
 (M Z)^4/R^{15},\qquad M Z^3 R^3/R^{10},\qquad Z^4/R^7,
\]
using \(K w\le R^3,\ w\le N,\ X\le N\). All three are at most one by (1). So (2) is \(<1\) on making \(c\) small. Hence either there are fewer than six points or they lie on an integral conic of height \(M^{O(1)}\): take an integer kernel vector by minors of at most five independent rows. A union of lines costs \(O_f(1)\) by §1.

## 3. Including parabolas, without a blanket conic point estimate

For an irreducible conic with nonsingular quadratic part, clearing denominators after translating to its center gives a nonzero binary quadratic norm of polynomial height in a polynomial-sized box. There are \(M^{o(1)}\) points (including split norms): see the [uniform nonzero norm argument](original-cubic-intensity-prime-square-bessel.md). Explicitly choose a nonzero square coefficient after at most a fixed integral shear and complete the square to get \(U^2-dV^2=m\ne0\). For square \(d\) use divisor counting; otherwise a principal ideal divides \((m)\) in the associated quadratic field, and each such ideal costs at most logarithmically many allowed unit multiples at these heights. Zero right side gives geometric lines.

For a nonsingular parabola the integral points split into \(M^{o(1)}\) families parametrized by integer-valued polynomials of degree at most two in an integer \(k\). Indeed take the primitive integral linear form underlying the rank-one quadratic part as coordinate \(t\), complete it to a unimodular chart \((t,l)\) by Bézout, and solve \(Cl=A t^2+B t+E\) with \(C\ne0\). These coefficients have polynomial height. The congruence modulo \(|C|\) is a union of \(M^{o(1)}\) residue classes with possibly different moduli: complete the square after multiplying by \(4A\), imposing
\((2At+B)^2\equiv B^2-4AE\bmod 4|AC|\).
Solutions to a square congruence modulo a prime power are the union of at most four classes: use the valuation for a zero right side, otherwise remove the even valuation and use the at most four roots of a unit. CRT followed by the linear preimage in \(t\) suffices. This gives the claimed subpower number of classes, including at 2. Parametrize each by \(t=t_0+dk\) and invert the integral chart. In particular the quadratic coefficients of \(x,z\) are half-integers.

In one such family the real \(k\)'s satisfying the short arc, the shell and the row approximation split into \(O_f(1)\) intervals by their bounded degrees. For an interval of length \(L\ge1\) write, after scaling its parameter to \([0,1]\),
\[
 x=x_*+B_1 t+A_1 t^2,\quad z=z_*+B_2 t+A_2 t^2.
\]
A nonzero \(A_i\) has \(|A_i|\ge L^2/2\); at least one is nonzero. We have \(|B_1|,|A_1|\ll_f X/R\) and every nonconstant coefficient of \(f(x)-a-Dz\) is \(O_f(w)\), by interpolation at fixed real points. Put \(\alpha=[X^3]f(X)\ne0,\ G=f''(x_*)/2\asymp_f N,\ J=f'(x_*)\asymp_f N^2\). The fourth, third, and second coefficients give respectively
\[
 |G A_1^2+3\alpha A_1 B_1^2|\ll_f w,\quad
 |2G A_1 B_1+\alpha B_1^3|\ll_f w,\quad
 |J A_1+G B_1^2-D A_2|\ll_f w.                              \tag{3}
\]

* If \(A_1=0\), then \(B_1\ll_f w^{1/3}\) in absolute value and
\[
 |A_2|\ll_f \frac{K w^{2/3}}{N X}+\frac{K w}{N^2 X}
 \ll \frac{K^{7/3}}{R^4}+1\ll1
\]
by \(K w\le R^3,\ N\ge X>R^3/K,\ K\le R^{12/7}\).
* If \(A_2=0\), substitute \(A_1=-G B_1^2/J+O_f(w/N^2)\) into the middle estimate. The coefficient \(\alpha-2G^2/J\) tends to \(-5\alpha\) at infinity, and \(|B_1|\ll_f N\). Thus \(|B_1|^3\ll_f w\), so \(|A_1|\ll_f w^{2/3}/N+w/N^2\ll_f1\).
* If both are nonzero then \(|A_1|\ll_f X^2/(N R^2)+\sqrt{w/N}\) by the first estimate. This suffices for \(X\le R\sqrt N\). Otherwise \(N\ge X>R^2\), giving \(|A_1|\ll_f X^2/(N R^2)+1\). The last estimate gives \(|A_2|\ll_f K X/(N R^2)+K/X+w/D\ll_f1\) since \(K\le R^{12/7}\).

In all cases \(L\ll_f1\), so even a parabola contributes only \(M^{o(1)}\) per arc. This finishes (1). The exponent \(7/12\) in (1) deliberately includes the first parabolic case; simply estimating the six-point determinant would not justify ignoring that case.

## 4. Original eighth-moment consequence with an explicit *conditional* supply

Take integral \(f\), \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(n=|A|\), \(T=\int|F|^8\) on the unit circle. For \(D\ge1\) real, \(H\ge1\) integer, put \(Z=\lceil C_f(1+M^3/D)\rceil,\ w=\max(1,D/H)\), with \(C_f\) sufficiently large. For every real offset \(s\),
\[
        \sum_{j=1}^{H}|F(s+j/D)|^2\ll M^{o(1)}H n R.                  \tag{4}
\]
Majorize the finite sum by twice the triangular weight of radius \(2H\) centered at zero; the resulting Fejér kernel is \(O(H/(1+H^2\|\theta\|^2))\). For fixed \(x\) each arc of length \(1/H\) in \(f(y)/D\bmod1\) contains at most \(M^{o(1)}R\) actual \(y\)'s by (1), using a translate depending on \(x\) and the arc. Summing the inverse-square decay proves (4) without any positivity assumption on the offset phase.

Suppose a genuine dominant band \(V\le |F|\le 2V\) has measure \(\mu>0\) and \(\mu V^8\ge T/M^{o(1)}\). Suppose at least a subpower fraction of this band lies within \(O_f(1/M^3)\) of the above \(H\) frequencies, \(H\le M^{o(1)}\mu M^3\), and the **actual** \(R\) in (1) satisfies \(R\le M^{o(1)}(M^3/H)^{1/3}\). Integrate (4) over the common displacement of size \(O_f(1/M^3)\); overlapping intervals only increase the upper bound. Then \(V^2\le M^{o(1)} n R\), while coverage implies \(H\gg\mu M^3/M^{o(1)}\). Consequently
\[
        T\le M^{o(1)}\mu V^8 \le M^{o(1)}n^3 V^2\le M^{o(1)}n^5.
\]
No near-unit assumption is needed in this implication. At \(M\asymp n^2,\ H=n^{3+\delta},\ D\asymp n^{9/2}\) the displayed condition on \(R\) holds for \(0\le\delta\le1/5\), for example. This is a *real-physical* progression of frequencies, not a free arbitrary numerator permutation of a short segment of a rational grid. It gives neither such a cover for arbitrary sparse inputs nor an estimate on a left-over dispersed band. A pointwise decoder for the secant readings at a different modulus cannot be substituted for that missing supply.
