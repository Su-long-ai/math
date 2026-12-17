# Real polynomial minor arcs, sharp high moments and the whole quadratic trace

17 December 2026 UTC. **Partial theorem.** This extends the
[linear-frequency result](polylog-friable-energy-high-restriction.md)
using [simultaneous monomial product decay](polylog-friable-energy-product-monomials.md).
It gives high moments on the actual variables of the
[signed transform](polylog-friable-energy-signed-chirp.md),
not a low moment or a proof of the main energy bound.

## 1. The smooth polynomial theorem

Fix \(B>1,\ C>0\), a nonempty finite set \(J\) of positive integers,
\(d=\max J,\ b=|J|,\ K=\sum_{j\in J}j,\ \alpha=1-1/B\).
Let \(2\le y\le C(\log X)^B\), \(S(X,y)\) be the positive
\(y\)-smooth integers up to \(X\), and put
\[
 F_f(\theta)=\sum_{n\in S(X,y)} f(n)e\left(\sum_{j\in J}\theta_j n^j\right),
 \qquad Q_U(t)=\min_{q\ge1}(q+U\|qt\|),\quad
 Q=\max_{j\in J}Q_{X^j}(\theta_j).
\]
Here \(\theta\in\mathbb T^J\), \(q\) is integral, and tori carry
probability measure. There is a \(c=c(B,J)>0\) such that for every
multiplicative function bounded in modulus by one,
\[
 |F_f(\theta)|\le X^{\alpha+o(1)}Q^{-c},\qquad
 \int |F_f|^p\le X^{p\alpha-K+o(1)} \quad(p\ge2b/c).          \tag{1}
\]
For completely arbitrary coefficients \(a_n\) on \(S(X,y)\),
\[
 \left\|\sum a_n e\left(\sum_{j\in J}\theta_j n^j\right)\right\|_p
       \le X^{\alpha/2-K/p+o(1)}\|a\|_2
                                 \quad(p\ge4b/c).           \tag{2}
\]
These exponents are sharp up to subpower losses at the full cutoff
\(y=(\log X)^B\): take all coefficients 1 on a box
\(\|\theta_j\|\le 1/(10bX^j)\), and use the lower count from distinct
top primes. All moment orders are fixed. No uniformity in \(d\)
or in \(B\downarrow1\) is asserted.

For example, for the polynomial \(un^2+vn\), the large-order
exponent at the original cutoff is \(p/3-3\), even for the
genuine multiplicative twists. Integrating in \(u\) alone,
with **any measurable choice of \(v=v(u)\)**, gives the upper
\(X^{p/3-2+o(1)}\) for \(p\ge2/c\) from the quadratic factor in
(1). This last assertion is about an upper, not orthogonality
of the resulting varying linear phase.

## 2. An initial moment on the full torus

For each fixed \(0<\eta<1\) and all sufficiently large even \(r\)
we first claim the unweighted bound
\[
                     \int|F_1|^r\le X^{r\alpha-K+\eta}.       \tag{3}
\]
Only in this positive even-moment argument do we enlarge the
cutoff to \(C(\log X)^B\); freeze it when changing heights.
The elementary [smooth AP cap](polylog-friable-energy-high-restriction.md#1-near-sharp-even-moments-of-some-fixed-order)
allows at most \(X^{o(1)}M^\alpha\) smooth numbers in any
integer progression of \(M\) indices at the polynomial heights
used below. At every fixed polynomial height the full enlarged
cutoff gives the matching cardinality exponent.

Let \(k\) be the number of factors in the monomial product theorem
with fibre exponent \(\alpha\). Choose \(\tau=1/(4dk)\).
At any macroscopic \(T\le X\), count \(k\)-fold products of smooth
factors up to \(yT^{1/k}\) with weight \(\omega(n)\). The weight
is at least one for every smooth \(n\le T\), by assigning prime
factors in turn to the currently smallest factor. Its total is
\(T^{\alpha+o(1)}\). For every
\[
      T^\tau\le D\le yT^\tau,\quad m_j\mid D^j,\quad
               m=\max m_j\ge T^\rho
\]
with \(\rho>0\) fixed, and primitive numerators on the respective
axes, we have
\[
 \left|\sum_n\omega(n)e\left(\sum_j a_j n^j/m_j\right)\right|
                \le T^{\alpha+o(1)}m^{-\sigma}               \tag{4}
\]
for fixed \(\sigma>0\). In fact every \(m_j\) is smaller than the
factor height, and each factor's probability on a class modulo
\(l\mid m_j\) is at most \(T^{o(1)}l^{-\alpha}\) by the AP cap.
The fixed lower power absorbs the subpower loss in the hypothesis
of the product theorem.

For \(F_T\) the actual unweighted sum at height \(T\), put
\(A_T=\{|F_T|\ge T^{\alpha-\delta}\}\).
On every translate of the product grid with coordinate steps
\(1/D^j\), \(A_T\) contains at most \(T^{2b\rho}\) grid points
for \(\rho=\tau\eta/(8b)\) and sufficiently small fixed
\(\delta>0\). Otherwise greedily retain at least \(T^{b\rho-o(1)}\)
points such that each pair has some reduced difference denominator
at least \(T^\rho\): each removal costs at most
\(\prod_j\sum_{m_j\mid D^j,\,m_j<T^\rho}m_j\le T^{b\rho+o(1)}\).
The vectors
\(\sqrt{\omega(n)}e(-\sum_j\theta_j n^j)\) at the retained points
have off-diagonal Gram entries bounded by (4), and each pairs in
absolute value to at least \(T^{\alpha-\delta}\) with the vector
\(\mathbf1_{S(T,y)}(n)/\sqrt{\omega(n)}\) (zero off the stock).
The Gram row-sum bound gives, for their number \(L\),
\[
              L T^{2\alpha-2\delta}
               \le T^{2\alpha+o(1)}(1+LT^{-\rho\sigma}).
\]
Taking \(2\delta<\min(b\rho,\rho\sigma)\) contradicts this
inequality. Only differences between points of the grid entered
the positive cover.

If (3) fails, choose a maximizing integer height \(T\le X\)
for \(E_r(T)/T^\beta\), where \(E_r(T)=\int|F_T|^r\),
\(\beta=r\alpha-K+\eta/2>0\). The ratio grows at least like a
fixed power of \(X\), so \(T\) is macroscopic.
Mark every smooth \(D\in[T^\tau,yT^\tau]\).
Averaging over the entire \(D^K\)-grid gives the exact projection
\[
 B_D(\theta)=F_{T/D}((D^j\theta_j)_j).
\]
Indeed \(D^j\mid n^j\) is equivalent to \(D\mid n\).
Every smooth root at least \(T^\tau\) has a marked divisor.
All coefficients of the marked pairing are nonnegative after
integration by even orthogonality, whence
\[
              \sum_D\int |F_T|^{r-2}\overline F_T B_D
                                  \ge(1-o(1))E_r(T).
\]
The small-root cost is at most
\(T^{\tau\alpha+o(1)}E_r(T)^{1-1/r}=o(E_r(T))\)
for large \(r\). Off \(A_T\), use
\(\sum_D\|B_D\|_\infty\le T^{\alpha+o(1)}\), giving negligible
cost for \((r-1)\delta>K\). On \(A_T\), grid sparsity and
invariance of \(B_D\) give
\[
              \int_{A_T}|B_D|^r\le T^{2b\rho}D^{-K}E_r(T/D).
\]
Hölder and maximality therefore imply
\[
       \tfrac12\le T^{\tau\alpha+[2b\rho-\tau(K+\beta)]/r+o(1)}
                        =T^{-\tau\eta/(4r)+o(1)},
\]
which proves (3).

## 3. A power-coordinate sampling estimate

Fix \(\eta=\alpha/(16d)\) and one even \(r\ge10\) large enough
for (3). For \(H\) between fixed positive powers of \(X\),
at most \(X\), and \(j\in J\), put \(K_j=Q_{H^{2j}}(t)\).
Every interval modulo one of length \(H^{-j}\) contains
\(a^j t\) for at most
\[
                   X^{o(1)}(H/K_j^{1/j})^\alpha              \tag{5}
\]
smooth \(a\le yH\). By Dirichlet choose reduced \(l/q\)
with \(q\ll H^j,\ t=l/q+\lambda,\ |\lambda|\ll1/(qH^j)\).
The interval condition allows \(O(1+y^j)\) classes of \(a^j\bmod q\).
For one such class, \(a^j\lambda\) lies in one of \(O(1+y^j)\)
real intervals of length \(H^{-j}\), so \(a\) lies in real
intervals of length
\(\ll\min(yH,H^{-1}|\lambda|^{-1/j})\); omit the second term
for \(\lambda=0\).
The power-class fact in Section 1 of the product note restricts
each class to \(X^{o(1)}\) progressions of step at least \(q^{1/j}\).
The number of indices in each is at most
\[
 1+O\left(\min(yH/q^{1/j},\,1/(H|q\lambda|^{1/j}))\right)
             \ll yH/(q+H^{2j}|q\lambda|)^{1/j}
             \le yH/K_j^{1/j}
\]
up to an absolute fixed-degree constant; here
\(q+H^{2j}|q\lambda|\ll H^j\). Apply the smooth AP cap.

For bounded coefficients on the smooth integers \(\le yH\) let
\(G(\theta)=\sum_b v_b e(\sum_j b^j\theta_j)\).
On a product grid of boxes of side \(1/M_j\),
\(M_j=\lceil(yH)^j\rceil\), one has
\[
                    \sum_I\sup_I |G|^r
                           \ll_{r,J} \left(\prod M_j\right)\int |G|^r .
\]
For clarity apply the one-variable inequality
\(\sup_I |P|^2\le 2|I|^{-1}\int_I |P|^2+2|I|\int_I |P'|^2\)
successively to \(P=G^{r/2}\) and its partial derivatives.
After summing the boxes, each mixed derivative in a set of
variables contributes at most a constant times the same bound
by Parseval, since the corresponding degrees are \(O_r(M_j)\).
Even positivity and (3) give \(\int|G|^r\le H^{r\alpha-K+\eta}X^{o(1)}\);
the same \(r\) applies with a changed fixed cutoff multiple at
this height. Sampling at \((a^i t_i)_{i\in J}\), using just
coordinate \(j\) in (5), and applying Hölder gives
\[
 \left|\sum_{a,b} w_a v_b e\left(\sum_{i\in J} t_i(ab)^i\right)\right|
 \le X^{o(1)} H^{2\alpha}
        \left(H^\eta Q_{H^{2j}}(t_j)^{-\alpha/j}\right)^{1/r}. \tag{6}
\]
Both coefficient sequences are arbitrary of modulus at most one
on the indicated shorter stocks.

## 4. Returning to the original sum

Choose \(j\) attaining \(Q\). Initially suppose \(Q\ge X^\kappa\)
with any fixed \(\kappa>0\), so the smaller-scale estimates apply.
Put
\[
          H=\min(Q^2,X^{1/2}Q^{-1/(20d)}),\quad Z=X/H^2.
\]
Here \(Q\ll X^{j/2}\), \(Z\ge Q^{1/(10d)}\), and \(H\) is
macroscopic. Let \(l/q\) attain \(Q=q+X^j|q\theta_j-l|\).
For
\[
     ZQ^{-1/(10d)}\le z\le Z,\qquad (z,q)\le Q^{1/(10d)}
\]
we claim
\[
                          Q_{H^{2j}}(z^j\theta_j)\ge Q^{1/2}. \tag{7}
\]
When \(H=X^{1/2}Q^{-1/(20d)}\) use
\(Q\le Z^j Q_{H^{2j}}(z^j\theta_j)\)
by inserting the integer \(z^j n\) for a candidate \(n\) of
the latter minimum. If \(H=Q^2\), a candidate
\(n+H^{2j}|nz^j\theta_j-a|<Q^{1/2}\) would give
\[
 |nz^j l-qa|\le n z^j Q/X^j + q Q^{1/2}/H^{2j}<1 .
\]
Thus \(q\mid nz^j\), \(n\ge q/(q,z^j)\), and the error term in
that candidate is exactly \((n/q)(z/Z)^j(Q-q)\).
Adding the two terms gives at least \(Q^{1-2j/(10d)}\),
a contradiction.

Discard \(n\le XQ^{-1/(20d)}\) at cost
\(X^{\alpha+o(1)}Q^{-\alpha/(20d)}\). For the rest use the
[exact sorted factorization](polylog-friable-energy-high-restriction.md#4-exact-factorization-and-proof-of-1)
\(n=abz\), with first crossings \(a\ge H,\ ab\ge H^2\).
In particular \(ab\le yH^2\) and \(z\) is in the indicated range.
The roots with excessive \((z,q)\) cost at most
\[
 X^{o(1)}H^{2\alpha}
       \sum_{\substack{g\mid q,\ g>Q^{1/(10d)}\\g\le Z}}(Z/g)^\alpha
                         \le X^{\alpha+o(1)}Q^{-\alpha/(10d)} .
\]
For fixed \(z\) and the two boundary primes, freeze their exponents
in \(a,b\); after stripping those primes the three factors are
pairwise coprime, so the coefficient separates. The crossing and
height conditions on \(ab\) impose an interval of indices of \(b\)
for each \(a\). The finite Fourier expansion in those indices has
a coefficient majorant of sum \(O(\log(2X))\) independent of \(a\),
as in the linked factorization. Thus (6) applies with \(t_i=z^i\theta_i\)
at subpower cost, to the original sum, not an enlarged complex one.
By (7) its factor inside the parentheses is at most
\(Q^{2\eta-\alpha/(2j)}\le Q^{-3\alpha/(8d)}\).
Summing over \(z\) proves (1) pointwise with \(c=\alpha/(4dr)\).
For \(Q<X^\kappa\) the trivial count costs \(X^{c\kappa+o(1)}\);
let \(\kappa\) tend to zero. Constants \(r,c\) are independent
of \(\kappa,C\).

Finally \(\operatorname{meas}\{Q\le U\}\ll_J U^{2b}X^{-K}\)
by the product of the one-dimensional bounds. Dyadic summation
proves the first moment claim in (1). The extension operator
composed with its adjoint is convolution by \(F_1\), so Young
at exponent \(p/2\) proves (2).

## 5. Sharp high moments on both axes of the signed energy transform

Write \(S=S(X,y),\ N=|S|,\ r(s)=\#\{x-y=s:x,y\in S\}\),
and abbreviate \(F_u(t)=\sum_{x\in S}e(ux^2+tx)\).
The signed energy transform is
\[
 C_E(u,v)=\sum_{s\ne0}r(s)e(-vs^2)
               F_u((v-u)s)\overline{F_u((v+u)s)} .
\]
In fact the following upper holds if the factors \(r(s)e(-vs^2)\)
are replaced by **any** weights of modulus \(\le r(s)\), even
depending on \(u,v\), and if each \(F\) is given a bounded
multiplicative twist. For some \(c'>0\) depending only on \(B\),
\[
 \boxed{
 |C_E(u,v)|\le X^{4\alpha+o(1)}
         (Q_{X^2}(u)\,Q_{X^2}(v-u))^{-c'},\qquad
 \int_{\mathbb T^2}|C_E|^p\le X^{4p\alpha-4+o(1)}
                     \quad(p\ge 2/c').}                      \tag{8}
\]
The entire signed transform has two resolution-\(X^{-2}\) axes,
not one at \(X^{-2}\) and one merely at \(X^{-1}\).
For the original coefficients, \(y=(\log X)^B\), both moment
and sup exponents in (8) are attained on a sufficiently small
box \(|u|,|v|\le c_0/X^2\), by positivity of the real parts in
the expanded sum. This is a statement about high moments only.

Indeed for fixed nonzero \(s\) apply the pointwise theorem with
\(J=\{1,2\}\), taking the linear coordinate in one factor and
the quadratic coordinate in the other. It remains to show that,
for all \(w\), writing \(R=Q_{X^2}(w)\),
\[
                \sum_{s\ne0}r(s)Q_X(sw)^{-c}
                              \le X^{2\alpha+o(1)}R^{-c'} .   \tag{9}
\]
Every interval of length \(1/X\) contains \(sw\) for total
\(r(s)\)-weight at most \(X^{2\alpha+o(1)}R^{-\alpha}\).
The argument for (5) with \(j=1,H=X\) works on \([-X,X]\):
it produces \(O(1)\) progressions of \(O(X/R)\) indices,
and for each \(y_0\in S\) the translate \(s+y_0\) still has
the smooth AP cap. Now \(Q_X(sw)\le Z_0\) places \(sw\) in
\(O(Z_0^2)\) intervals of length \(1/X\), by summing over
the possible denominators and numerators. Take \(Z_0=R^{\alpha/4}\)
and bound the other terms by the total pair count times
\(Z_0^{-c}\). This proves (9), e.g. with
\(c'=\min(c,\alpha/2,c\alpha/4)\).
The map \((u,v)\mapsto(u,v-u)\) preserves Haar measure;
separate dyadic summation proves (8).

The same argument at \(B=3/2\) controls **all labels** in
[Section 2 of the signed trace](polylog-friable-energy-signed-chirp.md#2-all-labels-with-one-short-averaging-scale).
For \(0<|s|\le2X\) set
\(b(s)=\sum_{d\mid s,\ d>0,\ d\ {\rm smooth}} d^{.334}\).
The divisor bound and the smooth Rankin sum give
\[
 \sum_s b(s)^{3/2}\le X^{1+o(1)}
           \sum_{d\le 2X,\ d\ {\rm smooth}}d^{.501-1}
                                  \le X^{1+o(1)} .
\]
Thus the total weight on any progression of \(M\) indices is
at most \(X^{2/3+o(1)}M^{1/3}\) by Hölder. The interval argument
for (9) works equally with \(sw+t\) in place of \(sw\), uniformly
in a common real shift \(t\), since the interval center is free.
Use this AP estimate and \(X^{1+o(1)}\) for the total label
weight. This yields
\[
 \sup_{m\ge1}|C_m(u,v)|
    \le X^{5/3+o(1)}
          (Q_{X^2}(u)\,Q_{X^2}(v-u))^{-c'},\qquad
 \int \sup_{m\ge1}|C_m|^p\le X^{5p/3-4+o(1)}
\]
for \(p\ge2/c'\), where \(C_m\) is exactly the common-shift,
\(m\)-averaged transform in the linked section for **the full
signed stock** and the cutoff \(y\le C(\log X)^{3/2}\).
Split the signed roots into positive and negative halves to use
(1), and use \(t=a/m\) before averaging. The same upper holds
for the modulus averages there. An arbitrary substock cannot be
inserted into this pointwise proof by positivity.

At the target \(B=3/2\), the sup exponent in (8) is \(4/3\).
Thus the high-moment theorem does **not** give the desired
\(3/4-\delta\) bound for the signed mean, even with the
[small centered RMS](polylog-friable-energy-signed-chirp.md#4-the-original-energy-and-the-missing-step).
The latter permits a large essentially constant part. A signed
upper that beats that part at the required scale is still missing.

[Finite replay](../experiments/polylog_friable_polynomial_restriction.py)
checks the arithmetic, sampling, marked grid, and two-axis identities.
The asymptotic analytic estimates do not follow from finite tests.
