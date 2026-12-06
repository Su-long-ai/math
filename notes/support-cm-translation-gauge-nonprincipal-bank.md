# A genuine nonprincipal additive–quadratic bank lower on the two-calibration stock

**Unrestricted scalar \(E_8\) still OPEN.** This lower uses \(e_p(\xi K_{t_1})\) and \(\chi_p(K_{t_2})\) for the **literal two different calibrated Kummer numerators** in the positive construction. It is not a lower for the single-affine \(I_j\), nor an intrinsic prime-square top-digit variance lower. Crucially the genuine additive principal is removed at a power saving, rather than retaining an unsigned projected mass or selecting pairs by the sign of the requested character.

## 1. Same positive input, outside the early packet

Use the [two-calibration actual positive source](https://github.com/Su-long-ai/math/blob/e5f4c82b4a0d00bb4cc7ca492738fc9fabe11088/notes/support-cm-complements-paid-small-and-private-long-packets.md) and [its normalization on the genuine early-key square](https://github.com/Su-long-ai/math/blob/8c47f62f5d368f45d8b11cf0043b7cc8f1987814/notes/original-complementary-early-key-hereditary-gram.md). Write \(i=(s,Q)\) for these early outer levels, \(w_E\in[0,1]\) for actual four-root weights with \(U_i=\sum_E w_E\) on the genuine symmetric roster of level \(i\), and
$$
 G=\sum_i U_i^2,\qquad W=\sum_i U_i\ll L n^4,\qquad L=M^{o(1)}.
$$
Here \(T\ge n^{5+\delta}\), \(M\le n^C\), \(0<\beta<\delta\) and the marked positive pair-\(Q\) mass \(B\) has \(B\gg G/L\) and \(B\gg Tn^{-\beta}/L\). One may choose a canonical true long attachment where necessary; actual multiplicity is bounded. Keep the **original** weights. Write \(X=N_E/s,Y=N_F/s\), and
$$
 F_{x,y}(t)=(x-y)^2t^2-2(x+y)(xy-1)t+(xy+1)^2,\qquad
 K_j=s^4 F_{X,Y}(t_j).
$$
The actual common integers \(t_1,t_2\) are those of the same positive construction. There is a fixed fresh bank \(\mathcal P\), disjoint from all early-\(Q\) primes, with \(n^\epsilon\le p\le n^{\xi_0}\) for fixed \(0<\epsilon\le\xi_0\). The R1 product of each marked edge lies in that bank. At these actual constituent \(p\) the original source guarantees \(p\nmid s,\ X\ne Y\pmod p,\ X,Y\notin\{0,\pm1\}\), \(v_p(K_1)=1,\ v_p(K_2)=0\). Also the branch \(t_1\) is the abscissa of a translate \(T_1\) of order \(d_p>n^\lambda\) for a fixed \(\lambda>0\). This is the existing optional order cut in the positive source, applied before its calibration draw.

For the present estimate also require \(t_2\notin\{0,\pm1\}\pmod p\) on this same R1 event. This is a legitimate strengthening **inside** the construction: at every such \(p\), \(t_2\) is otherwise only required to avoid the two roots of its local quadratic. Excluding three more residues in that independent variable changes the local probability by \(1-O(1/p)\); all packet lengths are fixed. The shared-\(Q\) and R2 restrictions are not changed. The original upper for the symmetric early-key normalization bounds this smaller event as well, and its selection argument goes through with a fixed adjustment of constants. No claim is made about arbitrary previously frozen \(t_1,t_2\) with no such gate.

## 2. Gauge of the literal other numerator on the translate graph

Fix \(p\in\mathcal P\) in the live calibration and order ranges. The twist over \(\mathbb F_p\) is the one on which \(t_1\) lifts, uniquely specified by the squareclass of \(t_1^3-t_1\). Work before deleting the 2-torsion or the point at infinity. On abscissae \(E(\mathbb F_p)/\{\pm1\}\), the undirected live relation \(F_{X,Y}(t_1)=0\) is the relation
$$
 Y=x(P+T_1)\ \text{or}\ Y=x(P-T_1),\qquad X=x(P).
$$
Indeed the Kummer addition formula gives the same two abscissae by symmetry in the three entries. The polynomial obtained by multiplying out \(F_{x,y}(t)\) is symmetric in \(x,y,t\). At the exceptional chart locations the relation can only delete an edge from this graph: away from \(X=t_1\) the two roots follow directly from addition, and at \(X=t_1\) the nonzero linear coefficient leaves \(x(2T_1)\) as the only finite root. The theorem uses only the non-torsion, finite units.

The graph on the elliptic group itself is a disjoint union of cycles on cosets of \(\langle T_1\rangle\), all of length \(d_p\). Quotienting by inversion identifies two disjoint cosets as a copy of their cycle, or folds a self-inverse coset by a reflection into a path (possibly with loops at its ends). Ignore loops. Thus every component on live distinct abscissae is a path or a cycle of length \(d_p\). On an edge assign the actual symmetric sign
$$
 \sigma_p(X,Y)=\chi_p(F_{X,Y}(t_2)),
$$
where \(\chi_p\) is the quadratic character, extended by zero. For constructing a gauge only, fill zero edge signs by \(+1\); the operator keeps their weight exactly zero. On a path, choose a vertex gauge \(\Gamma_p\in\{\pm1\}\) whose product on each edge equals the desired sign. The same works on a cycle when the product of its signs is \(+1\). Otherwise cut a uniformly random one of its \(d_p\) edges and fit the gauge on the remaining path. Thus, on **every** actual nonzero edge of the full graph,
$$
 \mathbb E_\Gamma\,\Gamma_p(X)\Gamma_p(Y)\,\sigma_p(X,Y)
     \ge 1-2/d_p. \tag{1}
$$
This handles both possible translates together without paying a per-edge sign/branch tag. It does not multiply matrix norms across different p or replace a pair mask by vertex masks.

Independently color \(\mathbb F_p\) red/blue once per p. Use the unary mask \(u_{p,i}(E)\) for a live row, on the same twist, having X red; use \(v_{p,i}(F)\) for a live row having Y blue. Both masks include \(p\nmid s\), and test only that row. This removes **all** coincident-abscissa loops/aliases, including physical off-diagonal \(X=Y\bmod p\). Each retained original edge with \(X\ne Y\) has probability \(1/4\) of passing the two masks. It does not require any pairwise independence.

## 3. Remove the genuine additive principal over the whole early square

For fixed colors and gauges consider the unmasked (apart from those unary input cuts) bank expression
$$
 \mathcal V=
 \sum_{p\in\mathcal P^\circ}\sum_i\sum_{E,F}w_Ew_F u_{p,i}(E)v_{p,i}(F)
  \Gamma_p(X)\Gamma_p(Y)\chi_p(K_2)
       \left({\bf1}_{p\mid K_1}-\frac1p\right). \tag{2}
$$
Here \(\mathcal P^\circ\) has only the calibration/order-live primes, fixed globally after the calibrations. **The sum runs over the whole relevant two original unary rosters; it does not impose the marked R1/R2 edge mask.** Those edges serve only to lower-bound the positive part. By (1), its first term has expectation \(\gg B\): marked edges each give at least one actual live constituent R1 mark p, counting bounded attachment multiplicity, and all other genuine branch edges have nonnegative expected gauged contribution. The original \(s^4\) is a square unit at each p, so the sign here is exactly the literal other-numerator sign. This argument does not insert a quadratic-character sign selector in either shore.

Here is a uniform bound on the compensating principal term in (2), for **every** realization of the gauges and masks. On full native abscissae use the matrix \(M_p(x,y)=\chi_p(F_{x,y}(t_2))\). Remove the three ramification rows by setting them to zero. The discriminant as a polynomial in \(y\) is \(16(x^3-x)(t_2^3-t_2)\). The exceptional leading row \(x=t_2\) is genuine linear of coefficient \(-4t_2(t_2^2-1)\). Every relevant row is thus nonconstant square-free. A fixed finite branch root \(y_0\) occurs in at most two rows, by the same symmetric polynomial, which is genuine quadratic or the same nonzero linear when solved in x. Hence each row meets only \(O(1)\) exceptional other row branch sets over \(\overline{\mathbb F}_p\); the remaining pairwise products have a simple root and are not squares. The one-variable quadratic-character Weil bound gives off-exception Gram entries \(O(\sqrt p)\) and the exceptional entries \(O(p)\). It follows that
$$
                    \|M_p\|_{2\to2}\ll p^{3/4}. \tag{3}
$$
This only concerns the **pure quadratic principal term** in (2), not the desired complete mixed kernel. The linear row does not change the estimate. Any column selection, twist restriction, fixed mask or real/complex unary gauges is allowed by restricting the operator.

At each level let \(m_{i,p}(x)=\sum_{E:X\equiv x\bmod p}w_E\) before color/gauge restriction, with irrelevant \(p\mid s\) levels omitted. Each principal term is bounded by \(O(p^{-1/4})\|m_{i,p}\|_2^2\), using (3) and the smaller separate folded norms of each input. The exact same-\((s,N)\) receiver gives the equal-\(N\) contribution \(\ll L W\), because \(w_E\le1\). For all other physical pairs \(X=Y\bmod p\) implies \(p\mid N_E-N_F\ne0\); the integer has polynomial height. It has \(O_{C,\epsilon}(1)\) prime divisors in this bank. Summing the *same* true product, with no equidistribution claim, gives
$$
 \sum_{p\in\mathcal P^\circ}p^{-1/4}\sum_i\|m_{i,p}\|_2^2
  \ll L W n^{3\xi_0/4}+n^{-\epsilon/4}G.                  \tag{4}
$$
We used \(\sum_{m\le n^{\xi_0}}m^{-1/4}\ll n^{3\xi_0/4}\) for the paid true diagonal. Choose \(\xi_0\) as small a fixed constant as needed, so \(3\xi_0/4<1+\delta-\beta\) with fixed margin. Equations (4), \(B\gg G/L\), \(B\gg n^{5+\delta-\beta}/L\) and \(W\ll Ln^4\) show that the actual principal correction is power smaller than B. Taking expectations in (2) now gives \(\mathbb E\mathcal V\gg B\); fix the gauges and colors realizing this lower.

## 4. Literal common additive mode from the real Haar average

At each p the bracket in (2) is precisely \(p^{-1}\sum_{\xi\bmod p,\ p\nmid \xi}e_p(\xi K_1)\). It is a true nonprincipal additive average without changing \(K_1\), including its factor \(s^4\). One common polynomial interval of integer \(\xi\)'s realizes all these averages to negligible error: at each single p the error is \(O(p/D)\) for interval length D, so summed it is \(O(G n^{2\xi_0}/D)\). Choose polynomial D large enough, and fix a **single global** \(\xi\) by averaging real parts, counting only live \(p\nmid\xi\). Thus a bank sum of actual both-nonprincipal mixed correlations, with fixed allowed unary masks/gauges (each prime uses its genuine quadratic character), is \(\gg B\). This does not choose independent additive modes for different early keys or allow a phase-selected edge mask.

The conclusion pays the original two-calibration marked quantity in the correct bank normalization; it is not a receiver for an individual mighty prime or an upper in disguise. In particular \(\|\chi_p(F_{t_2})\|\ll p^{3/4}\) was used only with its explicit compensating \(1/p\). No bound for \(e_p(\xi K_1)\chi_p(K_2)\) of matching **bank-summed** scale, uniform over these actual unary inputs, is asserted. A fixed-prime pointwise saving by itself can be much weaker than needed once the fresh bank is summed. Likewise a prime-square filtered version would introduce a real \(1/p\) loss and remove part of the complete reference; it is not the intrinsic off-diagonal variance sought elsewhere.

[Regression](https://github.com/Su-long-ai/math/blob/fea040e53c607e1d734b1a3205062e2b9b4df75c/experiments/support-cm-translation-gauge-nonprincipal-bank.js): 174 native cycles, including 16 frustrated ones, 932 paths, 34,326 nonexceptional native quadratic row Gram pairs, and 371,200 exact literal Haar blocks on actual cubic rosters (63,936 branch incidences with eight distinct physical roots). The asymptotic lower is from the same positive source and the explicit principal budget above, not from this finite census.

## 5. The same result with the whole superlinear R1 conductor and all local frequencies primitive

One can retain the **entire named long product** on each original marked edge. Choose the original R1 bank with exactly \(k\) factors and upper size \(R\le n^\rho\), where
$$
 1+\delta-\eta < \rho < 1+\delta,\qquad
 \beta<1+\delta-\rho+\epsilon/4.                            \tag{5}
$$
This is an available range: select its fixed logarithmic windows inside the displayed interval in the original positive supplier, and choose the early positive \(\beta\) small enough. The bank factors are still between \(n^\epsilon\) and \(n^{\xi_0}\), with fixed \(\epsilon>0,k\). This does not enlarge the actual R1 event or pay for enumerating changed long names outside the existing positive attachment. Write \(\mathcal R\) for this bank restricted to factors in \(\mathcal P^\circ\). For each R use the product of the **same separately chosen** masks and gauges at its constituent p. In the sum over R replace the local character and bracket in (2) by
$$
 \chi_R(K_2)=\prod_{p\mid R}\chi_p(K_2),\qquad
 \prod_{p\mid R}\left({\bf1}_{p\mid K_1}-\frac1p\right)
   =\frac1R\sum_{\substack{\xi\bmod R\(\xi,R)=1}}e_R(\xi K_1). \tag{6}
$$
There is a true primitive multiplicative character here: each local quadratic is nonprincipal, and R is squarefree. The additive character likewise has conductor exactly R in every surviving mode. The normalization is \(1/R\), not \(1/\varphi(R)\).

The full-branch term \(D=R\) of the expansion on the left of (6) has expectation \(\gg B\). Indeed each marked edge has its original R1 label in this bank. Across its fixed k factors, the local color success events and gauge choices are independent, so its positive contribution in expectation is at least \(4^{-k}\prod_{p\mid R}(1-2/d_p)\) times its original weight. All additional full-branch edges also have nonnegative expected contribution, with zeros contributing zero at the corresponding character.

For a proper term \(D\mid R,D<R\), put \(U=R/D\). Its coefficient is \(\pm1/U\), and its matrix on the complete CRT abscissae is exactly the tensor of the literal other-numerator quadratic matrix at \(p\mid U\) and the degree-two translate-edge matrix with this character at \(p\mid D\). The latter has norm at most two after restricting to the live twist and deleting coincident residues: this is ordinary bounded graph degree, regardless of its signs. For the former use (3). Therefore the full tensor norm after the \(1/U\) factor is \(O_k(U^{-1/4})\). Unary masks and gauges can restrict or rotate the two input vectors, not increase this bound. In particular there is no application of a product bound to a Hadamard product on the *same* modulus.

The folded \(\ell^2\) mass for each R has the same original coefficientwise description as for p, with \(R\mid N_E-N_F\). Exact equal \(N\) costs \(\ll LW\) per R; a nonzero difference can contain at most \(O_{C,\epsilon,k}(1)\) entire R labels because all prime factors of R exceed \(n^\epsilon\). There are \(\ll n^\rho\) integers in the bank and \(U\ge n^\epsilon\) for each proper term. Summing over R, levels, and the at most \(2^k-1\) proper patterns therefore costs at most
$$
           O_k\big(n^{-\epsilon/4}(LW n^\rho+G)\big)=o(B) \tag{7}
$$
at a fixed power rate, by (5) and the original early-key budgets. This bound is deterministic for every gauge/color choice. Taking the expectation and fixing the colors/gauges gives a real both-primitive bank sum \(\gg B\) in the full original Cartesian early-key squares, with no marked edge mask reinstated in the signed sum.

One common integer additive frequency still works: average \(\xi\) on a polynomial interval of length \(H\) with the indicator \((\xi,R)=1\). The total error against the complete residue averages (6) is \(O(G n^{2\rho}/H)\), so choose \(H\) with a fixed sufficiently large exponent and take real parts. This is an averaging argument, not simultaneous exact CRT programming at all primes in the bank.

The lower is now at the actual **superlinear** compound R1 conductor (despite each local p being a small power) and both phases are literal. The remaining issue is a matching upper for the full mixed family on these exact weights and changing whole R names. The very modest tensor powers used in (7) only control the proper-factor subtractions, where there is also an explicit \(1/U\); they do not prove that mixed upper.

[Composite regression](https://github.com/Su-long-ai/math/blob/77823348f7bf1af433254bb2c8c22e44e3b38fed/experiments/support-cm-translation-gauge-nonprincipal-bank.js) adds 64 genuine two-prime packets of physically private Mahler octets (valuation one for \(K_1\), \(K_2\) a unit at both), with exact inclusion–exclusion on the true source/target products. It confirms the complete primitive CRT Haar identity on the literal numerator. It supplies no asymptotic excess.

**Optional characters.** In Sections 2–5, at any given p one may also prescribe any nonprincipal multiplicative character in advance, and redo the gauges for that prescription. If its fourth power is nontrivial, include the additional known one-sided scalar \(\overline{\chi_p(s^4)}\) on each early level \((s,Q)\) with \(p\nmid s\), since the graph gauges fit the sign of \(F_{X,Y}(t_2)\) and not the extra homogeneous factor. This scalar is a unitary input change; it does not alter (4) or (7). A path can be fit with unit complex gauges using \(g_y=\overline{\sigma_{xy}g_x}\) on each edge. In every cycle, cut a uniformly random edge regardless of phase consistency. All other edges then have real aligned phase \(+1\), so (1) remains valid using real parts. The Gram argument for a nonprincipal character uses the ratio of distinct row polynomials; disjoint simple zeros or poles make it not a power of the character's order, with the same uniform Weil constant. The principal budgets and tensor balances are unchanged. This is not a choice of one gauge simultaneously fitting all characters.
