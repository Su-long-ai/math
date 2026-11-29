# Actual modular concentration of compressed prime-stride cube chords

The [independent prime-stride inverse](independent-prime-stride-inverse.md) reduces a near-maximal eighth moment to many different compressed score sets with large *integer* additive energy. Its suggested modular uniformity test would need to average over primes for each fixed root set, or use additional structure. Uniformity for each isolated prime fails even after the root sizes and square-stride masks are exactly those of a good prime in that note.

## Construction and conclusion

Fix $0<\lambda<1$ and take large primes $p\equiv2\pmod3$. Put $L=\lfloor p^\lambda\rfloor$, $M=Lp^2$. There are $A\subset[1,M]$, $n=|A|\sim p\sqrt L$, and a bin index $j\bmod p$ with:

* all roots are $p$-units, all cubes $x^3\bmod p^3$ have centered-by-bin representatives in the ordinary interval $[jp^2,(j+1)p^2)$, and $A$ is injective modulo $p^2$;
* all nonempty root residue classes modulo $p$ have size $\lfloor\sqrt L\rfloor\sim n/p$, and the number of ordered distinct root pairs agreeing modulo $p$ is $W_p\sim n^2/p\sim pL$;
* for the integer set
  \[
  C_p=\{(x^3-y^3)/p:x,y\in A,\ x\ne y,\ x\equiv y\bmod p\},
  \]
  all residues modulo $p^2$ have representatives in $[-p+1,p-1]$. No element of $C_p$ is divisible by $p$, so every original chord used has exact $p$-adic valuation one.

In this note the modular additive energy of an **integer** set $C$ counts four elements of $C$ with equal sums modulo the modulus; different integers with the same residue retain their multiplicity. For $N=|C_p|$ the divisor bound on nonzero differences of two cubes gives
\[
 W_p M^{-o(1)}\le N\le W_p.
\]
Since the pair sums of $C_p$ occupy at most $4p-3$ residue classes modulo $p^2$, Cauchy yields
\[
 E_{\bmod p^2}(C_p)\ge \frac{N^4}{4p-3}.
\]
This exceeds $N^2+N^4/p^2$ by a factor $\gg p$, and exceeds $N^3$ by at least $p^{\lambda-o(1)}$. Consequently a uniform equidistribution-scale estimate $E_{\bmod p^2}(C_p)\ll M^{o(1)}(N^2+N^4/p^2)$ fails for actual roots satisfying the prime-stride lightness and injectivity assumptions. Taking $0<\lambda<2/5$ even puts $p=n^{2/(2+\lambda)+o(1)}>n^{5/6+\nu}$ for some fixed $\nu>0$.

## Many root residue classes in one cube bin

Write the positive roots other than multiples of $p$ uniquely as
\[
 x=r+pk+p^2 l,\qquad 1\le r\le p-1,\quad 0\le k<p,\quad 0\le l<L.
\]
For fixed $r,k$, divide the cubic expansion by $p^2$ and take floor modulo $p$. The interval bin index of $x^3\bmod p^3$ is
\[
 j\equiv J_r(k)+3r^2 l\pmod p,
 \qquad J_r(k)=3r k^2+\left\lfloor r^3/p^2+3r^2 k/p\right\rfloor.
\]
Since $3r^2$ is a unit and $L<p$, the map $l\mapsto j$ is injective. Thus a bin never obtains two roots from one fixed root residue class modulo $p^2$ (already before selection).

For all $a\not\equiv0\pmod p$,
\[
 \left|\sum_{k=0}^{p-1}e_p(a J_r(k))\right|\ll\sqrt p(\log(2p))^2\tag{1}
\]
uniformly in $r$; here $e_p(s)=\exp(2\pi i s/p)$. To check (1), write $3r^2=pQ+b$ with $0<b<p$ and $c=r^3/p^2$, and use $0<a<p$. The floor twist, after pulling out $Qk$ as an integral linear phase, factors as
\[
 e_p(a\lfloor c+bk/p\rfloor)
 =e_p(ac)\,e(ab k/p^2)\,e\bigl(-(a/p)\{c+bk/p\}\bigr).
\]
The last function is the pullback by $k\mapsto bk\bmod p$ of $s\mapsto e(-(a/p)\{c+s/p\})$. Its cyclic total variation on $s=0,\ldots,p-1$ is $O(1)$, because the fractional part makes one turn and has at most one jump away from the cyclic join. Its normalized finite Fourier transform has $\ell^1$ norm $O(\log(2p))$: summation by parts bounds the $b'$-th coefficient by $C/(1+\min(b',p-b'))$. Pullback by the permutation $s=bk$ preserves the norm. The linear twist $k\mapsto e(ab k/p^2)$ likewise has *normalized* Fourier $\ell^1$ norm $O(\log(2p))$, by the geometric sum estimate $\min(p,\|ab/p^2-u/p\|^{-1})$ for the unnormalized coefficient at $u$ and sorting $u/p$ by its distance from $ab/p^2$ on the circle. Expand both twists. The sum over $k$ under each pair of coefficients is a complete quadratic Gauss sum with nonzero leading coefficient $3ra\bmod p$, so its absolute value is $\sqrt p$ (squaring and summing over differences proves this directly). This proves (1).

Let $B_r(j)$ be the number of roots from row $r$ whose cube is in bin $j$. Its mean over $j$ is $L$. The Fourier transform of $B_r$ is the transform of $J_r(k)$ multiplied by $\sum_{0\le l<L}e_p(3ar^2 l)$. Thus (1), Parseval, and distinctness of the $L$ residues give
\[
 \sum_{j\bmod p}|B_r(j)-L|^2\ll \bigl(\log(2p)\bigr)^4\sum_{a\bmod p}\left|\sum_{l<L}e_p(3ar^2 l)\right|^2
 =O\bigl(pL(\log(2p))^4\bigr).
\]
The number of $j$ with $B_r(j)<L/2$ is $O(p(\log(2p))^4/L)$. Count over all $r$ and average over $j$ to choose one bin with $(1-o(1))p$ rows satisfying $B_r(j)\ge L/2$. From each of those rows choose exactly $\lfloor\sqrt L\rfloor$ roots. This gives the set promised above and all the stated congruence conditions.

Finally, if two selected roots have $x\equiv y\bmod p$, their cube representatives in this bin differ by an integer of magnitude strictly less than $p^2$ and divisible by $p$. Dividing their actual cube difference by $p$ gives the same class modulo $p^2$ as that divided representative difference. This proves the compressed short residue interval, and regularity plus injectivity modulo $p^2$ proves the exact valuation by $x^2+xy+y^2\equiv3y^2\bmod p$.

**Limit.** The chosen set can depend on the single prime $p$. This counterexample does not show that a single fixed $A$ can concentrate at a positive proportion of the stride primes, does not show large *integer* additive energy, and does not satisfy (or refute) any assumed near-critical eighth-moment lower bound. It rules out using a p-uniform modulus-$p^2$ energy estimate merely from the good-stride hypotheses or smoothness of the compressed polynomial.
