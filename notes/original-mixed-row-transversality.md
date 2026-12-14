# Mixed true rows: one, two or three independent tests

This is a mixed-fibre consequence of the minimal-joint branch.
It uses **exact** integer equations on several different rows.
It does not bound the unrestricted scalar eighth moment.

## 1. Setting and assertion

Write \(X\subset[-n^{2+o(1)},n^{2+o(1)}]\) for \(n\) integers,
\(V(x)=(x,x^2,x^3)\), \(D_t=tV(X)-tV(X)\). Assume
\[
 |D_t|\le n^{6+o(1)}\quad(t\text{ fixed}),\qquad
 |s_0 X|\ge n^{2-o(1)}\quad(s_0\text{ fixed}).                        \tag{1}
\]
Use either of the following samplings:

1. \(Q\) is a uniform prime in \([n^{4/5},2n^{4/5}]\).
2. \(Q=\prod_{i=1}^J p_i\) for **any fixed** list of positive
   exponents \(\theta_i\) summing to \(4/5\), with independent
   uniform primes on the dyads at \(n^{\theta_i}\), discarding
   repetitions. In this case assume also
   \[
                 |t f(X)|\le n^{2+o(1)}\quad(t\text{ fixed})          \tag{2}
   \]
   for the original fixed integral cubic of degree three.
   This includes the special
   [chain used for moving lines](../checkpoints/original-sparse-line-pruning.md)
   but does **not** require a fine mesh.

Let \(m=n^{1/5}\), so \(Q=m^{4+o(1)}\), and write
\(X_r=\{x\in X:x\equiv r\bmod Q\}\),
\(D_t(r)=tV(X_r)-tV(X_r)\).
Choose a fixed number of rows independently by uniform original
roots, i.e. with probabilities \(|X_r|/n\).
For \(d\in\{1,2,3\}\) take a fixed rational linear map
\(\pi:\mathbb Q^3\to\mathbb Q^d\) of rank \(d\).
Its kernel may depend on \(X\) and, **in sampling 2 only**,
even on \(Q\), but must be chosen before the row labels.
For the given map, clear an integer common denominator if needed.

With probability \(1-o(1)\), each sampled row has
\(m^{1+o(1)}\) roots. For any \(d\) sampled slots one has
at every fixed \(t\)
\[
 \boxed{
 \#\{(z_i)_{i=1}^d: z_i\in D_t(r_i),\
                       \pi(z_1+\cdots+z_d)=0\}\le m^{o(1)} .}         \tag{3}
\]
These are tuples of **individual integer triples**, not just
distinct total values. Hence the mixed projected sum of \(d\)
row six-sum sets has maximum fibre \(m^{o(1)}\) in actual
triples and at least \(m^{6d-o(1)}\) values. In particular
two typical rows tested by the raw sum and the original score
simultaneously have at least \(m^{12-o(1)}\) distinct joint
values. Three typical rows have at least \(m^{18-o(1)}\)
distinct total triples. In sampling 2 these numbers exhaust
the available exponents for those two examples.

There is also a **weighted** assertion. Write
\(F_i(\alpha)=\sum_{x\in X_{r_i}}w_{i,x} e(\alpha\cdot\pi V(x))\)
using integral output coordinates. For any complex weights and
any fixed nonnegative integers \(k_i\le6,\ \sum k_i\le 6d\),
\[
        \int_{\mathbb T^d}\prod_i |F_i(\alpha)|^{2k_i}\,d\alpha
           \le m^{o(1)}\prod_i\Big(\sum_{x\in X_{r_i}}
                                     |w_{i,x}|^2\Big)^{k_i}.           \tag{4}
\]
The good tuples are independent of the weights. The total of
the \(k_i\)'s may exceed six only with more than one equation.

## 2. Actual common kernels, including all singular factors

Write \(L=m^{o(1)}\) for changing losses. Put
\[
 N=n^2/Q^2=m^{2+o(1)},\quad B_e=\max(1,N/e),\quad
 K_e(t)=\{w/(Q^2 e): w\in D_t\cap (Q^2 e\,\mathbb Z)^3\}
                  \quad(e\mid Q).
\]
For typical \(Q\),
\[
    |K_e(t)|\le L B_e^3,\qquad
    \max_z |K_e(t)\cap\pi^{-1}(z)|\le L B_e^{3-d}.                    \tag{5}
\]
Also the kernel at the **first** power \(Q\) has the same
upper with \(n^2/Q\) in place of \(B_e\).
Order increases by a bounded amount are harmless.
Here and below a difference of equal-length words for \(x^3\)
can be read as one for \(f\) using the integral triangular
map with rows \(x,x^2,f(x)-f(0)\). In particular divisibility
of all three transfers to the original score.

For sampling 2 use three scalar bounds. On multiples of
\(P=Q^2 e\) or \(P=Q\) there are at most
\(L\max(1,n^2/P)\) choices each for

* the raw sum difference, by range;
* the true score difference, by (2);
* the square difference when both previous entries are
  prescribed, by subtracting a base and using the single stock
  with true raw and score zero.

For clarity, the latter stock before imposing divisibility
has size at most \(Ln^2\) by the
[initial line cap](original-sparse-line-pruning.md#4-the-movable-line-issue).
The signed score folds have the same upper by Plünnecke–Ruzsa
on \(2f(X)\) and the binary divisor bound. In both one-dimensional
stocks the **factor \(P\)** is obtained by iterating the scalar
fixed-power kernel estimate one prime at a time, not just by
counting multiples in the large enclosing interval. At each
prefix keep the true multiples normalized by that prefix.
The stocks \(A_t\) still contain zero, are nested and satisfy
\(A_t+A_s\subset A_{t+s}\). If their size cap for each fixed
order is \(LU\), choose \(v\ge t\) on a bounded dyadic list
with \(|A_{2v}|\le n^\kappa|A_v|\), by telescoping the
polynomial height bound. For a typical **next** prime, the
[fixed-loss profile](original-planar-prime-powers.md) on this
one-dimensional alphabet at power \(a\in\{1,2,3\}\)
and addition of image representatives to the order-\(t\)
kernel bound the next size by \(L\max(1,U/p^a)\).
Here first take fixed error and sufficiently small \(\kappa\),
then diagonalize. The prime is independent of the prefix and
only the fixed list of exponent choices is needed, including
every divisor pattern. This proves the three bounds.
An affine subspace of dimension \(j\) projects to the
(raw,score) plane in dimension \(j\) or \(j-1\); in the
latter case its kernel is the square axis. Choose independent
coordinates of that projected space, then use the square bound
if needed. This proves (5) simultaneously for all affine spaces
in sampling 2.

For sampling 1, every fixed-order \(D_t\) meets each rational
line in at most \(Ln^2\) points and every rational plane in
at most \(Ln^4\), by the same initial line cap and adding
representatives of the normal polynomial (use (1) for a
pure raw normal and the binary divisor bound otherwise).
Apply the [three-dimensional power profile](original-three-prime-powers.md)
at power two or three, to \(D_v\) chosen by the preceding
dyadic argument. For the second bound of (5) first subtract
a base and work on \(D_{2t}\cap\ker\pi\) with its own dyadic
argument and the profile in that lower dimension. Any needed
coordinates on a fixed subspace are chosen by a coordinate
projection injective there; divisibility in the original
coordinates implies divisibility in those selected. In dimension
\(j\), the profile gives a kernel upper
\[
              L\max_{0\le i\le j} n^{2i}/P^i
                  =L\max(1,n^2/P)^j .
\]
Indeed \(|A|/|A/W|\) for a subspace of dimension \(i\)
is at most the size of its doubled-order difference stock
on that subspace, hence at most \(Ln^{2i}\). This also
works at \(P=Q\). No union bound over all subspaces is
being used in sampling 1.

## 3. Independent tangents and the sharp common count

In either sampling, for every fixed exponent error outside a
vanishing proportion of prime choices
\(\sum_r |X_r|^2\le L n^2/Q\). For sampling 1 average over
the prime divisors of nonzero raw differences. In sampling 2
the same argument works with the product: each fixed nonzero
difference has \(O(1)\) eligible ordered lists of distinct primes
at the prescribed scales. This also gives the row-size claim
by Markov and Cauchy. In particular any power-small fraction
of uniform row **tuples** has negligible root probability,
by applying Cauchy with the product weights.

One may replace \(\pi\) by an integral matrix of the same
kernel and full rank modulo every prime: take a basis of the
saturated integer row lattice, a direct summand of \(\mathbb Z^3\).
This leaves the equality tests unchanged. At every prime factor
\(p>3\) of \(Q\), the matrix with columns
\[
                    \pi(1,2r_i,3r_i^2)^{\mathsf T}
\]
is invertible except on an \(O(1/p)\) fraction of label tuples.
Indeed the vectors before projection span all three dimensions,
so the determinant is a nonzero polynomial of bounded degree;
apply the polynomial zero bound. Use CRT and the finite union
bound. Thus the tangent matrix is invertible modulo \(Q\) on
typical tuples.

Each \(z_i=(A_i,B_i,C_i)\in D_t(r_i)\) is divisible by \(Q\),
and \(z_i/Q\) modulo \(Q\) equals the unprojected tangent
times \(A_i/Q\). Consequently the equality in (3) forces
every \(z_i\) divisible by \(Q^2\). Write \(z_i=Q^2 w_i\).
The next jet, by expanding \((x-r_i)^3\), says
\[
                 w_{i,3}-3r_i w_{i,2}+3r_i^2 w_{i,1}
                       \equiv0\bmod Q.                              \tag{6}
\]
Let \(w(z)\) now denote the number of **row labels**
for which \(Q^2 z\in D_t(r)\).
For \(e=\gcd(Q,z_1,z_2,z_3)\), the number of choices in (6)
is at most \(2^J e\), taking \(J=1\) for a single prime.
This handles zero as well. Write \(w_e\) for this part,
and \(a=d/(d-1)\), with \(a=\infty\) at \(d=1\).
For the additive pushforward that sums the weights over each
fibre, (5) gives
\[
 \|\pi_*w_e\|_a
 \le (L B_e^3)^{1/a}(L B_e^{3-d})^{1-1/a}\,2^J e
 \le L e B_e^2\le L\max(N^2,Q)=L Q .                                \tag{7}
\]
Here the support of \(w_e\) lies in **\(e K_e(t)\)**;
the common nonzero multiplier does not affect the count of
points or any fibre size. The exponent in (7) is exactly two.
Summing the fixed divisor list and applying discrete Young
to \(d\) factors, the total count over all good ordered
\(d\)-tuples of labels is at most
\[
                    (\pi_* w)^{*d}(0)\le (L Q)^d .
\]
For \(d=1\) this just evaluates the weight at zero.
Markov with fixed slack and the squared row-size estimate
give (3). For any fixed mixed sum or target subtract one base
representation, using a larger order. This controls all
fibres, and does not assert that all ordered words in them are
distinct. The \(m^{6d-o(1)}\) support lower follows by applying
weighted Vinogradov to each real row and taking Cartesian products.
For the raw/score and full examples in sampling 2, subtract one
base again: the first-power \(Q\) bounds on the respective
coordinates give the matching upper.

## 4. From supports to weighted mixed moments

For any subset of at most \(d\) sampled slots, the corresponding
zero count follows from (3) by inserting zero in the missing
slots (sample spare labels if needed). Use a finite union over
subsets. For an individual row, the contribution of words of
six letters on each shore at a prescribed triple difference is
bounded in absolute value by
\[
                 L\Big(\sum_x|w_{i,x}|^2\Big)^6 .
\]
Take absolute weights, use Cauchy between the shifted arrays
of six-word coefficients, and use
[Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220)
for the zero difference, with the indicator-supported weights
on the actual roots. A fixed translation handles negative
roots; the ambient length is polynomial in \(m\) and the
first three monomials have nonzero Wronskian.
Orthogonality, (3) and multiplication of these individual
bounds prove (4) for \(k_i=6\) on any such subset and zero
elsewhere. Now \((k_i/6)_i\) is in the convex hull of those
incidence vectors: a vertex of the unit box cut by
\(\sum x_i\le d\) cannot have two fractional coordinates
(vary them oppositely), or just one since \(d\) is integral.
Apply Hölder. This proves (4), with the same good tuples
for arbitrary choices of weights.

[Common coordinates and boundary](../checkpoints/original-mixed-row-transversality.md)
