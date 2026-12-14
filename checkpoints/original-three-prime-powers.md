# All three integer moments on the same words, at arbitrary polynomial height

**PROVED.** Fix \(C,\beta>0\), \(h\ge1\) integral and
\(P=n^{\beta+o(1)},\ \lambda=h\beta\). For every \(n\)-element
\(X\subset[-n^C,n^C]\cap\mathbb Z\), put
\(V=\{(x,x^2,f(x)):x\in X\}\) with \(f\) a fixed integral cubic
of degree three. For any fixed \(\epsilon>0\) and sufficiently
large **fixed** \(s=s(C,\beta,h,\epsilon,f)\), at all but
\(o(P/\log P)\) primes \(p\in[P,2P]\) we have
\[
 \boxed{\quad |sV\bmod p^h|\ \ge\
 n^{\min(3\lambda,\ 2\lambda+1,\ \lambda+3,\ 6)-\epsilon}.\quad}      \tag{1}
\]
Equivalently the lower exponent is
\(\sum_{j=1}^3\min(j,\lambda)\), sharp over arbitrary inputs:
\(X=[1,n]\) gives the matching upper by the three integer ranges.
These are positive words and **the same prime in all coordinates**.
The estimate is an occupied-set lower bound, not an assertion about
uniform multiplicities. It needs neither a low-fold hypothesis nor
a critical-height assumption.

If additionally \(|s_0 X|\ge n^{\alpha-o(1)}\) at a fixed order,
\(1\le\alpha\le2\), the second entry \(2\lambda+1\) may be replaced by
\(2\lambda+\alpha\), allowing \(s\) also to depend on \(s_0\).
In particular, for \(\alpha=2\) there is near-full occupation of
all three residues up to \(\lambda=3/2\), in the fixed-loss sense.
At the critical height \(M\le n^{2+o(1)}\)
there is a further improvement: with the same raw lower bound
the joint lower exponent can be taken to be
\[
                 \min(\alpha,\lambda)+2\min(2,\lambda).              \tag{3}
\]
In particular for \(\alpha=2\) and \(p\asymp n,\ h=2\)
this gives \(n^{6-\epsilon}\) joint positive readings.
No assumption on the score growth is needed.

## Proof

We check the ordinary rational projections needed in
[the three-coordinate power theorem](../notes/original-three-prime-powers.md).
At every fixed small loss we can check them all at a common bounded
order, even though a projection can depend on \(X\).

* The full image at order six has size at least \(n^{6-o(1)}\).
  This is Cauchy and [Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220)
  for the first three powers with coefficients \(1_X\); replacing
  the third by the fixed cubic is invertible for integer equality.
* Any one-dimensional quotient is a nonconstant polynomial of
  degree at most three, with at most three preimages per value.
  For the improvement with \(\alpha\), the purely linear case
  uses \(|s_0 X|\). In degree two or three the two-letter
  sumset already has size \(n^{2-o(1)}\). To see the required
  height uniformity, take differences of the coefficient vectors
  \((x,x^2,f(x))+(y,y^2,f(y))\) that collide under the quotient.
  Their span lies in its kernel. A basis of its annihilator has
  polynomial-height integer entries by minors (or use the coordinate
  basis if the span is zero). Some member gives a genuinely
  nonlinear polynomial \(g\), since the original functional is in
  that annihilator. Its collisions include the original ones.
  A fixed nonzero difference \(g(x)-g(y)=d\) has \(n^{o(1)}\)
  representations: \(x-y\) is a signed divisor and its choice
  leaves a nonconstant polynomial of degree at most two.
  Zero has \(O(n)\) representations. Summing the squared
  multiplicities gives \(n^{2+o(1)}\), hence the stated lower.
* In every two-dimensional quotient the two resulting polynomials
  \(U,W\) are independent modulo constants. One subinterval contains
  \(\gg n\) roots on which the image is a strictly convex or concave
  graph, after excluding the boundedly many zeros of \(U'\) and
  \(W''U'-W'U''\). Neither is identically zero. Let \(A\) be
  the corresponding points on one graph arc. For any finite
  \(B\subset\mathbb R^2\) with \(|B|\ge |A|\),
  \[
                         |A+B|\gg |A|^{3/2}|B|^{1/2}.                \tag{2}
  \]
  Indeed the translates of the arc by \(B\) have at most one
  intersection per distinct pair, and at most one translate goes
  through any two different points, by strict monotonicity of
  each nonzero horizontal first difference. Connect consecutive
  points of \(A+b\) on each translate. This draws a simple graph
  on \(A+B\) with \(E=(|A|-1)|B|\) edges and at most \(|B|^2\)
  crossing pairs. To ensure no vertex lies in an edge interior,
  include **all** points of \(A+B\) on each arc when forming
  edges, so the number of edges only increases. For a simple
  drawing with \(N\) vertices and \(J\) crossing pairs, deleting
  one edge for each crossing gives \(E\le3N+J\) by planarity.
  Retaining vertices independently with probability \(q\) gives
  \(q^2 E\le3q N+q^4 J\), since crossing interiors use four
  distinct endpoints. If \(E\ge6N\) take \(q=6N/E\); otherwise
  \(N>E/6\). These bounds yield (2). Iterating with \(B=jA\)
  improves the exponent from \(a\) to \(3/2+a/2\), giving
  \(n^{3-\xi}\) for any prescribed fixed \(\xi>0\) at a common
  fixed order. This uses no uniformity in coefficients of a
  two-polynomial decoupling theorem.

The cardinalities of all these projections are nondecreasing
with word order by adding one fixed letter. Take \(\xi\) and
the loss in the profile theorem sufficiently small relative to
\(\epsilon\) and \(\beta\). Among a sufficiently long but fixed
dyadic list above these orders one \(j\) has
\(|2jV|\le P^\kappa |jV|\) by telescoping, since all fixed sums
lie in a box of fixed polynomial height. Apply the uniform
fixed-loss theorem at that order and enlarge to the last
order. This proves (1) and the improved version.

For (3), [the planar raw-zero construction](original-planar-prime-powers.md)
supplies at least \(n^{4-\xi}\) actual higher-coordinate pairs
at raw zero and \(n^{2-\xi}\) in **every** nonzero rational
projection of those pairs, by its (2) at \(T=1,\mu=0\).
Thus a quotient by a line not contained in the raw-zero plane
sees the entire pair set; a quotient by a line inside it sees
one higher scalar and the independently translated raw values
from \(s_0 X\). In either case there are at least
\(n^{2+\alpha-\xi-o(1)}\) quotient values on a fixed signed
fold. The full signed stock has at least
\(n^{4+\alpha-\xi-o(1)}\) points by the same independent addition.
For clarity about the signs, take \(j\) beyond these orders.
After a fixed translation this signed stock lies in \(jV-jV\)
(pad each side independently). In any rational quotient \(\pi\)
including the identity, \(|\pi(2jV)|\le P^{3\kappa}|\pi(jV)|\):
add a largest fibre of \(jV\) to representatives of \(\pi(2jV)\)
and use \(|3jV|\le P^{3\kappa}|jV|\). Thus Ruzsa's triangle
inequality gives
\[
                  |\pi(jV-jV)|\le P^{6\kappa}|\pi(jV)|.
\]
Choose the tolerance smaller if necessary and apply the same
profile to positive words. Its four entries now dominate
\(3\lambda,\ 2\lambda+\alpha,\ \lambda+2+\alpha,\ 4+\alpha\)
up to the fixed slacks, giving (3). This also follows for
signed stocks by combining the planar result and a scalar
raw projection; here we made the positive-word comparison explicit.

## Boundary

For \(\lambda\le1\), or \(\lambda\le3/2\) in the \(\alpha=2\)
case, a largest fibre of any two components of an invertible
linear change over the residue ring gives, by subtracting a
base, at least \(n^{\lambda-\epsilon-o(1)}\) different residues
of the remaining component with the first two zero. Neither
of the zeros need be an integer zero. For instance an interval
has many different cubic readings with two prescribed residues,
although multiplying every root by a common integer can create
an isolated bad prime and arbitrarily many aliases there.
[Finite checks](../experiments/original_three_prime_powers.py)
include this distinction and the true fifth-scale calibration.

**Next test.** In the inherited sparse rows with
\(|s_0 X|\ge n^{4-o(1)}\) (so every pair quotient retaining
raw already has the required exponent), can one raise the lower bound for the pair
\((x^2+a x,x^3+b x)\) from three to four without a root-height
cut at \(n^2\)? The uniform profile would then reach full
triple occupation at \(p\asymp n,\ h=2\) on that class.
Even such occupation would still require a separate argument
for integer conservation. **The original scalar eighth moment
is open.**

