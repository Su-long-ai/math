# A growing-order exact product collision supplies giant true components

2026-12-16 UTC. This gives a genuine supply on the original
additive-word stock under a target-scale excess. It is not
an exclusion of those components or a proof of the target.

Use the four globally disjoint actual private squarefree
role palettes, fixed coefficients, true dyadic roots and at
least \(R\ge T^{\beta-o(1)}\) authentic words of the
[whole-word ratio stock](polylog-friable-energy-whole-word-ratio-moments.md),
where \(\beta>2/3\). For \(L=\log T\), take
\(m\asymp\sqrt L\). A genuine product collision is an ordered
\(m\)-tuple on each side whose four respective physical
role products agree. Equivalently the word ratios' products
agree, as the role palettes are disjoint and all fixed
coefficients are the same within each role.

A block of a collision is **balanced** when its chosen words
alone have equal role products on the two shores. The number
of words on the two shores of such a block is equal:
the roots in each physical role are in the same dyadic
interval and \(2^m<T/2\); differing word counts cannot agree
on their positive products. A decomposition into minimal
balanced blocks is obtained by successive splitting; it
need not be unique.

## 1. The real entropy supply

The number of distinct primes to the original cutoff is
\(O(L^{3/2}/\log L)\), since \(T\) is polynomial in the
original height and the cutoff is frozen.
For each role, the product's exponent vector has sum
\(O(m L/\log L)\). This is because any squarefree
polynomial-sized integer has at most
\((1+o(1))L/\log L\) distinct primes at height \(O(T)\),
by the product bound for the first such primes. Therefore
stars and bars gives at most \(\exp(O(mL/\log L))\)
possible four-role product words, independent of the
additive distribution. Cauchy gives at least
\[
                 R^{2m}\exp(-O(mL/\log L))                  \tag{1}
\]
true collisions. This lower is much larger than a fixed-order
Gaussian extrapolation at this order.

## 2. Small blocks and repeated roots cannot explain (1)

Fix \(0<d<\beta/3\). In any balanced block of size
\(j\le L^d\), choose the positive words in \(R^j\) ways.
The three negative slot allocations have at most
\(j^{\Omega(P_1)+\Omega(P_2)+\Omega(P_3)}
 \le T^{(3d+o(1))j}\) possibilities: allocate each
prime occurrence of the actual three products among the
\(j\) labeled rows. The fourth negative root of each row
is literally determined by its three others via additivity.
If all roots had their prime factors above
\(L^{b_0+o(1)}\) this coefficient could instead be
\(3d/b_0\). No such stronger profile is assumed here.
Choose any collection of disjoint balanced blocks of
total index \(a\) on each shore, all of size at most \(L^d\).
Naming their positions and partitions costs
\(\exp(O(m\log m))\). The count with these blocks is at most
\(R^{2m}T^{-(\beta-3d-o(1))a}\) times that cost, since
unselected words on both shores may be freely enumerated.
Comparing with (1), on a \(1-o(1)\) fraction of the literal
collisions *every* such collection has
\(a=O(m/\log L)\), with a sufficiently large fixed
constant depending on the exponent margin. In particular
minimal-block decompositions mostly use truly growing
blocks rather than counts of diagonal row permutations.

The same comparison excludes all but \(O(m/\log L)\)
rows with any repeated earlier raw root. Indeed after the
owner is named (only \(O(m)\) choices), a fixed root cuts
the next actual word stock to \(T^{2/3+o(1)}\), by choosing
two other literal roots. Counting an unbalanced sign order
does not matter: drop the product relation for this upper.
It also excludes all but \(O_\eta(m/\log L)\) rows sharing a
factor \(\ge T^\eta\) with an earlier raw root, for each
fixed \(\eta>0\) on the true height envelope. Choose a
divisor of the earlier root; actual mixed Hölder bounds
a single divisible slot by \(E\,T^{-\eta\beta/4+o(1)}\)
when the uniform height envelope exponent is \(\beta\).
The retained stock has \(R\ge E T^{-o(1)}\). Again it is
enough to drop the product relation for this relative
count. A fixed-\(\eta\) conclusion is not a bound on the
product of all \(m\) overlaps per root.

Thus the genuine growing-order bump supplies large,
mostly distinct-root balanced reallocations across true
additive words, not just artificial Gaussian tails. It still
does not rule them out. A uniform fixed-power upper on
a single same-gap product fibre cannot be inferred: even
after one prescribes a roster of genuine gaps, its weighted
product map has the same subpower-per-row entropy upper
at \(m\asymp\sqrt L\), so at least one product fibre is
large by pigeonhole. Nor does any arbitrary collection of
prime-private rows make the giant connected components
short. A meaningful next test is a genuine collective
cross-gap restriction on the giant balanced reallocations,
not another fixed-order moment.


## 3. Large balanced reallocations cannot have low total cut mass

There is a stronger good-collision criterion that need not require
each tested block to have zero boundary product. Partition all
\(2m\) labeled rows into blocks having equally many positive
and negative rows, each size \(j\le L^d\) on its own shore.
For each block keep the reduced ratios of its four actual
positive and negative role products. Denote by \(H_*\) the sum
of the logs of all reduced numerators and denominators
in these block boundary ratios.

At any fixed boundary, the number of possible true block words
is at most the zero-boundary count. Indeed it is a Fourier
coefficient of \(|F|^{2j}\) on the genuine role-prime torus,
with \(F\) the positive polynomial of true rows. Nonnegativity
of this integrand bounds the coefficient by its constant
coefficient. By the first-three-slots encoding above this is
at most \(R^j T^{(3d+o(1))j}\).
For \(H_*\le\mu m L\), enumerate all assigned genuine smooth
ratio numerators and denominators at once with Rankin \(1/3\).
The budget is \(T^{(\mu/3+o(1))m}\): the Euler factor of the
frozen logarithmic cutoff has log \(O(L/\log L)\) per variable
and there are \(O(m)\) variables. This count retains the
genuine subpower-per-row error even when individual block
heights \(T^j\) are very large. Name the partition at
\(\exp(O(m\log m))\) further cost. Thus the count of all
collisions admitting such a partition is
\(R^m T^{(3d+\mu/3+o(1))m}\). By (1) this is relatively
negligible when \(3d+\mu/3<\beta\).
Consequently the forced giant exact reallocations cannot be
clustered into small balanced-size blocks with low genuine
cut prime mass. This is an expansion-type supply, not
a universal graph contradiction or an arithmetic upper.

[Critical block width and actual local uniqueness](polylog-friable-energy-long-product-tapes.md) separate genuine cutoff-preserving root rigidity from a local-to-global entropy argument.
