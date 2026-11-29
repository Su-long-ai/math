# A translated cube sieve with the actual root phase

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, with $M\le n^{O(1)}$. Let $P=u+\sum_{i=1}^r d_i[0,L_i-1]$ be a proper integer GAP of volume $N$, with all coefficients and its shift of polynomial height; remove trivial sides and zero steps. We bound
$$
   \mathcal I(A,P)=\sum_{y\in A} \#\{v\in P:y^3+v
                   \text{ is a positive cube of a root in }[1,M]\}.
$$
Thus the bound also applies with the resulting root required to lie in $A$, and with the zero chord excluded. The translates are those of the actual cube roots. No averaging over independently chosen GAP coefficients or shifts is assumed.

**Result.** Suppose the set of starting roots is contained in a union of integer arithmetic progressions, with all lengths $H\ge n^\rho$ and total length $\mathcal H\le n^{1+o(1)}$. Their steps and starts may differ and have polynomial height; the lengths and total size of the cover are the essential requirements. Assume $N\le n^{2+o(1)}$, $r=o(\log n/\log\log n)$, and
$$
                          \sum_{i=1}^r L_i^{-1}\le n^{-\lambda+o(1)}.
$$
Then if $\rho>(2-\lambda)/3$, one has
$$
                          \mathcal I(A,P)\ll n^{2-\delta}
$$
for some fixed $\delta>0$ depending on the gap in these exponents. In particular balanced rank two gives the threshold $\rho>1/3$, balanced fixed rank $r$ gives $2(1-1/r)/3$, and $\rho>2/3$ works without any lower bound on the side lengths. Covering roots by long APs is an actual hypothesis, not a conclusion for arbitrary sparse $A$.

Replace the root count by the multiset of all AP entries in the cover. This is a nonnegative enlargement before introducing Fourier analysis; overlaps cause no problem. All heights are still polynomial. Write $F(\beta)$ for the sum over these entries of $e(\beta y^3)$.

## 1. Prime-pair detector and averaged absolute completion

Fix a sufficiently small constant $\varepsilon>0$, put $Q=n^{1+\varepsilon}$, and use primes in $[Q,2Q]$ congruent to $1\bmod3$. Discard those dividing any $d_i$ or any step $g$ of a covering AP. There are $O(r+\mathcal H/n^\rho)$ discarded primes, by the polynomial heights, so the remaining number is $Z\asymp Q/\log Q$. Pick a nontrivial cubic character at each prime. For every actual cube among the queried values, all but a bounded number of prime tests return 1. The squared detector bounds the stated count by the diagonal $O(\mathcal H N/Z)$ plus the averaged magnitude over $p\ne q$ of the translated composite sum
$$
 S_m=\frac{\tau_m}{m}
       \sum_{\substack{b\bmod m\\(b,m)=1}}
           \overline{\chi_m(b)}\,e(bu/m)\,
           F(b/m)\,G_m(b),
 \qquad
 G_m(b)=\prod_{i=1}^r \sum_{j=0}^{L_i-1}e(b d_i j/m),\quad m=pq .
 \tag{1}
$$
Here $\chi_m=\chi_p\overline{\chi_q}$ is primitive and $|\tau_m|=\sqrt m$; conjugating the Fourier convention changes no bounds. This expansion is on the original integer coordinate box. It does not assume properness after reduction modulo $m$.

The following averaged completion is useful on minor arcs:
$$
        \mathbb E_{p,q}\frac1m\sum_{b\bmod m}|G_m(b)|\le n^{o(1)}.
        \tag{2}
$$
Let $\Phi_T$ be the Fejér kernel of degree $T-1$, with Fourier coefficients $1-|j|/T$ for $|j|<T$. Each geometric sum of length $L$ is bounded in modulus by $O(\min(L,\|\beta\|^{-1}))$, which is dominated by a constant times $\sum_{T\le L,\ T\text{ dyadic}}\Phi_T(\beta)$. Indeed choose $T$ comparable to $\min(L,1/(4\|\beta\|))$; then $\Phi_T\gg T$, and $T=1$ covers the remaining case. Each factor therefore has a pointwise nonnegative trigonometric majorant with nonnegative Fourier coefficients $O(\log(2L))$ and support $|h|<L$. Multiply the majorants and sum $b\bmod m$. Averaging yields at most
$$
 O(1)^r\prod_i\log(2L_i)\,
     \Bigl(1+O(2^r N/Z^2)\Bigr)
$$
since the nonzero integer combinations $\sum_i d_i h_i$ in the difference box allow only boundedly many prime pairs dividing them. Properness over the integers implies that only $h=0$ has zero combination in this box. The stated rank hypothesis makes all these factors subpower. This argument is the positive Fejér majorant of the Jordan box, applied before any absolute phase cancellation.

## 2. Removing exact parallel dual residues

Set $G=\gcd_i(|d_i|)$, $a_i=d_i/G$, and $U=\max_i |a_i|L_i$. If $U\le n^{5/2}$, all scores lie in one AP of step $G$ and length $\ll 1+rU\le n^{5/2+o(1)}$. The [height-dependent rank-one cube bound](cubic-scalar-progression-cuts.md) gives a uniform cube cap $n^{5/6+o(1)}$ in each translate, immediately yielding the desired power saving.

Otherwise $U>n^{5/2}$. Write $s_i$ for the centered residue of $d_i b\bmod m$. The exact parallel case is $d_i s_j=d_j s_i$ for all $i,j$, equivalently $s_i=a_i B$ for a single integer $B$. Since the $a_i$ are primitive as a vector, $G b\equiv B\bmod m$; conversely any fixed $B$ gives at most one $b$, and $B=0$ is excluded by primitivity. Choose $j$ maximizing $|a_j|L_j$. Then
$$
 \sum_{b:\,\mathrm{parallel}}|G_m(b)|
 \ll \frac N{L_j}\sum_{1\le |B|\ll Q^2/|a_j|}
                    \min\left(L_j,\frac{Q^2}{|a_j B|}\right)
 \ll \frac{NQ^2\log(2Q)}{U}.
$$
With $|F|\le\mathcal H$, the contribution to (1) is $O(\mathcal H Q N\log(2Q)/U)$, a fixed saving for $\varepsilon<1/2$. We exclude this case in the major-arc enumeration below; it is not necessary to assume the largest normalized step exceeds $Q^2$.

## 3. Coupled major arcs for each covering progression

Consider one cover AP, of length $H$ and nonzero step $g$, with associated phase $F_H$. Its polynomial in the AP index has leading coefficient $g^3 b/m$. Choose a reduced rational $a/\ell$ approximating this coefficient by Dirichlet, with
$$
       \ell\le H^{3-\theta},\qquad
       |g^3b/m-a/\ell|\ll (\ell H^{3-\theta})^{-1},
$$
for a fixed sufficiently small $\theta>0$. On the minor part $\ell\ge H^\theta$, the classical cubic Weyl inequality (uniform in the lower coefficients) gives
$$
       |F_H(b/m)|\ll H^{1-\theta/4+o(1)}.
$$
Together with (2), the minor contribution summed over the cover is at most $n^{o(1)}Q\mathcal H\, n^{-\rho\theta/4}$.

On the major part $\ell<H^\theta$, put $t=g^3 b\ell-a m$. It is a nonzero integer, since $g,b$ are units modulo $m$ and $\ell<m$. Also $|t|\ll Q^2/H^{3-\theta}$; if this is less than 1, the major part is empty. For every dual coordinate,
$$
                              m\mid d_i t-g^3\ell s_i .
$$
Not all of these integers can vanish, since otherwise $s_i$ would be parallel to $d_i$ and that case has already been removed.

Partition the $|s_i|$'s dyadically, with upper endpoints $R_i\ge1$ and each nonzero since the $d_i,b$ are units. In one such box, the number of major modes over all prime pairs is
$$
                n^{o(1)}H^\theta\frac{Q^2}{H^{3-\theta}}\sum_i R_i .
$$
Indeed choose an index with nonzero expression, then enumerate $(\ell,t,s_i)$; the known nonzero integer of polynomial height has at most boundedly many prime pairs dividing it, and for each such pair $s_i$ fixes $b$ by invertibility of $d_i$. No independence assumption on the other dual residues or on the AP centers is used. Within the selected box the weight satisfies
$$
 |G_m(b)|\ll O(1)^r\prod_i\min(L_i,Q^2/R_i),\qquad
  \left(\sum_i R_i\right)\prod_i\min(L_i,Q^2/R_i)
      \le Q^2 N\sum_i L_i^{-1}.
$$
The last inequality follows term by term by bounding the $i$-th product factor times $R_i$ by $Q^2$ and the others by $L_j$. Using $|F_H|\le H$, the Gauss amplitude $O(1/Q)$, division by $Z^2$, and the subpower number of dyadic boxes proves a major contribution for one block of
$$
                      n^{o(1)} Q N\left(\sum_i L_i^{-1}\right)H^{-2+2\theta}.
$$
Summing over the blocks gives $n^{o(1)} Q N(\sum_i L_i^{-1})\mathcal H n^{-\rho(3-2\theta)}$.

The diagonal, minor, major, and parallel contributions are thus respectively
$$
 n^{2-\varepsilon+o(1)},\qquad
 n^{2+\varepsilon-\rho\theta/4+o(1)},\qquad
 n^{4+\varepsilon-\lambda-\rho(3-2\theta)+o(1)},\qquad
 n^{3/2+\varepsilon+o(1)}.
$$
Choose $\theta$ so small that $\rho(3-2\theta)>2-\lambda$ and then $\varepsilon$ smaller than the positive gaps. This proves the result. Absolute values have been used after coupling the actual root Weyl major arcs to the two or more genuine GAP generators and to the prime-pair divisor relation, not by replacing the root multiplier with $n$ across the dual core.

## 4. An inverse corollary, with its precise multiplicity limitation

Suppose $\rho>2/3$, retain the preceding AP cover with $\mathcal H=n^{1+o(1)}$, and assume additionally that the maximum multiplicity of a nonzero cubic chord value is
$$
                   w=\max_{v\ne0}\#\{(a,b)\in A^2:a^3-b^3=v\}
                       \le \exp((\log n)^\gamma)
 \qquad (0<\gamma<1/2 \text{ fixed}).
 \tag{3}
$$
Then the actual eighth collision count has a stretched-logarithmic saving $O(n^6\exp(-c(\log n)^\gamma))$. Here is a precise route, including the progression height issue.

Let $C$ be the support of nonzero chord values. If the weighted four-chord energy is at least $n^6/\exp(c(\log n)^\gamma)$, then $E_+(C)$ is at least this divided by $w^4$, and $|C|\ge n(n-1)/w$. Polynomial Balog–Szemerédi–Gowers therefore supplies a subset of size $n^2\exp(-O((\log n)^\gamma))$ with doubling $\exp(O((\log n)^\gamma))$. [Raghavan, Theorem 1.4](https://arxiv.org/html/2512.11217v2) has quantitative loss $O(\log(3K)\log\log(3K))$ at doubling $K$; it covers that subset by $n^{o(1)}$ translates of convex progressions of rank $r=O((\log n)^\gamma\log\log n)$, each of size $n^{2+o(1)}$. The theorem is over $\mathbb Z$ here, so any finite subgroup is trivial.

For completeness the convex images can be replaced by proper integer boxes with size loss $\exp(O(r^2\log(2r)))=n^{o(1)}$. First use the [Tao–Vu convex rank reduction, Corollary 4.2](https://arxiv.org/pdf/math/0701005) to place the original image in a dilation of a half-proper convex image by $O(2^r)$, with its half-size image contained in the original. On the lattice of that proper smaller body, Theorem 1.6 gives an inner box whose dilation by $\exp(O(r\log(2r)))$ covers the desired body. Its mapped outer box has coordinate volume at most $\exp(O(r^2\log(2r)))$ times the original cardinality; if needed Corollary 1.11 properly encloses it at the same type of additional loss. Symmetric indexing can be shifted to positive-index boxes.

These box steps are not automatically of polynomial physical height. Work with the actual points in $C$ they cover. In the coordinate box choose an affine basis of their coordinate differences. Project to a set of coordinate columns giving an injective linear projection on that affine span. The physical score on this projected span is an affine form with rational coefficients; solve the square system using the known basis score differences, all $O(M^3)$. Cramer's rule bounds the numerators and their common positive denominator $D_0$ by $r!$ times the original coordinate volume times $O(M^3)$, hence polynomially in $n$. Multiplying scores by $D_0^3$, and the true roots and cover steps by $D_0$, preserves all cube and chord equalities while clearing denominators. The projected box has no larger volume or rank. It can again be properly enclosed by the ordinary GAP properization, whose containment in a subpower dilation of the bounded-height box preserves polynomial height. Rank zero contributes at most one scalar value. Thus the translated sieve applies uniformly to each of the resulting containers, also with the scaled polynomial ambient height. Since $\rho>2/3$, the bound holds even with sides of length 1 removed and with no lower bound on the other sides.

There are only $n^{o(1)}$ containers, each now containing $O(n^{2-\delta})$ true chord marks. This contradicts the near-$n^2$ extracted support. Zero chords cost $O_\eta(M^\eta n^5)$ by the usual divisor bound, so they do not affect the stretched-logarithmic conclusion. Hypothesis (3) is substantive: the standard worst-case divisor bound is only $\exp(O(\log n/\log\log n))$, which is not small enough for this unweighted inverse route. No weighted extraction removing that loss has been proved here.
