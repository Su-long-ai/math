# Fixed-ratio high levels: a physical-cluster cut and an obstruction to abstract growth

Let \(M\asymp n^2\), \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\), and \(P\in\mathbb Z[X]\) a fixed cubic. Let \(F(\alpha)=\sum_{x\in A}u_xe(\alpha P(x))\), with \(|u_x|\le1\). We do not prove \(n^{3-o(1)}\) fixed-fold growth for arbitrary \(P(A)\). The two conclusions below are an affirmative actual-root subclass and a counterexample to inferring generic growth from existing abstract Sidon and progression occupancy inputs alone.

## 1. Primary literature and the exact implication of a growth result

The nearest expander source found was [Brüdern and Rydin Myerson, *Expander estimates for cubes*](https://arxiv.org/abs/2409.16795), v2, §§1 and 8. Its main result grows the exponential density of an arbitrary addend set after adding the **whole** positive cube set, not an arbitrary sparse set of cubic images. Its finite Theorem 8.2 uses the supply of all eligible \(x,x+h\) in prescribed intervals with arithmetic sieving. Those translated pairs need not lie in a given arbitrary root set. Iterating that theorem would interject new roots; it does not produce \(|kP(A)|\).

[Hughes and Wooley, *Discrete restriction for \((x,x^3)\) and related topics*, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives the scalar eighth estimate \(M^{1+\epsilon}n^4\), hence \(|4P(A)|\gg n^4/M^{1+\epsilon}\), only \(n^{2-o(1)}\) critically. Using the trivial supremum to lift it to higher moments preserves the same exponent. The high scalar restriction theorem of [Henriot and Hughes](https://arxiv.org/abs/1610.03984), Theorem 4.1 and Proposition 4.5, has for cubes a truncation scale \(M^{3/8+\epsilon}\sqrt n\), above \(n\) at \(n\asymp\sqrt M\); the complete sufficiently-high-exponent restriction bound \(M^{k-3}n^k\) for the \(2k\)-th moment would only yield \(n^{6-k}\) support at this density. The vector extension restriction results require their extra coordinates.

[Bourgain and Chang, *On the size of \(k\)-fold sum and product sets of integers*](https://arxiv.org/abs/math/0309055) offers a sum-*or*-product alternative. The multiplicative branch is already available at near-maximal strength for polynomial-height distinct nonzero integer scores: each product of \(k\) such scores has divisor-many ordered factorizations, and therefore the product set has size \(n^{k-o(1)}\) at critical scale. The alternative alone imposes no additive lower bound in this situation. None of these sources provides the required arbitrary sparse highfold additive growth.

For a sufficiently near-one **fixed** fraction, a hypothetical uniform \(|kP(A')|\gg n^{3-\eta}\) for one fixed \(k=k(\eta)\) and every \(|A'|\ge n/2\) does suffice. On \(E=\{|F|\ge(1-\delta)n\}\), the coherent-subset argument for ultra-high levels gives a fixed anchor and a fixed half of the roots with each relative phase of normalized \(L^2(E)\) norm \(O(\sqrt\delta)\). For \(b\) in the \(k\)-fold sum of those physical differences, the norm is \(O(k\sqrt\delta)\) by Minkowski with a chosen phase offset. For sufficiently small \(\delta=\delta(k)\), each such character has \(E\)-Fourier coefficient \(\gg |E|\), so Parseval gives \(|E|\ll |kP(A')|^{-1}\). This argument does not handle an arbitrary fixed fraction far from one: there \(k\sqrt\delta\) is not small, and mere support size need not control the set carrying most representation mass.

## 2. A proved physical cluster with a fixed-ratio saving

Suppose a positive fixed fraction \(\kappa n\) of the actual roots lie in \([N,N+H]\), where \(N\asymp n^2\) and \(H\le n^\alpha\) for a fixed \(1\le\alpha<7/5\). Then
\[
\int_{\{|F|\ge(1-\kappa/2)n\}} |F|^8 \ll_{\kappa,\epsilon} n^{5\alpha-2+\epsilon}.
\]
In particular the indicated entire true superlevel set pays a fixed power below \(n^5\). No complete AP, typicality of the roots, or imposed weights' phases are needed.

Write \(x=N+j\) on this cluster, and \(P(N+j)=P(N)+a_1j+a_2j^2+a_3j^3\) with \(|a_1|\asymp N^2, |a_2|\asymp N, a_3\ne0\) fixed. For any fixed true six-fold scalar and vector sums \(\sigma_i=\sum j_\nu^i\), \(\sigma_1\) has \(O(1+H^2/N)\) possibilities since the other terms have total width \(O(NH^2)\) for \(H\ll N\). For a fixed \(\sigma_1\), the analogous bound for \(\sigma_2\) is \(O(1+H^3/N)\); \(\sigma_3\) is then determined. The weighted critical torus estimate follows directly from [Wooley, *Nested efficient congruencing*, Theorem 1.1 and (12.6)](https://arxiv.org/pdf/1708.01220), or from [Bourgain–Demeter–Guth, Theorem 4.1](https://arxiv.org/pdf/1512.01565) in dimension three at \(p=12\) by letting the rescaled periodic ball radius grow. It gives \(O(H^\epsilon m^6)\) for the three-phase twelfth moment on \(m\) actual indices, using zero weights on the other indices. Cauchy on each true scalar's vector fibers gives
\[
\int |F_{\rm cluster}|^{12}
\ll H^\epsilon m^6(1+H^2/N)(1+H^3/N).
\]
By the triangle inequality, \(|F|\ge(1-\kappa/2)n\) implies \(|F_{\rm cluster}|\ge\kappa n/2\). Chebyshev and \(|F|\le n\) give the claimed eighth integral. For an actual macro AP \(N+d j\) with \(dH\ll N\), the same bound uses \((1+dH^2/N)(1+dH^3/N)\). In the regime where both bracket terms have their nonconstant scale, \(d=n^\beta\) gives eighth exponent \(5\alpha+2\beta-2+\epsilon\).

### Whole eighth moment: primitive anisotropic dual height

Let \(R(j)=C_1j+C_2j^2+C_3j^3\) be the primitive induced polynomial of polynomial coefficient height on any \(m\)-point index set \([0,H]\), and set \(\mathcal H=\max_j |C_j|H^j\). In the twelve-root difference box \(|h_j|\le6H^j\), the primitive moment plane lattice scaled by \(\operatorname{diag}(H^{-1},H^{-2},H^{-3})\) has determinant \(\asymp\mathcal H/H^6\) by the covolume formula in the uniform moment-defect plane note. If it spans rank two in that box, there are \(O(H^6/\mathcal H)\) defect vectors. Every specified vector costs \(O(H^\epsilon m^6)\) by the weighted vector estimate, bounding its coefficient by the zero coefficient. The scalar fourth bound is \(O(M^\epsilon m^2)\), uniformly by binary divisors (zero differences have only \(O(m)\) lifts). Thus \(E_8\le(E_4E_{12})^{1/2}\ll M^\epsilon m^4\sqrt{H^6/\mathcal H}\). If the enlarged box spans rank at most one, all eight-defects lie in one line and the repository's uniform line bound pays. Consequently \(\mathcal H\gg H^6/m^2\) suffices for the whole \(M^\epsilon m^5\) target.

Write \(P(X)=aX^3+bX^2+cX+\text{constant}\). On \(N+d j\), divide the induced nonconstant coefficients by \(d G_0\), where \(G_0=\gcd(P'(N),d(3aN+b),ad^2)\). When \(N\asymp n^2\) and \(dH\ll N\), \(\mathcal H\asymp_P N^2H/G_0\), so the whole target follows whenever \(H^5G_0\ll N^2m^2\). For pure cubes \(G_0\) is \(\gcd(N,d)^2\) times 1 or 3. Thus at coprime pitch and \(m\asymp n\) the full threshold is \(H\ll n^{6/5}\), regardless of admissible pitch. For separable fixed \(P'\), the identity \((3aN+b)^2-3aP'(N)=b^2-3ac\ne0\) gives \(G_0\ll_P\gcd(d,P'(N))\): if \(v_p(P'(N))>v_p(b^2-3ac)\), the valuation of \(3aN+b\) is bounded by that of this fixed discriminant; otherwise the valuation of \(P'(N)\) itself was bounded. Primes not dividing the fixed leading coefficient or discriminant give the exact local minimum. For repeated critical \(P'\), the same square identity with right side zero gives \(G_0\asymp_P\gcd(d,3aN+b)^2\), with bounded factors at the fixed bad primes.

This improves the earlier translated-interval cuts: for \(H>n\) and \(N\asymp n^2\), the previous two-defect estimate for pure cubes counts \(O(H^5/N^2)\) vectors and multiplies by \(m^4\) (or uses the separate \(J_1m^5\) bound), which only pays \(H\ll n\) at \(m\asymp n\). FGM short affine progression sixth bounds use \(\theta\asymp H^2d/N\le1\), again \(H\ll n\) for \(d=1\). The new interpolation takes a square root of the defect multiplicity.

### Sharper whole cutoff: interpolate with a two-phase sixth moment

Let \(D\) denote the number of lattice points in the twelve-root defect box, or any upper bound for their number. Suppose the six-root defects lie on \(J\) affine lines of a common integral direction. Then, uniformly for polynomial-height data,
\[
 E_6\ll M^\epsilon m^3 J,\qquad
 E_8\ll M^\epsilon m^4\min\{D^{1/2},(J^2D)^{1/3}\}.
\]
Indeed, choose independent integer normal vectors \(C\) and \(L\) to the common direction, so each occupied line is \(C\cdot h=0,L\cdot h=\ell\). For a primitive direction of polynomial height, one may take \(L\) to be one of the coordinate-pair syzygies, so that \(L\) also has polynomial height. The two phase polynomials \(R(j)\) and \(S(j)=L_1j+L_2j^2+L_3j^3\) have nonzero Wronskian: one can eliminate their leading terms to obtain two positive distinct degrees. The line contribution is a Fourier coefficient of the nonnegative two-phase sixth power, and hence bounded by its zero coefficient. The weighted zero bound \(M^\epsilon m^3\) holds uniformly in polynomial-height coefficients by [Wooley, Theorem 11.1 and the start of §12](https://arxiv.org/pdf/1708.01220): first remove the bounded number of integer Wronskian roots; each remaining six-variable Wronskian product is a nonzero integer of size \(M^{O(1)}\), so at least one prime in \(((\log M)^2,3(\log M)^2]\) avoids it. Dominate by the sum of the corresponding nonnegative congruence counts with \(B=\lceil 2\log(2M)/\log p\rceil\) and use (11.3). Its proof uses the p-unit Wronskian to put the shifted system into the uniform p-spaced estimate (Corollary 3.2), with no size dependence on the coefficients. The displayed bound now follows from Hölder \(E_8^3\le E_6^2 E_{12}\), alongside the fourth/twelfth interpolation above.

For the specific lines with \(h_1\) fixed there is a short completely elementary sixth bound. Fix the three-root ordinary and scalar sums \(s=\sum j_\nu\), \(r=\sum R(j_\nu)\), and let \(e_i\) be elementary symmetric functions. Newton gives
\[
r=C_3s^3+C_2s^2+C_1s-(3C_3s+2C_2)e_2+3C_3e_3.
\]
Writing \(K=s+2C_2/(3C_3)\), the integer product \(\prod_\nu(3C_3K-3C_3j_\nu)\) is determined by \((s,r)\), via \(\prod(K-j_\nu)=K^3-K^2s+K e_2-e_3\). Nonzero products have \(M^\epsilon\) ordered divisor factorizations. For the zero product one root equals \(K\) and the other two have fixed sum \(-2C_2/(3C_3)\). There are only \(m\) eligible values of \(s\) because \(K\) must be an occupied root; for each such \(s\) at most one zero-product fiber occurs, with \(O(m)\) ordered decompositions. In the homogeneous joint sixth moment the nonzero and zero fibers therefore each cost \(M^\epsilon m^3\). The same bound for each shifted line follows by bounding its Fourier coefficient by the zero coefficient.

For pure cubes on \(N+dj\), \((N,d)=1\), \(dH\ll N\), the defect equation is \(3N^2h_1+3Ndh_2+d^2h_3=0\). Thus \(h_1\) is a multiple of \(d/(d,3)\) and \(|h_1|\ll d H^2/N\). One may take \(J\ll1+H^2/N\). If the box spans rank two, \(D\ll H^5/N^2\); if not, the known line bound can already pay. In the critical macro range \(N\asymp n^2\), \(m\asymp n\), and \(H\ge n\), the condition for the whole target becomes \(H^9\ll m^3N^4\), giving **\(H\ll n^{11/9}\)** independently of the coprime pitch. The bound uses the number of occupied affine lines, not their average multiplicity. A power improvement beyond this general line estimate would need to distinguish nonzero lines or exploit a more restrictive actual defect set; the elementary divisor argument counts each nonzero ordinate separately and gives no such improvement.

In fact no change of line direction improves the pure macro **box** count by a power. The small scaled box already contains the full grid
\[
u(d,-N,0)+v(0,-d,3N),\qquad
|u|\le cH^2/N,\quad |v|\le cH^3/N
\]
for sufficiently small fixed \(c\) by \(dH\ll N\). It has \(\gg (1+H^2/N)(1+H^3/N)\) points, and any affine line meets at most \(O(1+H^3/N)\) of them (projection onto a nonconstant parameter axis is injective on that line). Thus any cover by lines, even with varying directions, needs \(\gg1+H^2/N\) lines. This is a lower bound for the lattice box only, not for true six-root defects.

For a general fixed cubic, put \(c_0=3aN+b\), \(\Delta=\gcd(c_0,ad)\), and \(G_0=\gcd(P'(N),d\Delta)\), which is the previous \(G_0\). The exact defect forces \(d\Delta\mid P'(N)h_1\), so its \(h_1\) spacing is at least \(d\Delta/G_0\). The same archimedean width gives
\[
J\ll1+\frac{G_0}{\Delta}\frac{H^2}{N},\qquad
D\ll\frac{G_0H^5}{N^2}\quad\text{in rank two}.
\]
This includes \(H\ll n^{11/9}\) for every fixed cubic at unit pitch, since \(1\le G_0,\Delta\le |a|\). It also gives a higher cutoff in certain genuinely large pitches. For instance \(P(x)=x^3+x\), \(d\mid N\), \(d\asymp N/H\) gives \(G_0=1\), \(\Delta=d\), and \(J\ll1+H^3/N^2\). At \(m\asymp n\), \(N\asymp n^2\), the full eighth moment pays for **\(H\ll n^{15/11}\)**: for \(H\ge n^{4/3}\) the new interpolation needs \(H^{11}\ll m^3N^6\), and for smaller \(H\) it follows a fortiori. Choose \(N=dq\) with \(q\asymp H\) to realize this special pitch; any occupied subset of the AP is allowed at the stated cardinality.

### An actual averaged saving on the nonzero sixth lines

Fix an index set \(B\subset[0,H]\cap\mathbb Z\), \(|B|=m\asymp n\), before varying the pure-cube progression parameters. Put \(X=n^2\), \(D_0=\lfloor X/H\rfloor\), and consider primitive pairs
\[
X\le N\le 2X,\qquad 1\le d\le D_0,\qquad (N,d)=1.
\]
There are \(\gg XD_0\) pairs, by excluding pairs with a common prime and using \(\sum_p p^{-2}<1\) plus the \(O(D_0\log(2D_0))\) endpoint error. Every actual ordered six-tuple of indices with \(h_1\ne0\) satisfies
\[
3h_1 (N/d)^2+3h_2 (N/d)+h_3=0
\]
for at most two rational ratios, each representing at most one primitive pair. There is no weight or ordinary-root spread hypothesis: for coefficients bounded by one, domination by the indicator count suffices. Hence the **sum** of contributions of all nonzero \(h_1\) lines over the parameter family is at most \(2m^6\). The zero line is separately \(O(M^\epsilon m^3)\) for every pair by the elementary joint sixth bound, and the full twelfth defect factor is \(O(H^5/X^2)\) when it spans rank two, uniformly since \((N,d)=1\).

For \(H=n^\alpha\), \(1\le\alpha<9/7\), interpolation therefore proves the full eighth target for all but a fraction \(O(M^\epsilon n^{(7\alpha-9)/2})\) of pairs: the mean nonzero sixth over parameters is \(O(m^6H/X^2)\), and the permitted sixth budget above its zero line is order \(m^3(n^3X^2/H^5)^{1/2}\). Markov's inequality yields the stated fraction. At \(\alpha=9/7\) a factor \(M^\epsilon\) in the valid eighth bound allows an exceptional power fraction depending on \(\epsilon\). The argument is **not** uniform on a fixed adversarial progression, and is for each fixed index set, not one set of good pairs simultaneously for every index set.

There is a one-parameter form if the same fixed \(B\) has diffuse ordinary triple sums: for fixed pitch \(d=1\), all nonzero ordinates obey \(|h_1|\ll H^2/X\), and for any such ordinate the number of arbitrary six-tuples prior to scalar restriction is at most \(E_6^{\rm add}(B)\) by Cauchy on translates of the ordinary triple-sum representation function. Thus summing over \(N\) gives \(O((1+H^2/X)E_6^{\rm add}(B))\); if \(E_6^{\rm add}(B)\ll M^\epsilon m^6/H\), the same \(9/7\) threshold follows already for almost all unit-pitch translates.

### Unions of occupied blocks and a genuinely broad criterion

For any disjoint partition into physical blocks with subsums \(F_i\), write \(D_i\) for a twelfth defect/fiber bound and \(J_i\) for a parallel-line sixth bound when available, and \(V_i=\min\{D_i^{1/2},(J_i^2D_i)^{1/3}\}\). The triangle inequality gives
\[
 E_8(F)^{1/8}\ll M^\epsilon\sum_i m_i^{1/2}V_i^{1/8},
\]
where the \(i\)-th summand can be decreased to \(m_i\) trivially or \(m_i^{5/8}\) whenever the corresponding block is already paid. For a uniform \(V\), define \(K_{\mathrm{eff}}=(\sum_i\sqrt{m_i})^2/n\); the sufficient numerical condition is \(K_{\mathrm{eff}}\ll n^{1/4}V^{-1/4}\), up to subpower losses. At \(V\asymp n\) the criterion needs subpower effective block count, but for pure coprime macro blocks of length \(H=n^\alpha\), \(1\le\alpha\le11/9\), it allows \(K_{\mathrm{eff}}\le n^{(11-9\alpha)/12}\). This is a condition for this bound, not a necessary condition for the original eighth moment.

There is a different broad sufficient condition that permits polynomially many balanced blocks even at \(H=n^{11/9}\). If \(I_i\) are macro root blocks and \(U_i\) their scalar score intervals, let \(B\) be the maximum number of ordered block quadruples for which a score lies in \(U_{i_1}+\cdots+U_{i_4}\). Expand \(F^4\), apply spectral Cauchy at each score to those quadruples, then apply Hölder to each product:
\[
 E_8(F)\le B\sum_{\mathbf i}\|F_{i_1}F_{i_2}F_{i_3}F_{i_4}\|_2^2
 \le B\Big(\sum_i E_8(F_i)^{1/4}\Big)^4
 \ll M^\epsilon B\Big(\sum_i m_i V_i^{1/4}\Big)^4 .
\]
Thus uniform \(V\) needs only \(BV\ll n\), regardless of \(K_{\mathrm{eff}}\). Concrete broad families satisfy \(B=O(1)\): greedily choose macro interval starts \(N_i\asymp M\) with all different unordered four-fold sums of center scores separated by a large constant times \(M^2H\). Adding a new center excludes at most \(O(K^7)\) inequalities of form \(|qP(N)+v|\le C M^2H\), \(q\in\{\pm1,\ldots,\pm4\}\); each excludes \(O(H)\) candidates by \(|P'|\asymp M^2\). Cases of equal new-center multiplicity follow from the previous shorter-sum separation by padding. Also exclude starts within \(O(H)\) of an old one. This allows \(K\asymp (M/H)^{1/7}\) blocks and arbitrary balanced occupancy within them. At \(M\asymp n^2,H\asymp n^{11/9}\) the exponent is \(1/9\), with no comparable-size interval containing a positive fraction of the roots. A prior related construction in `notes/random-and-separated-benchmarks.md` uses Gaussian separation of three-fold center sums and proves the target for \(H\ll\sqrt M\); the present fourth-power overlap argument uses a stronger center hypothesis but exceeds that block width. Conversely for \(K\) interval windows of comparable length \(H\) in a macro range, averaging gives \(B\gg K^4H/M\). The broad condition cannot be imposed on arbitrary occupied partitions, and is distinct from an unconditional broad-triple estimate.

## 3. An exact abstract obstruction at the same physical score height

There exist integer sets \(B\) of size \(n\), in intervals of diameter \(O(n^6)\), that have:

* \(O(1)\) true representations of every nonzero ordered difference;
* \(O(1+H^{1/3})\) points in every arbitrary ordinary AP of \(H\) terms;
* \(O(n^{3/4+\delta})\) points in every ordinary rank-at-most-two GAP of supplied volume at most \(n^{2+\delta}\), even nonproper;
* nevertheless \(|kB|\ll_k n^{5/2}\) for every fixed \(k\), and eighth mass \(\gg_\delta n^{11/2}\) on its actual unweighted level \(\big|\sum_{b\in B}e(b\alpha)\big|\ge(1-\delta)n\) for each fixed \(\delta>0\).

These are not claimed to be cubic score sets. They show that the known rank-one/rank-two occupancy tests plus binary divisor and height do **not** logically supply the missing highfold growth or the fixed-ratio bound.

Take odd primes \(p=a^2+b^2\equiv1\pmod4\), with \(a,b\ne0\), and \(L=\lfloor c\sqrt p\rfloor\) for a small absolute positive \(c\); put \(n=L^2\). The digit graph is
\[
(x,y,Q(x,y)),\quad 0\le x,y<L,\quad Q(x,y)=a x^2+2bxy-a y^2 .
\]
Encode it into the integers by \(\psi(x,y,z)=x+Dy+D^2z\), where the integer \(D\asymp C L^{9/2}\) has a sufficiently large fixed constant, and let \(B\) be this image (translate if positive scores are desired). The high digit \(Q\) has magnitude \(O(L^3)\), hence ambient \(O(D^2L^3)=O(L^{12})=O(n^6)\). There is no carry in a zero relation \(u+Dv+D^2w=0\) whenever \(|u|,|v|<D\): reduce successively modulo \(D\). It follows that an exact difference fixes all three digit differences, and that all fixed \(k\)-fold sums have at most \(O_k(L\cdot L\cdot L^3)=O_k(n^{5/2})\) possible digit vectors.

For a prescribed nonzero difference with first two digits \((u,v)\) (necessarily nonzero), the last digit gives a linear equation in the first endpoint \(x,y\), with coefficient direction
\[
\begin{pmatrix}a&b\\ b&-a\end{pmatrix}\binom{u}{v}.
\]
After dividing \((u,v)\) by its ordinary gcd, the two output entries have gcd dividing \(p\) by the adjugate identity. Both entries have absolute value \(<p\) by the small \(c\) choice, and not both are zero. Thus their gcd is 1. The matrix times its transpose is \(pI\), so the primitive direction has norm at least \(\sqrt p\). Consecutive lattice solutions on the associated affine line are consequently too far apart to yield more than \(O(1)\) in the \(L\)-square. This proves the claimed binary divisor analogue.

Any integral affine digit line contains at most two graph points: a nonvertical rational direction \((u,v)\) gives \(Q(u,v)\ne0\), since its rational isotropic equation has discriminant \(4p\), nonsquare. The vertical case has at most one. Any affine digit plane contains \(O(L)\) graph points by plugging \(Q\) into its nonzero linear equation and using the ordinary polynomial grid root bound in \(x,y\).

For the rank-two GAP statement, split its supplied coefficient rectangle of volume \(V\) into \(O(1+V/L^{7/2})\) subrectangles of volume at most a fixed constant times \(L^{7/2}\). This can be done by slicing the longer side, or by freezing one side if an axis alone exceeds that volume. In a subrectangle, three independent digit differences of actual hits would yield a nontrivial integer relation among the corresponding three pairs of GAP-index differences, with coefficient sizes \(O(L^{7/2})\) by \(2\times2\) minors (rank-one and zero cases are easier). The same combination annihilates the exact scalar differences. Its first two digit coordinates have sizes \(O(L^{9/2})<D\), using the constant margin. No carry forces the whole digit relation to vanish, contrary to independence. Thus each subrectangle's digit hits lie in an affine plane and cost \(O(L)\). Summing at \(V\le n^{2+\delta}\) gives \(O(n^{3/4+\delta})\).

For the rank-one AP statement, at length \(H\ll L^{7/2}\) annihilate the indices of two otherwise independent digit differences with coefficients \(O(H)\); no carry forces all digit hits onto an affine line, hence at most two. For \(H\) between a fixed constant times \(L^{7/2}\) and \(n^3=L^6\), three purported independent digit differences have indices \(j_1,j_2,j_3\) of size \(O(H)\). A nontrivial integral relation on them with coefficients \(O(\sqrt H)\) follows by pigeonholing the scalar values \(j_1s_1+j_2s_2+j_3s_3\), \(s_i\in[0,C\sqrt H]\). No carry again forces digit span at most two, yielding \(O(L)\ll H^{1/3}\). For \(H\ge n^3\) the trivial \(n\) bound serves.

Finally take intervals of radius \(c_\delta/(D^2L^3)\) about \(j/D+k/D^2\), with \(|j|,|k|\le c_\delta D/L\). Centers are distinct modulo one and the intervals disjoint. There \(\|\alpha\|,\|D\alpha\|\ll c_\delta/L\) and \(\|D^2\alpha\|\ll c_\delta/L^3\). All digit phases lie uniformly close to one, so each interval lies inside the claimed true superlevel for sufficiently small fixed \(c_\delta\). Their combined measure is \(\gg_\delta (D/L)^2/(D^2L^3)=L^{-5}=n^{-5/2}\), proving the eighth lower bound.
