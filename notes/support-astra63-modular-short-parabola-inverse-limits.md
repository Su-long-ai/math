# Why growth and the common residue menu alone do not generate the missing raw cubes

**A finite-field test of a proposed implication, not a counterexample to the cubic moment problem.**
Take \(p\to\infty\), \(m\to\infty\) with \(m^4=o(p)\), and fix an integer \(\ell\).
Let \(Q_r=3ar+b\) with \(p\nmid 6a\). For a positive proportion of \(r\bmod p\) there are sets \(U_r\subset\mathbb F_p\), \(|U_r|\asymp_\ell m\), with these simultaneous properties:

1. \(U_r\) is five-cube-free in the nonzero-step sense, including potentially coincident vertices.
2. For every fixed \(k\), the \(k\)-fold sumset of \(\{(u,u^2):u\in U_r\}\) has cardinality \(O_k(pm^2)\), below the \(pm^4\) threshold.
3. The \(u\)'s have actual integer lifts \(t\) in an interval of length \(p/(3\ell)\) (with arbitrary common per-row integer translate divisible by \(p\)). Any equal-length lists of length at most \(\ell\) with \(\Delta t\equiv0\bmod p\) have \(\Delta t=0\) exactly. Their residue \(Q_r\Delta t^2\bmod p\) always belongs to **one common**, short additive residue interval of cardinality \(O_\ell(m^2)\).

In particular a supply using just the shared **residue projection** of \(K\), bounded modular growth, raw linear lift, and existing cube exclusion cannot suffice for the cubic program. The construction does **not** give the bounded **actual integer** kernel \(K\) or \(K_3\), nor the exact score lift required in the real theorem.

## Proof

Consider \(A_r=\{u:Q_r u^2\bmod p\in[1,m^2]\}\) for \(Q_r\ne0\).
If \(\chi\) denotes the quadratic character then
\[
             |A_r|=m^2+\chi(Q_r)\sum_{j=1}^{m^2}\chi(j).
\]
Since \(Q_r\) runs over all residues, at least half of the eligible \(r\) have \(|A_r|\ge m^2\), and uniformly \(|A_r|\le2m^2\).
Choose an ordinary interval \(I_r\subset[0,p)\) of length at most \(p/(3\ell)\) retaining \(\gg_\ell m^2\) of these points by partition and pigeonhole.

Choose each retained point with independent probability \(c_\ell/m\) for a fixed positive \(c_\ell\). With high probability the resulting size is \(\asymp_\ell m\). It also contains no nonzero-step five-cube with high probability, as follows. The 32 formal vertices \(x+\sum_{j=1}^{5}\epsilon_j h_j\) have only finitely many possible collision partitions. Fix a partition that can be realized with all \(h_j\ne0\) and let \(d\) be the dimension of the linear subspace of direction variables defined by its equalities. The restricted coordinate functions \(h_j\) span its dual. Directions from \(d\) independent coordinates produce \(2^d\) distinct formal vertex linear functions; each additional nonzero direction enlarges their sumset of linear functions by at least one because all finite partial sets have size \(<p\) and a nonzero translation has order \(p\). Thus the number \(v\) of distinct vertex values specified by the realizable partition is at least \(2^d+5-d>2(d+1)\) for \(1\le d\le5\). The base and \(d\) independent single-direction vertices determine all the parameters, so at most \(O_\ell(m^{2(d+1)})\) such cubes have all their vertices in \(I_r\cap A_r\). The expected number surviving the sampling is \(O_\ell(m^{2(d+1)-v})=o(1)\) for each pattern. This includes coincident step or vertex patterns, not merely proper cubes.

Take a successful \(U_r\) and the integer representatives in \(I_r\) as \(t\)'s. For equal-length lists \(|\Delta t|<p\), hence \(\Delta t\equiv0\bmod p\) implies the integer equality. For every listed root, \(Q_ru^2\) has representative in \([1,m^2]\); the differences of equal-length sums all lie in the common interval \([-\ell m^2,\ell m^2]\) modulo \(p\). For each fixed \(k\) the second coordinate of \(k\{(u,Q_r u^2)\}\) ranges through at most \(km^2\) residues, while the first has at most \(p\) choices. Since multiplication by \(Q_r\) in the second coordinate is an isomorphism, the growth bound for \((u,u^2)\) follows.

The missing lift is substantial. In the true near-sixth setting one can fix a single **small prime color** avoiding all nonzero \(p^3\)-multiples in a sufficiently large fixed score fold. Then in the same color the actual values of \(\Delta f/p^2\) in the vertical kernel are injective under reduction mod \(p\), also **across different rows**: two congruent values differ, before dividing by \(p^2\), by an actual score-fold difference divisible by \(p^3\) and by the color prime; it must be zero. The toy model preserves only residues, so it need not satisfy this cross-row equality of actual cubic values. Using this common true lift, or other real integer information, is necessary to go beyond the toy model.

## Actual finite failure of true score lifting

[GitHub Actions 49012247099, job 150754062092](https://github.com/Su-long-ai/math/actions/runs/49012247099/job/150754062092) passed at `cc1f0e02c61f8f87ae219dcdc152768c406673bc`. At (p=1000003), two rows each have 21 lower digits, with all 420 ordered nonzero differences distinct modulo (p) per row, and all short quadratic scores in the same integer interval `[1,441]` after multiplying by (Q_r). At (r=3), the exact lists of digit lifts `(333330,333330,363792,388743,388743,394215)` and `(333330,357827,359509,369127,391180,391180)` agree in first sum and modular normal quadratic sum, yet their actual sixth sums of (f(3+pt)), (f(x)=x^3+2x), differ by a nonzero multiple of (p^3) (numerical literal in the log). The test demonstrates the precise missing integer lift, not an instance satisfying near-sixth hypotheses.
