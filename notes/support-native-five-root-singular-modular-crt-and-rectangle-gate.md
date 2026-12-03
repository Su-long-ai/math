# Native rooted modular moments on positive records: singular recovery, adaptive divisor CRT, and a local private-rectangle gate

**A terminal on the actual eight roots, not a prediction theorem.** One full source quartet \(r\) determines its nonzero exact scalar \(t\). Expose a specified positive anchor \(a\) of the target quartet \((a,d;b,c)\) at the *same* \(t\). Exactly these five raw roots are given; no source-centre from another walk is implicit. Write \(P(z)=z^3+\kappa z\) in integral depressed root coordinates after the usual fixed scaling; ignore the finitely many primes dividing \(6\) or that change of variables. Let \(A\) now denote its affine root image, \(n=|A|\), \(|z|\le H=O_P(M)\), \(L=M^{o(1)}\) an upper for every nonzero true cubic chord multiplicity. Put
\[
 h=a+d-b-c,\quad v=a^2+d^2-b^2-c^2 .
\]
These are **ordinary original raw moment defects**, not the relative voltage or quotient on a polarized walk.

### One native measurement, including all modular aliases

At a prime \(p\) and a predicted pair \((h,v)\bmod p\), write
\[
 k=h-a,\quad l=v-a^2,\quad C=t-\kappa h-a^3,\quad
 \Delta=l+k^2=2(d-b)(d-c).
\]
For \(S=b+c,\ d=S+k\), two Newton identities give
\[
 2bc=l-k^2-2kS,\qquad C=k^3+\tfrac32\Delta S .
\]
If \(\Delta\ne0\), recover \(S,bc\), whence the unordered negative residue pair is determined (at most two individual residues). If \(\Delta=0\), the negative-root polynomial is exactly \((T+k)(T-d)\); **one** negative root is the known residue \(a-h\), even when the other can range over the whole field. This last case is not a decoder for the full quartet and does not need to be dropped as an error. In both cases one of \(b,c\) belongs to a computed list of at most two residues. The local formulas agree with the [fixed clean decoder and genuine broad-input obstruction](https://github.com/Su-long-ai/math/commit/fe1c670a3fb87368fc88ece5a8a7ab70d477d14e).

Let \(m_p=\max_\xi |A\cap(\xi+p\mathbb Z)|\), or use the actual load of the output residue list. Outside integer equal-*score* cross aliases, choosing that one negative true root leaves a **nonzero exact** cubic chord for the remaining positive/negative pair, at cost at most \(L\). Thus for a list of \(B\) joint predicted tags there are at most \(4BLm_p\) true target records for these five roots, no raw signed-injectivity requirement. The test prime and menu can be arbitrary functions of the five roots, or the source can pay a sum over its proposed primes. In particular **a divisor prime of \(t\) may be selected even after seeing the rest of the target** if the prescribed menu at each prime depends only on the five roots and that prime: simply union over at most \(O(\log(2M))\) possible divisors of the already known \(t\). One cannot similarly union for free over a prime dividing an unknown future jump.

Summing over \(\le n^4\) actual source records and \(n\) actual choices of \(a\) proves \(M^{o(1)}n^5\) for any such forecast whose \(\sum_p B_p m_p\) is subpower *per five-root seed*. In particular this works at an old prime \(p\asymp M\) even without pre-screening \(A\), or at a smaller prime whose relevant residue bins are thin. Different fifth-root positions only cost a constant. Any target with equal original scores across signs occurs in \(O_P(n^3)\) records altogether and has \(O_P(Ln^2)\) partners even allowing another pairing (the exceptional zero residual chord costs at most \(O_P(Ln)\) at nonzero \(t\)); their **global** cost is already \(M^{o(1)}n^5\). Mere congruences are **not** counted as true score equalities. This complements the [mean/frequent-probe one-coordinate oracle](support-adaptive-five-root-modular-prediction-terminal.md): that result can predict only \(h\) from small moduli but needs genuine joint probe coverage. Alternatively at \(p\asymp H\), ordinary \(h\bmod p\) has \(O(1)\) integer lifts, so the exact rooted triple-divisor plus its global zero-product payment suffices without predicting \(v\).

### Several attached small primes, no global bank or individual-fiber sparsity

Let the external choices in each forecast be priced. Concretely, the admissible set of primes can be any target-dependent subset of the distinct allowed prime factors of the already known nonzero \(t\). At each marked prime give at most \(B_p\) possible joint tags determined by the five roots and \(p\). Assume a uniform bound \(K\) for \(\prod_{p\ {\rm selected}}\max(1,B_p)\) on qualifying targets. Fix a subset and one tag choice there; its \(\Delta\)'s, and therefore the flags 'regular' or 'singular', are now fixed. Let \(R_g\) and \(R_s\) be the products of regular and singular primes. At every regular prime **both** negatives lie in the recovered at-most-two-element list. At each singular prime at least one negative has the single known residue \(a-h\). Designate one such negative slot at each singular prime. One of the two slots is now read modulo a squarefree integer of size
\[
 D\ \ge\ R_g\sqrt{R_s}.
\]
CRT and \(|b|,|c|\le H\) give \(O(1+H/D)\) actual integers for each chosen set of residues. Enumerating the subsets of primes in \(t\), the regular choices of residues and singular assignments costs only \(O(1)^{\omega(t)}=M^{o(1)}\), since \(0<|t|\ll H^3\). The possible tag choices cost at most \(K\), not merely the largest one-prime multiplicity. For a threshold \(D_0\), all actual targets qualifying with \(R_g\sqrt{R_s}\ge D_0\) therefore cost
\[
 M^{o(1)}K(1+H/D_0)n^5 .
\]
This allows all flagged targets to choose different factor subsets, with no common-density assumption. For subpower \(K\), \(D_0\gg H/M^{o(1)}\) pays the target. A squarefree measured product \(\gg H^2\) suffices irrespective of singular flags; at regular factors alone \(\gg H\) suffices. Prime powers or repeated measurements at the same prime are not additional CRT factors. For an arbitrary (not \(t\)-divisor) bank, its possible subsets must be separately priced or fixed at the five-root level. No existing CP20 label is claimed to be either raw moment measurement.

### All hard \(U\): a genuinely local five-root gate for short rectangles

In the [full-anchor-private rectangle gate](https://github.com/Su-long-ai/math/commit/66d89e8734cfd82a98f674f1dd2da0c46fc59e52) take a source **edge** \(e\), all its possible genuine witnesses, and a target edge \(f\ne e\) on the same short rectangle. For incident edges supply the *shared* graph anchor of \(f\); for opposite edges supply either specified *graph* anchor of \(f\). Permit the prime/measurement dictionaries above to depend arbitrarily on this genuine source four-tuple and that actual anchor, not on the three remaining target roots. Suppose their decoded target edge degree is bounded by \(D\), for example by \(4L\sum B_pm_p\), or the subset-CRT bound per seed above. Even if \(p\) changes for every five roots, an auxiliary dense \(a\times b\) box has at most
\[
 O_P(LD\,ab(a+b))
\]
ordered rectangles having some source/target witnesses so forecast. Choose the first edge (\(\le ab\)) and its actual roots (\(O_P(L)\) choices). In the incident case the shared anchor is already fixed, there are at most \(D\) target records, then at most \(a+b\) choices for the missing vertex. In the opposite case there are at most \(O_P(a+b)\) choices of the specified graph anchor, then at most \(D\) target records; both remaining edges are forced as graph positions. Ordered directions and choosing the target anchor shore cost constants. This is a directed box count, not a symmetric colouring assertion. Choosing instead a nonshared incident anchor, or an unrestricted witness root ranging outside the box, would invalidate that budget. Twelve-private scores already exclude the integer equal-score cases here.

Consequently a positive-density box on sufficiently large shores still supplies many rectangles avoiding **all** these prespecified forecasts on **all** allowable directed pairs/choices of witnesses. Relative to the cited local-sparsity proof enlarge its bad constant by \(O_P(LD)\); for example \(LD\le n^{\delta/4}\) is harmless on fixed-power-excess \(E_U\ge n^{5+\delta}\) with the existing parameters. One may restrict the *short-code upper obligation* to those five-root-unpredictable, twelve-private rectangles on every hard \(U\), not just \(U\ge n^{3/2}\). This implication does not make the sharpened forecast-avoidance a requirement on the output long cycles themselves. No discarded graph-edge is used to manufacture holes in the full support. The genuinely unpredictable short-code count and the arithmetic upper on the long branch are open.

[Exact regression](../experiments/check_support_private_rectangle_native_rooted_oracle.js): 1,853,568 actual modular readings on signed and positive inputs, including 190,962 singular cases and 13,961 native-divisor rows with a modular cross alias; 988,344 worst-list caps and 16,220 two-root CRT partition controls. This verifies arithmetic and local multiplicities, not the existence of a predictive menu on the original bad population.