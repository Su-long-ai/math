# Positive power saving on the genuine four-state cubic difference spectrum at typical critical primes

**Result.** For a fixed cubic, every actual \(n\)-root input of polynomial height \(M\), and a typical good prime \(p=n^{2+o(1)}\) from a dyadic bank at that scale, the A02/A01 nondegenerate *four-state* physical difference energy is
\[
 \boxed{\displaystyle \sum_{\tau\ne0,\,c\ne0}|\mathcal N_{\tau,c}(f)|^2
        \ll n^{-20/13+o(1)}.}
\]
This improves the elementary \(n^{-1}\) physical bound, but the sufficient scale in [A02 §6](https://github.com/Su-long-ai/math/blob/research/a02-resultant-incidence/notes/a02-three-code-fourier-mellin-bridge.md) is \(n^{-2+o(1)}\). This is **not** the already controlled two-state absolute-code Gram. It handles the actual difference label and the four states produced by the squared modulus, with the original reciprocal row weights or complex phases bounded by those weights. No reweighting to alternate score denominators occurs.

### Exact hypotheses and typicality

For a prime fix the literal pair-score populations
\[
 d_C=\#\{(x,y)\in A^2:P(x)+P(y)\equiv C\pmod p\},\quad V_p=\sum_C d_C^2 .
\]
Use the usual injective/subpower residue-lift core (for literal multiplicities bounded by \(M^{o(1)}\) one absorbs such factors). Assume \(V_p\le n^{2+o(1)}\), so at most \(n^{2+o(1)}/H^2\) labels have \(H\le d_C<2H\). Also \(d_C\ll nM^{o(1)}\) by choosing one actual root and solving the cubic for its partner. For fixed \(P\), averaged over \(\gg P_0^{1-o(1)}\) primes of size \(P_0=n^{2+o(1)}\), the inequality for \(V_p\) holds on a \(1-o(1)\) proportion with subpower slack: equal integer pair sums cost \(n^{2+o(1)}\) per prime by the binary-cubic divisor bound. Explicitly after fixed affine normalization the nonzero sum of depressed odd cubics is divisible by the ordinary pair sum, which then determines the product; the possible exceptional zero sum has \(O(n)\) pairs and contributes \(O(n^2)\) to its squared count. Unequal exact sums at polynomial height can share a prime divisor from this bank only \(O(1)\) times per ordered quadruple, for total \(O(n^4)\) across primes. Markov suffices. This typicality is a counting statement about a bank, **not** an assertion that an arbitrary positively reweighted or post-selected prime must be typical. A preselected individual prime may use the proof with its measured \(V_p\) instead.

### One score pair, without dropping the original weights

Each true state in a score plane \(C\) has coordinate pair \((\alpha,\beta)\) in \(S_C\times S_C\), where \(S_C=\{\Phi(x,y): T(x,y)=C,\ (x,y)\in A^2\}\), \(|S_C|\le d_C\). Each \((C,\alpha,\beta)\) admits at most 36 residue states: the pair-score/derivative-potential code is at most six-to-one on each of its two ordered pairs. On the physical core, therefore, the absolute weight per code is \(\ll n^{-2+o(1)}\), or \(\ll n^{-2+o(1)}/G\) on an original dyadic \(N_g\asymp G\). We merely majorize an already physical count: there is no assumption of independent projections or permission to import a new phase.

Fix \(C,D\), with \(d_C\asymp H,\ d_D\asymp J,\ H\ge J\). The positive rectangular envelope for the nonzero label \(c\) counts
\[
 (\alpha'-\alpha)(\beta'-\beta)=c,\quad
 \alpha,\beta\in S_C,\quad\alpha',\beta'\in S_D.
\]
Its squared \(\ell^2_c\) norm counts eight potential variables, four from each set, having two equal products of differences. [Macourt–Petridis–Shkredov–Shparlinski, *Bounds of Trilinear and Trinomial Exponential Sums*, Thm 4.3](https://arxiv.org/pdf/2003.03493#page=8) gives \(D^\times(S)\lesssim |S|^{84/13}\) for a single subset of the prime field of size \(\le\sqrt p\). To apply it in the **unbalanced** box, partition \(S_C\) into \(O(1+H/J)\) pieces of size \(O(J)\). Choose the piece separately for each of the four occurrences of an \(S_C\)-variable. Their union with \(S_D\) contains the whole octuple and has size \(O(J)\). Enforce the literal \(\sqrt p\) cutoff by taking pieces of size at most \(\lfloor\sqrt p/8\rfloor\) for all eight positions if needed, costing \(n^{o(1)}\) overall since \(H,J\ll n^{1+o(1)}=p^{1/2+o(1)}\). Thus the true unweighted collision count for this fixed \(C,D\) is at most
\[
 n^{o(1)} (H/J)^4 J^{84/13}
       =n^{o(1)}H^4J^{32/13}.
\]
Consequently its weighted four-state energy is \(\ll n^{-8+o(1)}H^4J^{32/13}\). On original dyadics \(G,G'\) for the two endpoint state sets, the estimate has the extra factor \((GG')^{-2}\). Signs or additional original membership tests can only reduce the positive envelope.

### All score shifts and their Cauchy price

Let \(L_H,L_J\) be the actual numbers of score slices in the two occupancy bins, including just the labels represented in the input if desired. For each \(\tau=D-C\), there are at most \(\min(L_H,L_J)\) ordered pairs \((C,D)\) because one endpoint of the shift determines the other. Take weighted Cauchy in exactly these source pairs, then sum over \(\tau,c\), using that there are only \(L_HL_J\) such pairs in total, not \(p\) times this number. The whole dyadic four-state contribution is therefore
\[
 n^{-8+o(1)}H^4J^{32/13}\min(L_H,L_J)L_HL_J
 \ \le\ n^{-2+o(1)}J^{6/13}.
\]
In the last step use \(L_H\le n^{2+o(1)}/H^2,\ L_J\le n^{2+o(1)}/J^2,\ \min(L_H,L_J)\le L_H\). The case with \(J>H\) simply reverses the endpoints. The \(O(\log^2 n)\) occupancy pairs, and optionally the original row dyadics, cost subpower on squaring their sum. Since \(J\ll n^{1+o(1)}\), the worst bound is \(n^{-20/13+o(1)}\). These steps do not insert an additional orthogonality projector; the fixed shift and the product label have exactly A02's original order. Plancherel in A02 bounds the nontrivial dual-hyperbola variance by \(p^3\) times this physical energy at the stated prime. The zeroth axes and kernel placements elsewhere are not being declared settled.

**Sharper priced strata.** On the actual row dyadics the RHS is \(n^{-2+o(1)}\min(H,J)^{6/13}/(GG')^2\). Thus if \(GG'\ge\min(H,J)^{3/13}\), or one alternate score population is already subpower, this positive four-state contribution meets the target itself. Ordinary short rows and two broad alternate score planes are a genuinely necessary challenge for this route. A universal estimate by the same argument for nontypical primes carries a factor \((V_p/n^2)^3\); do not silently omit it. To get the full saving on broad, thin-original-row pieces one still needs more than the current general difference-product theorem, actual sparsity inside the Cartesian envelopes, an arithmetic/phase restriction, or some combination. Power improvement of this sufficient norm does not prove that the original eighth moment gains the same power.

[Finite physical regression](../experiments/check_support_four_state_difference_energy.js) computes the full nonzero-label array directly for every actual ordered pair of conditional states, obtains its true four-state squared mass, and independently recomputes it via actual score-pair planes, potential Cartesian majorants and the same-shift Cauchy bookkeeping. The 84/13 incidence exponent is the external theorem, not a numerical fit.
