# Modular cubic grids: exact flatness, a fixed-input obstruction, and shared CRT grids

Use the pure cube and the ordered grid convention
\[
  s_{ij}=x_i^3-y_j^3+c_{ij}^3-d_{ij}^3,qquad 1\le i,j\le3.
\]
All 24 roots belong to the same actual positive integer set $A\subset[1,M]$ and are distinct unless otherwise specified. An exact grid has equal $s_{ij}$ as integers; a modular grid has equal $s_{ij}$ only modulo the stated modulus. Three different assertions must be distinguished: a complete residue calculation; rich modular grids for each prime separately on one fixed $A$; and rich grids with **the same tuples surviving two primes**.

## 1. Complete square characters are exactly flat at inert primes

Take a prime $p>3$ with $p\equiv2\pmod3$ and let $\chi$ be its quadratic character (zero at zero). For a proposed chord value $v$ and signed horizontal length $h$, the actual square is
\[
      3h(4v-h^3)=(3h(c+d))^2 .
\]
Its complete signed horizontal sum is particularly simple:
\[
 W_p(v):=\sum_{h\in\mathbf F_p}\chi(3h(4v-h^3))
   = \begin{cases}
        -\chi(-3), &v\ne0,\\
        (p-1)\chi(-3),&v=0 .
     \end{cases}
\]
Indeed cubing permutes the field and $\chi(h)=\chi(h^3)$, so set $u=h^3$ to obtain $\chi(3)\sum_u\chi(u(4v-u))$. When $v\ne0$ rescale $u$ by $4v$, then use $\sum_z\chi(z^2-1)=-1$ (equivalently count the solutions to $(z-w)(z+w)=1$).

Thus for distinct offsets $t_1,\ldots,t_m$ the complete product over independent horizontal variables is constant in $f$ away from the $m$ exceptional zero cells. Even including the score sum gives the exact identity
\[
 \sum_{f,h_1,\ldots,h_m\in\mathbf F_p}
       \prod_{i=1}^m \chi\big(3h_i(4(f+t_i)-h_i^3)\big)
     = p(1-m)(-\chi(-3))^m .
\]
In particular it does not distinguish a score grid from any other list of distinct offsets. If offsets repeat, the analogous expression only sees their multiplicities. This concerns completing the horizontal variables, not retaining the endpoint weights of any actual set.

There is an exact analogue for ordinary chord lifts. For a $p$-unit $v$, the congruence $c^3-d^3=v$ has exactly $p$ pairs modulo $p$, by cubing bijectivity, and each is regular since at least one root is a unit. Consequently it has **exactly $p^e$ pairs modulo $p^e$**. For fixed distinct six outer residues and nine $p$-unit companion values, the number of joint lifts disjoint modulo $p$ is $p^{9e}(1+O(1/p))$: each ordered cell pair has only $O(1)$ forbidden choices per specified previous root modulo $p$, and regular lifts each have the same number $p^{e-1}$. No additional cancellation is hidden in the complete local count for these primes.

## 2. One actual input set is modularly rich at every prime near $M$

Fix $0<\sigma<1$ and $D=M^{1-\sigma}$. For all large $M$ there is an actual $A\subset[1,M]\cap\mathbf Z$, $n=|A|\asymp\sqrt M$, having **no exact grid with 24 distinct roots**, but for **every** prime $M<p\le2M$ there are
\[
   \gg \frac{p n^6}{(\log M)^{18}}
\]
modular grids in $A$ with all 24 roots having pairwise distances greater than $D$. Thus even pointwise modular counting with **full membership and longness**, averaged over these primes for one fixed $A$, cannot give the exact desired power saving.

**Choice of $A$.** Sample each root in $[1,M]$ with probability $\theta=M^{-1/2}$, independently. With probability tending to one, $n\asymp\sqrt M$ and every interval of radius $D$ around an integer has at most $H=O(nD/M+\log M)$ sampled roots (apply binomial tail bounds and a union bound over the $M$ centres). Also, with probability tending to one, the number of sampled ordered pairs realizing any fixed modular sum or difference of two cubes with distinct roots is at most $L=C\log M$, simultaneously for all the primes and target residues. To see this, all roots in $[1,M]$ are distinct modulo each such prime. In a prescribed difference graph each root has at most three possible incoming and three outgoing neighbours, by the degree-three root bound over the field. The sum graph has at most three neighbours. Loops are omitted, including for difference zero. A bounded-degree graph with $\gg\log M$ sampled edges would have a matching of size $k\asymp\log M$. There are at most $(CM)^k/k!$ such ambient matchings and each is sampled with probability $\theta^{2k}$. The bound $C^k/k!$ beats the union over $O(M^2)$ fixed primes, signs, and residues; ordered multiplicity changes only constants.

There are $O_\eta(M^{8+\eta})$ exact all-distinct grids in the full $[1,M]$: choose six outer roots and two roots of one companion cell, fixing all nine vertical values, and then use the nonzero two-cube divisor bound. Each specified such grid enters the sampled $A$ with probability $\theta^{24}=M^{-12}$, so with probability tending to one the sampled set has none. All the preceding good events therefore hold for one fixed $A$.

**Modular grids from this $A$.** Divide $A$ into four disjoint comparable classes for $x,y,c,d$. Excluding short pairs in the $c,d$ classes removes at most $nH=o(n^2)$ pairs, and discarding modular value zero removes at most $L$ more; the remaining companion labels occupy $\gg n^2/L$ residues for each prime. For each score $f\in\mathbf F_p$ make a simple bipartite graph on the $x,y$ roles with a chosen eligible $c,d$ label at each edge, if one exists. If a visible pair $(x,y)$ is fixed, every eligible companion residue supplies exactly one $f$. Thus the mean graph edge density over $f$ is $\gg 1/L$.

At a fixed visible vertex, one fixed label root can occur on at most $L$ incident edges. For example, fixed $x,c$ leaves $y^3+d^3$ prescribed, and fixed $x,d$ leaves $c^3-y^3$ prescribed; a zero difference is also covered by the distinct-root bound because the roles are disjoint. At a fixed $y$ the same two sum/difference tests apply. Define a conflict graph on edges with adjacency when edges meet at a visible vertex and share a label root. Its degree is $O(L)$, so retain $\gg1/L$ of the edges as an independent set where each label component is proper. The resulting graphs still have mean edge density $\gg L^{-2}$. The bipartite Jensen inequality for $K_{3,3}$ and Jensen over $f$ yield $\gg p n^6 L^{-18}$ ordered homomorphic grids.

At any fixed score, bad grids with two root positions at distance at most $D$ cost $O(n^5 H)$ for each pair of positions. For two visible roots, choose one from a short interval after fixing the other. For roots from two different companion edges, vary a visible vertex in one edge not present in the other edge, keeping the other five visible choices fixed. The other label root stays fixed; there are at most $H$ nearby possibilities for the varied label, and each occurs on at most one incident edge by properness. This works even if the two edges share a row or column, since they have a second, non-shared vertex. For a visible root and a companion label, vary a visible vertex of the label edge different from the given visible position; the same bound applies. Finally close roots on a single companion edge were excluded when forming the graph. These cases also remove all repeated coordinates. The total bad bound $O(p n^5 H)$ is $o(p n^6 L^{-18})$, proving the count.

## 3. The same tuples at two primes are different: a small alias budget

This assertion holds for **any** $A$ with $n\asymp\sqrt M$. Let $\mathcal P$ be the primes in $(M,2M]$, with $Z\gg M/\log M$. For distinct $p,q\in\mathcal P$ put $G_{pq}$ equal to the number of 24-distinct modular grids modulo $pq$ (equivalently the same tuples valid at both primes), and $G$ the exact count. The following comparison also holds with fixed additional admissibility rules imposed identically on all counts.

For every fixed $\nu>0$, on a $1-o(1)$ proportion of prime pairs, every residue of a nonzero chord modulo $pq$ has at most $O_\nu(M^{2\nu})$ ordered root lifts. Indeed let $C$ be the distinct integer chord values and count ordered aliases $u\ne v$ in $C$ with $pq\mid u-v$. Each nonzero $u-v=O(M^3)$ is divisible by only $O(1)$ of the chosen primes, so the mean alias count is $O(|C|^2/Z^2)=O((\log M)^2)$. Discard pairs with alias count exceeding $M^\nu$ by Markov; every class then has at most $1+M^\nu$ distinct integer chord values, and each has $O_\nu(M^\nu)$ genuine lifts. Call the retained pairs good.

A fake CRT grid has two cells on different rows **and** different columns whose exact scores disagree. This follows because the graph on the nine cells joining positions in different rows and different columns is connected: if rows or columns coincide, choose an intermediate cell in neither of the two rows and neither of the two columns, which is possible in a $3\times3$ array. So equality on all such pairs would imply exact equality everywhere. Fix the two full blocks of a disagreeing pair of cells; they already fix four visible roots and the common score residue. Extend by choosing the two remaining visible roots in at most $n^2$ ways, then fill the other seven labels with at most $O_\nu(M^{14\nu})$ lifts on a good pair. Sum over the finitely many choices of the disagreeing cells. The mean number of pairs of four-root blocks with distinct exact scores and equal score modulo $pq$ is $O(n^8/Z^2)$, again by the bounded number of large prime divisors of one nonzero score difference. It follows, after adjusting auxiliary powers, that on the good pairs
\[
         \mathbb E_{p,q\,{\rm good}} G_{pq}
                  = G+O_\eta(M^\eta n^{10}/M^2)
                  = G+O_\eta(M^\eta n^6).
\]
For example, a lower bound near $n^8$ for **same-tuple** grids across a positive proportion of good CRT pairs must entail nearly as many true grids, unlike the separate local counts in Section 2. Conversely a fixed power-saving upper bound for the paired-prime count would supply the missing weak exact saving. This comparison is not such an upper bound: it isolates a legitimate two-prime joint target and explains why merely multiplying or averaging single-modulus grid densities is insufficient.

Run `python experiments/cubic_grid_modular_checks.py` for exact checks of a finite genuine modular grid that is not exact, the complete signed-kernel identity, and the unit prime-power lift count.
