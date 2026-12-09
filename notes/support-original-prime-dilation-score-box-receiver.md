# Prime dilations pay genuine cubic values in proper integer score boxes

**Unrestricted scalar cubic eighth moment OPEN.** A prime-dilation count, after a different degree-three residue screen at each prime, bounds the number of actual cubic values in an arbitrary *unbalanced* proper integer progression of rank \(r\). At rank two the exponent is \(2/5\), giving a literal cubic receiver up to volume \(n^{5/2-\epsilon}\). This is not a bound for a box of generic volume \(n^{3-\delta}\) with small \(\delta\), nor a claim that a general excess supplies a bounded-rank box.

## 1. The actual statement

Let \(f(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\) be fixed with \(a\ne0\), and let
\[
 \mathcal Q=v_0+\sum_{i=1}^r d_i[0,L_i-1]
\]
be a proper integer progression, meaning that its original tuple-to-integer map is injective. Assume \(|d_i|L_i,M\le Z^C\) for a scale parameter \(Z\ge2\), fixed \(C\), and let \(\mathcal A\subset[-M,M]\cap\mathbb Z\) be any roots with \(f(x)\in\mathcal Q\). Set \(N=|\mathcal A|\), \(V=\prod_i L_i\). For every \(P\ge2\) of polynomial height the bound is
\[
 N\ll_{f,C,\epsilon} 2^{O(r)} Z^\epsilon
       \left(\prod_{i=1}^r \min(L_i,2P+1)
                            + \sqrt{V/P}\right).              \tag{1}
\]
In particular with \(P=\max(2,V^{1/(2r+1)})\),
\[
                N\ll_{f,C,\epsilon} C_0^r Z^\epsilon
                                       V^{r/(2r+1)}.          \tag{2}
\]
The statement makes sense even for growing \(r=o(\log Z)\) when \(V,P\) have polynomial height; in that case \(C_0^r\) is subpower. Singleton directions may be omitted. A fixed \(P\) below the prime counting range is trivial in (1) by choosing a bounded available prime range and absorbing its fixed dilation factor into \(C_0^r\).

The indirect use of dilating an inner box is inspired by [Shkredov–Solymosi, arXiv:2005.11559, Lemma 8 and Theorem 10](https://arxiv.org/pdf/2005.11559#page=6). Their power-value incidence bound invokes a uniform-points conjecture, which is not used here. The new unconditional arithmetic in this setting is the root/score residue screen and a two-root quadratic norm readout of the actual multiplier. We do not use a claimed \(|I_\ell|=|I|/\ell+O(1)\) for sparse power multipliers. In the contemporaneous [Hexagon 2612.00882v1 PDF, Proposition 5.2 and Theorems 5.3, 5.6](https://hexagonmath.org/pdf/2612.00882v1#page=14), the integer GAP application of this outer box construction concerns **squares**, under its stated input (6); the cube theorem is for **rational APs with cube roots in a bounded-degree number field**, using a three-hit genus-four construction and yielding \(O_d(N^{3/5})\). Neither is this finite-height integer receiver for all translated cubics. Their treatment of sparse power multipliers is separate from our plain prime bank and its actual fixed-pair two-hit norm bound.

## 2. Real primes, physical-root residue pruning, and the collision

It suffices to assume \(f\) injective on the input, at a factor at most three, since one can select one true root per equal integer score. Take all primes \(p\in[P,2P]\) not dividing \(a\). At each \(p\), for each class \(b_0\bmod p\) of **score** \(f(x)\), retain all true roots in just one raw residue class \(x\bmod p\), whichever holds the largest actual count. Since the cubic has at most three preimage residues over the prime field, the retained set \(A_p\) has at least \(N/3\) actual roots. For two roots of this same \(A_p\),
\[
              p\mid f(x)-f(y)\quad\Longrightarrow\quad p\mid x-y .
 \tag{3}
\]
This is not global single-root injectivity, and in fact \(p\) may be far smaller than \(N\). It permits all physical roots in the chosen raw residue. The pruning is redone for each prime before any comparison, and no new weights or old prime marks are claimed to survive.

Take the actual inner box
\[
 \mathcal U=\sum_i d_i[0,\lfloor(L_i-1)/(2P)\rfloor].
\]
Every \(\mathcal U\) parameter tuple is distinct by properness, and \(f(x)+p\,u\) lies in the single enclosing box \(v_0+\sum_i d_i[0,2(L_i-1)]\), which has cardinality at most \(2^r V\). No additional factor for small sides is needed: if \(L_i<2P\) that side of \(\mathcal U\) is a singleton, but the source roots in all these small-sided slices are counted together. Let \(r(p,w)=\#\{(x,u)\in A_p\times\mathcal U:f(x)+p\,u=w\}\). Then \(\sum r\ge |\mathcal P|N|\mathcal U|/3\).

Compare two terms in a genuine \(r(p,w)^2\). If \(u=u'\), injectivity gives \(x=y\), producing at most \(|\mathcal P|N|\mathcal U|\) diagonal terms. Otherwise \(D=u'-u\ne0\) and \(f(x)-f(y)=pD\). By (3), \(x-y=p k\) for an actual nonzero integer \(k\), and
\[
 k\mid D,\qquad a(x^2+xy+y^2)+b(x+y)+c=D/k .
\]
Fixing \(u,u'\), enumerate only the divisor-many \(k\). On putting \(X=3ax+b,Y=3ay+b\) the last equation becomes
\[
 X^2+XY+Y^2=9aD/k-9ac+3b^2 .
\]
This is the positive-definite Eisenstein norm. Its right side is nonzero at a retained off-diagonal solution: zero would give \(x=y\). The number of representations of any positive integer \(m\) is \(O(\tau(m)^2)\), for instance by unique factorization in the fixed Eisenstein integer ring, assigning conjugate factors; a constant number of units does not affect the estimate. The right side has polynomial height in \(Z\), so this gives only \(Z^{o(1)}\) actual pairs. Each recovers its unique \(p=(x-y)/k\). Thus the off-diagonal count is \(Z^{o(1)}|\mathcal U|^2\) **over the entire prime bank**, not per prime. This proof works for the entire fixed nonpure cubic family; replacing (3) by “the cubic is a permutation” would be unnecessary and false in general.

Cauchy–Schwarz therefore gives
\[
 (|\mathcal P|N|\mathcal U|)^2
  \ll |\mathcal P|\,2^rV
        \left(|\mathcal P|N|\mathcal U|+Z^{o(1)}|\mathcal U|^2\right).
\]
Use \(V/|\mathcal U|\le\prod_i\min(L_i,2P+1)\) and \(|\mathcal P|\gg P/\log P\), and absorb the log and fixed coefficient heights in \(Z^\epsilon\). This proves (1). The choice in (2) optimizes the uniform upper \(C^r P^r\) for the first term. For strongly unbalanced shapes (1) can be better, without paying a separate multiplicity for each frozen coordinate.

## 3. Original near-unit application and precise remaining gap

On the genuinely supplied [literal integer near-unit score boxes](support-original-integer-score-bohr-dual.md), one box contains \(n^{1-o(1)}\) true original roots, of volume \(V\le n^{3-\delta+o(1)}\), with polynomially bounded steps. Their true same-circle contribution survives on \(\Omega'\), because the actual boxes and real phase tests have matched integer directions. When its effective rank \(r\) is fixed, (2) contradicts this if \(3-\delta<2+1/r\) by a fixed margin. Thus a **rank-two** box is paid for any fixed \(\delta>1/2\), and the absolute rank-two volume scope \(n^{2+1/2-\epsilon}\) strengthens the small-\(\delta_0\) scope of the earlier [rational-window integer score receiver](rank-two-integer-cubic-score-progression.md). This does not improve abrupt-window bounds beyond this exact integer box problem. At a growing rank the \(1/r\) gain may be subpower. A shape-adaptive explicit criterion for the box is that there exists \(P\) with \(\prod_i\min(L_i,2P+1)\le n^{1-\omega}\) and \(V/P\le n^{2-\omega}\) for some fixed \(\omega>0\). This strips short-axis contributions without an additional enumeration in the off-diagonal term.

For a more direct comparison, let \(L_{\max}\) be the longest side and \(S=V/L_{\max}\). If \(P_0=(V/S^2)^{1/3}\ge2\), then \(P_0\le L_{\max}\) and \(\prod_i\min(L_i,2P_0+1)\ll P_0S\). Thus
\[
                 N\ll 2^{O(r)} Z^\epsilon V^{1/3}S^{1/3},   \tag{4}
\]
in place of the ordinary AP slicing bound \(Z^{o(1)}V^{1/3}S^{2/3}\). At rank two, writing the shorter side as \(S=V^\beta\), \(0\le\beta\le 1/2\), (2) and (4) combine into exponent
\(\min(2/5,(1+\beta)/3)\); if \(P_0<2\) near the balanced endpoint, (2) alone supplies the same minimum. This strictly improves slicing's \((1+2\beta)/3\) for every fixed \(\beta>0\), with no fixed gain asserted at \(\beta=o(1)\). In arbitrary rank, (2) by itself beats the slicing estimate if \(L_{\max}<V^{3(r+1)/(2(2r+1))}\) by a fixed exponent. For the genuinely supplied near-unit boxes of volume \(V\le n^{3-\delta+o(1)}\), (4) improves the paid one-dominant-axis range to \(S\le n^{\delta-\omega}\) for any fixed positive margin \(\omega\). If \(P_0<2\) in this last regime then \(V=O(S^2)\); the elementary binary divisor bound \(n^{2-o(1)}\le V\) in the supplied rich box excludes that for \(0<\delta<1\). The previous direct slicing payment only needed \(S\le n^{\delta/2-\omega}\).

One cannot create a free second independent bank by changing the translation to \(f(x)+p\,u+q\,v\): equality no longer makes the actual raw difference divisible by either named prime. Nor can we use the larger variable inner boxes \(\{u:p u\in 2\mathcal Q\}\) while retaining the fixed-pair count \(|\mathcal U|^2\); their pair menus vary with \(p\). These are actual budget interfaces. No theorem that the supplied hard branch has sufficiently small effective rank or satisfies the displayed adaptive criterion is claimed.

[Regression](../experiments/original_prime_dilation_integer_score_box.py) checks the independent physical masks, actual diagonal and bank-wide off-diagonal reconstruction on pure/nonpure data, as well as one genuine example where using an unscreened cohort violates (3).
