# Named deep folded rectangles and independent Kummer classes

**Unrestricted scalar \(E_8\) remains open.** Part I puts two genuinely off-diagonal internal transitions at the **same fresh prime** on one original, named deep cell. Its rectangle has sixteen distinct physical roots and its literal folded holonomy has an exact old-prime depth, is locally a power, and is not a global power. Part II instead uses **one original octet**, on the same kind of named deep cell, to get arbitrarily many independent global Kummer classes, exactly one of the specified generators ramified at the named old prime. Neither part prices an unrestricted record-dependent menu. The normalized rectangle mass is not a count of original octets nor an \(E_{16}\) assertion.

## Setup

Write \(f(z)=z^3+\kappa z\) in the original integer normalization. For a true four-root row \(E=(a,b;c,d)\), use
\[
s=f(a)-f(b)-f(c)+f(d),\qquad
N_E=(c-d)(a^2+ab+b^2+\kappa)-(a-b)(c^2+cd+d^2+\kappa).
\]
Use the genuine trimmed original level stock at \(s\ne0\), with the exact fixed-\((s,N)\) divisor bound of the [fixed-CM split receiver](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md). In particular the hypothesis includes its exact zero/exceptional-fibre exclusions. The actual scalar uses \(0\le w_E\le1\), \(B_s=\sum_{E:s(E)=s}w_E\), \(T=\sum B_s^2\ge n^{5+\delta-o(1)}\), \(W_1=\sum B_s\le n^{4+o(1)}\), with physical roots of polynomial height \(M\le n^C\); write \(L=n^{o(1)}\) for fixed-parameter divisor and arithmetic losses. The conclusions hold also for the fixed symmetric weighted version of that stock, not arbitrary coupled weights. The actual fixed-\((s,\text{one raw root in a specified slot})\) count is \(Ln\): for each of the \(n\) possibilities in the other slot of its binary chord, read the complementary binary score, with \(L\) possibilities when nonzero. The zero score permits at most \(O(1)\) mates of the fixed root and \(O(n)\) complementary pairs. Internally repeated roots likewise cost \(Ln\) per level: a cancelling repeated pair leaves a nonzero binary score; a same-sign repeat leaves a binary score depending nontrivially on the repeated root, and hence zero for at most three choices of that root. For a binary sum of sign-adjusted depressed cubic values, the divisor bound here is simply \(f(u)+f(v)=(u+v)(u^2-uv+v^2+\kappa)\); at zero the two algebraic alternatives cost \(O(n)\).

Fix a prime exponent \(\ell\), and choose \(0<c<\min(\delta,1,(1+\delta)/4)\). The [deep angular lower, §4](https://github.com/Su-long-ai/math/blob/59705d84acaeafb975dd76ad10f21632e5be6afb/notes/support-folded-angular-shift.md) supplies one globally fixed \(j>0\), one named \(p\equiv3\bmod4\) at \(P=\exp\sqrt{\log n}\), and \(h=(c+o(1))\sqrt{\log n}\), with \(h\equiv1\bmod 2\ell\). Indeed taking \(h\) in this progression only changes its bounded rounding in the indicated Fejér argument. There is true ordered octet mass
\[
 W_0\ge Tn^{-c-o(1)}
 \quad\text{on}\quad y-x-js\equiv jp^h s\bmod p^{h+1},\qquad p\nmid js,
 \quad x=N_E,\ y=N_F. \tag{1}
\]
The name \(p\) is selected from a subpower dyad. The integers \(j, x,y,s\) have polynomial height. No assertion that \(p^h\) is above the root height is needed.

## I. Same old cell, two independent physical shifts, one fresh prime

Split (1) into **complete physical products** \(\mathcal A_i\times\mathcal B_i\) indexed by \(i=(s,a)\): in the first bin \(x/s\equiv a\bmod p^{h+1}\), in the second \(y/s\equiv a+j(1+p^h)\bmod p^{h+1}\). Write each mass \(A_i,B_i\), so \(W_0=\sum A_iB_i\) and each one-sided sum is \(\le W_1\). Fix a small \(\eta>0\) with \(\rho=\delta-c-\eta>0\). Discard bins with \(\min(A_i,B_i)<n^{1+\rho}\) at cost \(2W_1n^{1+\rho}=o(W_0)\). Before this trim we may delete second-side \(y/s=j\): by the exact \((s,N)\) bound its total cost is \(LW_1=o(W_0)\). Below \(W_0\) denotes the retained mass.

An ordered rectangle in bin \(i\) has original physical vertices \(E,E'\in\mathcal A_i\), \(F,F'\in\mathcal B_i\) and weight
\[
\frac{w_Ew_{E'}w_Fw_{F'}}{A_iB_i}. \tag{2}
\]
The total in the bin is \(A_iB_i\). All four of its original edges already satisfy (1). Take a disjoint dyad of fresh primes \(q\in[Q,2Q]\), \(Q=n^\beta\), with \(0<\beta<\rho/4\). Put \(D=\lceil(\log(3n))^2\rceil\). For a bin on the first shore, \(C^A_{q,k}\) sums ordered products of its actual row weights under \(x'-x\equiv ks\bmod q\). Define \(G^A=C^A_{q,0}\) and \(F^A=\sum_{k=1}^D\lambda_k C^A_{q,k}\) for \(\lambda_k=2(D+1-k)/(D(D+1))\); similarly for \(B\). For \(q\nmid s\) Fejér positivity gives \(F^A\ge A_i^2/q-G^A/D\), and \(F^A\ge0\). Thus
\[
 F^A F^B\ \ge\ A_i^2 B_i^2/q^2-(A_i^2G^B+B_i^2G^A)/(qD).
\]
This remains valid when a lower bracket is negative, by replacing it by its positive part before multiplying. Weight by \(q\log q/(A_iB_i)\) and sum. The principal contribution is \(\gg W_0\); the omitted \(q\mid s\) costs \(O(W_0\log M/Q)\) here. For nonzero **exact** \(x'-x\), \(\sum_{q\mid x'-x}\log q\ll\log M\), so the first-shore error is \(\ll W_0\log M/D\), and likewise on the other shore. For exact equality \(x'=x\) the bound is \(G^A_\mathrm{equal}\le LA_i\), hence the error from both shores is \(\ll L QW_1/D\). No residue-uniformity hypothesis has entered.

Now remove any exact \(x'-x=ks\) or \(y'-y=ks\) in the positive average. Each deleted transition has at most \(L\) companions at each prescribed \(k\), after conditioning on the first row; the other shore costs at most its squared mass. The total cost is \(\ll LQ^2 W_1=o(W_0)\). Thus we can fix one global pair \(1\le k_A,k_B\le D\), with \(q\)-weighted genuine rectangle mass \(\gg W_0\), where
\[
 q\mid x'-x-k_As,\quad q\mid y'-y-k_Bs,\qquad
 (x'-x-k_As)(y'-y-k_Bs)\ne0,\quad q\nmid s k_A k_B. \tag{3}
\]
Every real rectangle has \(O_{C,\beta}(1)\) such \(q\) names by either nonzero integer dividend. With (2), the relative weight of any physical root repeat in an unmarked bin is \(O(Ln/\min(A_i,B_i))\), including within-row repeats by the setup bounds. After attaching \(q\log q\) and using the name bound, the corresponding marked loss is \(O(Q\log Q\, n^{-\rho+o(1)}W_0)=o(W_0)\). We have not presumed actual marginal injectivity at \(q\).

For \(x_1=x,x_2=x',y_1=y,y_2=y'\), put
\[
 \Delta_{ij}=y_j-x_i-js,\quad B_{ij}=x_i(y_j-js)+s^2,\quad I_{ij}=2\Delta_{ij}B_{ij},\qquad
 \mathcal R=I_{11}I_{22}/(I_{12}I_{21}).
\]
All \(I_{ij}\) are nonzero, \(v_p I_{ij}=h\), and \(I_{ij}/p^h\equiv2js(x_i^2+s^2)\bmod p\); here \(p\equiv3\bmod4\) guarantees the bracket is a unit. Put \(r=x'-x,\ t=y'-y\); they are multiples of \(p^{h+1}\) and are nonzero by the unit shifts in (3). The exact determinant identities are
\[
 \Delta_{11}\Delta_{22}-\Delta_{12}\Delta_{21}=rt,\qquad
 B_{11}B_{22}-B_{12}B_{21}=s^2rt.
\]
The two multiplicative rectangle quotients minus one have valuations \(v_p r+v_p t-2h\) and \(v_p r+v_p t\) respectively. The valuation of their product minus one is the smaller of these distinct positive integers. In particular
\[
 \boxed{\,v_p(\mathcal R-1)=v_p r+v_p t-2h\ \ge2.\,} \tag{4}
\]
Thus \(\mathcal R\ne1\) and \(\mathcal R\in\mathbb Q_p^{\times\ell}\) for sufficiently large \(p\), by Hensel at 1. No precision upper on \(r,t\) is assumed.

We may also require \(\mathcal R\notin\mathbb Q^{\times\ell}\), **on the same stock**, as follows. Put \(X=x/s,\ Y=y/s\). A corner is \(I=2s^3(Y-X-j)(1+X(Y-j))\). On two fixed lower rows \(Y,Y'\ne j\), the quotient as a function in \(X\) has four rational simple zero/pole sites unless the two sets \(\{Y-j,-1/(Y-j)\}\) and \(\{Y'-j,-1/(Y'-j)\}\) meet. Within a set the roots are distinct over \(\mathbb Q\); between sets a meeting restricts \(Y'\) to at most two values. Its exact raw multiplicity is \(L\). For every other pair of lower rows and fixed first upper row, the global power condition on \(\mathcal R\) leaves at most \(L\) second upper rows by the four-site estimate below. Consequently global-power rectangles in (2) cost at most \(L\sum_i(A_i+B_i)\) before attaching \(q\). After the bounded actual name multiplicity this is \(\ll Q\log Q\,L W_1=o(W_0)\). Finally forgetting \(q\) preserves a mass
\[
 \gg_{C,\beta} W_0/(Q\log Q)\ \ge\ n^{5+\delta-c-\beta-o(1)}
\]
in the genuinely normalized **sixteen-root** measure. The old \(p\) is common, whereas the fresh prime \(q\) can depend on the full rectangle. Neither the principal bank nor the fresh shifts were chosen after inspecting an individual edge.

## II. One original octet: independent classes with only the first generator ramified

Return to the original octet measure (1), without a rectangle. For any fixed \(K\ge1\), define global shifts \(j_i=j-i^\ell\) and actual classes
\[
 u_i=(y-x-j_i s)/s=Y-X-j_i,\qquad 0\le i<K .
\]
There are no zero arguments on (1) for \(p>K\): \(v_p(u_0)=h\), and \(u_i\equiv i^\ell\bmod p\) for \(1\le i<K\). Thus the prescribed generators \(i>0\) are local \(\ell\)-powers, whereas \(v_p(u_0)\not\equiv0\bmod\ell\). This statement uses the actual valuation at the **same named** \(p\), not only a Frobenius sign imposed by a new calibration.

The global independence is proved **before** restricting to (1). Fix a nonzero exponent word \((a_i)\bmod\ell\). Its relation is the exact event \(\prod_i(Y-X-j_i)^{a_i}\in\mathbb Q^{\times\ell}\), with only nonzero arguments tested. If \(r\ge2\) entries are active, take two lower rows \(Y,Y'\). Outside \(Y-Y'\in\{j_i-j_{i'}\}\), the quotient of these two products in the common unknown \(X\) has \(2r\) distinct rational branch sites with nonzero exponents modulo \(\ell\) and no ramification at infinity. Thus at most \(L\) common upper rows. For each first lower row, exceptional partners have total weight \(O_K(L)\) by exact \((s,N)\) multiplicity.

If there is one active entry, a single edge relation is equivalent to \(Y-X-j_i\) being an \(\ell\)-power. For odd \(\ell\) use three distinct lower values and exponents \(1,1,\ell-2\); their three branch sites are distinct and infinity is unramified. For \(\ell=2\) use four distinct lower values and exponent \(1\) at each. Once again the common upper count is \(L\). These are exactly the genus-one exceptions \((\ell,k)=(3,3),(2,4)\) or the higher-genus range covered below.

Here is the weighted count. On a level of mass \(B\), let \(m\) be the weight of the relation graph and \(d(E)\) the sum of lower neighbor weights. In the first case, expansion of \(\sum w_E d(E)^2\) gives \(\ll L B^2\): ordinary lower pairs have common upper weight \(\le L\) and exceptional lower pairs have total weight \(\ll L B\) and common upper weight \(\le B\). Then \(m^2\ll LB^3\). In the singleton case, with \(t=3\) or 4, while forming \(t\) ordered neighbors with different \(Y\)'s, each previously chosen \(Y\) removes at most \(L\) mass. Hence \(\sum_E w_E(d(E)-tL)_+^t\le LB^t\), so \(m\le tLB+L^{1/t}B^{2-1/t}\). Summing uses
\[
 \sum_s B_s^{2-1/t}\ \le\ W_1^{1/t}T^{1-1/t}.
\]
All relations for a fixed word therefore cost \(LT n^{-(1+\delta)/4+o(1)}\), uniformly in the polynomial-height shift \(j\). The finite union over words is negligible in (1) by \(c<(1+\delta)/4\). Thus (1) retains mass at least \(Tn^{-c-o(1)}\) with all \(K\) classes independent. The uniformity just proved also permits a diagonal choice \(K=K(n)\to\infty\) sufficiently slowly, e.g. choose consecutive thresholds for each fixed \(K\) at which its combined losses are below any fixed fraction of the power margin, keeping \(K<p\) and \(K^\ell\) polynomial. No prescribed rate for growing \(K\) is asserted.

Over \(k_0=\mathbb Q(\zeta_\ell)\) the rational classes still inject, by taking the norm and using \(([k_0:\mathbb Q],\ell)=1\). The compositum obtained by adjoining their \(\ell\)-th roots has degree \(\ell^K\) over \(k_0\). At **every** place above the named \(p\), the first cyclic extension is totally ramified (valuation prime to \(\ell\)), and every other indicated extension splits, by local Hensel. Inertia in the compositum is cyclic of order \(\ell\), on the first generator only. Of course any word with nonzero first coordinate also ramifies. This conclusion is on eight original roots only; it does not claim those \(K\) classes independently on all four edges of Part I.

## Arithmetic input: fixed-degree cyclic branch estimate

For a fixed prime \(\ell\), a cyclic curve \(w^\ell=C R(z)\) with \(k\) distinct rational branch sites and nonzero local exponent modulo \(\ell\) at each, and polynomial-height data, has \(L\) rational input values of polynomial height when \(g=(\ell-1)(k-2)/2\ge2\). The same bound holds in the two genus-one cases used above. To recall the rank justification of the cyclic receiver: over the fixed \(k_0\) the branch points above the \(k\) sites are rational and totally ramified. Their differences lie in \(J[\lambda]\), \(\lambda=1-\sigma\), with \(\sigma\) the deck generator. Branch-supported degree-zero divisors modulo \(\ell\) have dimension \(k-1\); principal relations have dimension one because a function with branch-supported divisor is a deck eigenfunction, and hence \(w^a R_0(z)\). Its valuation vector mod \(\ell\) is the multiple \(a\) of the vector of branch exponents. Accordingly the differences give \(\ell^{k-2}\) points. This is the full kernel: on rational homology the invariant part is zero (quotient \(\mathbb P^1\)), so the characteristic polynomial of \(\sigma\) is \(\Phi_\ell^{k-2}\) and \(\deg\lambda=\ell^{k-2}\). All cover models have good reduction outside \(\ell\) and primes in the coefficients, twist, and pairwise branch determinants: there the branch sections are disjoint and the prime-to-characteristic cyclic cover has smooth normalization. This fixed number of nonzero polynomial-height data gives a place set of size \(O(\log M/\log\log M)\). At good places away from \(\ell\), Kummer classes from \(J(k_0)/\lambda J(k_0)\) are unramified by finite étale lifting on the abelian scheme. With the displayed constant kernel, the fixed-field \(S\)-unit and ideal class count bounds this quotient by \(\ell^{O_{\ell,k}(1+|S|)}\). Since the free rational Mordell–Weil space has characteristic polynomial \(\Phi_\ell^{r/(\ell-1)}\), the index on the free lattice is \(\ell^{r/(\ell-1)}\); thus \(r=O_{\ell,k}(1+|S|)\). Apply [Dimitrov–Gao–Habegger, Thm. 1.1](https://arxiv.org/pdf/2001.10276v3) to the whole smooth curve over \(k_0\); a rational branch point provides the base for the Abel–Jacobi map.

For four sites and \(\ell=2\), send one branch point to infinity and use the cubic Weierstrass equation with the others as its three rational roots after a constant scaling. For three sites and \(\ell=3\), put the sites at \(0,1,\infty\). The exponents mod 3 are all equal, and inverting the Kummer presentation if necessary gives \(w^3=Cz(1-z)\). The model \(X=-4Cw,\ V=4C^2(2z-1)\) has \(V^2=X^3+16C^4\) and nonzero rational 3-torsion. These transforms, their inverses on the tested affine locus, and integral Weierstrass coefficients after constant denominator scaling have polynomial height. A rational input of polynomial height with a \(k_0\)-valued lift in our event gives a polynomial-height point on these models (the height of a root is the defining power height divided by the exponent). Use [M. Dujella, Thm. 1.1](https://arxiv.org/pdf/2312.03655) over the fixed field with a bound \(B=M^{O_{\ell,k}(1)}\) larger than the exponential model height and tested point heights. Any finite removed projective or branch sites cost \(O_{\ell,k}(1)\) in the input. All polynomial-height constants here are fixed for each \(K,\ell\); there is no uniform claim as degrees go to infinity.

## Exact regression

Run `python -B experiments/check_support_named_depth_kummer_rectangle.py` (Python 3 and SymPy). It checks the exact valuation and angular digits of genuine private rectangles for \(\kappa=0,2,-3\), two true independent internal shifts at one fresh prime, and a single genuine octet with six independent quadratic classes and exclusively the first ramified at its named depth-three prime. The finite examples certify these identities and scopes, not asymptotic original excess.
