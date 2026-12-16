# A simultaneous height obstruction at one balanced bracket coordinate

2026-12-16 UTC. **Necessary condition on a large true sum row,
not an upper bound on such rows.** The one-prime projection
calculation and the archimedean estimate below give different
answers to two different questions. The projection ideal is exactly
the obvious one; the height of an integral lift must be much larger
than any of the individual diagonal requirements. No bound proving
that the latter is impossible is asserted.

## 1. Literal input and a two-scale sampling lemma

Use the private dyadic positive row in the
[bracket continuation](polylog-friable-energy-bracket-continuation.md).
The following argument needs only the indicated row, not its origin.
Write
\[
 x_i+y_i=h,\quad x_i=c_x a_i,\quad y_i=c_y b_i,\qquad
 x_i,y_i\asymp h,\qquad (x_i,y_i)=1,
\]
where \(a_i,b_i\) are squarefree on two fixed disjoint prime
palettes, both disjoint from the fixed coefficients. Set
\(L=\log h,\ Y=O(L^{3/2})\) for the cutoff. Suppose at least
\(h^\lambda\) distinct books are available for some fixed
\(\lambda>0\). We may assume \(0<\lambda<1\).
This is what an energy failure at an exponent strictly larger
than \(2/3\) provides at the genuine extremal scale: use the
[dyadic private stock](polylog-friable-energy-whole-word-ratio-moments.md#1-exact-private-cutoff),
fix a first book and hence the sum, and remove the common gcd
of the opposite books (it is fixed once their two fixed
coefficients are fixed). The comparable-height condition is
preserved under this common division.

Write \(u_i=x_i/h\), and form a probability vector \(v_i\) on
the variable primes and an extra atom \(*\), putting
\[
       v_i(p)=\frac{\log p}{2L}{\bf1}_{p\mid a_i b_i}
\]
and the remaining mass at \(*\). For \(k=2m\asymp L^4\)
one can select disjoint groups \(C_+,C_-\) of \(m\) actual
books each, with means \(\mu_+,\mu_-\), such that:

* For anchors \(u_\pm\) in the respective groups with
  \(u_+>u_-\) and \(\Delta=u_+-u_-\),
  \(\max_{i\in C_\pm}|u_i-u_\pm|\le\Delta h^{-\rho}\),
  where \(\rho\asymp_\lambda(\log L)^{-3}\).
* \(\|\mu_+-\mu_-\|_1=o(1)\).
* In each group, uniformly over every sign function \(b\)
  on the atom set,
  \[
       m^{-1}\sum_{i\in C_\pm}
         \langle b,v_i-\mu_\pm\rangle^2
               \le \sigma^2,\qquad \sigma=(\log L)^{-6}.       \tag{1}
  \]

Here is a sampling proof; in particular **independent pruning
after** selecting the two clumps is not assumed to preserve
their mean difference. Choose one uniform random book \(I\)
and then a random atom \(P\) with conditional law \(v_I\).
All entropies in this paragraph are in bits. The total information
available about \(P\) is \(O(\log L)\). Split the first
\(\lceil\log_2 h\rceil+1\) binary digits of \(u_I\)
into \(N=\lceil(\log L)^3\rceil\) consecutive blocks, lengths
\(B\asymp L/N\) differing by at most one. These digits determine
the book. At each stage first reveal the next block and then,
in each resulting cell, perform at most
\(M=\lceil(\log L)^{32}\rceil\) binary refinements on each path.
If (1) with bound \(\sigma^2/4\) already holds for the conditional
law, stop refining that cell. Otherwise choose a violating sign
function and split by the sign of its centered statistic.
For \(Z=\langle b,v_I-\mathbb E v_I\rangle\) in that cell,
\(|Z|\le2\), so \(\mathbb E|Z|\ge\sigma^2/8\).
The mean total variation change of the atom law in this split
is at least \(\mathbb E|Z|/2\): the expectation of \(Z\) in
each child has its corresponding sign. Pinsker's inequality
and Jensen therefore charge \(\gg\sigma^4\) bits of conditional
information per active binary split. Over the whole tree the
expected number of active refinements on the chosen path is
\(O(\sigma^{-4}\log L)\). The probability of ever
reaching the cap \(M\) is \(o(1)\) by Markov.
The worst-case total bit cost of refinements is \(NM=o(L)\).

Reserve the final \(\lfloor\lambda B/8\rfloor\) digits of
each block for separation. By the entropy chain rule
the initial portions of the blocks conditional on their
respective parent cells have total entropy at least
\((\lambda/2)\log_2 h\) for large \(h\): the reserved portions
and refinements can cost at most their total bit length.
Also restrict attention to stages in the first
\(1-\lambda/16\) fraction of the digit positions, discarding
any block straddling that boundary. This last restriction
costs at most \((\lambda/16+o(1))\log_2 h\) additional bits.
In fact the stages can be restricted further, as follows.
Stop using a path for selection once its parent cell has size
less than \(h^{\lambda/8}\). The sum of the expected entropy
increments after this first stopping time, **including**
refinements, is at most \((\lambda/8)\log_2 h\), by conditioning
on the first such cell. Thus for a uniform random stage and
random book there is probability bounded below, depending
only on \(\lambda\), of a parent with at least \(h^{\lambda/8}\)
books and conditional initial-portion entropy \(\gg_\lambda B\).

The mean information about \(P\) gained from parent to refined
child at a uniform stage is \(O(\log L/N)=o(1)\).
By Pinsker and Markov, outside \(o(1)\) probability the child
atom law is \(o(1)\) in \(\ell^1\) from the parent's.
For parents of the indicated size, children smaller than
\(h^{\lambda/16}\) have total conditional mass at most
\(2^{B+M}h^{-\lambda/16}=o(1)\).
By another application of Markov, one of the high-entropy
parents has \(1-o(1)\) of its mass on large, regular, close-law
children. These children cannot occupy just two initial
prefixes: that would give at most \(2+o(B)\) bits of
initial-portion entropy. Take children in two nonadjacent
prefixes. Their complete digit cells have diameters at most
\(2^{-\lfloor\lambda B/8\rfloor}\) times the distance
between the prefixes. This gives the asserted \(\rho\).
In each of the selected children independently sample \(m\)
books. Repetition has probability \(o(1)\), and Hoeffding
on both first and second moments for every sign vector
(cost \(2^{O(Y)}\)) gives errors \(o(\sigma^2)\) uniformly,
since \(m\sigma^4\gg Y\). Taking the first-moment supremum
also preserves the \(\ell^1\) mean estimates. This proves the
three assertions.

## 2. All middle-layer deficiencies are small at once

For \(S\subset[k]\), \(|S|=m\), let
\[
  M_S=\prod_{i\in S}x_i\prod_{i\notin S}y_i,\quad
  J_p=\{i:p\mid a_i b_i\},\quad n_p=|J_p|,\qquad
  A=(c_xc_y)^m\prod_p p^{\lfloor n_p/2\rfloor}.
\]
The unweighted denominator in \(M_S/A\) is
\(d_S=A/(A,M_S)\). Its symmetric version is
\[
  D_S=\operatorname{lcm}(d_S,d_{S^c})
     =\prod_p p^{\,\lfloor |2|S\cap J_p|-n_p|/2\rfloor}.         \tag{2}
\]
The floor on the right applies to the absolute discrepancy
divided by two. The two palettes have opposite preferred
orientations, but taking both complements removes this sign.
Put \(S_0=C_+\), \(D_0=D_{S_0}\) and \(D_*=\max_S D_S\).
Then
\[
 \log_h D_0=o(k),\qquad
 \log_h D_* \le \log_h D_0+O(\sigma k+Y/L)
                    =\log_h D_0+o(\rho k).                     \tag{3}
\]
Indeed, for \(s_i=2{\bf1}_{i\in S}-1\), the logarithm
\(\log_h D_S\) differs from the prime-coordinate
\(\ell^1\) norm of \(\sum_i s_i v_i\) by \(O(Y/L)\)
using the elementary Chebyshev bound. The constant group
means contribute \(\bar s_+ m(\mu_+-\mu_-)\),
\(|\bar s_+|\le1\), because the two mean signs are opposite.
Test the remaining centered sum against an arbitrary sign vector
and apply (1) and Cauchy separately in the two groups.
This costs at most \(k\sigma\) in \(\ell^1\), proving (3).
No deletion of an atypical middle-layer subset is involved.

## 3. Exact coordinate ideal, and many small independent lifts elsewhere

Let \(\mathcal B\) be the integer span of perfect-matching
bracket products in the [balanced bracket space](polylog-friable-energy-balanced-bracket-jets.md).
For \(c\in\mathcal B\) the complementary coefficients satisfy
\(c_{S^c}=(-1)^m c_S\). Define the sublattice
\[
      \Lambda=\{c\in\mathcal B:A\mid c_S M_S
                            \text{ for every }S\}.
\]
This is equivalently \(D_S\mid c_S\) for every \(S\).
For **each** given \(m\)-subset \(S_*\) the projected ideal is
exactly
\[
                  \{c_{S_*}:c\in\Lambda\}=D_{S_*}\mathbb Z.      \tag{4}
\]
For any prime \(p\), match \(S_*\) to its complement, pairing
as many positions of \(J_p\) across the cut as possible.
There are \(\min(|S_*\cap J_p|,|S_*^c\cap J_p|)\) such internal
pairs. Every transversal \(S\) of the matching has
\(|2|S\cap J_p|-n_p|\le |2|S_*\cap J_p|-n_p|\).
The matching product multiplied by the lcm of \(D_S\) over
its transversals belongs to \(\Lambda\), and its
\(S_*\)-coefficient has exactly the required \(p\)-valuation.
For primes outside the palette no multiplier is necessary
at that prime. This proves (4) by taking the gcd of the
attained coordinates. It does **not** give a small simultaneous
Bézout lift.

At the same time there are at least
\((1-o(1))\binom{k}{m}/(m+1)\) independent \(c\in\Lambda\)
with \(\log_h\|c\|_\infty=o(\rho k)\).
For the proof use the original bracket deletion at constant
power one, deleting \(S\) with
\(|2|S\cap J_p|-n_p|>C\sqrt{n_p}\log L\) at any prime.
The Boolean pigeonhole gives the stated independent supply
on the surviving support with original coefficients at most
\(2^k\) in magnitude. Multiply **each whole vector** by
the common lcm of the \(D_S\) on that support. Its logarithm
to base \(h\) is \(O(\sqrt{k}L^{1/4}\log L)=o(\rho k)\)
by Cauchy and \(\sum n_p\log p\le2kL\).
This gives genuine elements of the specified lattice.

## 4. A large gap for every lift nonzero at the selected coordinate

In contrast to (4) and the small-vector supply,
every \(c\in\Lambda\) with \(c_{S_0}\ne0\) satisfies
\[
             \log_h\|c\|_\infty
                  \ \ge\ \log_h D_*+(1/2-o(1))\rho k.          \tag{5}
\]
Here only two-place information is used: the integer
divisibility on the literal sum row, and the relative real
separation of the selected groups. Write
\(t=\log_h\|c\|_\infty\).
Since \((A,h)=1\) and
\(\log A\ge kL-O(k+Y)\), the arithmetic pin argument shows
that all partial evaluations with at most
\(j_0=\lfloor m-t-C(k+Y)/L\rfloor\) pinned positions
vanish, for a sufficiently large constant \(C\).
Indeed \(A\) still divides each contributing term and the
untouched brackets give \(h^{m-j}\), whereas the absolute
sum is at most \(2^k h^{t+k}\). Pinning either membership
or nonmembership is allowed. Since each original component
is nonzero, linearity gives the same vanishing with arbitrary
vectors substituted in those slots. For \(j_0<0\) the
asserted bound holds already by (3).

Apply the common invertible two-by-two matrix sending
\((u_+,1-u_+),(u_-,1-u_-)\) to \(e_1,e_2\), respectively.
Every bracket scales by the determinant, so the same arbitrary
substitution tests vanish at the transformed inputs \(Z_i\)
(after first dividing all inputs by \(h\)). Each \(Z_i\)
differs from the corresponding standard basis vector by
at most \(h^{-\rho}\) in each entry. Expand the multilinear
polynomial at the standard basis tuple around \(Z\).
All terms through \(j_0\) errors vanish. The value at the
standard tuple is \(c_{S_0}\), so
\[
 D_0\le |c_{S_0}|
   \le \exp(O(k))h^{\,t-\rho(j_0+1)} .
\]
In particular
\[
    (1+\rho)t
       \ge \log_h D_0+\rho m-O((k+Y)/L).
\]
Together with (3) and \(Y=O(L^{3/2}),\ k\asymp L^4\)
this is (5). This argument only uses the first integer
power; it would be invalid to claim \(A^n\mid c_S M_S^n\)
for every \(n>1\) from the definition of \(\Lambda\).

## 5. What this leaves

In fact the same centered-sum proof as (3), taking the
positive part of the **coordinatewise excess** over the
target discrepancy, gives
\[
   D'_S=D_S/(D_S,D_0),\qquad
   D'_{S_0}=1,\qquad
   \max_S\log_h D'_S=O(\sigma k+Y/L)=o(\rho k).                \tag{6}
\]
Indeed the mean contribution at each prime is between the
two signed target discrepancies, leaving only the centered
sum and the floor losses. A bracket vector \(b\) with
\(D'_S\mid b_S\) for every \(S\) gives \(D_0 b\in\Lambda\).
Its target projection ideal in this normalized lattice is
all of \(\mathbb Z\) by the same matching argument, but a
nonzero target coefficient requires \(\log_h\|b\|_\infty
\ge(1/2-o(1))\rho k\).

A general simultaneous lifting theorem producing a vector
nonzero at this specified coordinate with
\(\log_h\|c\|_\infty\le\log_h D_*+o(\rho k)\)
under the above sampling and incidence conditions would
contradict (5) and exclude the large true row. The projected
ideal, uniform smallness of the individual \(D_S\), and an
almost full rank supply elsewhere are **not** such a theorem.
Even an ordinary matching through \(S_0\) controls its
multiplier by an lcm over all its transversals rather than
their largest individual \(D_S\).

[Finite replay](../experiments/polylog_friable_adelic_bracket_height.py)
checks the projection ideals by exact matching enumeration,
the complementary deficiencies and the transformed multilinear
identities on literal small rows. It is not a test of (5) at
the asymptotic parameters.
