# Modular control of cross-cluster cubic collisions

Let $A\subseteq [1,M]\cap\mathbb Z$, $n=|A|$, and let $T(A)$ count ordered unrestricted four-against-four pure-cube collisions. The bounds below include unequal horizontal defects. They give sufficient conditions on the **set** $A$, not an estimate for the unrestricted residual of an arbitrary $A$.

## Weighted cyclic energy and Hölder

For an integer $q\ge2$, write $A_r=\{a\in A:a\equiv r\pmod q\}$ and let $R\subset\mathbb Z/q\mathbb Z$ be the occupied residue classes. Define
$$
w(c)=\sum_{\substack{r\in R\\r^3\equiv c\pmod q}} T(A_r)^{1/8}
\quad(c\in \mathbb Z/q\mathbb Z).
$$
For any nonnegative weight $w$ on the cyclic group let
$$
E_j^{(q)}(w)=\sum_{\substack{c_1+\cdots+c_j=c_{j+1}+\cdots+c_{2j}\\\text{in }\mathbb Z/q\mathbb Z}}
                 \prod_{i=1}^{2j}w(c_i).
$$
Then
$$
T(A)\le E_4^{(q)}(w). \tag{1}
$$
Indeed, partition the ordered variables into their prescribed residue classes. If the four cube residues on each side do not have the same sum modulo $q$, their contribution is zero. Otherwise define $F_r(\alpha)=\sum_{a\in A_r}e(\alpha a^3)$ for $e(t)=\exp(2\pi i t)$. The count is the integral over the unit torus of four $F_{r_i}$ times four conjugates. Its absolute value is at most $\prod_{i=1}^8\|F_{r_i}\|_8$ by Hölder. Since $\|F_r\|_8=T(A_r)^{1/8}$, summing the bounds gives (1). This accounts for all mixed collisions and does not require any ordinary-sum or ordinary-difference equality.

Suppose the cube map on $R$ is injective and every modular three-sum of members of $C=R^3$ has at most $g$ **unordered** representations (allow repeated summands). For any $w\ge0$ supported on $C$,
$$
E_3^{(q)}(w)\le 6g\left(\sum_c w(c)^2\right)^3,\qquad
E_4^{(q)}(w)\le \left(\sum_c w(c)\right)^2E_3^{(q)}(w).
$$
The first statement is Cauchy--Schwarz on the ordered representations at each sum (there are at most $6g$); the second is the identity $E_j^{(q)}(w)=q^{-1}\sum_{b=0}^{q-1}|\sum_c w(c)e(bc/q)|^{2j}$ and the triangle inequality. In particular, $E_4^{(q)}(1_C)\le6g|C|^5$.

Assume each nonempty class satisfies $T(A_r)\ll_\eta M^\eta |A_r|^5$, uniformly in $r$. If the $K$ nonempty classes all have sizes at most $O(n/K)$, (1) gives $T(A)\ll_\eta gM^\eta n^5$. To remove the balance condition, partition the classes by dyadic ranges of $|A_r|$; each union $A^{(j)}$ inherits the same three-sum bound $g$ and is balanced. If there are $J$ nonempty groups, Minkowski on the original scalar $L^8$ and Hölder show
$$
T(A)\ll_\eta gM^\eta
\left(\sum_{j=1}^J|A^{(j)}|^{5/8}\right)^8
\le C_\eta gM^\eta J^3 n^5.
$$
Since $J=O(\log(2M))$, its loss is absorbed by redefining $\eta$. Thus bounded $g$ establishes the target for arbitrary occupancy in the classes; $g=M^{o(1)}$ also suffices. The number of residue classes need not be subpower.

## An explicit family in the middle-density, large-doubling regime

Take arbitrarily large primes $p\equiv2\pmod 3$ and set $M=p^2$. (Infinitude follows by factoring $3$ times a product of any proposed finite list of such primes, minus one.) Let $Q$ be the largest power of $2$ with $3(Q^3-1)<p$, so $Q\asymp p^{1/3}$.

Use the [Bose--Chowla finite-field construction](https://gdz.sub.uni-goettingen.de/download/pdf/PPN358147735_0037/PPN358147735_0037.pdf), specialized to three-sums as follows. Choose a generator $\theta$ of $\mathbb F_{Q^3}^{\,*}$ and, for $x\in\mathbb F_Q$, let $c_x\in\{0,\ldots,Q^3-2\}$ satisfy $\theta^{c_x}=\theta+x$. The modular set $C=\{c_x+1:x\in\mathbb F_Q\}\subset\mathbb Z/p\mathbb Z$ is $B_3$ (three-sums unique as unordered multisets). In fact, equality of three-sums modulo $p$ is equality in $\mathbb Z$ because all sums lie in $[3,3(Q^3-1)]\subset[1,p-1]$. After subtracting $3$ and exponentiating with base $\theta$, we get equality of products of three factors $\theta+x$. Subtract the two monic cubic polynomials in the indeterminate $X$ with respective factors $X+x$. Their difference has degree at most two and vanishes at $\theta$, which has degree three over $\mathbb F_Q$. Hence it is the zero polynomial, and the multisets are equal.

Since cubing permutes $\mathbb F_p$ and $C$ avoids zero, let $R\subset\{1,\ldots,p-1\}$ be the unique cube-root preimages. Set
$$
t_0=\lfloor\sqrt{p-1}\rfloor,\qquad B=\{0,\ldots,t_0-1\}\cup\{t_0,2t_0,\ldots,t_0^2\},\qquad A=R+pB\subset[1,p^2].
$$
Each of its $Q$ classes has size $\asymp p^{1/2}$, and $n\asymp p^{5/6}=M^{5/12}$. For $A_r=r+pB$, $\gcd(r,p)=1$. On expanding a cubic collision, the first-moment defect in the indices $B$ satisfies $p\mid 3S_1$ and $|S_1|\le4(p-1)$. There are only $O(1)$ admissible $S_1$; for each, fix five original endpoints and factor $s^3-v=3(x+y)(y+z)(z+x)$ to bound the remaining triple by $O_\eta(M^\eta)$. Thus the local hypothesis follows elementarily (also see [the progression estimate](localized-cubic-moments.md)), and (1) gives $T(A)\ll_\eta M^\eta n^5$.

Every integer from $1$ through $t_0^2$ is $jt_0-i$ for some $1\le j\le t_0$ and $0\le i<t_0$. Hence $B-B=[-t_0^2,t_0^2]\cap\mathbb Z$ and $2B-2B=[-2t_0^2,2t_0^2]\cap\mathbb Z$. For every distinct residue in $2R-2R\bmod p$, one fixed quadruple $r_1,r_2,r_3,r_4$ with that difference already gives $4t_0^2+1$ distinct integers in $2A-2A$, by varying their indices in $B$. Since $|2R-2R\bmod p|\ge |R|=Q$ and $n=2t_0 Q$, we get
$$
|2A-2A|\ge Q(4t_0^2+1)=(2+o(1))\sqrt p\,n > M^{1/4}n
$$
for all sufficiently large $p$, where the displayed asymptotic refers to the lower bound $Q(4t_0^2+1)$. This and $n\asymp M^{5/12}$ meet the strict middle-density and large-doubling inequalities for every fixed $0<\varepsilon\le1/2$. The physical diameter is asymptotic to $M$; the set is not covered by the single short-progression hypothesis used to control its individual classes (indeed any progression containing the whole set has step $1$: it contains distinct $r,s$ whose difference lies in $[1,p-2]$ and also $r,r+p$). This gives a nonempty application with polynomially many classes; it does not say that every set in this density regime has such a modular representation.

## Why sampling the ordinary horizontal variable is a different operation

Let $W(t,u)$ count ordered pairs of oriented endpoint chords whose cubic-value difference is $t$ and ordinary length difference is $u$, with zeros allowed. For $F(\alpha,\beta)=\sum_{a\in A}e(\alpha a^3+\beta a)$, exact orthogonality gives
$$
q^{-1}\sum_{j=0}^{q-1}\int_0^1|F(\alpha,j/q)|^8\,d\alpha
 =\sum_t\sum_{u\equiv v\pmod q}W(t,u)W(t,v).
$$
This samples **horizontal** difference equality modulo $q$; (1) instead uses the necessary **cubic** congruence for every true collision. For a nonzero $u-v$, the sample sees the pair only at moduli dividing $u-v$. For example, among primes in $[Q_0,2Q_0]$ its incidence is at most $\log(8M)/\log Q_0$, possibly zero. The diagonal $u=v$ appears at every modulus. Consequently an average bound on the samples alone does not upper bound the whole off-diagonal $\sum_t\sum_{u\ne v}W(t,u)W(t,v)$: a lower coverage estimate for its mass would be required, and has not been established here.
