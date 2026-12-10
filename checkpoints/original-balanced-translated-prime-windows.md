# Any translated critical digit window with balanced loads: shift the actual congruent records, not an arbitrary sparse Weyl sum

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
