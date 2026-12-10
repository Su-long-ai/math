# Any fixed even-length native rainbow path on the original one-chord stock

**Unrestricted eighth moment OPEN.** This extends the [true three-prime two-step path](https://github.com/Su-long-ai/math/blob/a43dc13795126bb189ff385e96fd03adf3a6eb4f/notes/support-three-prime-nontelescoping-fresh-path.md) by a different argument. It uses the **same** original positive 18-root conditional-mean bridge, degree peeling of its actual integer lag graph, and one already-certified global mode vector per edge position. For every fixed positive integer \(k\), it supplies a signed path with \(2k+1\) distinct original lag primes and \(20k+8\) mutually distinct actual roots, all primes visible in one rational phase. It does not assert a large new phase for one same-vector closed walk, which would telescope, nor does it supply the final global scalar upper.

## 1. The actual positive path graph

Keep the original marked vertices \(z=(p,t)\), all lag and root gates and notations in the linked note, one old physical colour and one distinct fresh colour. The real nonnegative symmetric matrix \(K\) counts the actual single fresh chords on the integer equation \(t'-t=f(x)-f(y)\) for distinct-prime marks, with \(t'\ne\pm t\). Write
\[
        x_z=\lambda_z\phi_z,\quad
        \sum_z|x_z|^2\le L v^2S_0,\quad
        \operatorname{Re}\langle x,Kx\rangle\ge v^2S_0 V^2/L.
\]
Here \(\phi_z\) is the mean of the already certified native modes of prime \(p\), and all \(\lambda_z\) are the actual same-sign octet-ticket totals at a fixed lag name; \(L=n^{o(1)}\). As in the two-step proof, cut \(|\phi_z|<v/L_*\) first by the actual certified \(c_t\) correlation per prime, then rerun its band lower. Consequently each retained \(z\) has \(|\phi_z|\ge v/L\), and
\[
       |\phi_z|^2-|\mathcal E_{p(z)}|^{-1}
              =(1-o(1))|\phi_z|^2>0.
\]
This uses \(|\mathcal E_p|v^2\gg p^2g/(Lh)\), \(p^2\gg h\) in the checkpoint's two-digit calibration, also when reducing the absolute character order to \(p\).

Dyadically partition \(|\phi_z|\) and partition \(\arg x_z\) in fixed angular sectors of width \(<\pi/4\). Among the ordered pairs of parts some two parts \(A,B\) carry a real signed correlation \(\ge v^2 S_0V^2/L\). Treat them as two copies if they coincide. Let their sizes be \(N_A,N_B\), their \(|\phi|\) dyads be \(w_A,w_B\), and let \(e_{AB}=\sum_{u\in A,z\in B}K_{uz}\) count physical fresh-chord edges with multiplicity; put \(D=S_0/\lambda_0^2\asymp_L Ph\). The following three facts all refer to this same graph:
\[
 \begin{split}
 e_{AB}&\ge v^2 D V^2/(L w_A w_B),\\
 N_i w_i^2&\le L v^2D\qquad(i=A,B),\\
 e_{AB}&\ge V^2\sqrt{N_A N_B}/L .
 \end{split}                                                               \tag{1}
\]
The first follows from \(|\lambda_z|\asymp_L\lambda_0\), the second from the analytic norm bound, and the third from both. No assertion about pointwise angular agreement across \(A,B\) is needed: the eventual even path has both endpoints within the *same* sector.

Fix \(0<c<\delta\). Iteratively remove a vertex when its current physical degree in shore \(i\) is below
\[
                 \max\bigl(n^{1+c},\, e_{AB}/(16N_i)\bigr).
\]
The edges deleted at the threshold \(e_{AB}/(16N_i)\) alone cost at most \(e_{AB}/8\). Assign all other deleted edges to the endpoint whose deletion first removes them. In each direction the resulting positive submatrix has row sum \(\le n^{1+c}\) and column sum \(\le Ln^2\): from any old label there are at most \(n^2\) actual single fresh chords, and the other exact lag, if nonzero, has only \(O(1)\) true bank prime divisors. Schur bounds its mass by \(Ln^{3/2+c/2}\sqrt{N_AN_B}=o(e_{AB})\) from (1), \(V^4\gg n^{3+\delta}/L\). Thus the surviving **same original** edge graph has at least \(e_{AB}/2\) physical edges and the indicated degree lower in both shores. Peeling, sectors and prime eligibility are static before all mode draws.

## 2. Real paths, mode means, and private tuples

Start with any surviving ordered physical edge from \(A\) to \(B\), then extend an alternating path to length \(2k\). At each step forbid all previously seen prime names, exact lag names up to sign, and all previously used fresh roots. Each fixed prior prime \(q\) costs \(\le Ln\) choices because \(q\mid t_{\mathrm{next}}\) requires one fresh chord residue, and the true score collision count mod \(q\) is \(\le Ln\). Each fixed old lag \(t_*\) costs \(\le L\) by exact nonzero-score chord lifts and bank factors, and each fixed fresh root costs \(\le Ln\) by choosing the other raw endpoint and using the true recovered lag to name the prime. The total \(O_k(Ln)\) excluded choices is negligible at the retained degree threshold \(n^{1+c}\). Starting from the **first edge**, not all original \(A\) vertices (many could have been peeled), gives at least
\[
               e_{AB}(e_{AB}/N_B)^k(e_{AB}/N_A)^{k-1}/L_k
               =N_A\bigl(e_{AB}^2/(N_A N_B)\bigr)^k/L_k                    \tag{2}
\]
genuine paths, each with its separate real fresh chord per edge.

Independently choose \(2k\) full global mode vectors \(\boldsymbol a^{(1)},\ldots,\boldsymbol a^{(2k)}\), each from the product of the already certified prime-specific winning sets. No physical prime is added. With actual successive primes \(p_i\) and \(b_i=t_i/p_i^e\), the total tested native phase along an ordered path is
\[
        \frac{a^{(1)}_{p_0}b_0}{p_0^d}
       +\sum_{i=1}^{2k-1}\frac{(a^{(i+1)}_{p_i}-a^{(i)}_{p_i})b_i}{p_i^d}
       -\frac{a^{(2k)}_{p_{2k}}b_{2k}}{p_{2k}^d}\pmod1.                   \tag{3}
\]
Require \(a^{(i+1)}_{p_i}\ne a^{(i)}_{p_i}\) at every interior vertex. Each factor's random variables are distinct across the vertices (independent across vectors and distinct primes within a vector); hence the exact mean after these gates at the interiors is the product of \((|\phi_{z_i}|^2-|\mathcal E_{p_i}|^{-1})\), with endpoint product \(x_{z_0}\overline{x_{z_{2k}}}\). Its real part is nonnegative **on every individual retained path**, and is \(\gg L_k^{-1}\lambda_0^2(w_A w_B)^{2k}\), because both endpoints are in the same angular sector of \(A\). The middle weights have not been replaced by artificial sign probes. Each interior phase coefficient is now nonzero with effective order \(p_i^{d_i}\), \(1\le d_i\le d\); the endpoints' effective orders are \(p_0^d,p_{2k}^d\).

Expand every path into its \(2k+1\) actual old octets. At the two ends keep the original signed ticket coefficients. At each interior vertex take the old ticket divided by its actual lag total \(\lambda_{z_i}\), which gives its normalized **positive** original weight as signs agree within that vertex. Among these independent positive absolute ticket laws, the chance of a raw-root conflict is \(\le L_k n/r\) by the old one-root bound \(Ln r\) and the union bound. Simply keep all compatible physical tuples: this can no longer harm the real mean because the above mean is nonnegative path by path and independent of the specific ticket choice. In particular there is no accumulating lexical truncation/rounding error at large fixed \(k\). Old/fresh raw colours are disjoint, and fresh path roots were screened above. The total number of distinct physical roots is \(8(2k+1)+2(2k)=20k+8\).

Combining (1)–(2), the positive real mean is at least
\[
     \frac{\lambda_0^2 N_A(w_Aw_B)^{2k}}{L_k}
            \left(\frac{e_{AB}^2}{N_AN_B}\right)^k
     \ \ge\ \frac{v^2 S_0\, w_B^2(w_Aw_B)^{2k-2}V^{4k}}{L_k}.
\]
For the final inequality use the first line of (1), then \(N_A\le Lv^2D/w_A^2,\ N_B\le Lv^2D/w_B^2\) with powers \(1-k,-k\). Therefore some compatible selection of the \(2k\) actual certified mode vectors achieves this total. By pairwise distinct native primes and unit \(b_i\), its one scalar phase (3) has reduced denominator precisely \(\prod_{i=0}^{2k}p_i^{d_i}\). This assertion cannot be made with one reused vector \(\boldsymbol a\), where all the interior mode differences vanish.

## 3. Mixed fresh/active-residue forecast receiver

After fixing those vectors, suppose a menu of \(J\) exact rational phases predicts (3) using the actual physical endpoints of some set \(\mathcal I\) of fresh edges, \(s=|\mathcal I|\). This menu may be fitted to the fixed vectors but may not inspect other coordinates of a path. A value gives the unordered native prime names with the effective exponents (there are at most \((2k+1)!\) permutations); CRT first recovers for every vertex \(t_i\bmod p_i^{e+d_i}\) by inverting its actual signed effective numerator. On each connected run \(C\) of known fresh differences (isolated vertices count as length-zero runs), the supplied exact chord scores specify true integer translations from one lag. Thus the choices of all its lags have bound
\[
    O_k\!\left(
     \min\left\{\min_{i\in C}G_i,\ 
                    1+\frac{Z}{P^{\,\sum_{i\in C}(e+d_i)}}\right\}\right),  \tag{4}
\]
where \(G_i\) is the actual number of retained lags in the indicated effective residue cell, and \(|t_i|\le Z\); one may replace \(G_i\) by a uniform upper. Every unknown edge is then specified by an exact nonzero score, with \(\le L\) actual raw lifts. Therefore the absolute predicted part costs at most \(L_k\lambda_0^2 J n^{2s}\) times the product of (4) over the runs. This is sometimes much cheaper than exposing all fresh roots if active cells are thin, and it includes the usual full CRT when all fresh roots are seen. It is an after-vector bound on the actual weights: old endpoint totals cost \(L\lambda_0^2\), all old normalized interior ticket sums cost at most one. It still must be compared with the displayed true size factors \(v,w_A,w_B\); it is not a guarantee that an unconstrained winner supplies such a low-complexity menu.

[Independent finite regression](https://github.com/Su-long-ai/math/blob/8233c61fbfa5b40a5b987c05a6af14b7c78bdd4d/experiments/support_long_rainbow_native_fresh_path.js): \(f=x^3+5x\) and true private \(48\)-root path with old lags \((-211242,-127926,14220,-56964,44604)\), native primes \((109,103,79,101,59)\), and four fresh physical chords \((71,65),(77,68),(75,79),(69,61)\). It explicitly checks private old/fresh lifts, \(e=1\), all different primes and actual score equations, and full-denominator liveness with or without an interior digit drop. No finite fixture is invoked as a power-excess instance.

Remote verification: [GitHub Actions run 48553227920](https://github.com/Su-long-ai/math/actions/runs/48553227920), [successful job 149175480500](https://github.com/Su-long-ai/math/actions/runs/48553227920/job/149175480500), on `eba067c8a44e5eb0a0313a9899249b7917556a7c`. Job logs confirm the 28-root phase and mean checks, 48-root four-leg path, and both effective-order angular determinant windows. These are scoped arithmetic regressions, not a proof of a finite power-excess instance.
