# Odd prime support of actual native words: an unconditional one-dimensional two-prime square sieve on each true cut

**The unrestricted cubic moment is still OPEN.** This is a global count on the **original integral octets**, not a local function-field calculation. On the signed source cut the actual multiplier $I$ (and complementary $H_c$) escapes the squareclasses of *two arbitrary separately given whole-quartet forecasts* on all but $Ln^2\sqrt T$ records, hence on all but $Ln^5$. On a different true cut the **literal $H'$** satisfies the same bound. As a consequence their reduced numerators, each on its stated cut, have polynomial-size products of fresh **odd-valuation** prime divisors on a hypothetical excess. Previous large-pole statements did not give parity. The variables, cuts and sign of the valuation matter: the two squareclass conclusions are not an assertion about $H'I$ on one cut nor about the native Legendre symbol at its given prime.

## 1. A binary direction really has only divisor-many integral lifts

Write $T=E_8(f,A)$, $|A|=n$, $A\subset[-M,M]$, and $L=M^{o(1)}$ with $M\le n^{O(1)}$. Use a fixed integral cubic, after its usual constant integral affine normalization $f(x)=x^3+\kappa x$. On the true signed cut define
\[
 C=f(a)-f(y)-f(A_1)+f(Z)=f(b)-f(v)-f(B)+f(V)\ne0,\quad
 (j,r)=(a-y,A_1-Z),\quad (k,s)=(b-v,B-V),\quad D=jk-rs .
\]
We use $A_1$ for a raw root distinct in notation from the input set $A$. The charts below have nonzero gaps, denominators and words as appropriate. At each fixed $C$ there are at most $Ln^2$ rows, and there are at most $n^4$ rows over all $C$. Indeed expose one true pair and its score, then its complementary nonzero binary difference has at most $L$ lifts by its integer divisors. The zero complementary score case costs at most $Ln$ rows per nonzero $C$ and can be separated. Exact homogeneous midpoint norms on either side have total pair mass $Ln^4$ by [the true midpoint calculation](original-crossed-reduced-denominator-large-unexplained-radical.md#1-an-unconditional-denominator-only-receiver-for-the-normalized-direction). Work off this absolute exceptional set, on either true shore.

At fixed $C$, the projective direction $[j:r]$ has at most $L$ physical preimages. In fact $\gcd(j,r)\mid C$, since the individual gaps divide their respective integer binary scores. A primitive ordered direction therefore gives divisor-many actual pairs of signed lengths. For two specified lengths on a nonhomogeneous row the binary midpoint norm at this exact $C$ gives only $L$ actual four-root lifts ([uniform binary norm](../notes/pair-sum-norm-bands.md)). The same holds for $[s:k]$. This is a statement **over $\mathbb Q$**, not a per-residue injectivity assertion at an arbitrary prime.

For the true source and target put $u_E=j/r$ and $v_F=s/k$. The simple identity
\[
                      D=rk(u_E-v_F)                                      \tag{1}
\]
is the reason only *one* Paley convolution, not a two-dimensional tensor with a squared norm, is required. Put $U_C$ for the full nonhomogeneous roster size at the level, using the same ordered quartet set on either shore. Then $\sum_C U_C\le n^4$, $\sum_C U_C^2\le T$, $\max U_C\le Ln^2$, and $T\le Ln^6$ by the same true level bounds plus the zero level $Ln^4$.

## 2. Actual bounded-height squareclass forecasts

Give each whole source a nonzero rational $\alpha_E$ and each whole target a nonzero rational $\beta_F$, of arbitrary polynomial height; they may vary with the true common $C$. No knowledge of the opposite shore, or of a prime selected from an unseen joint lag, is included. Then
\[
  \#\{D\ne0:D/(\alpha_E\beta_F)\in\mathbb Q^{\times2}\}
       \ll L(n^2\sqrt T+n^4)\ll Ln^5.                         \tag{2}
\]
The additive $Ln^4$ pays the homogeneous removals. A subpower number of choices per row is allowed by indexing the two menus. Subsequent positive masks or subfamilies inherit (2); the signed estimates in the proof are not claimed for arbitrary edge-dependent masks.

Here are all prime-average and fold normalizations. If $T/n^4$ is at most a fixed log power the trivial $T$ suffices after enlarging $L$. Otherwise take $Q_*=\sqrt T/n^2$ (or enlarge to a sufficient fixed log power) and let $\mathcal P$ contain the odd primes in $[Q_*,2Q_*]$, $P_0\gg Q_*/\log(2Q_*)$. For an ordered real pair define $\psi_q(E,F)$ to be zero when $r,k$ or any numerator/denominator of the two forecasts fails to be a $q$-unit. Otherwise take $\chi_q(D\alpha_E\beta_F)$ using the quadratic character zero at zero. On every counted square pair this equals $+1$ except at $O(\log M/\log Q_*)$ primes that divide actual polynomial-height data, where it is zero. Thus the square count is $\ll P_0^{-2}\sum_{C,E,F}(\sum_q\psi_q(E,F))^2$, where the latter sum is over FULL compatible true rosters; extending the nonnegative square majorant before expanding is essential. The diagonal test primes contribute $\ll T/P_0$.

For $q\ne q'$, put $d=qq'$. By (1) their joint summand factors as a source sign, a target sign, and $\chi_d(u_E-v_F)$, using zero on the excluded unary rows. On the additive group $\mathbb Z/d$ the convolution kernel is the CRT product of the two quadratic Paley kernels. Its unnormalized $\ell^2$-operator norm is $\sqrt d$ by the two elementary one-prime Gauss transforms (a frequency zero at either prime gives zero). Collect the row signs at residues $u\bmod d$ in a vector $A_{C,d}$ and similarly $B_{C,d}$ from the targets. Their squared norms are at most the positive real ordered fold counts within each shore. For distinct rows with *equal rational* direction the total is $L\sum_C U_C$ for each $d$. For distinct rational directions the integer determinant $j r'-r j'$ is nonzero of size $M^{O(1)}$, and a collision requires $d$ to divide it. There are only $L$ such prime pairs for the fixed pair of physical rows. The analogous target argument uses $s k'-k s'$. Hence for either shore
\[
 P_0^{-2}\sum_{q\ne q',C}\|A_{C,d}\|_2^2\ll L(n^4+T/P_0^2).
\]
With Cauchy over $(q,q',C)$ the off-diagonal total normalized absolute cost is $\ll LQ_*(n^4+T/P_0^2)$. Adding the diagonal gives $L(T/Q_*+Q_*n^4)$, and proves (2). The argument needs no independence among the auxiliary primes and no hereditary extremizer. No auxiliary prime replaces the assigned native $p$.

For comparison an *exact numerical product*, rather than its squareclass, has the stronger real counting bound
\[
 \#\{D=\alpha_E\beta_F\ne0\}\ll L(n^4+n^{8/3}T^{1/3})\ll Ln^{14/3}.       \tag{3}
\]
This time the nonzero forecasts may be arbitrary real numbers. Send $E$ to the point $(j/\alpha_E,r/\alpha_E)$ and $F$ to the line $(k/\beta_F)X-(s/\beta_F)Y=1$. By the real projective lift bound each repeated point and each repeated line has multiplicity $\le L$, regardless of the forecasts. The [Szemerédi–Trotter theorem, Székely's crossing-number proof](https://www.math.wm.edu/~ilya/szekely) gives $L(U_C^{4/3}+U_C)$ at this group; $\sum U_C^{4/3}\le(\sum U_C)^{2/3}(\sum U_C^2)^{1/3}$. Unlike an arbitrary finite-field line bound, this application is strictly over the real numbers.

## 3. What the sieve gives on the original words

On the signed $C$-cut,
\[
        I=C(j-r) k s(k-s)\, D,\qquad H_c={C D\over(j-r)(k-s)} .
\]
All factors outside $D$ are products of separately known rational factors. Thus (2) and (3) apply to forecasts of the *actual entire* $I$ or $H_c$, not merely to a planted integer numerator. At a proper native odd $p$ the identity also reads
\[
 \chi_p(I)=\chi_p(C(j-r)r)\ \chi_p(k^2s(k-s))\
                  \chi_p(u_E-v_F).
\]
This equality at the genuine prime is not a bound on the last character there. The square sieve used that a rational square passes nearly **every** prime, a much stronger condition than passing a prescribed $p\mid t$.

Re-cut the *same* octet at the actual crossed score $G=f(a)-f(b)-f(A_1)+f(B)=f(y)-f(v)-f(Z)+f(V)\ne0$. Its shores now carry gaps $(\ell,r_1)=(a-b,A_1-B)$ and $(e,s_1)=(y-v,Z-V)$. Since
\[
                       H'={G(\ell e-r_1s_1)\over(\ell-r_1)(e-s_1)},
\]
the identical proof of (2),(3) applies to the **original crossed $H'$** with forecasts on these two true $G$-shores. These are *not* two old $C$-shores holding the new joint $G$ for free. Extra tagging by the original $p\mid t\ne0$ costs at most $L$ if the forecasters have not silently been allowed the unseen $p$; more general tagged forecasts need a separate supplier/fold bound.

More explicitly, choose nonzero polynomial-height vocabularies on each compatible shore. Include the true scalar and all the outside unary factors displayed above. If the product of primes outside their union occurring to **odd valuation** in the mixed integral $D$ is at most $K$, fix that squarefree product (at most $K$ possibilities). The remaining squareclass is a sign times a divisor of the squarefree part of the first vocabulary times one of the second; distribute overlapping support arbitrarily. Each unary menu has $L$ entries. Hence the true count of this exceptional event is $\ll L(1+K)(n^2\sqrt T+n^4)$ by (2). At every remaining selected prime the valuation of $I$ and of $H_c$ equals the **positive odd** valuation of $D$ (similarly for $H'$ on the other cut). On a fixed-power excess $T\ge n^{5+\delta}$, for any fixed $\epsilon>0$ one may take $K=n^{(1+\delta)/2-\epsilon}$ and the omitted mass is power-small compared with $T$. Both valid cuts may be screened on the same population with two errors added; the prime packets are not thereby equal, disjoint, or guaranteed on the same cell of a previously thinned signed board. At the chart's actual native $p$ the original words are units, so these particular zero primes are different from that $p$.

[Real-control regression](../experiments/original-real-two-cut-polar-word.js) (8da1bc19) checks the integral direction divisor condition, both old-word valuations and native quadratic identity on original distinct eight-root samples. [Square-sieve regression](../experiments/original-projective-two-cut-square-sieve.js) (4ebec9d2) expands the genuine $76^2$ pairs at $C=1449$, with $251$ exact forecast matches; diagonal $44404$ plus cross $1624$ equals the full nonnegative detector $46028$. All CRT contractions and the physical unary exclusions are checked. Numerical runs are not a proof of the exponents.

**Remaining distinction.** The two separate new odd-zero packets do not automatically give a fresh odd divisor of the product $H'I$, do not make $\chi_p(H'I)$ biased in the actual assigned-prime law, and do not price the unstructured part of the eighth moment.

## One exact joint dichotomy and a quadratic (not higher-order) board test

Write $J=H'/I$; at every live native $p$ its quadratic symbol is the one of $H'I$. On the **original signed $C$-cut**, suppose a row pair is to satisfy *both* squareclass predictions
\[
 [H']=[a_E b_F],\qquad [J]=[c_E d_F]\quad\text{in }\mathbb Q^\times/\mathbb Q^{\times2}.
\]
Then $[I]=[(a_E/c_E)(b_F/d_F)]$. By (2) the *joint* match costs only $L(n^2\sqrt T+n^4)$ even when both predictions vary separately with the whole true $C$-shores. More generally give both shores a polynomial-height vocabulary. On any edge for which $[H']$ is supported there up to a supplied additional squareclass, all the actual odd $I$ primes outside these vocabularies give odd valuations of $J$, unless included in that additional class. If the additional class is itself separately supplied, include its numerator and denominator in the vocabulary. This is an actual conditional transfer to the required representative, not a proof that $H'$ admits such a model on excessive stock.

There is also a common-prime test at the **correct order 2**. In the [physical board sampling law](original-literal-private-board-common-prime-interpolation.md) now use the **full true $C$**-product rosters, or compatible masks passing its explicit missing-mass test. For cell $(i,j)$, include all other cells' nonzero $I,H_c,H',J$ numerators/denominators in the two separately readable vocabularies, together with any early data of the appropriate shores and that cell's own unary factors of $I,H_c$. After freezing every other vertex in each level, this uses only $O(k^2)$ bounded-polynomial-height factors. For $k=(\log n)^{o(1)}$ the two squarefree menus remain $L$: since each candidate's height is polynomial and the union of the printed prime supports has size $(\log n)^{1+o(1)}$, the bounded-height smooth-menu argument of the linked board proof applies. This is important: counting **all** formal divisors of a superpolynomial product without a height cap would not suffice. A particular mixed $D$ has polynomial height, so its actual squarefree unary factors have that height cap. For each cell (2) and a union bound now supply a private prime $q$ of odd order in its $I,H_c$ missing all the other cells' words. On a fixed hereditary-power excess the error per cell is power-small; no heredity assumption is needed by this particular square sieve. Thus one and the same array has:
* independent quadratic classes of its actual $I$ entries (or its $H_c$ entries);
* for each cell at least one of its $[H']$ or $[J]$ has an odd private valuation, since their difference in squareclasses is $[I]$; the choice is per cell, **not** necessarily $J$;
* one common auxiliary **quadratic** character of the chosen table can interpolate any sign pattern. Indeed the diagonal odd valuations give independent classes over $\mathbb Q$, also independent from $-1$ since the private primes are odd. Multiquadratic Kummer and Chebotarev as in the linked proof realize any signs and $r\equiv1\bmod4$ if desired. If instead the board is built on the full true $G$-cut, one obtains the same statement for the $H'$ table itself there. There is no joint same-board claim for the $G$- and $C$-samplings.

This improves order-$2^u m$ auxiliary interpolation to **actual order 2** on the specified families, but not at a prescribed native $p$, and not automatically on a sparse signed winner. A discriminating next step is to estimate the *common odd support* or relative quadratic class of $H'$ and $I$ in one compatible cut, or force a native correlation on a genuine many-score bank; testing two independent auxiliary characters does neither.

## Quantitative joint-word alternative using the *actual folded matrix* (not a hypothetical independent sign)

The two-prime argument gives a checkable necessary condition for the unresolved product itself. On the same true $C$-rosters take two polynomial-height nonzero unary forecasts $a_E,b_F$. Let $N$ be the number of proper original records on which $[H'/I]=[a_Eb_F]$. No squareclass assumption is imposed on $H'$ separately. Work off the $Ln^4$ initial nonprojective/homogeneous cost. For an auxiliary pair $d=qq'$ as above form the actual mixed sign matrix
\[
     K_d(E,F)=\chi_q(H'_{EF})\chi_{q'}(H'_{EF})
\]
with value zero at an undefined entry or any required nonunit. One may require all literal cross factors used to evaluate $H'$ to be units at both primes; this only excludes a bounded-polynomial-height list of bad primes **per proper edge** in the square detector. Never split this truly mixed mask into two vertex masks. Retain the original $I$-unary factors alongside $a_E,b_F$ in the unary local signs. Fold $K_d$ with those signs into
\[
 B_{C,d}(u,v)=\sum_{\substack{E:\ u_E=u\bmod d\\ F:\ v_F=v\bmod d}}
                \lambda_{E,d}\,\nu_{F,d}\,K_d(E,F).
\]
Here $\lambda,\nu$ are products of the genuine local quadratic signs at $q,q'$ (including the $r,k$ from (1)), zero on the specified unary nonunits, and no unobserved signs replace $K_d$. For each $q\ne q'$ the off-diagonal detector is exactly the pairing of $B_{C,d}$ with the ordinary Paley difference matrix $P_d(u,v)=\chi_d(u-v)$. Therefore
\[
 N\ll Ln^4+T/P_0+
  {1\over P_0^2}\sum_{q\ne q',C}\sqrt d\,\|B_{C,d}\|_* .              \tag{4}
\]
Here $*$ denotes trace (sum-of-singular-values) norm. This does not assert signed cancellation on a graph that was thinned after observing a square; as in (2), the nonnegative square detector was extended to the full proper-level product **before** taking its cross terms.

Let $F_E(C,d)=\sum_u m_E(u)^2$, where $m_E$ is the positive folded physical row occupancy (and $F_F$ similar). Entrywise $|B(u,v)|\le m_E(u)m_F(v)$, so $\|B\|_{\rm F}\le(F_E F_F)^{1/2}$. Put $\kappa_{C,d}=\|B\|_*/\|B\|_{\rm F}$ (zero for a zero matrix). Its square is an effective singular-value rank, at most the algebraic rank and at most $d$. Define $\bar\kappa$ as the mean of $\kappa_{C,d}$ with weights $(F_E F_F)^{1/2}$ over the tested $C,d$ (zero if all weights vanish). Using the same **unconditional true-rational fold bounds** as in (2), (4) gives
\[
 N\ll L\{n^4+T/Q_*+
                     \bar\kappa(Q_*n^4+T/Q_*)\}.                  \tag{5}
\]
In particular if a fixed fraction $\mu$ of a putative full excess matches such a separated *joint* squareclass forecast, $Q_*=\sqrt T/n^2$ and $\mu Q_*\gg L$, then some actual $C$ and actual tested pair of distinct auxiliary primes satisfy
\[
 \left({\|B_{C,d}\|_*\over\|B_{C,d}\|_{\rm F}}\right)^2
                      \ \gg\ {\mu^2 T\over L n^4}.               \tag{6}
\]
The ambient folded matrix has size $d\times d$ with $d\asymp T/n^4$. Thus fixed-density matching forces close-to-maximal **effective** rank up to subpower factors, not just many nonzero exact singular values, for the signed, folded physical matrix of $H'$ on the original $I$-cut. A uniform subpower effective-rank bound, if independently proved, would pay this joint rational-squareclass branch at $Ln^2\sqrt T$. Neither (5) nor (6) claims that bound or that a large effective rank is impossible. These primes are square-sieve tests, and this is still not a native-$p$ sign lower.
