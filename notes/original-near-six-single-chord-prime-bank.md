# A true single-chord prime bank and two separately marked shores under near-six growth

The unrestricted eighth moment remains **open**. This note upgrades the genuine two-chord arm of the [CRT product bank](original-near-six-true-prime-crt-product-and-anchor-bank.md) to a genuine **single original chord**, and supplies exact positive six- and eight-root records with two independently marked prime arms. It supplies a class of original records; it does not bound the class by a fixed saving over six.

Fix the cubic \(f\). Let \(X\subset[-M,M]\) with \(n=|X|\to\infty\), \(M\le n^C\), write \(S=f(X)\), and assume the true near-six core bounds
\[
|kS-\ell S|\le n^{2+o(1)}
\]
for every fixed \(k,\ell\). No Freiman model replaces actual integer scores. In particular each nonzero score difference has \(n^{o(1)}\) original ordered binary representations: the nonzero raw difference divides the fixed integer score difference, and after fixing it the divided-difference equation is quadratic in the other raw coordinate. A zero score difference has at most \(3n\) representations. Fix \(0<\eta<1\) and \(0<\kappa<1-\eta\).

Choose a typical prime \(p\in[n/8,n/4]\) as in the CRT note. For
\[
E=\{(f(u)-f(v))/p:u,v\in X,\ u\equiv v\pmod p,\ f(u)\ne f(v)\}
\]
we have \(|E|=n^{1+o(1)}\). In addition, a set \(X^*\subseteq X\) of size \(n-o(n)\) has at most \(n^{o(1)}\) roots in each raw residue modulo \(p\), and therefore in each score residue modulo \(p\) as soon as \(p\nmid a\), where \(a\) is the cubic leading coefficient. All assertions on \(p\) can be imposed at once: the average pair collision bound for \(X\) follows by counting the ordinary prime divisors of each nonzero physical \(x-y\), and the \(p^2\) projection is from the [typical-power theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md). There are at least \(4n\) raw collision pairs modulo \(p\) and at most \(3n\) zero-score ones, giving the lower for \(E\); its upper follows from the typical raw pair collision bound (or the \(p^2\) score kernel). In the argument below \(E\) need not itself be purged.

Likewise for all but \(o(1)\) of the ordinary primes \(q\asymp n^{1-\eta}\), raw pair collisions are at most \(n^{1+\eta+o(1)}\). Purge from \(X^*\) the classes with more than \(n^{\eta+\kappa}\) roots modulo \(q\); the new actual set \(X_q\) still has \(n-o(n)\) roots. This uses at most \(n^{1-\kappa+o(1)}\) deletions. Write \(H_{q,b}\) for its true raw classes; \(\sum_b|H_{q,b}|^2\ge n^{1+\eta-o(1)}\).

## A. One moving arm is a single physical chord

For fixed \(q\) and \(H=H_{q,b}\), count actual equalities
\[
 pa+f(x)+f(u)=pa'+f(y)+f(v),
 \quad a,a'\in E,\quad x,y\in X_q,\quad u,v\in H.
\]
The common integer is in \(3S-S\), a support of size \(n^{2+o(1)}\). Cauchy gives at least \(n^{2-o(1)}|H|^2\) raw ordered equalities. Summing \(b\) gives \(n^{3+\eta-o(1)}\).

The zero \(f(v)-f(u)\) records across all \(b\) have at most \(3n\) choices of \((u,v)\). They force \(f(x)\equiv f(y)\pmod p\), so at most \(n^{1+o(1)}\) true \((x,y)\) choices. For a given \((x,y)\), the difference \(e=a'-a\) is fixed; there are at most \(|E|=n^{1+o(1)}\) choices of \((a,a')\). Thus zero arms contribute at most \(n^{3+o(1)}\), negligible. Each specified live \((x,y,e)\) has at most \(n^{1+o(1)}\) lifts, by the same choices of \((a,a')\) and the divisor upper on \((u,v)\) at the prescribed nonzero score. Consequently each eligible \(q\) has at least \(n^{2+\eta-o(1)}\) distinct actual records
\[
f(x)-f(y)=pe+f(v)-f(u),\qquad e\in E-E,\quad
u\equiv v\pmod q,\quad f(v)\ne f(u).
\]
There are \(n^{3-o(1)}\) tagged \((x,y,e,q)\) altogether. Fix one actual \(y=y_0\) by pigeonhole. A fixed \((x,e)\) has at most \(O_{C,\eta}(1)\) compatible \(q\)'s, because they divide its nonzero physical residual \(\lambda=f(x)-f(y_0)-pe\). For fixed \(\lambda\), the score residue \(f(x)\bmod p\) is fixed, giving \(n^{o(1)}\) possible \(x\)'s and then unique \(e\). Hence there are \(n^{2-o(1)}\) distinct physical residuals \(\lambda\), each equal to a genuine single original difference \(f(v)-f(u)\), marked by a genuine raw collision prime \(q\mid v-u\).

Choose one lift per distinct \(\lambda\). The first-power [unpruned quotient Gram](../checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md) gives second moment at most \(n^{2+o(1)}\) for the selected nonzero normalized labels \(\lambda/q\) (indeed the actual lift count is pointwise dominated by the full Gram on the same bank). Cauchy then gives \(n^{2-o(1)}\) **distinct normalized labels** as well. The equality between the physical residual and the marked binary chord is exact, not an equality between two virtual input residues.

One may also require the \(q\)-projection \(|E\bmod q|\ge n^{1-\eta-o(1)}\) by the typical-power theorem, since \(E\) has polynomial height and fixed folds of size \(n^{1+o(1)}\). Representatives of \(E\bmod q\) translate each given residue of \(E-E\) disjointly into \(2E-E\). Hence each \(q\) offers at most \(n^{\eta+o(1)}\) \(e\)'s for each fixed \((x,y)\). For the chosen \(y_0\), there are thus \(n^{1-o(1)}\) true \(x\)'s that each admit \(n^{1-o(1)}\) different \(e\)'s and \(n^{1-\eta-o(1)}\) different \(q\)'s. This follows from the total \(n^{2-o(1)}\) tags and uniform per-\(x\) bound \(n^{1+o(1)}\); the implied \(o(1)\)'s may be enlarged uniformly.

## B. Two distinct marked shores of an undilated six- or eight-root relation

The same argument permits \(r=1,2\) roots \(x\) and \(y\) on each side. Write \(\Sigma_r(\mathbf x)=\sum_{i=1}^r f(x_i)\). Count
\[
pa+\Sigma_r(\mathbf x)+f(u)=pa'+\Sigma_r(\mathbf y)+f(v).
\]
For each \(H\) the representations number \(|E||X_q|^r|H|\), their support has size \(n^{2+o(1)}\), and the sum of Cauchy lower bounds is \(n^{2r+1+\eta-o(1)}\). On the zero arm \(\Sigma_r(\mathbf x)\equiv\Sigma_r(\mathbf y)\pmod p\); after choosing the other \(2r-1\) raw coordinates the last has \(n^{o(1)}\) choices by \(p\)-purge. This makes the zero upper \(n^{2r+1+o(1)}\). The same lift bound yields \(n^{2r+\eta-o(1)}\) distinct \((\mathbf x,\mathbf y,e)\) per \(q\), and \(n^{2r+1-o(1)}\) across \(q\).

Set \(w=\Sigma_r(\mathbf x)-pe=\Sigma_r(\mathbf y)+f(v)-f(u)\). A fixed \((w,\mathbf y)\) allows at most \(n^{r-1+o(1)}\) possible \(\mathbf x\)'s by the score congruence modulo \(p\), then unique \(e\), and \(O_{C,\eta}(1)\) \(q\)'s by its nonzero true residual. Deduplicate to one actual \((q,u,v)\) for each \((w,\mathbf y)\); at least \(n^{r+2-o(1)}\) remain. The true \(w\)'s lie in a fixed fold of \(S\) of size \(n^{2+o(1)}\). Writing \(b(w)\) for the number of selected \(\mathbf y\) at this \(w\), we obtain \(\sum_w b(w)^2\ge n^{2r+2-o(1)}\).

For each fixed \((w,q)\), we must have \(\Sigma_r(\mathbf y)\equiv w\pmod q\). Fix \(r-1\) coordinates; the last has at most \(3n^{\eta+\kappa}\) choices by the actual \(q\)-purge. Equal-prime pairs total at most \(n^{r-1+\eta+\kappa}\sum_w b(w)\le n^{2r+1+\eta+\kappa+o(1)}\), negligible. Thus there are \(n^{2r+2-o(1)}\) distinct **actual** ordered solutions
\[
 \Sigma_r(\mathbf y_1)+f(v_1)-f(u_1)
   =\Sigma_r(\mathbf y_2)+f(v_2)-f(u_2),
 \quad q_i\mid v_i-u_i,\quad q_1\ne q_2,\quad f(v_i)\ne f(u_i).
\]
Their images as ordered physical solutions are injective because each shore determines \(w\) and its ordered \(\mathbf y\) and the deduplication fixed an actual lift. At most \(O_r(n^{r+2})\) are permutation-diagonal after transposing the negative chord endpoints. The proper lower is therefore \(n^{4-o(1)}\) true six-root and \(n^{6-o(1)}\) true eight-root relations of this type. Here *proper* means not a permutation diagonal, not all coordinates pairwise distinct. The result neither gives a uniform saving for these marked classes nor shows that a fifth-scale excess \(n^{5+\delta}\) supplies a near-six lowfold core. In particular, the quotient Gram controls identical normalized labels, not arbitrary cancellations of physical differences \(q_i s_i\).
