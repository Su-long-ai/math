# Random and separated-cluster benchmarks for pure cubes

Let $[M]=\{1,\dots,M\}$ and let $T(A)$ count the ordered solutions of
$x_1^3+\cdots+x_4^3=y_1^3+\cdots+y_4^3$ in $A^8$, including repeated endpoints. These are results for random sets or a structural class, not the worst-case bound for arbitrary $A$. All power losses $M^\eta$ below can be made arbitrarily small.

## 1. Uniform random subsets: expected moment at the lower-bound scale

Write $e(t)=\exp(2\pi i t)$ and $f(\alpha)=\sum_{x=1}^M e(\alpha x^3)$. The analytic input is
$$
\int_{\mathbb T}|f|^2=M,\qquad
\int_{\mathbb T}|f|^4\ll_\eta M^{2+\eta},\qquad
\int_{\mathbb T}|f|^8\ll_\eta M^{5+\eta}.
$$
The first is orthogonality. The fourth-moment bound also follows from factorizing $x^3-y^3$, then counting the signed divisor $x-y$ and solving a quadratic for $y$ at any nonzero level. The eighth-moment bound is the cubic case $k=j=3$ of [Hua's lemma](https://doi.org/10.1090/mmono/013/13); a directly accessible independent proof of both required estimates is [Hughes and Wooley, Theorem 4.1, equations (4.1) and (4.2)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf), with $a=1_{[M]}$. For the unweighted eighth moment we can also use the stronger $\int_{\mathbb T}|f|^8\ll M^5$ of [Vaughan, *On Waring's problem for cubes*, Theorem 2](https://doi.org/10.1515/crll.1986.365.122), as recorded immediately after Hughes--Wooley's (4.3).

For $A$ sampled uniformly from all size-$n$ subsets of $[M]$, $1\le n\le M$, one has
$$
\boxed{\qquad
\mathbb E\,T(A)\ll n^4+\frac{n^8}{M^3}.
\qquad} \tag{1}
$$
For comparison, deterministically every such $A$ has $T(A)\ge n^4$ (matching the two ordered lists term by term). Also the total mass $n^4$ of the four-cube sums is supported on at most $4M^3$ integers, so Cauchy--Schwarz gives $T(A)\ge n^8/(4M^3)$. Thus the scale on the right of (1) is a lower bound up to an absolute constant for **every** $A$.

**Proof of (1).** Partition the eight slots by their exact pattern of endpoint coincidences. If the pattern has $j$ parts, let $c_i$ be the number of positive slots minus negative slots in part $i$, and let $k$ be the number of nonzero $c_i$. Then $k\ge 2j-8$, since every zero coefficient consumes at least two slots, and $k$ is either zero or at least two (the coefficients sum to zero). For upper bounds on the number of ambient solutions of a fixed pattern, drop distinctness of the $j$ labels. If $k>0$, the zero coefficients give $M^{j-k}$ free choices, and the rest are bounded by
$$
\left|\int_{\mathbb T}\prod_{i:c_i\ne0} f(c_i\alpha)\,d\alpha\right|
\le \int_{\mathbb T}|f(\alpha)|^k\,d\alpha .
$$
Indeed use Hölder with exponent $k$ on each factor, and multiplication by a nonzero integer on the torus preserves normalized measure. Interpolation of the moments above gives $O_\eta(M^{k/2+\eta})$ for $2\le k\le4$, and $O_\eta(M^{3k/4-1+\eta})$ for $4\le k\le8$. If $k=0$, necessarily $j\le4$ and $M^j$ suffices. In all cases we have the following ambient upper bounds, with $M^\eta$ suppressed:
$$
\begin{array}{c|ccccc}
j & 1,2,3,4 & 5 & 6 & 7 & 8\\ \hline
\text{bound}& M^j & M^4 & M^4 & M^{9/2} & M^5 .
\end{array}
$$
For each counted configuration of the *original* pattern, all its $j$ distinct labels belong to $A$ with probability $(n)_j/(M)_j\le(n/M)^j$ (zero if $j>n$). There are only constantly many patterns. The $j\le4$ terms contribute $O(n^4)$ directly. Use Vaughan's $O(M^5)$ bound for the $j=8$ term to obtain $O(n^8/M^3)$ **without loss**. For $j=5,6,7$ the remaining terms, before the $M^\eta$ loss, are $n^5/M$, $n^6/M^2$ and $n^7/M^{5/2}$ respectively. Split at $n=M^{3/4}$, where $n^4$ and $n^8/M^3$ coincide. Each of the three ratios to $\max(n^4,n^8/M^3)$ is maximized at this crossover; there their values are $M^{-1/4}$, $M^{-1/2}$ and $M^{-1/4}$. Fixing any $\eta<1/4$ absorbs these losses and proves (1). With only Hua's bound one obtains the weaker (1) with an $M^\eta$ loss; no loss is needed at all if Vaughan's bound is used. Markov now bounds the probability that $T(A)>M^\delta(n^4+n^8/M^3)$ by $O(M^{-\delta})$.

**Diagonal dominance below the crossover.** If $n\to\infty$ and $n=o(M^{3/4})$, then
$$
\frac{T(A)}{24n^4}\longrightarrow 1
\qquad\text{in probability.}
$$
In the partition proof, the $k=0$ cases are exactly the permutation collisions: their number is $24(n)_4+O(n^3)=24n^4+O(n^3)$ for every $A$ of size $n$. For $j\le4,\ k>0$, the ambient bound improves to $O_\eta(M^{j-1+\eta})$ since $k\ge2$. Their expected number is $O_\eta(M^{-1+\eta}n^4)$. The $j=5,6,7$ terms are $o(n^4)$ by the strict power savings above, and the $j=8$ term is $o(n^4)$ by $n=o(M^{3/4})$. Apply Markov to the nonnegative number of nonpermutation collisions. This is a count-scale result, not the absence threshold for a first collision.

## 2. Random thresholds for distinct endpoints

There is an order-sharp threshold for eight distinct endpoints. For twelve distinct endpoints below we give separated ranges for absence and appearance, not an order-sharp threshold.

* **Eight distinct endpoints in a cube collision.** The all-distinct ambient count is at most $\int|f|^8$. Thus the probability of any such collision is $\ll_\eta M^\eta n^8/M^3$, tending to zero for $n\le M^{3/8-\delta}$ for any fixed $\delta>0$. With Vaughan's $O(M^5)$ unweighted eighth moment, the same holds for $n=o(M^{3/8})$.
* **Twelve distinct endpoints in the displayed six-chord system.** Let $C$ denote the set of distinct nonzero signed cubic-chord values from $[M]$, optionally restricted to long chords. The system is parametrized by $(x+z,z,y,x,x+y+z,x+y)$, with all six entries in $C$. For each $x\in C$, the two variables $y,z$ must lie in $C\cap(C-x)$; ignoring the extra requirement $x+y+z\in C$ gives
  $$
  N_6(C)\le\sum_{x\in C}|C\cap(C-x)|^2
         \le\sum_{x\in\mathbb Z}|C\cap(C-x)|^2
         =E(C).
  $$
  Here $E(C)$ counts ordered $v_1+v_2=v_3+v_4$; each such quadruple has a lift to an ordinary cube collision on $[M]$, with distinct value tuples having distinct lifts. Thus $E(C)\le T([M])\ll_\eta M^{5+\eta}$. Each nonzero $v=a^3-b^3$ has $O_\eta(M^\eta)$ ordered lifts by the divisor bound, so after freely rescaling the loss there are $O_\eta(M^{5+\eta})$ ambient endpoint configurations. Restrict to the ones with all twelve endpoints distinct **before** applying the sampling probability, which is at most $(n/M)^{12}$. The probability of any twelve-distinct configuration is consequently $\ll_\eta M^\eta n^{12}/M^7$, tending to zero when $n\le M^{7/12-\delta}$ for fixed $\delta>0$. This refers only to the displayed three relations, and does not assume they arise from a valid private reduction of the eight-point theorem.

**Eight distinct endpoints appear with high probability if $n/M^{3/8}\to\infty$.** Form the simple $8$-uniform hypergraph $\mathcal H$ on $[M]$ whose edges are unordered supports of fully distinct cube collisions. The Cauchy lower bound $T([M])\ge M^5/4$ and the above ambient table for $j\le7$ show that there are $\gg M^5$ all-distinct ordered collisions. Each support accounts for at most $8!$ of them. On the other hand Vaughan bounds their total by $O(M^5)$, so $|\mathcal H|\asymp M^5$. Let $D_k$ denote the largest number of edges through any set of $k$ specified vertices. To upper bound it, assign the fixed vertices to ordered slots in $O(1)$ ways. The remaining $8-k$ points have a prescribed signed cubic sum; the absolute value of its Fourier coefficient is at most $\int|f|^{8-k}$, or at most one if only one point remains. The resulting bounds for $k=1,\ldots,7$ are
$$
(D_1,\ldots,D_7)
\ll_\eta
\bigl(M^{17/4+\eta},M^{7/2+\eta},M^{11/4+\eta},M^{2+\eta},
M^{3/2+\eta},M,1\bigr),
$$
with the bounds understood componentwise.

In the Bernoulli model where each point is included independently with probability $p_0=n/(2M)$, let $Z$ count the edges contained in the sample, so $\mathbb EZ=|\mathcal H|p_0^8\to\infty$. Disjoint edges have independent occurrence events. For each $1\le k\le7$ there are at most $\binom8k|\mathcal H|D_k$ ordered pairs with exactly $k$ common vertices; their probability of joint occurrence is $p_0^{16-k}$. The diagonal has contribution at most $\mathbb EZ$. Thus
$$
\frac{\operatorname{Var} Z}{(\mathbb EZ)^2}
\le\frac1{\mathbb EZ}
 +\sum_{k=1}^7\frac{\binom8k D_k}{|\mathcal H|p_0^k}=o(1).
$$
For the last equality $p_0\gg M^{-5/8}$ and each of the seven bounds has at least an $M^{-1/8+\eta}$ saving after division by $|\mathcal H|p_0^k$. Chebyshev gives appearance with high probability. To transfer to size $n$, extend the Bernoulli sample uniformly to $n$ points when it has at most $n$, and take a uniform $n$-subset of it otherwise. The resulting distribution is uniform by symmetry, and the latter case has probability $O(1/n)$ by Chebyshev since the original mean size is $n/2$. This gives the two threshold directions $n=o(M^{3/8})$ and $n/M^{3/8}\to\infty$, without a claim about a limit law at the transition itself.

**Twelve distinct endpoints do appear in a denser range.** The explicit twelve-point solution in [STATUS](../STATUS.md) can be dilated by every integer $d$ in $[M/48,M/24]$; the equations are homogeneous and all lengths are then at least $M/8$. Each integer is in at most twelve of the resulting supports because each original nonzero endpoint allows at most one dilation factor. Greedily selecting supports therefore produces $\gg M$ pairwise disjoint ones. In the independent model their occurrence events are independent, so the probability of none is at most $\exp(-c M p_0^{12})$. The same coupling gives appearance with high probability if $n/M^{11/12}\to\infty$. This leaves a gap to the $7/12$ absence exponent; in particular the upper count for $N_6(C)$ has not established the actual twelve-distinct threshold.

## 3. A separated-center theorem with no residue hypothesis

Let $A$ be a union of $K$ disjoint nonempty pieces $A_j\subseteq [r_j,r_j+H]\subseteq[1,M]$ for integer centers $r_j$, where $1\le H\le C_0\sqrt M$ and $r_j\ge M/2$. Set $\Delta=24M^2H$. Assume that for any two **different unordered multisets of three indices** (repeats allowed), the corresponding sums of center cubes $r_i^3$ differ by at least $\Delta$. Then
$$
\boxed{\qquad T(A)\ll_{C_0,\eta} M^\eta |A|^5 . \qquad} \tag{2}
$$
In particular, the number $K$ can be a fixed power of $M$; the result is not a union bound paying $K^3$.

**Local estimate.** For a collision within one piece, use the indices $b=a-r_j\in[0,H]$ and let $S_1,S_2,S_3$ be the differences between the first, second and third power sums of the two ordered lists of four indices. Cubic equality gives $3r_j^2S_1+3r_j S_2+S_3=0$, so $|S_1|\ll H^2/r_j+H^3/r_j^2=O_{C_0}(1)$. At each fixed $S_1$ fix five original endpoints (all four on one side and one on the other); the remaining triple has both its ordinary sum $s$ and its cubic sum $v$ fixed. The identity $s^3-v=3(x+y)(y+z)(z+x)$ has positive factors and yields $O_\eta(M^\eta)$ possibilities. Hence $T(A_j)\ll_{C_0,\eta}M^\eta |A_j|^5$.

**Count the admissible mixed patterns.** By the mean-value theorem each endpoint cube in $A_j$ differs from $r_j^3$ by at most $3M^2H$, so any collision must have four-against-four center-cube discrepancy of absolute value at most $\Delta$. Let $b_j=r_j^3$, $G(\alpha)=\sum_j e(\alpha b_j)$, and use the Gaussian probability measure
$$
d\mu_\Delta(\alpha)=\Delta e^{-\pi\Delta^2\alpha^2}\,d\alpha
\quad\text{on }\mathbb R,
\qquad
\int e(t\alpha)\,d\mu_\Delta(\alpha)=e^{-\pi t^2/\Delta^2}.
$$
Every eight-label pattern with discrepancy at most $\Delta$ contributes at least $e^{-\pi}$ to $\int|G|^8\,d\mu_\Delta$. Since $|G|\le K$, the number of admissible ordered patterns is at most $e^\pi K^2\int|G|^6\,d\mu_\Delta\ll K^5$. For the last estimate, expand the sixth moment into ordered triple sums. Each unordered triple has at most six orderings; the other distinct unordered triple sums are spaced at distance at least $\Delta$. For any fixed triple sum $s$ the sum of $e^{-\pi(s-t)^2/\Delta^2}$ over all ordered triple sums $t$ is bounded by an absolute constant (order the different sums on each side of $s$ and sum the Gaussian series). There are $K^3$ choices of the first ordered triple.

**Combine.** Each prescribed eight-label pattern contributes at most $\prod_{i=1}^8T(A_{j_i})^{1/8}$ by Hölder on the original one-dimensional Fourier integral. If all $|A_j|\ll |A|/K$, the $O(K^5)$ admissible choices and the local bound prove (2). Otherwise group the pieces by dyadic size; each group inherits separation, and the $O(\log(2M))$ groups cost only a factor $O((\log(2M))^3)$ by Minkowski on $L^8$ and Hölder, absorbed by choosing a smaller intermediate power-loss parameter. The theorem handles all mixed collisions, whether or not their ordinary defects agree.

## 4. Verifiable greedy constructions

For sufficiently large $M$, choose centers as integers in $[\lceil M/2\rceil,\lfloor3M/4\rfloor]$, each time taking the least not-yet-chosen integer preserving the required gaps. The greedy rule alone gives
$$
K=\left\lfloor\left(\frac{M}{10^5(H+1)}\right)^{1/5}\right\rfloor
$$
centers with the above separation of three center-cube sums. To check: with $k$ centers already chosen, compare two unordered triples from the enlarged set and let the candidate center $r$ occur with multiplicities $a,b\in\{0,1,2,3\}$. If $a=b$, cancel those copies; when the remaining multisets differ, pad both by the same old centers to recover a forbidden old three-sum comparison, which does not arise by induction. (With no old center, equal multiplicities would make the two triples identical.) For $a\ne b$ the gap constraint forbids $|(a-b)r^3+\gamma|\le\Delta$ for a fixed contribution $\gamma$ from old cubes. There are at most $12(k+1)^5$ choices of multiplicities and old entries: at least one new copy occurs. For each choice the forbidden interval contains at most $64H+1$ integers, since the derivative of $(a-b)r^3$ on the search interval has absolute value at least $3M^2/4$. Before the stated $K$ is reached these bounds exclude fewer than $M/10$ integers. An already chosen center would also fail the gap test if treated as a fresh label. The resulting intervals $[r_j,r_j+H]$ are disjoint: comparing the triples $(j,j,j)$ and $(j,j,i)$ gives $|r_j^3-r_i^3|>\Delta$, which forces $|r_j-r_i|>8H$.

There is a variant with large ordinary additive expansion. While selecting the centers, additionally require that different unordered **four-sums of the centers themselves** (not cubed) have gap more than $10H$. The same cancellation/padding argument applies at equal multiplicities, and at unequal multiplicities at most $20(k+1)^7$ additional tests $|(a-b)r+\gamma'|\le10H$ each exclude at most $20H+1$ integers. Thus with the same absolute constant we can choose $K=\lfloor (M/(10^5(H+1)))^{1/7}\rfloor$ centers satisfying both conditions. Let $H=\lfloor M^{1/4}\rfloor$ and take all integers of each interval, so $K\asymp M^{3/28}$ and $n=|A|\asymp K H\asymp M^{5/14}$. Choose two disjoint unordered pairs of different center indices and subtract the pair sums. The resulting $\binom{K}{2}\binom{K-2}{2}\asymp K^4$ oriented differences are separated by more than $10H$: comparisons rearrange into two four-sums, and equality of the rearranged multisets would make the two signed configurations identical, since the positive and negative supports were disjoint in each. Each such center difference yields a full interval of $4H+1$ integers in $2A-2A$, with no overlap between these intervals. Therefore $|2A-2A|\gg K^4H$, and $|2A-2A|/|A|\gg M^{9/28}$. This deterministic family satisfies the middle-density and large-doubling assumptions for every fixed $0<\varepsilon\le1/2$, yet all of its collisions are controlled by (2).
