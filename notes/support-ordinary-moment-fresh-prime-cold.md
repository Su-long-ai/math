# Cold ordinary-moment atoms at a fresh prime on the real high-raw-diagonal stock

**Unrestricted scalar eighth moment OPEN.** The exact two-moment curve receiver yields an unconditional fresh-prime \(p^2\)-atom cap on any sufficiently thick roster of true lag quartets. The original exact lag and its original root-congruence conditions stay fixed. At that prime one quadratic function of the two physical moment differences has a square-root-scale complete operator, an explicitly centered conditional mean, and a genuine above-null lower **if** there is enough one-dimensional marginal collision excess. High old \(D\) alone does not yet supply that marginal excess. No new \(p\mid t\), no old \(A'\) transfer.

Let \(f(X)=aX^3+bX^2+cX+e\), \(a\ne0\), and \(A\subset[-M,M]\) take the meanings in [the exact ordinary-moment curve receiver](support-ordinary-moment-curve-integer-receiver.md), with \(n=|A|\), \(M\le n^{C_0}\). Write \(L=M^{o(1)}\), with arbitrary fixed finite degrees or fixed small loss parameters allowed in its constants. Use actual private lag quartets \(P=(x,y;u,v)\) with \(t=f(x)-f(y)-f(u)+f(v)\ne0\), \(h=x-y-u+v\), \(g=x^2-y^2-u^2+v^2\).

## 1. Exact growing-degree exclusion

At fixed \((t,h,g)\) there are \(L\) true private rows, uniformly. Indeed \(\mathcal B=g+h^2-2xh=2(v-y)(v-u)\) is a nonzero divisor of \(2K\), where \(K=(x-y)(x-u)(v-y)(v-u)\) is fixed by
\[
 12aK=ah^4+3ag^2+4bhg+4ch^2-4th.
\]
If \(h\ne0\), each divisor \(\mathcal B\) fixes \(x\), then the identity \(3a\mathcal B(x+v)=a h^3+3ahg-6ahx^2+2(t-bg-ch)\) fixes \(v\), and the sum/product of \(y,u\) give at most two choices. If \(h=0\), \(g=\mathcal B\ne0\) and the same identity fixes the common sum \(x+v=y+u\); the squares of the differences of these two pairs differ by \(2g\), a nonzero divisor equation.

For a nonzero \(F\in\mathbb R[h,g]\) of degree \(d\ge1\), any fixed \(D_0\ge1\), and fixed nonzero \(t\), it follows that
\[
 \#\{P:t(P)=t,\ F(h(P),g(P))=0\}
   \ll_{D_0,f,\epsilon} M^\epsilon
       \left(d\,n+d^2 M^{4/(D_0+1)}\right).                 \tag{1}
\]
Factor over \(\mathbb R\), ignoring multiplicity. Components of degree at most \(D_0\) cost \(M^\epsilon n\) each by the exact bounded-degree receiver, with no dependence on coefficient height. For a real irreducible component of degree \(\ell>D_0\), use [Binyamini–Cluckers–Novikov, arXiv:2302.04209v2, Theorem 1, (4)](https://arxiv.org/html/2302.04209v2), which applies to irreducible **real** plane polynomials and bounds rational points of coordinate height \(\le H\) by \(O(\ell^2 H^{2/\ell}\log^{O(1)}H)\) with universal constants. Here \(H\ll M^2\) and each point costs \(L\). Sum \(\ell^2\le d^2\). Neither a characteristic-zero rational lift of a modular curve nor a genus condition was assumed.

## 2. True common fresh prime without a lag-divisor claim

For each \(t\ne0\), start with any unary roster \(S_t\) of actual private lag quartets and nonnegative row weights \(\omega_t(P)\), frozen before the fresh prime. Write \(U_t=\sum_{P\in S_t}\omega_t(P)\), \(M_t=\max_P\omega_t(P)\), \(D=\sum_t U_t^2\). All indicators in the old **unary** stock are allowed. In particular \(t\) can be restricted by a true old \(m\mid t\), and \(S_t\) can use old root matching conditions such as \(x\equiv u,\ y\equiv v\bmod Q\) with \(Q\mid m\). An arbitrary pair mask is not represented by this stock.

Suppose the levels with \(U_t/M_t\ge n^{1+\eta}\) carry \((1-o(1))D\), for fixed \(\eta>0\). For a fixed \(0<\beta<\min(\eta/4,1/4)\), let \(P_0\asymp n^\beta\) and \(B=(\log(2M))^{10}\). Take a prime bank \(\mathcal P\subset[P_0,2P_0]\) of size \(\gg P_0/\log P_0\) (e.g. all primes in one reduced fixed congruence class), after deleting primes dividing the old \(m\) of polynomial height if needed. Then one common \(p\in\mathcal P\) and unary subrosters \(S'_t\subset S_t\), with the original weights on all kept rows, have
\[
 D'=\sum_t (U'_t)^2=(1-o(1))D,\qquad
 \nu_t(\xi)=\sum_{\substack{P\in S'_t\\(h(P),g(P))=\xi\bmod p}}\omega_t(P)
                      \le B U_t/p^2 \quad(\xi\in\mathbb F_p^2).      \tag{2}
\]
The \(o(1)\) in trimming is relative to the retained heavy portion plus its complement's initial mass. For the usual indicator high-\(D\) case, \(\sum_t U_t\ll n^4\), so \(D\ge n^{5+\delta'}\) gives the thickness hypothesis at \(\eta=\delta'/2\). This is an absolute positive stock assertion on the original eight-root square, not postselection at the scale \(D/p\).

Proof: at a fixed heavy \(t\), choose a sample of \(N=\lceil C P_0^2\log P_0/B\rceil\) rows independently with probability \(\omega_t(P)/U_t\). Across the entire bank there are \(O(P_0^3)\) cells altogether. If a cell of \((h,g)\bmod p\) has original mass \(>BU_t/p^2\), the probability the sample misses it is \(\exp(-B N/(4P_0^2))\). The union bound supplies one such hitting set, chosen before the final prime. Interpolate one nonzero integer polynomial \(F_t\) of degree \(d\asymp\sqrt{N}\) with \(d\ge1\) and at least \(2N+2\) monomials, vanishing at the **exact** sample coordinates. Its coefficients have height \(M^{O_f(d)}\): the evaluation entries are bounded by \(M^{O_f(d)}\); comparing images of coefficient vectors in \(\{0,\ldots,R\}^{J}\), \(J\ge2N+2\), with at most \((1+2JR M^{O_f(d)})^N\) outputs gives a nonzero difference with \(R=M^{O_{C_0,f}(d)}\). This is also valid with duplicate sample points.

Every actual row in a heavy cell has \(p\mid F_t(h,g)\) by congruence with a sampled row. If the integer value is nonzero, its height is \(M^{O_f(d)}\) and it has only \(O(d\log M/\log P_0)\) divisors in the bank. Average over that bank: its fraction of heavy-cell primes is \(O(d\log M/P_0)=o(1)\). Note that this is **not** averaging over an individual row's prime divisors of \(t\). If the integer value is zero, (1) and \(d\ll n^\beta\) give at most \(n^{1+\eta-\rho}\) rows for some \(\rho>0\) by taking a sufficiently large **fixed** \(D_0(C_0,\eta)\) and sufficiently small fixed loss in \(L\). Their mass is \(\ll M_t n^{1+\eta-\rho}\ll U_t n^{-\rho}\). Thus the average removed row mass at \(t\) is \(o(U_t)\) with uniform constants. Multiply by \(U_t\), sum over exact \(t\), and select one prime with loss \(o(D)\) in the square since \(U_t^2-(U_t')^2\le2U_t(U_t-U_t')\). Delete the heavy cells. This proves (2).

## 3. One explicit centered fresh quadratic character on the exact same rows

Choose the fresh bank in \(p\equiv11\bmod12\), and \(\chi\) quadratic with \(\chi(0)=0\). For \(c_0\in\mathbb F_p^\times\) define
\[
 \mathcal K_{c_0}(H,G)=\chi(H^4+3c_0^2G^2),\qquad
 \Lambda_{c_0}=\sum_t\sum_{P,P'\in S'_t}\omega_t(P)\omega_t(P')
                 \mathcal K_{c_0}(h(P)-h(P'),g(P)-g(P')).           \tag{3}
\]
There is no auxiliary mass normalization on targets; if old \(Q\mid m\) kills both differences one may equally use the actual integer quotients by \(Q\), since \(p\nmid Q\) and rescaling the two coordinates is invertible. This is a nonlinear ordinary observable, not the old B09 word.

Convolution with \(\mathcal K_{c_0}\) on \(\ell^2(\mathbb F_p^2)\) has norm \(O(p)\), uniformly in \(c_0\). For \(c_0=1\) put \(\gamma(u)=\chi(1+3u^2)\), substitute \(G=uH^2\) at \(H\ne0\), and include \(H=0\) separately. The unnormalized Fourier multiplier at \((s,r)\), using \(e_p(+s H+r G)\), is
\[
 \begin{cases}
 0 &s=r=0,\\
 p &\text{exactly one of }s,r\text{ is zero},\\
 \mathfrak g\,\chi(r)\displaystyle\sum_{u\ne0}
       \chi(u(1+3u^2))\,e_p(-s^2/(4ru)) &sr\ne0 ,
 \end{cases}                                                    \tag{4}
\]
where \(\mathfrak g=\sum_H e_p(H^2)\), \(|\mathfrak g|=\sqrt p\). To check constants, \(\chi(3)=1\), \(\chi(-1)=-1\), \(\sum_{u\ne0}\gamma(u)=-2\). The \(u=0\) term in the \(H\ne0\) Gauss sum and the \(H=0\) contribution exactly cancel the constant term when \(sr\ne0\). At \(s=0,r\ne0\) the remaining \(u\)-Gauss character sum cancels by sign \(u\mapsto-u\). The last sum is \(O(\sqrt p)\) by the one-variable mixed Weil bound: the Artin–Schreier phase has a simple pole at \(u=0\), so is geometrically nontrivial even after tame Kummer twisting, with bounded conductor. The rigid number of poles gives an absolute constant; see [Deligne, *La conjecture de Weil II*, Th. 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/). For any \(c_0\ne0\), rescale \(G\), retaining the bound. By (2),
\[
 |\Lambda_{c_0}|\ll p\sum_t\|\nu_t\|_2^2\ll (B/p)D.              \tag{5}
\]

There is also an **exact** average of (3) over \(c_0\ne0\). Define
\[
\begin{split}
 V_h&=\sum_t\left(\sum_{H\in\mathbb F_p}\left(\sum_G\nu_t(H,G)\right)^2-(U'_t)^2/p\right),\\
 V_g&=\sum_t\left(\sum_{G\in\mathbb F_p}\left(\sum_H\nu_t(H,G)\right)^2-(U'_t)^2/p\right),\\
 V_{hg}&=\sum_t\left(\sum_{H,G}\nu_t(H,G)^2-(U'_t)^2/p^2\right).
\end{split}
\]
Then
\[
 \underset{c_0\ne0}{\mathbb E}\Lambda_{c_0}
   =\frac{p+1}{p-1}(V_h+V_g)-\frac{2p}{p-1}V_{hg}.             \tag{6}
\]
Indeed the kernel average is \(1\) on each punctured axis, \(-2/(p-1)\) off the axes, \(0\) at the origin. Inclusion-exclusion of axis overlap gives (6), with uniform terms exactly canceled, not estimated. Formula (2) gives \(V_{hg}\le B D/p^2\). Thus \(V_h+V_g\ge4BD/p^2\), if independently obtained on the actual retained rosters, supplies a positive **above-complete-law** mode of size \(\gg V_h+V_g\) on this stock, and conversely (5) and (6) cap \(V_h+V_g\) by \(O(BD/p)\). The upper cap is consistent with completely flat marginals; the rule that high \(D_{Q;m}\) gives both old additive frequencies does not force either fresh marginal excess.

For example, on the abstract finite-cell weight \(\nu=\lambda{\bf1}+\tau\delta_{(0,0)}\) every \(\Lambda_{c_0}\) vanishes, since the whole-plane multiplier at zero and \(\mathcal K_{c_0}(0,0)\) are zero. This shows why a joint atom spike does not by itself imply a positive value in (6). It is not an integer scalar counterexample, and is not used in the selection theorem. The open gates are the true excess-specific input for (6), or a way to use the coldness at a **fresh** prime without replacing it by the old \(p\mid t\) needed by other phases.

Regression: `node experiments/ordinary_moment_fresh_prime_cold.cjs` (DFTs including both axes and rescalings; exact centered identity on nonuniform old-lag row weights; fixed true \((t,h,g)\) decoding; spiked null check).


## 4. The real complete conditional law is not uniform

For a fixed \(\kappa\in\mathbb F_p\), use the depressed cubic \(f(X)=X^3+\kappa X\) (change of roots/coordinates from an integral cubic is invertible at the good primes). This section gives the **finite-field reference**, not a claim the genuine stock has this law. For \(h,g\) computed in the depressed coordinates, let \(R_\tau(h,g)\) count all field quartets with cubic lag \(\tau\), and \(R_\tau^\circ\) the count when the quartet's four raw residues are distinct. Write \(U_\tau^\circ=\sum_{h,g}R_\tau^\circ(h,g)\). Uniformly for \(p>3,\kappa,\tau\), the completely private reference has
\[
 U_\tau^\circ=p^3+O(p^2),\qquad
 V_h^\circ,\ V_g^\circ,\ V_{hg}^\circ=O(p^3),                   \tag{7}
\]
where each \(V\) is centered at this reference's own total, as in (6) for one lag. In particular for \(p\equiv11\bmod12\), its normalized complete (3) has \(c_0\)-average \(O(p^{-3})\) and fixed-\(c_0\) size \(O(p^{-2})\). These are more accurate scales than declaring the reference identically zero.

**Joint fibres.** Use \(S=x+v,\ d=x-v,\ e=y-u,\ y+u=S-h\). For \(h\ne0\) the equations are exactly
\[
 e^2=(S-g/h)^2+C,\quad d^2=(S-g/h-h)^2+C,\quad
 C=\frac{4(\tau-\kappa h)-h^3}{3h}-\frac{g^2}{h^2}=-\frac{4K}{h^2}. \tag{8}
\]
When \(C\ne0\) both quadratic factors have simple geometric roots. Their product is not a square: the two root sets could agree only when their centers agree, excluded by \(h\ne0\). The one-variable Weil bound therefore gives \(R_\tau(h,g)=p+O(\sqrt p)\), uniformly, even if the factors share one root. The \(C=0\) cells are \(O(p)\) per \(\tau\) and have size \(O(p)\) before deletion; all their points have a cross-sign raw repeat because \(K=0\). At \(h=0,g\ne0\), the cubic fixes \(S=2\tau/(3g)\), and \(d^2-e^2=2g\) gives \(p-1\) points. At \(h=g=0\), sums and products agree, so only \(\tau=0\) occurs, with exactly \(2p^2-p\) raw repeats, all removed. For a fixed \((h,g)\) not in these repeat-large cells, a cross-sign repeat either is impossible by \(K\), or \(h=0\) forces \(g=0\); a same-sign repeat \(d=0\) or \(e=0\) leaves \(O(1)\) choices by (8) or by \(d^2-e^2=2g\). Thus the squared deviations of the private joint counts from \(p\) sum to \(O(p^3)\).

**Linear marginal.** For \(h\ne0\), put \(j=x-y,\ k=u-v=j-h\) and \(D=(4(\tau-\kappa h)-h^3)/(3h)\). Counting the split/non-split conic in the two literal sums \(x+y,u+v\) gives
\[
 \sum_g R_\tau(h,g)=p^2+1+p\chi(D)\bigl(3+\chi(h^2+4D)\bigr).
\]
Indeed the \(j,k\ne0\) terms give \(p-\chi(jk)\) except when \(jk=D\), where they give \(p+(p-1)\chi(jk)\). The \(j=0,h\) terms together give \(2p(1+\chi(D))\), and \(\sum_j\chi(j(j-h))=-1\). At \(h=0\), equal \(j=k\ne0\) gives a difference of squares and hence \(p-1\) per \(j\) for \(\tau\ne0\), \(2p-1\) per \(j\) for \(\tau=0\); \(j=k=0\) contributes \(p^2\) only at \(\tau=0\). The \(h=0,\tau=0\) marginal is originally \(3p^2-3p+1\). A cross-sign repeat with \(h\ne0\) fixes the remaining directed raw gap \(h\), giving \(O(p)\) total by the quadratic cubic-gap formula; at \(h=0,\tau=0\) two raw matchings contribute \(2p^2-p\) exactly. A same-sign repeat fixes, for each possible repeated root \(x\), the other sum \(2x-h\); its score gives at most two possibilities except \(2x-h=0\), which gives at most \(p\) for that one \(x\). Thus every private linear marginal is \(p^2+O(p)\). This also proves the total-mass estimate in (7).

**Quadratic marginal, including genuinely singular levels.** For \((g,\tau)\ne(0,0)\), compactify the actual signed second and third moments as a \((2,3)\) complete intersection in \(\mathbb P^4\):
\[
 \sum_i\epsilon_i X_i^2= g W^2,\qquad
 \sum_i\epsilon_i X_i^3+\kappa W^2\sum_i\epsilon_i X_i=\tau W^3,
 \qquad \epsilon=(+,+,-,-).
\]
The quadric is integral and the cubic does not vanish identically on it (even at \(W=0\), use opposite signs with raw roots \(1,-1\)). The quadric is smooth near every point of the intersection, including when \(g=0\): its only possible vertex would require \((g,\tau)=(0,0)\). We give the full singularity check over the algebraic closure.

* At \(W=0\), proportionality of the gradients says all the nonzero \(X_i\)'s are equal, and their signed number is zero. There are exactly five points (four supports of size two and one full support). Scale their nonzero entries to \(1\). Subtract \(3/2\) times the quadric from the cubic. The quadratic form in the two raw tangent coordinates in the chart is nondegenerate: for support of size two it has two nonzero diagonal terms on the two zero slots; on full support it is a unit multiple of \(u^2-v^2-(u-v)^2\). In addition it has term \(3g W^2/2\), and no mixed term with \(W\) to degree two. Thus \(g\ne0\) gives \(A_1\). At \(g=0,\tau\ne0\), the null direction is the actual line varying \(W\) with all \(X_i\) fixed, lying in the quadric. The cubic term on it is exactly \(-\tau W^3\) because the signed first sum vanishes. The formal splitting lemma in characteristic \(>3\) gives \(A_2\).

* At \(W=1\), all four coordinates at a singular point lie among the two roots \(r,s\) of \(3X^2-2\lambda X+\kappa=0\). They must be distinct and the signed count \(k\) of \(r\) must be one of \(\pm1,\pm2\), or \(g=\tau=0\). In particular \(rs=\kappa/3\). Put \(m=r+s,\ d=r-s\). Then \(g=kdm,\ \tau=kd(m^2+2\kappa/3)\); there are \(O(1)\) possibilities (if \(g\ne0\), use \(g^2=k^2m^2(m^2-4\kappa/3)\); otherwise \(m=0\)). The quadratic form from the cubic minus \(\lambda\) times the quadric is \(3d/2\) times \(B_\theta\), with \(B_\theta(u,v)=\sum_i\epsilon_i\theta_i u_i v_i\) and \(\theta_i=+1\) at \(r\), \(-1\) at \(s\). On the quadric tangent hyperplane its kernel is zero unless \(k(r^2+s^2)=0\), by taking the normal for \(B_\theta\), namely \(N_i=\theta_i X_i\). If \(r^2+s^2=0\), its kernel is the line \(\mathbb F N\). For a local curve with displacement \(zN+z^2V+\cdots\) in the quadric, \(2\sum_i\epsilon_i X_i V_i=-g\). The coefficient of \(z^3\) in the residual cubic is
\[
       -3dg/2+k(r^3+s^3)=2kmrs\ne0,
\]
using \(d^2=-2rs,\ r^3+s^3=-mrs\) in that case. Hence the exceptional Hessian case is \(A_2\), not an omitted worse singularity; all other finite singularities are \(A_1\).

The complete intersection is geometrically normal by \(R_1+S_2\) and geometrically connected by its Koszul resolution, hence geometrically integral. Adjunction gives trivial canonical sheaf and that resolution gives \(H^1(\mathcal O)=0\). Resolving the finitely many \(A_1,A_2\) points preserves both, since rational double points are rational and crepant. Thus the smooth projective resolution is a K3 surface; the standard finite-field cohomology has \(b_1=b_3=0,b_2=22\) (cf. [Auel–Scheible, §§2–3](https://math.dartmouth.edu/~auel/papers/docs/AS_ciK3.pdf) for the complete-intersection K3 count and [van Luijk, §2](https://pub.math.leidenuniv.nl/~luijkrmvan/cubics/cubics.pdf) for the \(A_2\)-resolution mechanism). By the trace formula and Weil II there are \(p^2+O(p)\) field points; removing the boundary curve and at most a bounded number of exceptional projective lines changes the count by \(O(p)\).

For these nonzero \((g,\tau)\), deleting repeats also costs \(O(p)\): a cross-sign repeat leaves a chord with given \(v^2-u^2=g,\ f(v)-f(u)=\tau\); if \(g\ne0\), put \(d=v-u\) and use \(d^4+4\kappa d^2-4\tau d+3g^2=0\), if \(g=0,\tau\ne0\) use \(v=-u\). A same-sign repeat \(x=v\) fixes \(y^2+u^2\) for each \(x\); expressing \(f(y)+f(u)\) in \(y+u\) gives a cubic of leading coefficient \(-1/2\), so \(O(1)\) per \(x\). The pair-exchanged argument is identical. At the remaining \((g,\tau)=(0,0)\), (8) has \(C=-(h^2+4\kappa)/3\) for \(h\ne0\), zero for at most two \(h\). The \(h=0\) joint spike is deleted, and the other cells sum to \(p^2+O(p^{3/2})\). This one quadratic marginal deviation still has square \(O(p^3)\). Subtracting the actual appropriate mean can only reduce the squared deviation sums. This proves (7).

Finally the original prime-selection proof also pays the deletion of late raw aliases **within each unary quartet**, before constructing the new signed sum: its six exact nonzero differences each have \(O(1)\) hostile primes in the whole fresh bank, for a relative \(O(\log P_0/P_0)\) loss by the same \(\sum_t U_t\) weighted averaging. This is not a deletion of an arbitrary pair mask at the signed scale. Equations (5)–(6) remain valid on these actual subrosters under their own weights, and (7) describes the appropriate private complete reference. A matched comparison would still need a true excess of the statistics in (6), not merely an integer spike at some old prime.


## 5. A stronger finite-cell diagnostic and the useful fresh scale

In §2 the particular numerical margin \(\beta<\eta/4\) was convenient, not required. The curve errors in (1) only require
\[
                 \beta<\eta,\qquad 2\beta<1+\eta.
\]
Indeed \(d\ll n^\beta\), so the terms have exponents \(\beta+1\) and \(2\beta+4C_0/(D_0+1)\) (plus the arbitrarily small divisor loss). All previous sampling and correct complete-reference statements hold under these sharper inequalities. For indicator rosters with \(D=n^{5+\delta+o(1)}\), \(0<\delta\le1\), take heavy threshold \(n^{1+\delta-\varepsilon}\) and any \(\beta<\delta-\varepsilon\); choosing \(\beta=\delta-2\varepsilon>0\) makes (5) a true \(n^{5+2\varepsilon+o(1)}\) upper for this auxiliary observer. A corresponding above-scale lower is not obtained. In particular the fixed exact-lag denominator weight at this prime is still not newly supplied.

The additive version of the projection **itself** presents no difficulty before applying the unary cold mask: with original root-product weights and a fixed \((s,r)\), put
\[
 H_{Q,s,r}(\alpha)=\sum_{u\bmod Q}
 \left|\sum_{x\equiv u\bmod Q} w_x
 e\big(f(x)\alpha+(sx+rx^2)/p\big)\right|^2\ge0,
\quad B_t=\widehat{H_{Q,s,r}^{\,2}}(t).
\]
For \(p\nmid m\), because every integrand \(H_{Q,s,r}(\alpha)^2H_{Q,s,r}(\alpha+v)^2\) is nonnegative, the exact lattice projector gives
\[
             \sum_{mp\mid t}|B_t|^2\ge p^{-1}\sum_{m\mid t}|B_t|^2 .
\]
Here the sums include \(t=0\). This observation is not a transfer theorem: the four-root cold mask generally does not preserve this nonnegative square, and the before-mark loss \(o(D)\) is too weak to deduct from a new \(D/p\) lower.

A mere joint variance above the private reference (7) is insufficient even with a genuinely cold array. Let \(V=\mathbb F_{p^2}\) identified linearly with \(\mathbb F_p^2\) and let \(\varphi=\chi_{\mathbb F_{p^2}}\) be its quadratic multiplicative character extended by zero. Let \(\nu(z)=\lambda(1+\epsilon\varphi(z))\), \(0<\epsilon\le1\). It is nonnegative, has total \(U=\lambda p^2\), and has maximum \(\le2U/p^2\). Its additive Fourier magnitude off zero is exactly \(\epsilon\lambda p\), by the elementary finite-field Gauss identity; hence \(V_{hg}=\epsilon^2\lambda^2(p^2-1)\asymp_\epsilon U^2/p^2\). Nevertheless for **every** translation-invariant difference observer \(\mathcal J\) on this plane with \(\mathcal J(0)=0\) and \(\sum_z\mathcal J(z)=0\),
\[
       \sum_{z,z'}\nu(z)\nu(z')\,\mathcal J(z-z')=0
\]
by additive Plancherel and constant spectrum off zero. This includes every fixed \(\mathcal K_{c_0}\) in (3), every linear reparametrization of it, and any linear combination of those tests. In particular a power gain over the reference in \(V_{hg}\) alone is not an abstract forcing input; it must detect actual directional or finer spectral nonflatness. This is a finite-array obstruction, not an assertion that an unrestricted original integer optimizer realizes this array.
