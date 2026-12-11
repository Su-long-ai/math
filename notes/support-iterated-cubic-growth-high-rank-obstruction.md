# Iterated actual cubic growth and a high-rank Sidon obstruction to an AP-only argument

**Fixed-fold superquadratic growth remains open in this check.** Here \(B=f(A)\) is the distinct score set of \(n\) true distinct roots for a fixed integral cubic, with polynomial height \(M\le n^C\). The first theorem is genuine for every such cubic, but its number of summands grows. The second construction is an **abstract integer score model, not a set of cubic values**. It isolates exactly what the current arbitrary-step progression receivers do not rule out.

## 1. Unconditional iterated growth once the number of summands is large enough

Put \(N=\log n\) and \(U=\log k\). For any fixed \(0<\lambda<5/4\), there exists \(c=c(f,C,\lambda)>0\) such that for sufficiently large \(n\),
\[
 \frac{N}{(\log N)^{5/4-\lambda}}\le U\le N
 \qquad\Longrightarrow\qquad
 \log|kB|\ge 2N+cN^{1/5}U^{4/5}.
\]
For example \(k=\lceil n^\eta\rceil\) for a fixed \(0<\eta<1\) gives
\(|kB|\ge n^{2+c\eta^{4/5}}\), a gain over the ordinary \(2+\eta-o(1)\) padding bound for sufficiently small \(\eta\). Also for any \(0<a<1/4\) one may use \(k=\lceil\exp(N/(\log N)^{5a})\rceil=n^{o(1)}\) and obtain \(|kB|\ge n^2\exp(cN/(\log N)^{4a})\). The latter factor grows faster than \(k\), so it is not just linear growth of \(2B\). Neither case gives a fixed \(k\) or removes the height condition.

**The genuine root-count ingredient, with its dimension tracked.** For an integer proper GAP \(P\) of rank \(d>0\) and coefficient volume \(V\), suppose its translate contains \(u\) different actual cubic scores. The [physical quotient argument](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) gives
\[
              u^2 J\ll 6^d V \exp(C_1N/\log N)\log J
\]
at auxiliary scale \(J=\lfloor(u/C_2)^{1/d}/4\rfloor\), provided this is large. All constants other than \(6^d\) are independent of the rank. To recall why: choose a real root and a coordinate vector per actual score; for each \(\ell\asymp J\), partition by coordinate residues modulo \(\ell\), then by at most three raw cubic residue preimages. With \(F=\prod\min(H_i,2J)\le u/C_2\) this gives \(\gg u^2/F\) ordered distinct physical pairs in equal raw residue. The divided score differences all lie in the common coordinate box of size \(D=\prod_i(1+2\lfloor(H_i-1)/J\rfloor)\), with \(F D\le6^d V\). The nonzero fixed divided score has at most \(\exp(C_1 N/\log N)\) real solutions over the entire auxiliary prime bank by the integer gap factorization and the Eisenstein norm divisor bound. There are \(\gg J/\log J\) actual auxiliary primes. The displayed explicit divisor factor uses polynomial height and the maximal-order upper bound for divisors. It is not claimed for arbitrarily large input height relative to \(n\).

**A dyadic small-doubling intermediate set before asking for rank.** Write \(G=N^{1/5}U^{4/5}\), assume \(|kB|\le\exp(2N+cG)\), and choose \(c\) below a small fixed constant. The ordinary binary cubic divisor estimate gives \(|2B|\ge \exp(2N-C_3N/\log N)\), using all but the one exceptional centered binary level and allowing the bounded score multiplicity. Along \(2B,4B,\ldots,2^{\lfloor\log_2 k\rfloor}B\), telescoping finds an actual \(C'=mB\) with \(m\le k/2\) and \(K=|2C'|/|C'|\) such that \(\log K\ll c(N/U)^{1/5}\). Here \(N/\log N=o(G)\) from the stated lower range for \(U\).

Apply [Sanders, Theorem 11.3, torsion-free case](https://msp.org/apde/2012/5-3/apde-v5-n3-p05-p.pdf#page=24) to \(C'\) with itself. There is a proper symmetric progression \(P\subset2C'-2C'\) with
\[
 d\ll(1+\log K)^4,\qquad
 |P|\ge |C'|\exp[-O((1+\log K)^4\log(2+\log K))].
\]
Choose one actual score \(b_*\in B\). Since \(B+(m-1)b_*\subset C'\), \(|B-P|\le |3C'-2C'|\le K^5|C'|\) by Plünnecke. The \(|B||P|\) literal pairs in \(B\times P\) then put at least
\[
 u\ge |B|\exp[-O((1+\log K)^4\log(2+\log K))]
\]
different **original score labels** in one translate of \(P\). No Freiman isomorphism of the cubic roots is assumed. Its volume satisfies \(V=|P|\le K^4|C'|\le\exp(2N+cG+o(G))\). The rank-zero case cannot contain this many genuine scores.

Here \(d=O(1+c^4(N/U)^{4/5})\) and all losses in \(\log u\) are \(o(G)\). In the above quotient count,
\(\log J\gg N/(1+c^4(N/U)^{4/5})\gg G\), with a constant that can dominate \(c\) by taking \(c\) small. The right side after dividing by \(u^2\) has logarithm at most \(cG+o(G)\): in particular the divisor loss \(O(N/\log N)=o(G)\) and the \(6^d\) cost are negligible. Contradiction. This uses a **growing** number \(\asymp\log k\) of actual doublings; one must not claim its small-doubling scale from only finitely many \(k\).


### Stronger quantitative version via the near-logarithmic Freiman–Ruzsa cover

[**Raghavan, arXiv:2512.11217v2, Theorem 1.4**](https://arxiv.org/pdf/2512.11217) gives an additive-small-doubling cover in any Abelian group with \(F(K)=O(\log(3K)\log\log(3K))\): at most \(e^{F(K)}\) translates of one convex coset progression of dimension at most \(F(K)\) and cardinality at most \(e^{F(K)}|C'|\). This is a **cover**, not a progression asserted to lie in a bounded iterated difference set. The cover is enough here since the same original \(B\) embeds by a physical translation in \(C'=mB\). For \(G=\mathbb Z\) the finite coset subgroup vanishes.

For a possibly nonproper convex progression \(Y\) of rank \(d\), [Tao–Vu, Corollary 4.2 and Theorem 1.6](https://arxiv.org/pdf/math/0701005) yield an ordinary signed-coordinate box covering \(Y\), of rank at most \(d\) and volume at most \(|Y|\exp(O(d^2\log(2d)))\). Indeed first rank-reduce into a proper convex progression whose inner fixed dilation is contained in \(Y\) and whose \(2^{O(d)}\)-dilation contains \(Y\); apply their discrete John's theorem in its lattice to put an inner proper box there, dilated by \(d^{O(d)}\) to contain \(Y\). The outer box is allowed to be nonproper: the quotient receiver above uses one chosen coordinate vector per actual score and only upper bounds on coordinate-bin and divided-box cardinalities. Thus the cover gives, for one true subpopulation,
\[
 u\ge n\exp(-F(K)),\qquad
 V\le |C'|\exp(O(F(K)+d^2\log(2d))),\quad d\le F(K).
\]

Let \(0<\lambda<2\) be fixed, \(N/(\log N)^{2-\lambda}\le U\le N\), and put
\[
 X=N/U,\qquad G_*=\sqrt{\frac{NU}{\log(2+X)}}.
\]
Then the following stronger unconditional bound holds:
\[
                       \log|kB|\ \ge 2N+cG_*.
\]
For if it fails, the same actual dyadic chain furnishes \(\log K\ll cG_*/U=c\sqrt{X/\log(2+X)}\), because \(N/\log N=o(G_*)\). Consequently \(d\ll 1+c\sqrt{X\log(2+X)}\), \(d^2\log(2d)=o(G_*)\), and \(\log J\gg N/(1+c\sqrt{X\log(2+X)})\gg G_*\), with the last constant uniform for \(c\le1\). The divisors, rank and volume losses on the right of the quotient inequality after dividing by \(u^2\) have logarithm at most \(cG_*+o(G_*)\). This is impossible for small fixed \(c\). In particular \(k=\lceil n^\eta\rceil\) gives exponent \(2+c\sqrt{\eta/\log(2+1/\eta)}\). For example \(k=\lceil\exp(N/(\log N)^{2-\lambda})\rceil\) also gives a subpower gain beyond the quadratic size and beyond padding, with extra log-cardinality \(\gg N/((\log N)^{1-\lambda/2}\sqrt{\log\log N})\) for \(0<\lambda<2\).

There is a **truly fixed-fold relative consequence**, not an absolute power: for all such polynomial-height real cubics,
\[
                 \frac{|4B|}{|2B|}\ \ge
                 \exp\!\left(c\frac{\log\log n}{\log\log\log n}\right)
\]
for sufficiently large \(n\). Take \(C'=2B\), which has cardinality at most \(n^2\), and suppose its doubling \(K\) violates the bound. Then \(d\ll c\log N\) and the cover provides \(u\ge n\exp(-O(c\log N))\), \(V\le n^2\exp(\operatorname{polylog} N)\). The quotient receiver has \(\log J\gg N/(c\log N)\), beating the maximal-order divisor cost \(O(N/\log N)\) for small \(c\), again a contradiction. An absolute bound \(n^2\exp(c\log\log n/\log\log\log n)\) follows on inputs already having \(|2B|\ge c_0n^2\), not in general from the binary divisor lower bound alone.

For a genuine heavy two-score fiber \(S\), the same argument can apply after identifying a common real score translate with abundant actual labels: if \(S\) carries at least \(L_0\) ordered true pairs of distinct scores, some fixed real head \(b_0\) has at least \(L_0/n\) different \(b\in B\) with \(b+b_0\in S\) (likewise for directed differences). A cover of a real iterated sumset of \(S\) by few small-dimensional convex progressions then feeds these same real labels into the quotient receiver, by first translating \(S\) into the covering set. Merely having a BSG subset of an abstract score set, or large energy on \(S\) without such a true incidence mass guarantee, is not this hypothesis. For \(u\) close to \(\sqrt{|S|}\), the result constrains truly tiny late doubling; it does not prohibit general \(n^{o(1)}\) doubling losses or establish a positive power at a fixed fold.


### Rank-free near-full receiver

Let \(F(\theta)=\sum_{b\in B}u_b e(b\theta)\) with \(|u_b|=1\), and \(E=\{|F|\ge (1-\epsilon)n\}\) have measure \(\mu\). The identity
\(\sum_{b,b'}|u_b e(b\theta)-u_{b'}e(b'\theta)|^2=2(n^2-|F|^2)\)
and averaging give one fixed genuine \(b_0\), and at least \(n/2\) genuine \(b\)'s, for which \(u_b\overline{u_{b_0}}e((b-b_0)\theta)\) has normalized \(L^2(E)\)-distance at most \(O(\sqrt{\epsilon})\) from \(1\). For \(k\le c_0\epsilon^{-1/2}\), each \(z\in k(B'-b_0)\) has at least one presentation as a product of \(k\) such unit phases. The triangle inequality gives \(|\widehat{1_E}(z)|\ge\mu/2\); the constant product phase may be discarded after taking the absolute value. Bessel therefore gives \(\mu |kB'|\le4\). Applying the improved growing-fold bound to the same real \(B'\), with \(U=\log k\) in its proved range, shows
\[
       \mu\ll n^{-2}\exp\!\left[-c\sqrt{\frac{(\log n)U}{\log(2+(\log n)/U)}}\right].
\]
For \(\epsilon=n^{-\beta}\) and small fixed \(\beta>0\), the saving beyond \(n^{-2}\) is \(n^{-c\sqrt{\beta/\log(2+1/\beta)}}\). The argument also reaches the stated growing-fold subpower regime and does not require a fixed-rank host. This is not an \(n^{-3}\) bound for the near-full measure.

Among the closest published alternatives, [Growth in Sumsets of Higher Convex Functions, Theorems 1.2–1.3](https://doi.org/10.1007/s00493-023-00035-6) obtain higher-convex growth either assuming small genuine **raw** tripling, or after applying \(f\) to a larger raw set containing additional controlled translates; the latter outputs are not \(kB\) here. [Elsholtz–Wurzinger](https://doi.org/10.1093/qmath/haae044) give stringent upper bounds for an actual Cartesian sum \(X+Y\) lying all inside the set of powers, an additional rectangle condition in \(B\) not supplied by a Sidon-type high-fold score obstruction.

## 2. High rank: an abstract model simultaneously defeating the AP and fixed-rank interfaces

Fix a fold budget \(k_0\ge4\) independently of size. Let \(q\) be odd prime, \(r\) grow, \(q\asymp2^r\), and \(n=q^r\). In the integer coordinate cube \([0,q-1]^{2r}\) put
\[
  \mathcal G=\{(\mathbf x,\mathbf{x^2}): x\in\mathbb F_{q^r}\},
\]
where coordinates are in a fixed \(\mathbb F_q\)-basis and lifted to their standard integer residues. Two equal **integer coordinate pair sums** give equal field sums and equal field sums of squares after reduction; as the characteristic is odd these give equal products, hence the same unordered pair. Thus \(\mathcal G\) is Sidon before projecting, including repeated summands. The ordered nonzero coordinate differences are likewise unique, since \(x-y=u\ne0\) and \(x^2-y^2\) recover \(x+y\). All fixed sums and differences up to \(k_0\) folds lie in a coefficient box \(\mathcal D=[-k_0 q,k_0 q]^{2r}\cap\mathbb Z^{2r}\) of volume \(n^{2+o(1)}\).

Choose the \(2r\) integer strides independently uniformly in \([1,\lfloor n^{11/2}\rfloor]\). The resulting integer linear map \(\phi\) is injective on \(\mathcal D\) with probability \(1-o(1)\): the difference box has \(n^{2+o(1)}\) vectors and each nonzero relation costs at most \(n^{-11/2}\). The score height is \(n^{11/2+o(1)}<n^6\). Let \(X=\phi(\mathcal G)\). Then \(X\) is Sidon and \(|kX|=n^{2+o(1)}\) for each fixed \(2\le k\le k_0\).

In this same model, with positive probability **every** integer AP of length at most \(n^3\) meets \(\phi(\mathcal D)\) in only \(n^{o(1)}\) names. Restrict to APs with at least two points of intersection; start at their first actual hit and bound the step by twice the score height. Extend to length \(\lfloor n^3\rfloor\). The number of resulting templates is \(n^{11+o(1)}\). For \(a\) linearly independent source vectors, specifying their scalar labels has probability at most \(n^{-11a/2}\) by an invertible minor. Each AP offers at most \(n^{3a}\) choices of scalar labels; the number of source tuples is at most \(n^{(2+o(1))a}\). Union over APs and tuples costs at most \(n^{11-a/2+o(1)}\), so fix, for example, \(a=40\). The source preimages for each AP then have linear rank below \(a\). An injective coordinate projection bounds their number by \(O_{k_0}(q^{a-1})=n^{o(1)}\). For APs longer than \(n^3\), the ordinary single- and two-score bounds \(W^{1/3}\) and \(n+W^{2/3}\) already exceed the whole \(n\)-score and \(n^2\)-pair stocks. This matches the black-box sizes of the [actual arbitrary-period score AP receiver](https://github.com/Su-long-ai/math/blob/aa6a42597652a3a25c9b022f385848c38636d2ac/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md), without any actual cubes.

The same construction can avoid dense intersections with **all** rank \(d\le\log\log n\) GAPs of volume at most \(n^3\). A template may have huge nominal generators, so first choose one coefficient vector for each actual hit and rebase the affine evaluation system using a nonzero pivot minor. Allowing rational generators makes this simpler: put the free variables to zero and solve the pivot equations; the new coefficients have numerator and denominator \(n^{O(d)}\) by Cramer's rule. All actual hits are preserved and the template has at most its original coefficient volume of targets; enlarging the union to these rational templates costs \(n^{O(d^2+1)}\) choices. Requiring \(a=O(d^2+1)\) independent source vectors then makes the same union bound power-small, uniformly over these \(d\). The intersection size \(q^{O(d^2+1)}=n^{o(1)}\) still holds. This stronger extension is only a statement about the abstract model.

In particular, the model's actual 4-score weights satisfy \(r_4(s)\le O(n^2)\), \(\sum r_4=n^4\), and \(\sum r_4^2\ge n^{6-o(1)}\). A \(J=n^{o(1)}\)-many AP cover of its dominant heavy scores, with total length at most \(n^{2+o(1)}\), cannot exist: each AP is short relative to the previous n-cubed cutoff, while \(n^{2-o(1)}\) actual labels would have to be covered. It also follows that bounded rank, the near-Sidon fourth statistic, or the heavy-layer genuine-head graph viewed only as a combinatorial score graph cannot by themselves prove fixed-fold \(n^{2+c}\) growth. The model is not a counterexample to the cubic problem and supplies no algebraic cube identities.

## 3. Literature and scope checks

* [Shkredov–Solymosi, Theorem 15 and its genus-four argument](https://arxiv.org/pdf/2005.11559#page=9) belongs to the Uniformity Conjecture framework and concerns two-fold energy; neither its scope nor its exponent proves the desired fixed-fold arbitrary integer result.
* [Croot–Mao–Pohoata–Sheffer–Yip, *A combinatorial large sieve for Sidon sets, distances, and norm forms*](https://arxiv.org/abs/2606.17487) upper-bounds the size of **bounded-representation** \(B_3[g]\) subsets in the cubes. This is a different direction from a lower bound on the number of targets for arbitrary sparse cubes. [Hisatsuga–Miyazaki–Pohoata](https://arxiv.org/abs/2611.03609) also requires a genuine \(B_3\) or \(B_4\) condition and works relative to the numerical interval height.
* The scalar sparse fourth/divisor estimate is not a sixth or higher restriction theorem with an \(n\)-only saving. Complete-interval sixth estimates and smooth-variable bounds cannot be substituted for arbitrary algebraic inputs at the critical height \(M\asymp n^2\). The latest planar high-amplitude estimate [Maldague, Theorem 2](https://arxiv.org/abs/2612.07774) is on a two-coordinate problem, and its \(\sqrt{M}\|b\|_4\) cutoff exceeds the maximum \(n\) for an \(n\)-point sparse input at \(M\asymp n^2\).

The finite regression checks actual pure and nonpure cubic sumset inclusions and root translation averaging. Separately, it checks the finite-field Sidon graph, its carry-free bounded sums after an integer projection, exact fourth-score stock, and arbitrary-period samples for an explicitly **noncubic** model. Finite counts do not certify the asymptotic union bound or claim an actual cube counterexample.

## 3. Independent small menu of raw first defects: an actual conditional upper

This is not an automatic cover of the high-rank obstruction. If an independent argument confines the original scalar octets to at most \(n^{1/10-\eta}\) actual values of their signed raw sum \(H_1\), those octets can be paid at the critical height \(M=n^{2+o(1)}\), uniformly over any fixed integral cubic. The menu may depend on the true set \(A\), but the hypothesis is that the octets to be paid actually use it.

In [Lai–Wu, arXiv:2611.32210v2, Propositions 2.3–2.4](https://arxiv.org/pdf/2611.32210), put \(m=\log_M n=1/2+o(1)\) and use their actual planar moment \(I_8=n^4 M^{s+o(1)}\). For \(s>9/20\) choose \(\kappa=449/1000\), \(\beta=122/1000\). Their specific numerical hypotheses
\[
 \kappa<s,\quad m/2<s,\quad 2m>1-\kappa,\quad
 2\beta<2s+\kappa-1,\quad
 \beta<2s-m-(1-\kappa)/2,\quad
 \beta>1/(4\sqrt{\kappa^{-1}+2})
\]
hold with strict margins. Comparing counts in the two propositions gives \(6s+\kappa-1\le4m+\beta\), which would require \(2.149\le2.122+o(1)\) even at \(s=9/20\). This contradicts \(s>9/20\). Their proofs are uniform along the required sparse sequence; this specializes their internal bounds to the real density exponent rather than to their final density-blind \(7/15\) bound.

Consequently, for positive raw support \((x,x^3)\) the planar \(I_8\) is at most \(M^{9/20+\epsilon}n^4\) in this critical regime. More generally the same argument with these numerical parameters applies to every raw subset of cardinality at most \(M^{1/2+o(1)}\) whose moment is \(>n^4M^{9/20+\epsilon}\), except possibly if its density exponent \(m\) is smaller than \((1-\kappa)/2\). To avoid a hidden small-population assumption when partitioning by sign, simply enlarge each sign piece to a positive set of at least \(M^{1/2}\) roots in \([1,O_f(M)]\), and use unweighted monotonicity for its even moment. By planar Minkowski and reflection, this gives the identical \(M^{9/20+\epsilon}n^4\) estimate for signed support as a whole. An individual inhomogeneous planar coefficient is at most this homogeneous integral in absolute value.

For a fixed cubic \(f(x)=a x^3+b x^2+c x+d\), \(a\ne0\), send each **same physical root** to \(y=3ax+b\). Then
\[
27a^2 f(x)=y^3+(9ac-3b^2)y+(2b^3-9abc+27a^2d).
\]
Thus the original octets with \(H_f=0\) and a prescribed \(H_1=h\) lie in exactly one inhomogeneous planar coefficient with \(H_y=3ah,\ H_{y^3}=-(9ac-3b^2)\,3ah\). Summing over the menu prices the selected true octets by \(M^\epsilon n^5\). The cited planar result does **not** price the full scalar eighth moment if the raw menu is absent.

## 4. True third differences pool many separated physical pitches

This section uses the [original shifted-strip and defect-smoothing theorem](https://github.com/Su-long-ai/math/blob/539d8cdb9629bd8f4c396f37a7c9f252cad5711d/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md). Write \(L=M^{o(1)}\). Let \(A\) be a **disjoint** union of \(K\) actual subalphabets \(C_i\subset r_i+d_i[H]\) with \(n\asymp KH\), and let \(F\) and \(F_i\) be their original cubic sums. There is no common offset or common pitch assumption. Unweighted coefficients suffice; the phase identities also admit weights of modulus at most \(1\). Any negative raw pitch can be made positive by reversing its indexing.

Use the cyclic group of order \(S=4H+1\) on each row's integer coordinate, extending that row by zero. Put \(g_{i,\theta}(x)=1_{C_i}(r_i+d_ix)e(f(r_i+d_ix)\theta)\) and \(Q_i(\theta)=\|g_{i,\theta}\|_{U^3}^8\). We use the normalized cube average. Repeated Cauchy–Schwarz gives \(0\le Q_i\) and \(Q_i\ge |F_i/S|^8\). If all eight vertices in a cyclic cube are in the actual row, each shift has a unique signed representative of absolute value \(<H\); all eight vertices agree with the literal integer cube, because their step differences lie in \((-H,H)\), and \(S>2H\). For \(f(x)=a x^3+b x^2+c x+e\), its literal signed cubic phase is exactly
\[
 \Delta_{u}\Delta_{v}\Delta_{w}\,f(r_i+d_i x)=6a d_i^3 u v w.
\]
Consequently \(Q_i\) is a finite Fourier polynomial with nonnegative coefficients and total coefficient mass at most \(1\). In the unweighted case let \(z_i\) be its zero-frequency weight, \(z_i\ll H^{-1}\); the other frequencies are \(6a d_i^3 t\) with \(|t|\ll H^3\), each weight \(\ll L/H^3\) by the divisor bound for \(uvw=t\ne0\) and at most \(H\) compatible true bases per fixed shift triple. Both assertions are independent of the coefficient height after raw translation, and allow arbitrary holes in each row.

Putting bars for the row average, by the triangle inequality and Jensen
\[
                  |F/n|^{16}\ll \overline Q^{\,2}
                  \le 2(\overline Q-\bar z)^2+2\bar z^{\,2}.
\]
This removes all single-zero terms **before** the main average. The following convolution counts are on real integer frequencies, not congruences:
- For distinct prime pitches \(p,p'\asymp P\), normalize by the common factor \(6a\). The applicable block is an integer progression of length \(\asymp H^3 P^3\). For any fixed label, the number of solutions of \(p^3u+p'^3v=t\), \(|u|,|v|\ll H^3\), is \(O(1+H^3/P^3)\), because two solutions differ by a multiple of \((p'^3,-p^3)\). The convolved maximum frequency weight is therefore \(\ll L(H^{-6}+(H^3P^3)^{-1})\).
- For equal prime pitches, the progression has step \(6a p^3\) and length \(O(H^3)\), and the convolved maximum frequency weight is \(\ll L/H^3\). This includes accidental zero in the sum of two nonzero frequencies.
- These weights also show a conditional same-band result. For a positive measure \(\nu=|F|^8\,1_E\,d\theta\) on \(|F|\ge V\), if a fraction \(e\ll (V/n)^{16}\) of ordered row pairs is excluded, and \(H^{-1}\ll(V/n)^{16}\), a single remaining pair has true average \(\gg(V/n)^{16}\|\nu\|\) after the zero-shift terms are removed. For arbitrary pitches \(d_i,d_j\), let \(g=(d_i,d_j)\), \(P_{ij}=\max(d_i,d_j)/g\) and \(W_{ij}\asymp H^3P_{ij}^3\). The same formula for maximum frequency weight holds with \(P_{ij}\) in place of \(P\); if \(n^2\ll W_{ij}\ll H^6\) for every retained pair, Fejér Cauchy–Schwarz gives \(\|\nu\|\ll L(n/V)^{32}n^5\). This is a common true-frequency supplier, independent of prior rank assumptions on the score spectrum or coherent phases between rows.

### A genuinely dispersed whole-moment range

Now take \(P\asymp\sqrt n\), distinct primes in that dyad with balanced multiplicities so that the fraction of equal-pitch ordered row pairs is \(\ll L/P\), and \(n^{1/6+\eta}\ll H\ll\sqrt n\) for fixed \(\eta>0\). Pair characteristics include arbitrary centers \(r_i\) of polynomial height. These conditions are compatible with \(K\asymp n/H\) separated rows, each contained in a physical interval of length \(O(PH)\): the total span needed to separate the row intervals can be as small as \(O(nP)=O(n^{3/2})\), and their offsets may instead spread across the critical \(O(n^2)\) range. There can be a vanishing fraction of roots in every one supplied pitch class.

For each product of two nonzero ledgers, directly expand the complete (not angle-restricted) integral against \(|F|^8\). Its coefficients are the genuine nonnegative octet counts \(T_t\). The real progression sum of these counts at length \(W_0\) is \(\ll L(n^5 W_0+n^7)\). Multiply it by the convolved weight bound above and average over actual ordered row pairs. It follows that
\[
 \frac{T_{24}}{n^{16}}
 \ll L\left[n^5+\frac{n^5P^3}{H^3}
                 +\frac{n^7}{H^6}+\frac{n^7}{PH^3}
                 +H^{-2}T_8\right].
\]
For \(P\asymp n^{1/2}\), \(H\le n^{1/2}\), \(H\gg n^{1/6}\), the dominant constant term is \(n^{13/2}/H^3\). The genuine binary divisor bound gives \(T_4\ll L n^2\), and Hölder gives \(T_{24}\ge T_8^5/T_4^4\). Therefore
\[
 \boxed{\quad T_8\ll L\left(n^{61/10}H^{-3/5}+n^6 H^{-1/2}\right).\quad}
\]
In particular at \(H\asymp\sqrt n\) this gives \(T_8\ll L n^{29/5}\). Throughout \(H\ge n^{1/6+\eta}\) it strictly beats \(n^6\), with no amplitude condition. The argument does not require an \(n^2\)-long AP of mutually large individual Fourier coefficients. It uses actual convolved frequency weights on one progression for each row pair separately; long dilute progressions pay the explicit sparsity factor. This is neither the \(n^5\) endpoint nor an unconditional covering of arbitrary \(A\) by the stated pitch family.


The same computation allows actual **power-sparse rows**. If the total containing capacity is \(KH=Jn\) rather than \(\asymp n\), keep \(T_{24}/(KH)^{16}\) on the left. With the same balanced prime-pitch hypotheses this gives
\[
       T_8\ll L\left[J^{16/5}n^{61/10}H^{-3/5}
                    +J^4 n^6H^{-1/2}\right].
\]
At \(H\asymp\sqrt n\), taking \(J\le n^\kappa\) for any fixed \(\kappa<1/16\) still saves a fixed power against \(n^6\); individual row populations need not be balanced, only the topology of the supplied pitch list for the equal-pitch pair count. This count does not require special congruences for the centers or the coefficients of \(f\). The bound with \(J\asymp1\) is the previous displayed statement.


### A mixed-rank extension that does not buy the raw diameter as capacity

Suppose each original row instead lies in a **proper raw integer GAP box** with coordinate volume \(\asymp m=\sqrt n\), rank at most \(r=o(\log n)\), possibly with holes and with the same \(\asymp n\) total real population. Suppose the gcd of its steps is the prime \(p_i\asymp\sqrt n\), the normalized physical diameter is at most \(W=\sigma m\), and the fraction of equal-pitch row pairs is \(\ll L/\sqrt n\). Offsets remain independent. Apply \(U^3\) on the product of the coordinate cyclic groups, each with order four times the coordinate length plus one. The ambient cyclic group has cardinality at most \(5^r\) times the *coefficient volume*, not the raw diameter. Thus \(5^{O(r)}\) can be included in \(L\), and the Jensen lower bound still uses \(n\) rather than \(n\sigma\).

For each one of the cube's three physical shifts, the signed coordinate representations of a fixed integer have multiplicity at most \(2^r\). Indeed within any one coordinate sign orthant, the difference of two representing vectors lies in the original coefficient difference box; properness forbids such a nonzero vector in the kernel. A zero physical shift has only the zero representation, also by properness, so the zero-frequency weight is \(O(1/m)\) regardless of the maximum raw gaps. The actual third-difference spectrum is on \(6a p_i^3[-O(W^3),O(W^3)]\) with every nonzero coefficient at most \(L/m^3\): first factor the physical product, lift each shift to at most \(2^r\) vectors, then choose at most the coefficient volume many eligible bases. The cyclic realization is literal as above, coordinate by coordinate.

For two distinct primes the convolved maximum is now at most \(L m^{-6}(1+W^3/P^3)\) on length \(O(W^3P^3)\); for identical pitches it is at most \(L m^{-3}\) on length \(O(W^3)\). Thus \(m,P\asymp\sqrt n\) and \(\sigma\ge1\) give
\[
 T_{24}/n^{16}\ll L[n^5\sigma^6+m^{-2}T_8],\qquad
 \boxed{\ T_8\ll L\big(n^{29/5}\sigma^{6/5}+n^{23/4}\big).\ }
\]
This beats \(n^6\) for \(\sigma<n^{1/6-\eta}\), even though each independent row can have normalized raw density only \(1/\sigma\). For example let a row have \(r=o(\log n)\) digit axes of length \(h\to\infty\), normalized strides \(1,b,\ldots,b^{r-1}\) with \(b>2h,\ b\asymp h^{1+\lambda}\), and \(m=h^r\asymp\sqrt n\). Then \(\sigma=m^{\lambda+o(1)}\), and every complete raw AP in a single row has length at most \(h\) by the no-carry second-difference argument. For \(0<\lambda<1/3\), such rows can have independent balanced prime scales and separated centers inside the critical raw height \(O(n^2)\). The generalized box is part of the hypothesis, not supplied by the eighth-moment excess for an arbitrary raw set. In contrast to the one-dimensional sparse-row estimate, there is no powering of raw packing density in Jensen.

### A literal constant-fold progression from one high-density raw rank-two box

This is a geometric frequency-supply observation, not a claim that a single dense raw box's eighth-moment bound is new. Let \(C\) occupy \(99\%\) of an actual proper box \(r+d[U]+e[V]\) inside the original \(A\), \(m=UV\), \(\max(1,|r|,dU,eV)\ll n^2\). Let \(g=(d,e)\), \(d'=d/g,\ e'=e/g\). For \(h=\lfloor U/100\rfloor\), \(t=\lfloor V/100\rfloor\), choose shift triples with coordinate sums at most \((2h,t)\), or \((h,2t)\) on interchanging axes. The \(O(m)\) eligible starting cells lose at most eight times the number of holes; \(\gg m\) remain actual physical bases for **each** prescribed shift pattern. If \(j=j_0+h j_1+h^2 j_2,\ j_0,j_1<h,\ j_2<t\), its three products \((j_0d)\,d\,e,\ (hd)(j_1d)e,\ (hd)(hd)(j_2e)\) give true signed eighth-order cubic frequencies summing to \(6a d^2e\,j\). Interchanging axes supplies \(6a de^2[0,ht^2-1]\). Axes of bounded length are handled by a dense slice in the long direction and three same-axis products.

Set \(A_0=h^2t-1,\ B_0=ht^2-1\). With at most \(O(R)\) such products, the normalized true frequency stock contains \(d'[0,RA_0]+e'[0,RB_0]\), scaled by \(6a de g\), where
\[
 R\asymp 1+\max\left(\frac{e'}{A_0},\frac{d'}{B_0},\frac{n^2}{\max(d'A_0,e'B_0)}\right)
\]
with a large enough absolute factor. In fact choose \(x\in[0,e'-1]\) solving \(d'x\equiv z\bmod e'\) to fill the integer interval \([d'(e'-1),e'RB_0]\); interchange axes if \(d'RA_0\) is larger. This yields at least \(n^2\) consecutive labels. Properness implies \(e'\ge U\) or \(d'\ge V\), so \(\max(d'A_0,e'B_0)\gg m^2\), and the physical height assumption gives \(R=O((n/m)^2)\). On a common genuine near-unit band \(|F|\ge(1-\epsilon)n\), averaging each cube's eight phase errors over its independently selectable physical bases shows that every *assembled* frequency has normalized \(L^2\) error \(O(R\sqrt{\epsilon n/m})\) from a constant. For \(\epsilon\ll (m/n)^5\), Fejér pays the full angular band. For \(d=1,e=U^3,U=V\) these genuine raw inputs have no complete arithmetic progression longer than \(U\): any raw three-term equation lifts digit by digit because the first coordinate's second difference cannot reach \(e\). This confirms that the score construction does not require a large original raw AP.

The direct [Szemerédi–Vu, Theorem 3.8](https://arxiv.org/pdf/math/0507539) route on the true interval \([O(n^6)]\) supplies an \(n^2\)-term AP from ordinary \(\ell(2B')\) at \(\ell=n^{4/3+o(1)}\), with \(|2B'|\ge n^{2-o(1)}\), \(d=3\), and repeats allowed. The growing-fold result in §1 replaces that total cost by \(n^{4/3+\eta-g(\eta)/3+o(1)}\) for \(k_0=n^\eta,\ g(\eta)\gg\sqrt{\eta/\log(2+1/\eta)}\), which is a fixed saving for a sufficiently small fixed \(\eta\). This is **not** a new near-unit payment range: elementary sumset padding with \(|2B'|\) and Bessel alone already pays at total fold \(n^{1+o(1)}\), and sharper inverse results can pay earlier. In contrast, the rank-two and many independent-pitch constructions above supply actual low-fold or convolved spectral carriers.

**Finite verification.** The [independent run](https://github.com/Su-long-ai/math/actions/runs/48834103522/job/150156070450) unfolds actual ordered cubes with holes and arbitrary translated pitches (5,7,11,5), for 29 original roots, on both a pure cubic and a cubic with quadratic and linear terms. The 890 rational-angle checks compare the actual cyclic aliases of the eight-root lag counts against the convolved signed-frequency polynomials; the same-pitch and distinct-pitch zero-frequency counts are tested separately. An independent literal rank-two fixture with 55 real roots has largest complete raw AP length 8 and verifies 3,025 consecutive signed-score labels at step 13,860. None of these finite calibrations is an asymptotic lifting argument.

### Composite pitches, and the one-row bound with no pitch hypothesis

The previous prime assumption is dispensable. For any positive pitches put \(D_{ij}=\max(d_i,d_j)/\gcd(d_i,d_j)\). The pair calculation with the actual common factor gives total smoothing price
\[
  L\left[n^5\big(1+\mathbb E_{i,j} D_{ij}^3/H^3\big)
         +n^7/H^6+(n^7/H^3)\mathbb E_{i,j}D_{ij}^{-3}\right].
\]
The expectations refer to independent uniform choices of the *supplied row identities*, not distinct pitch labels. For pitches in \([P,2P]\), denote their occurrence distribution by \(\pi\). The nonnegative symmetric kernel \(K(x,y)=(\gcd(x,y)/\max(x,y))^3\) on this dyad has bounded row sums:
\[
 \sum_{y\asymp P}K(x,y)
 \ll P^{-3}\sum_{s\mid x}s^3(P/s)
 \ll P^{-2}\sum_{s\mid x}s^2\ll1.
\]
The last sum is bounded by \(x^2\sum_{s\ge1}1/s^2\); Schur and the diagonal now give
\(\mathbb E D_{ij}^{-3}\asymp\|\pi\|_2^2\). Thus \(\|\pi\|_2^2\le L/P\) gives the same whole estimate without requiring primes, probability of pairwise coprimality, or uniform maximum class bounds. The mixed-rank version uses the same arithmetic estimate with \(d_i\) replaced by the stipulated gcd of its actual raw generators.

Even one nonnegative \(U^3\) average against the full original eighth power gives a whole bound for **arbitrarily related pitches**. Each \(Q_i\) is on its own arithmetic step, which the original defect smoothing is allowed to use. The third-difference weights give
\[
 T_{16}/n^8\ll L(n^5+n^7/H^3+H^{-1}T_8)
 \quad(KH\asymp n).
\]
Since \(T_{16}\ge T_8^3/T_4^2\), this gives
\(T_8\ll L(n^{17/3}+n^{19/3}/H+n^6H^{-1/2})\). Analogously for one generalized box mixture with \(m\asymp\sqrt n\) and normalized span \(\sigma m\), it gives \(T_8\ll L(n^{17/3}\sigma+n^{35/6}+n^{23/4})\), saving below \(n^6\) up to \(\sigma<n^{1/3-\eta}\) independently of the pitches. These univariate eighth-power prices do not claim optimality.

The [mixed-rank follow-up run](https://github.com/Su-long-ai/math/actions/runs/48834770397/job/150158422468) verified 3,969 literal physical cubes and 146 actual normalized shift labels on six rank-three rows, including a hole outside a surviving cube, noninjective shift labels across distinct orthants, repeated prime gcds, and composite pairs \((6,10),(6,15),(10,15)\). It also reruns the earlier true cyclic angle and rank-two AP tests on the exact same branch head.

### The fourth-power test reaches smaller mixed-rank rows

The separately written [fourth-power receiver](https://github.com/Su-long-ai/math/blob/8d0d692d3782e76db38d6e98fefae79694ecd3a7/checkpoints/original-arbitrary-pitch-raw-rows-scalar-fourth-test.md) supplies the sharper smoothing price \(L(nW_0+n^3)\) for total original four-slot coefficients on any actual progression of length \(W_0\). Its one-row calculation already controls arbitrary pitches at \(H\asymp\sqrt n\) by \(n^{23/4+o(1)}\); we do not treat that as new here. For smaller independent rows, two pooled frequencies are worth the extra power. In the following extension let the mixed proper boxes above have raw coefficient volume \(m\) with \(n^{1/6}\lesssim m\lesssim n^{1/2}\), normalized diameter \(W=\sigma m\) with \(1\le\sigma\le n^{1/6}\), comparable expected total capacity \(n\), and ranks \(o(\log n)\). This is still an actual raw cover hypothesis.

Test the same zero-free two-row product against \(|F|^4\) instead of \(|F|^8\). Jensen gives \(T_{20}/n^{16}\); removing the zero atom before taking the square costs at most \(L n^2/m^2\). For any reduced ratio \(D=D_{ij}\), the convolution has length \(O(W^3D^3)\) and maximum frequency weight
\[
     L\min\{m^{-3},\,m^{-6}(1+W^3/D^3)\}
      \ \le\ L\{m^{-6}+m^{-3}\min(1,\sigma^3/D^3)\}.
\]
The first bound follows both by the integer two-coordinate count and, independently, by convolving a probability submeasure with a measure of maximum \(L/m^3\).

For balanced **prime** gcd pitches \(p_i\asymp P\), distinct pairs have \(D\asymp P\), and equal pairs have probability at most \(L/P\). Multiply by the fourth-power progression price and average:
\[
 T_{20}/n^{16}\ll L\left[n\sigma^6+\frac{n\sigma^3 P^3}{m^3}
       +\frac{n^3}{m^6}
       +\frac{n^3\sigma^3}{m^3P^3}
       +\frac{n^3}{Pm^3}+\frac{n^2}{m^2}\right].
\]
Taking \(P\asymp n^{1/2}\sigma^{-3/4}\) balances the second and fifth terms; in the stated \(\sigma,m\) ranges the third and fourth terms are no larger. Now \(T_8\le T_4^{3/4}T_{20}^{1/4}\), so
\[
 T_8\ll L\left(n^{23/4}\sigma^{3/2}
        +n^{49/8}\sigma^{3/16}m^{-3/4}
        +n^6m^{-1/2}\right).
\]

For balanced **arbitrary composite or prime** gcd pitches in \([P,2P]\), bound the row sum of
\(G(x,y)=\min(1,(\sigma\gcd(x,y)/\max(x,y))^3)\).
At each \(s\mid x\) there are \(O(P/s)\) possible \(y\) with gcd \(s\); each resulting term \(O(b\min(1,(\sigma/b)^3))\), \(b=P/s\), is \(O(\sigma)\). Thus the row sum is \(O(L\sigma)\) by the divisor bound, and Schur gives \(\mathbb E G\ll L\sigma/P\). The price becomes
\[
 T_{20}/n^{16}\ll L\left[n\sigma^6+\frac{n\sigma^3 P^3}{m^3}
        +\frac{n^3}{m^6}+\frac{n^3\sigma}{Pm^3}+\frac{n^2}{m^2}\right].
\]
Choose \(P\asymp n^{1/2}\sigma^{-1/2}\); the final bound is the previous one with \(\sigma^{3/16}\) replaced by \(\sigma^{3/8}\). In both cases dispersion can be genuine since \(K\asymp n/m\gtrsim P\), allowing balanced pitch banks and arbitrary separated physical offsets. For ordinary rows \(\sigma=1\) both versions save a strict power against \(n^6\) already for \(m>n^{1/6+\eta}\), beyond the single-row \(n^{1/3}\) threshold. More generally at \(m=n^\alpha\) the prime version allows \(\log_n\sigma<\min(1/6,4\alpha-2/3)\) with fixed slack, and the arbitrary composite version allows \(\log_n\sigma<\min(1/6,2\alpha-1/3)\) with fixed slack. No inferred cover of arbitrary raw roots is assumed; none of these bounds reaches the unrestricted \(n^5\) endpoint.
