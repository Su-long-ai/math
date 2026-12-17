# Product-indexed quadratic phases on the full equality stock

17 December 2026 UTC. **Centered moments and a polynomial sampling
estimate. Not an upper for the mean.** This uses the
[separated quadratic identity](polylog-friable-energy-signed-chirp.md)
and, only for Sections 3–4, the
[real polynomial theorem](polylog-friable-energy-polynomial-restriction.md).
The stocks in the centered estimates need not be smooth or disjoint.

## 1. A single angle with the square-root inventory bound

For any \(S\subseteq[1,T]\cap\mathbb Z\), \(N=|S|\), put
\[
 n=zw,\quad s=z-w,\quad D=x-y-s,\quad U=x+y,
 \qquad E=\#\{(x,y,z,w)\in S^4:D=0\}.
\]
Let \(A(n),B(n)\) be real modulo one. With \(e(t)=\exp(2\pi i t)\)
and \(F_u(t)=\sum_{x\in S}e(ux^2+tx)\), write
\[
 \begin{split}
 H(A,B)&=\sum_{S^4} e\big(D[U A(n)+B(n)]\big)\\
 &=\sum_{z,w\in S}e(-sB(n)) F_{A(n)}(B(n)-sA(n))
                      \overline{F_{A(n)}(B(n)+sA(n))}.
 \end{split}                                                   \tag{1}
\]
The stock includes \(z=w\) and \(x=y\). For arbitrary fixed
\(A_0,B\), average only over \(A(n)=A_0(n)+t n\). Then
\[
 \int_{\mathbb T}H\,dt=E,\qquad
 \int_{\mathbb T}|H-E|^2\,dt\le T^{o(1)}(N^4-E).                \tag{2}
\]
Indeed a nonzero frequency is \(D U z w\). Its divisor allocations
give \(D,U,z,w\) up to \(T^{o(1)}\) possibilities, including the
sign of \(D\). Now \(x-y=D+z-w\) recovers both \(x,y\).
The zero frequency is exactly the desired equality since
\(U,z,w>0\). Apply Parseval and Cauchy on each nonzero fibre.
In particular the centered RMS is \(\le T^{o(1)}N^2\), not
\(T^{o(1)}N\sqrt E\). The same proof allows arbitrary fixed
word weights, replacing \(E\) by the weighted equality sum and
\(N^4-E\) by the sum of squared moduli on the false words.

## 2. Arbitrary fixed centered moments on separated chirps

Fix an integer \(k\ge1\). Now use
\[
 A(n)=A_0(n)+\sum_{j=0}^{2k-1}a_j n^j
\]
with \(2k\) independent Haar angles; \(B\) and \(A_0\) are
still arbitrary fixed functions. Then
\[
 \boxed{\displaystyle
       \int |H-E|^{2k}\,d\mathbf a\le T^{o(1)}N^{4k}.}           \tag{3}
\]
It suffices to count resonances of \(2k\) false words,
with \(k\) signs of each kind. Partition the positions by the
**integer product** \(n\). Orthogonality gives
\(\sum_i\epsilon_i D_i U_i n_i^j=0\) for every \(0\le j<2k\).
By Vandermonde on the distinct products, each block separately
satisfies \(\sum_{i\ {\rm in\ block}}\epsilon_iD_iU_i=0\).

There are no singleton blocks. A block of size \(m\) has at most
\(N^2\) choices of its common product and \(T^{o(1)}\) choices
of all its ordered factor pairs \(z_i,w_i\), since \(m\) is fixed.
Choose \(x_i,y_i\) arbitrarily in the first \(m-1\) positions at
cost \(N^{2m-2}\). The required final \(D_iU_i\) is fixed;
zero gives no false completion, and a nonzero value has
divisor-many possibilities for the ordered pair as in (2).
The block therefore costs at most \(T^{o(1)}N^{2m}\).
Multiply and sum over the bounded number of partitions.
The argument also proves (3) for fixed word weights of modulus
at most one, with the matching weighted mean.

Only one real parameter is necessary if high degree and a large
integer coefficient are allowed: set \(a_j=t L^j\) with an
integer \(L>1+8kT^{4k}\). In a \(2k\)-term resonance each signed
coefficient of \(L^j\) has magnitude at most \(8kT^{4k}\).
Reduce modulo \(L\), divide and repeat. Thus (3) holds on this
particular line too; no general restriction of a torus estimate
to a line has been used.

For \(N\le T^{1/3+o(1)}\) and \(E\ge T^{3/4-o(1)}\), the fraction
on which \(\Re H<E/2\) is at most \(T^{-k/6+o(1)}\).
Equation (2) alone gives \(T^{-1/6+o(1)}\).
The family in (3) depends on \(k\); there is no growing-order
claim. The exponent \(N^{4k}\) cannot in general be decreased:
with \(B=A_0=0\) all \(N^4-E\) false words contribute positively
to the diagonal of the second moment; use monotonicity of norms.

## 3. A polynomial sampling transfer

For this and the next section take \(S\) to be **all** positive
\(y\)-smooth integers up to \(T\), \(y\le C(\log T)^b\), with
\(b>1,\ C>0\) fixed and \(\alpha=1-1/b\).
Write \(Q_M(t)=\min_{q\ge1}(q+M\|qt\|)\) over integer \(q\).
We use the pointwise polynomial estimate (1) of the linked
[polynomial theorem](polylog-friable-energy-polynomial-restriction.md#1-the-smooth-polynomial-theorem)
as input.

For fixed \(d,\lambda>0\), integer \(r\ge0\), \(M=T^d\), and
\(P(z)=\sum_{j=0}^r c_j z^j\), there exists \(\kappa>0\)
depending only on the fixed exponents and degree such that
\[
 \sum_{z\in S}Q_M(P(z))^{-\lambda}
 \le T^{\alpha+o(1)}
               \left(\prod_{j=0}^r Q_{M T^j}(c_j)\right)^{-\kappa}.
                                                                    \tag{4}
\]
All coefficients are arbitrary real numbers. Here is a proof
including the case where the angular resolution \(1/M\) is
coarser than \(1/T\).

First fix \(j\ge1\), \(V=T^j\), \(\gamma=c_j\), \(R=Q_{MV}(\gamma)\).
For any arc of length \(1/V\), the number of integers
\(|t|\le M\) with \(t\gamma\) in the arc is
\[
                       \ll 1+M/V+M/R.                            \tag{5}
\]
Indeed take a reduced Dirichlet approximation \(l/q\) with
\(q\ll M,\ |\gamma-l/q|\ll1/(qM)\). There are \(O(1+q/V)\)
possible residue classes modulo \(q\). In each class the drift
over the whole range is \(O(1/q)\), and the hits occupy
\(O(1)\) runs of at most
\(O(1+M/(q+MV|q\gamma-l|))\) terms each: intersect the trivial
length \(O(1+M/q)\) with the spacing bound
\(O(1+1/(V|q\gamma-l|))\), omitting the latter for zero drift.
Multiply out, using \(q\ll M\) and \(q+MV|q\gamma-l|\ge R\).

The set \(Q_V(\theta)\le Z\) lies in \(O(Z^2)\) arcs of length
\(1/V\) by summing the lengths \(2Z/(qV)\) around the \(q\)
fractions with denominator \(q\le Z\). Thus for each \(\eta>0\),
\[
 \frac1M\sum_{|t|\le M}Q_V(t\gamma)^{-\eta}
        \ll Z^2(1/M+1/V+1/R)+Z^{-\eta}
        \ll R^{-\eta'}
\]
for some fixed \(\eta'>0\). Indeed \(R\ll\sqrt{MV}\), so
\(1/M+1/V+1/R\ll R^{-\rho}\) for
\(\rho=\min(1,2d/(d+j),2j/(d+j))\); take \(Z=R^{\rho/4}\).

Majorize an arc of length \(1/M\) by a constant times a translated
Fejér kernel of order \(\lfloor M/2\rfloor\) divided by its order.
Its Fourier coefficients are \(O(1/M)\) on \(|t|\le M\).
The number of \(z\in S\) with \(P(z)\) in any such arc is at most
\[
 \ll M^{-1}\sum_{|t|\le M}\left|\sum_{z\in S}e(tP(z))\right|
 \le T^{\alpha+o(1)}R^{-\eta'}
\]
by the pointwise polynomial theorem and the preceding estimate.
Covering \(Q_M(P(z))\le Z\) by \(O(Z^2)\) such arcs, and taking
\(Z=R^{\eta'/4}\), proves a fixed saving in each individual
\(R_j=Q_{MT^j}(c_j)\), \(j\ge1\), in (4). A geometric mean gives
a saving \(W^{-\sigma}\) with \(W=\prod_{j=1}^r R_j\).

Finally, multiplying the individual approximating denominators gives
\(R_0\le Q_M(P(z))\,W\), since \(z^j\le T^j\).
So the left side of (4) is also
\(\le T^{\alpha+o(1)}W^\lambda R_0^{-\lambda}\).
Interpolate with a sufficiently small positive weight on this
last bound to retain a power of \(W^{-1}\). For \(r=0\) the
claim is immediate.

## 4. Sharp high moments of the same family

Let \(A(n)=\sum_{j=0}^r a_jn^j,\ B(n)=\sum_{j=0}^r b_jn^j\).
For some \(c_r>0\) one has
\[
 \begin{split}
 |H(A,B)|&\le T^{4\alpha+o(1)}
   \left(\prod_{j=0}^r Q_{T^{2+2j}}(a_j)
                          Q_{T^{1+2j}}(b_j)\right)^{-c_r},\\
 \int |H|^p\,d\mathbf a\,d\mathbf b
 &\le T^{4p\alpha-(r+1)(2r+3)+o(1)}
                            \qquad(p\ge 2/c_r\ \text{fixed}).    \tag{6}
 \end{split}
\]
Indeed in (1) the two quadratic factors share \(A(n)\). Their
linear coefficients are \(B(n)\pm sA(n)\), and
\[
 Q_T(B(n))\le 2Q_T(B(n)-sA(n))Q_T(B(n)+sA(n))
\]
by adding approximations and doubling the denominator.
The polynomial theorem therefore bounds the product by
\(T^{2\alpha+o(1)}(Q_{T^2}(A(n)) Q_T(B(n)))^{-\lambda}\)
for some fixed \(\lambda>0\) (decrease the decay exponent if
needed). Apply Cauchy in \(z,w\), then bound the two positive
sums separately by (4) at stock height \(T^2\): each product
\(n=zw\) is smooth with multiplicity \(T^{o(1)}\), and the two
values of \(d\) at that height are \(1,1/2\).
This enlargement is only for positive majorants.

The bound \(\operatorname{meas}\{Q_M\le Z\}\ll Z^2/M\) and
dyadic summation in each independent angle give (6). Their
resolution exponents sum to
\(\sum_{j=0}^r(2+2j+1+2j)=(r+1)(2r+3)\).
One can also integrate any subfamily with the remaining angles
fixed, subtracting just the corresponding resolution exponents.
At the full cutoff \(y=(\log T)^b\), the full moment exponent
is sharp: \(N=T^{\alpha+o(1)}\), and every word has positive
real part bounded below by a constant when all coordinates lie
within sufficiently small fixed multiples of the indicated
inverse resolutions about zero.

The upper bounds in (6) also apply to the **frozen even dyadic
stock** at \(b=3/2\). For \(T\) large, divide the even roots by
two and subtract the two complete smooth sums up to \(T/2\)
and \(T/4\). The linear and quadratic frequencies are multiplied
by \(2\) and \(4\) respectively, at comparable resolutions.
For fixed \(m\ge1\) integral and \(c>0\) constant,
\(Q_M(t)\ll_{c,m} Q_{cM}(mt)\) by using the denominator \(mq\).
The positive \(z,w\) majorants may still be enlarged as before.

For example \(r=1\) gives a high-moment cost of \(10\), while
\(r=2k-1\) gives \(2k(4k+1)\) together with (3). These estimates
control different moment ranges. With \(b=3/2\), (6) would
beat the target for the mean at an order
\(p<12(r+1)(2r+3)/7\), **not** supplied by this argument.
The low centered moments deliberately remove that mean.
An independent signed estimate for the actual smooth stock
is still needed.

[Exact finite replay](../experiments/polylog_friable_product_chirp.py)
checks the divisor decoder, chirp expansion, grouped resonance
and integer packing, and the rational-height arithmetic.
It is not a verification of the asymptotic energy target.
