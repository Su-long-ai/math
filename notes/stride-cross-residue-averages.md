# Actual cross-residue pruning and an average over fixed root cube bins

These results retain the actual root set in the [vertical/nonvertical common-level inverse](nonvertical-cubic-slope-inverse.md). They are unconditional estimates on subcounts (or structural refinements of that inverse), not an unrestricted eighth-moment saving. Throughout $A\subset[1,M]\cap\mathbb Z$, $n=|A|\asymp\sqrt M$, $v(x,y)=x^3-y^3$, $h(x,y)=x-y$, $Q(x,y)=x^2+xy+y^2$, and $D\ll_\eta M^\eta$ bounds nonzero chord value multiplicity.

## 1. Predicted ordinary residues on the actual nonvertical side

Use the notation of equation (6) in the [common-level inverse](nonvertical-cubic-slope-inverse.md). Thus $p\asymp P$ is a vertical inert prime, $q\asymp Q$ is the independent nonvertical prime (the scale $Q$ is distinct from the norm $Q(x,y)$), and both strands have the same signed integer level $t\ne0$. The running vertical weights satisfy
\[
 R_p(t)\le DW_p,\qquad \sum_p W_p\ll n^2,\qquad W_p\le n^{2+\delta}/P,
\]
where $W_p$ counts all ordered distinct roots agreeing modulo $p$. Work after the previously justified cuts: on the nonvertical side both lengths are $p$-units, its exact norms are unequal, $q$ divides their difference, and $q\nmid t$. Each actual quadruple therefore has at most $O(1)$ labels $q\asymp Q$ because their exact norm difference is a nonzero polynomial-height integer.

Let $H=(a-b)+(c-d)$ for a nonvertical quadruple. For each vertical $p$ choose any list of at most $J$ residues for $H$, independently of $t$ and of the quadruple. The raw contribution of this selected subcount to (6) is
\[
 \ll JD\frac{n^{6+2\delta}}{P^2}.\tag{1}
\]
For fixed $p$ and fixed $H_0\bmod p$, the vertical strand ensures $t=0\bmod p$. Given the first chord residues $(a,b)$ with $a-b\ne0$, the other length is $c-d=H_0-(a-b)$ modulo $p$. It is nonzero on retained tuples. Substituting it into $c^3-d^3=-(a^3-b^3)$ leaves a genuine quadratic in $c$, hence at most two ordered residue pairs $(c,d)$. The reverse degree is at most two by the same argument. Put $m_r=|A\cap(r+p\mathbb Z)|$ and weight each ordered residue pair by $m_a m_b$. The bounded-degree bipartite adjacency and Cauchy give at most $2(\sum_r m_r^2)^2=2(n+W_p)^2$ actual quadruples. Multiplying by $DW_p$ for the vertical weight, using the bounded number of $q$ labels per quadruple, and summing $p$ proves (1). Thus $J\le P n^{-12\delta}$ such residues can be removed at cost $o(n^{6-9\delta}/(P(\log n)^2))$. In particular one may require $p\nmid H$. Since $h_1,h_2$ and their norms are units modulo the inert $p$, the identity
\[
 t=H Q_2+h_1(Q_1-Q_2)
\]
then also gives $p\nmid(Q_1-Q_2)$.

### Adaptive residue curves after the first actual chord

For each $p$ and each first **actual** nonvertical chord $(a,b)$, allow any $J$ polynomials of degree at most $d_0$ in the residue pair $(c,d)\bmod p$, not vanishing identically on the curve $c^3-d^3=-(a^3-b^3)$ over $\overline{\mathbb F}_p$. This covers predicting lists for the second ordinary length, midpoint sum, or norm, and for the full ordinary defect. It also covers genuinely coupled nonlinear polynomial cuts. The selected raw mixed mass is
\[
 \ll D\sqrt{d_0JP}\,\frac{n^{6+2\delta}}{P^2}.\tag{2}
\]
Indeed the projective curve $X^3-Y^3+(a^3-b^3)Z^3=0$ is smooth and absolutely irreducible, as $p>3$ and $a-b\ne0$ for an inert prime (cubing permutes $\mathbb F_p$). Thus each first actual chord allows at most $3d_0J$ second residue pairs by Bézout. For a given second residue pair, there are at most $p$ first residue pairs compatible with $t=0\bmod p$: choose one first residue and invert cubing to find the other. This reverse count is of residue pairs, not actual lifts. To preserve adaptation to the first actual lift, put in the adjacency matrix the fraction of actual first-root pairs in a given residue pair for which the specified second residue pair is accepted. The row sums are at most $3d_0J$, the column sums at most $p$, and the entries lie in $[0,1]$. Schur's bound on its Euclidean operator norm is $\sqrt{3d_0Jp}$. Against the weights $m_a m_b$ on each side, it bounds the number of genuine quadruples by $\sqrt{3d_0Jp}(n+W_p)^2$. Complete as above. For fixed $d_0$ one can remove all choices with $J\le P n^{-24\delta}$. If the lists also depend on $q$, one may first union the lists over all $q$ in its dyadic range, so the same conclusion holds if $JQ\le P n^{-24\delta}$. Neither estimate permits adapting to the exact $t$ or to a chosen third root, when tautological predictions are possible.

## 2. Both independent primes can have exact valuation one

Assume $n^{3/4+\nu}\le Q\le n^{1-20\delta}$ with fixed $\nu>6\delta$. Within the nonvertical strand, let $W_{q^2,\ell}$ be the number of retained genuine chords with norm residue $\ell\bmod q^2$. Then
\[
 \sum_{q\asymp Q}\sum_{\ell\bmod q^2}W_{q^2,\ell}^2
 \ll_\eta Qn^3+M^\eta\frac{n^{11/2}}{Q^2}+\frac{n^{4+8\delta}}Q.\tag{3}
\]
Write $B_q=\lceil n^{1+4\delta}/Q\rceil$ for the q-light class cap, and $W_{q^2}$ for the number of distinct actual ordered root pairs agreeing modulo $q^2$ before restrictions; this notation does not prescribe their norm. In a fixed norm residue $\ell$ modulo $q^2$, on the branch where both $2a+b$ and $a+2b$ are units modulo $q$, simple root lifting of the quadratic gives degree at most two in either direction in the graph of root residue classes modulo $q^2$. Against the true vertex weights $|A\cap(r+q^2\mathbb Z)|$, the regular chord mass is at most $2(n+W_{q^2})$. In the complementary branch, if $2a+b=0\bmod q$ then $\ell=3b^2/4\bmod q$, leaving at most two choices of $b$'s class (and consequently of $a$'s class). Reversing orientation covers the other derivative. Thus the total singular chord mass per $\ell$ is at most $4B_q^2$. Consequently $W_{q^2,\ell}\ll n+W_{q^2}+B_q^2$. Its sum in $\ell$ is at most $n^2$, so apply the [prime-square root norm-graph average (9)](independent-prime-stride-inverse.md#unconditional-square-stride-pruning-including-the-actual-level) over $q$ to prove (3).

When $t\ne0$, $\sum_{p\mid t}R_p(t)\ll D n^{2+\delta}/P$. Multiply this bound by (3) to remove nonvertical tuples with $q^2\mid Q_1-Q_2$ from (6). Under the stated lower and upper bounds for $Q$, all three terms give $o(n^{6-9\delta}/(P(\log n)^2))$ by choosing the divisor exponent sufficiently small. This argument did **not** assume injection of the q-light root set modulo $q^2$; the average $W_{q^2}$ handles its exact multiplicities. Therefore one may require $v_q(Q_1-Q_2)=1$. Together with §1 and $q\nmid t$, the two exact integers $t$ and $Q_1-Q_2$ have independent private primes. If also $P\ge n^{5/6+\nu'}$ with $\nu'>2\delta$ and $P\le n^{1-20\delta}$, the vertical root pruning gives $v_p(t)=1$, as well as valuation one for both vertical chord values.

One may additionally remove vertically chosen slopes: after the first actual vertical chord and $p$ are given, let the second chord have its norm in any list of $J$ residues modulo $p$. A vertical chord with roots in a class $r\bmod p$ has norm $3r^2\bmod p$. For each listed residue there are at most two classes $r$, and each contains at most $B_p^2$ actual ordered pairs. Summing over first chords and all levels, this costs $O(J B_p^2 W_p)$ per vertical prime. Against the nonvertical pointwise cap $X(t)\ll n^{2+\delta/20}$ at $t\ne0$, the total is negligible for $J\le P n^{-19\delta}$. In particular the two vertical norms can be required to **differ modulo $p$**, in addition to the generic nonvertical norm gap being a $p$-unit. All the prunings leave the same exponents in the two-strand level and matching conclusions, since they cost lower order in the raw mixed moment.

## 3. True many-modulus exclusion of one common cube bin

The [compressed modular counterexample](compressed-prime-cubic-modular-obstruction.md) puts almost all cube residues globally in one interval of width $p^2$ modulo $p^3$. For a **fixed** $A$, this cannot occur on a power-proportion of primes in the relevant dyadic range. Here is a precise unconditional form that uses the actual unweighted $F_A(\alpha)=\sum_{x\in A}e(\alpha x^3)$. Fix $\rho,\kappa>0$ and let $n^\rho\le P\le n^{1-\kappa}$. There are fixed $e_0,b>0$ depending only on $\rho,\kappa$ such that for all integers $1\le |a|\le n^{e_0}$,
\[
 \sum_{P<m\le 2P}|F_A(a/m^3)|^2\ll Pn^{2-8b}.\tag{4}
\]
Outside $O(Pn^{-4b})$ integers $m$, every interval of width $m^2$ modulo $m^3$ contains at most $O(n^{1-b})$ actual roots' cube residues. This also excludes the construction for all but a power-small fraction of the primes $p\equiv2\bmod3$ in the range, since there are $\gg P/\log n$ such primes.

For the proof of (4), sum over the integers first (the integrand is nonnegative), and expand over the true pair difference $d=x^3-y^3$. Choose $0<e_0<\min(\rho,\kappa)/20$. Pairs with $|ad|\le P^3 n^{e_0}$ satisfy $|x-y|\le P n^{e_0/3}$ because $|x^3-y^3|\ge|x-y|^3$ for positive roots. Hence there are $O(n(1+P n^{e_0/3}))$ such pairs, a fixed power below $n^2$. For the other pairs, on $[P,2P]$ the $k$th derivative of $f(u)=ad/u^3$ has constant sign and magnitude comparable (with $k$-dependent constants) to $\lambda_k=|ad|/P^{3+k}$. Select the smallest $k\ge2$ with $\lambda_k\le n^{-e_0}$; it lies below some fixed $K$ since $|ad|\ll n^{6+e_0}$ and $P\ge n^\rho$. By the classical derivative bound as given in [Heath-Brown, equation (1)](https://arxiv.org/pdf/1601.04493), the bound divided by $P$ is
\[
 O_k\big(\lambda_k^{1/(2^k-2)}+P^{-2^{2-k}}\lambda_k^{-1/(2^k-2)}\big).
\]
If $k=2$ then $\lambda_2\gg n^{e_0}/P^2$, and the second term is $O(n^{-e_0/2})$. For $k\ge3$ minimality gives $\lambda_k>n^{-e_0}/P$, making the second term at most $P^{-(3-2^{3-k})/(2^k-2)}n^{e_0/(2^k-2)}\ll n^{-e_0/(2^k-2)}$. The first term has the same saving by selection of $k$. Thus summing all pairs proves (4) with sufficiently small fixed $b<e_0$. For each $1\le |a|\le n^b$, Markov and a union bound leave at most $O(Pn^{-5b})$ exceptions to $|F_A(a/m^3)|\le n^{1-b}$. The nonnegative Fejér kernel at bandwidth $\lfloor n^b\rfloor$ is $\gg n^b$ on any arc of length $O(1/m)$ about its center, since $m\ge n^\rho$. Evaluate its sum against the actual cube phases: the zero term contributes $n$, and its nonzero coefficients are bounded by one and meet the just-established Fourier bound. Dividing by the height $n^b$ bounds the number in every bin position by $O(n^{1-b})$.

**Scope of the average.** This excludes a globally common cube-residue bin, or a subpower union of such bins, for most primes of one fixed $A$. It does not preclude a different bin for each root class modulo $p$, nor does it estimate the full additive energy of compressed chord scores. Applying the derivative estimate directly to an actual stride sum reinstates $p\mid x-y$, so for each fixed pair only a bounded number of moduli contribute; one may not use the signed cancellation in (4) after this restriction without a new argument.

## 4. Allow the adaptive curves to depend on both prime labels

The union-over-$q$ cost in §1 can be improved by a factor close to $n/P$ in the effective degrees. Let $b=\lfloor n^{1-2\delta}/P\rfloor$ (large in the original range) and work with each admissible pair $(p,q)$ from the common-level proof. In the **nonvertical** test for that pair, additionally delete roots belonging to an original $p$-class of size below $b$, and delete all original root classes of size at least two modulo $pq$. The first deletion costs at most $2P b\ll n^{1-2\delta}$ roots; the second costs at most $W_{pq}\le n^{2+\delta}/(PQ)\ll n^{2/3+\delta}$ roots. Both are $o(n^{1-\delta})$. Rerun the light norm graph lower bound on the subset actually left: the original q-light root and norm-graph truncations still have their previous upper costs, and the loss of at most $o(n^{1-\delta})$ roots leaves $|F|\gg n^{1-\delta}$ on the same large-value set. Thus the pair-dependent nonvertical polynomials have the original signed lower bound. All old upper-bound removals remain valid by coefficientwise domination by the former nonvertical polynomials. The retained root set for each pair is injective modulo $pq$.

Now allow the $J$ curves in §1 to depend on the actual first nonvertical chord and **both** labels $(p,q)$. For fixed actual $(a,b),p,q$, a compatible second residue pair $(c_*,d_*)\bmod p$ that meets a selected curve must still satisfy $c_*^3-d_*^3=-(a^3-b^3)\bmod p$, so at most $3d_0J$ such pairs exist. For each individual $c$ in the prescribed class $c_*\bmod p$, the q-norm condition $Q(c,d)=Q(a,b)\bmod q$ leaves at most two $q$-classes for $d$. Its $p$-class is prescribed and injection modulo $pq$ leaves at most two actual $d$; the reverse conclusion holds with $c,d$ interchanged. Thus among the original $m_{c_*}m_{d_*}$ lifts, at most $2\min(m_{c_*},m_{d_*})$ qualify, a fraction at most $2/b$. The original weights $m_r=|A\cap(r+p\mathbb Z)|$ are used for this denominator; a retained class necessarily had at least $b$ original roots, though it may have fewer after pair-dependent deletions.

For fixed $p$ now take the fractional adjacency between first and second ordered residue pairs. Its entry is the sum over $q$ of the fractions of all original quadruple lifts which qualify at $q$. This entry is bounded by $O(1)$, because any actual qualifying quadruple with $Q_1\ne Q_2$ occurs for just $O(1)$ prime divisors $q$ of that exact difference. The row sums are $O(d_0 J Q/b)$ by the preceding paragraph, first fixing a first lift and then averaging it. The column sums are $O(p)$, since cubing is a permutation modulo $p$ and there are at most $p$ first residue pairs satisfying the necessary cubic residue equation. Consequently Schur's inequality and the same weighted normalization and level bound as in (1) give a raw mixed loss of
\[
 \ll D\sqrt{d_0 JQP/b}\,\frac{n^{6+2\delta}}{P^2}.\tag{5}
\]
For fixed degree this is negligible for $JQ\le n^{1-26\delta}$ since $bP\asymp n^{1-2\delta}$. Thus even when $Q\asymp P$, one may delete genuine curves depending on both prime labels and on the first two actual roots. The gain is due to CRT injection on a real pair-dependent subset and the bounded number of q labels of a real norm gap; it does not amount to replacing sparse root membership by a full conic. As in §1, this is still an exclusion theorem: it does not force any particular low-complexity curve to occur.

A related vertical-side cut is sometimes useful. Under the high-$P$ deletion that makes actual vertical roots injective modulo $p^2$, one may choose any list of $J$ residues for the normalized level $t/p$, or for either missing chord's normalized length $h_2/p$, **after** the first actual vertical chord and $p$ are known. For a fixed residue of the compressed second value $v_2/p$ and a fixed second lower root $y$, the Taylor congruence forces a unique upper-root class modulo $p^2$; the same uniqueness is immediate for fixed $h_2/p\bmod p$. Thus each first chord permits at most $Jn$ second chords in these cuts. The total vertical mass over levels and primes is $O(J n\sum_p W_p)=O(Jn^3)$; multiplying by the nonvertical pointwise cap $O(n^{2+\delta/20})$ at nonzero levels proves negligible loss for $J\le(n/P)n^{-11\delta}$. This is more flexible than simply deleting $p^2\mid t$, but does not let the residue list depend on the other strand's known exact $t$.

## 5. Low-complexity row-dependent cube bins also fail for most moduli

The fixed-$A$ average extends to some row-dependent phases. Fix $d\ge1$ and $\rho,\kappa>0$, still with $n^\rho\le P\le n^{1-\kappa}$. There is a fixed $b>0$ such that, outside $O(Pn^{-b})$ integers $m\asymp P$, the following holds simultaneously for every polynomial $B_m(X)=\sum_{j=1}^d b_{j,m}X^j$ with **integer** coefficients $|b_{j,m}|\le n^b$, and every offset $\beta\in\mathbb T$:
\[
 \#\left\{x\in A:\left\|\frac{x^3}{m^3}+\frac{B_m(x)}m-\beta\right\|_{\mathbb T}\le\frac1m\right\}\ll n^{1-b}.
\tag{6}
\]
Because $B_m(x)\bmod m$ depends only on $x\bmod m$, this permits the center of the cube-residue bin to vary with the root class according to that polynomial. The offset is arbitrary and can depend on the modulus. This does not cover arbitrary functions on the residue classes, or even arbitrary large coefficients modulo $m$.

Here is the required signed estimate, uniform for each prescribed polynomial $B$ of degree at most $d$ and $1\le|a|\le n^e$, with fixed sufficiently small $0<e<\min(\rho,\kappa)/100$ and coefficients of $B$ bounded by $n^e$:
\[
 \sum_{P<m\le2P}\left|\sum_{x\in A}e\!\left(a x^3/m^3+B(x)/m\right)\right|^2\ll Pn^{2-\sigma},
\tag{7}
\]
where $\sigma>0$ depends only on $d,\rho,\kappa$. Expand root pairs, put $X=a(x^3-y^3)$ and $Y=B(x)-B(y)$, and count pairs with $|X|\le P^3 n^{8e}$ trivially as in §3, costing $O(Pn(1+P n^{8e/3}))$. For the others, apply the derivative bound to $f(u)=X/u^3+Y/u$. The exact derivative is
\[
 f^{(k)}(u)=(-1)^k k!u^{-k-3}\big((k+1)(k+2)X/2+Yu^2\big).
\]
Let $\lambda_k=\max(|X|/P^{k+3},|Y|/P^{k+1})$, and choose the smallest $k\ge2$ with $\lambda_k\le n^{-4e}$. The range of $k$ is bounded since $|X|\ll n^{6+e}$ and $|Y|\ll_d n^{2d+e}$. If the bracket has no positive zero near $[P,2P]$, its absolute value is comparable to $\lambda_kP^{k+3}$ on the interval. Otherwise the zero $u_0$ is in $[P/2,4P]$ and the bracket magnitude is comparable to $\lambda_kP^{k+3}|u-u_0|/P$ there. Discard $|u-u_0|<P n^{-e}$, costing $O(Pn^{-e}+1)$ terms, then dyadically partition by the remaining distance from $u_0$. Each of $O(\log n)$ intervals has fixed sign and derivative magnitude comparable to a number between $\lambda_k n^{-e}$ and $O(\lambda_k)$. For $k=2$, $\lambda_2>n^{8e}/P^2$; the second term in the classical derivative bound, normalized by $P$, is $O(n^{-7e/2})$ even at the smallest allowed derivative. For $k\ge3$, minimality gives $\lambda_k>n^{-4e}/P$, so that term is at most $O_k(P^{-(3-2^{3-k})/(2^k-2)} n^{5e/(2^k-2)})$, also a power saving. The first term visibly saves a power in either case. Shorter subintervals do not worsen these estimates, since each positive power of their length can be bounded by the corresponding power of $P$. Summing all root pairs proves (7).

Choose $b$ sufficiently small relative to $e,\sigma,d$. For each possible $B_m$ and harmonic $1\le a\le\lfloor n^b\rfloor$, use (7) with the polynomial $a B_m$, whose coefficients are $\le n^{2b}\le n^e$. Markov followed by a union bound over $O_d(n^{(d+1)b})$ choices leaves at most $O_d(Pn^{-\sigma+(d+3)b})$ exceptional moduli on which any Fourier sample exceeds $n^{1-b}$. With $b\ll\sigma/(d+4)$ this is $O(Pn^{-b})$. The Fejér argument in §3 proves (6), uniformly over the real offset and all allowed modulus-dependent polynomials.
