# Nonprincipal native digit on every original octet, without a chord or level mask

**The unrestricted upper remains open.** This strengthens the [unrotated compact signed-board theorem](original-unrotated-native-digit-on-the-frozen-high-band.md) in a *different* direction: it now probes the **entire unweighted original stock**, not just a selected compact colour or level. We reselect the native digit. The result does **not** use a false pointwise monotonicity of Fourier transforms, and it does not assert a whole-stock extension for arbitrarily signed physical coefficients.

Let $T=\int|F|^8=n^{5+\delta}$, $0<\delta\le1$, and let $p\asymp P=n^\rho$, $1<\rho<1+\delta$ with fixed margins. Work on the supplied integer alphabet and its own true dominant band, with near-full amplitude $V=n^{1-o(1)}$; alternatively it suffices that a first-mass positive chord layer has size of coefficient $\tau=n^{-o(1)}$, as in the linked theorem. In the following formula
$$
 r_4(t)=\#\{(x,y,z,w)\in A^4:f(x)-f(y)-f(z)+f(w)=t\}
$$
is **unrestricted**, including all aliases and all actual multiplicities. For almost every such bank prime $p$ there is a nonprincipal $a\bmod p^2$ for which
$$
 \boxed{\quad
 \sum_{p\mid t} r_4(t)^2 e\!\left(\frac{a(t/p)}{p^2}\right)
    \ \ge\ \frac{T}{P\,n^{o(1)}}\ \gg\ M^{o(1)} n^4.
 \quad} 
$$
The last comparison is by a fixed power in the stated range. There are no forecasts, chord colours, auxiliary angles, filters on $C$, or dyadic frequency coefficients in this displayed observable. The cutoff $p\mid t$ is exactly the native congruence being tested. The fixed lag $t=0$ gives $r_4(0)^2=T_4^2\ll Ln^4$ even with all zero chords restored. The new winner need not be the same numerator as the winner on a previously selected signed board. As before, some nonzero physical lags can occupy the zero digit at higher valuation. If also $2\rho>3-\delta$ with slack, the displayed claim holds with a first-digit nonprincipal $a\bmod p$ and denominator $p$ inside the character.

**Proof via a positive physical submeasure.** At a typical prime, the compact supplier gives a set of actual matched octets of mass $X\gg T/(P n^{o(1)})$ *before* attaching any signed lag. Put their nonnegative counting measure $\xi$ on the residues $t/p\bmod q$ with $q=p^j$ ($j=1$ or $2$ as above). Its full $k$-fold support is contained in at most $H=1+n^{3-\delta-\rho+o(1)}$ residue names for each fixed $k$: these are the divisible integers from the static $kD'-kD'$ folded to the same digit. Let $\nu$ instead count the **entire** original stock with $p\mid t$ on this group. Pointwise on digit residues, $\nu\ge\xi\ge0$. The total $W=\|\nu\|_1$ satisfies $W\ll Ln^4+LT/P$ at typical $p$: sum the actual multiplicities $r_4(t)^2$ over the bank, using the bounded number of large prime divisors of every nonzero true $t$. No cancellation is used in this upper.

Positive convolution preserves the pointwise domination. Thus $\nu^{*k}\ge\xi^{*k}$ even if many different exact lags fold onto one residue, and
$$
 \frac1q\sum_a |\widehat\nu(a)|^{2k}
   =\|\nu^{*k}\|_2^2\ge \frac{X^{2k}}{H}.
$$
The full principal term is $W^{2k}/q$, not $X^{2k}/q$. For fixed $k$ the ratio $W/X=n^{o(1)}$ and $q/H$ has a fixed-power margin. The principal is therefore negligible, leaving some nonprincipal magnitude $\gg X/H^{1/(2k)}$. The full transform is actually real nonnegative: encode one row by two actual chords $U,R$, and match rows $(U,R),(U',R')$ by exact $C=U-R=U'-R'$ and $u=U\bmod p$. Then
$$
 \widehat\nu(a)=\sum_{C,u}\left|\sum_{E:C_E=C,\ U_E\equiv u\bmod p}
                                  e(a U_E/p^{j+1})\right|^2 .
$$
This identity counts exactly the $r_4(t)^2$ occurrences in the display, including repeated scores. Taking each sufficiently large fixed $k$, or diagonalizing sufficiently slowly, gives the asserted subpower loss. In fact a lower threshold differing by a subpower factor holds for at least $q/(H n^{o(1)})$ distinct residue names. This counts names **per prime**: across primes a pigeonhole over ordinary representatives costs another factor of order $P^j$ and alone yields only $P/(H n^{o(1)})$ primes sharing a single ordinary representative when that quantity is large.

**Even powers, and what fails for odd signs.** The same statement holds if each physical octet has the nonnegative weight
$$
 c_U^{2b_1}c_R^{2b_2}c_{U'}^{2b_1}c_{R'}^{2b_2}
 c_C^{2b_3} c_t^{2b_4}
$$
for any fixed nonnegative integers $b_i$, using the original real band readings. The selected compact board has all factors except $c_t$ positive of size $n^{-o(1)}$. Inside each exact $(C,u)$ block, Jensen gives the mean $c_t=\mathbb E_\Omega|\mathbb E_E e(U_E\theta)|^2\ge\tau^2$ for two independently counted true rows. Thus for $b_4\ge1$ the even-power mean is at least $\tau^{4b_4}$, while exponent zero needs no argument. The weighted full and compact physical counts are nonnegative, the full transform stays real nonnegative by block squares (the additional $c_t^{2b_4}$ is the characteristic function of a symmetric convolution of true band angles), and the same proof applies. A fixed finite list of such *even* readings can share a winner by applying the mixed Parseval moment to their common positive compact submeasure (or retain each individual statement).

For the literal fully signed odd reading no such pointwise order exists. Its separately proved unrotated statement is on the compact substock with the actual unscreened sign of $c_t$; simply adding all other rows at that frequency can reduce the value. The whole-stock **unsigned** observable above and the physical **signed** substock observable are complementary, not interchangeable.

**Outstanding arithmetic question.** The required converse would bound these true full native quotient peaks or the original conservation mode, not merely show that a lower coefficient exists. Typical $p$ need not have the same winning digit, and a result at $\delta=0$ is not a contradiction to this fixed-excess implication.