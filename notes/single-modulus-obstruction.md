# A single cubic modulus is insufficient at the critical density

Work with the pure cube. Write $T_\Delta$ for the count of ordered pairs of quadruples from $A$ with prescribed difference $\Delta$ of their cube sums, and $T=T_0$. This note concerns tests by modular counts: lower bounds for **modular** energy are not lower bounds for $T$.

## Modulo $p^3$, even with distinct unit indices modulo $p$

For infinitely many $M=p^2$, $p$ prime, there are sets of size $n\asymp p$ in $[1,M]$ satisfying the public middle-density and ordinary-expansion conditions for which the eight-point collision count **modulo $p^3$** is $\gg p^6$. In fact a subset of comparable size responsible for this count consists entirely of units with distinct residues modulo $p$. A universal replacement of the original count by the count modulo a single chosen prime's cube cannot yield a bound $M^\eta n^5$.

Take an odd prime $p>3$ and its $p$ bins of length $p^2$ partitioning $[0,p^3)$ in the residue space of $x^3\bmod p^3$. For base residue $u\in\{1,\ldots,p-1\}$, let $N_{u,b}$ be the occupancy in bin $b$ of the $p$ roots $x=u+p v$, $0\le v<p$. For two such roots with the same $u$ and $v-v'\ne0\bmod p$, their cube difference, divided by $p$, is
\[
 3u^2(v-v')+3up(v-v')(v+v')\pmod {p^2}.
\]
If both residues are in the same bin, their signed difference in their representatives has magnitude $<p^2$. The displayed residue must then lie in $(-p,p)$ modulo $p^2$. Fix $\delta=v-v'\bmod p$, nonzero. The actual signed difference of the indices $v-v'$ is $\delta$ or $\delta-p$; fix that choice too. The displayed expression has a fixed residue modulo $p$. Its top digit is an affine function of $s=v+v'\bmod p$ with nonzero slope $3u\delta$. At most two $s$ can put it in $(-p,p)$; each $s$ and $\delta$ determine one ordered pair modulo $p$ because $2$ is invertible. Thus at most $4(p-1)$ distinct ordered pairs for a fixed $u$ are in the same bin. Including the identical pairs,
\[
 \sum_b N_{u,b}^2\le5p,\qquad
 \sum_{u,b} N_{u,b}=p(p-1),\qquad
 \sum_{u,b}N_{u,b}^2\le5p(p-1).
\]
Cauchy implies there are at least $p(p-1)/5$ occupied $(u,b)$ cells. Some single bin has at least $(p-1)/5$ distinct unit roots modulo $p$ represented. Select one per $u$ as $A_0$. The fourfold sums of the cube residues for $A_0$ lie in an interval of length at most $4p^2$ modulo $p^3$. Pigeonhole plus Cauchy therefore gives at least $|A_0|^8/(4p^2+1)\gg p^6$ modular collisions.

One may augment $A_0$ by an ordinary Sidon set in $[1,p^2]$ of size $\asymp p^{4/5}$, using the explicit construction from [the nonlinear fibre example](nonlinear-fixed-h-counterexample.md). Then $|A|\asymp p$ and $|2A-2A|\gg p^{8/5}$, enough for every fixed $0<\varepsilon\le1/2$ when $p$ is large. The modular lower bound remains. The **core** $A_0$, not necessarily the padding, has distinct unit residues modulo $p$.

For $p\equiv2\bmod3$, even cubing is injective on the units modulo $p^3$. The example is thus not a large repeated-cube fibre. The construction can be made for each such prime in turn; it does not give one set bad for many independent primes.

## Three-prime products give a correct target-scale comparison

Suppose $n\ge M^\kappa$ with $\kappa>0$ fixed and take primes $\mathcal P\subset[n,2n]$ (or just those $2\bmod3$), $Z=|\mathcal P|$. For every distinct unordered triple $\{p,q,r\}$, let $E_{pqr}$ be the eight-point count with equality of cube sums modulo $pqr$. The following is exact up to a positive bounded error:
\[
  T\ \le\ \binom Z3^{-1}\!
           \sum_{\{p,q,r\}\subset \mathcal P} E_{pqr}
        \ \le\ T+O_{\kappa,\eta}(M^\eta n^5).
\]
Indeed each nonzero $\Delta$ with $|\Delta|\le4M^3$ has $O_\kappa(1)$ prime factors in $[n,2n]$ and thus is admitted by only $O_\kappa(1)$ such triples. Sum the erroneous multiplicities over at most $n^8$ tuples and divide by $\binom Z3\gg n^3/(\log n)^3$. Thus one needs a theorem that handles **joint** residue structure across three genuinely different sieve primes, rather than a pointwise guarantee for a prime-power lifting. This comparison does not itself bound the average, and the previous one-prime construction does not contradict it.
