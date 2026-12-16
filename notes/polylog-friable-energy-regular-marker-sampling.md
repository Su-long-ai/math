# Regular real clumps, and a genuine obstruction to isolating a bracket coordinate

16 December 2026 UTC. **Conditional structure of a hypothetical large
row, not an energy upper bound.** The positive sampling result reduces
the number of slots in the [height obstruction](polylog-friable-energy-adelic-bracket-height.md)
from \(L^4\) to any fixed power above \(L^{1/2}\). A second sampling
shows that even the stated real separation, uniform sign variances,
and closeness of mean profiles do not suffice to force a short trade
through the anchor by deleting masks. The latter obstruction uses
*true books of the row*, not an abstract incidence model.

## 1. More economical regular sampling

Use the literal setup of the height note:
\[
 x_i+y_i=h,\qquad x_i=c_x a_i,\quad y_i=c_y b_i,\quad
 (x_i,y_i)=1,\quad x_i,y_i\asymp h,\quad L=\log h,
\]
with squarefree variables on disjoint prime palettes up to
\(Y=O(L^{3/2})\), separate from the fixed factors. Assume at least
\(h^\lambda\) distinct books, \(0<\lambda<1\) fixed. Define a probability
vector \(v_i\) by putting \((\log p)/(2L)\) at each variable prime of
\(a_i b_i\), with the remaining mass at a dummy atom.

For **any fixed** \(\alpha>1/2\), \(k=2m\asymp L^\alpha\), one
can take two groups of \(m\) distinct books with all the following
properties. Write \(A\) for the upper group, \(A^c\) for the lower.
The ratio of the larger group width in \(x_i\) to the gap between
the groups is at most \(h^{-\rho}\), where
\(\rho\asymp_\lambda(\log L)^{-3}\). The mean \(v\)'s differ by
\(o(1)\) in \(\ell^1\), and in either group every sign statistic
\(\langle b,v\rangle\), \(b\in\{-1,1\}^{\{\mathrm{atoms}\}}\),
has variance at most \(\sigma^2\), \(\sigma=(\log L)^{-6}\).

Indeed the original entropy refinement supplies the two population
clumps with the variance bound \(\sigma^2/4\) before final sampling.
The same argument works with the gap in place of the distance
between chosen anchors, by reducing the constant in \(\rho\).
Only the empirical step changes. With \(g\) independent observations
and independent fair signs \(\epsilon_i\), one has
\[
 \mathbb E\sup_b \left|g^{-1}\sum_i\epsilon_i\langle b,v_i\rangle\right|
 \le g^{-1}\sum_p\left(\sum_i\mathbb E v_i(p)^2\right)^{1/2}
 \ll L^{1/4}/\sqrt g .                                      \tag{1}
\]
Here the dummy atom costs \(g^{-1/2}\); for the rest use
\(\pi(Y)\ll Y/\log(2Y)\) and \(\sum_p v_i(p)^2\ll\log L/L\)
on the non-dummy part.

The expected uniform empirical errors of both the first and second
moments are at most a constant times (1). To see this, subtract an
independent copy, interchange observations and their copies by
independent signs, then use the triangle inequality. For second
moments use contraction for \(t^2\) on \([-1,1]\): a Lipschitz
function of constant 2 replacing a coordinate in a signed supremum
costs at most the replacement \(t\mapsto 2t\). Indeed after conditioning
on all other signs the two suprema for that sign combine as
\(\frac12\sup_{b,b'}(a_b+a_{b'}+\phi(t_b)-\phi(t_{b'}))\);
bound the difference by \(2|t_b-t_{b'}|\) and exchange \(b,b'\).
For an absolute supremum adjoin a zero test and use the sum of the
positive and negative suprema. This argument also applies to \(g\)
independent **batches** of equal size with arbitrary dependence
inside each batch: in the signed average take the triangle
inequality over within-batch positions before using (1).
Taking \(g=m\) and Markov proves the claim; repetitions have
negligible probability.

For clarity the [simultaneous lattice conclusion](polylog-friable-energy-adelic-bracket-height.md#4-a-large-gap-for-every-lift-nonzero-at-the-selected-coordinate)
continues to hold at this smaller \(k\). Write \(J_p\) for the
variable scope, \(n_p=|J_p|\), \(d_p(S)=2|S\cap J_p|-n_p\) and
\(D_S=\prod_p p^{\lfloor|d_p(S)|/2\rfloor}\) on middle masks. The
same sign test gives
\[
 \log_h D_A=o(k),\qquad
 \max_S\log_h\frac{D_S}{(D_S,D_A)}
          \ll k\sigma+Y/L=o(\rho k).
\]
All error comparisons used there remain strict:
\((k+Y)/L=o(\rho k)\) and
\(\sqrt k\,L^{1/4}\log L=o(\rho k)\).
In particular, for an integral balanced bracket vector \(c\) with
\(D_S\mid c_S\) at every mask and \(c_A\ne0\),
\[
       \log_h\|c\|_\infty\ge
                \max_S\log_h D_S+(1/2-o(1))\rho k .
\]
This is a lower bound, not the required simultaneous upper lift.

## 2. A different choice of regular clumps: true marker columns

Fix \(g=\lceil L^{3/5}\rceil\) and an integer \(b\) such that
\(k=2gb\asymp L^\alpha\) for fixed \(\alpha>6/5\).
Under the **same row hypothesis** we can arrange all the properties
of Section 1, now with each group partitioned into \(g\) blocks
of \(b\) books, with this additional property:

* There are \(2g-1\) first-palette primes such that membership in
  each scope is constant throughout each block, the scope contains
  equally many blocks from the two groups, and their \(0/1\) block
  columns span \(\sigma_0^\perp\), where
  \(\sigma_0=(1,\ldots,1,-1,\ldots,-1)\) has \(g\) of each sign.
* In fact this span survives deletion of \(c d/\sqrt g\) of the
  available balanced columns for an absolute small constant \(c>0\),
  where \(d\asymp_\lambda L/\log L\) is specified below.

Here and below these existence assertions allow the choice of the
sample. They do not hold by assumption on every regular sample.

### A shared shattered bank

Order the true books by \(x_i\) and split them into disjoint consecutive
packets of \(\lfloor h^{\lambda/2}\rfloor\) books, ignoring a remainder.
The first-palette supports are injective. Take
\(d=\lfloor\lambda L/(2\log L)\rfloor\). By the elementary
[shattering count](polylog-friable-energy-shattered-rank.md#1-three-coordinates-give-a-large-bank-of-genuinely-shattered-frames),
each packet shatters at least one set of \(d\) primes: the number
of possible smaller sets is at most
\[
     \sum_{j\le d}\binom{\lfloor Y\rfloor}j
                 \le \exp((\lambda/4+o(1))L).
\]
If the universe is smaller than \(d\), the assumed row is already
impossible. The estimate follows by the usual binomial bound,
enlarging the universe to \(O(L^{3/2})\) if needed.
The same count of choices shows that at least \(h^{\lambda/5}\)
packets share one such bank. Keep a power of two of these packets,
\(2^a\) with \(a\gg_\lambda L\), and in each keep one true book per
marker pattern \(\omega\in\{0,1\}^d\). Start uniformly on this
stock. The ordered packet index and \(\omega\) are independent
and uniform.

### Keep the pattern distribution broad through refinement

Reveal the \(a\) bits of **packet rank**, not digits of a point
inside a packet, in \(N=\lceil(\log L)^3\rceil\) consecutive stages
of lengths \(B\asymp_\lambda L/N\) differing by at most one.
After each stage make the same sign refinements as in the
[height lemma](polylog-friable-energy-adelic-bracket-height.md#1-literal-input-and-a-two-scale-sampling-lemma):
at most \(M=\lceil(\log L)^{32}\rceil\) binary splits on a path,
stopping at variance at most \(\sigma^2/4\). The total available
mutual information about one random atom is \(O(\log L)\);
each active split charges \(\gg\sigma^4\) in expectation, by
the centered sign split and Pinsker. Hence the probability of
ever hitting the cap is \(o(1)\). At a uniformly chosen stage the
expected information from parent to refined child about the atom
is \(O(\log L/N)=o(1)\), so outside probability \(o(1)\) their
mean vectors differ by \(o(1)\) in \(\ell^1\).

At each fixed packet prefix there are at most \(2^{NM}\) refinement
histories. The total mass of cells of density below
\(2^{-2NM}\) relative to that prefix is at most \(2^{-NM}\)
of its mass. Thus along a random path all encountered cells
have density at least \(2^{-2NM}\) with probability \(1-o(1)\).
Use only stages in the first half; the information bound loses
at most a constant. A parent of the stated density therefore
exists with \(1-o(1)\) of its mass in children satisfying all
the requirements above. Each next rank prefix has conditional
probability at most \(2^{-B+2NM}\) there. Take one good refined
child in each occupied good prefix, getting at least
\(2^{B-O(NM)}\) children. They lie in disjoint ordered physical
intervals because their original packet prefixes do. Each
child has exponentially many books since at least a fixed
fraction of rank bits are still free and its density is at
least \(2^{-2NM}\).

Sort the child widths in \(x\) into \(O(L)\) dyadic ranges.
In the largest range take the two extreme children. Their
width-to-gap ratio is \(2^{-B+o(B)}\) or smaller, since all
intermediate children in that range have comparable width.
Their two means are close to their common parent's, and each
has the desired population variance. Crucially, the marginal
law of \(\omega\) in either child is bounded above by
\(2^{2NM}\) times the uniform law: before sign refinement the
complete rank prefix has exactly uniform pattern law. This
argument would not follow simply by conditioning on an
arbitrary narrow real interval.

### Batch sampling and the hyperplane test

From each child take \(g\) independent marker patterns from its
own marginal. At each pattern take \(b\) independent books
conditionally, giving independent batches as in (1). A fixed
pair of slots in one batch agrees with probability at most
\(2^d/|\text{child}|\): average the reciprocal conditional
fibre size. Distinct batches have independent single-slot
marginals. Thus with probability \(1-o(1)\) all books are
distinct, and (1) with \(g=L^{3/5+o(1)}\) also gives the
desired empirical mean and variance conclusions.

First pretend the \(2g\) patterns are uniform and independent.
Each of the \(d\) columns is then independent and balanced with
probability \(\binom{2g}g/4^g\asymp g^{-1/2}\). Conditional on
balance, any proper subspace of \(\sigma_0^\perp\) misses the
column with probability bounded below by an absolute constant.
Indeed take a linear functional vanishing on the subspace but
not on \(\sigma_0^\perp\). If two coefficients in one half
differ, interchange these two bits; they are unequal with
probability bounded below (complement the second half to get
a uniform middle mask), and then at most one ordering gives
zero. If the coefficients are constant within each half,
the functional on a balanced column is a nonzero multiple
of its common half-count, zero only at the all-zero column.

For redundancy, if some proper subspace generated by balanced
columns contains all but \(c d/\sqrt g\) balanced columns,
it has a basis of at most \(2g-2\) of the columns. Union bound
over these choices, conditioning on them: each remaining column
is balanced and outside that span with probability
\(\gg g^{-1/2}\), independently. A binomial lower-tail bound
gives total failure probability at most
\[
      \exp(O(g\log d)-\Omega(d/\sqrt g)).
\]
The actual pattern laws cost a density factor at most
\(2^{4gNM}\); the result is still \(o(1)\), since
\(d/\sqrt g\gg g(\log L)^{36}\). This concludes Section 2.

## 3. What fails for support deletion

Consider the regular sample of Section 2. Keep masks satisfying
\[
   |d_p(S)|\le |d_p(A)|+r_p
                          \quad\text{at every variable prime}. \tag{2}
\]
For any fixed \(C\), the natural choice
\(r_p=C\sqrt{n_p}\log L\) is enough for the following negative
conclusion. It also holds for arbitrary nonnegative allowances
with
\[
                \sum_p r_p\log p=o(kL/g^{3/2}).               \tag{3}
\]
For (3) restrict the marker bank in the construction to primes
\(p\ge L^{1/2}\) by discarding smaller ones after shattering,
which costs \(o(d/\sqrt g)\) columns. By redundancy we can
choose a spanning basis of the balanced columns with
\(r_p=o(k/g)\) throughout: the number of columns with
\(r_p\ge\epsilon k/g\) is \(o(d/\sqrt g)\) for some
\(\epsilon=o(1)\) tending to zero sufficiently slowly.
For the natural choice the same bound follows directly from
\(g\sqrt k\log L=o(k)\). In either case the sum of the
basis allowances is \(o(k)\).

For every surviving \(S\), there is a polynomial on Boolean
bits, of degree at most
\[
                         |S\triangle A|+b+o(k),                \tag{4}
\]
nonzero at \(S\) and zero on all other surviving masks. Indeed,
for each basis prime take a univariate filter in the count
on \(J_p\), selecting the count of \(S\) among the allowed
integer values. Since \(d_p(A)=0\), its degree is at most
\(\lfloor r_p\rfloor\). Their product fixes all \(2g\) block
counts up to one multiple of \(\sigma_0\). A further degree-\(b\)
filter in the first block count fixes that multiple. Finally
pin the \(|S\triangle A|\) moved slots to their values in
\(S\). Within each upper block these pins already specify
all its missing members, and in each lower block all its
included members. Hence only \(S\) remains. Multilinearizing
cannot increase the degree.

Consequently a vector supported in (2) with all inclusion sums
zero up to degree \(m-o(k)\) must have \(c_A=0\), indeed
\(c_S=0\) for every fixed positive margin
\(|S\triangle A|\le m-\epsilon k\) for large \(L\).
This applies even to arbitrary real coefficients. The ordinary
bracket supply vanishes on precisely the target neighborhood
one might have hoped to retain in this particular sample.
This does **not** contradict the large-rank supply elsewhere.
Nor does it preclude a different choice of sample, larger
allowances, or the weighted divisibility lattice in Section 1,
which does not require zero outside a hard cut.

[Finite replay](../experiments/polylog_friable_regular_marker_sampling.py)
checks the spanning mechanism, the filters, and their degree
on small block systems. No asymptotic large true row is assumed
to exist by those tests.
