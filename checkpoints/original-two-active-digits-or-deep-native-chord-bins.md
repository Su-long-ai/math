# All power excesses: a two-active-digit signed circuit or many deeply congruent true chords

**The unrestricted eighth moment remains open.** This is a power-scale necessary alternative at every fixed \(T=T_8\ge n^{5+\delta}\), including \(0<\delta\le 1/3\). It concerns the original physical positive chord dyad on the dominant band. The alternative addresses the poor single-prime degree in the [long circuit theorem](original-long-first-active-native-circulations.md); it does not posit that optimizing Fourier modes are independent uniformly distributed characters, or that the deeper branch is impossible.

Keep the usual \(m\le n^2,\tau,\mu,Q\asymp_L T\), \(L=n^{o(1)}\). Let \(P\) be a sufficiently small fixed power below \(T/m^2\), still a fixed power above \(n\). We may impose \(K_0=m^4/(PT)\ge 1/L\) whenever the light branch below is being considered (its nonempty spectrum will force this); to avoid rounding degeneracies replace \(K_0\) by \(\max(1,m^4/(PT))\). Take \(h=n^{-\eta}m/K_0\) with sufficiently small fixed \(\eta>0\), and truncate at \(m\) if necessary. In the worst \(m=n^2\), \(h\) is as close in exponent to \(n^{2\delta}\) as desired. More generally \(m/K_0\gg n^c\): for the untruncated term this follows from \(PT/m^3\asymp (T^2/m^5)n^{-o_\delta(1)}\) and \(T^2/m^5\ge n^{2\delta}\); the small deliberate loss in the choice of \(P\) is fixed, not a universal subpower.

On the fixed original dyad, first carry out the usual typical-\(p\) raw-score palette cleanup (injectivity of raw scores mod \(p\)) and the preliminary light-bin trimming **modulo \(p\)** before the signed Jensen lower. These lose \(o(m)\) true occurrences for a \(1-o(1)\) fraction of the primes as in the [chord theorem](original-first-active-chord-circuits-with-private-quartet-completions.md); denote the surviving per-prime dyad by \(D_p\). Its maximum row degree within a score residue is \(d\le L(1+m/P)\). All counts below refer to genuine chord occurrences, not to freely selected integers.

**(D) Deep squares of the quotient.** For \(\gg P/L\) original primes a positive absolute fraction of the \(m\) true chords is in score bins mod \(p^3\) containing at least \(h\) occurrences *at that prime*. In particular these primes carry in total
\[
       \gg Pmh/L
\]
marked, nonzero differences \(U-V\equiv0\bmod p^3\), counted with their genuine two-chord multiplicities, on four distinct actual roots, each chord still carrying its original positive \(c_U,c_V\asymp\tau\). A fixed exact score has at most \(L\) true lifts; and for a fixed chord, each common-root/endpoint orientation and target score residue mod \(p\) leaves \(O(1)\) other choices by raw palette injectivity. These exceptions are negligible relative to \(h\). No conclusion that \(c_{U-V}\) is large or positive is built into this deep branch.

**(S) Shallow genuine signed circuit.** Otherwise for a positive fraction of typical primes one may discard all the above \(p^3\)-heavy bins and still retain at least a fixed positive fraction of the original true chord dyad. Apply the signed first Gram and its shell extraction to this genuine pre-Jensen restriction: it permits such constant retention since \(\sum_d w_dc_d\gg m\tau^2\), with the same zero and static prime-averaged upper bounds. It gives \(P/L\) primes with original five-signed mass \(\gg T/(PL)\) after dividing by \(\tau^4s\), with common \(r\asymp_L Tz/m^2,\ z=s/\tau^2\ge1/L,\ K\le LK_0/z^2\) distinct exact lag names per prime, and sum of absolute weights \(\le LT/P\). The trim is invariant under reversal (use symmetric absolute-score criteria, or simultaneously discard each bad bin and its reflected bin on a symmetric dyad). The same original \(\Omega\), raw endpoints, and original Fourier readings are kept. Each surviving bin modulo \(p^{e+2}\) has at most \(h\) occurrences for every subsequent \(e=v_p(t)\ge1\), because it is contained in an already light bin mod \(p^3\).

Then for one sufficiently large fixed even length \(\ell\) there is a positive real signed circulation of genuine proper physical octets on \(\ell\) distinct native primes, with a **common choice of at most two active digits**, that is, testing \(a_pt/p^e\) modulo \(p^b\), \(b=1\) or \(2\), \(a_p\) a unit. The \(\ell\) absolute core chord scores and the \(\ell\) absolute integer edge lags are each pairwise distinct. Every edge receives a separate true quartet of ticket roots; all \(4\ell\) ticket roots are distinct and avoid every core root. Its positive signed sum is on the same sign- and phase-blind calibrated selection of ticket completions as in the long chord theorem. Exact \(C\) may vary from edge to edge, and different core chords may still share endpoints. This is not the earlier full signed one-common-\(C\) statistic.

### Conditioning on a proven density of winning modes, then averaging matrices

Use the chord kernel of the long theorem, with all proper ticket choices and the same normalization \(\tau^4 s r\). Write \(W_p\) for its real Hermitian matrix before testing a native phase. Across all primes, \(\sum_p|W_p(u,v)|\le L\) entrywise: nonzero \(t=U_u-U_v\) has only a bounded number of bank primes and comparable true ticket multiplicity. Each \(\|W_p\|_{op}\le Ld\). Let \(w_p=\mathbf1^*W_p\mathbf1\gg T/(PLr)>0\), with total variation at most \(Lw_p\). For \(a\in\mathbb Z/p^2\), let \(J_p(a)_{uv}=W_p(u,v)e(a(U_u-U_v)/p^{e+2})\). This is well-defined mod \(p^2\) on genuine nonzero entries because \(p^e\mid U_u-U_v\); it is Hermitian. Its row-sum response \(F_p(a)\) is real. The support of the signed marginal for \(t/p^e\bmod p^2\) has at most \(K\) residues, so Parseval and Cauchy give
\[
   p^{-2}\sum_{a\ne 0}|F_p(a)|^2\ \ge\ w_p^2(1/K-1/p^2).
\]
Here \(p^2\gg K\) by a power: at \(P\) close to \(T/m^2\), \(P^2/K_0\) is close to \(T^4/m^{10}\ge n^{4\delta}\) in exponent. By a dyadic split into magnitude, sign and whether \(p\mid a\), for \(P/L\) bank primes there is one common relative size \(v\) and sign with a corresponding set \(E_p\) of modes of measure \(\gamma_p=|E_p|/p^2\gg1/(LK v^2)\) and response of that sign of magnitude \(\ge vw_p\). We have \(v\gg1/(L\sqrt K)\); ranges up to \(L\), and all cutoffs can be fixed before measuring priors. After division by \(p\) if necessary, these modes have a common one- or two-digit active depth.

For each prime choose \(a_p\) independently uniformly **from \(E_p\)**, not from the full unit group. Every choice already has
\[
      \|J\|_{S^\ell}\ge |\mathbf1^*J\mathbf1|/m\gg
      B:=m v/(Lz),\qquad J=\sum_p J_p(a_p).
\]
There is an exact positive-semidefinite upper
\[
   {\mathbb E}_{E_p}J_p(a)^2\ \preceq\
      \gamma_p^{-1}{\mathbb E}_{\mathbb Z/p^2}J_p(a)^2
     =\gamma_p^{-1}\big[{\bf1}_{p^{e+2}\mid U_u-U_w}
                                 (W_p^2)_{uw}\big]_{u,w}.
\]
The identity uses an actual two-step path, so both component differences are \(p^e\)-divisible, and their sum telescopes. The inequality uses positivity of each matrix square, not an entrywise comparison of signed conditional characteristic functions. To bound the sum of these averaged squares in operator norm, use absolute row sums of the displayed blocks *before* scalar conditioning: for a fixed \(u\), original neighbor \(v'\) and mark \(p\) on the first edge, at most \(h\) final chord occurrences \(w\) have \(U_w\equiv U_u\bmod p^{e+2}\). Each nonzero pair has at most \(L\) prime names and all entries have absolute value at most \(L\). Thus the sum of block row sums is at most \(Lmh\), and semidefinite domination gives
\[
            \left\|\sum_p{\mathbb E}_{E_p}J_p(a_p)^2\right\|_{op}
                   \le L K v^2 m h=o(B^2)
\]
by a fixed power, using \(Kz^2\le LK_0,\ K_0h/m\le n^{-\eta}\). This is why a better-than-RMS response is allowed to be scarcer: its squared size exactly pays the conditional density in the variance. Maximal single-prime norm \(Ld=o(B)\) also has power slack: \(B\gg m/(L\sqrt{K_0})\), and close to \(P=T/m^2\) this is at least of order \(T/m^2\) up to the explicit small power; in particular \(d/B\) is bounded by a small power times \(m^5/T^2+ m^0/P\), power-small for the stated parameters. If \(K_0\) was truncated to 1 use \(m\gg d\) directly.

Independently assign every bank prime an edge role, uniform on the \(\ell\) slots. For each \(j\), the centred matrices \(({\bf1}_{p:j}-1/\ell)J_p(a_p)\) are independent across \(p\) and mean zero under this *joint* randomization. Matrix Bernstein with the preceding variance and norm bounds gives exponentially small failure of \(\|J_j-J/\ell\|_{op}\le n^{-c}B\); sufficiently large fixed \(\ell\) allows conversion to \(S^\ell\). By averaging fix the actual numerators so conditional role failure remains exponentially small. Score-group and absolute-integer-lag roles now cost \(n^{o(1)}\sqrt m=o(B)\) with power margin since \(m/K_0\gg n^c\). Apply the [long-cycle projection and ticket balance proof](original-long-first-active-native-circulations.md) without using the old coarse \(md\) variance bound. The rounding error for private completions is negligible as \(r B/m\gg T^2/(Lm^5)\) up to the original small power in \(P\), a positive power. This proves (S).

The alternative is exhaustive, not exclusive: either a positive fraction of typical primes loses a positive fraction of their dyad to \(p^3\)-heavy bins, or a positive fraction retain enough for the signed proof. The deep comparison has pre-Jensen physical weights on its two chords, not the full signed fifth measurement. A single optimized phase is not treated as an unbiased measurement, and this argument makes no assertion about \(n^5\) without pricing one or both remaining branches.

## Removing the deep-bin hypothesis on the full original completed chord kernel

**Stronger unconditional necessary consequence of every power excess.** Alternative (S) holds without assuming any upper on deep raw-score bin occupancy and without \(p^3\)-bin trimming. The crucial distinction is between the size of a deep *vertex* bin and the number of actually occurring exact lag names with a prescribed active residue. This second count limits the possible ends of a genuine two-step path, and the very same number improves the Fourier response. Consequently the dense-deep branch above need not be eliminated in order to obtain the circuit. It could still occur; no unconditional upper on \(T\) follows.

Start on the original per-prime true dyad with just the usual raw palette and light **mod-\(p\)** trim, not the optional mod-\(p^3\) deletion. Extract its signed shell as above. For each of its realized \(K_p\le K\) distinct signed integer lags define
\[
  g_b=\#\{t\text{ realized on that prime's shell}:\ t/p^e\equiv b\bmod p^2\}.
\]
Before testing any frequency, split the shell at that prime by ordinary dyadic sizes \(g\le g_b<2g\). This uses only exact labels and is symmetric under negation. One dyad has signed sum at least the original per-prime positive net divided by the number of dyads; the original total variation still bounds the entire retained variation. Choose a common \(g\) on a \(P/L\) bank. Only **at most \(K/g\) active residues** remain; each has at most \(2g\) actual integer lags. These facts remain true even if some aggregated signed residues vanish. No signs were selected, and all the true proper ticket completions at a kept exact lag remain available.

In the preceding Parseval argument use the smaller support \(K/g\). The common response dyad \(v\) comes on a fraction
\[
                 \gamma_p\gg g/(LK v^2),\qquad
                 v\gg L^{-1}\sqrt{g/K}.
\]
For a fixed genuine first step \(u\to v'\) at prime \(p\), any second step contributing to the full-frequency expectation of the square must have active residue *opposite* that of the first. There are at most \(2g\) such exact integer lag names, not \(h\) choices from a deep vertex bin. For each named lag the middle vertex determines the final exact chord score and hence at most \(L\) physical occurrences. Therefore the absolute row-sum bound on the summed unconditioned block squares is at most \(Lmg\). The conditioned variance is at most
\[
                 Lmg/\min\gamma_p\ \le\ LmKv^2,
         \qquad \frac{LmKv^2}{B^2}
                      \le L\,Kz^2/m\ \le L K_0/m .
\]
As above \(K_0/m\ll n^{-c}\) for *every* \(\delta>0\). This cancellation of \(g\) uses the same pre-frequency real-ledger split on both sides; it would be invalid to assume unbiased maximizing modes or to count fictitious intermediate residues. The single-prime degree bound and all margin, role, balanced-completion and signed-trace estimates proved above now apply verbatim. Thus at every fixed power excess there is a positive signed rainbow circulation with \(\ell\) distinct absolute integer lags, \(\ell\) distinct absolute core scores, proper original five-factor octets and private tickets, at **only the first or the first two active digits** on an original \(P/L\) bank. The choice of active depth is common, not separately prescribed in advance. For \(0<\delta\le1/3\) this does not force *only* the first digit; nor does it force full pairwise disjointness of all core endpoints or a common level \(C\). This is a lower on necessary structure, not a proof of the unrestricted eighth moment.

## On the same winner vector all core raw endpoints can be kept disjoint, even at small excess

In the strengthened conclusion just proved, **all \(6\ell\) physical roots can in fact be required pairwise distinct at every fixed \(\delta>0\)**. The old coarse \(O(nm)\) bound for raw-root column leverage is unnecessary once the genuine mode distribution above is available.

Write \(\Pi_x\) for the diagonal projection to all core chord occurrences through one given actual raw root \(x\) (at most \(2n\)). Put \(\bar J=\sum_p {\mathbb E}_{E_p}J_p\). If \(\phi_p(b)=|E_p|^{-1}\sum_{a\in E_p}e(ab/p^2)\), then \(\sum_b|\phi_p(b)|^2=1/\gamma_p\). At one genuine source \(v'\), at most \(2g\) exact lags can have any one prescribed active residue, and each determines the other score, with at most \(L\) physical lifts. Thus \(\sum_u|({\mathbb E}J_p)_{u,v'}|^2\le Lg/\gamma_p\le LK v^2\), where \(v\) on the right denotes the response size. Because any nonzero marked pair occurs on at most \(L\) true primes, Cauchy and the preceding column bound show
\[
   \|\bar J\Pi_x\|_{op}^2\le\|\bar J\Pi_x\|_{HS}^2
       \le L n P K v^2,\qquad
   L n P K v^2/B^2\le L n m^2/T\ll n^{-c}.
\]
For the independent rectangular fluctuations \(Y_p=(J_p-{\mathbb E}J_p)\Pi_x\), both variance parameters \(\|\sum_p{\mathbb E}Y_p^*Y_p\|\) and \(\|\sum_p{\mathbb E}Y_pY_p^*\|\) are bounded by the preceding unprojected \(LmKv^2\) operator estimate (subtracting the squared mean is PSD-safe; insert the contraction on the appropriate side). Also \(\|Y_p\|\le 2Ld=o(B)\) by a power. Rectangular matrix Bernstein and a union bound over all actual roots yield with exponentially high probability
\[
                     \max_x\|J\Pi_x\|_{op}\le n^{-c'}B.
\]
This event involves just the selected modes and can be imposed simultaneously with the prime-role success. Freeze such a vector. The raw root-colouring proof in the [long-circuit checkpoint](original-long-first-active-native-circulations.md) uses the true matrices \(T_x=J\Pi_xJ\), so one substitutes \(\max_x\|T_x\|\le n^{-2c'}B^2\) for its old coarse \(Lmn\) estimate: \(\sum_xT_x=2J^2\), predictable variation is bounded by \((\max_x\|T_x\|)\,2J^2\), and the same relative-error, large-fixed-length and expectation arguments follow. One may additionally retain absolute-score separation by treating each exact absolute score as one extra vertex constituent; those group sizes are \(L\), and padding to fixed arity does not change the power margins. Absolute lag edge roles and the genuine balanced private ticket lift are unchanged. This asserts all raw roots are disjoint, including across nonadjacent core chords; it still permits varying \(C\) between the physical edges and still need not be only one active digit.

## Independent checks and remaining upper

[Independent proof](https://github.com/Su-long-ai/math/blob/6982926aa82cd269c5c2d1816f752f5388e7368d/notes/support-adaptive-native-occupancy-variance-and-root-leverage.md) and [GitHub six-prime, native-variance and raw-leverage regression](https://github.com/Su-long-ai/math/actions/runs/48542792791), verified support revision `61657e8af5bc6c86546053bd889f318ba8aff886`. Its small exact cubic example tests 5 of 25 modes, preserves two off-diagonal deep pairs while excluding 24 incompatible ones, and checks all 14 actual raw-root panels. It tests algebra only, not a superlinear-prime hypothesis or an asymptotic power excess.

For a complementary actual **upper** at all amplitudes see the [true-band dual progression dispersion and physical pair receiver](https://github.com/Su-long-ai/math/blob/5c39f6be177e632f4a3400f066c96d7ce499d57a/notes/support-common-lag-true-band-dual-gap-dispersion.md). An exact eighth excess cannot come from a band covered by fewer than a small power of congruence combs of comparable total measure; a progression covering positive Fourier mass forces many actual root pairs in the corresponding enlarged centered box. No proof puts all the decisive mass into those progressions. The two-active-digit circulation is therefore still a necessary consequence, not the missing opposite inequality.
