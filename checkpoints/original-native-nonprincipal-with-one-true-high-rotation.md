# A nonprincipal native digit with the original signed lag and one genuine high-angle rotation

**New scope and limit.** On a dominant band of near-full amplitude, every fixed power excess of the original scalar cubic eighth moment forces a native nonprincipal quotient character above the full exact-lag self term **with one additional common rotation from that same real band**. No small iterated sumset, hereditary maximality, or low-rank progression is assumed. The additional real angle cannot currently be removed by this argument. This neither proves the unrestricted $n^5$ upper nor replaces the [unrotated compact theorem](original-compact-excess-forces-positive-native-quotient-mode.md).

Use the notation of the [nested positive-level theorem](original-signed-nested-levels-and-translated-octet-cycles.md): the four physical chord readings $c_U,c_R,c_{U'},c_{R'}$ are on the common positive dyad $\asymp\tau$; the separately matched true level $C=U-R=U'-R'\ne0$ is on the positive dyad $\asymp\kappa$. The symmetry of the directed chord dictionary allows differences instead of sums. The $\ell^2$ mass of the actual four-root level counts $n_C$ over $C\in S$ is $\asymp_L T$. There is also the **independent** original signed reading $c_t$, $t=U-U'=R-R'$, which is not required to be nonnegative. As usual work on a fixed injective monotone raw tail, at polynomial height, with $T=n^{5+\delta}$, $0<\delta\le1$. A full input can first be reduced to such a tail by the triangle inequality; the amplitudes and specific band used below belong to that tail itself. Let $P=n^\rho$, $1<\rho<1+\delta$ with fixed slack, on an ordinary dyadic bank of $\gg P/L$ primes.

**1. Form the physical unrotated matching before putting any condition on $c_t$.** Take one static four-colouring of the raw roots and require an ordered row $E$ to have its four prescribed distinct slot colours. Nonzero level has $O(Ln)$ internally repeated/centered-antipodal rows, negligible against $n_C\asymp K\gg T/(Ln^4)$. Averaging the colouring and applying Jensen to each squared level count preserves $\gg T/L$ on one static board. At a prime remove roots whose score collides with another true score modulo $p$, and optionally levels $C=0\bmod p$. The nonzero integer tests give only $O(Ln)$ prime names per raw root and $O(L)$ per nonzero $C$. In the pre-fixed pair stock of these levels a vanishing fraction of primes can therefore destroy a fixed fraction of it. For a typical remaining $p$, match ordered pairs of rows in each block of exact $C$ and $U\bmod p$. Cauchy costs at most $p$ and yields $\gg T/(LP)$ original matches. If $t\ne0$, all eight raw roots are distinct: a cross-row repetition can occur only in the same coloured slot, which forces equality of the partner score modulo $p$ on that chord, then true equality by retained injectivity, hence $t=0$. The exact $t=0$ stock even before selection has size $O(Ln^4)$ on the nonzero chord rows, by fixing the two chord values and their bounded lifts.

Set $b_E=c_U c_R$ and let $u(t)$ be the nonnegative sum of $c_C b_E b_{E'}$ over these matches with this exact integer $t$. It is supported on $p\mid t$. Write $W=\sum u(t)\gg \kappa\tau^4 T/(LP)$. The continuous transform $\widehat u(\xi)=\sum_t u(t)e(t\xi)$ is real nonnegative: it is a sum over the same blocks of $c_C|\sum_E b_E e(U_E\xi)|^2$. More precisely
$$
 \sum_t u(t)c_t=\mathbb E_{\gamma\in\Omega}\widehat u(\gamma)\ge \tau^2 W,
$$
by Jensen in **each** block using $c_{U_E}\ge\tau$ (adjust dyad endpoints if necessary). Thus no signs were selectively discarded.

**2. Use a real two-angle weight without changing the native prime.** Define $v(t)=u(t)c_t^2\ge0$ and $W_2=\sum v(t)\ge\tau^4 W$. Its continuous transform is also real nonnegative, since $c_t^2$ is the characteristic function of the real difference of two independent angles in $\Omega$. With $\Delta$ denoting precisely that difference law and $\eta=\tau^4$,
$$
 \mathbb E_{\Delta}\widehat v=\sum_t u(t)c_t^4\ge W_2^2/W\ge\eta W_2 .
$$
For each fixed positive integer $k$ (also for a slowly growing choice below), positivity and Jensen give
$$
 \sum_z v^{*k}(z)c_z^2=\mathbb E_{\Delta}\widehat v^{\,k}\ge(\eta W_2)^k .
$$
Hence at least $\eta^kW_2^k/2$ of this **nonnegative convolution**, before folding, lies at $c_z^2\ge\eta^k/2$. All $p\mid z$; $|z|\ll_f kM^3$. The true large-spectrum set with this cutoff is fixed before selecting $p$, has size at most $4/(\mu\eta^{2k})$ by $\sum c_z^4\le1/\mu$, and each nonzero $z$ has $O(L)$ bank prime names. Thus typically its residues $z/p\bmod p^j$, including zero, lie in at most $B=1+L/(P\mu\eta^{2k})$ names. Positivity of $v^{*k}$, **not** a claim that its complete support is this small, ensures that the lower bound on this mass survives aliasing.

Fold $v$ to the actual digit group of size $q=p^j$. Parseval and Cauchy on those names give
$$
 q^{-1}\sum_{a\bmod q} \widehat v(a/p^{j+1})^{2k}
 \ \ge\ \eta^{2k}W_2^{2k}/(4B).
$$
The principal term is just $W_2^{2k}/q$. If $q\eta^{2k}\gg L$ and $qP\mu\eta^{4k}\gg L$ with fixed power margins, some $a\ne0$ gives
$$
 \widehat v(a/p^{j+1})\ \gg W_2\min\{\eta,\eta^2(P\mu)^{1/(2k)}\}/L .
$$
The quantity here is not an assertion that $c_t$ itself is unsigned. Rather with the full unchanged signed lag transform $J(s)=\sum_tu(t)c_t e(ts)=\mathbb E_{\theta\in\Omega}\widehat u(s+\theta)\ge0$ there is the **exact identity**
$$
 \widehat v(a/p^{j+1})=\mathbb E_{\gamma\in\Omega}J(\gamma+a/p^{j+1}).
$$
Thus a genuine extra high angle realizes a large signed reading, with the native factor $e(a(t/p)/p^j)$ on the same actual eight roots and same $p$. Moreover $0\le J\le W$, so if the lower is $\lambda W$, a proportion $\gg\lambda$ of that very $\Omega$ gives at least half of it. The character has nontrivial order dividing $p^j$; it need not be primitive. Records with $p^{j+1}\mid t$ may account for a digit-zero part even when $t\ne0$. Either that deep mass contributes or genuinely nonzero digit classes do; the theorem is not a bound on deep valuations.

**3. Parameter checks.** If $V=n^{1-o(1)}$, then $\tau,\kappa\ge n^{-o(1)}$ and $\mu=n^{\delta-3+o(1)}$. For $j=2$, $3\rho+\delta-3>0$ and $2\rho>0$. Choose sufficiently large fixed $k$ to beat $Ln^4$ by a fixed power. Alternatively let $k\to\infty$ slowly with $k\le\log n$ and $k|\log\eta|=o(\log n)$; the two gaps persist, the divisor and Parseval bounds remain uniform, and the signed high-angle average is $\ge T/(P n^{o(1)})$, on a proportion $n^{-o(1)}$ of the real band at half that scale. The exact $t=0$ contribution is at most $Ln^4$ even unweighted, so nonzero proper physical records are genuinely needed.

For a concrete fixed window, take $\rho=1+\delta/2$, $k=\lceil4/\delta\rceil$, $j=2$ and $V=n^{1-b}$ with $0\le b<\delta^2/1000$. Then $\tau\ge n^{-2b-o(1)},\ \kappa\ge n^{-4b-o(1)},\ W_2\ge n^{5+\delta-\rho-20b-o(1)}$, and $\mu\ge n^{-3+\delta+8b-o(1)}$. The two margins follow from $2\rho-16kb>0$ and $3\rho-3+\delta+8b-32kb>0$. The nonprincipal lower exponent is at least $4+\delta/2-36b-1/k-o(1)>4$ with slack. This includes amplitudes a fixed power below the top. A first digit alone follows from the corresponding two conditions with $j=1$, not throughout the same full range.

**Limit and successor.** Dropping the final actual rotation would replace $v(t)$ by $u(t)c_t$, which can have negative coefficients at distinct true lags mapping to the same digit. Positivity of its continuous transform does not prevent this folded cancellation. A receiver uniform under the actual diagonal row gauge $e(\gamma U_E)$ may use the proved result directly; a receiver allowing only the original unrotated digit may not. Progress on the global target must still either control that same physical gauged signal, force an unrotated two-sided bound, or bypass the spectral route.

**One common real rotation over a whole prime bank.** In the near-full statement the choice of the winning numerator $a_p$ for each typical prime used no sampled $\gamma$. Sum the established nonnegative real functions $J_p(\gamma+a_p/p^3)$ and only then average over the original $\Omega$. This gives a common real $\gamma$ with pooled net $\gg T/n^{o(1)}$, since the typical bank has $\gg P/L$ primes. The same conclusion holds after subtracting *all* exact self terms over the bank: their total $\ll LPn^4$ is power-smaller when $\rho<1+\delta$. Each remaining genuine integer $t\ne0$ can mark its raw octet at only $O(1)$ bank primes by the height and superlinear prime size. A fixed order class ($p$ or $p^2$) can be retained by pigeonholing the net, without inventing one universal numerator. Thus the extra circle angle can be the same across a contributing bank, not a fresh freely chosen gauge per record or prime. The frequency $a_p$ still varies with $p$; there is no inference that $\gamma=0$ works.
