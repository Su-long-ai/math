# Fine geometric and sieve proxies do not certify smooth energy

**PROVED as an obstruction to proof strategies, not as a smooth
counterexample.**

Let $y=(\log X)^{3/2}$ and fix $0<\lambda<1$.
There are even subsets of $(X/2,X]$ of size at most $X^{1/3}$ with all
of the following properties:

- every progression of $J$ actual indices meets the set in at most
  $J^{1/3}\exp(O(\log X/\log\log X))$ points;
- every retained point lacks prime factors in
  $(y,Z]$, $Z=\exp((\log X)^\lambda)$;
- there are $\gg X^{\kappa_b-o(1)}$ true ordered non-diagonal collisions
  whose gaps are all $X^{1-o(1)}$, and whose roots after division by 2
  are squarefree and pairwise coprime.

Here $b\ge2$ is any fixed integer and
$\kappa_b=\log_b((2b^3+b)/3)/3$, which is greater than $3/4$ even at
$b=2$ and tends to 1 as $b$ grows. The allowed prime factors **above**
$Z$ make these sets non-smooth. This proves that the short-AP bound,
long-distance clearance, low-gcd/low-square-part cleanup, and all
negative tests of ordinary divisibility in a large subpower range
still do not settle the smooth task.

## Construction and real collision count

Let $k=\lfloor\log X/(3\log b)\rfloor$ and
$N=b^k$. Pick independent uniformly distributed integer
$d_1,\ldots,d_k$ in $[1,B]$, where
$B=\lfloor X/(1000 b k)\rfloor$. For a digit word
$v\in\{0,\ldots,b-1\}^k$ put $w(v)=6\sum_i v_i d_i$.
All offsets have size less than $X/100$.
A nonzero difference vector of digit words vanishes with probability
at most $1/B$ by fixing all but one of its nonzero columns.
The union bound $(2b-1)^k/B=o(1)$ implies injectivity with probability
$1-o(1)$.

A one-digit equality has
$e_b=\sum_s |\{(a,d):0\le a,d<b,\ a+d=s\}|^2
=(2b^3+b)/3$ solutions. Tensor those choices across the $k$ digits
to produce $e_b^k$ actual four-word equalities. Any equality with a
repeated word fixes at most two free words, so at most $6N^2=o(e_b^k)$
are removed. For each of the remaining records, fixing all but one
nonzero coordinate of a pair difference shows
$\Pr(|w(v)-w(v')|\le X^{1-\eta})\ll_b X^{1-\eta}/B$.
With $\eta=1/\sqrt{\log\log X}$ this tends to zero.
The union bound over six pairs and Markov's inequality show that,
for most choices of $d$, a $1-o(1)$ fraction simultaneously have all
six distances at least $X^{1-\eta}$.

## Every short progression, not average occupancy

For a fixed progression $Q$ of $J$ integer points intersecting the
offset interval, expand the $t$-th moment of its occupancy for any
positive integer $t$. Ordered $t$ digit words of rational linear
rank $r$ have at most $\binom tr N^r b^{r(t-r)}$ choices: fix a basis
of $r$ listed words and project its span injectively on $r$ coordinate
axes. Specify a nonzero $r$ by $r$ minor for the basis. Fixing all
other $d_i$, each given list of $r$ candidate outputs in $Q$ allows
at most one vector of these $r$ random inputs. Therefore the
probability for any such list of words is at most $(J/B)^r$.
For progressions considered inside the physical interval we may take
$1\le J\le X+1$, and $NJ/B\ll_b k J^{1/3}$. Consequently the
$t$-th moment is at most $J^{t/3}\exp(O_b(t^2+t\log k))$.
For $t=\lceil 6\log\log X\rceil$, Markov at threshold
$J^{1/3}\exp(\log X/\log\log X)$ gives $O(X^{-5})$ for large $X$.
There are $O(X^3)$ progressions inside an interval of length $O(X)$,
including one-point sets. Thus one choice of $d$ satisfies the
occupancy claim concurrently with injectivity and all-long collisions.
Translations, passage to a subset, and dilation by 2 preserve this
type of bound: preimages of progression intersections with one
congruence class are again progressions with no more indices.

## Sieve translation on the same true tuples

From now on $d$ is fixed. Let the common translation $t_0$ range over
a real interval containing $\asymp X$ integers, for example
$[3X/10,\,2X/5]$, with $t_0\equiv1\pmod 6$.
Every point $2(t_0+w(v))$ then belongs to the desired window; all
divisibility tests below concern $t_0+w(v)$, and factors 2,3 are
absent. Fix one of the surviving distinct quadruples with offsets
$w_i$. For each prime $5\le p\le Z$, exclude:

1. each residue $t_0\equiv-w_i\pmod{p^2}$ for squarefreeness;
2. each residue $t_0\equiv-w_i\pmod p$ when $p\mid w_i-w_j$
   for some $i\ne j$, for pairwise coprimality;
3. each residue $t_0\equiv-w_i\pmod p$ when $p>y$.

There are at most 4 forbidden classes at level $p$ and 4 extra
classes at level $p^2$. The deleted local proportion $\alpha_p$
is at most $4/p+4/p^2<1$. The sum of $\alpha_p$ over $p\le Z$ is
$O(\log\log X)$ and the allowed local product is
$\prod(1-\alpha_p)\gg(\log X)^{-C}$ with absolute $C$; the few
small primes have a uniformly positive allowed proportion.

For explicit lower-bound inclusion-exclusion, truncate at odd
$R\asymp C_1\log\log X$ with $C_1$ large. The main terms of the
intersections are the products of the $\alpha_p$ by the CRT.
Their truncation error is bounded by
$(\sum\alpha_p)^{R+1}/(R+1)!\le \tfrac12\prod(1-\alpha_p)$
after increasing $C_1$. Every intersection involving at most
$R$ primes is a union of at most $\prod(4p+4)$ classes modulo
the product of their $p^2$. Counting in the interval with
$t_0\equiv1\pmod6$ has at most one error per such class.
Summing the errors costs at most $(C_2 Z^2)^{R+1}=X^{o(1)}$.
Hence at least $c X(\log X)^{-C}$ translations survive, uniformly
for the fixed quadruple.

For $p>Z$, pair-gcd exclusions affect only prime divisors of the
six fixed nonzero differences, so their total lost translations
are $O(\log X\cdot (X/Z+1))$. Square divisibility by $p^2$ for
$Z<p\le\sqrt X$ costs $O(X/Z+\sqrt X)$ by summing even over
all possible integer $p$. Both losses are $o(X(\log X)^{-C})$.
This preserves a lower bound $\gg X(\log X)^{-C}$ for the
number of translations per tuple. The translation respects
its exact additive equality and distances.

Average over $t_0$. For at least one translation, at least
$e_b^k(\log X)^{-O(1)}=X^{\kappa_b-o(1)}$ of the original genuine
quadruples survive the sieve, squarefree and pairwise coprime
after removing 2. Keep only individual points surviving the
ordinary prime exclusions and the squarefree filter; the
counted tuples remain. This completes the construction.

**Boundary.** Neither this example nor a finite trial contradicts
the positive factorization condition $P^+(x)\le y$. Enforcing the
absence of **all** larger primes or controlling the whole positive
smooth divisor of almost full height is precisely outside this
argument. Coprimality is asserted on the counted tuples, not on
every pair in the ambient example.
