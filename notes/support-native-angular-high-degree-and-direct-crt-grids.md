# High physical degree and a direct-axis two-prime grid on the original cubic band

**Unrestricted scalar eighth moment: OPEN.** This is a genuine high-angle **lower/structure** theorem, at the same amplitude, with the same original \(F\), the same angle set, and each native ledger evaluated at its own actual phase. It does not supply low prime-power entropy or any general eighth upper. The near-full regime also has a distinct [strong single-shift overlap theorem](../checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md); we explain the comparison below.

Use the notation and typical-bank arithmetic inputs of [the original synchronized test](../checkpoints/original-one-native-winner-two-true-high-angles-and-ledger.md). Let \(T=\int|F|^8=n^{5+\delta}\), \(0<\delta\le1\), and let \(E\) be any measurable original set with \(V\le |F|<2V\), \(T_E\gg T/L\). The letter \(L=M^{o(1)}\) may absorb fixed powers of divisor and dyadic losses. Work at polynomial height. Let \(p\asymp P=n^\rho\), \(1<\rho<1+\delta\), \(q=p^2\), \(Q_p=pq=p^3\), and \(s>0\) fixed small, with \(\rho<1+\delta-s\) by fixed slack. The true
\[
 W_p=\sum_{p\mid t}r(t)^2\asymp_L T/P,\qquad U_p=\sum_{g\ne0}r(pg)\ll L n^4/P
\]
hold on the typical bank, as does the cited proper-stock deletion bound. Either use the full centered \(\gamma_p(a)\), or the actual proper \(\gamma_p(a)\). It is even and bounded in absolute value by \(W_p\). All estimates for a graph use **only its chosen** ledger. At each \(p\) fix a symmetric forbidden numerator menu, always including 0, of size \(o_L(p^3 Tn^{-8-2s})\) with fixed power margin. No claim is made that an additional menu fits without checking this size.

Define the winning graph \(G_p\) on the original real circle: a physical step \((a+iq)/(pq)\), \(i\bmod p\), is allowed if the numerator \(a\bmod q\) is outside the menu and
\[
                    \gamma_p(a)\ge cL^{-1}T^2 n^{-8-2s}.                 \tag{1}
\]
Here \(cL^{-1}\) is small enough uniformly in the bank. Physical steps, including different lifts of a single allowed numerator, are distinct real angles modulo 1.

## 1. A hereditary average degree at the physical-orbit scale

For any measurable \(E'\subset E\) with \(T'=\int_{E'}|F|^8\ge Tn^{-s}\), the Haar-average number of actual \(G_p\)-neighbours inside \(E'\) is at least
\[
 \frac1{|E'|}\int_{E'}\deg_{G_p[E']}(\theta)d\theta
             \ \gg\ L^{-1} Q_p\,\frac{(T')^2}{T n^8}
             \ \ge L^{-1}Q_p Tn^{-8-2s}.                               \tag{2}
\]
This is stronger than an independence bound: the number on the right does not have to be traded for \(D+1\) independent colour classes. The exponent remains the natural physical orbit occupancy scale at near-full amplitude; it is not a proof that the degree exceeds its expected-background order.

Indeed take \(J_{E'}\) and \(h_{E'}\) from the synchronized proof, \(S=\int J_{E'}^2\ge T'/p\). Its Hölder step gives \(q^{-1}\sum_{a}h_{E'}(a)\gamma_p(a)\gg S^3/(L U_p^2)\); the exact self and the proper-stock deletion are power-small by the assumptions on \(\rho,s\), as in that proof. Each forbidden numerator costs at most \(S W_p/q\); the stated size budget suffices since
\[
 \frac{q S^2}{L W_pU_p^2}\gg L^{-1}p^3Tn^{-8-2s}.
\]
Next remove all remaining \(a\) with \(\gamma_p(a)\) below (1). Because \(h_{E'}(a)\in[0,S]\), the discarded positive part is at most \(S\) times that threshold; all negative terms can only help. The surviving product remains \(\gg S^3/(L U_p^2)\). Dividing by \(W_p\) bounds the surviving mean of \(h_{E'}\) from below. But
\[
 \frac1q\sum_{\text{winning }a} h_{E'}(a)
 \le \frac{(2V)^8}{pq}\int_{E'}\deg_{G_p[E']}(\theta)\,d\theta,
\]
by the *actual* sum over the \(p\) lifts. Combine these estimates, \(T'\asymp V^8|E'|\), and the typical input bounds to get (2).

Consequently for a small fixed factor (absorbed in \(L\)) in
\[
                         D=L^{-1} P^3 Tn^{-8-2s},                     \tag{3}
\]
the subset of \(E\) with fewer than \(D\) physical neighbours in \(E\) has mass below \(Tn^{-s}\) for every such prime. Averaging the exceptional sets gives the same vertices with many neighbours at most primes; this does not require a union-bound loss by the bank size. At typical superlinear \(p\), the [original periodic-aperture pointwise orbit bound](../checkpoints/original-true-spectrum-periodic-apertures.md) gives at most \(Lpn/V^2\) actual high neighbours for any one numerator, as those lifts all lie in one \(p\)-orbit. Indeed \(D_p\ll Ln\) by averaging the original true chord divisor budget and \(D_{p^i}\le D_p\). Thus the corresponding bound on **distinct numerators** at the same vertices is \(L^{-1}P^2TV^2 n^{-9-2s}\). A tree may instead use different physical lifts: on disjoint prime levels CRT uniqueness is for the physical prime-power components, so different lifts at one level still give distinct endpoints.

## 2. Exact-rational high differences of the original raw sum

Let \(\theta\) have \(D_1\) physical neighbours \(\theta+u_i\in E\) at a single \(p\), and put \(v_i=(e(f(x)u_i))_{x\in A}\). The \(v_i\) have norm \(\sqrt n\) and projections of modulus at least \(V/\sqrt n\) on the unit vector from the original phase \(\theta\). The largest eigenvalue of \(\sum_i v_i v_i^*\) is at least \(D_1 V^2/n\), so
\[
                 \sum_{i,j}|F(u_i-u_j)|^2\ge D_1^2 V^4/n^2 .
\]
If \(D_1\gg (n/V)^4\) with a sufficiently large fixed factor, discard the exact diagonal \(D_1 n^2\). Since \(|F|\le n\), at least \(cD_1^2(V/n)^4\) genuine non-diagonal ordered pairs have \(|F(u_i-u_j)|\ge c V^2/n\). Each difference has at most \(D_1\) representations, giving at least \(cD_1(V/n)^4\) **distinct exact rational** high values of the same unshifted \(F\) on the group of order \(p^3\). The order may be a proper nontrivial divisor of \(p^3\); no assertion of primitiveness is made. Also their differences need not be winning \(\gamma_p\) edges.

For example, typical \(p\) satisfies the pointwise \(p^3\)-orbit second bound \(Ln\), so the entire rational high-difference set has size at most \(LQ_p n^3/V^4\). By Cauchy the true additive energy of this one neighbour set in \(\mathbb Z/Q_p\) is therefore \(\gg L^{-1}D_1^4 V^{12}/(Q_p n^{11})\). This can beat the diagonal by a power, but it neither gives a near-linear doubling bound for the neighbour set nor forces low projection entropy of \(f(A)\).

## 3. Joint peeling, short valid paths, and one directly winning axis

Fix any two different typical primes \(p_1,p_2\) from this bank, with \(Q_i=p_i^3\), and put \(Q=Q_1Q_2\). Use the same original \(E\) for both. In each finite \(Q\)-orbit of the true circle, recursively remove any point with fewer than \(D\) neighbours in either graph on the still present points, using a fixed finite ordering and recording one violating index. This has a measurable implementation by using the base in \([0,1/Q)\) and the fixed order of the \(Q\) lifts. There is **no accumulating deletion loss over the rounds**: for each \(i\), on the entire set \(R_i\) of points assigned to that graph, every point has fewer than \(D\) neighbours that are removed later, because all were still present when it was removed. Orienting in deletion order and integrating over the orbits bounds the Haar-average degree of \(G_{p_i}[R_i]\) by \(2D\). If \(R_i\) had eighth mass at least \(T n^{-s}\), apply (2) to \(R_i\) itself to contradict this, after reducing the constant in (3). Thus a genuine core remains of mass at least \(T_E-2Tn^{-s}\), with both physical degrees at least \(D\).

In a nonempty surviving \(Q\)-orbit let \(N_*\) be its number of core points. CRT gives coordinates \(x\bmod Q_1\), \(y\bmod Q_2\) such that the original point is
\(\theta_0+x/Q_1+y/Q_2\). At each fixed \(x\) (a \(p_2\)-fibre), choose a maximal family of centres at pairwise graph distance \(>2\) in \(G_{p_2}\) in the core. The closed unit balls are disjoint, each of size at least \(D\); every remaining point is within two genuine winning steps of some centre. Assign all unit balls to their own centres first, and the others to some centre within distance two. Thus each cluster has at least \(D\) points, and every two members can be connected by at most four winning \(p_2\)-edges in the core through their centre. An intermediate point in such a path need not have been assigned to that same cluster.

Take as right vertices the **labels** \((x,p_2\text{-cluster at }x)\), at most \(N_*/D\) of them. At every fixed \(y\), keep the original directly winning \(p_1\)-edges of the core (no \(p_1\) clustering). Together they give at least \(N_*D/2\) physical undirected edges. Charge each to the unordered pair of its right labels. A specified pair can be charged at most once for any \(y\), and its two \(x\)-coordinates differ. One pair is therefore charged at at least \(cD^3/N_*\) **different** \(y\)'s. Let these be \(y_1,\ldots,y_K\), with common row coordinates \(x_1,x_2\). This is an exact original \(2\times K\) grid
\[
             \theta_{ij}=\theta_0+x_i/Q_1+y_j/Q_2 .
\]
Every horizontal edge \(\theta_{1j}\leftrightarrow\theta_{2j}\) is **one actual directly winning** \(p_1\)-step, and the displacement is the same for every \(j\). In each fixed \(i\), any two vertical points are joined by at most four actual \(p_2\)-steps in the *same original core*. The two directions commute exactly and have disjoint nonzero prime-primary components. There is no claim that the direct difference between two vertical points wins \(\gamma_{p_2}\). The entire argument is symmetric if one wants the other axis to be direct instead.

**Mesh normalization and height restriction.** Always \(N_*\le Q\). A sharper bound at no additional assumption on the cutoff \(E\) holds when \(QV\gg_f n(1+M^3)\):
\[
                              N_*\ll_f Q T/V^8 .                      \tag{4}
\]
The orbit has one point per disjoint mesh interval of length \(1/Q\), using translated intervals if desired. If a mesh interval contains a core point, every angle in the entire interval satisfies \(|F|\ge V/2\) by \(\|F'\|_\infty\ll_f n(1+M^3)\). Thus (4) uses a true upper on the measure of the *enlarged amplitude set*, not continuity of the indicator of \(E\), and it requires the displayed mesh-scale inequality. In particular deep-minor cuts or arbitrary measurable deletions from the original dyad are fine. Alternatively, when no mesh comparison is available, the uniform orbit second bound for \(Q\), with \(D_Q\le D_{p_1}=O(Ln)\), yields \(N_*\ll L Q n/V^2\); it is generally weaker.

At critical height \(M\asymp n^2\), with \(a=\log_n V\), the mesh branch supplies
\[
 K\gg L^{-1}P^3 T^2V^8 n^{-24-6s}
       =n^{\,3\rho+2(5+\delta)+8a-24-6s-o(1)}.                       \tag{5}
\]
Choose \(\rho<1+\delta-s\) with slack but arbitrarily close to \(1+\delta\) by first choosing small \(s\). In the near-full case (5) is power-large for \(\delta>3/5\), with fixed margins. For any dominant dyad, the crude \(T_4\ll Ln^2\) gives \(a\ge(3+\delta)/4-o(1)\), so it is power-large for \(\delta>5/7\), at every amplitude capable of carrying the stated original mass. The mesh hypothesis holds automatically in these examples since \(Q\asymp P^6\) and \(6\rho+a>7\). At arbitrary polynomial height retain the explicit mesh condition; otherwise use the weaker bound or keep the exact formula \(cD^3/N_*\). These are unconditional **structure consequences of a hypothetical excess**, not a contradiction.

The stronger [near-full physical-shift theorem](../checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md) can instead select a directly winning displacement \(u\) with \(E\cap(E-u)\) itself carrying \(T/n^{o(1)}\). Applying the hereditary graph to this actual intersection gives direct commuting rectangles (and a long second-axis star) on that near-full branch without the large-\(\delta\) mesh mechanism. The proof here uses only the all-amplitude overlap interface and is applicable when that strong single-shift retention is unavailable.

## 4. Deeper native denominators, with every displayed corner physically separated

The first three arguments never use the specific exponent 2 in \(q=p^2\) except to name and count the denominators. Use the synchronized test at \(m_i=p_i^{j_i}\), with \(j_i\) any fixed positive integers for which \(m_i\gg L(1+n^8/(PT))\) with power slack. Now \(Q_i=p_i m_i\) is each physical denominator. The menu budget in §1 becomes \(o_L(Q_i Tn^{-8-2s})\), as is seen from \(m_i S^2/(W_{p_i}U_{p_i}^2)\). The degree thresholds can be \(D_i=L^{-1}Q_i Tn^{-8-2s}\). None of the original proper deletions or numerator positivity conditions changes. The cumulative peeling proof for the two possibly unequal thresholds is identical.

Allowing the deeper denominator to inflate the number of nominal endpoints is not sufficient. Set the actual resolution
\[
                  \Delta =c_f V/(n(1+M^3)),
\]
with fixed sufficiently small \(c_f>0\). For the first prime add to its numerator menu every numerator possessing a physical representative with \(\|u\|\le 4\Delta\). At most \(O(1+Q_1\Delta)\) additional numerators are excluded, regardless of the number of their aliases. Assume this term fits the menu budget with power slack, and \(Q_1Q_2\Delta\gg1\). At critical height the former holds as soon as \(Q_1 T n^{-8-2s}\) is power-large, since \(\Delta \ll n^{a-7}\) whereas \(Tn^{-8-2s}=n^{-3+\delta-2s}\). The latter holds after choosing sufficiently deep fixed exponents.

Apply the direct-axis argument with second-axis clusters of size at least \(D_2\) and at least \(N_*D_1/2\) first-axis edges. With \(N_*\ll Q_1Q_2 T/V^8\), the number of distinct columns is at least
\[
             cD_1D_2^2/N_*\gg L^{-1} Q_2 T^2V^8 n^{-24-6s}.
\]
Make the final display physically separated as follows. The first-axis displacement \(u\) has \(\|u\|>4\Delta\) by the additional menu. Choosing a column at displacement \(v\), forbid any other column whose vertical displacement lies within \(\Delta\) of \(v\), \(v+u\), or \(v-u\). These are three actual short intervals; each contains only \(O(1+Q_2\Delta)\) members of the one \(Q_2\)-orbit. Greedy selection thus keeps at least
\[
        K_{\rm phys}\gg L^{-1}
          \frac{Q_2 T^2V^8\,n^{-24-6s}}{1+Q_2\Delta}                  \tag{7}
\]
columns, with **all** \(2K_{\rm phys}\) angles pairwise at least \(\Delta\) apart. Every first-axis edge is still a single truly winning physical step, and all second-axis comparisons still connect inside the original core by short winning paths; steps of those comparison paths need not themselves be physically separated.

In particular, at \(M\asymp n^2\) choose fixed exponents deep enough for \(Q_2\Delta\gg1\). The physical number in (7) has exponent \(2\delta+7a-7-6s\). This is a positive power for near-full \(a=1-o(1)\) at any fixed \(\delta>0\), and is positive for every possible dominant amplitude \(a\ge(3+\delta)/4-o(1)\) when \(\delta>7/15\) with fixed slack and small enough \(s\). This is a stronger general-amplitude physical grid conclusion than the restriction \(j_1=j_2=2\). It is not a count of all original octets by \(\Delta\)-separated corners and does not close the scalar upper.

## 5. A different low-amplitude graph from actual single-chord matches

Use the same actual original dyad \(E\) and the same \(T'\) threshold, but choose a **sublinear** typical prime bank \(P_0=n^{\rho_0}\) with \(0<\rho_0<2a-1\) with fixed margin, where \(a=\log_n V\). The ledger here is the true nonzero binary-score chord multiplicity squared:
\[
 \gamma_p^{(2)}(a_0)
   =\sum_{g\ne0} r_2(pg)^2 e(a_0g/m),\qquad m=p^j,\qquad
 r_2(d)=\#\{(x,y)\in A^2:f(x)-f(y)=d\}.
\]
It can count the same physical pair twice. It is **not** the proper eight-root ledger. The exact zero-score term is not included. Typical
\[
 U=\sum_{g\ne0}r_2(pg)\ll L n^2/P_0,\qquad
 W'=\sum_{g\ne0}r_2(pg)^2\ll L n^2/P_0
\]
follow simply from the nonzero cubic difference divisor bound \(r_2(d)\ll L\) (fix the raw difference dividing \(d\), then solve its quadratic) and the divisor average over primes dividing the same true nonzero integer. This does not require the cubic to permute residues.

In §1 instead use the genuine \(K=\operatorname{avg}_p|F|^2,\ J=\operatorname{avg}_p(1_{E'}|F|^2)\), with \(0\le J\le K\). Write \(B=\int |F|^2=r_2(0)\ll n\), accounting for cubic score aliases, and \(T'_4=\int_{E'}|F|^4\asymp T'/V^4\). Then \(S=\int J^2\ge T'_4/p\), while
\[
               B\int J\ll n T'_4/V^2=o(S).
\]
This is the reason for working at sublinear \(p\). It is crucial to subtract \(B\int J\), not the generally much larger \(B^2\); we do not assume \(S\gg n^2\). Indeed \(\int KJ\ge S\), hence \(\sum_{g\ne0}r_2(pg)|\widehat J(g)|\gg S\). The same Hölder and nonnegative measure-side Fourier product argument proves \(\frac1m\sum_a h(a)\gamma_p^{(2)}(a)\gg S^3/(LU^2)\). The centered \(\gamma_p^{(2)}\) is signed as a function, but its Fourier measure is nonnegative. Thus its signed negative terms cannot obstruct removing the low-threshold portion as in §1.

For \(Q_p=pm\), the additional menu budget is \(o_L(Q_p T^2 V^{-8}n^{-6-2s})\), with fixed power margin. Use the threshold \(L^{-1}T^2 V^{-8}n^{-4-2s}\) for the displayed genuine chord ledger. After excluding forbidden numerators and applying the same incidence conversion with physical weight \(1_{E'}|F|^2\), the average degree on every \(E'\subset E\) of eighth mass \(T'\ge Tn^{-s}\) is
\[
                   \gg L^{-1} Q_p (T')^2 V^{-8}n^{-6}.               \tag{8}
\]
For example choose \(\rho_0=1/4\) and sufficiently deep **fixed** exponents at critical height; \(a\ge3/4-o(1)\) for every dominant dyad. Then the tiny first-axis lift menu in §4 still fits whenever this chord graph is used on that axis, since at the critical height \(\Delta\ll n^{a-7}\) and \(T^2 V^{-8}n^{-6-2s}=n^{4+2\delta-8a-2s}\). Actual physical steps and the same real angles are used throughout.

Use §4 with the hereditary sizes (8), and the same original \(N_*\ll Q_1Q_2T/V^8\). With this single-chord graph on **both** axes, the physically resolved number of columns at critical height has exponent at least
\[
                         14+5\delta-17a-6s.
\]
This comes from \(T^5/(V^{16}n^{18}\Delta)\), up to the declared subpower and \(n^{-6s}\) losses. It is effective on the lower amplitude window \(a<(14+5\delta)/17\) with slack. The original eight-ledger graph on both axes works for \(a>1-2\delta/7\) by §4. Since these two intervals overlap for \(\delta>7/23\), this establishes a resolved direct-axis grid at **every possible dominant amplitude** in that excess range. It does not establish the same type of ledger on the horizontal axis of both branches.

One can instead keep the **eight-root** graph on the directly winning first axis, and use the sublinear single-chord graph for the second-axis genuine paths only. Its size is \(\gg L^{-1}T^4/(V^8 n^{20}\Delta)\,n^{-6s}\), giving exponent \(7+4\delta-9a-6s\). This works throughout a portion of the low band at any fixed \(\delta>0\) and, combined with using the eight-root graph on both axes, covers every dominant amplitude for \(\delta>7/23\), the threshold from \((7+4\delta)/9>1-2\delta/7\). In both branches the first axis then uses the chosen original full centered or proper eight-root ledger. The second-axis paths in the mixed branch use physical chord matching, with no substitution of interpretations. None of these statements asserts a full-amplitude upper or that corner configurations have measure comparable with \(T\).

## 6. A linear chord ledger and genuinely large unshifted \(F\) at the same physical step

There is a separate sublinear-prime receiver, weaker in degree than (8), but stronger in **what is known about the direct physical shift**. The ledger is now linear in the true nonzero chord multiplicities:
\[
 K_p(\theta)=p^{-1}\sum_{i\bmod p}|F(\theta+i/p)|^2,\qquad
 \Gamma_p^{\rm lin}(\theta)=K_p(\theta)-B
             =\sum_{d\ne0:p\mid d}r_2(d)e(d\theta),\quad
 B=r_2(0).
\]
Fix \(0<s<\delta\) and \(p\asymp P_0=n^{\rho_0}\) with \(0<\rho_0<\min(2a-1,\delta-s)\) with slack. For the same measurable \(E'\subset E\), \(T'\ge Tn^{-s}\), put \(g=1_{E'}|F|^2\) and \(H(u)=\int g(\theta)g(\theta+u)d\theta\). For \(Q=p^{j+1}\) of sufficiently deep **fixed polynomial** height, there are genuine physical shifts \(u\) of denominator \(Q\), outside the principal numerator and the small menus described below, with
\[
 |F(u)|^2\gg L^{-1}Tn^{-s}/(P_0 n^4),\qquad
 \Gamma_p^{\rm lin}(u)\gg L^{-1}Tn^{-s}/(P_0 n^4),\qquad H(u)>0.          \tag{9}
\]
Thus the **unshifted original** \(F\) at this very \(u\) exceeds its square-root scale by a fixed power, simultaneously with a genuine linear chord signal and two actual high angles in \(E'\). It is not a statement about the proper eight-root phase or just a difference of two previously winning neighbours.

To prove it, let \(A_t\) be the nonnegative integer Fourier coefficients of \(\Gamma_p^{\rm lin}|F|^2\), i.e. the convolution of the **nonzero** \(p\)-divisible true chord vector with the entire true chord vector. Its mass is at most \(L n^4/P_0\) on a typical bank. On \(E'\), \(K_p\ge|F|^2/p\ge V^2/p\gg B\), since the average contains its own lift. Hence
\(\int g\, \Gamma_p^{\rm lin}|F|^2\gg\mu' V^6/P_0\), with \(\mu'=|E'|\). Cauchy on the ordinary integer Fourier expansion and then nonnegative folding onto the group of order \(Q\) give
\[
 \frac1Q\sum_{u\in Q^{-1}\mathbb Z/\mathbb Z}
       H(u)\Gamma_p^{\rm lin}(u)|F(u)|^2
 \ \ge\sum_t A_t|\widehat g(t)|^2
 \ \gg L^{-1}\frac{(\mu')^2 V^{12}}{P_0 n^4}.                       \tag{10}
\]
There is no comparison of signed pointwise Fourier sums in this step.

The **upper bounds needed for the cuts** use the actual dyad, not smoothness of the subset \(E'\). Let \(E_{\rm full}=\{\theta:V\le |F(\theta)|<2V\}\), \(g_{\rm full}=1_{E_{\rm full}}|F|^2\), \(\mu_{\rm full}=|E_{\rm full}|\). The complete dyad has \(O_f(1+M^3)\) interval components (a nonconstant real trigonometric polynomial has at most twice its degree many zeros at a fixed level). Thus \(g_{\rm full}\) has total variation \(O_f(n^2(1+M^3))\). With \(Q\) polynomially large enough,
\[
 \operatorname{avg}_{u\in Q^{-1}\mathbb Z/\mathbb Z}H(u)
   \le \sum_{Q\mid t}|\widehat g_{\rm full}(t)|^2
   \ll \mu_{\rm full}^2V^4.
\]
Here the nonzero aliases are \(O_f(n^4(1+M^3)^2/Q^2)\); the first inequality uses pointwise domination of two nonnegative physical correlation factors. We have \(\mu_{\rm full}/\mu'\ll T/T'\le n^s\) and \(n\mu_{\rm full}\ll L n^{-\delta}\) since \(V^4\gg T/(L n^2)\). The zero-frequency contribution \(B\operatorname{avg}H\) is therefore \(O(L\mu'V^4)\). Nonzero true chord coefficients are bounded by \(L\); with \(Q\) greater than their score-span diameter, they occupy distinct residues, and their folded pairing with \(|\widehat g|^2\) costs at most \(L\int g^2\lesssim L\mu'V^4\). Consequently both
\[
    \operatorname{avg}_Q H|F|^2\ll L\mu' V^4,\qquad
    \operatorname{avg}_Q H(\Gamma_p^{\rm lin})_+\ll L\mu' V^4 .
\]
For the latter, use \((\Gamma_p^{\rm lin})_+\le K_p\) pointwise and its positive Fourier submeasure from the full \(|F|^2\).

Remove terms below either threshold (9) at a sufficiently small uniform constant. Their total positive contribution is small against (10) by these upper estimates. A physical menu of size \(o_L(Q T n^{-8-s})\), with power slack, can also be removed since one summand costs at most \(L\mu' V^4 n^4/P_0\). If the menu deletes **entire numerators** \(a\bmod (Q/p)\), use the corresponding bound divided by \(p\), counting all \(p\) physical lifts per numerator. This pays the principal numerator, and at critical height also deletes every unresolved lift \(\|u\|\le4\Delta\) as in §4. Thus this conclusion is not a nominal overheight near-zero point.

Finally divide the remaining product sum by \(L n^4/P_0\) and convert \(H\) into the actual two-angle indicator at amplitude \(V\), as in §1. The graph with the fixed two thresholds (9) has hereditary Haar-average physical degree \(\gg L^{-1}Q T'/n^8\) on every one of these \(E'\). This graph is therefore another valid input for the recursive core and direct/resolved first axis. It has the degree of the original eight-ledger graph up to the explicit losses, but its direct shifts additionally have (9) and its ledger is a **linear single-chord observable**, not an eight-root observable.

## Verification and remaining obstruction

The [GitHub-only finite regression](../experiments/support-native-angular-high-degree-and-direct-crt-grids.js) builds \(\gamma\) from true cubic quartet multiplicities, then uses original Fourier values on a finite real CRT orbit. It checks cumulative deletion orientation, bounded winning paths inside the surviving orbit, direct horizontal codegrees, mesh normalization, and the original rational Gram inequality. It does not emulate asymptotic excess or assert that the vertical endpoint difference is a direct winner. The exact high-difference labels can have energies above diagonal without having low entropy; an upper distinguishing them from the uncut physical stock is still missing.


For the distinct low-entropy modular receiver, see [tilting the original four-root law](support-angular-tilt-robust-modular-occurrences.md).
