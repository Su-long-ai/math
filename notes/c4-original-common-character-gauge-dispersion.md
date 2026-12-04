# One native character on both physical short-C4 pairings: source dispersion, including two-sided gauges at the widest levels

**Status.** This is a signed consequence on the *original positive, twelve-root hollow C4 family*, not on a replacement independent product graph. At \(U\ge n^{12/7+\epsilon}\), most choices of one common primitive native character make each of the two true angles close to uniform after arbitrary origin recalibration. At \(U\ge n^{9/5+\epsilon}\) both statements hold even after arbitrarily chosen **row and column** recalibrations. The recalibrations may depend on the chosen character. The two pairings are tested on the same original C4s and use the **same** character, not independent variables. This is marginal dispersion and cancellation, not independence of the two angles, an unrestricted CP20 comparison, or the main theorem.

**Source and weights.** Fix one retained good \((p,t)\) with \(p\asymp n\) on the [positive high marked dyad](https://github.com/Su-long-ai/math/blob/48b08a75d92dfddb53725ddeaffc78c6fcf1a57d/notes/support-high-marked-c4-holonomy-anti-concentration.md). Let \(L=M^{o(1)}\), \(g=p-1\). Use its genuine common live C4s with all original holes and matching multiplicities. For pairing \(i=1,2\) each C4 gives its own complete transition \(E_i\), unread complete opposite transition \(F_i\) and \(H_i=H(E_i,F_i)\in\mathbf F_p^\times\). Each shore has \(O(LU)\) vertices, and one \((E_i,F_i)\) permits at most \(L\) C4 lifts in that *same* family. We never treat \(H_2\) as a function of \((E_1,F_1)\). Put an arbitrary fixed real weight \(0\le w_\omega\le1\) on the *actual* copies, with \(S=\sum_\omega w_\omega>0\). We give the bounds with \(S\) explicit; the displayed dyad exponents apply when \(S\gg L^{-1}(U/n)^4\), as for the actual unit-weight marked extraction. A nonflat old weight is not implicitly replaced by 1. Fix any unit complex decoration \(a_i(\omega)\) before choosing the character; it may use all the true root slots and be different on different lifts. This includes an already specified native additive twist.

1. Set \(b=L(U^{5/3}+nU)/S\). For each pairing let \(\nu_{E,\chi}\) be the conditional angle law of \(a_i(\omega)\chi(H_i)\) given its original \(E_i=E\), and average its arc discrepancy from uniform against the actual \(E_i\)-marginal. The mean over all \(\chi\) of this quantity, summed for both pairings, is at most
\[
 L\min\{1,\sqrt b+1/g\}. \tag{1}
\]
In particular this permits arbitrary character-dependent per-origin angles, and even a different test arc at every origin. At the top \(U\asymp n^2\), the mean discrepancy is \(n^{-1/3+o(1)}\); at \(U\ge n^{12/7+\epsilon}\) it is power-small.

2. Now allow arbitrary rotations \(l_{i,\chi}(E_i)\), \(r_{i,\chi}(F_i)\) by angles in \(\mathbb R/\mathbb Z\), simultaneously on the two true pairings. On copies with their original weights form the global angle laws of
\[
 a_i(\omega)\,\chi(H_i)\,e(l_{i,\chi}(E_i)+r_{i,\chi}(F_i)).
\]
For each character take the supremum of arc discrepancy over all such gauges, including gauges optimized *after* seeing that character. The character mean of the sum of these two suprema is bounded by
\[
 L\min\left\{1,\frac1g+\left(\frac{nU^3}{S^2}
                           +\frac{U^{7/3}}{S^{4/3}}\right)^{1/4}\right\}. \tag{2}
\]
For the true lower \(S\gg L^{-1}(U/n)^4\), this is \(\ll L(1/g+n^{9/4}/U^{5/4}+n^{4/3}/U^{3/4})\). At \(U\asymp n^2\) it is \(n^{-1/6+o(1)}\); it already saves a power for \(U\ge n^{9/5+\epsilon}\). This controls *the same unread partner* as the character label, not an independent row sampled after the fact. Spectral bounds are applied to a literal matrix whose entries sum the actual lifts and their static decorations.

Both guarantees persist in mean over primitive characters, at factor \(g/\varphi(g)=M^{o(1)}\), and for all but a power-small fraction after shrinking the gain by any fixed factor in the exponent (Markov). They persist for any fixed average of levels at one \(p\), making one choice of \(\chi\) for those levels possible, even though their calibrations can differ. For each retained \(p\) its own native group is used. A further uniform average over genuine additive frequencies preassigned as decorations also preserves the bounds by Fubini; choosing an arbitrary additive frequency adaptively after \(\chi\) is different.

**Proof of (1).** Use the [per-origin list bound and fourth-reference weighted Mellin fourth](https://github.com/Su-long-ai/math/blob/abcad23e1f3d0525ec23fdf3c51eb27d271f8030/notes/support-b09-rich-dual-relative-and-marked-menus.md), §§3–4, on each genuine pairing. With the conditional unrotated field law \(\mu_E\), selecting its most frequent field label at each \(E\) gives \(\sum_E \Pr(E)\max_x\mu_E(x)\le b\), by lifting every graph edge at most \(L\) times and \(w\le1\). This pays the *weighted* conditional field-collision \(\sum_E\Pr(E)\sum_x\mu_E(x)^2\). For any integer harmonic \(k\ge1\), character orthogonality gives
\[
 \mathbb E_{\chi,E}\left|\mathbb E_{\omega\mid E}
           a_i(\omega)^k\chi^k(H_i)\right|^2
 \le (k,g)b .
\]
Indeed a prescribed \(k\)th power of a field element has at most \((k,g)\) preimages; Cauchy on its fibres yields that factor. Decorations on individual lifts can only decrease this upper before squaring. Thus the mean absolute \(k\)-th coefficient is \(\le\sqrt{(k,g)b}\).

**Proof of (2).** At harmonic \(k\) the actual matrix before inserting its character has entries \(W^{(k)}_{EF}=\sum_{\omega:E_i=E,F_i=F}w_\omega a_i(\omega)^k\), independent of \(\chi\), with \(|W^{(k)}_{EF}|\le L\). The simple dense §4 bound alone gives the weaker threshold \(48/25\); retaining the actual positive edge marginals improves it. Let \(w_{EF}=\sum_{\omega:E_i=E,F_i=F}w_\omega\le L\), \(d_E=\sum_F w_{EF}, d_F=\sum_E w_{EF}\). Partition edges into dyads of **original** marginal row/column weights \(d_E\asymp D_1,d_F\asymp D_2\). There are \(O(\log^2 n)\) relevant dyads: for \(S\ge1\) delete margins below \(n^{-10}\) at negligible cost on these \(O(LU)\le Ln^{O(1)}\) shores (indeed \(U\le Ln^2\) on this source); otherwise the assertion is trivial. A block has at most \(L\min(U,S/D_j)\) vertices on shore \(j\), even if the degrees *inside the block* decrease.

Here is the required edge-sensitive version of the fourth-reference argument. On the block, for a given \(F,F'\) and field quotient \(h\), put
\[
 m(h)=\sum_{E:H(E,F)/H(E,F')=h} w_{EF}w_{EF'}.
\]
Haar of the fourth Schatten power of the decorated matrix is bounded by \(\sum_{F,F',h}m(h)^2\), since the four arbitrary static decorations have modulus bounded by these positive original weights. Write \(D^{(j)}=\sum m(h)^j\), and restrict superscripts to high bins when needed. \(D^{(1)}\le\sum_E d_E(\mathrm{block})^2\le L S D_1\). Low bins \(m(h)\le C Ln\) cost \(L n S D_1\), enlarging \(L\) for the \(w_{EF}\) cap. In every higher bin a fixed proportion of weighted row quadruples is good by the cited fourth-reference lemma: the bad row count is \(O(Ln)\) per cleaned prefix and each single row weight in this bin costs at most \(L^2\). For any such quadruple and \(F\) there are at most \(L\) compatible \(F'\) on the simultaneous relative tests, with \(h\) already determined when \(F'\) is fixed. Thus \(D^{(4)}_{\rm high}\le L\sum_F d_F(\mathrm{block})^4\le L S D_2^3\): keep the four actual \(F\)-edge weights and bound the four other weights by their pointwise caps. Interpolating high \(D^{(2)}\le(D^{(1)})^{2/3}(D^{(4)}_{\rm high})^{1/3}\) proves the block estimate \(L S(nD_1+D_1^{2/3}D_2)\), valid uniformly for each \(W^{(k)}\).

Now the separate gauges are unit-modulus vectors on the two active shores, so their squared norms cost at most \(L\min(U,S/D_j)\) each. Use the operator norm \(\le S_4\), divide by \(S\), and take the character mean of the fourth power. The normalized cost on a block is at most
\[
 \frac{L(k,g)}{S^3}\min(U,S/D_1)^2\min(U,S/D_2)^2
                     (nD_1+D_1^{2/3}D_2).
\]
The \((k,g)\) factor is precisely the index of the character-power image. For \(0\le v\le2\), \(\min(U,S/D)^2D^v\le U^2(S/U)^v\). Applying it in both shores, taking fourth roots and summing over the logarithmically many blocks proves that the mean absolute normalized \(k\)th coefficient is bounded by the second term of (2) times \(L(k,g)^{1/4}\). This bound is already uniform in the gauges, so no union over possible rotations is taken.

**From coefficients to simultaneous arcs.** Discretize each fixed angle \(\arg a_i/(2\pi)\) and, in (2), each possibly adaptive vertex rotation, to its nearest multiple of \(1/g\). The total error is \(O(1/g)\) in circle distance. For a test arc, sandwich its mass between the grid counts on its two \(O(1/g)\)-thickened/shrunken arcs; it suffices to bound grid discrepancy. For an interval of residues in \(\mathbb Z/g\), its normalized nonzero Fourier coefficient is at most \(O(1/\min(k,g-k))\) by the finite geometric series. The zero coefficient differs from normalized arc length by \(O(1/g)\). The preceding harmonic estimates apply unchanged with the rounded unit weights. For \(\alpha=1/2\) or \(1/4\),
\[
 \sum_{1\le k\le g/2}\frac{(k,g)^\alpha}{k}
 \ll \log(2g)\sum_{d\mid g}d^{\alpha-1}\le L .
\]
The same bound holds with \(k\) replaced by \(g-k\); the *matrix estimate* also applies at those harmonics, since the relevant fibre degree is \((k,g)\). This proves (1),(2) for arbitrary genuine angles without using a continuum limit or adding a fresh Haar variable. Both estimates are nonnegative, so they hold for one common typical character in the two pairings by summing the errors.

**What it actually forces.** For such a typical common character, even after the stated possibly adaptive calibrations, at least \(1-2w-o(1)\) of the *same true weighted C4s* simultaneously avoid a prescribed arc of normalized length \(w\) in each of their two physical phases, by the union bound. At (1) the two forbidden arcs may be chosen from their respective actual origins; at (2) their centers may further be arbitrary sums of phases read from the two opposite transitions. The original marked high-band population is not obtained by restoring a discarded edge weight. This is a genuine typical-character mixing statement against the indicated gauges, stronger than merely declaring \(H_i\ne1\).

It is still **not** a lower bound for the coherent old signed CP20 word or a joint Haar law for \((\chi(H_1),\chi(H_2))\). Even perfectly uniform individual angles may coincide identically; the cross-character \(\chi(H_1/H_2)\) then equals 1. Inserting one pairing as the other's “static” decoration is illegal. Nor can one choose the old exceptional/coherent character after proving only a typical-character upper. The unresolved tests are common-mode *joint* holonomy on the actual thin completions, or a verified scalar comparison giving mass beyond the old diagonal floor. The source bound makes no assertion that all fixed-power scalar excesses live in this wide band.

[Finite Fourier regression](../experiments/c4-common-character-arc-ledger.js): 18 differently weighted conditional Parseval/power tests and 39,204 exact grid arc counts against the Fourier majorant on the field labels from the genuine two-completion [14-root fixture](https://github.com/Su-long-ai/math/blob/b03a860469c70975510f44085b1a3f61f7f51c15/notes/support-c4-principal-thin-completion-alias.md). Floating evaluations of characters use a fixed numerical cross-check tolerance; the factor subgroup bounds and divisor accounting in the proof are exact. A separate uniform cyclic diagonal shows why the marginal result cannot be promoted to a joint one.
