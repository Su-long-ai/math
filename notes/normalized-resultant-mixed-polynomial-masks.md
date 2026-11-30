# Bivariate power-class masks on the genuine normalized-resultant table

We extend the [shifted-product Jacobi sieve](normalized-resultant-jacobi-sieve.md)
to actual polynomial masks in both labels, not only to functions of
their product. The extension cuts additional marked strata. No such
polynomial or separable class condition is forced for the general
collision.

Use the [nonresonant \(r,H\) profiles](normalized-resultant-profile-and-signed-mean.md)
at exact \(d\ne0\), whose exact squared norms are \(O(M^\eta n^4)\).
Keep the actual dominant prime \(p\sim P\) with \(p\mid\Theta=d-rH\),
\(p\nmid drH\), and \(\Theta\ne0\). At a cell \(i=(p,d,a,j)\) use
the actual matched residues \(a=r\bmod p,\ H\bmod p=d/a\).
The optional \(j\) is a **fixed common bank** before varying \(p\),
e.g. the respective actual normalized resultant residues modulo an
independent modulus. Let \(J\) be the true banked paired mass before
the dominant-prime test. The squared totals on each side of these
same banks equal \(J\) (or are dominated by \(J\) if separately
trimmed). The exact zero branch \(\Theta=0\) costs
\(O(M^\eta Pn^4)\) absolutely over these primes.

At each cell supply a bounded-degree rational polynomial
\(F_i(X,Y)\) of polynomial coefficient height. We test actual
nonzero values under
\[
 [F_i(r,H)] =
 A_i(\text{first actual block}) B_i(\text{second actual block})
               \quad\text{in }\mathbb Q^\times/\mathbb Q^{\times k}.
 \tag{1}
\]
The two class representatives may be arbitrary polynomial-height
nonzero rationals, separately supplied by the two individual
blocks and common cell but independent of the opposite sample and
of the **external** test prime. Different exact twists at one
scalar label are allowed. Fix \(k\ge2\) throughout.

## 1. Average at a single external scale, with no local support cutoff

Take distinct external primes \(q,s\sim Q\) with \(q,s\equiv1\bmod
2k\) and choose characters of exact order \(k\).
Let \(Z\asymp_k Q/\log(2Q)\) denote their band population.
At each cell, count with its actual two weighted arrays of \(r,H\).
For either nonnegative array \(u_i\), let \(E_i(m)\) be the squared
counting norm after projection modulo \(m\). Summed over all cells,
\[
 \frac1{Z^2}\sum_{q\ne s}\sum_i E_i(qs)
        \ll_\eta M^\eta(Pn^4+J/Z^2).                      \tag{2}
\]
Indeed equal exact labels, summed over the disjoint cells at
a fixed \(p\), cost at most the exact fourth-scale norm. Unequal
labels in the same cell and \(qs\)-bucket have one fixed nonzero
polynomial-height difference divisible by all three primes.
There are only boundedly many divisor labels in each fixed
positive-power band. The unequal-pair weights summed *before*
marking by \(p\) are at most the squared same-bank totals \(J\)
on either side. No physical support estimate in the \(r\) variable
is being invoked. Any phase twists applied to the individual
samples before projection only lower the bound on the projection
norm, by the triangle inequality in each bucket.

Suppose the local character matrix \(K_q(X,Y)=\chi_q(F_i(X,Y))\)
has counting operator norm \(O(q^\sigma)\), with \(1/2\le\sigma<1\),
at all but \(O(1)\) external primes per cell. Coefficient denominators,
nonzero value numerators, and sample twist height are polynomial
in \(M\). Thus for each tuple on (1) its twisted test is \(1\)
at all but \(O(1)\) external primes. Set it to zero whenever an
exceptional prime or necessary unit restriction occurs; in
particular \(q\mid p\) is excluded if \(F_i\) uses \(\Theta/p\),
and \(q\mid d rH\) can be excluded for the unit Mellin kernel.
The absolute square of its prime average is a nonnegative
majorant up to a constant.

The \(q=s\) expansion contributes \(O(J/Z)\): an actual tuple
with \(\Theta\ne0\) has only boundedly many dominant prime labels
\(p\). For \(q\ne s\), the complete matrix is a CRT tensor product
of \(K_q\) and \(\overline K_s\), with norm \(O(Q^{2\sigma})\).
The \(A_i,B_i\) twists are absorbed in the two arrays before
projection. Sum using Cauchy and (2); the upper is
\[
 O_\eta\!\left(M^\eta
    \left[\frac JZ+Q^{2\sigma}(Pn^4+J/Z^2)+Pn^4\right]\right).
                                                               \tag{3}
\]
For precision one may expand over the full independent paired
product in each bank; reintroducing its exact \(\Theta=0\)
part costs at most \(O(M^\eta Pn^4)\), since every test has
absolute value at most one. The nonzero-sieve diagonal then
has the claimed \(J/Z\) bound. One cannot insert arbitrary
nonproduct selections inside the signed expansion; instead
enlarge the desired marked nonnegative count to the full
paired product first.

If \(J/(Pn^4)\) is at least a fixed positive power, choose
\(Q\asymp\sqrt{J/(Pn^4)}\), in a positive-power band distinct
from \(P\asymp n^{1+\kappa}\) at critical density. Then (3) is
\[
                     O_\eta(M^\eta J^\sigma(Pn^4)^{1-\sigma}) .
                                                               \tag{4}
\]
This may be multiplied by \(J_0\) for a cell-adaptive list of
\(J_0\) selectors, using one sieve for each list position.

**Direct variant.** Do not impose a dominant prime at all;
use cells \((d,j)\), replace \(Pn^4\) by \(n^4\), and omit
the condition \(p\mid\Theta\) and any use of its labels.
Unequal projections now charge divisor pairs \(q,s\) only
and the diagonal mass is \(J\), giving the same proof.
For a high \(J\) this gives \(O(M^\eta J^\sigma n^{4(1-\sigma)})\).
Uniformly \(J\le T\ll M^\eta n^6\), even with small \(J\) one
may simply use \(Q\asymp n\) for an absolute
\(O(M^\eta n^{4+2\sigma})\) upper. In particular
\(\sigma=1/2\) gives fifth scale, \(\sigma=3/4\) gives
\(n^{11/2}\) and still a power below any high marked energy
in the optimised comparison.

## 2. Optimal norm when one label is affine

If \(F_i(X,Y)=A(Y)X+B(Y)\) with \(-B/A\) nonconstant and
of bounded degree over \(\mathbb Q\), then \(\sigma=1/2\).
Over a good \(q\), on columns \(A(y)\ne0\),
\[
 K_q(x,y)=\chi_q(A(y))\,\chi_q(x-z(y)),\qquad z=-B/A.
\]
Pushing the column array through \(z\) costs only a bounded
operator factor: each fibre has size at most \(\max(\deg A,\deg B)\)
since \(B+\lambda A\) is not identically zero at any \(\lambda\).
The remaining additive Paley convolution has operator norm
\(\sqrt q\) by the additive Fourier transform of \(\chi_q\).
The boundedly many excluded \(A(y)=0\) columns have
Hilbert--Schmidt norm \(O(\sqrt q)\). Nonconstancy and
\(A\not\equiv0\) persist outside primes dividing one nonzero
coefficient determinant and one chosen coefficient, both
of polynomial height after denominator clearing. The same
argument holds if the variables are reversed. This is not
restricted to product masks.

For instance a cell may supply arbitrary bounded-degree
\(G_i\) and test the class of \(\Theta/p+G_i(H)\), whose
root map is \((d+pG_i(H))/H\). The criterion is exactly
that this map be nonconstant; e.g. \(d+pG_i(0)\ne0\)
suffices. If additionally \(A,B\) are coprime over
\(\mathbb Q\), exact \(F_i=0\) costs only
\(O(M^\eta Pn^4)\) over dominant primes: fix the actual
outer two chords, hence \(d,H\) and its matched cell,
and the equation determines at most one \(r\); use the
exact \((d,r)\) divisor bound. Coprimality excludes a
full last-variable fibre in this optional zero calculation.

## 3. A general nonpower mixed factor

Suppose \(F_i\) has a rational irreducible factor of positive
degree in both \(X,Y\) with multiplicity not divisible by \(k\).
Then (4) holds with \(\sigma=3/4\). In particular the upper
is \(O(M^\eta J^{3/4}(Pn^4)^{1/4})\) inside the dominant cells.

**Numerically good reductions.** Clear denominators and take
primitive integer rational-irreducible factors \(G,G_1,\dots\)
of \(F_i\), with \(G\) the indicated mixed factor.
All have polynomial coefficient height. For example substitute
\(X=Z,Y=Z^{D+1}\) with \(D\) a fixed total degree bound; the
coefficients do not merge, the univariate factors have bounded
degree, and the elementary root bound gives polynomial height
for the factor coefficients (their leading coefficients divide
the leading coefficient of the integer product). The content of
\(G\) when viewed in \(\mathbb Q[Y][X]\) is constant by
irreducibility and positive \(X\)-degree, and conversely for
\(\mathbb Q[X][Y]\). For each direction, the coefficient
polynomials therefore have gcd one over \(\mathbb Q\) in the
other variable. Their univariate Bézout identity, with
denominators cleared, gives a **nonzero polynomial-height
integer** as a combination of those coefficients. This follows
by solving the bounded-degree combination system by minors.
Exclude its prime divisors. The reduced \(G\) then has no pure
coordinate factor even over the algebraic closure: if a pure
factor existed its root would annihilate all those coefficients.

Preserve both positive degrees by nonzero coefficient tests.
Because rational \(G\) is primitive in \(\mathbb Q[X][Y]\)
and irreducible, its resultant with \(\partial_Y G\) is
nonzero as a polynomial in \(X\) in characteristic zero.
Likewise \(\operatorname{Res}_Y(G,G_j)\) is nonzero for each
other factor of positive \(Y\)-degree, by Gauss's lemma and
distinct irreducibility. Exclude primes dividing a chosen
nonzero coefficient of each resultant. Hence every absolute
factor of the reduced \(G\) is mixed and simple, and occurs
in no other reduced rational factor. Its multiplicity in
\(F_i\bmod q\) is the original one, not divisible by \(k\).
These exclusions are a bounded list of divisibility conditions
on nonzero polynomial-height integers for each cell, hence
cost only \(O(1)\) external primes in a fixed power band.

**Operator estimate.** In a good field choose an absolutely
irreducible mixed factor \(g\) of the reduction with exponent
\(e\not\equiv0\bmod k\). Except for \(O_D(1)\) rows \(x\),
the specialized \(g(x,Y)\) has full positive degree,
simple roots (as \(q>D\)), and no roots shared with other
factors in \(F_i\). Use their leading coefficient,
discriminant and pairwise resultant tests in the row parameter,
also deleting pure \(X\)-factor zeros. On such a row one root
\(\beta\) of \(g(x,Y)\) has exponent \(e\) in \(F_i(x,Y)\).
The polynomial \(F_i(X,\beta)\) is not identically zero: a
pure \(Y\)-factor \(Y-\beta\) would have been avoided at this
row. Thus at most \(O_D(1)\) other rows \(x'\) even share
this root. For every remaining \(x'\),
\(F_i(x,Y)/F_i(x',Y)\) cannot be a geometric \(k\)-th power.
The correlation of the two character rows is \(O_D(\sqrt q)\)
by the one-variable complete rational-function
[Weil bound](https://arxiv.org/abs/2211.08452), Lemma 3.1,
with \(O_D(1)\) additional excluded zeros if needed. The
finitely many exceptional correlations per row are at most \(q\).
The good-row Gram matrix then has absolute row sum
\(O_D(q^{3/2})\), giving norm \(O_D(q^{3/4})\) for the
character matrix. Restoring the \(O_D(1)\) bad rows contributes
only \(O_D(\sqrt q)\) in Hilbert--Schmidt norm. Any restriction
of rows or columns retains this operator bound.

The mixed-factor condition is real. For
\(F_i(X,Y)=A(X)B(Y)Q(X,Y)^k\), the character matrix is a
rank-one outer product away from the \(O_D(q)\) zero entries
of \(Q\); on rows/columns where \(A,B\ne0\) its norm can be
\(q-O_D(\sqrt q)\), by the reverse triangle inequality and
the Hilbert--Schmidt norm of those deleted entries. Such a
separable class is not a generic mixed case. The proof also
does not handle a joint, nonsplitting twist depending arbitrarily
on both actual blocks simultaneously.

The genuine positive dominant mark \(p\mid d-rH\) is still
only a divisibility extraction. The mixed and affine polynomial
masks above are new possible upper tests on its survivor
distribution, not a deduction of those tests from the scalar
identity.

