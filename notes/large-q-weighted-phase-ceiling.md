# True long depth-one hexagons: a weighted phase benchmark and a Hensel ceiling

This addresses the unresolved all-depth-one case of the [large-$q$ six-root cycle](large-q-hexagon-prime-power-depth.md). There is an exact scalar weighted norm sufficient for the forced scale, but neither local sharp sixth norms alone nor the planar Lai--Wu result supplies it. More concretely, there are genuine cubic roots in three separated high slabs, simultaneously light in all true $p,q,pq$ cells of the bands, which produce coherent unit-mode packets and too many **modular** hexagons for polynomially many independent $q$'s. At one $q$ the same obstruction includes congruence modulo $q^3$. These are not excesses of exact zero-score six-root equalities.

Let $P=n^a$, $Q=n^b$ with $b=1/2+\beta$, and $M\asymp n^2$, in the small-$a,\beta$ critical window. Use a fixed integral cubic $f$, and omit the fixed exceptional primes dividing its leading coefficient, 2 or 3. At every actual $q$-contact require $q\mid x-y$, $q^2\nmid x-y$, and three distinct nonzero derivatives $f'(x_i)\bmod q$. All true roots are taken on the fixed monotone tail. Constants or small powers arising from changing to depressed coordinates are immaterial here.

## 1. The exact weighted benchmark

For fixed primes $p,q$ and fixed ordered $p$-rows $i_1,i_2,i_3$, write $G_{ij}(\alpha)$ for the Fourier sum of genuine nonzero $q$-edges from the indicated $p$-rows:
$$
 G_{ij}(\alpha)=\sum_{\substack{x\equiv i,\ y\equiv j\;(p)\\q\parallel x-y}}
                 w_{x,y}\,e(\alpha(f(x)-f(y))),
 \qquad 0\le w_{x,y}\le1,
$$
with all endpoints actual. Fixed additional separate bank filters can be included in $w$. For an upper one may enlarge to the product of independent banks and then use orthogonality, because the expanded zero-coefficient count is nonnegative; this does **not** assert monotonicity of an $L^3$ norm under adding coefficients. If the light caps are $M^\eta n/P$ and $M^\eta n/(PQ)$, then the raw bank is at most $M^\eta W$, where
$$
 W=n^2/(P^2Q).
$$
The exact binary difference divisor bound gives $\|G_{ij}\|_2\ll M^\eta\sqrt W$. A scalar bound $\|G_{ij}\|_3\ll M^\eta\sqrt W\,Q^\gamma$ would then give, by Hölder and the $O(P^3)$ actual row triads and $O(PQ)$ labels, the true upper
$$
  O(M^\eta n^3P Q^{3\gamma-1/2}).
$$
This beats $T/(nP Q^2)$ for $T\ge n^{5+\delta}$ when
$$
              2a+(3\gamma+3/2)b<1+\delta .
$$
In particular $\gamma=0$ would more than suffice; at $a,\beta,\delta$ near zero one needs $\gamma<1/6$. A genuine mixed-coefficient estimate with the same loss would also suffice, and need not bound any $L^3$ norm separately. With unequal losses, replace $3\gamma$ by $\gamma_1+\gamma_2+\gamma_3$; in particular two sharp banks and one bank at $\gamma=1/2$ suffice when $2a+2\beta<\delta$.

To see the gap in a purely local approach, even **grant** a sharp arbitrary-weight root sixth norm in each full actual $p q$-cell. Apply Hölder to the two root phases and sum the $q$-rows. This gives only $M^\eta\sum_r\sqrt{m_{i,r}m_{j,r}}\le M^\eta n/P$, i.e. $\gamma=1/2$, for the independently enlarged bank. [Fu--Guth--Maldague, Corollary 8.2](https://arxiv.org/html/2104.00856v2#S8) provides genuine arbitrary complex weights at reciprocal curvature, and the [existing exact transfer](short-ap-sixth-and-adaptive-long-score-bands.md#1-weighted-local-sixth-on-an-actual-affine-progression) uses it when the physical diameter in a cell is $O(\sqrt{Xpq})$ at dyadic height $X$. Even removing this short-span condition in the root-cell sixth input would not itself supply the needed summation in $r$.

[Lai--Wu, arXiv:2611.32210v1, Propositions 5.5 and 5.9](https://arxiv.org/html/2611.32210v1#S5) respectively control a fixed nonzero **vertical difference at equal horizontal chord length** and planar $|B-B|$ expansion for a short relative horizontal interval; their main eighth-norm theorem is on the two phases $(x,x^3)$. The genuine long bank here is not supplied to have a small planar difference set or common ordinary length. Passing from a planar norm to the scalar slice by the general trigonometric-polynomial evaluation estimate loses $H^{1/3}$ for each $L^3$ factor, where $H=O(1+M/(PQ))$: indeed $h/q$ lies in one residue class modulo $p$ for this fixed $p$-row pair, and its remaining integer exponent range has length $H$. Evaluation follows by a smooth Dirichlet kernel of $L^{3/2}$ norm $O(H^{1/3})$. The total loss $H$ is much larger than the allowance above, even if the planar bank input were sharp. In the actual cyclic count the only automatic horizontal identity is $p q\mid h_1+h_2+h_3$, not vanishing. A prescribed exact horizontal **zero** sector is already $O(M^\eta n^3)$ globally: expose the actual positive triple, then the negative triple has the same ordinary and cubic sums, so the [signed triple product](exact-cubic-cut-and-complement.md) gives divisor-many lifts on the tail, and each genuine tuple admits only divisor-many labels from its nonzero true gaps. The issue is the sum of nonzero horizontal coefficients, not the horizontal-zero one.

## 2. An actual long-bank construction through three q-adic digits

It is useful to parameterize by a large $N$ and make $n\asymp N$, $M\asymp N^2$, $P\asymp N^a$, $Q\asymp N^b$. First fix one $q\asymp Q$ and choose $k=2$ or $3$. Suppose $M/q^k\gg P$ by a fixed power; $a+3b<2$ suffices for both. Select a set $R\subset\mathbb F_q$ of size $\asymp q$ whose $f'$-values are distinct and nonzero (the derivative has degree two). Take $D=\lfloor N/Q\rfloor\ll q$, and integer digits $d\in[0,D)$. For every $r\in R$ and $d$, the equation
$$
             x\equiv r\pmod q,\qquad
             f(x)\equiv f(r)+q d\pmod {q^k}              \tag{A}
$$
gives a unique residue class modulo $q^k$, by Hensel's elementary successive lifts. Choose independently one actual lift from this class in **each** of three fixed, pairwise disjoint and separated physical subintervals $I_0,I_1,I_2\subset[M/2,M]$, in their increasing order and of width $\asymp M$. Every occurrence has $\asymp M/q^k$ candidate lifts. The three signed bank types are $I_1\to I_0$, $I_2\to I_1$, and $I_0\to I_2$. They are all genuine long chords of size $\asymp M$, and their signs are not all the same. There are no coincident roots; a row and digit are distinct residues or the lifts lie in disjoint intervals.

Any slot of fixed $r,d,I_j$ has almost uniform residue modulo each prime $p\asymp P$, since its candidate progression has step $q^k$ and length much larger than $p$. Independently choosing the lifts and using the ordinary Bernoulli Chernoff bound gives, simultaneously for every labelled $p$, every $p$-row $i$, every chosen $r\in R$, and each slab, actual $p q$-cell population $\asymp D/p$. The failure probability is $O(N^C\exp(-cD/P))$. Thus the true $p,q,pq$ light caps for these labels hold, and for fixed $q$ there is one $A$ for all $p$'s. For $k=3$ this claim only requires lightness at the chosen $q$, not at unrelated $q'$.

On a $q$-edge take distinct normalized digits $d,d'$. Equation (A) gives $q\parallel x-y$: if $q^2\mid x-y$ then $d\equiv d'\pmod q$, impossible. At every frequency
$$
                 \alpha=\frac{c}{q^k}+\xi,\qquad
 1\le c\le c_0 q^{k-1}/D,\quad q\nmid c,\quad
 |\xi|\le c_0 M^{-3},
$$
the actual long-bank summand has phase $e(c(d-d')/q^{k-1}+\xi(f(x)-f(y)))$. Its argument is uniformly small for a sufficiently small fixed $c_0$. The same is true of the **product of the three phases** in each ordered cycle, even after restricting to three distinct derivative rows. Exact depth-one deletion removes at most $O(D/p)$ edge choices from each pair of cells in a given row; all other choices have small phase. For a given $p$-row triple and given valid $q$-row triple the number of actual choices is $\asymp D^6/p^6$. Consequently the real part of the actual signed Fourier sum of all these cycle terms, before taking its exact zero coefficient, is $\gg q^3D^6/p^3$ on the displayed arcs. On the discrete rational grid, even after excluding the zero and nonunit modes, a single full bank has normalized $L^3$ at least $c W_* D^{-1/3}$, where $W_*\asymp q(D/p)^2$ is its actual raw size. This is much larger than the putative square-root bound $\sqrt{W_*}$ on this discrete grid. These are actual cubic phases, not specified independent integer score sequences.

The modes' total guaranteed real-arc measure is $\asymp q^{k-1}/(D M^3)$, however. There is no lower bound on the exact zero coefficient from integrating just these arcs: other arcs are signed. For example the product of the guaranteed height and this measure in the $k=3$ case is only of scale $q^5D^5/(p^3M^3)\asymp 1/(Np^3)$ for a single $p,q$. Thus the construction does not contradict a continuous scalar $L^3$ bound of §1.

There is also a positive **modular** count. Choose three distinct $r\in R$ and six digits (one for each endpoint) with unequal local digit pairs and zero signed digit sum, giving $\gg q^3D^5$ choices. To see the digit count, choose the first five from a fixed small central interval and force the sixth; pair equalities each cost $O(D^4)$. For these six independent actual lifts the probability of the three cyclic $p$-matches is $\asymp p^{-3}$; the $p$-rows can even be required distinct. This counts genuine long depth-one six-root cycles with zero score **modulo $p q^k$** (the p-cycle already forces the score sum to vanish modulo $p$), not necessarily zero in $\mathbb Z$. For any band of $p$'s the expected total is $\gg q^3D^5\sum_p p^{-3}$; throwing out the exponentially unlikely light-cap failures costs negligibly.

## 3. A polynomial number of independent q labels with simultaneous true lightness

The preceding obstruction at $k=2$ holds for a single actual set and $K=\lfloor N^\kappa\rfloor$ distinct primes $q_j\asymp Q$. Take any fixed $\kappa>0$ with
$$
       2\kappa+4a+3b<2,qquad \kappa<1-a-b .
$$
Choose the $q_j$'s in the band and now put $D=\lfloor N/(KQ)\rfloor$; every packet uses its own $R_j$ and (A), $k=2$, in the same three physical slabs. Take their union after removing duplicate occurrences. Each occurrence inside a packet is still independent before deletion, and there is at most one other progression per packet that could contain any given actual integer $x$ in its slab. A single occurrence has duplication probability $O(KQ^2/M)$. Thus each packet's expected number of duplicate occurrences is $O(Q D KQ^2/M)$, and a union bound plus Markov shows that, with failure probability $O(K^2 P Q^3/M)=o(P^{-3})$, every packet loses less than a sufficiently small constant times $D/P$ occurrences. On success this cannot erase the $\asymp D/p$ lower in any of its own $p q_j$-cells, so the phase conclusions survive on all these real packets.

For true upper lightness even at all other $q'\asymp Q$ and $p\asymp P$, apply concentration also to the full predeletion populations. In a packet not based at $q'$, each candidate progression has length $\asymp M/Q^2\gg P Q$, step invertible modulo $p q'$, and its chance of landing in any fixed $p q'$-cell is $O(1/(p q'))$. In its own packet the ordinary $q'$-row is fixed, giving $O(D)$ occurrences there with $p$-row probabilities $O(1/p)$. Thus the expected total in any cell is $O(N/(P Q))$. The analogous bounds are $O(N/P)$ and $O(N/Q)$ in single-prime rows. Direct independent upper-tail bounds and the polynomial number of cells give the respective light caps except on an exponentially unlikely event; deletion only lowers these counts. The own-packet lower populations similarly hold by Chernoff since $D/P$ is a fixed power. The resulting actual $n\asymp N$ as required; only a small fraction of all occurrences was deleted.

For the modular count, each potential tuple of zero signed digit sum and each prime $p$ has $p$-match probability $\asymp p^{-3}$. Conditional on its actual choices before or after the $p$-matches, a given chosen actual root can be duplicated by another packet with probability $O(KQ^2/M)=o(1)$, by independence of other packets. Hence the expected number of p-matched modular tuples whose six roots survive deletion is at least a fixed proportion of the predeletion expectation. The additional failure probability $o(P^{-3})$ above is enough to discard all samples where the simultaneous phase or lightness properties fail: the absolute maximal count there is at most the unthinned digit-tuple budget per $p$, whereas its expectation is comparable to $p^{-3}$ times that budget. Thus one genuine set $A$ has simultaneous lightness, all the advertised coherent long packet phases, and aggregate modular count at least
$$
    \gg KQ^3D^5\sum_{p\asymp P}p^{-3}
        \gg \frac{N^5}{K^4P^2Q^2\log P}.
$$
The second estimate uses the usual prime count in a dyadic interval. Reusing a tuple at several genuine labels does not create a fictitious large multiplicity: the labels divide actual nonzero ordinary gaps, with only bounded choices in the indicated power bands.

Relative to the forced real target $n^{4+\delta}/(P Q^2)$, this modular model is bigger by a fixed power if $1-\delta-a-4\kappa>0$. In particular one cannot insert generic unit-mode decorrelation at the first normalized Hensel digit, even for polynomially many true $q$'s, based on light $p,q,pq$-cells, depth-one contacts, derivative separation and physical length alone. This does not rule out a signed integer-phase argument with substantial cancellation away from these arcs, deeper carry information, or an averaging theorem over a larger proportion of the full $q$ band. No such upper is proved here.

## 4. Fourth-digit phase obstruction beyond the CRT lifting range

Even \(q^4>M\) does not force unit-mode phase separation at one true \(q\). The proof here is not a modular-cycle lower and not a free CRT lift: it selects genuinely available integer roots using incomplete cubic phases at the fourth digit.

Keep one \(q\asymp Q\) and require \(a+3b<2\) and \(3a+b<1\), with fixed margins. Select \(\asymp q\) rows \(r\) with distinct nonzero \(f'(r)\) and \(f''(r)\ne0\bmod q\). Define the scalar digit \(D_r(x)=(f(x)-f(r))/q\bmod q^3\) on the true root row \(x\equiv r\bmod q\). Let
\[
 H=\left\lceil \frac{Nq^3}{M}\right\rceil,\qquad
 q\ll H\ll q^2.
\]
For each \(r\) a center \(s_r\) modulo \(q^3\) will be chosen. Retain all actual roots in the three original separated slabs whose digit lies in \(s_r+[0,H)\bmod q^3\).

**Uniform variance for actual available roots.** At one slab and fixed real \(p q\)-cell above \(r\), write the true roots \(x=r+q(j_0+p t)\) with \(t\) in an interval of \(T\asymp M/(p q)\) consecutive integers. Here \(q^2\ll T<q^3\). A polynomial for the digit in \(t\) is
\[
 D(t)=C_0+C_1t+q C_2t^2+q^2 C_3t^3,\qquad
 q\nmid C_1 C_2,
\]
by \(f'(r),f''(r)\) nonzero, with fixed 2 and 3 excluded. Write \(L=q^3\), \(S(u)=\sum_{t\ \mathrm{in\ cell}}e(u D(t)/L)\), and \(B(u)=\sum_{0\le d<H}e(u d/L)\). Averaging the count over its center \(s\bmod L\) gives mean \(\mu=TH/L\), and the variance is exactly
\[
 L^{-2}\sum_{u\ne0\bmod L}|S(u)|^2|B(u)|^2.                    \tag{B}
\]

For \(q\nmid u\), complete the \(t\) interval. The complete twisted sum with numerator \(uD(t)+vt\) has absolute value \(q^2\) on \(v\equiv-uC_1\bmod q\), and vanishes off it. In fact write \(t=t_0+q w\); the \(w\)-sum is linear modulo \(q^3\) and vanishes unless \(uD'(t_0)+v=0\bmod q^2\). When the stated congruence holds, the last equation fixes a unique \(t_0\bmod q\), since \(2uC_2\) is a unit. If \(v_*\in[-q/2,q/2]\) represents the supported residue, the interval kernel in the completion gives
\[
 |S(u)|\ll q^2\left(\min\{T/L,(1+|v_*|)^{-1}\}
                                      +q^{-1}\log L\right).
\]
Indeed the remaining Fourier labels are spaced by \(q\) and their reciprocal distances sum to \(O(q^{-1}\log L)\) besides the nearest one. In any block of \(q\) consecutive \(u\)'s the \(v_*\)'s are distinct, so the squared sum of this bound is \(O((qT+q^3)\log^2 L)=O(qT\log^2 L)\). Here \(\sum_{k\ge0}\min(A,(1+k)^{-1})^2=O(A)\) for \(0<A\le1\). Also \(B(u)\ll\min(H,L/(1+|u|_L))\), where \(|u|_L\) is distance to zero modulo \(L\). The sum of the suprema of this squared weight on blocks of length \(q\) is \(O(LH/q)\), since \(H\ll L/q\). Thus the unit contribution to (B) is \(O(TH L^{-1}\log^2 L)\).

For \(u=q u_1\) with \(q\nmid u_1\), reduce to modulus \(q^2\); complete periods of the interval sum vanish because \(D\) is a permutation modulo \(q^2\) by its unit derivative on the linear reduction. At modulus \(q^2\), the complete twisted sum is supported on the same congruence with \(u_1\) and has absolute value \(q^{3/2}\): splitting \(t=t_0+q w\) leaves a nondegenerate quadratic Gauss sum in \(t_0\). Applying the same completion argument to the remaining interval length at most \(q^2\) shows \(\sum |S(q u_1)|^2\ll q^3\log^2 q\) on each \(q\)-block of \(u_1\)'s. The corresponding block suprema of \(|B(q u_1)|^2\) sum to \(O(H^2+q^2)\), using its bound with modulus \(q^2\) and \(H\ge q\). This part of (B) costs \(O(H^2 q^{-3}\log^2 q)\). Finally for \(u=q^2u_2\ne0\), the sum in the true cell is linear modulo \(q\) and bounded by \(q\), giving \(O(H^2q^{-3})\) in (B). Altogether the variance is \(O((\mu+H^2/q^3)\log^2 q)=O(\mu\log^2 q)\), since \(H\ll T\).

**Choose simultaneous actual centers.** For each \(r\), the same \(s_r\) can be selected for all three slabs, all the \(p\)-labels and all their \(p\)-rows. Indeed \(\mu\asymp N/(p q)\); Chebyshev and a union over \(O(P^2)\) cells make the exceptional fraction \(O(P^2(N/(P Q))^{-1}\log^2 q)=o(1)\), precisely using \(3a+b<1\). Thus the chosen actual set again has \(n\asymp N\), the needed light caps at the genuine \(q\) and every \(p\), and all these cells have \(\asymp N/(p q)\) roots in each slab.

Here the first normalized digit can repeat within a row. Nevertheless each residue of \(D_r(x)\bmod q^3\) corresponds to only one actual root in \([1,M]\), by Hensel uniqueness modulo \(q^4>M\). For a fixed first digit \(\bmod q\), the chosen interval has \(O(1+H/q)\) possibilities. Consequently the count of forbidden depth-two mates for any first endpoint is \(O(1+H/q)=o(N/(p q))\), by \(a+3b<2\). The genuine long depth-one banks still have the same sizes and distinct derivative options as above.

For \(\alpha=c/q^4+\xi\) with \(1\le c\le c_0q^3/H,\ q\nmid c,\ |\xi|\le c_0M^{-3}\), the row center \(s_r\) cancels from every true score difference. Hence every depth-one long edge, and every cyclic product across three distinct derivative rows and the original matching \(p\)-rows, has uniformly small argument. This provides \(\asymp q^3/H\asymp M/N\) coherent unit modes per \(p,q\) beyond the original \(q^k\le M\) CRT range. As in §2 an isolated coherent real-arc packet has very small guaranteed measure; this does **not** assert an analogous fourth-digit modular count or obstruct signed cancellation in the scalar exact integral.
