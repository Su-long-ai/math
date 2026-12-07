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
