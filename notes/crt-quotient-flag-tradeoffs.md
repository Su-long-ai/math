# CRT quotient flags: valid trace localization, and two barriers to cheap rank-two compression

Use the hypotheses and notation of the [magnetic eight-cycle inverse](math-residual-1129/notes/crt-magnetic-eight-cycle-inverse.md). In particular $P\asymp n^{1-\kappa}$, $R=pq\asymp P^2$, $D\asymp1+M/R\asymp n^{2\kappa}$ and $\Delta\ll n^{\kappa+4\delta}$. On every actual edge use fixed least CRT representatives
\[
 x=q i(r)+p j(s)+R d(x),\qquad i(r)\in[0,p),\quad j(s)\in[0,q).
\]
The signed first ordinary defect of a closed walk is exactly $R\sum \sigma d(x)$.

## 1. Positive Fourier localization gives genuinely thin, but not fixed, summed quotient flags

For any fixed number $f$ of integer-valued edge flags $G_j(x)$ with $|G_j(x)|\le D_j$ (for example $G_j=d^j$, $D_j\ll_j D^j$), put the edge phase
\[
 e\left(\alpha x^3+\sum_{j=1}^f\beta_j G_j(x)\right).
\]
The magnetic determinant, reversal and error arguments apply unchanged to every $(\alpha,\boldsymbol\beta)$, as does gauge periodicity in $\alpha$ by $1/R$. For $|\beta_j|\le c_f n^{-\delta}/D_j$, a direct perturbation on the same true edge set keeps its phase sum $\gg n^{1-\delta}$ on the original high $\alpha$ set. Thus the same gauge-amplified $\alpha$ set of measure $\gg n^{-2\kappa-6\delta}$ has magnetic spectral radius $\gg n^{\kappa-\delta}$ for each such $\boldsymbol\beta$.

Use the normalized positive Fejér kernels $F_{N_j}$ in the $\beta_j$ variables, with integer $1\le N_j\le D_j$. Their Fourier coefficients are the nonnegative weights $(1-|m|/N_j)_+$, so exact $\alpha$ orthogonality keeps the original **integer** zero cubic score, while the flag integrals impose
\[
 \left|\sum_{\rm walk}\sigma G_j(x)\right|<N_j
\]
with weights in $[0,1]$. For $|\beta_j|\le c_f n^{-\delta}/D_j$, the kernel is $\gg N_j$, hence has mass $\gg n^{-\delta}N_j/D_j$ there. The pointwise negative-trace floor is still $-O(P\Delta^4)$; all exceptional walk patterns removed in the original inverse also cost at most the corresponding old count, since the new weights are at most one. It follows on the same good pairs that the number of surviving simple eight-cycles and one-vertex square pairs is at least
\[
 \gg_f n^{6\kappa-(14+f)\delta}\prod_j(N_j/D_j)
       -O_{f,\eta}\!\left(M^\eta n^{1+3\kappa+16\delta}\right).
\]
This is useful for power-sized shrinkage up to total saving $3\kappa-1-O_f(\delta)$, not exact quotient flags. In particular with just $G_1=d$, one can enforce $|\sum\sigma d|<N$ for $N=n^{1-\kappa+C\delta}$ with an appropriate fixed $C$, but this width is of order at least $P$, greater than the allowed \(\Delta\)-scale for $\kappa<1/2$. Exact $N=1$ loses $n^{2\kappa}$, more than the spectral and pruning margin. This is a statement about this particular extraction, not an upper bound on the mass of genuine exact flag configurations.

## 2. Even all degree-three CRT tensors can vanish with a large row carry

Take any distinct primes $p,q>11$ and $M/R\to\infty$. Set
\[
 A=(1,2,-1,-2),\quad B=(3,1,-3,-1),\quad
 i_r=\lfloor p/2\rfloor+A_r,\quad
 j_s=\lfloor q/2\rfloor+B_s.
\]
For $T=\lfloor M/(10R)\rfloor$ put $d_r=3T+T A_r$. Take the eight edges $r_kc_k$ (positive) and $r_{k+1}c_k$ (negative), indices modulo four, with actual labels $x=q i_r+p j_s+R d_r$. They form one simple eight-cycle on true positive roots in $[1,M]$ for large $M/R$; their modulus-$R$ classes are distinct because their CRT pairs are distinct.

The signed circulation of **every** polynomial of degree at most three in $(i,j,d)$ vanishes. In fact these coordinates are affine functions of the two variables $(A_r,B_s)$. Pure powers cancel by vertex balance. The two-step central reflection $k\mapsto k+2$ preserves edge signs and sends $(A_r,B_s)$ to its negative, killing all odd homogeneous degrees. The only remaining mixed term is $A_rB_s$, and
\[
 \sum_{k=1}^4(A_k-A_{k+1})B_k=0.
\]
In addition, every pure moment of $d$ vanishes by row balance, with no degree limit. Thus this cycle has genuine exact first, second and cubic zero scores and vanishing mixed flags, despite its canonical $d$ range being $4T\asymp D$.

This is not cured by choosing row/column potentials giving $x=q I_r+p J_s$ on the cycle. At each shared column the difference between its two actual roots is $q(I_r-I_{r+1})$; from the example,
\[
 I_r-I_{r+1}=(1+pT)(A_r-A_{r+1}).
\]
Every such representation therefore has row axis diameter $\gg pD$, regardless of the common additive gauge, not the original residue-axis height $P$. Merely pinning all circulation flags is not a low-height reconstruction. This conclusion concerns representations respecting the actual graph's row and column labels; it says nothing about arbitrary different embeddings. One cycle also does not contradict a quantitative count on the extracted family.

## 3. Why large matrix norm alone cannot widen the independent quotient phase

There are genuine CRT graphs with $n\asymp P\Delta$ retained roots, $O(P)$ vertices on each side and maximum degree $\Delta$, for which the independent first quotient phase has essentially the minimal high-norm width at $\alpha=0$. Partition available rows and columns into matched blocks of size $\Delta$ and take the disjoint union of their complete bipartite graphs. (Discard a last incomplete block.) Independently for each edge choose $d$ uniformly from $1,\ldots,D_0$, where $D_0=\lfloor M/(2R)\rfloor$ so the roots $q i+p j+R d$ are in $[1,M]$ for large $D_0$. This is always an actual simple CRT graph of distinct roots.

At $\alpha=0$ the matrix with extra phase $\beta d$ has norm $\Delta$ when $\beta=0$. For a fixed $\beta$, each block minus its mean matrix $\mu(\beta) J$ has norm $O(\sqrt\Delta)$ except with probability $e^{-c\Delta}$, uniformly in $\beta$. Indeed each centered entry is independent and bounded, and for two fixed unit vectors its matrix coefficient is a sum of independent variables with squared weight sum one; real and imaginary Hoeffding bounds give tail $\ll e^{-ct^2}$. Use fixed-radius nets of the two complex unit spheres of size $\exp(O(\Delta))$ and take $t=C\sqrt\Delta$. A grid for all $\beta$ of polynomial cardinality suffices by the Lipschitz bound $O(D_0\Delta)$ for both the block and its mean. Since $\Delta$ is a fixed power of $n$, a union bound over all blocks and the grid yields at least one realization satisfying the bound uniformly.

The mean $\mu(\beta)$ is a normalized geometric sum, hence $|\mu(\beta)|\ll (D_0\|\beta\|)^{-1}$ away from $\beta=0$. For sufficiently large fixed $C_0$ this implies
\[
 \|U(\alpha=0,\beta)\|\le \tfrac12\Delta
       \qquad(\|\beta\|\ge C_0/D_0)
\]
for that realization and all large $n$. Thus high norm on the zero-flag section alone does not propagate to an independently chosen quotient interval wider than $O(1/D)$, even on genuine CRT roots with the intended graph degrees. This example does **not** meet the near-maximal eighth-moment hypothesis; an improvement would have to exploit the common high cubic phase set jointly rather than just its pointwise magnetic norm lower bound.
