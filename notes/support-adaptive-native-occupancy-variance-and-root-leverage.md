# Adaptive native variance: occupancy cancellation and physical-root leverage on the all-amplitude shell

**The unrestricted \(n^5\) theorem remains open.** On the genuine signed positive-excess shell, one can choose actual nonprincipal additive modes at the original primes so that **both** their realized matrix variance and every real core-root leverage are smaller than the squared scalar signal by a power. The proof is for two active digits, allowing a mode to have order \(p\) or \(p^2\), and for the variable-\(C\) core-chord graph; it does not prove the corresponding all-exponent fixed-\(C\) assertion. The observed quantities, weights, primes, eight-root completions and eventual core-root privacy are physical. The method does not infer a pointwise upper for the deliberately winning vector from an independent calibration of uniformly drawn modes.

## 1. The original shell and the one extra pre-mode mask

Use the [common integer shell](../checkpoints/original-all-amplitude-common-integer-shell-convolution.md) and [long core-circuit normalization](../checkpoints/original-long-first-active-native-circulations.md). Let \(m\le n^2\) be the true positive chord-dyad cardinality, \(\tau\) its original coefficient size, \(T\ge n^{5+\delta}\) the putative eighth moment, and \(M\le n^{C_0}\) the physical height. For fixed small \(\eta>0\), choose the actual bank \(p\asymp P=(T/m^2)n^{-\eta}\), so \(P\gg n\). Write \(s\) for the magnitude of the fifth true circle coefficient, \(z=s/\tau^2\), and \(r\asymp_L Tz/m^2\) for the true number of opposite tickets per proper core pair on this shell. An arbitrarily small fixed power slack \(n^{-\epsilon}\) may occur in the lower \(z\) or \(r\) cut; choose both slacks much smaller than \(\delta\). \(L=n^{o(1)}\) below can change between lines but does not absorb a fixed negative power of \(n\).

Record the common valuation \(e=v_p(t)\ge1\) of the exact, nonzero, physical lag, with \(p\mid t\). Use the actual globally raw/score-isolated palettes at typical primes, and the pre-Jensen light-chord-residue trim. Keeping the same shell signs, for \(P/L\) actual primes the signed and absolute mass of the eight-root edges are, respectively, \(\gg T/(LP)\) and \(\ll LT/P\) after division by \(\tau^4s\). The true support in exact lags has size at most
\[
                         K\ll L\frac{T}{Pr^2}
                           \ll L\frac{m^4}{PTz^2}.
\]
All these bounds precede a mode choice. Compress to the \(m\) true core-chord vertices, with the (possibly prime-dependent) missing physical vertices padded by zeros. An edge entry sums its true opposite-ticket weights and is divided by the common \(\tau^4sr\); this preserves their numerical values up to a single overall normalization. Denote the resulting symmetric real zero-diagonal kernel by \(W_p\), writing \(U_X\) for the exact core-chord score. Each entry is at most \(L\) in modulus and \(\|W_p\|_{\rm op}\le d=L(1+m/P)\). The latter uses the pre-Jensen trim and the actual score injection. A fixed nonzero lag determines at most \(L\) bank prime names. Thus fixed exact core pair entries can be counted across primes at cost \(L\), and the sum over the prime bank of absolute row masses is at most \(Lm\).

Put \(q_p=p^2\). In each prime's selected original shell let \(g_b\) count **distinct exact integer lags** \(t\) with \(t/p^e=b\bmod q_p\). It is not a count of roots or of fabricated residues. Dyad \(g_b\), and keep all true edges in one dyad \(g\le g_b\le2g\) retaining a positive signed net \(\gg T/(LPr)\). This follows by summing the signed net over the logarithmically many bins, with no deletion by sign. Reversal has \(g_{-b}=g_b\), so the resulting matrices remain Hermitian. Pigeonhole one common \(g\) and keep a subpower fraction of the bank. This mask was chosen solely on the original physical lag classes **before** testing a Fourier mode. In it the number of active residue classes is at most \(K/g\).

For \(a\bmod q_p\), let
\[
 J_p(a)_{XY}=W_p(X,Y)e_{q_p}( a(U_X-U_Y)/p^e).
\]
Zero entries do not require any division. Each \(J_p(a)\) is a unitary conjugate of \(W_p\), so its operator norm is at most \(d\). The row-sum signal \(S_p(a)=\mathbf1^*J_p(a)\mathbf1\) is real. Signed Parseval on the \(K/g\) possible active bins gives a second moment at least \((T/(PrL))^2g/K\); the \(a=0\) share is negligible since \(p^2\gg L K/g\) by \(P=(T/m^2)n^{-\eta}\), \(z\ge n^{-\epsilon}/L\), and \(T\ge n^{5+\delta}\). Dyad the magnitudes of the **nonzero** modes and keep one sign. On its selected set \(\mathcal S_p\) of modes,
\[
 |S_p(a)|\asymp_L u\,T/(Pr),\qquad
 \gamma_p=\frac{|\mathcal S_p|}{q_p}\ge\frac{g}{LK u^2},
 \qquad u^2\ge \frac{g}{LK}.
\]
Pigeonhole one common \(u\) and sign across a subpower fraction of the bank. All subsequent choices \(a_p\) are independent uniform in their actual \(\mathcal S_p\)'s. Every choice vector has the same-sign Rayleigh lower
\[
       \|K_{\rm all}\|_{\rm op}\ \ge\ B_0:=\frac{m u}{L z},
       \qquad K_{\rm all}=\sum_p J_p(a_p).
\]
In particular no unbiased full-group variable is declared to be a winner.

## 2. The deep two-hop block pays for conditioning

For uniform \(a\) on the **whole** group, including zero,
\[
 D_p:=\mathbb E_{a\bmod p^2}J_p(a)^2
       =W_p^2\odot {\bf1}_{U_X\equiv U_Z\bmod p^{e+2}}
       \succeq0.
\]
This follows by telescoping the two true lag phases; it is exactly a block projection of the square, not an entrywise estimate involving artificial intermediate roots. For the actual winner distribution, positivity of every square gives
\[
              \mathbb E_{a\in\mathcal S_p}J_p(a)^2
                     \preceq \gamma_p^{-1}D_p .
\]
Fix a true first hop \(X\to Y\) with residue \(b=t_1/p^e\). A second hop \(Y\to Z\) surviving the deep projection must have true residue \(-b\), hence at most \(2g\) possibilities for its **integer** lag, each allowing at most \(L\) genuine target core chords by the exact binary score fibre. Absolute row sums and the sum of first-hop weights therefore give
\[
    \Big\|\sum_p D_p\Big\|_{\rm op}\ll L m g,\qquad
    V:=\Big\|\sum_p\mathbb E_{a\in\mathcal S_p}J_p(a)^2\Big\|_{\rm op}
             \ll LmKu^2 .
\]
The factor \(g\) in the deep square has exactly cancelled the factor \(g\) in the winner density. No global bound on score bins modulo \(p^{e+2}\) has been used; only the actual second-hop shell is counted. In particular the comparison is not an unjustified averaging of adaptive values in the whole group.

At the chosen scale,
\[
 \frac{V}{B_0^2}\ll L\frac{Kz^2}{m}
      \ll L\frac{m^3}{TP}\le L n^{-2\delta+\eta},\qquad
 \frac{d^2}{B_0^2}\ll L\frac{z^2K}{P^2}
      \ll L\frac{m^4}{TP^3}\le L n^{-4\delta+3\eta}.
\]
Here \(T\le Lm^3\), since the true dyad energy is comparable up to \(L\) and each nonzero binary score has bounded divisor fibre; thus \(m/P\) is large enough to absorb the harmless \(1\) in \(d\). Matrix Bernstein for these independent positive squares (using \(J_p^4\preceq d^2 J_p^2\)) shows that with high probability the **realized** \(\|\sum_pJ_p(a_p)^2\|_{\rm op}\) is at most \(L(V+d^2)\), with no loss comparable to \(B_0^2\). The still-independent prime-role partition may be drawn afterward, using this realized variance.

## 3. Physical core-root leverage on the same winning modes

Let \(\Pi_x\) project onto all actual core chords containing the true raw root \(x\), at most \(2n\) columns. We show that \(\|K_{\rm all}\Pi_x\|_{\rm op}\ll n^{-c}B_0\) for **every** such root on the same winning vector. Write \(\bar J_p=\mathbb E_{\mathcal S_p}J_p\) and
\[
       \phi_p(b)=|\mathcal S_p|^{-1}\sum_{a\in\mathcal S_p}e_{q_p}(ab),
                 \qquad \sum_b|\phi_p(b)|^2=\gamma_p^{-1}.
\]
For a fixed actual core column \(Y\), at most \(Lg\) possible core rows with the same residue \(b\) occur in the support of \(\bar J_p(:,Y)\), because each exact lag reads the other exact score. Each entry of \(W_p\) is bounded. Consequently
\[
        \sum_X|\bar J_p(X,Y)|^2\ll Lg/\gamma_p\ll L K u^2 .
\]
The actual finite bank multiplicity of each nonzero lag gives
\[
 \Big\|\Big(\sum_p\bar J_p\Big)\Pi_x\Big\|_{\rm op}^2
       \le\Big\|\Big(\sum_p\bar J_p\Big)\Pi_x\Big\|_{\rm HS}^2
       \ll L n P K u^2,\qquad
       \frac{L n P K u^2}{B_0^2}
              \ll L\frac{n P K z^2}{m^2}
              \ll L\frac{n m^2}{T}
              \le L n^{-\delta}.
\]
This controls the adaptive **mean** on a root block, not merely fluctuations around an arbitrary mean.

For \(Y_{p,x}=(J_p-\bar J_p)\Pi_x\), both rectangular variance matrices have norm at most \(V\): on the right compress \(\sum_p(\mathbb EJ_p^2-\bar J_p^2)\); on the left use \(J_p\Pi_xJ_p\preceq J_p^2\), and subtract the positive mean square. Also \(\|Y_{p,x}\|\le2d\). Rectangular matrix Bernstein gives
\[
       \Big\|\sum_pY_{p,x}\Big\|_{\rm op}\ll L(\sqrt V+d)
                   \ll n^{-c}B_0
\]
simultaneously for the \(n\) physical roots and together with the realized square-variance event, since the preceding power margins permit exponentially small failure probabilities at intermediate thresholds. Thus a single actual winning vector satisfies all root-leverage estimates and the true-sign Rayleigh lower.

## 4. Consequence and boundaries

Use the [long-cycle matrix gates](../checkpoints/original-long-first-active-native-circulations.md): independent role colours on the actual primes, then actual raw roots, on this one chosen conjugate family. The maximal physical leverage controlling each raw-root Doob increment is now \(\|K_{\rm all}\Pi_xK_{\rm all}\|_{\rm op}\ll n^{-2c}B_0^2\), not the earlier crude \(nm\). The sum over roots of these positive matrices is \(2K_{\rm all}^2\), so Freedman and the \(S^k\) loss are absorbed by taking \(2k\) sufficiently large but fixed. A separate true absolute-lag role split is also affordable: each lag-group kernel has bounded degree by the exact target scores and at most \(L\) attached primes; its variance is at most \(Lm\), while \(B_0^2/m\gg n^{2\delta-\eta}/L\). Thus the long linked native loop has distinct actual primes, distinct absolute exact lags, and pairwise disjoint true core roots. The proper opposite tickets can be retained with the previous phase-blind balanced rounding: each shared raw root bans \(Ln\) options, \(r\gg n\), and the rounding scale has \(rB_0/m\gg n^{c}\) on the shell by \(r\asymp_L Tz/m^2\), \(u^2\ge g/(LK)\). Each edge still has all five original circle readings. For length \(\ell=2k\) this supplies \(6\ell\) distinct true raw roots above any fixed excess exponent \(\delta>0\).

Sources for the matrix steps: [Tropp's matrix Bernstein inequality](https://arxiv.org/abs/1004.4389) (self-adjoint sums and rectangular dilation), and [Tropp's matrix Freedman inequality](https://arxiv.org/abs/1101.3039) (Theorem 1.2, applied to both signs with deterministic bounds on predictable quadratic variation). The role and ticket steps use the same deterministic physical gates as the cited long-loop checkpoint; no new theorem about cubic distribution or a sparse random physical model is assumed.

The two active digits keep \(\operatorname{ord}(a_p)\in\{p,p^2\}\); they do not force pure first-active-digit bias in the full low-exponent range. The original cycle may have different exact \(C\)'s on different edges, and the scalar signed loop remains an adaptive weighted lower. No upper to match it, no uniformly shallow exponent \(e=1\), and no unrestricted \(n^5\) bound follow here.


[Independent GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48542792791) checks the true cubic panel p=5, C=-1198, with ten actual core chords and physical eight-root edges: exact-lag occupancy 2 to 3, exact two-hop projection (two nonzero off-diagonal deep entries and 24 removed entries), a selected five-mode positive stratum out of 25, its conditional PSD inequality, and all 14 actual raw-root mean-leverage panels. This finite small-prime calibration checks the identities, not the asymptotic superlinear premise or a true global moment excess.
