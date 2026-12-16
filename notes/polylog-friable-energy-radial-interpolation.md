# One-window signed interpolation on the true ratio lattice

16 December 2026 UTC. **Necessary condition, not an energy bound.**
This removes the balanced bracket space and both complementary
caps from a sufficient construction. There is no fixed origin
required for the window. The interpolation conditions can use
only the **prime records and the layer number**, not the individual
book multiplicities. A quantitative obstruction remains to finding
the requisite small signed rule.

## 1. A finite inequality

Let \(h\ge2\) be an integer, and let \(p\) range over a finite set
of primes prime to \(h\). Consider any finite collection of records
\[
       (v,n),\quad v\in\mathbb Z^d,\quad 0\le n\le r,\quad
       z_v=\prod_p p^{v_p},\qquad r\ge1 .
\]
Here \(n\) is integral. Suppose the \(z_v\) all have a **common**
residue modulo \(h\), and for some real \(b,g\), \(0<|g|\le C\),
\(0<\eta\le1\),
\[
           |\log z_v-b-gn|\le |g|\eta .                       \tag{1}
\]
Let integers \(c_{v,n}\) kill every polynomial moment in
\((v,n)\) of total degree \(<r\). Drop zero entries. Define
\[
 \begin{split}
 C_n&=\sum_v c_{v,n},\qquad H=\sum_{v,n}|c_{v,n}|,\qquad
 M=\max_{v,n}(1,n,\|v\|_\infty),\\
 T&=\sum_{v,n}|c_{v,n}D z_v|,\qquad
 t=\max(0,\lceil r-\log_h(T M^r)\rceil),
 \end{split}
\]
where \(D>0\) is any rational unit at the primes of \(h\)
such that each \(c_{v,n}D z_v\) is an integer. In particular,
each coefficient can pay its own part of the denominator;
one need not use the lcm of the unweighted \(z_v\) denominators.

If \(C_0\ne0\), then for a constant \(K_C\) depending only on \(C\),
\[
      \boxed{\qquad
        \log(H/|C_0|)+K_C r\ \ge\ t\log(1/\eta).
             \qquad}                                        \tag{2}
\]
Hence \(T\le h^{(1-\delta)r}\) and \(M=h^{o(1)}\), for a fixed
\(\delta>0\), force an exponential coefficient cost as soon
as the relative error in (1) is small. No factor of
\(\log(1/|g|)\) occurs. This matters when the actual gap between
the clumps is only a small power of the inverse height.

### Proof

The \(n\)-moments alone give the exact radial polynomial
\[
          \sum_n C_n X^n=C_0(1-X)^r.                          \tag{3}
\]
Indeed its derivatives of order below \(r\) vanish at 1.
For an ordinary monomial \(f\) in \((v,n)\) of degree \(j<r\),
the integer
\[
                    \sum_{v,n} c_{v,n} f(v,n)D z_v
\]
is divisible by \(h^{r-j}\). Here one uses the
[common-residue Newton argument](polylog-friable-energy-assignment-determinant.md#7-common-residue-on-the-masks-suffices-even-for-composite-moduli)
with the **coordinates of \(v\)** as the exponents. To recall
the detail, at an odd prime \(\ell^a\Vert h\), choose a primitive
root modulo \(\ell^{a(r-j)}\). After taking ratios with one fixed
record, the exponent of this root is a linear-affine form on
the inputs divisible there by \((\ell-1)\ell^{a-1}\).
The quotient is an integer-valued rational affine form. Binomial
expansion at the corresponding power of the root, through order
\(r-j-1\), therefore represents the ratio modulo
\(\ell^{a(r-j)}\) by a rational polynomial of degree \(<r-j\)
with local integral values. Negative exponents are allowed.
For \(2^a\), use sign and powers of 5: at \(a\ge2\) the sign
cancels and the exponent of 5 is divisible by \(2^{a-2}\);
at \(a=1\) expand both factors with increments \(-2,4\)
and truncate by total degree. The fixed reference and \(D\)
are local units. All retained terms disappear by the exact
moment assumptions, without loss from factorials.

For \(j<t\) the absolute upper bound is
\(T M^j\le T M^r<h^{r-j}\). Consequently
\[
                   \sum c_{v,n} f(v,n) z_v=0
                   \quad(\deg f<t),                          \tag{4}
\]
now for real polynomials by linearity. This conclusion concerns
the *weighted* record moments, not merely the original ones.

Set \(u=\log z_v-b\) and \(w=gn-u\), both affine forms in the
records. Thus \(|u|\le(r+1)|g|\) and \(|w|\le |g|\eta\).
In \(\sum c_{v,n} e^u e^w\), expansion of \(e^w\) gives
no terms with \(w\)-degree less than \(t\), by (4).
For every remaining \(j\), expand \(e^u\) as well: all terms
with \(j+l<r\) vanish by the original moments. The double series
converges absolutely. Putting \(C'=\max(1,C)\) we obtain
\[
 \begin{aligned}
 \left|\sum c_{v,n}e^{gn}\right|
 &\le H\sum_{j\ge t,\ j+l\ge r}
        \frac{(|g|\eta)^j ((r+1)|g|)^l}{j!\,l!}\\
 &\le H\, |g|^r\eta^t e^{(r+2)C'} .
 \end{aligned}
\]
On the other hand (3) gives absolute value
\(|C_0|\,|1-e^g|^r\ge |C_0|\,|g|^r e^{-Cr}\).
Cancel the same full power \(|g|^r\) on both sides to prove
(2). Dropping the second Taylor expansion could instead lose
\(|g|^{r-t}\), and is not harmless.

## 2. How the true books enter

Use two groups \(A,B\) of true primitive books
\(x_i+y_i=h,\ x_i,y_i\asymp h\). They can be the
[regular real clumps](polylog-friable-energy-scope-normalization.md)
from a hypothetical large sum row. Write
\(\lambda_i=x_i/y_i\) and \(v_i=(v_p(\lambda_i))_p\).
Choose upper and lower anchors of \(\log\lambda_i\)
with separation \(g>0\); within each group all these logs
differ from their own anchor by at most \(g h^{-\rho}\),
where \(\rho\asymp(\log\log h)^{-3}\), decreasing the
constant if needed. This follows by comparability and the
width-to-gap ratio for \(x_i/h\).

For each choice of **signed integer** book coefficients
\(a_i,b_j\), take the layer \(q\) and record
\[
       \sum_{i\in A}a_i=\sum_{j\in B}b_j=q,\qquad
       v=\sum_{i\in A} a_i v_i-\sum_{j\in B} b_j v_j.
\]
Then \(z_v\equiv1\bmod h\) since each \(\lambda_i\equiv-1\).
Suppose \(Q\le q\le Q+r\) for an integer \(Q\), and
\(\sum |a_i|+\sum|b_j|\le R\) on all the chosen records.
With \(n=q-Q,\ b=gQ,\ \eta=Rh^{-\rho}\), (1) holds.
In particular \(Q\) need not be zero, \(R\) may exceed \(r\),
and records at either end of the window can have many different
realizations. Use just one representative per record; only
\(v,n\) enter the moments.

For \(R,r\) polynomial in \(L=\log h\), \(M\) is polynomial
as well. Thus a construction with some fixed \(\delta>0\) and
\[
  C_0\ne0,\qquad \log (H/|C_0|)=o(\rho r L),\qquad
                      T\le h^{(1-\delta)r}                   \tag{5}
\]
would contradict a large row. Only **one** nonzero layer sum,
not a specified coefficient at a specified book mask, is asked
for. A short rule with exact vanishing on all lower-degree
moments is not yet known. The same argument works for larger
\(R\) with \(\log R=o(\rho L)\).

A useful finite support test: a rational rule with \(C_0\ne0\)
exists on a prescribed record set if and only if the function
\({\bf1}_{n=0}\) on that set is **not** the restriction of a
rational polynomial of degree \(<r\). This is row-space duality
for the matrix of moments. Clearing denominators then gives
integers, but neither their height nor the weighted denominator
in (5) follows from rational rank.

## 3. Two obstructions to elementary rules

**One affine line.** Suppose one takes exactly the records
\(v=v_0+n u\), \(0\le n\le r\), with the binomial coefficients
of (3) and a common nonzero integral scale. Then
\(z_u=U/V\) in lowest terms is a unit congruent to 1 modulo \(h\).
If \(z_u\ne1\), \(\max(U,V)\ge h\) by \(h\mid U-V\). The ratio
of the two nonzero endpoint terms in \(D c_{v,n}z_v\) is
\(\pm(U/V)^r\). Both are integers, so
\(T\ge\max(U,V)^r\ge h^r\). This is already outside (5),
even if all intermediate entries have cancellation. If \(z_u=1\)
then (1) for both endpoints forces \(r\le2\eta\), impossible
in the small-error regime. Thus the origin shift is useful only
with an additional non-affine feature.

**Short modular clocks.** Suppose an integral affine function
\(a(v)\) agrees with \(n\) modulo some \(d\ge2\) on all records,
and takes at most \(r\) distinct values. Interpolate
\(\zeta^{a(v)}\) on those values by a polynomial of degree
at most \(r-1\), where \(\zeta\) is a primitive \(d\)-th
root of unity. The moments imply
\(\sum c_{v,n}\zeta^{a(v)}=0\). But by (3) it is
\(C_0(1-\zeta)^r\ne0\). In particular no rational rule
exists in that case. Even two coordinates can create this
barrier: take records of cross differences from bit pairs
\(00,11\) on one side and \(01,10\) on the other. Their mean
bit counts can be identical; the sum of the two difference
coordinates has parity \(q\), so clipping that sum to fewer
than \(r+1\) possible values prevents the rule.

[Finite replay](../experiments/polylog_friable_radial_interpolation.py)
checks exact signed moments including a shifted non-affine
construction, the common-residue jet divisibility, the affine
endpoint height and the modular-clock obstruction. These checks
do not settle the construction on a large smooth row.
