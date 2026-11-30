# Exact eighth-moment pruning of global prime-power cube bins

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), and let \(T=\int_{\mathbb T}|F_A|^8\) for \(F_S(\alpha)=\sum_{x\in S}e(\alpha x^3)\). Fix \(0<\delta<1/4\) and suppose \(T\ge n^{5+\delta}\). Take
\[
 c\sqrt n\le P\le C n^{1/2+\delta/8},\quad
 p\in[P,2P],\quad \sigma=\delta/8,\quad b=\sigma/10^5,
\]
with \(c,C>0\) fixed. For each prime \(p\), choose arbitrarily at most \(J\le n^{b/32}\) intervals on the circle of width \(O(1/p)\). For each interval one may independently choose \(j\in\{4,5,6\}\) and remove the actual roots satisfying \(x^3/p^j\bmod1\) in that interval. Also remove all \(x\le n^{1+\delta/4}\). Denote the resulting set of deleted roots by \(B_p\). Then, uniformly in the choices,
\[
 \sum_{p\in[P,2P]}\int |F_{B_p}|^8
 \ll_{\delta,c,C} P\,T\,n^{-b/2}.
 \tag{1}
\]
Constants may also depend on the bound in the interval width and on those in \(M\asymp n^2\). This is stronger for the inverse than a count of roots in the bins: the bins are negligible in the **true eighth-moment deletion** of the [light-stride reduction](regular-light-stride-reduction-and-sharpness.md). It permits choices depending on the entire \(A\) and on \(p\), but each individual interval has a common center for all roots, not an arbitrary center depending on the root's residue row.

## Reciprocal phase bound for one fixed nonzero difference

Let \(j\in\{4,5,6\}\) and \(D\) be an integer with \(P^j n^\sigma\le |D|\ll n^6\). Uniformly for each integer \(1\le h\le \lfloor n^b\rfloor\), we have
\[
 \sum_{P<m\le2P} e(hD/m^j)
 \ll_{\delta,c,C} P\, n^{-\sigma/(2^{12}-2)} .
 \tag{2}
\]
Sum over all integers \(m\) here, not over primes. The \(k\)-th derivative of \(hD/m^j\) has fixed sign and size comparable to \(\lambda_k=|hD|/P^{j+k}\), for a constant depending only on \(j,k\). Choose the smallest \(k\ge2\) with \(\lambda_k\le n^{-\sigma}\); we have \(k\le12\) by \(P\gg\sqrt n\) and \(|D|\ll n^6\). After division by \(P\), the [classical van der Corput bound, as stated in (1) of Heath-Brown](https://arxiv.org/pdf/1601.04493), is \(O(\lambda_k^{a_k}+P^{-2^{2-k}}\lambda_k^{-a_k})\) with \(a_k=1/(2^k-2)\). For \(k=2\) the second term is \(O(n^{-\sigma/2})\), since \(\lambda_2\ge n^\sigma/P^2\). For \(k\ge3\), minimality gives \(\lambda_k>n^{-\sigma}/P\), and \(2^{2-k}\ge3a_k\), so the second term is \(O(P^{-2a_k}n^{\sigma a_k})\). These yield (2), including its explicit uniform exponent.

Use the Fejér kernel at bandwidth \(\lfloor n^b\rfloor\). On \(\|D/m^j\|\le C_1/P\) it is \(\gg n^b\), since \(P\gg\sqrt n\). Its zero frequency contributes \(O(P)\), all other coefficients are at most one in absolute value, and (2) bounds their sums. Consequently
\[
 \#\{m\in[P,2P]\cap\mathbb Z:\|D/m^j\|\le C_1/P\}
 \ll_{\delta,c,C,C_1} P n^{-b}.
 \tag{3}
\]
In particular this bounds the number of eligible primes for this one fixed \(D\). No distribution theorem for primes and no oscillation on the prime divisors of a fixed true chord are implicitly used.

## Actual collisions, including near-zero diameter

The contribution of the low-root set alone to the eighth moment is \(O_\eta(M^\eta n^{5+\delta/4})\) by the [uniform short interval bound](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height). Remove it first and consider only actual collisions with all eight roots above \(n^{1+\delta/4}\).

For any one true eight-root collision choose the two extremal actual roots, \(x_{\max},x_{\min}\), independently of \(p\). Its exact cube diameter is \(D=x_{\max}^3-x_{\min}^3\). Call it small if \(D< P^6 n^\sigma\). Then, since the roots are high,
\[
 x_{\max}-x_{\min}\ll P^6 n^\sigma / n^{2+\delta/2}
 \ll n^{1+3\delta/8}.
\]
Partition the physical interval into consecutive cells of this last width up to a sufficiently large constant; a small-diameter tuple is contained in two adjoining cells. Each actual root lies in at most two such unions. The localized eighth bound summed over unions thus bounds the total number of small collisions by \(O_\eta(M^\eta n^{5+3\delta/8})\), using \(\sum_j |A\cap(I_j\cup I_{j+1})|^4\le (2n)^4\). At \(P\asymp\sqrt n\) the stronger upper \(O_\eta(M^\eta n^{5-3\delta/8})\) holds by the same calculation. These bounds include repeated endpoints and diameter zero.

Every other actual collision has \(D\ge P^j n^\sigma\) for each allowed \(j\). If all eight roots lie in a single selected global bin for \(p,j\), then \(\|D/p^j\|\ll 1/P\), irrespective of its center. By (3) summed over the three allowed depths, it can enter one specified ordinal bin (such as the first) for at most \(O(Pn^{-b})\) primes. Positivity now bounds the sum of the eighth moments over that bin across primes by \(O(P n^{-b}T+P M^\eta n^{5+3\delta/8})\). For a union of \(J\) bins, first make its pieces disjoint by trimming overlaps, use the triangle inequality in \(L^8\) and Hölder, and then use positivity to replace each trimmed piece by its original bin. The total loss is \(J^8\). Include the low-root piece separately by the two-term \(L^8\) inequality. Taking a fixed sufficiently small \(\eta\) relative to \(\delta\) proves (1).

This shows that the [isolated critical Hensel example](critical-stride-hensel-depth-barrier.md) cannot enter the inverse through its special global low-digit bin on a full-order family of primes for one \(A\). It leaves the actual scalar stride energy open, in particular when bin offsets genuinely vary with every light row, or when large exact energy does not produce any such bin at all.
