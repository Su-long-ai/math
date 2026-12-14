# Unequal prime scales: a common-stock proof with no scalar assumption

Assume exactly [the two premises (1)](original-deep-row-balance.md#1-the-statements).
Use \(Q=\prod_{i=1}^J p_i=n^{\beta+o(1)}\), \(0<\beta<1\),
for **any fixed** positive exponent list summing to \(\beta\);
the primes are independent, uniform on the prescribed dyads,
with repetitions discarded. This includes a single prime.
Write \(L=n^{o(1)}\). Here the conclusions are:

1. For a typical true row, at every fixed \(t\ge6\),
   \[
          |A_{Q,r}(t)| = n^{(6-7\beta)_++o(1)}.                      \tag{1}
   \]
   This removes the mesh restriction for the size, including
   the exact \(6/7\) endpoint, not for all moving subspaces.
2. For any rank-\(d\) test \(\pi\) as in
   [the mixed-row theorem](original-mixed-row-transversality.md),
   fixed **before the primes**, and \(d\) independently sampled
   root-weighted rows, the number of actual tuples
   \(z_i\in D_t(X_{r_i})\) with \(\pi(\sum_i z_i)=0\) is at most
   \[
                    L n^{d(4-5\beta)_+}.                             \tag{2}
   \]
   Thus the mixed theorem, including its weighted bound, now
   holds at \(4/5\) on **all** such products without low-fold
   score growth, for preassigned tests. It also holds above
   \(4/5\), with the actual row size. At \(4/5\) the common
   three-row coordinates still work for all three integer
   readings at once.

The key is to look farther down the **same** prime than the
power being cut. The dimensions lost on the prior steps
cannot accumulate indiscriminately.

## 1. A ledger for common kernels

For \(e\mid Q\), put \(\delta=\log_n e\) at exponent precision,
i.e. sum the prime exponents in that divisor. Set
\(v=2-2\beta,\ w=v-\delta\).
For \(j=1,2,3\), take a rational linear space \(W\) of dimension
\(j\) prescribed before the primes, possibly depending on \(X\).
We need the integer stock
\[
         K_{e,W}(t)=\{z/(Q^2e):
             z\in D_t(X)\cap W\cap Q^2e\,\mathbb Z^3\}.
\]
Typical upper exponents in base \(n\), for all fixed orders, are
\[
 \begin{array}{c|l}
 j & U_j(w)\\ \hline
 3& \max(0,3w,2w+\beta/3,w+\beta/2)\\
 2& \max(0,2w,w+\beta/2)\\
 1& \max(0,w)\\
 0&0 .
 \end{array}                                                        \tag{3}
\]
These are bounds on genuine common multiples, not merely
the number of residues seen. A prescribed affine fibre uses
the same estimate by subtraction, the translating vector
may be arbitrary. All divisor patterns form a fixed finite
list. We also need the kernel at \(Q\) instead of \(Q^2e\):
its full upper exponent is \(3(2-\beta)\).

Process the primes in **nondecreasing** order of their exponents.
At each step replace the current stock by the multiples of
\(p^h\) divided by \(p^h\), where \(h=2\) or \(3\) as prescribed
by \(e\). The stocks at each prefix are still nested, symmetric
and closed under addition with the orders added. Let
\(u=2-\sum_{\rm processed}h_i\theta_i\), and let \(T\) be
the last processed exponent (zero initially). Until the first
failure specified below, maintain
\[
 \begin{array}{ll}
 \text{entire stock in dimension }j: &ju,\\
 \text{every plane in dimension three}:&2u+T,\\
 \text{every line in dimension two or three}:&u+T.
 \end{array}                                                        \tag{4}
\]
Here and below the entries are upper exponents. The initial
bounds at \(u=2,T=0\) are the initial ones in
[the deep-row proof](original-deep-row-balance.md#2-typicality-and-power-kernels).
Projection onto a coordinate subset injective on \(W\) permits
the same lower-dimensional estimates for any prescribed \(W\).

For the next prime of exponent \(\theta\ge T\), the
[fixed-power kernel argument](original-deep-row-balance.md#2-typicality-and-power-kernels)
at power \(k\ge h\), with \(\rho=u-k\theta\), gives
\[
 \begin{array}{c|l}
 3 & \max(0,3\rho,2\rho+T,\rho+T)\\
 2 & \max(0,2\rho,\rho+T)\\
 1 & \max(0,\rho).
 \end{array}                                                        \tag{5}
\]
This uses (4) on the parent, not a uniform prime-exception
claim over moving planes. Write \(u'=u-h\theta\).
At \(k=h\) the desired full bound \(ju'\) holds if \(u'\ge T\).

To control an arbitrary child affine \(i\)-flat, split its
integral points modulo \(p^{k-h}\). There are at most
\(p^{i(k-h)}\) classes: the difference lattice has rank at
most \(i\). Each class is bounded by (5) at doubled order,
since subtraction and multiplication by \(p^h\) returns to the
parent \(p^k\) kernel. Thus add \(i(u'-\rho)\) to (5).
For planes in dimension three choose \(k=\lfloor u/\theta\rfloor\),
so \(0\le\rho<\theta\). The excess over \(2u'\) is at most
\[
                       \max(-2\rho,\rho,T,T-\rho)\le\theta .
\]
For lines choose \(k=\lceil u/\theta\rceil\), so
\(-\theta<\rho\le0\). The excess over \(u'\) is at most
\(\max(-\rho,2\rho,\rho+T,T)\le\theta\) in dimension three
and also at most \(\theta\) in dimension two.
Both powers are at least \(h\) whenever \(u'\ge0\).
This proves the moving parts of (4) for the next step.
All powers used are fixed, since the exponent list is fixed.

If the first step with \(u'<T\) occurs **before** the last
step, the following step gives subpower stock. In fact if
\(u'<0\), (5) gives at most exponent \(T\) already.
Otherwise the entire stock has exponent at most
\(2u'+T\le3\theta\), so every plane does too, and the
line bound just proved gives \(u'+\theta\le2\theta\).
At the following step the power times its prime exponent
is at least \(2\theta\), so all terms of the kernel maximum
are nonpositive except zero itself. Later stocks cannot grow.
For the separate first-power kernel at \(Q\), no step fails:
\(u'\ge 2-\beta>1\ge T\). This proves its asserted upper.

## 2. The last step

It suffices now to consider a last step reached with (4).
Then \(T\le\beta/2\), as the last prime is at least as large
at exponent precision. This proves (3) immediately from
(5) with \(k=h,\rho=w\), except that in dimension three
one needs \(2w+\beta/3\) instead of \(2w+T\).

In dimension three the penultimate plane allowance can in
fact be taken to be \(\beta/3\). This is immediate if
\(T\le\beta/3\), including the one-prime case. Otherwise
let \(t_0\) be the exponent before \(T\), zero if none;
\(t_0\le\beta-2T\).
Revisit the plane calculation at the step of size \(T\).
For its floor choice let \(0\le\rho<T\). If \(\rho\le\beta/3\)
the bound is immediate since \(t_0\le\beta/3\).
Otherwise take one higher power, so the new remainder is
\(\rho'=\rho-T<0\). The excess over the balanced plane
exponent is at most
\[
              \max(-2\rho',\rho',t_0,t_0-\rho')\le\beta/3:
\]
indeed \(2(T-\rho)\le\beta-2\beta/3\) and
\(t_0+T-\rho\le\beta-T-\rho\le\beta/3\).
Using this sharper pre-last plane bound in the last kernel
maximum proves (3).

For later use, if every prime exponent equals \(\theta\)
and \(2/\theta\) is an integer, the whole calculation
simplifies: \(K_{e,\mathbb Q^3}\) has exponent at most
\(3w_+\), and every affine \(j\)-flat in it has exponent
at most \(j w_+\), **even chosen after all primes**.
Indeed at each step use \(k=u/\theta\) before saturation.
The \(p^k\) kernel is subpower by (5) with zero prior errors,
and the class argument gives exactly \(j u'\) for \(u'\ge0\).
If \(0<u<h\theta\), the \(p^h\) kernel is contained in the
\(p^{u/\theta}\) kernel; if \(u=0\) the parent is already
subpower. Neither case requires the class argument at \(k<h\).
This starts with exact initial caps. At \(4/5\) any even
number of equal steps has this property.

## 3. From the common ledger to actual rows

As in [the mixed proof](original-mixed-row-transversality.md#3-independent-tangents-and-the-sharp-common-count),
a triple \(z\) counted after division by \(Q^2\) has at most
\(2^J e\) possible row labels, where \(e=\gcd(Q,z_1,z_2,z_3)\),
by its quadratic jet. It belongs to \(e K_{e,\mathbb Q^3}\).
Thus the total cardinality summed over the \(Q\) labels has
upper exponent
\[
                \max_{e\mid Q}(\delta+U_3(v-\delta))
                       \le\max(\beta,3v).
\]
Indeed \(2v+\beta/3\le\max(\beta,3v)\), and so does
\(v+\beta/2\). Divide by \(Q\), use Markov and transfer
power-small fractions to root probabilities by the
squared-size bound. For this last bound one can average
over products directly: each nonzero difference has boundedly
many eligible ordered prime lists, giving
\(\sum_r|X_r|^2\le L n^2/Q\) typically.
The lower by six-sums and raw partition in the deep-row proof
works verbatim for any product; zero is always present.
This proves (1). In particular, for \(\beta\le6/7\),
partitioning \(D_t(X_r)\) by its at most \(Q\) raw residues
modulo \(Q^2\) and subtracting in each part gives
\[
               |D_t(X_r)|\le L n^{6(1-\beta)}.                       \tag{6}
\]

For (2), with a test fixed before the primes, use (3) for
the full stock and for \(W=\ker\pi\).
The exponent in the Young estimate of the mixed proof is
bounded for each \(e\) by
\[
       \delta+(1-1/d)U_3(w)+(1/d)U_{3-d}(w)
                                 \ \le\ \max(\beta,2v).             \tag{7}
\]
To check this, put \(E=(w+\beta/2-2w_+)_+\).
For each \(j=0,1,2,3\) one has \(U_j(w)\le j w_++E\)
by (3), considering \(w<0\) and \(w\ge0\) separately.
The left side is then at most
\(\delta+\max(2w_+,w+\beta/2)\), as required.
The tangent determinant, Young and root-weighted transfer
are unchanged; they give exponent \(d(\max(\beta,2v)-\beta)\).
This is (2). When \(2/\theta\) is integral on equal steps,
the simultaneous caps above let \(\pi\) depend even on the
primes, but not on the row labels.

At \(4/5\), (3) with \(e=1\) and the first-power upper
give the two full common kernel capacities. Therefore
[the three-slot covering and four-slot changes of coordinates](../checkpoints/original-mixed-row-transversality.md)
hold for \(d=3\), with the fixed raw test for the last part,
without assuming low-fold score growth. We are **not**
inferring the upper on projected score alphabets for \(d=1,2\);
the common covering for those tests still uses the extra
score assumption.

[Deep row consequences](../checkpoints/original-deep-row-balance.md)
· [finite arithmetic](../experiments/original_deep_row_balance.py)