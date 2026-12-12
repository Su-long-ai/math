# Native square-modulus source-adaptive score arcs by a mixed-convolution bound

**Proved anti-concentration on a low-fold score core; the unrestricted scalar eighth moment remains open.** This treats four distinct owner-selected coefficients, after all four genuine source roots, on each typical prime of the **prescribed** native dyad. It does not select a smaller scale or average the owner’s row over primes.

Let \(A\subset[1,M]\) have \(n\) integer members, \(M\le n^C\) for fixed \(C\), let \(f\in\mathbb Z[X]\) be a fixed cubic, and set \(S=f(A)\). Assume \(|kS|\le n^{2+o(1)}\) for each fixed \(k\) (here folds through 8 suffice). On all but \(o(n/\log n)\) primes in any prescribed dyad \([P,2P]\) with \(P\asymp n\), put \(q=p^2\). For each full source \(x\in A^4\) of actual total \(z=\sum f(x_i)\), choose an arbitrary modular row \(c_1,\dots,c_4\) and an arbitrary cyclic interval \(I_x\subset\mathbb Z/q\mathbb Z\) of at most \(R<p\) residues. Require **some coefficient difference to be a unit mod \(p\)**. Count only original ordered targets \(y\in A^4\) of the same *integer* total \(z\), with \(\sum c_i f(y_i)\bmod q\in I_x\). Then uniformly over all such owner choices,

\[
 N_p\le n^{11/2+o(1)}\sqrt R.
\]

For \(p^{2-\gamma}\) consecutive residues, \(1<\gamma<2\), the absolute bound is \(n^{6-(\gamma-1)/2+o(1)}\); on a near-sixth core, \(T_8\ge n^{6-o(1)}\), this is a power-small share of the genuine octets. No positive capture by any such arc is supplied here.

## 1. Two real-score inputs

For a modulus \(m\), let \(\mu_m(t)=\#\{u\in A:f(u)\equiv t\bmod m\}\) and \(r_m=\mu_m*\widetilde{\mu_m}\), where \(\widetilde\mu(t)=\mu(-t)\). By the binary cubic divisor bounds on positive roots, a *nonzero actual integer* difference has at most \(M^{o(1)}\) ordered representations. True equal-score pairs number at most \(3n\).

* Apply [physical extrapolation](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) at its exact natural scale to \(Y=2S\), \(h=2\), \(\beta=1\). Indeed \(|2S|=n^{2+o(1)}\) by the binary sum bound, and \(|4S|\le n^{2+o(1)}\). Almost all such \(p\) have \(|(4S-4S)\cap q\mathbb Z|\le n^{o(1)}\) by (2) there. Any one residue fibre of the true difference set \(S-S\) has size at most that kernel size: subtract a fixed member of that fibre and use \((S-S)-(S-S)=2S-2S\subset4S-4S\). Consequently \(\sup_{t\ne0}r_q(t)\le n^{o(1)}\).
* Independently, sum the unequal-score contributors to \(r_p(0)\) over the prescribed prime dyad. Each true nonzero \(f(u)-f(v)\) has only \(O_{f,C}(1)\) such prime divisors by its polynomial height. Adding the true equal-score pairs, Markov at \(n\log^3 n\) gives \(r_p(0)\le n^{1+o(1)}\) for almost all of the same primes. This argument is important: the upper bound for an individual pair-sum residue modulo \(p\) does not by itself give this diagonal-difference estimate.

Take the intersection of the two good prime sets. In particular \(r_q(0)\le r_p(0)\le n^{1+o(1)}\), \(\|r_q\|_1=n^2\), and \(\|r_q\|_2\le n^{1+o(1)}\). Also \(r_p(t)\le r_p(0)\) for every \(t\) by Cauchy--Schwarz.

## 2. Three variables, the fourth fixed by the real total

Choose a coefficient class of minimal multiplicity modulo \(p\), permute so that its representative is \(c_4\), and subtract \(c_4z\) from the row. Its remaining coefficients \(a,b,c\) include at least two units \(a,b\): there are at least two classes, and the chosen class has at most two entries. Allow any shifted set \(I\) of residues in place of the original arc. Weighted group push-forward under multiplication by \(a\) is denoted by \(\mu_a\).

For units \(a,b\), the additive energy identity and Cauchy--Schwarz give
\[
 \|\mu_a*\mu_b\|_2^2
  =\sum_t r_a(t)r_b(t)\le \|r_q\|_2^2\le n^{2+o(1)}.
\]
Here \(r_a\) denotes the difference convolution of \(\mu_a\), a permutation of \(r_q\). If \(c\ne0\), neglect the restriction on the fourth root until the first three are chosen. It is then fixed up to the degree of \(f\) by the exact total, so the owner count is at most
\[
 3\|\mu_a*\mu_b\|_2\ \|\mu_{-c}*1_I\|_2 .
\]
The last squared norm equals \(\sum_t r_c(t)r_{I-I}(t)\).
If \(c\) is a unit, the diagonal and off-diagonal estimates imply
\[
 \|\mu_{-c}*1_I\|_2^2\le n^{o(1)}(n|I|+|I|^2).
\]
If \(c\) is a nonzero nonunit, \(c=pc'\) and its differences are supported on \(p\mathbb Z/q\mathbb Z\), with each fibre bounded by \(r_p(0)\). Thus, writing \(I_j=\{i\in I:i\equiv j\bmod p\}\),
\[
 \|\mu_{-c}*1_I\|_2^2\le n^{1+o(1)}\sum_{j\bmod p}|I_j|^2 .
\]
A cyclic interval of length less than \(p\) has \(\sum_j |I_j|^2=|I|\), even if it wraps around zero. For \(c=0\) exactly, first count only the two active target variables by \(\|\mu_a*\mu_b\|_2\sqrt{|I|}\) and finish the other two by the binary true sum bound. Thus the per-source short-interval count is at most \(n^{3/2+o(1)}\sqrt R\). Sum over the \(n^4\) sources. The inequalities are pointwise in \(z\), the row and offset; even choosing a best row for each source incurs no further factor. Distinct targets that share scores are counted with the original multiplicities throughout.

This also gives small noninterval menus for three unit coefficients, and, for a nonzero nonunit third coefficient, menus with a small squared count by residue mod \(p\). A wider arc \(R\ge p\) for a primitive square-modulus row is **not** handled in general. At most three early anchors, and two truly repeated target coefficients, have independent wider-arc bounds. The earlier [parallel-section receiver](https://github.com/Su-long-ai/math/blob/333c3d39/checkpoints/original-parallel-sections-and-a-fifth-scale-receiver.md) gives averaged different conditional statements without low folds; the method here uses the additional near-Sidon modular difference control and no changing-direction lift.

## 3. Effective modulus \(p\), via a separate shared-direction bank bound

If all coefficient differences are multiples of \(p\), but do not all vanish modulo \(p^2\), divide the common \(p\) and view the row modulo \(p\). An interval of \(\ll p^{2-\gamma}\) residues in the original square modulus then allows \(O(1+p^{1-\gamma})\) possible offsets modulo \(p\). These offsets use the **same** primitive direction, not different adaptive directions. The following observation applies to any \(J\) offsets sharing a primitive direction per source, even with a new intercept menu after the actual fourth target root is known.

In §4 of the parallel-section receiver, assign each accepted target to one modular line, then pool all pairs sampled inside the same assigned line. Their reading differences, across all lines and fourth roots, lie in the same modular kernel. If \(e\) is the mass outside the biggest rational direction, the determinant collision budget directly gives \(e^2\le D_z(p)\) for this single pool. Inside each assigned line and fourth-root fibre take a best parallel rational line in this common rational direction. If \(l_{iw}\) points are missed, the same ordered-pair estimate gives \(e\ge \sum_{i,w} l_{iw}^2/(m m_w)\), in the original §4 notation. Thus the total missed is at most \(m\sqrt J D_z(p)^{1/4}\), by weighted Cauchy--Schwarz. The resulting union of at most \(J\) rational parallels for any fourth root satisfies (6) there and the same source-weighted estimate in §3. Its *direction is shared*, even if a different intercept is selected for every fourth root and assigned modular line.

Hence on a bank of \(K\asymp n/\log n\) prescribed native primes,
\[
 \mathbb E_p N_p \le
 n^{o(1)}\big(Jn^5+\sqrt{JnT_6T_8}\big)+O_{f,C}(\sqrt J\,K^{-1/4}T_8).
\]
The bound is uniform separately at each \(p\), so that one may choose the worst menu on each prime before averaging. In the near-sixth regime and with \(J\ll 1+p^{1-\gamma}\), all terms have a power saving relative to \(T_8\) as soon as \(\gamma>1/2\), for this effective-modulus-\(p\) case only. Markov gives a power saving on all but a vanishing proportion of the **same** primes. Joining this with §2 now deals with all nonconstant square-modulus rows at \(\gamma>1\), including a mixture of primitive and effective-modulus-\(p\) owners. This is not a guarantee for one arbitrarily appointed exceptional prime.

## 4. Optional prescribed higher prime powers

The convolution argument is not specific to exponent two. Let \(P\asymp n^\beta\), \(h\) be fixed with \(h\beta\ge2\), and \(q=p^h\). At almost every prime of this dyad the physical-stencil theorem, for \(Y=2S\) and powers \(1,\ldots,h\), implies
\[
 \#\{d\in S-S:d\equiv t\bmod p^j\}
       \le n^{(2-j\beta)_++o(1)}
\]
for every \(j\) and \(t\): subtract one member of the fibre and add a representative of each \(Y\)-residue to the resulting kernel; the sums are distinct in \(2Y-Y\). The binary divisor cap and the exception of at most \(3n\) true equal-score pairs then give
\[
 r_{p^j}(t)\le n^{o(1)}\big(n{\bf1}_{t=0}+n^{(2-j\beta)_+}\big),
 \qquad
 \|r_{p^h}\|_2\le n^{1+o(1)} .
\]
With two unit coefficients selected as in §2, write the third as \(p^v c'\) with \(c'\) a unit and \(0\le v<h\), and let the accepted offsets form an interval of \(R\) residues. Its lift contributes at most \(n^{4}\) times the resulting per-source bound, and the squared bridge norm is at most
\[
 n^{o(1)}\Big[nR+n^{(2-(h-v)\beta)_+}\big(R+R^2/p^v\big)\Big].
\]
Indeed the bridge support is on multiples of \(p^v\), and \(\sum_{t\in p^v\mathbb Z/q\mathbb Z}r_{I-I}(t)\le R(1+R/p^v)\) for a cyclic interval (doubling the constant is harmless). In the natural-size case \(h\beta=2\) this is \(n^{o(1)}(nR+p^v R+R^2)\); it saves a power on the near-sixth core whenever \(R\) is a fixed power below both \(n\) and \(p^{h-v}\). For instance at \(p\asymp n^{2/3}, q=p^3\), a unit or valuation-one remaining coefficient tolerates \(R<n^{1-\eta}\); for valuation two the threshold is \(R<n^{2/3-\eta}\). This does not select a direction, and makes no claim for every residue class of a fixed exceptional prime.

## 5. A genuinely nonlinear row with one retained score slot

At \(q=p^2,\ p\asymp n\), after the four sources one may instead require
\[
                 a f(y_1)+G_2(y_2)+G_3(y_3)+b f(y_4)\in I\bmod q
\]
with arbitrary owner-selected bounded-degree integer polynomial readings \(G_2,G_3\), and \(a-b\) a unit. For \(j=2,3\), absorb \(-bf(y_j)\) into \(G_j\), and require their reductions to be nonconstant as functions of bounded algebraic degree mod \(p\). Then for \(|I|=R<p\) the bound is \(N_p\le n^{11/2+o(1)}R\), a power saving when \(R<n^{1/2-\eta}\). It suffices more generally that each owner-selected residue reading be defined on raw residues and have uniformly bounded fibres modulo \(p\), e.g. a nonconstant bounded-degree rational function away from its poles.

For almost every prime of the same prescribed dyad, the *raw* zero-difference count \(\sum_{r\bmod p}m_r^2\le n^{1+o(1)}\), where \(m_r=\#\{x\in A:x\equiv r\bmod p\}\). This is the elementary divisor averaging of §1 with \(x-y\) in place of \(f(x)-f(y)\). If a residue map \(G\) has fibres bounded by \(d\), its raw push-forward has zero-difference count at most \(d\sum_r m_r^2\) by grouping residues and applying Cauchy--Schwarz; all other difference counts are bounded by the zero count. This is uniform in arbitrary owner choices. In particular its difference convolution modulo \(q\) has \(r_G(0)\le n^{1+o(1)}\) and every coefficient is \(\le n^{1+o(1)}\), without any auxiliary small-fold assumption on \(G(A)\).

For the first pair, now consisting of one genuine unit-scaled score and one arbitrary such raw reading, expand its squared convolution norm as \(\sum_t r_f(t)r_{G_2}(t)\). The genuine score has off-diagonal bound \(n^{o(1)}\) from §1, so the zero term is \(n^{2+o(1)}\) and the rest is bounded by \(n^{o(1)}\|r_{G_2}\|_1=n^{2+o(1)}\). For the third reading the bridge against \(I\) has squared norm \(\le n^{1+o(1)}R^2\), and the true total still determines \(y_4\) up to three choices. If the third reduced reading is instead of the form \(pG'_3\) with \(G'_3\) having bounded fibres modulo \(p\), its bridge squared norm is \(\le n^{1+o(1)}R\) for \(R<p\), because only the zero difference of the interval can then lie in \(p\mathbb Z/q\). This regains the bound of §2. These statements do not turn a general rational secant reading with no retained score coordinate into a linear test.

## 6. A fixed power small-fold tolerance (with a fixed exception fraction)

The preceding pointwise bound has the following quantitative variant. For any fixed \(\eta,\xi>0\), there is \(\kappa=\kappa(f,C,\eta,\xi)>0\) such that, if
\[
                       |2Y-Y|\le n^{2+\kappa}\qquad(Y=2S),
\]
then all but at most a \(\xi\)-fraction of the primes in the prescribed dyad \(p\asymp n\) have \(|Y\bmod p^2|\ge n^{2-\eta}\) for large \(n\). This follows directly from the power-projection theorem by contradiction and a subsequence \(\kappa\to0\): \(|Y|=n^{2+o(1)}\), and \(|Y+Y|\le|2Y-Y|\). A fixed \(\kappa\) is **not** asserted to give a vanishing exception fraction by this argument.

At any such prime also satisfying the elementary \(r_p(0)\) bound of §1, \(\sup_{t\ne0} r_q(t)\le n^{\eta+\kappa+o(1)}\), by adding one representative of each \(Y\)-residue to a translated true difference fibre with the same residue, into \(2Y-Y\). Thus the first-pair norm becomes \(n^{1+(\eta+\kappa)/2+o(1)}\). A unit third slot has bridge squared norm \(\le n^{o(1)}(nR+n^{\eta+\kappa}R^2)\); the estimate for a nonzero \(p\)-multiple only uses the old \(r_p(0)\). For \(R\le n^{1-\tau}\) and \(\tau>\eta+\kappa\), this gives
\[
                     N_p \le n^{6-(\tau-\eta-\kappa)/2+o(1)}.
\]
Consequently a core retaining its own genuine \(T_8\ge n^{6-\delta}\) is covered with a power saving if \(\tau>\eta+\kappa+2\delta\). This variant permits a fixed positive gap from the sixth scale when an appropriately controlled score fold and a signed test on a sufficiently large fraction of the native primes are both supplied. Neither is supplied from the arc bound itself.

The [finite GitHub Actions fixture](../experiments/astra63_native_square_adaptive_arcs.py) checks all three coefficient cases, including the \(p\)-multiple and wrapped intervals, with genuine exact-total records for two cubics. This is a check of the identities and upper-bound transfer, not experimental evidence that near-sixth cores exist.

**Provenance:** Astra63 adversarial endpoint line; derived from the physical-stencil prime-power theorem plus the fixed cubic binary divisor bound. No third-party submission.
