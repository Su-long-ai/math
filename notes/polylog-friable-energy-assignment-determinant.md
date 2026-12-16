# Assignment determinants: replace worst masks by a transport cost

16 December 2026 UTC. **A necessary condition, not an upper bound
on the whole smooth sum row.** This is a square-minor test on a
family of assignments. It does not require a common denominator
over all entries, or a small integer lift through a prescribed
mask. It uses the once-per-prime minimum over *permutations*,
not the sum of separate row minima. A special case also has a
combinatorial barrier, described below.

## 1. The test

Let \(h>1\), \(L=\log h\). Given \(R\) assignments of \(n\)
nonzero rational numbers \(a_{ji}\), suppose all are units
congruent to one modulo \(h\) (rational denominators are prime
to \(h\)). Choose \(R\) distinct masks
\(s\in G\subseteq\{0,\ldots,M\}^n\). Use
\[
 E_{j,s}=\prod_i a_{ji}^{s_i},\qquad
 \bar s=R^{-1}\sum_{s\in G}s,\qquad
 b_{j,p}=(v_p(a_{ji}))_{i=1}^n.
\]
The motivating example has \(a_{ji}=-x_{ji}/y_{ji}\) with
\(x_{ji}+y_{ji}=h\) from the
[private sum row](polylog-friable-energy-adelic-bracket-height.md#1-literal-input-and-a-two-scale-sampling-lemma).
The same true book may occur many times. Arbitrary integral
products of the signed ratios, including 1, are also allowed.

Let \(F_l(G)\) be the restrictions to \(G\) of rational polynomials
of total degree at most \(l\); put \(F_{-1}=0\). Use the degree
list \(d_1,\ldots,d_R\) in which \(l\) occurs
\(\dim F_l-\dim F_{l-1}\) times. In particular
\[
 D=\sum_{j=1}^R d_j =\sum_{l\ge1}(R-\dim F_{l-1}).
\]
This definition terminates by coordinate interpolation. Define the
total cost
\[
 \mathcal C=\sum_p\log p\left(
      \sum_j b_{j,p}\cdot\bar s-
           \min_{\pi}\sum_j b_{j,p}\cdot s_{\pi(j)}\right),       \tag{1}
\]
with \(\pi\) running over bijections from rows to masks. Each
bracket is nonnegative by averaging over bijections. A different
bijection is allowed at each prime. Replacing the minimum by
the sum of independent row minima would give a *larger* upper
resource and can lose information.

Assume \(\det E\ne0\). Write
\[
          E^*_{j,s}=
        E_{j,s}\exp\left(-\sum_i\bar s_i\log|a_{ji}|\right).
\]
Then, without any sign or comparability assumption,
\[
                \boxed{\quad
           \mathcal C\ \ge\ L D-\log|\det E^*|.\quad}          \tag{2}
\]
For instance if each \(|\log|a_{ji}||\le C_0\), Hadamard gives
\(\log|\det E^*|\le R(C_0 nM+\frac12\log R)\).

There is a stronger real estimate when the signs in each column
of the assignment array agree, and the column log-ratios are
close. Put
\[
 \omega=\max_{j,s}\left|\sum_i(s_i-\bar s_i)
                                  \log|a_{ji}/a_{1i}|\right|.
\]
For \(R>1\), a nonzero determinant forces \(\omega>0\), and
\[
 \boxed{\quad
 \mathcal C\ \ge\
 (L-\log\omega)D +\sum_j\log(d_j!)-R(\log R+\omega).\quad}     \tag{3}
\]
In particular, if all entries are signed ratios in a single
real clump of log-width at most \(h^{-\delta}\), then
\(\omega\le nM h^{-\delta}\). This gives the extra
\(\delta L D\) up to the displayed elementary losses; it does
not require the ratio itself to be near one in the reals.

## 2. Proof

At every prime of \(h\), the row entries modulo \(h^l\)
are given by truncating
\[
   \prod_i (1+(a_{ji}-1))^{s_i}
    =\sum_{\nu}\prod_i\binom{s_i}{\nu_i}(a_{ji}-1)^{\nu_i}
\]
to \(|\nu|<l\). This is a vector in \(F_{l-1}\) with entries
integral at the primes of \(h\). No factorial is divided out
of an integer congruence.

Choose an integral unimodular column change adapted to the
nested lattices \(F_{l-1}^{\perp}\cap\mathbb Z^G\). This is
possible by extending bases from smaller to larger lattices:
each is saturated, including inside the next one, so the
successive quotients are free abelian. A column of depth \(d_j\)
annihilates every row of degree below \(d_j\). The changed
column is thus divisible by \(h^{d_j}\) in the rationals whose
denominators are prime to \(h\). It follows that
\(v_p(\det E)\ge Dv_p(h)\) for \(p\mid h\). At every other
prime, the determinant expansion gives
\[
                v_p(\det E)\ge
                  \min_\pi\sum_j b_{j,p}\cdot s_{\pi(j)} .
\]
The right side is zero at the primes of \(h\). The product
formula for the nonzero rational determinant, together with
\(\sum_p v_p(a)\log p=\log|a|\), proves (2).

For (3), discard the common sign of each column and divide
that column by \(\prod_i|a_{1i}|^{s_i-\bar s_i}\); these
divisors have product one. The new entries are exponentials
of linear functions of \(s-\bar s\) of magnitude at most
\(\omega\). Take a real orthonormal column change adapted
to the same degree filtration. On a column of depth \(d\),
subtract the exponential Taylor polynomial of degree \(d-1\)
before pairing. The error per original entry is at most
\(e^\omega\omega^d/d!\), also valid for \(d=0\). By Cauchy
and then the column norm, the new column has Euclidean
length at most \(R e^\omega\omega^d/d!\). Hadamard gives (3).

## 3. A nonvanishing design from arbitrary genuine pairs

Choose two true signed ratios of distinct magnitudes in each
slot, denoted \(a_i^{(0)},a_i^{(1)}\), the second of larger
magnitude. For any binary family \(G\), index the rows by
\(T\in G\) and take \(a_{Ti}=a_i^{(T_i)}\). Dividing the
columns of \(E\) by \(\prod_i(a_i^{(0)})^{s_i}\) leaves
\[
             K_{T,S}=\prod_{i\in T\cap S} w_i,
                 \qquad w_i=a_i^{(1)}/a_i^{(0)}>1 .
\]
This is positive definite: expand
\(K_{T,S}=\sum_{I\subset T\cap S}\prod_{i\in I}(w_i-1)\)
with non-strict inclusions. The inclusion matrix has full
row rank, already on columns indexed by \(G\), by ordering
the sets by size. Thus all principal families work, with
no genericity assumption. One may compute (1) using the
ratios \(w_i\) in place of the original pair, since the
subtracted column baselines cancel. In a clump (3) retains
the real gain.

For the full binary cube \(D=n2^{n-1}\). This particular
case is not enough: the two slots of each choice alone
already obey the product-formula separation for \(w_i-1\).
On subfamilies the matching problem in (1) can change.

## 4. A barrier to the simple presence/absence version

In a related design use one signed ratio
\(a_i=-x_i/y_i\) at each position when \(T_i=1\), and 1
otherwise. Assume \(x_i,y_i\asymp h\), with the numerator
and denominator palettes globally disjoint. This design
does not have the preceding same-column sign hypothesis.
Let \(B_i=\#\{T\in G:i\in T\}\). For \(p\) in the numerator
palette put
\[
 m_p=\min_\pi\sum_{T\in G}\sum_{i\in T\cap\pi(T)} v_p(x_i).
\]
Denominator primes achieve their minimum via the identity
permutation. Thus
\[
 \mathcal C
   = \sum_i \left(B_i\log y_i+
                \frac{B_i^2}{R}\log(x_i/y_i)\right)
                            -\sum_{p\ {\rm numerator}}m_p\log p.
\]
However the subtracted gain always satisfies
\[
             \sum_{p\ {\rm numerator}}m_p\log p
                  \le L\left(\sum_i B_i-D\right).             \tag{4}
\]
Indeed choose a single bijection minimizing total unweighted
overlap \(u=\sum_T |T\cap\pi(T)|\). The left side is at most
\(u L\), since \(x_i\le h\). The polynomial
\[
                        \det(z^{|T\cap S|})_{T,S\in G}
\]
has degree at most \(\sum B_i\), order at zero at least \(u\),
and order at 1 exactly \(D\). For the last assertion expand
by Cauchy--Binet in the inclusion columns as above: each
basis contributes the square of its nonzero integer minor
times \((z-1)^{\sum_{I\ {\rm in\ basis}}|I|}\). The least
sum is \(D\) by greedy basis selection in the degree filtration;
the leading squares cannot cancel. This proves (4), even
without assuming that the signed specialization is nonsingular.
Consequently this transport saving alone cannot reduce the
leading term \(L\sum B_i\) below \(LD\) by a fixed proportion.
This is a limit of one design, not a lower bound on the energy.

## 5. Full binary bilinear assignments also pay the whole leading cost

For \(G=\{0,1\}^n\) let the row masks also run over this cube.
Suppose
\[
                     E_{T,S}=\prod_{i,j} u_{ij}^{T_i S_j}
\]
where \(u_{ij}\) are rational units congruent to 1 modulo \(h\).
If this matrix is nonsingular, the graph of \(u_{ij}\ne1\)
has a perfect matching. Otherwise, by Hall's theorem there is
a set of \(s\) left vertices with only \(t<s\) neighbors.
Fixing all other row bits leaves \(2^s\) rows which, after
common column scalings, depend on only \(t\) column bits;
their rank is at most \(2^t\).

Fix a matching \(i\mapsto\pi(i)\). At each prime \(p\) use
the bijection sending \(T\) to \(S\) with
\(S_{\pi(i)}=T_i\) or \(1-T_i\), independently choosing
the less expensive sign. All off-matching contributions have
the same average as for independent uniform \(S,T\), and
each matching term saves \(|v_p(u_{i,\pi(i)})|/4\) per row.
Thus
\[
       \mathcal C/R\ \ge\
       \tfrac14\sum_i\sum_p |v_p(u_{i,\pi(i)})|\log p .
\]
If each nontrivial \(u=U/V\) in lowest terms is positive and
\(|u-1|\le h^{-\delta}\) with \(\delta>0\), then
\(h\mid U-V\ne0\), so \(V\ge h^{1+\delta}\) and
\(U\ge(1-h^{-\delta})V\). In this regime the last display is
at least \((1+\delta)nL/2-o(n)\), already the main term
of (3). With comparable absolute values but no closeness
requirement, the same argument using
\(h\le |U|+V\) gives \(nL/2-O(n)\).
The assertion is about the lower bound on the *cost* in (1);
it is not a proof that transport lower bounds never sharpen
other designs.

## 6. The rectangular common-mask alternative

Suppose a rectangular family uses one common Boolean mask set
\(G\) and every row of \(E\), after its own rational rescaling to
a primitive integer vector, has entries bounded in absolute value
by \(h^W\). Let \(R\) be its rational rank, \(r=\dim F_{d-1}(G)\)
and let \(d>W\) be an integer. For every integer \(B\ge1\) with
\(RB<h^{d-W}\) one has
\[
               (B+1)^R\le (RB+1)^r.                         \tag{5}
\]
In particular if \(h^{d-W}>2R\), taking
\(B=\lfloor h^{d-W}/(2R)\rfloor\) gives
\[
      R\le r\left(1+
               \frac{\log R}{(d-W)L-\log(2R)}\right).
\]
To see (5), keep any \(R\) linearly independent columns. Map
the integer vectors in \([0,B]^R\) to their pairings with
\(r\) Boolean inclusion monomials spanning \(F_{d-1}(G)\),
restricted to those columns. A collision would give a nonzero
difference annihilating \(F_{d-1}\). Every primitive row pairs
with this difference to a multiple of \(h^d\) by the same
Newton argument; the primitive rescaling is a unit at every
prime of \(h\), since all original entries are. Its absolute
value is at most \(RBh^W<h^d\), contradicting independence.
This test needs a common mask set but no bound on the archimedean
logs of the individual rational bases. It is not valid to
choose a different set of good columns for each row.

## 7. Common residue on the masks suffices, even for composite moduli

In fact in (2), (3) and (5) one can replace the individual
congruences \(a_{ji}\equiv1\bmod h\) with just

* all bases are rational units at every \(p\mid h\);
* within each row the products \(E_{j,s}\) have a **common**
  residue modulo \(h\) on \(G\), allowed to depend on \(j\).

Thus auxiliary bases can be much smaller than \(h\). The real
estimate (3) still requires its own sign and width assumptions.
This extension does not say that one can afford imposing a new
mask restriction for every assignment.

Here is a finite proof of the required column divisibility.
Fix \(p^e\Vert h\), an integer depth \(d\ge1\), one row, and a mask
\(s_0\). Work modulo \(p^{ed}\). For odd \(p\) write all bases as
powers of the same primitive root \(g\), with integer exponents
\(\ell_i\). Then \(m=(p-1)p^{e-1}\) divides
\(\sum_i\ell_i(s_i-s_{0i})\) on \(G\), since \(g\) reduces to a
generator modulo \(p^e\). Write \(A(s)\) for this linear-affine
sum divided by \(m\). It is integer-valued on \(G\) even if its
coefficients have \(p\) in the denominator. We have
\[
 \frac{E_{j,s}}{E_{j,s_0}}\equiv
      (g^m)^{A(s)}
       \equiv\sum_{k=0}^{d-1}\binom{A(s)}k(g^m-1)^k
                                       \pmod {p^{ed}} .
\]
This is the restriction of a rational polynomial of degree
less than \(d\), with integral values on the masks. The expansion
is valid also for negative \(A(s)\) by the integer binomial
series modulo a nilpotent element.

For \(p=2\) use the representation of odd units as
\((-1)^b5^\ell\) (also surjective modulo \(2,4\)). If \(e\ge2\)
the sign cancels in the quotient, since it does so modulo 4,
and the exponent difference of 5 is divisible by \(2^{e-2}\).
Use the same expansion with \(g=5,m=2^{e-2}\).
If \(e=1\), expand the two factors separately with increments
\(-2\) and \(4\), keeping only terms of total degree below \(d\).
All omitted terms are multiples of \(2^d\). These group facts
also follow from \(v_2(5^{2^k}-1)=k+2\) by repeated squaring.

An integer vector killing \(F_{d-1}(G)\) kills each displayed
polynomial **exactly over the rationals**. It thus pairs with
the row to a multiple of \(p^{ed}\) for every \(p^e\Vert h\).
This avoids both factorial losses and an erroneous requirement
that the affine functions have integral coefficients off \(G\).

For the determinant bounds (2) and (3) one can even allow
\(E_{j,s}\equiv r_j c_s\bmod h\) for arbitrary units \(r_j,c_s\).
Divide each column by the first row, equivalently replacing
each \(a_{ji}\) by \(a_{ji}/a_{1i}\). This creates constant
residues and leaves \(\mathcal C,|\det E^*|,\omega\) unchanged.
For (5), however, one must then check the primitive heights
**after** the column divisions.

[Finite replay](../experiments/polylog_friable_assignment_determinant.py)
uses exact rationals for the valuation, cost and nonvanishing
checks and integer polynomial arithmetic for the overlap bound.
