# Twelve pairwise coprime isolated cubic packets on the very same scalar octet

**The unrestricted eighth moment is open.** This is a positive inverse theorem about almost all original octets of a hypothetical least counterexample, not an estimate for how many such octets there are. No prime is replaced in an existing signed phase. Two different six/eight-root cuts below must not be confused with the Fourier-selected lag prime.

Write the ordered scalar equality as \(\sum_{i=1}^4 F(x_i)=\sum_{j=1}^4 F(y_j)\), all eight entries in the same \(n\)-point integer set. Work either (i) with the fixed pure cubic in its least-height formulation, restricted to a one-sign half line (a bounded chart reduction in \(L^8\)), or (ii) in the least counterexample to the **stronger coefficient-uniform, affine-height, sector** formulation of [27a5323a](original-uniform-general-cubic-critical-denominator-descent.md). The latter is not inferred by applying fixed-cubic minimality to an affine change of polynomial. We use the letter \(F(z)=Az^3+Bz^2+Dz+E\), \(A>0\), \(H\) for a polynomial ambient height, \(L=H^{o(1)}=n^{o(1)}\) at fixed exponents, \(T\ge n^{5+\delta}\) for the actual full moment on a large least example (one can shrink \(\delta>0\) relative to the exponent in the least-example inequality). Write \(o\) for the sector's distinguished critical point or inflection point and
\[
 Q(h,z)=(F(h)-F(z))/(h-z), \qquad Y_{ij}=\max(|x_i-o|,|y_j-o|).
\]
In the pure case take \(o=0\). Fix small positive \(\tau,u,c\) with \(\tau+2u<\delta,\ 5c<\delta\).

**Conclusions on one common \(1-o(1)\) fraction of the positive full moment:**
1. Fix any three positive and three negative slots. For *each* of the nine cross pairs \(e=(i,j)\) in that \(3\times3\), there is a positive divisor \(N_e\) of \(|Q(x_i,y_j)|\), with
   \[
           N_e\gg Y_{ij}\, n^\tau \gg n^{1+c+\tau}.
   \]
   These nine divisors are pairwise coprime. At each \(p^a\Vert N_e\) the level \(F(Z)=F(x_i)\pmod {p^a}\) has exactly three distinct simple residue classes lifting three different roots modulo \(p\). Two are the physical pair; no other root of this sextet has their score mod \(p\). In fact *no other one of the nine cross gaps* vanishes mod \(p\).
2. Fix any perfect matching between all four positive and all four negative slots and omit its four edges. For each of the remaining **twelve** edges there is a divisor \(N_e\gg n^{2\tau}\) of its actual cofactor. These twelve divisors are pairwise coprime. At every prime in \(N_e\), the distinguished two have the same score, **no other of the six slots** has this score, and none of the other eleven marked edges has equal scores mod that prime. Again the level splits simply, including to the entire prime-power depth.
3. The same original good records satisfy these statements for every choice of sextet and matching (the divisors may change with the choice). Even independently specified, arbitrary vocabularies of \(o(\log n)\) primes can be excluded per five-root prefix used below. This is not permission to name a vocabulary by both endpoints of the distinguished edge. All marks and quartets here are on the exact original integer equality. The third modular root need not be an additional point of the original set; the size lower bounds are on products of prime powers, not on each prime or their radical.

## Actual bad-weight budget for one five-root prefix

Use a recut of the original integer equality: the four named outside slots \(E_0\) have signs \(2+2\), determining the scalar level \(C=F(h)-F(z)+F(b)-F(d)\) of the other four. Expose the actual head \(h\) of the distinguished edge \((h,z)\) but not \(z,b,d\). In particular an allowed vocabulary can vary independently with all of \(E_0,h\). For any fixed such rule append the prime divisors of
- \(6A\,r(h)S(h)\), \(r(h)=F'(h)\), \(S(h)=3A^2h^2+2ABh+4AD-B^2\);
- all ten score differences of the five **known** roots \(E_0\cup\{h\}\).

Exclude exact zeros before using these supports. Each of a fixed number of nonzero polynomial-height integers has \(O(\log n/\log\log n)\) distinct prime factors. Uniformly for \(k=o(\log n)\) names there are only \(L\) positive integers of size \(H^{O(1)}\) supported there: bounded total exponent \(O(\log n)\) gives at most \(\binom{O(\log n)+k}{k}\). This permits arbitrary exponents, even on a single named prime.

Write \(Y=\max(|h-o|,|z-o|)\), \(Y'=\max(|b-o|,|d-o|)\), \(X=\min(Y,Y')\). Constants in dyadic calibrations can be absorbed. Let \(D_0\) be the **whole supported part** of \(|Q(h,z)|\), at full valuations. After paying a negligible exceptional fraction, we have simultaneously, on the same original octets for any fixed finite list of these recuts,
\[
                         D_0 < X n^{-\tau}.                         \tag{1}
\]
To prove it, exclude the critical gcd pairs by [27a5323a](original-uniform-general-cubic-critical-denominator-descent.md), or in the fixed pure model exclude two endpoints of gcd at least \(n^u\) by [c99dfec0](original-pure-minimal-two-slot-denominator-descent.md). This costs at most \(L n^{-\kappa}T\) for some fixed \(\kappa>0\). In the uniform case a specified divisor \(D_0\mid Q(h,z)\), with the actual head already named, forces \(z\) into \(L\) classes of modulus at least \(D_0/n^u\): this is exactly the one-oriented quadratic-root congruence and critical resultant in 27a5323a, applied to that divisor, not to an arbitrary misspecified phase. In the pure fixed case the loss is at most \(3n^{2u}\): at any prime, on removing \(p^t\Vert\gcd(h,z)\), either the remaining quadratic norm is a unit or both reduced roots are units, so the derivative-depth product \(\prod_{p^a\Vert D_0}p^{\min(a,v_p(3z^2))}\le3\gcd(h,z)^2\). Thus the same one-oriented congruence applies with this loss. Tags of divisors and CRT class multiplicities are subpower even for powers of 2 and 3.

The actual mate \(z\) lies in an interval of length \(O(X)\) once dyadic scales, head and exact level are known, whether its chord is the short one or the long one. For the latter the complementary *signed* score varies by \(O(X W(X))\), and the sector increment over a raw length \(b\) is \(\gg bW(b)\); use the explicit \(W\) estimates of 27a5323a. In particular \(|Q(h,z)|\gg Y^2\) uniformly on the sector. If \(D_0\ge X n^{-\tau}\), enumerate the \(L\) possible supported \(D_0\)'s *after* \(E_0,h\) are fixed. There are at most \(L n^{\tau+2u}\) true mates. The remaining nonzero difference \(F(b)-F(d)\) costs \(L\) fillings: \(b-d\) divides its nonzero value and the residual equation is quadratic. Summing over \(n^4\) opposite rows and \(n\) choices of the actual head proves the bad upper \(L n^{5+\tau+2u}=o(T)\). This proves (1), **on the full cofactor rather than just a chosen part of a reduced denominator**.

For completeness: the zero set of either fixed head polynomial costs \(O(T^{7/8})\) per slot. On these charts \(E_4=\int|S|^4\ll L n^2\) by the same binary-difference count (including the diagonal). A zero recut level contributes at most \(E_4^2\). For any same-sign repeated slot, the count is at most \(\|S(2\cdot)\|_4T^{3/4}\ll L n^{1/2}T^{3/4}\); for an opposite-sign repeat it is \(n E_6\le n\sqrt{E_4T}\). Here \(S(\theta)=\sum_x e(\theta F(x))\). Both are \(o(T)\), so all relevant differences are nonzero on the private stock. Take finite unions, not a new selection after reading a forbidden slot.

### Local size of a complete interval, including changing cubic coefficients

All eight roots can further be assumed at distance \(>n^{1+c}\) from \(o\). For an interval of \(U\) integers in a polynomial-height region the full cubic sum \(S_U\) has \(\int|S_U|^8\ll L U^5\). Here is a short uniform derivation. Expanding \(|S_U|^2=\sum_h S_h\) into first differences and applying Cauchy gives \(|S_U|^4\le 2U\sum_h|S_h|^2\). Expand the latter by a second difference \(k\); the \(h=0\) or \(k=0\) terms before the prefactor are \(O(U^2)\). Multiply by \(|S_U|^4\) and integrate. For \(hk\ne0\) the quadratic differences yield the integer equation
\[
                    hk[6A z+3A(h+k)+2B]=\nu
\]
where \(\nu\) is a signed difference of four values. For each \(\nu\ne0\), \(h,k\) cost at most \(L\) by divisors and \(z\) has at most one value. For \(\nu=0\) there are \(O(U^2)\) choices of \(h,k\), again at most one \(z\). The number of \(\nu=0\) quadruples is \(O(LU^2)\) even off a monotone chart by the binary-difference bound and bounded multiplicity. Including prefactors gives \(L U^5\). Restricted nonnegative indicator intervals have no larger eighth *moment*, by counting. A single slot near \(o\) therefore costs at most \(L n^{(5+5c)/8}T^{7/8}=o(T)\). This is a short-interval cut on the full least example, **not** the forbidden assumption that full-interval pointwise estimates hold for a sparse sum.

## From one or two observed quartets to genuinely exclusive moduli

For one recut define the packet by deleting the supported primes of the vocabulary entirely from \(|Q(h,z)|\). It has size \(\gg Y^2 n^\tau/X\ge Y n^\tau\). At any of its \(p^a\), \(A\) is a unit, \(F(h)=F(z)\pmod{p^a}\), and the cubic discriminant at that level is \(-S(h)r(h)^2\), a unit. Also \(z\ne h\bmod p\), since \(Q(h,h)=r(h)\) is a unit. The third class is \(-B/A-h-z\bmod p^a\); factorization or simple Hensel lifting proves the assertion. All five known scores were distinct mod \(p\) by the choices of vocabulary. For the \(3\times3\) conclusion choose \(E_0\) to be exactly the other two positive and two negative vertices inside the sextet. All remaining edges of this subarray are thus non-colliding mod \(p\) (any comparison involving the unknown mate uses its equality to the known head). This proves (1) of the conclusions, simultaneously after a finite union.

For the twelve-edge result relabel the omitted matching to be diagonal. For \(i\ne j\) take the other two indices \(k,l\) and use the following two actual outside quartets, with row and column index sets shown:
\[
     (\{j,k\},\{i,l\}),\qquad (\{j,l\},\{i,k\}).
\]
Keep every prime power of \(|Q(x_i,y_j)|\) outside the union of their two vocabularies. Its size is at least
\[
           {|Q(x_i,y_j)|\over D_1D_2}
                 \gg {Y_{ij}^2 n^{2\tau}\over X_1 X_2}
                 \gg n^{2\tau}.
\]
Each of the other six vertices occurs in at least one visible quartet. Inside the remaining \(3\times3\) array of disjoint pairs their two \(2\times2\) rectangles cover **seven** of the nine cells; the holes are exactly the omitted diagonal \((k,k),(l,l)\). Hence all eleven *selected* other cross gaps are units at every prime of this modulus. This implies pairwise coprimality of all twelve actual packets, including disjoint edges. As a combinatorial cross-check, this particular two-rectangle argument cannot protect thirteen selected edges: after removing the distinguished row and column, two holes at disjoint positions are necessary. With at most three omitted cells, either they have no disjoint pair or two disjoint omissions have a selected cross corner; deleting the row and column of that corner removes both, leaving at most one. This is a limitation of the design only, not a statement that sixteen isolated packets are mathematically impossible.

[Exact regression](../experiments/check_twelve_isolated_cubic_packets.js): all 24 omitted matchings, 288 two-rectangle designs, 2,592 cell checks; on 450 eight-distinct actual integral scalar equalities across five cubics, 10,800 signed recut-level equalities, 3,087 nonvacuous prime-power atoms, and 29,700 pairwise packet gcd checks. Finite samples test identities and exclusivity, not the asymptotic size claims. The positive receiver and the two-rectangle argument were independently audited. [Hughes–Wooley, Theorem 4.1](https://arxiv.org/html/1911.12262v1#S4) and [Althöfer–Chen–Perelli–Pintz, §3, Theorem F](https://arxiv.org/html/2611.09386v1#S3) give/use the \(M^{1+\epsilon}n^4\) scalar upper, not the requested \(M^\epsilon n^5\); their full-interval consequence is consistent with the explicit interval cut.

**Remaining hurdle.** These are actual coprime labels on a common positive population, but they depend on the hidden endpoints. Even a modulus bigger than the whole range of a mate is only a cheap decoder *after* the label is known. We have neither summed the actual nine-/twelve-packet configurations at the fifth-root budget nor converted them into a nonprincipal correlation above the self-diagonal at the chosen native lag prime. In particular no new packet may be substituted into the old signed witness.