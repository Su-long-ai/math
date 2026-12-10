# Balanced critical digit windows: use the complete kernel, not a pointwise sparse Weyl bound

Let \(p>3\) be prime and \(P\in\mathbb F_p[t]\) cubic with nonzero leading coefficient. In an arbitrary cyclic raw interval of length \(J\) write \(t=1,\ldots,J\) after translating \(P\); there is no bound on the new coefficients. Assume \(1\le J\le p\). Put \(K(s)=\sum_{t=1}^J e_p(sP(t))\), \(U_j=p^{-1}\sum_s |K(s)|^j\). We prove
\[
  U_8\ll L(J^{11/2}+J^8/p).                                      \tag{1}
\]
where \(L=O_\epsilon(J^\epsilon)\) with adjustment of intermediate epsilons. In particular \(U_8\ll L(J^5+J^8/p)\) if \(p^{2/5}\lesssim J\le p\). The \(J^8/p\) principal term really occurs for every placement. Neither (1) nor a pointwise bound for the complete \(K\) is asserted for arbitrary signed subsets in place of \(K\). 

**The entire low-amplitude range uses only an exact second moment.** For each input there are at most three other input residues with the same cubic image (counting itself), so \(U_2\le3J\). On \(|K|\le J^{3/4+\epsilon}\) we therefore have
\[
              p^{-1}\sum_{\rm low}|K(s)|^8\le J^{9/2+6\epsilon}U_2\le 3J^{11/2+6\epsilon}.
\]
No fourth-moment estimate is necessary. In particular, do not apply Hausdorff–Young from \(L^3\) to \(\ell^{3/2}\); that direction is false. An earlier version tried this in a superfluous fourth-moment argument, which is withdrawn.

**Large values of the actual complete kernel.** On a dyad \(|K(s)|\asymp V\) with \(V\ge J^{3/4+\epsilon}\), apply the cubic case of [Baker–Chen–Shparlinski, Lemma 5.5, pp. 23–24](https://arxiv.org/pdf/2108.10439#page=24), to the *full unweighted* interval, not to selected inputs. Write \(W=q_2^{1/2}q_3^{1/3}\le LJ/V\), \(q=q_2q_3\), with \(q_3\) cube-full (including 1). For the leading coefficient \(\alpha=(a_3s\bmod p)/p\) there is an integer \(b\) with
\[
                    |\alpha-b/q|\le L/(V^3W^3).
\]
Choosing the subpower losses sufficiently small gives \(q\le W^3<p\). For \(s\ne0\), \(k=q(a_3s\bmod p)-bp\) is therefore a **nonzero** integer. For each fixed denominator pair, each \(k\) determines at most one \(s\bmod p\), and \(|k|\le Lpq/(V^3W^3)\). There is no \(+1\) endpoint term: if the last bound is less than one there are no such \(s\). Since \(q/W^3=q_2^{-1/2}\), and the cube-full integers up to \(Y\) number \(O(Y^{1/3})\) (write each prime exponent using \(3,4,5\), or see (5.4) in the cited paper), one has \(\sum_{W\le X}q/W^3\ll X\log(2X)\). Thus
\[
        p^{-1}\#\{s\ne0:|K(s)|\gtrsim V\}\ll L J/V^4 .
\]
The entire nonprincipal high eighth moment is at most \(LJ^5\), summing dyads up to \(J\). The lower part is bounded by \(LJ^{11/2}\) as just proved; the principal frequency contributes exactly \(J^8/p\). This proves (1).

**Original, physically mixed octets.** On raw good residue leaves \(A_r\subset r+p[1,H]\) of sizes \(n_r\), use the [proved true leaf bounds](original-cubic-eighth-actual-moment-plane-lattice.md) \(T(A_r)\le LG n_r^4\), \(G=(1+H/p)(1+H^2/p)^{1/3}\). For all original octets, first expand the eight true functions, discard tuples of leaf labels that cannot match modulo \(p\), and bound each remaining integral by the product of its eight \(T(A_r)^{1/8}\) by Hölder. This evaluates the modular count at **one fixed positive vector**, \(z_r=\sqrt{n_r}\). In particular, if the used labels are in an arbitrary translated interval of length \(J\) and \(\rho=J\max_r n_r/n\) with \(n=\sum n_r\), then
\[
              T(A)\ll L G n^4 \rho^4\bigl(J^{3/2}+J^4/p\bigr).       \tag{2}
\]
This is not obtained by assuming pointwise balance of the \(\theta\)-dependent leaf Fourier functions. Counts may vary arbitrarily within each physical leaf.

At \(p\asymp n,\ H\asymp n\), balanced loads \(\rho\ll L\) give the original \(M^\epsilon n^5\) for any translated window \(J\lesssim n^{5/12}\), not just small representatives near zero. At \(J\asymp n^{5/12}\) the principal modular mass has the endpoint order for this upper argument. For \(p\asymp n^{1-\eta}, H\asymp n^{1+\eta}\), the sufficient exponent for balanced \(J\) is \(\min(4/9-2\eta,\;5/12-\eta)\) when \(0\le\eta\le2/9\). Boundedly many derivative-exceptional leaves can be treated separately under the same size or moment conditions as in the physical gluing theorem. With **arbitrarily unbalanced** loads the [previous any-placement \(n^{1/3}\) result](original-modular-cubic-eighth-shifted-interval.md) remains valid. There is not a proof that arbitrary input can be concentrated in one of these windows. **The unrestricted problem remains open.**

## Composite strides, including repeated prime powers

The bound \(U_8\ll_\epsilon m^\epsilon(J^{11/2}+J^8/m)\) holds for **every** \(m\ge2,\ 1\le J\le m\), not just primes, for every cubic with \(\gcd(a_3,m)=1\) on a translated full interval. For fixed-polynomial, good-derivative composite raw leaves the same balanced mixed-octet consequence then holds: in (2) replace \(p\) with \(m\), and allow the subpower losses in the explicit gcd leaf estimates from the [true AP theorem](original-cubic-eighth-actual-moment-plane-lattice.md). The full kernel computation itself does not throw away any singular residue.

**Second moment.** A nonzero integer gap \(h\), \(|h|<J\), has \(g=\gcd(h,m)\le J,\ q=m/g\). Each companion start must solve \(Q_h(t)=0\bmod q\), where \(Q_h(t)=(P(t+h)-P(t))/h\) is a quadratic with leading coefficient \(3a_3\). For \(\ell^e\Vert q\), put \(c=v_\ell(3a_3)\), \(d=\max(0,\lceil(e-c)/2\rceil)\). The roots occupy at most two classes modulo \(\ell^d\): if three were distinct modulo that power, evaluate the leading coefficient by quadratic Lagrange interpolation at three such roots. Every term would have valuation at least \(e-2(d-1)>c\), a contradiction. When \(d=0\) use the single trivial class. CRT gives \(\le2^{\omega(q)}\) classes of common pitch at least \(\sqrt{q/3}\). For each \(g\mid m\) there are at most \(2J/g\) nonzero gaps (no endpoint \(+1\)); thus
\[
 U_2\ll m^{o(1)}\left[J+\sum_{g\mid m,\ g\le J}\frac{J}{g}\left(1+J\sqrt{3g/m}\right)\right]
       \ll m^{o(1)}(J+J^2/\sqrt m).
\]
This proves the low eighth bound \(L(J^{11/2}+J^{13/2}/\sqrt m)\). If \(J\le\sqrt m\) the second term is no larger than the first; otherwise it is no larger than \(J^8/m\).

**Large-value arithmetic and nonprimitive frequencies.** Reduce each \(s/m\) to exact conductor \(Q=m/\gcd(m,s)\), writing \(s'/Q\) in lowest terms. In the preceding large-value proof the integer \(k=q(a_3s'\bmod Q)-bQ\) is a multiple of \(d_0=\gcd(q,Q)\). If nonzero, there are at most \(O(LQq/(d_0V^3W^3))\) possibilities; fixing \(k\) gives at most \(d_0\) possible \(s'\bmod Q\). The factors \(d_0\) cancel. The same denominator sum gives at most \(LQJ/V^4\) such frequencies at that conductor; now \(\sum_{Q\mid m}Q\le m\tau(m)\). If \(k=0\), primitivity of \(a_3s'\bmod Q\) gives \(Q\mid q\), hence \(Q^{1/3}\le q^{1/3}\le W\) and \(V\le LJ/Q^{1/3}\). On each dyad, all eight-moment contributions of this type sum to at most
\[
             \frac{LJ^8}{m}\sum_{Q\mid m}\frac{\phi(Q)}{Q^{8/3}}\ll LJ^8/m.
\]
This includes the actual principal frequency \(Q=1\). The proof uses the same primary large-value theorem only on the complete raw interval; neither prime-power differencing nor reduction to primitive frequencies is being applied pointwise to the sparse original polynomial sum.

**Genuinely arbitrary coefficients, but only on the high-amplitude set.** Define \(F_z(s)=\sum_{t=1}^J z_t e_m(sP(t))\) and \(X=\sum_t|z_t|^2\). On every dyad \(V\le |F_z|<2V\) with \(R=V^2/(2X)\ge J^{3/4+\epsilon}\), the actual weighted moment on that dyad is at most \(L X^4(J+J^4/m)\), without any balance assumption on \(z\). Indeed the preceding count gives
\(\mu\{|K|>u\}\le L(J/u^4+(J/u)^3/m)\) throughout \(u\ge R\): for the exact aliases use \(\sum_{Q\mid m,Q\le (LJ/u)^3}\phi(Q)\le \tau(m)(LJ/u)^3\). Integrating the tail yields \(\|K1_{\{|K|>R\}}\|_1\le L(J/R^3+J^3/(m R^2))\). Test against the phase of \(F_z\) on the dyad and apply Cauchy–Schwarz in the raw variable. For dyad measure \(\mu\) the full-kernel double integral gives \(V^2\mu^2/X\le R\mu^2+\mu\|K1_{\{|K|>R\}}\|_1\). Multiplying the resulting bound by \(V^8\) gives \(L X^4(J+J^3R/m)\), as asserted since \(R\le J\). Level constants can be absorbed by adjusting the cutoff. It remains necessary to handle low amplitudes separately for arbitrary unbalanced weights. No conclusion about unrestricted original \(T_8\) follows from this high bound alone.


**Affine raw progressions and more than one chart.** Any mentioned window modulo \(m\) can be replaced by \(b+u[1,J]\bmod m\) for an arbitrary *unit* \(u\bmod m\). All genuine modular records then use the cubic \(t\mapsto f(b+ut)\), whose leading coefficient remains a unit; the physical heights of the original leaves do not change. For a disjoint collection of \(k\) such charts, individually balanced relative to their own occupancies \(n_j\), Minkowski after the physical estimates gives
\[
 T(A)\ll L G\left(\sum_{j=1}^k \rho_j^{1/2}\sqrt{n_j}(J_j^{3/2}+J_j^4/m)^{1/8}\right)^8 .
\]
For example at \(p\asymp H\asymp n\), \(k\lesssim n^{1/24}\) balanced charts each of length \(\lesssim n^{1/3}\) and otherwise unrelated placements/steps still cost \(Ln^5\): use \((\sum\sqrt{n_j})^8\le k^4 n^4\) and \(G\ll n^{1/3}\). The good-gcd leaf hypothesis is on the *original* residues \(b+ut\); it is not imposed on artificially transformed physical roots. This proves a union bound, not an assertion that a useful collection of charts must exist.