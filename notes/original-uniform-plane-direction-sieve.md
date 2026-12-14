# Uniform additional plane direction and moving prime annihilators

**PROVED.** The input to the [full-slot receiver](../checkpoints/original-full-eight-polynomial-fibres.md)
is an **absolute** \(n^{5+o(1)}\) bound whenever a second genuine
integer polynomial moment is specified along with the original score.
The coefficients of the second direction need not be bounded in advance.
We also give the loss for choosing a modular direction after the prime.

## 1. A uniform second reading

Let \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n,\ 2\le n\le M^{O(1)}\).
Let \(f\) be a fixed integral cubic, and \(Q\) any integral polynomial
of degree at most a fixed \(d\), not in the real span of \(1,f\).
Write \(e(t)=\exp(2\pi i t)\). Uniformly in \(Q\) and complex weights,
\[
 \int_{\mathbb T^2}\left|\sum_{x\in A}w_x e(uf(x)+vQ(x))\right|^6
                         \,du\,dv
         \ll_{d,f,\epsilon} M^\epsilon\Big(\sum_x |w_x|^2\Big)^3.      \tag{1}
\]
For weights bounded by one this gives a joint eighth moment at most
\(M^{o(1)}n^5\), by the trivial supremum. This is **not** the scalar
eighth moment.

Here are coefficient-uniform details for (1). We use
[Tongou Yang, *Uniform \(\ell^2\)-decoupling in \(\mathbb R^2\) for polynomials*,
Theorem 4.6, (4.1), and Definition 1.1](https://arxiv.org/pdf/2006.03135#page=10),
in its nonvanishing-curvature \(C^3\) form at exponent six. The graph
will not in general itself be polynomial. The theorem gives
\(O_{\epsilon,H}(\delta^{-\epsilon})\) for a sub-admissible partition
at vertical thickness \(\delta\) on \([0,1]\), when
\(\|\phi'''\|_\infty+\|\phi''\|_\infty\le H\inf|\phi''|\)
and \(\|\phi''\|_\infty\le H\).

The polynomials \(f'\) and \(W=f'Q''-f''Q'\) are both nonzero:
otherwise \(Q'/f'\) would be constant. Use the real projections
of all their complex roots, with the two endpoints of the raw
interval, as cut points. Separate the \(O_d(1)\) integer letters
within distance one of any cut point as singletons. Cover the rest
by \(O_d(\log(2M))\) intervals \(I\), of lengths \(h\), each at
distance \(\ge h/4\) from every projected root and endpoint.
One can divide the gaps at their midpoint and take successive dyadic
distance bands from either end, starting at distance one. Short last
pieces are harmless. On \(I\) split ties at boundaries arbitrarily.
The absolute values of \(f'\) and \(W\) each vary by at most a
degree-dependent factor and the logarithmic derivatives are \(O_d(1/h)\);
factor over the complex numbers. In particular these assertions do
not cost the height of a coefficient of \(Q\).

Use the horizontal coordinate \(s=f(x)\), mapping its interval
affinely to \([0,1]\). Before normalization the second derivative of
\(Q\) as a function of \(s\) is \(W/(f')^3\), of constant sign and
comparable modulus. Its logarithmic derivative in \(x\) is
\(O_d(1/h)\), hence in normalized horizontal coordinate is \(O_d(1)\).
Subtract a tangent line and scale the vertical coordinate so the
supremum of the normalized second derivative in absolute value is
one. This gives the hypotheses above with fixed \(H=O_d(1)\)
and also bounded first derivative. Normalized abscissae of distinct
integer letters are separated by \(\gg_d 1/h\). All transformations
of the plane used here are invertible affine; hence equalities of
three-against-three sums are unchanged.

For completeness, on a nonsingleton piece take a uniform partition
of the horizontal coordinate into \(k\asymp 1+h\) intervals
and use \(\delta=c_d/k^2\) with \(c_d>0\) sufficiently small.
Every union of two adjacent intervals fails the tangent
approximation at tolerance \(2\delta\), by the lower bound and
constant sign of the second derivative. Thus the partition is
sub-admissible. Each interval catches \(O_d(1)\) abscissae. Use
a nonzero Schwartz cutoff \(\psi(y/R)\) with compactly supported
smooth Fourier transform. For abscissae strictly inside their
partition intervals, \(R\) can be arbitrarily large so that the
frequency bumps of the cut-off exponential sum lie in their
respective intervals and in the vertical \(\delta\)-neighborhood.
Boundary letters can first be moved by an arbitrarily small common
affine contraction and translation inside the interval, avoiding
the finitely many partition boundaries, and the graph extended
slightly as follows: extend its second derivative linearly at
each endpoint with its given derivative over a sufficiently short
fixed length depending on \(H\), then integrate twice. The same
uniform bounds hold with changed constants. Equivalently choose
the normalization interval slightly larger to start with, since
\(I\) has uniform room on both sides away from projected roots.
The \(L^6\) norm on each piece of the partition is at most a
constant times \(\|\psi(\cdot/R)\|_6\) times the local coefficient
\(\ell^2\) norm. Apply Theorem 4.6, divide by
\(\|\psi(\cdot/R)\|_6\) and let \(R\to\infty\): in the expanded
sixth moment every nonzero vector difference drops out by Fourier
decay, leaving the exact weighted collision. This proves the
per-interval bound, with a freely adjustable exponent loss.
Minkowski on the original torus, Cauchy over the \(O_d(\log M)\)
intervals and singletons, and adjusting \(\epsilon\) prove (1).

## 2. An averaging principle with the correct order of subtraction

Suppose a probability law \(\mu\) on integer vectors \(v\) of
dimension \(r\ge2\), height at most \(n^{C_1}\), gives mass at most
\(b\) to every proper rational linear subspace of \(\mathbb Q^r\).
For each prime \(\ell\in[P,2P]\), \(P\ge n^\tau\) with \(\tau>0\)
fixed, let \(\lambda_\ell\) be the maximum mass in the reduction of
**any** hyperplane through zero over \(\mathbb F_\ell\); that is, the
event \(a_\ell\cdot v=0\bmod\ell\) for a nonzero normal
\(a_\ell\) chosen after seeing the prime. Then
\[
                 \sum_\ell(\lambda_\ell-b)_+^r\ll_{r,C_1,\tau}1.     \tag{2}
\]
Indeed draw \(r\) independent vectors. At each step, given rationally
independent previous draws, the probability of meeting the chosen
modular condition while avoiding their rational span is at least
\((\lambda_\ell-b)_+\). Thus all draws meet that condition with
**nonzero integer determinant** with probability at least
\((\lambda_\ell-b)_+^r\). For every outcome the nonzero determinant
is bounded by \(r! n^{C_1r}\), hence has at most \(O_{r,C_1,\tau}(1)\)
prime divisors of that size. Take expectations. It matters that \(b\)
is subtracted **before** taking the power. Merely union bounding
rational rank failure after all draws would lose \(b^{1/r}\).

## 3. The common one-letter direction

Now suppose \(M\le n^C\), and \(d\ge3\) fixed. Write
\[
 T=\int_{\mathbb T}|F(u)|^8\,du,\qquad F(u)=\sum_{x\in A}e(uf(x)).
\]
Use the uniform law of the true \(T\) octets
\(\sum_{j=1}^8\epsilon_j f(x_j)=0\), four \(\epsilon_j\) of each
sign. In (2) take \(r=d-1\) and the entries
\[
                v_k=\sum_{j=1}^8\epsilon_j x_j^k,
                  \qquad 1\le k\le d,\ k\ne3.
\]
Each nontrivial rational linear condition on these entries is an
extra reading as in (1), clearing denominators. The polynomial has
no cubic term and is nonconstant, so it cannot lie in the span of
\(1,f\). Consequently take \(b=n^{5+o(1)}/T\), increasing the numerator
if necessary, since (1) is uniform. At primes large enough to
invert the leading coefficient of \(f\), **every** polynomial
\(Q\bmod\ell\) of degree at most \(d\) not in the field span of
\(1,f\) tests such a nonzero modular normal, by subtracting the cubic
component using the exact score equality. In particular, writing
\[
 U_\ell=\max_Q\ \frac1\ell\sum_{a\bmod\ell}
 \int_{\mathbb T}\left|\sum_x e(uf(x)+aQ(x)/\ell)\right|^8du
\]
over these nondegenerate \(Q\), orthogonality and (2) give
\[
          \boxed{\quad \mathbb E_\ell U_\ell
                     \le n^{5+o(1)}+O(T\,|\mathcal P|^{-1/(d-1)}) .\quad} \tag{3}
\]
Here \(\mathcal P\) is **any** nonempty set of primes in the
indicated dyadic interval, with uniform expectation. The same
true integer octets are tested throughout, not resampled subject to
different modular equations before applying (2).
