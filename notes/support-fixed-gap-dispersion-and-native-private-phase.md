# Fixed-gap concentration versus scalar dispersion

This note isolates a conditional upper and a rigorous dispersed obstruction for arbitrary original integer score alphabets with constant binary fibres. The obstructing alphabet is not the image of one cubic. It rules out a scalar argument using only those properties, not the original theorem.

## 1. Target-scale on high layers with dispersed fixed-gap lists

Use the true physical $V_c,q_c,\alpha_E$ of [the private rectangles](support-high-score-private-gap-rectangles.md). Write $m_c(s)$ for the number of pairs $(E,F)\in V_c^2$ with $c+\alpha_E+\alpha_F=s$, and $E_c=\sum_s m_c(s)^2$. On any selected common set of $c$ bins put
\[
 {\cal D}={\sum_{q_c>0}E_c/q_c\over\sum_c q_c}.
\]
At a true heavy quartet-score dyad $S$, let $U$ be the actually measured proper masked mass. Cauchy in the score, then in the physical $c$ labels, gives
\[
 U\le \sqrt{|S|}\sum_c\sqrt{E_c}\le n^4\sqrt{|S|{\cal D}}.
\]
In a dominant layer of multiplicity $R$ with $U\ge T/L$, this implies $T\ll L n^8{\cal D}/R^2$. In particular $\mathcal D=M^{o(1)}$ pays that dyad at the fifth scale when $R\ge n^{3/2-o(1)}$. At the minimal possible $R\ge T/(Ln^4)$ the conclusion is only $T\ll L n^{16/3}{\cal D}^{1/3}$. The next model shows why the same inference cannot give $n^5$ from these scalar hypotheses alone.


## 2. A dispersed integer-score model with a true fixed-power excess

Fix $0<\delta<1/3$ and $\epsilon>0$. There exist sets of $n$ distinct integer scores in $[1,N]$, $N=\lceil n^{3-\delta}\rceil$, such that every binary score sum and every nonzero binary score difference has $O_\delta(1)$ ordered representations. Their actual total fourth-versus-fourth mass is $T\asymp n^{5+\delta}$. Apart from an $O(n^{-\epsilon})$ fraction up to constants and the absolute $O(n^5)$ properness cleanup, both original quartet-score labels $s$ and physical gap labels $c$ have multiplicities between $n^{1+\delta-\epsilon}$ and $n^{1+\delta+\epsilon}$. Moreover $\sum_c E_c=O(T)$, even before properness restrictions. Therefore all but $O(K^{-1})$ of the proper $q_c^2$ mass is in fibres with $E_c\le K q_c^2$ for any $K\ge1$. These are abstract integer score alphabets with genuinely fixed-power excess, not cubic counterexamples.

Draw $n$ independent labelled uniforms in $[1,N]$. They are distinct with probability $1-o(1)$. A fixed sum is then a matching on labels (aside from one loop), and a fixed nonzero difference graph has maximum degree two. Either can have many edges only if it contains a large matching. For prescribed $m$ disjoint binary relations the probability is at most $N^{-m}$ by conditioning on one variable pairwise. Union bound over $O(N)$ targets and $O_m(n^{2m})$ matches for a sufficiently large fixed $m$ proves the binary-fibre statement with probability $1-o(1)$.

A system of $r$ independent exact linear relations in $m$ distinct labelled scores costs at most $N^{-r}$: choose an invertible $r$-column minor and freeze all other variables. There are finitely many partitions identifying the bounded number of slots, with $O(n^m)$ realizations for a partition with $m$ parts. For the eighth moment, rank zero is exactly the multisets diagonal, giving $O(n^4)$; rank one gives $O(n^8/N)$. Conversely Cauchy in at most $4N$ actual sums forces $T\gg n^8/N$ deterministically.

For the third moment of the fixed-score multiplicity the three quartets have 12 slots, with coefficient plane $\lambda_1+\lambda_2+\lambda_3=0$. Rank two contributes $O(n^{12}/N^2)$. A nonzero relation uses at least two whole quartets, so eight or more nonzero slots must identify in blocks of size at least two, leaving at most eight different labels for rank one. In rank zero every slot is active in some relation, so at most six labels remain. The same argument applies to the three signed quartets defining a common $c$. Both third moments have expectation $O(n^{12}/N^2+n^8/N+n^6)=O(n^{6+2\delta})$. Hence the true upper tails above $n^{1+\delta+\epsilon}$ have at most $O(n^{5+\delta-\epsilon})$ mass when these moment bounds hold. Lower tails cost the same since all actual quartet occurrences sum to at most $n^4$.

For $\sum_c E_c$, there are four gap vertices $(U_i,L_i)$ with $U_i-L_i=c$ as actual score differences and one extra equation $L_1+L_2-L_3-L_4=0$. Here $U_i,L_i$ denote pair *scores* for the count, each containing two actual physical slots. On each of the two slots in an upper pair $i$ the coefficient form of a general relation is $\lambda_i$; on a lower slot it is $-\lambda_i+\mu\varepsilon_i$, where $\sum_i\lambda_i=0$ and $\varepsilon=(1,1,-1,-1)$. A slot is active if its coefficient form is nonzero on the subspace of relations annihilating the partition. Every block containing an active slot must contain at least two of them.

- Rank 4 has at most 16 labels, giving $O(n^{16}/N^4)$.
- Rank 3 has at least eight active slots: a nonzero relation with $\mu=0$ uses both pairs at two or more vertices, and with $\mu\ne0$ it uses at least one pair at each vertex. Thus at most 12 labels remain.
- Rank 2 has at least twelve active slots. If its kernel lies in $\mu=0$, its two-dimensional $\lambda$ space uses at least three vertices and both pairs there. Otherwise the kernel's $\mu=0$ line uses both pairs at two or more vertices; a relation with $\mu\ne0$ activates at least one pair from each other vertex. Thus at most ten labels remain.
- Rank 1 has at least fourteen active slots. Its $\mu=0$ plane uses both pairs at three or more vertices. If there are exactly fourteen active slots, the last vertex has only one active pair, a nonzero multiple of $\mu$ on the kernel. None of the other six active pairs can cancel it because their coefficient forms are nonzero on the $\mu=0$ plane. To obtain nine labels all fourteen active slots would have to be partitioned into cancelling pairs with the two inactive slots left alone. This is impossible, and at most eight labels remain. If the full kernel lies in $\mu=0$, all sixteen slots are active and eight is immediate.
- Rank 0 has all sixteen slots active and no pair of coefficient forms is identically opposite on the full relation space, so every block has at least three slots. There are at most five labels.

Thus the expectation of $\sum_c E_c$ is
\[
 O(n^{16}/N^4+n^{12}/N^3+n^{10}/N^2+n^8/N+n^5)
   =O(n^{5+\delta})
\]
for $\delta<1/3$. Choose an outcome with all the moment bounds by Markov and the two binary properties (which hold with probability $1-o(1)$). The usual nonclean and raw-overlap octets cost $O(n^5)$ also in this model: the binary caps give maximum ordered quartet fibre $O(n^2)$ and the sixth moment $O(n^4)$, and there are only $O(n^3)$ nonclean quartets. The true proper injection therefore has $\sum_{c\ne0}q_c^2\asymp T$. The bound on $\sum E_c$ discards only $O(T/K)$ such physical weight when $E_c>Kq_c^2$. This proves the claimed obstruction with actual score data. Its arbitrary scalar alphabet cannot be embedded into a short real cubic score interval at the indicated cardinality, since a length-$N$ interval contains only $O(1+N^{1/3})$ distinct values of a fixed real cubic on integers.


## 3. A real score-gap phase and one physical lift to private rectangles

Let $F(t)=\sum_{x\in A}e(f(x)t)$ on the true cubic alphabet again. For the initial unrestricted binary pair count $\nu(u)$, put
\[
 G_c^0(\theta)=\sum_\beta \nu(\beta+c)\nu(\beta)e(\theta\beta).
\]
It is the $c$th Fourier coefficient of $F(t)^2\overline{F(t-\theta)^2}$. In particular the exact phase bridge is
\[
 Z(\theta):=\int |F(t)|^4|F(t-\theta)|^4\,dt
     =\sum_c |G_c^0(\theta)|^2.
\]
The same full sum is nonnegative when sliced by the true quartet score instead: for each score $s$ it equals the sum over $s$ of
$\big|\sum_{\beta}\nu(s-\beta)\nu(\beta)e(\theta\beta)\big|^2$.
These are two different positive marginals of the same actual edge phase, not a per-$(c,s)$ positivity assertion.

Use the previous cleaned physical $V_c$ and $G_c(\theta)=\sum_{E\in V_c}e(\theta\alpha_E)$, with $G_0=0$. On expanding the whole squared norm, changes are bounded by the number of removed physical original edges, so
\[
 \sum_c|G_c(\theta)|^2=Z(\theta)+O(Ln^5)
\]
uniformly in the actual real angle. No raw aliases or marker shifts are added. Suppose one actual (possibly nonprincipal) tested angle has $Z(\theta)\ge zT$, $0<z\le1$, and $z^2T\gg Ln^5$. Cut $q_c<Q:=zT/(8n^4)$ and $|G_c|^2<zq_c^2/8$; the absolute phase-energy losses are each at most $zT/8$. For any optional edge deletion of total mass $D\ll z^2T$ with sufficiently small implied constant, also cut bins whose deleted mass $D_c$ exceeds a small constant times $zq_c^2$. Their $q_c^2$ sum, hence their phase-energy loss, is $O(D/z)$. In particular we may remove every true score with multiplicity below a sufficiently small constant times $z^2T/n^4$; the total removal is at most that threshold times $n^4$. Additional tests need a verified exceptional mass on this scale, not merely a retained fraction of $T$.

In the complete $K_{2,2}$ of the surviving $c$ bins, with two truly independent choices on each side and column lower scores $\beta_1,\beta_2$, the sum of the literal phase $\cos(2\pi\theta(\beta_1-\beta_2))$ is $q_c^2|G_c(\theta)|^2$. Removing rectangles containing a deleted edge costs at most $4D_cq_c^2$ even with this signed weight. Raw overlaps and repeated true scores cost $O(Lnq_c^3+L^2q_c^3)$, by the original physical ledger. All these losses are absorbed in the local signed lower by the chosen thresholds. Thus genuinely private 16-root rectangles with four distinct high original scores and every retained original edge mark satisfy
\[
 \sum_{\rm private\ rectangles}
       \cos(2\pi\theta(\beta_1-\beta_2))
 \gg Q^2 zT\gg z^3T^3/n^8
\]
on the surviving true $c$ bins. Since $\beta_1-\beta_2=s_{i1}-s_{i2}$ for either row, this phase is read on the actual same original scores, not on a replacement integer population.


## 4. Two different real near-full prime axes

Suppose a bank of $K$ actual angle lifts $\theta_p$ satisfies $Z(\theta_p)\ge zT$ each. For a nonempty $c$ bin define $X_{cp}=|G_c(\theta_p)|^2/q_c^2$. The weights $q_c^2/T$ form a subprobability measure; add a dummy bin of value zero. The previous identity, Jensen in $c$ and then averaging over the two bank labels give
\[
 {1\over K^2}\sum_{p,q}\sum_c q_c^2 X_{cp}X_{cq}\gg z^2T .
\]
Discarding repeated primes costs at most $T/K$. If necessary, discard any other pre-existing list of $O(1)$ conflicting prime names per lift at the same cost; at polynomial height a lift denominator has $O(1)$ prime factors from a fixed-power bank. For $K\gg z^{-2}$ there is a genuinely distinct pair with shared mass $\gg z^2T$ at the same $c$ bins. This hypothesis is genuinely supplied in the [near-full result with one actual physical displacement per prime](../checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md#a-single-actual-physical-shift-without-diluting-the-overlap-by-the-number-of-lifts); these displacements are nonprincipal and of their own prime-power orders.

The previous high-score and physical-overlap deletions now work with $z^2$ in place of $z$, assuming $z^4 T\gg Ln^5$. On the full rectangle with row lower scores $\alpha_1,\alpha_2$ use the actual cosine with phase $\theta_p(\alpha_1-\alpha_2)+\theta_q(\beta_1-\beta_2)$. Its full sum in a bin is exactly $|G_c(\theta_p)|^2|G_c(\theta_q)|^2$. The same cut-and-price proof leaves a signed sum $\gg z^6 T^3/n^8$ on genuinely private rectangles whose four distinct true scores are $\gg z^4T/n^4$ in multiplicity. Here the two differences are the two independent score axes, both on the very same original rectangle. The all-amplitude unfiltered angular overlap bound alone is not large enough for this pruning; the next proof treats all amplitudes differently.


## 5. All amplitudes: keep a strong positive mark at the proof stage, then make true copies

Consider the earlier [all-amplitude one-native-winner proof](../checkpoints/original-one-native-winner-two-true-high-angles-and-ledger.md) with its exact opposite pairing $r(d)^2$. Relabeling it in the physical fixed-$c$ graph is exact: for two columns $E,F$ in that graph one has
\[
 d=\alpha_E-\alpha_F=F(U_E)-F(U_F).
\]
Conversely the two actual ordered pair differences $(U_E,U_F)$ and $(L_E,L_F)$ of the same $d$ determine one pair of physical gap vertices and their exact common $c$. This is a bijection of labelled roots before the properness cleanup. The native signed coefficients at $R\mid d$ therefore measure these very columns, not a new substitution.

Preselect a symmetric mask without reference to the prime or angle. Use $Q,R_0=T/(L_0 n^4)$, where $L_0$ is a suitably larger subpower loss than the previous Fourier losses. Delete small $q_c<Q$, all improper edges and all true common scores of multiplicity less than $R_0$. The total deleted mass is $O(T/L_0+Ln^5)$. Call the remaining edges high. Remove bins with more than one hundredth of their physical $q_c^2$ pairs failing the high test. Within good bins keep marked column pairs only if they themselves are a high edge and each column individually has at least $0.9q_c$ actual high neighbours. The total additional deletion is a constant times the previous bound: each excessive bin costs at most a constant multiple of its failed edges, and the count of low-degree vertices in a surviving bin is at most ten times the number of failed edges divided by $q_c$. These masks are symmetric and act on unweighted actual words; their combined loss is arbitrarily subpower-small relative to $T$ at fixed positive excess.

At a typical fixed-power bank prime the actual lost proper energy $D_p$ on nonzero $d$ divisible by $p$ is arbitrarily subpower-small compared to $T/P$ by the nonzero integer divisor bound and Markov. In the cited all-amplitude proof simply replace the old proper mask by this new one. In its notation the retained coefficient is $z_g=\sqrt{v_g^2-d_g}$; $\sum(v_g-z_g)^2\le D_p$. Thus the Cauchy transfer against $\sum|\widehat J(g)|^2\le W$ still gives $\sum z_g|\widehat J(g)|\gg W/L$, and the positive joint-product step is unchanged. This is **not** subtracting a subpower deletion after finding a much smaller signed lower. It gives one actual nonprincipal numerator with 
\[
 \sum_{\text{marked real columns}:\,p\mid d,\ d\ne0}
 e\!\left(\frac{ad}{p q}\right)\gg T^2/(L n^8).
\]
It is real by symmetry. Any physical lift of that numerator has the same phase on every counted word because $p\mid d$. The same old proof can retain its actual high-angle overlap at the chosen numerator, whether or not a single physical lift accounts for the whole unconditioned autocorrelation.

There is also a native squarefree composite variant. Take a fixed number of prime banks in separate dyadic ranges $P_i=n^{\rho_i+o(1)}$ and product $R=\prod_i p_i$ with $R\le T/n^{4+\epsilon}$ at fixed margin. Average over their genuine Cartesian product of prime names. The actual nonzero-divisor bound gives the same typical estimates $W_R-b^2\ll LT/R$, $U_R\ll Ln^4/R$, and arbitrarily subpower-small deletion $D_R$ compared with $T/R$. This uses at most $O(1)$ eligible prime divisors in each fixed-power bank per genuine nonzero physical $d$. The lower $W_R\ge T/R$ holds at every $R$ by the same-lift diagonal of averaging the real $|F|^4$ over $R$ lifts. The exact self $b^2\ll Ln^4$ is negligible at the stated margin. Every remaining step of the cited proof uses this physical lift average and the finite group of any resolution $q$ with $q\gg_L n^8/(RT)$ by a fixed power, not the primality of the modulus. The actual phase is now $e(ad/(Rq))$ with $R\mid d$, and every such native word has the same exact raw difference label at all the designated primes. The subpower constant $L_0$ can be chosen ahead of all selections.

To make the private signed rectangle, take any of these marked ordered column pairs. At its true $c$, their common high-neighbour roster has size at least $0.8q_c$. Choose two different actual rows from it, also joined by a high edge. The failure mass of the high graph is small in the whole bin; thus this still leaves a constant times $q_c^2$ choices. A specified raw root in one vertex costs $O(Ln)$ vertices, and a repeated actual lower score costs $O(L^2)$ vertices, as in the previous physical ledger. Once either row is fixed, accidental equalities between any of the six pairwise true scores either are ruled out by the pre-existing nonzero column difference or determine the unread lower score. Therefore all 16 roots can be distinct and all six scores different at a cost $O(Lnq_c+L^2q_c)$, negligible against $q_c^2$ on $q_c\ge Q$. All six actual original pair edges are high, including the marked column edge and the extra row edge.

For every marked ordered pair at $c$ keep exactly $\lfloor q_c^2/100\rfloor$ qualifying ordered row pairs, in a fixed deterministic order. These equal quotas are important for signed weights. Restrict to the bins where the signed sum of the marked ordered columns has nonnegative real part; their signed mass is at least the original global positive mass. Thus the signed sum on the genuinely private 16-root objects is at least
\[
 \gg Q^2\,T^2/(L n^8)\ \gg\ T^4/(L n^{16}).
\]
The displayed phase measures the same genuine column difference in both real rows, which have actual high scores. This all-amplitude bound is smaller than the near-full bound above but it keeps a nonzero true $R$-divisible column gap and does not require a large unconditioned physical overlap. It still does not supply two *early* short windows for both columns: in particular a residue label given after reading the first column is not a window known from the rows alone. With only a full physical height window, the binary receiver can cost $L(n+M^2/R)$ possible columns even at squarefree $R$. At critical height this is not a target-scale count. A new quantitative true-window supply, or an upper on the dispersed signed rectangles using cubic-specific geometry, remains needed.

## 6. All-amplitude independent ordinary-prime axes, with both literal phases positive

The single-axis proof can be amplified to give two distinct ordinary prime axes on the same private rectangle. The following refinement is needed because the signed lower $T^2/n^8$ alone can be much smaller than the original native mass $W\asymp_L T/P$.

At each typical prime in the same superlinear fixed-power bank, insert a nonnegative triangular tent $K$ on the real circle, supported on distance at most $1/6$ from zero and with height 1 at zero. It is the normalized autocorrelation of an interval indicator, so its Fourier coefficients are nonnegative and its integral is an absolute positive constant. With the actual marked native coefficients $z_g^2$ in §5 let
\[
 S(a)=W^{-1}\sum_{g\ne0} z_g^2 K(ag/q).
\]
It is nonnegative, bounded by 1, has nonnegative finite Fourier coefficients, and its zero coefficient is bounded below by a fixed positive constant. The last fact follows by averaging each term over the cyclic group; folding the absolutely summable nonnegative real Fourier coefficients retains at least the original zero one. It then uses $\sum z_g^2\gg W$ after the actual subpower-small native deletion.

Multiply the original physical $h(a)\gamma(a)$ by $S(a)^t$. All three finite Fourier measures are nonnegative, so its average is at least a fixed constant to the power $t$ times the original positive average $\gg W^3/(LU_p^2)$, where $U_p=\sum_{g\ne0}v_g\ll Ln^4/P$. One can take $t=\lfloor\sqrt{\log n}\rfloor$. Values with $S(a)<\exp(-10\sqrt{\log n})$ contribute at most $n^{-10+o(1)}W^2$ in magnitude, negligible. The principal and any old power-margin forbidden menu are still negligible because the added loss is subpower and the product is bounded by $W^2$. Hence the same actual selected numerator keeps the original positive $h,\gamma$ at their old scales up to subpowers, and also satisfies $S(a)\ge n^{-o(1)}$. In particular there are $T/(LP)$ actual **marked positively phased** ordered native pairs with $p\mid d\ne0$ whose phase $\theta_p d$, at this genuine lift $\theta_p=a/(pq)$, has distance less than $1/6$ from an integer. Every such cosine is at least $1/2$. This is extra truthful unweighted support, not obtained by discarding negative terms from the old signed lower and pretending that lower was a constant fraction of native mass.

Let $m_{c,p}$ count these marked positive pairs at actual gap $c$, so $\sum_c m_{c,p}\gg T/(LP)$ at every typical selected $p$. No residue-injectivity deletion of the actual raw alphabet is needed. The true raw score residue function $\mu_p$ satisfies $\|\mu_p\|_2^2\ll Ln$ for a typical superlinear $p$: the expected nonzero-score collision count is $O(Ln^2/P)$ by divisors, and there are only $O_f(1)$ distinct integer roots with exactly equal score outside the identical index case (for a centered cubic the remaining quadratic is positive definite up to a fixed constant). For every $\alpha\bmod p$, the true ordered lower pair count is at most $(\mu_p*\mu_p)(\alpha)\le\|\mu_p\|_2^2$. After choosing such a pair and keeping the true $c$, the upper pair is an exact noncentral binary fibre. Thus every $(c,\alpha\bmod p)$ actual vertex class has size at most $Ln$, and $m_{c,p}\le Ln q_c$.

Give two actual native pairs the role of row pair and column pair. Average their true product over independent choices of $p,p'$ in the same typical bank of size $K_0\gg P/L$, with weight $q_c^{-2}$. Jensen in the prime and Cauchy across the true $c$ bins give
\[
 \mathbb E_{p,p'}\sum_c \frac{m_{c,p}m_{c,p'}}{q_c^2}
 =\sum_c\frac{(\mathbb E_p m_{c,p})^2}{q_c^2}
 \gg {T\over L P^2}.
\]
The prime diagonal $p=p'$ contributes $\ll(Ln/Q)T/(P K_0)$, since all retained bins satisfy $q_c\ge Q$ and $m_{c,p}\le Ln q_c$. This is power-small at every fixed positive excess. We can use the same large auxiliary prime resolution $q$ outside the native bank if independent native axes without denominator contamination are desired.

Cross-edge score/properness failure for any of the four true new crossing edges gives at most $O(D_c q_c^2)$ ordered raw quadruples in a bin, before testing either prime, where $D_c$ is the unmarked failed-edge count. Physical overlaps or coinciding true scores among the six pairs cost $O(Lnq_c^3+L^2 q_c^3)$. Keep only genuine nonzero row and column differences (already required by their selected supports). For any such quadruple, at most $O(1)$ bank primes divide its true row difference and at most $O(1)$ divide its true column difference. Their total averaged losses after the $q_c^{-2}$ normalization are therefore
\[
 \ll {L\over P^2}\left(\sum_c D_c+Ln^5\right).
\]
The original score/properness threshold can be set to make $\sum_cD_c$ smaller than the subpower budget, as in §5; all the losses are negligible. This averaging propagates the actual arithmetic labels and does not bound joint edge failures merely by high single-edge densities at one specially selected prime.

There are consequently two distinct genuine ordinary primes $p,p'$ at which at least
\[
                {T^3\over L n^8 P^2}
\]
ordered true rectangles survive. They are genuinely private 16-root objects with six distinct high actual scores; the two opposite-score differences are independently divisible by their respective original prime, are both nonzero, and each has positive literal phase at its own winning native numerator. In particular their cosine product is at least $1/4$. This is an all-amplitude two-axis phase supply, unlike the near-full large-autocorrelation argument. It is not an early common absolute residue menu and does not force either difference to be short in its true integer span. Removing those precise gaps still requires an arithmetic or geometry argument.

## 7. A stronger single-axis signed lower when the mask stays positive semidefinite

There is a separate all-amplitude power improvement when four crossing scores (and optionally the row-pair score) must be high, but the column-pair score itself need not be high and no fixed angular band is required at the selected numerator. In §5 use the small-$q_c$ cut and the good high-graph degrees as before, except keep **all** native pairs of the retained good-degree vertices $V_c'$ in each retained bin (not only high column-pair edges). This first deletion is an entire bin or an entire vertex at a time. It costs the same arbitrarily subpower-small actual mass, and the remaining uncentered transform is exactly
\[
 \sum_{c,r\bmod p}\left|\sum_{E\in V_c':\,\alpha_E\equiv r\bmod p}
                         e(\theta\alpha_E)\right|^2\ \ge 0 .
\]
The exact zero-difference coefficient is at most $T_4^2\ll Ln^4$, before any of these deletions. Now remove only physical improper columns, independently of angle. Their true absolute cost $Ln^5$ becomes $\ll Ln^5/P$ on nonzero native $d$ at typical $p$ by divisors. Thus the centered signed transform $\gamma(a)$ of the remaining actual columns obeys $\gamma(a)\ge-D$, $D\ll Ln^4$, **uniformly in $a$**. Deleting low column-pair scores edge by edge would not give this stronger negative floor.

At an auxiliary prime resolution $q$ above twice the actual nonzero $g=d/p$ height (and polynomially larger if needed), the signed transform has precisely zero mean and real second moment
\[
 {\mathbb E}_a\gamma(a)^2=\sum_{g\ne0}w_g^2
       \ge {(\sum w_g)^3\over(\sum\sqrt{w_g})^2}
       \gg T^3/(L n^8 P).
\]
Here $w_g$ are the genuine retained native multiplicities, $\sum w_g\gg T/(LP)$, and $\sum\sqrt{w_g}\le U_p\ll Ln^4/P$. No frequency folding is used for this identity. The inequality is Hölder on the actual nonnegative coefficients. If a real random variable is in $[-D,M]$ with mean zero, expansion of $(M-x)(x+D)\ge0$ gives $\mathbb E x^2\le DM$. Deleting $a=0$ loses $O(W^2/q)$ in the moment and changes the mean to $-\gamma(0)/(q-1)$. The same inequality on the remaining set differs by at most $DW/(q-1)$ in the upper bound (if the new maximum is at least $D$ the mean correction is nonpositive). Taking $q$ sufficiently large gives one actual nonprincipal angle with
\[
  \gamma(a)\gg T^3/(L n^{12}P).
\]
For $P=n^{1+\beta}$, $\beta<\delta$, this exceeds $T^2/n^8$ by the fixed power $T/(n^4P)$ up to subpowers.

Each retained column still has the previously required high graph degree. Thus for every counted genuine native column pair the same equal-quota completion makes true private high-crossing rectangles; the row-pair edge can also be high by the same density calculation. The signed raw count is $\gg T^5/(L n^{20}P)$ with the exact nonzero native column difference. It is not claimed that the optional column-pair edge also has high score, nor that the large signed numerator simultaneously wins a preselected high-angle-band overlap. Those were guarantees of the different §5 proof.

**Reproduction.** [GitHub CI passed](https://github.com/Su-long-ai/math/actions/runs/48846219718/job/150199218272). The [independent exact experiment](../experiments/support-fixed-gap-dispersion-and-native-private-phase.mjs) checks pure and nonpure original cubic pairing, exact composite native difference ledgers, ordinary finite autocorrelation integration without alias, six high score weights, and two literal positive phases on the same actual private 16 roots. The true gap is 3402, the row and column differences are 1323 and 62055, the native primes are 7 and 5, and the actual phases give respectively 10/11 and 1/11 modulo one. Its small synthetic integer-score samples check exact multiplicity bookkeeping only; the abstract asymptotic obstruction is §2's proof.
