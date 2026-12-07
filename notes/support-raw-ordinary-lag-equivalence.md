# Equivalence of the raw diagonal and one true ordinary-defect bin at the exact old lag

**Unrestricted scalar eighth moment OPEN.** The large \(D_{Q;m}\) branch is equivalent, up to \(9^{\omega(Q)}\), to concentration in a single **predetermined** ordinary-defect class \(h=0\bmod Q\) on the full actual lag rosters. The matchings can vary across primes with no loss of conductor or independent-weight assumption.

Let \(f(X)=aX^3+bX^2+cX+e\) be the fixed integral cubic, \(Q\) squarefree and prime to \(6a\), and \(m\) preselected with \(Q\mid m\). On the true upper lag quartets \(P=(x,y;u,v)\) write
\[
t(P)=f(x)-f(y)-f(u)+f(v),\qquad h(P)=x-y-u+v,
\]
with \(w(P)=w(x)w(y)w(u)w(v)\) the original nonnegative weights. Write \(R_t(h_0)\) for the mass at exact \(t\) and \(h(P)\equiv h_0\bmod Q\), and \(r_t\) for the unrefined mass. Let \(A_t\) denote the mass with \(x\equiv u,\ y\equiv v\bmod Q\). Thus \(T_m=\sum_{t:m\mid t}r_t^2\) is the original co-bin, \(D_{Q;m}=\sum_{t:m\mid t}A_t^2\) is [the actual raw-diagonal majorant](support-literal-alternate-rootwise-crt-splice.md#5-exact-extra-actual-lag-projectors-and-weighted-short-windows), and \(O_{Q;m}=\sum_{t:m\mid t}R_t(0)^2\). The following is unconditional:
\[
                   D_{Q;m}\ \le\ O_{Q;m}\ \le\
                               9^{\omega(Q)}D_{Q;m}.          \tag{1}
\]

## 1. Three true local matchings, with arbitrary CRT assignment

If \(h(P)=0\bmod p\), write \(j=x-y=u-v\), \(S=x+y,\ V=u+v\) modulo \(p\). As \(p\mid t(P)\) in the actual old bin,
\[
   0=t(P)=\frac{j(S-V)(3a(S+V)+4b)}4\quad\bmod p.
\]
The three factors respectively give the genuine pairings
\[
 \begin{array}{lll}
  x\equiv y,&u\equiv v;&\\
  x\equiv u,&y\equiv v;&\\
  x\equiv -v-\frac{2b}{3a},&y\equiv-u-\frac{2b}{3a}.&
 \end{array}
\]
Each implies the original \(h(P)=t(P)=0\bmod p\). The affine reflection in the third is a permutation of the actual residue ring; no replacement of the original integer roots is made. Three perfectly valid matchings may overlap in residue-degenerate cases. Use their **union**, not an assertion of disjointness. Different prime factors may require entirely different pairings.

For an assignment \(\alpha\) of one matching to every \(p\mid Q\), let \(r_{t,\alpha}\) be the real mass at lag \(t\) obeying it. With
\[
 \Gamma_r(\beta)=\sum_{x\equiv r\bmod Q} w(x)e(\beta f(x)),\qquad
 H_Q(\beta)=\sum_r|\Gamma_r(\beta)|^2,
\]
fold the actual quartic generating function \(P_\alpha(\beta)=\sum_t r_{t,\alpha}e(\beta t)\) by root residues. Its terms are products of four \(\Gamma\)'s with the actual conjugation signs. Each prime contributes two independent edge variables, one for each pair; each such variable is in exactly two root vectors and is possibly reflected in one of them. Each root vector has one variable per prime. A common CRT support or independent factor profiles are **not** assumed.

Here is the elementary read-two inequality in precisely this layout. Group the edge variables according to the six edges of the complete graph on four roots; a missing edge has a singleton variable. Calling the six grouped variables \(a_{12},a_{34},a_{13},a_{24},a_{14},a_{23}\), first sum over the first two of them, so the four-function sum becomes the inner product, over the other four coordinates, of the two contracted products. Their \(\ell^2\) norms are at most the products of the separate \(\ell^2\) norms of the corresponding two functions, by Cauchy in \(a_{12}\) or \(a_{34}\), then summing over their respective remaining disjoint coordinate sets. Hence the full absolutely valued contraction is at most the product of all four \(\ell^2\) norms. The maps assigning CRT residues to one root (including affine reflections) are bijections, so its root norm is exactly \(H_Q^{1/2}\). Thus
\[
                                 |P_\alpha(\beta)|\le H_Q(\beta)^2 .
\]
Let \(\Pi_m\) be the **positive** shift average over \(j/m\). Pointwise \(|\Pi_m P_\alpha|\le\Pi_m H_Q^2\), giving
\[
                \sum_{t:\,m\mid t}r_{t,\alpha}^2
                 \le\|\Pi_m H_Q^2\|_2^2=D_{Q;m}.
\]
On each genuine \(m\mid t\) the ordinary-zero bin is the union over at most \(3^{\omega(Q)}\) assignments; positivity and the triangle inequality in the common \(t\)-\(\ell^2\) prove the upper bound in (1). The lower bound is the second matching at every factor. No discarding a proper subproduct to get a single global recut is required.

This is a statement for the raw-product weights and the preselected positive \(m\)-projector. It does not directly apply to an arbitrary exact-\(t\) truncated signed sum or to a different pair selection depending on the unknown opposite row. The two-frequency **exact** ordinary equality can be paid by e.g. the elementary cubic triple divisor argument in [the upstream D8 audit, F4](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md), but that does not count this ordinary *congruence* at the needed scale. See also [Lai–Wu v1, Theorem 1.1](https://arxiv.org/html/2611.32210v1) for the independent two-continuous-frequency bound: an absolute exact ordinary equality integral is not automatically a bound on the single true \(h=0\bmod Q\) bin under \(m\mid t\). The upstream large *common value residue* assumption is also different from these paired matches.

## 2. The same upper for any fixed ordinary residue

For any other preselected \(h_0\bmod Q\), one still has
\[
                    \sum_{t:\,m\mid t}R_t(h_0)^2
                     \ll C_0^{\omega(Q)}D_{Q;m}.              \tag{3}
\]
There is no assertion of the reverse inequality for \(h_0\ne0\). Instead of factor matchings, fold the original \(h_0\)-condition **together with \(Q\mid t\)**, the latter being automatic in \(\Pi_m\). Write the positive pair as \((x,v)\) with sum \(s\), and the negative pair as \((y,u)\) with sum \(s-h_0\). At a prime, the value-sum polynomial \(f(x)+f(s-x)\) is quadratic in \(x\) with leading coefficient \(3as+2b\). If both pair polynomials have nonzero quadratic leading coefficients, the required equality of their two value sums is a graph on the two first-root variables of maximum degree two in both directions. The total folded operator norm at fixed generic \(s_D\) is at most \(2^{|D|}\) on that set of factors \(D\).

If a leading coefficient vanishes at a factor in \(S\), the positive pair sum \(s_S\) there is forced to one of at most two explicit residues (\(-2b/(3a)\) or \(h_0-2b/(3a)\)). Partition into those possibilities and take absolute values, dropping the score equation **only on those factors** when taking an upper bound. For a fixed resonance pattern the folded positive vector has the pointwise marginal majorant
\[
 N_{s_D}(x_D)=\sum_{x_S}
    |\Gamma(x_D,x_S)\Gamma(s_D-x_D,s_S-x_S)|
 \le \|\Gamma(x_D,\cdot)\|_2\,\|\Gamma(s_D-x_D,\cdot)\|_2 .
\]
Thus \(\sum_{s_D,x_D} N_{s_D}(x_D)^2\le H_Q^2\). The same holds on the negative side at \(s_D-h_{0,D}\). Apply the bounded graph norm in \(D\), then Cauchy in \(s_D\); sum the bounded-exponential number of patterns. The whole quartic generating function on \(Q\mid t,\ h\equiv h_0\) is bounded by \(C_1^{\omega(Q)}H_Q^2\) in absolute value, pointwise in \(\beta\). The same positive \(m\)-projection proves (3). In particular this does not discard the genuine \(t\)-filter or pay separately for the exact scalar levels. It also cannot be applied at no cost to a different unknown residue \(h_0(t)\) for each exact \(t\).

## 3. High \(D\) supplies a genuine ordinary nonprincipal conductor

Set
\[
       B_t(s)=\sum_{P:t(P)=t}w(P)e_Q(sh(P)),\qquad
       \operatorname{cond}(s)=Q/\gcd(s,Q)
\]
with \(\operatorname{cond}(0)=1\). For \(K\ge1\) let \(N_K=\sum_{d\mid Q,d\le K}\varphi(d)\). Exact character orthogonality and \(\|B_t(s)\|_{\ell^2_{t:m\mid t}}\le\sqrt{T_m}\) give
\[
 \frac1Q\sum_{\operatorname{cond}(s)>K}\ 
        \sum_{t:\,m\mid t}|B_t(s)|^2
 \ \ge\ \left(\sqrt{D_{Q;m}}-\frac{N_K}{Q}\sqrt{T_m}\right)_+^2. \tag{2}
\]
Indeed \(R_t(0)=Q^{-1}\sum_s B_t(s)\); apply the triangle inequality in the original exact lag norm to the \(N_K\) low modes, and Cauchy to the remaining at most \(Q\) modes. The raw lower in (1) then gives the result.

For example if \(D_{Q;m}\ge Q^{-2+\gamma}T_m\) for fixed \(\gamma>0\) and \(Q^{o(1)}\) divisor counts, a cutoff \(K=Q^{\gamma/3}\) gives a true mode of conductor \(>K\) with absolute scalar quadratic \(\sum_{t:m\mid t}|B_t(s)|^2\gg D_{Q;m}\). This quantity is precisely the original octet sum with factor \(e_Q(s(h(P)-h(P')))\). Both physical four-root halves still have the same exact old lag and original weights. At a prime the left side of (2), \(K=1\), is exactly the [centered ordinary-defect reference](support-literal-alternate-rootwise-mode-haar.md#3-no-additive-h-mode-exact-ordinary-defect-variance), not a random-subset RMS.

Inequality (2) yields an actual ordinary phase departure when the raw-diagonal ratio is too large, rather than inferring that a selected first-digit literal \(H'\) mode must be large. A matching upper for this ordinary mode, at the same old mark and useful relative to \(T_m/Q^2\), or an effective true short ordinary-defect menu, is still needed. Neither the matchings nor the ordinary departure alone price unrestricted scalar excess.

[Finite regression](../experiments/raw_ordinary_lag_equivalence.js): 37,735 local quartet gates, 45 arbitrary entangled CRT assignments, 3,764 true marked integer quartets, nine exact old-cut comparisons covering all ordinary residue bins, and 27 conductor tests. The finite checks test the exact gates and normalization, not the analytic proof by tensor Cauchy.
