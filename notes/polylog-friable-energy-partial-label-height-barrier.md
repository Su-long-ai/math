# A partial-label countermodel to incidence-only small lifting

2026-12-16 UTC. **A limitation, not a counterexample to the energy
claim.** There are large genuine equal-sum rows with a substantial
but incomplete smooth part. On such rows the simultaneous
bracket-height gap survives, even if one fills the incidence
tables to apparent full mass, keeps the two palettes disjoint,
excludes repeated large prime scopes, and enforces the numerical
pair-overlap inequality. The added labels do **not** divide the
roots. Thus full actual factorization cannot be dispensed with
in a proposed small-lift argument.

## 1. Many equal-sum books with partial actual smooth mass

Fix \(1/2<a<3/4\). For an arbitrarily large \(H\) write
\(L_0=\log H,\ Y=L_0^{3/2}\), and
\(\delta=(\log L_0)^{-8}\). Partition \([Y/2,Y]\)
into \(O(1/\delta)\) short intervals of relative width at
most \(2\delta\). By the prime number theorem, some such interval
with upper endpoint \(P\) contains
\(\gg\delta Y/\log Y\) primes. Divide those primes into four
comparable disjoint banks, two original banks for the two
sides and two reserved banks. Set
\[
    r=\lfloor aL_0/\log P\rfloor,\qquad
    R=\lfloor L_0/\log P\rfloor .
\]
Each original bank supplies \(H^{a/3+o(1)}\) distinct squarefree
products of \(r\) primes: the log of the binomial coefficient
is \(r((1/2+o(1))\log L_0)\).
Each product \(A\) has log mass \(aL_0+o(L_0)\).

Split the primes above \(Y\) into alternating colors in increasing
order, one color per side. For every allowed \(A\) on the first
side take all \(x=A u\in[H,2H]\) with \(u\) a prime of that
side's color. There are \(H^{1-a+o(1)}\) choices for each \(A\),
by the prime number theorem on the dyadic intervals in question
and the alternating coloring. The decomposition is unique.
Do the same for \(y=B v\) on the other side. The two stocks
each have size \(H^{1-2a/3+o(1)}\) and all cross pairs are
coprime. Pigeonholing the sum gives some \(2H\le h\le4H\)
with at least \(H^{1-4a/3+o(1)}\) distinct genuine primitive
books \(x+y=h\).

Use \(L=\log h\) from now on. Apply the entropy sampling proof
in [the height note, §1](polylog-friable-energy-adelic-bracket-height.md#1-literal-input-and-a-two-scale-sampling-lemma)
to the **original partial** prime indicators, with missing
mass assigned to the extra atom. That sampling proof uses
only polynomially many distinct books, the size of the
alphabet and the displayed probability vectors, not completeness
of the factorization. Use any fixed \(0<\lambda<1-4a/3\),
\(k=2m\asymp L^4\), \(\rho\asymp_\lambda(\log L)^{-3}\),
\(\sigma=(\log L)^{-6}\).
One may in addition demand \(|x_i-x_j|\ge h^{\lambda/32}\)
for any two selected books. The two sampled child cells
have at least \(h^{\lambda/16}\) choices each; at most
\(2h^{\lambda/32}+1\) integers violate the spacing for a
fixed previously sampled book. A union bound gives the
assertion without changing the sampling estimates.

## 2. Completing the formal profiles without large identical scopes

For a transparent distinction between true and formal labels,
thin each original **incidence** independently with deletion
probability \(L^{-1/4}\). Every kept incidence remains true.
By elementary binomial tails, with probability \(1-o(1)\)
each of the \(k\) books has lost \(O(L^{3/4})=o(\sigma L/\log L)\)
incidences. Also, no two different kept labels have an
identical scope of size \(\ge L^2\): if they had so many
common original positions, independent thinning on these
positions forces equality with probability at most
\(\exp(-c L^{7/4})\); otherwise the large coincidence is
impossible. There are only polynomially many pairs of labels.

For each book and each side independently, complete the kept
labels to exactly \(R\) labels on that side by a uniform subset
of the corresponding reserved bank. Discard primes dividing
\(h\) from the reserved banks first: \(O(L/\log L)\) primes
are lost out of \(L^{3/2-o(1)}\). Each completed side's
formal product has logarithm
\[
              L+O(\delta L/\log L+\log L)=L+o(\rho L)
\]
and is at most \(H\). The formal supports are squarefree on
two fixed disjoint palettes and every formal prime is a unit
modulo \(h\). No reserved prime divides a genuine root.

The completed profiles still have close group means and the
uniform signed-cut variance bound \(O(\sigma^2)\).
Indeed in each book the deletions and the change from
\(R-r\) new labels to the actual number needed have normalized
mass \(o(\sigma)\). Couple by adding a random initial subset
of \(R-r\) reserved labels first, then the extra ones.
For each fixed sign vector, the normalized initial contribution
has the same expectation in all books and variance
\(O(R(\log L/L)^2)=O(\log L/L)\) by sampling without
replacement. Conditional on the original books these samples
are independent over books. Uniform concentration of first
and second empirical moments again follows by Hoeffding and
the \(2^{O(Y)}\) union bound since \(m\sigma^4\gg Y\).
The extra atom is included by writing each new contribution
with weight \(b(p)-b(*)\). This proves the claim.

Each reserve label has inclusion probability
\(L^{-1/2+o(1)}\) independently across the \(k\) books,
uniformly over the thinned configurations just described.
Two different reserve labels have probability
\(\gg L^{-1/2-o(1)}\) of a mismatch at each book, by
the elementary two-draw hypergeometric probabilities in the
same bank, or independence in separate banks. A fixed kept
scope and a reserve label also mismatch with at least this
probability. A union bound therefore excludes any new
identical large scopes.

Even the following **magnitude** condition can be retained:
\[
              \prod_{p:\ i,j\in J_p^{\rm formal}}p
                         \ \le\ |x_i-x_j| \quad(i\ne j).        \tag{1}
\]
On the original incidence table the product divides
\(|x_i-x_j|\) since \(y_i-y_j=x_j-x_i\).
For each pair having at least \((\lambda/64)L\) common
original log mass, thinning removes \(\gg L^{3/4}\) of that
common log mass with probability \(1-\exp(-\Omega(L^{3/4}/\log L))\).
For each pair, completion adds at most \(L^{.65}\) common
log mass with probability \(1-o(k^{-2})\): the expected number
of common labels per side is \(L^{1/2+o(1)}\), and the upper
tail follows, for example, by a union bound over subsets
of the first book's selected labels of size
\(\lceil L^{.65}/(4\log L)\rceil\).
This proves (1) simultaneously by the large-pair loss or,
on the remaining pairs, by the imposed spacing.
The stronger **divisibility** analogue of (1) is not claimed
on the completed table.

## 3. Why the small simultaneous lift still cannot exist

Use the middle layer and target \(S_0=C_+\) from
[the height note](polylog-friable-energy-adelic-bracket-height.md).
For either table (kept or formal) define
\[
 D_S=\prod_p p^{\lfloor |2|S\cap J_p|-|J_p||/2\rfloor},
 \qquad D'_S=D_S/(D_S,D_{S_0}).
\]
The discrepancy calculation there gives
\(\log_h D_{S_0}=o(k)\) and
\(\max_S\log_h D'_S=o(\rho k)\) on both tables.
The target projection ideal of the bracket lattice carrying
the normalized formal divisibilities is all of \(\mathbb Z\)
by the single-prime matching argument. Nevertheless every
integral bracket vector \(b\) with all
\(D'^{\,\rm formal}_S\mid b_S\) and \(b_{S_0}\ne0\) satisfies
\[
            \log_h\|b\|_\infty\ge(a-1/2-o(1))\rho k .           \tag{2}
\]

In fact all the kept prime scopes are unchanged by formal
completion, so **each** kept \(D'_S\) divides the formal
\(D'_S\). Multiply \(b\) by the single kept \(D_{S_0}\)
to get \(c\), and use only the genuine divisors from now on.
The common prime factor \(A_0=\prod_{p\ {\rm kept}}
p^{\lfloor |J_p|/2\rfloor}\) has
\(\log_h A_0=(a-o(1))k\) and \((A_0,h)=1\).
Every \(c_S M_S\) is divisible by \(A_0\) at the original
inputs, with the rough primes providing no valuation credit.
Consequently at \(t=\log_h\|b\|_\infty\) the untouched-bracket
argument gives all pins up to
\((a-1/2-o(1))k-t\), with integer rounding and a sufficiently
small downward slack. When this is nonpositive (2) already
holds. Otherwise the same real two-clump substitution at the
original inputs, divided by the common kept \(D_{S_0}\),
gives
\[
   1\le |b_{S_0}|
     \le \exp(O(k))\,h^{\,t-\rho((a-1/2-o(1))k-t)}.
\]
This proves (2), since \(1/L=o(\rho)\) and \(\rho=o(1)\).

Thus a universal \(h^{o(\rho k)}\) small lift from these
incidence and height conditions alone is false, even with
(1). The genuine smooth problem has the missing exact identity:
there is no unmarked rough prime and the variable labels
recover the literal roots after the fixed factors. This note
does not exhibit any fully smooth large row.

[Finite replay](../experiments/polylog_friable_partial_label_height.py)
checks the true/formal distinction, overlap inequalities,
normalized local factors, and matching ideals on a small example.
