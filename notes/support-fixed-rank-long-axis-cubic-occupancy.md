# Long-axis cubic occupancy for every fixed-rank integer score progression

**Unrestricted cubic eighth moment OPEN.** This is a uniform improvement on boxes with a genuinely long axis, including all sufficiently unbalanced rank-two boxes. It complements, but does not replace, [the old small-volume rank-two theorem](https://github.com/Su-long-ai/math/blob/74c15455/notes/rank-two-integer-cubic-score-progression.md) on almost balanced boxes. The [main large-square fibre sieve](https://github.com/Su-long-ai/math/blob/46d1/checkpoints/original-fixed-rank-large-square-fibre-sieve.md) averages over big primes. Here we group by the exact local conductor of an individual long stride and pay deficient fibres by *rank reduction*, so there is no prime average or typical-prime condition.

Fix an integral polynomial \(P\) of degree three and a fixed \(r\). Let
\[
 {\cal P}=s_0+\sum_{i=1}^{r}w_i\{0,\ldots,H_i-1\},\qquad
 V=\prod_i H_i,\quad \ell=\max_i H_i,\quad S=V/\ell .
\]
Discard zero strides and unit sides; lengths and rank below refer to the remaining presentation. The progression need not be proper, and all periods and its center may be arbitrarily large integers. Then
\[
 \boxed{\quad \#\{x\in[-M,M]\cap\mathbb Z:P(x)\in{\cal P}\}
       \ll_{P,r,\epsilon} M^\epsilon \big(S+V^{1/3}\big).\quad}             \tag{1}
\]
Write \(L=M^{o(1)}\) for repeated uses with arbitrarily small fixed losses. All subsequent arithmetic quantities retain polynomial height. The theorem concerns true roots; it is not a density claim about all integers in a progression.

## 1. Normalizations that preserve the same roots

If \(V\ge M^3\), (1) is immediate. Otherwise preserve one chosen physical coefficient vector \(z(x)\) for every true retained \(x\). The equations \(s_0+\sum_i w_i z_i(x)=P(x)\) are a consistent integral linear system in at most \(r+1\) unknowns with entries and right sides of polynomial height. Fix a nonzero pivot minor, reduce the free coordinates of the original integral solution modulo the absolute pivot determinant, and recover the pivot variables by Cramer. This gives an integer particular solution of polynomial height. Adjusting the free variables by multiples of the pivot determinant gives polynomial-height integral directions spanning the rational kernel. A grid of fixed size depending only on \(r\) finds a polynomial-height solution away from all the finitely many hyperplanes that make an active stride zero: the original solution shows that none is identically forced. In particular one can keep a nonzero stride on the same selected longest axis. This step imposes no properness condition.

For \(P(X)=aX^3+bX^2+cX+d\), the true substitution \(u=3a X+b\) gives \(f(u)=27a^2P(X)+9abc-2b^3-27a^2d\), with \(f(u)=u^3+\kappa u\), \(\kappa=3(3ac-b^2)\). This changes the score presentation by a fixed integral affine transformation and neither alters its lengths nor creates new free roots. It suffices to consider \(f\) on a positive dyadic raw shell \([N,2N]\) above a fixed \(\kappa\)-dependent threshold, using sign reflection and summing the eventual logarithmically many shells. There \(|f'|\gg_\kappa N^2\). A bounded range of exceptional raw roots is harmless. The proof works for pure \(f=X^3\) and every fixed nonpure \(\kappa\) separately, with the same final power.

## 2. The actual one-row inverse, before averaging

Let \(q=|w_r|>0\) on the longest axis and write \(c=s_0+\sum_{i<r}w_i z_i\) for the initial score in one coefficient row. The scores in that row satisfy \(f(x)\equiv c\bmod q\). An enclosing real interval has width \(O(q\ell)\), so within the actual shell the raw span is \(O_\kappa(\min(N,q\ell/N^2))\).

* **Pure.** Put \(d(c)=\gcd(q,c)\). For \(p^e\parallel q\), if \(v_p(c)=3a<e\), every solution has \(v_p(x)=a\); the resulting unit cube congruence has at most three classes, giving raw pitch \(p^{e-2a}\). If \(v_p(c)<e\) is not divisible by three there is no solution. If \(p^e\mid c\), one has \(p^{\lceil e/3\rceil}\mid x\). The CRT cover therefore has at most \(L\) raw classes of a common pitch at least \(q/d(c)^{2/3}\).

* **Nonpure.** Put \(\Delta(c)=-4\kappa^3-27c^2\) and \(d(c)=\gcd(q,\Delta(c))\), with \(\gcd(q,0)=q\). At \(p^e\parallel q\), let \(\alpha_i\) be the three roots of \(f(X)-c\) in the algebraic closure of \(\mathbb Q_p\); they are integral because the polynomial is monic. For a genuine solution \(x\), take \(\alpha_i\) closest to it in the \(p\)-adic metric, breaking ties consistently. For \(j\ne i\) the ultrametric inequality gives \(v_p(x-\alpha_j)\le v_p(\alpha_i-\alpha_j)\), and if \(\Delta(c)\ne0\) their sum is at most \(\frac12v_p(\Delta(c))\) since the missing third pair also has nonnegative valuation. Thus
  \(v_p(x-\alpha_i)\ge e-\frac12v_p(\Delta(c))\).
  Independently put \(\beta_j=x-\alpha_j\). The identity
  \((\sum\beta_j)^2-3\sum_{j<k}\beta_j\beta_k=-3\kappa\)
  shows that some \(\beta_j\) has valuation \(\le\frac12v_p(3\kappa)\). The sum of all three valuations is at least \(e\); hence \(v_p(x-\alpha_i)\ge e/2-\frac14v_p(3\kappa)\). This applies also to repeated polynomial roots. Combine the two bounds to find
  \[
  v_p(x-\alpha_i)\ge e-\tfrac12\min(e,v_p(\Delta(c)))-O(v_p(3\kappa)).
  \]
  Two integer roots assigned to the same \(\alpha_i\) thus have difference divisible by the corresponding pitch power (round up nonnegative exponents). The losses involve only finitely many fixed \(p\mid3\kappa\) and bounded exponents. The CRT cover has \(L\) classes of pitch \(\gg_\kappa q/\sqrt{d(c)}\).

Consequently the true occupancy of any actual row is
\[
              \ll L\left(1+d(c)^\theta\min(N/q,\ell/N^2)\right),
 \quad \theta=2/3\ \text{(pure)},\quad \theta=1/2\ \text{(nonpure)}.       \tag{2}
\]
For rank one without using how \(d(c)\) is distributed, the ubiquitous root pitch \(\gg q^{1/3}\) (choose the closest of three roots) together with the cubic real inverse interval bound \(O_{f}((q\ell)^{1/3})\) gives \(L\ell^{1/3}\). On each connected component of a real inverse interval, take four equally spaced points and use the third finite difference to obtain that bound; there are only \(O_f(1)\) such components. Rank zero contains only \(O_f(1)\) roots.

## 3. Group all short coefficient rows by the exact conductor

We prove (1) by induction on the rank. Assign each counted true root in the shell just one actual coefficient vector. Group its row by the exact integer \(d=d(c)\mid q\). There are \(L\) choices. In the pure case use the single congruence \(c\equiv0\bmod d\). In the nonpure case \(\Delta(c)\equiv0\bmod d\) is contained in \(L\) classes modulo a divisor \(d'\mid d\) with \(d'\gg_\kappa d\). To verify this, at \(p\nmid6\kappa\) every root of the fixed binary quadratic \(-27c^2-4\kappa^3\) modulo \(p\) is simple. At a fixed bad prime, once the exponent exceeds \(v_p(4\kappa^3)\), a solution fixes \(v_p(c)\) via equality of the two term valuations. Its derivative then has bounded valuation, and the first divided difference on each sufficiently small fixed \(p\)-adic residue class has that valuation. This yields \(O_\kappa(1)\) classes at pitch \(p^{e-O_\kappa(1)}\). Bounded exponents can use pitch 1. CRT proves the claim, also allowing a different divisor pitch per class if desired. Every group below retains its true \(\Delta(c)\equiv0\bmod d\), not all extraneous points in these cover classes.

Fix such a group. Regard its actual occupied row vectors as points in the \((r-1)\)-dimensional short coefficient box of volume \(S\).
1. If its affine span is full, the underlying congruence kernel has determinant \(d'/\gcd(d',w_1,\ldots,w_{r-1})\), with \(d'=d\) in the pure case. The number of occupied rows is at most \(O_r(S\gcd(d',w_1,\ldots,w_{r-1})/d')\). Indeed take \(r-1\) independent differences of actual row points and span their sublattice \(\Lambda'\). Its fundamental cell lies in a fixed enlargement of the short box. For each coset of \(\Lambda'\) the disjoint translates of that cell give at most \(O_r(S/\det\Lambda')\) points; multiply by the index in the congruence kernel. This full-span counting step is valid on a subset of the fibre, just as in the main [large-square fibre argument](https://github.com/Su-long-ai/math/blob/46d1/checkpoints/original-fixed-rank-large-square-fibre-sieve.md).
2. If the group has affine dimension \(k<r-1\), fix one actual row origin. The row differences span a rational linear space \(U\) of dimension \(k\). In the lattice \(\Gamma=U\cap\mathbb Z^{r-1}\) use the symmetric convex body \(K=U\cap\prod_{i<r}[-H_i,H_i]\) with successive minima \(\lambda_1\le\cdots\le\lambda_k\le1\). There is an integral basis \(b_i\in C_k\lambda_iK\): take independent \(a_i\in\lambda_iK\), use the saturated lattice in each successive span, and at step \(i\) take a generator of its cyclic quotient by the preceding lattice, reducing its coefficients relative to \(a_i/m_i\) along the preceding basis into \([-1/2,1/2]\). This has the required norm by induction and \(\lambda_i\) increasing. The coordinate of a point of \(K\) along \(b_i\) is \(O_k(1/\lambda_i)\) by Cramer's determinant and Minkowski's second theorem. For the determinant bound, the crosspolytope of \(k\) vectors in \(K\) belongs to \(K\), so the determinant is bounded by \(O_k(\operatorname{vol}K)\) after each basis vector is normalized by its own \(\lambda_j\). Conversely the independent \(a_i\) generate an inner integer box with coefficient ranges \(|m_i|\le\lfloor1/(k\lambda_i)\rfloor\) in \(K\), so \(\prod\lambda_i^{-1}\ll_k\#(K\cap\Gamma)\ll_r S\). Thus an integer rank-\(k\) progression of coefficient volume \(O_r(S)\) encloses all actual rows of this group. Apply the original short-axis linear form and append the unchanged true long axis of length \(\ell\). The resulting score progression has lower rank, volume \(O_r(V)\), and longest side at least \(\ell\). Zero new strides can be omitted. The inductive cap on this entire group's actual roots is \(L(S+V^{1/3})\), even though membership in the smaller progression is only a cover. The case \(k=0\) is one original long row.

It remains to sum all full-rank groups without multiplying by a side aspect ratio. Set
\[
 g_0=\gcd(q,w_1,\ldots,w_{r-1},s_0)\quad\text{(pure)},\qquad
 g_0=\gcd(q,w_1,\ldots,w_{r-1},\Delta(s_0))\quad\text{(nonpure)}.
\]
On a nonempty group the true congruence implies \(\gcd(d',w_1,\ldots,w_{r-1})\mid g_0\). For each full-span group the fixed \(d^\theta\)-weighted number of rows is therefore \(\ll_{r,\kappa} S g_0^\theta\): if \(g=\gcd(d',w_1,\ldots,w_{r-1})\), use \(d'\gg_\kappa d\), \(g\le d'\), and \(d^\theta g/d'\ll_\kappa g^\theta\). Each occupied row is in a unique exact-\(d\) group and can be assigned once to a congruence cover member if they overlap. The sum of the constant terms is \(O(S)\). The divisor count and (2) give
\[
                 m_{\rm full}\ll L\{S+(V/N^2)g_0^\theta\}.              \tag{3}
\]
On the same roots every score is also congruent to \(s_0\bmod g_0\). By §2's one-row raw pitch, in the pure case \(m_{\rm full}\ll L(1+N/g_0^{1/3})\), and in the nonpure case \(m_{\rm full}\ll L(1+N/\sqrt{g_0})\). In the pure case the minimum of this reciprocal term and \((V/N^2)g_0^{2/3}\) is at most \(V^{1/3}\). In the nonpure case their minimum is at most \(\sqrt{V/N}\); taking also the trivial shell bound \(O(N)\) gives at most \(V^{1/3}\). This proves (1) for the full groups. There are only \(L\) deficient groups; fixed \(r\) allows all repeated divisor losses to be absorbed in \(L\) on induction. No coefficient-independence at unbounded \(r\) is asserted.

## 4. Actual original-circle consequences and remaining rank-two window

At critical \(M\asymp n^2\), \(V\le n^{2+\varkappa}\), the explicit rank-two root count for short side \(s=n^\beta\) is
\[
                       L(n^\beta+n^{(2+\varkappa)/3}).
\]
Thus every box with \(\beta<1\) and \(\varkappa<1\), both with fixed margins, contains power-fewer than \(n\) true cubic scores. At fixed volume exponents this is the unbalance range where the long side exceeds \(n^{1+\varkappa}\) by a power, or where the side exponents differ by more than \(\varkappa\). If both sides are at least \(n^{1-o(1)}\), (1) alone does not save a power, irrespective of whether they are exactly equal. The old rank-two theorem has its own uniform small-\(\varkappa\) coverage of this residual band; we do not claim an explicit larger small-volume range for the genuinely balanced problem. At higher fixed ranks the same cap is effective whenever the entire short-side product \(V/\ell\) is below \(n\) by a power.

There are two different original-weight transfers.

**True positive spectral dyad, any dominant amplitude with the hereditary normalization.** In the [original shifted overlap proof](https://github.com/Su-long-ai/math/blob/aec59c882016f95dfc1dedd7ba61e5a5313162a5/checkpoints/original-positive-dyad-excess-and-physical-walk-flattening.md) take \(X={\cal P}-{\cal P}\), \(Y={\cal P}\). For every \(d\in{\cal P}\) the overlap \(|X\cap(Y-d)|=|{\cal P}|\); \(|X|\ll_r |{\cal P}|\) by a fixed translate cover of its enlarged coefficient box, even for nonproper \({\cal P}\). The enlarged box's actual shifted-root occupancy is bounded by \(K_*=L(S+V^{1/3})\). If \(\sigma=(1+\gamma)/4\) and \(T_8(B)\le T(|B|/n)^{5+\gamma}\) as there, then \(\sum_u(T_8(B_u(X))/T)^{1/4}\le |X|(K_*/n)^\sigma\), and likewise for \(Y\). The same original band and the same positive dyad measure therefore satisfy
\[
                           P({\cal P})\ll L(K_*/n)^\sigma .
\]
A supplied finite menu with the sum of these costs \(o(1)\) can be deleted before positive replanting; Jensen still gives a full-order unmarked original octet stock outside it. If a near-full selected \(D'\) already lies inside such a box, fixing one actual root gives the even simpler direct upper \(|D'|\le L n(S+V^{1/3})\). In particular at \(V=n^{3-\delta+o(1)}\) one needs \(\ell\ge n^{2-\delta+\epsilon}\) for this fixed-rank splice to produce a power on both terms. No rank or longest side is claimed to be forced on every unrestricted carrier.

**Absolute original octet pair test, no hereditary assumption.** Write \(Q\) for the unshifted progression image. On the true score values of each shore choose a maximal collection of centers \(c\) for which \(c+Q\) are pairwise disjoint, and assign each true root to one covering \(c+Q-Q\). If a designated actual pair has \(f(x)-f(y)\in s_0+Q\), its two centers differ by an element of \(s_0+Q+2(Q-Q)\). For each fixed center, the other centers' disjoint \(c'+Q\) lie in a single translate of a fixed enlargement of the coefficient box; that enlargement costs \(O_r(|Q|)\) points by a fixed translate cover. Hence the allowed center graph has bounded degrees on both shores. The same argument handles a score sum by reflecting one shore's scores. Each actual cluster \(B\) has \(|B|\le K_*\), and its ordinary fourth moment divisor bound gives \(T_8(B)\ll L |B|^6\). For each cluster pair, the fourth norm of the restricted true two-slot Fourier polynomial, with either of the original signs, is at most the product of the two physical eighth norms by nonnegative coefficient majorization and Hölder. Summing over the bounded-degree center graph by Cauchy gives \(L n\sqrt{K_*}\). Multiplying by the other six actual slots gives the original positive pair-test cost \(L n\sqrt{K_*}T^{3/4}\). If four disjoint pairs have separately supplied boxes, the cost is \(L n^4\prod_{i=1}^4\sqrt{K_{*,i}}\). These absolute whole-octet bounds have their own smaller useful windows; they are not the relative dyad-pruning statement above.

## 5. An audited determinant split in the remaining nearly balanced rank-two range

For comparison, the genuine affine surface with coefficient coordinates is
\[
            X:\quad f(x)=s_0+w_1 i+w_2 j .
\]
All its points here are actual score-box points, in raw/coordinate sizes \(N,s,\ell\), and \(w_1w_2\ne0\). With polynomially growing \(s,\ell\), [Browning–Verzobio, *Counting integer points on affine surfaces with a side condition*, Discrete Analysis 2025:12, Thm. 1.1 and Eq. (5)](https://arxiv.org/pdf/2408.11453#page=2) at side modulus 1 and chosen leading monomial \(x^3\) gives \(L K\) auxiliary curves of bounded degree and a separate set of \(L K^2\) possibly isolated points, where
\[
                     K=\exp\sqrt{\log s\log\ell/3}.
\]
The raw scale cancels from this expression for \(K\); omitting the \(K^2\) term would be incorrect.

There is an efficient actual count on each such bounded-degree curve \(C\subset X\), besides (1). If \(x\) is constant it contributes one distinct raw score. Otherwise choose an integer \(b\) from a bounded list so that \(z=i+bj\) does not cancel the larger pole order of \(i,j\) at any infinity place of the normalization, and \(bw_1\ne w_2\). Each infinity place excludes at most one number (exclude zero as well), and their number is bounded by the degree. The coordinates \(i,j\) are recovered algebraically and uniquely from \(x,z\) by the two linear equations, so the plane image is birational. At each pole of \(x\), the cubic identity shows \(\max(\operatorname{pole} i,\operatorname{pole} j)\ge3\operatorname{pole} x\). Thus the degree of the rational function \(z\) is at least three, in fact at least three times the degree of \(x\). The plane polynomial of the image consequently has an \(x\)-degree of at least three. The [affine rectangular estimate (3) in Browning–Heath-Brown, arXiv:math/0506497v1, PDF p. 2](https://arxiv.org/pdf/math/0506497v1#page=2) bounds its true integral \((x,z)\) points by \(L\ell^{1/3}\): the box for \(z\) has width \(O(\ell)\), while its Newton maximum is at least \(P_x^3\). A nongeometric rational component is handled by boundedly many intersections of its conjugates. Therefore on the two actual side sizes \(s=n^\beta,\ell=n^\lambda\), this method gives
\[
         \ll L\Big(n^{\sqrt{\beta\lambda/3}+\lambda/3}
                    +n^{2\sqrt{\beta\lambda/3}}\Big). 
\]
At \(\beta=\lambda=1\) the curve term saves a power (\(1/\sqrt3+1/3<1\)), but the isolated term does not. A separately supplied primitive linear side congruence in the *same* coefficient pair at modulus \(q_0=n^a\) would replace \(\sqrt{\beta\lambda/3}\) by \(\max\{0,\sqrt{\beta\lambda/3}(1-a/(2\lambda))\}\) when the side polynomial really uses the long coordinate and obeys the theorem's constant-unit condition. In particular in the balanced case at \(s,\ell=n^{1+\varkappa/2+o(1)}\), a side modulus exponent \(a>2+\varkappa-\sqrt3\) with fixed slack would suffice for \(\varkappa<1\). No such side modulus is known for all actual points. The previous large-square sieve on ordinary gaps is not a whole-carrier side condition of this kind. The genuine long-axis proof in §§1–3 does not use this conditional determinant line.

[Exact finite regression](../experiments/support_fixed_rank_long_axis_cubic_checks.js) checks 288 prime-power/coefficient cases (294152 actual residues), including the fixed bad primes, 252 discriminant congruence covers, 46 full-rank and 42 deficient exact coefficient groups, and all score/row memberships counted in the fixture boxes, all with nonproper presentations allowed. Constants and induction of (1) come from the proof, not from the fixture cases.
