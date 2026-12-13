# A fixed-order vertical word for arbitrary bounded-degree digit interactions

**Proved, power-many readings, not the sharp exponent.** We allow
arbitrary overlaps and arbitrary coefficients in a bounded-interaction-
order lookup expansion. The proof uses a finite Ramsey argument on
matchings followed by a lexicographically maximal shuffle. In particular
it does not assume a sign convention on the coefficients. A grid on
individual input bits need not exist: we first group *all* bits into a
large but fixed number of macroscopic variables.

## 1. Statement

Let \(d\ge2,\ D\ge1,\ C>0\) be fixed. Take a product of alphabets of
sizes \(T_i\ge2\), with volume \(N=\prod_i T_i\to\infty\). Suppose
\(\max_i T_i=N^{o(1)}\) and the true words \(U\) have cardinality
\(N^{1-o(1)}\). Let \(X=\{x(z):z\in U\}\) be **distinct integers**
of absolute value at most \(N^C\), satisfying
\[
       \left|x(z)-\sum_{|S|\le D} a_S(z_S)\right|\le N^{o(1)}
                       \quad(z\in U),                                  \tag{1}
\]
where the \(a_S\) are arbitrary real tables on the indicated sets of
coordinates. All \(\binom rD\) interactions of \(r\) digits can occur,
and the tables can depend on \(N\). Put \(G(x)=(x,x^2,\ldots,x^d)\) and
\(D_k(X)=\{w:(0,\ldots,0,w)\in kG(X)-kG(X)\}\). Then
\[
          |D_K(X)|\ \ge N^{c(d,D)},\qquad K=2^{dD-1},                  \tag{2}
\]
for some fixed \(c(d,D)>0\), eventually. The alphabet condition may
be replaced by a partition into \(R(d,D)\) blocks each of volume
at least \(N^\sigma\), for any fixed \(\sigma>0\), allowing
\(c=c(d,D,\sigma)\).

For instance, all bounded **total degree** real polynomials on boxes
of arbitrary rank and arbitrary side lengths satisfy the result under
the same output, density and rounding conditions. To see this, keep
small-radix variables unchanged and pad radices larger than
\(\log N\) to the next power of two, then expand those variables
in binary. There are only \(o(\log N)\) padded positions, so the
new volume is \(N^{1+o(1)}\), and the total degree has not increased.
Arbitrary tables on a single unrestricted large alphabet are **not**
covered; that would encode an arbitrary set.

For \(D=1\) and bounded alphabets there is a much stronger
[sharp theorem](original-product-entropy.md). The point of (2) is the
absence of any interaction graph restriction, including for dense
quadratic and higher-degree Boolean readouts.

## 2. Noncancellation of a top coefficient on a Boolean cube

On \(\{0,1\}^R\) always use the unique multilinear representative of a
function. For fixed \(e\ge1\) and \(d\ge2\) there is a number \(m(e,d)\)
such that, if the degree-\(e\) monomials of a degree-\(e\) real function
\(P\) contain a matching of that size (pairwise disjoint supports with
nonzero coefficients), then \(P^d\) has degree exactly \(de\).

Indeed list the matching as ordered rows of \(e\) columns each and
restrict attention to monomials supported on their union. For each
\(r\le e\), colour an ordered increasing \(r\)-subset of the rows by
the sign vector, allowing zero, of **all** coefficients on exactly
these rows with total degree \(e\). A position of this vector is a
word \(w=(S_1,\ldots,S_r)\) of nonempty column subsets, with
\(\sum |S_i|=e\). By the finite Ramsey theorem successively for the
finitely many uniformities, a sufficiently large matching gives
\(de\) rows on which each of these colourings is constant. A
one-row word is nonzero by choice of the matching.

Take \(r\) maximal with some nonzero word in this homogeneous array.
Order the nonempty column subsets by any total order, and let \(w_0\)
be the lexicographically largest nonzero word of this length. Take
the lexicographically largest **shuffle** \(W\) of \(d\) copies of
\(w_0\) (each copy retains its internal order). On the first \(dr\)
selected rows consider the monomial with column subsets prescribed by
\(W\). It has degree \(de\). In its coefficient in \(P^d\), only
disjoint degree-\(e\) monomials can contribute: any repetition or
smaller degree would reduce the size of the union. Every nonzero
factor touches at most \(r\) rows, so to cover \(dr\) rows each must
touch exactly \(r\) and **no row is split** between two factors.
Consequently \(W\) is a shuffle of the \(d\) contributing words.

Every word is \(\le w_0\). If any were strictly smaller, replace each
by \(w_0\) in that same interleaving of positions. The first changed
letter would increase, contradicting maximality of \(W\). Thus all
words are \(w_0\), and by homogeneity every product has the same
nonzero sign. At least one product occurs by construction of the
shuffle. This proves the assertion. Same **multiset** of column
subsets alone would not justify the argument about signs.

## 3. A true vertical witness from a finite injective table

Choose
\[
                   R=1+\sum_{e=1}^D e\,m(e,d).
\]
For any injective \(P:\{0,1\}^R\to\mathbb Z\) of degree at most \(D\),
there is a nonzero vertical word for its image at order at most \(K\)
from (2). If the current degree is \(e\ge1\) and there is a matching
as in §2, take an alternating difference of the \(de\) variables of
a nonzero top term of \(P^d\), fixing the other variables. It is the
corresponding nonzero coefficient; for \(P^j,\ j<d\), the same
difference vanishes by degree. This uses \(2^{de-1}\) readings on
each side. If there is no such matching, the union of a maximal
matching covers all the degree-\(e\) terms, and fixing its fewer than
\(e m(e,d)\) variables reduces the degree while preserving injectivity
on the remaining cube. Iterate. At least one variable would remain
at degree zero, contradicting injectivity. This proves the witness
statement, with repetitions for padding to order \(K\) permitted.

## 4. Genuine density, and a prime that removes many defects at once

The number \(r\) of original digit positions is \(O(\log N)\). Take
floors of all table entries in (1) and freeze one most common integer
discrepancy. There are \(N^{o(1)}\) choices because there are only
\(O_D((1+r)^D)\) tables. We retain \(N^{1-o(1)}\) words on which
\(x\) is exactly an integer sum of these tables and a constant.

Group coordinates into \(R\) blocks each of volume at least
\(N^\sigma\), possible for instance with \(\sigma=1/(2R)\) under
the subpower alphabet assumption by greedily balancing log-volumes.
Choose \(0<\theta<\sigma/2^R\). If \(|D_K|\le N^{\theta/2}\),
a prime \(q\in[N^\theta,2N^\theta]\) divides none of its nonzero
members, since each has absolute value at most \(2KN^{dC}\) and
hence only \(O_{K,d,C,\theta}(1)\) such prime factors. The available
prime count in the dyadic interval is \(\gg N^\theta/\log N\).
Restrict the true words further to one common \(x\bmod q\). This
leaves density at least \(N^{-\theta-o(1)}\).

Choose two independent uniform settings for each whole block.
Iterating conditional Jensen over blocks, the probability that all
\(2^R\) corners are in the restricted set is at least
\(N^{-2^R\theta-o(1)}\). Repetition within any block has total
probability at most \(R N^{-\sigma}\). So a grid exists with all
settings distinct within their own blocks. On its \(R\) Boolean
selectors, each table in (1) depends on at most \(D\) selectors,
even though a block may contain many letters. Hence the true readout
has degree at most \(D\) and is injective. Section 3 gives a nonzero
member of \(D_K\) divisible by \(q\), impossible. This proves (2)
with \(c=\theta/2\). It does not replace a high-dimensional dense
set by an assumed axis-aligned subcube.

## 5. Consequences and boundary

By the [signed-to-positive transfer](original-product-entropy.md)
at a sufficiently small loss, one positive fibre at a fixed fold has
at least \(N^{c/2}\) different true readings. The same signed
conclusion on any further full-exponent subcollection and the
[projected equivalence](original-projected-high-vertical-equivalence.md)
exclude projected full-exponent high sets of measure \(N^{-o(1)}\)
and indeed give exponent at most \(-c\). This is not exponent
\(-d\). A small number of possible defects relative to \(N^d\)
does not suffice in §4: the most common colour could be too sparse
to support the grid.

[Exact checks](../experiments/original_shuffle_vertical.py) exercise
the ordered-shuffle issue, a signed quadratic readout on an injective
Boolean cube, and genuine fixed-weight words with no single-bit edge
but a complete block cube. The linear binary interval is the same
fifth-scale calibration as in the [product theorem](original-product-entropy.md).
Next test whether short local interactions permit recovery of nearly
the full exponent in (2). For arbitrary sparse inputs even the
fixed-order nonzero-witness assertion is still open. In particular
nothing here proves the unrestricted scalar cubic eighth moment.
