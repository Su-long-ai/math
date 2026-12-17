# An integer-valued angular filter of linear order

17 December 2026 UTC. **A stronger conditional estimate on the true
primitive sum row; the relative lower bound is not proved.**
The [near-midpoint reduction](polylog-friable-energy-midpoint-filter.md)
supplies the input. We replace its determinant filter by a closed
formula. The logarithmic cost falls from \(O(d^2\log k)\) to
\(O(d\log(2k/d))\). More importantly, the exactly normalized error
uses the binomial fluctuation scale \(\sqrt{k(d+1)}\), not \(k\);
the coefficient cost disappears from the angular estimate itself.

## 1. The polynomial and its exact normalization

Take integers \(0\le d\le k\), \(k\ge1\), and put
\[
 w_q=\binom{2k}{k+q},\qquad
 L_d=\operatorname{lcm}_{0\le j\le d}\binom dj,\qquad
 R(u)=\prod_{l=0}^d(u-l).
\]
Use the usual polynomial binomial coefficient for arbitrary upper
argument. Define
\[
 P(q)=\sum_{j=0}^d
 \frac{L_d}{\binom dj}
 \binom{k+q}{d-j}\binom{k-q}j
 \binom{q+j}j\binom{d-j-q}{d-j}.                             \tag{1}
\]
This is even by reflection, of degree at most \(2d\),
integer-valued on every integer (including negative inputs),
and \(P(0)>0\). Its coefficients need not be integers.
We have
\[
 \begin{aligned}
  \max_{|q|\le k,\ q\in\mathbb Z}|P(q)|
         &\le C_{k,d}=\exp\big(O(d\log(2k/d))\big),\\
 \sum_{q=1}^k w_q P(q)q^j&=0\qquad(1\le j\le d),\\
 \Lambda:=\sum_{q=-k}^k w_qP(q)
         &=L_d\binom{2k}d\,2^{2k-d}.
 \end{aligned}                                               \tag{2}
\]
Use \(C_{k,0}=1\). Indeed \(L_d\mid\operatorname{lcm}(1,\ldots,d+1)\):
Legendre's formula bounds the \(p\)-valuation of any \(\binom dj\)
by the number of powers of \(p\) at most \(d\). Thus
\(\log L_d=O(d)\) by Chebyshev. At integer \(|q|\le k\) each
binomial in (1) has absolute value at most \((3ek/r)^r\)
for its lower index \(r>0\), using the negative-index identity
when needed. The four lower indices sum to \(2d\), giving the
first estimate.

For the identities put
\[
 \begin{split}
 C(u)&=\binom{2k-d}{k-d+u} R(u),\qquad
 K=\frac{L_d(2k)!}{d!^2(2k-d)!},\\
 A(z)&=\sum_{q=1}^k w_qP(q)z^q .
 \end{split}
\]
Here an integer lower index outside the natural support gives zero.
Direct cancellation in (1), using
\(R(q+j)/q=(-1)^{d-j}j!(d-j)!\binom{q+j}j\binom{d-j-q}{d-j}\),
gives
\[
       q w_qP(q)=K\sum_{j=0}^d(-1)^{d-j}\binom dj C(q+j).
\]
The crucial buffer \(C(1)=\cdots=C(d)=0\) now gives
\[
       z A'(z)=K(z^{-1}-1)^d \sum_{u>d} C(u)z^u .             \tag{3}
\]
This is a polynomial identity even at zero after cancellation.
It proves the positive half moments in (2) by differentiation
at 1. Also
\[
 \sum_{j=0}^d\frac{(-1)^{d-j}\binom dj}{u-j}=\frac{d!}{R(u)}
                    \quad(u>d)
\]
by partial fractions. Dividing the difference formula by \(q\)
and summing over \(q\ge1\) therefore gives
\[
 A(1)=K d!\sum_{u>d}\binom{2k-d}{k-d+u}.
\]
At zero (1) gives \(w_0P(0)=K d!\sum_{u=0}^d\binom{2k-d}{k-d+u}\).
By symmetry around \(u=d/2\), their combination
\(2A(1)+w_0P(0)=K d!\,2^{2k-d}\) proves the normalization.
These formulas also include \(d=0\) and \(d=k\).

## 2. A normalized angular tail

Let \(U\) be \({\rm Bin}(2k-d,1/2)-(k-d)\), with mean \(d/2\).
By (3), for real \(t\),
\[
 \frac{1}{\Lambda}\frac{d}{dt} A(e^t)
   =(e^{-t}-1)^d
        \mathbb E\left[{\bf1}_{U>d} R(U)e^{tU}/d!\right].      \tag{4}
\]
Consequently for \(|t|\le w\le1\) and an absolute \(C\),
\[
 \boxed{\displaystyle
       \frac{|A(e^t)-A(1)|}{\Lambda}
       \le \exp(Ckw^2)
                \left(Cw\sqrt{\frac{k}{d+1}}\right)^{d+1}.}   \tag{5}
\]
Indeed \(0<U\le2|U-d/2|\) on \(U>d\).
For \(Z=U-d/2\), the binomial generating function gives
\(\mathbb E e^{sZ}\le e^{ks^2/4}\) from
\(\cosh(s/2)\le e^{s^2/8}\). Chernoff's inequality and integration
of the resulting Gaussian tail give
\((\mathbb E|Z|^{2r})^{1/(2r)}\ll\sqrt{kr}\) for integers
\(r\ge1\). Apply Cauchy–Schwarz in (4) with \(r=d+1\),
using \(R(U)\le U^r\) on its indicated support and
\(\mathbb E e^{4w|Z|}\le2e^{4kw^2}\). Integrate
\(|e^{-t}-1|^d\le(e|t|)^d\) over the interval from zero to \(t\).
The resulting factorial is \((d+1)!\), proving (5).

## 3. Retaining the full integer snap for an integer-valued polynomial

Let \(x_i+y_i=h,\ (x_i,y_i)=1\), \(X_i=x_i^k,\ Y_i=y_i^k\),
\(z_i=-x_i/y_i\), and \(|\log(x_i/y_i)|\le w\le1\).
Take the two Laurent halves
\[
 F_-(Z)=\sum_{q=-k}^{-1}(-1)^q w_q P(q)Z^q,\qquad
 F_+(Z)=\sum_{q=0}^{k}(-1)^q w_q P(q)Z^q.
\]
Then \(F_-(z_i)+F_+(z_i)\equiv0\bmod h^{2k-2d}\).
It is unnecessary to clear a factorial denominator of \(P\).
Expand \(z_i^q=(1-h/y_i)^q\) through order \(2k-2d-1\)
at the primes of \(h\), allowing negative \(q\).
All the binomial coefficients are integral. At each retained
order \(j\), the alternating sum is zero because
\(P(q)\binom qj\) has degree \(<2k\), and this is a difference
of order \(2k\) over the full interval. The omitted terms are
multiples of \(h^{2k-2d}\) locally. The assertion is vacuous
when \(d=k\).

Suppose \(a_i=X_i u_i,\ b_i=Y_i v_i\) with \(u_i,v_i\) integers,
\[
 \begin{gathered}
 \sum_i a_i=\sum_i b_i=b_0,\qquad
 |u_i|\le B Y_i,\quad |v_i|\le B X_i,\\
 \sum_i (a_i-b_i) F_-(z_i)\equiv0\bmod h^{2k-2d},\qquad
 N B C_{k,d} h^{2d}<1 .
 \end{gathered}
\]
The integer \(\sum_i(a_i F_-(z_i)+b_i F_+(z_i))\) is divisible
by \(h^{2k-2d}\) and has absolute value at most
\(N B C_{k,d} h^{2k}\), using
\((x_i y_i)^k\sum_q w_q (x_i/y_i)^q=h^{2k}\). Hence it is zero.
On the real line the two halves are
\(A(e^{-t_i})\) and \(w_0P(0)+A(e^{t_i})\), respectively, with
\(t_i=\log(x_i/y_i)\). Therefore, for \(H=\sum_i(|a_i|+|b_i|)\),
\[
   |b_0|\le H\exp(Ckw^2)
                \left(Cw\sqrt{\frac{k}{d+1}}\right)^{d+1}.   \tag{6}
\]

For example on a fixed bank with \(B=e^{-\eta k}\), choose
\(0<\rho<1\) small enough that
\(2\rho\log h+C_1\rho\log(2/\rho)<\eta\), with \(C_1\) large
enough for (2), and set \(d=\lfloor\rho k\rfloor\).
This works as \(k\to\infty\) and gives exponential relative
smallness if \(w\) is less than a sufficiently small absolute
constant times \(\sqrt\rho\). In contrast, the quadratic filter
cost in the earlier estimate could not afford this linear order.
For the growing-row regime \(k=\lfloor\log h\rfloor\),
\(g=\gamma k/\sqrt{\log h}\), \(B=h^{-g}\) and \(d=\lfloor g/4\rfloor\),
the snap and the prior power-scale angular saving both hold.

It is essential not to infer a contradiction by freely decreasing
\(\eta\) in the [designated-coordinate theorem](polylog-friable-energy-designated-coordinate.md):
that also decreases the available \(\rho\), and the nonzero lower
bound there still loses the variation of the products \(x_i y_i\).
No relative lower bound matching (6) is established.

[Exact finite replay](../experiments/polylog_friable_binomial_filter.py)
checks all the formulas, including the normalized derivative and
the integral congruence at composite sums.
