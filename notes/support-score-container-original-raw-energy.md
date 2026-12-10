# The original raw additive energy inside the true cubic score container

**The unrestricted cubic eighth moment is OPEN.** A score-container conclusion from the original moment has an arithmetic consequence which is not a new score spectrum: on the *same physical subalphabet* its raw ordinary additive energy lies near its diagonal when the score container has exponent near two. This holds for arbitrary fixed integral cubics, with no assumption on the signs of the roots, and no auxiliary prime or guessed output. The three- and four-slot deletion below takes place in the original energy, not a modular surrogate.

Write \(F(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\), \(a\ne0\), \(B\subset[-M,M]\cap\mathbb Z\), \(m=|B|\), \(S=F(B)\). All implied powers \(M^\epsilon\) may absorb fixed polynomial heights of coefficients and fixed integer scalar multipliers. Write \(L=M^{o(1)}\) in the usual divisor-bound sense. No injectivity is required in the first theorem.

## 1. All actual raw shifts at once

For \(h\ne0\) let \(B_h=\{x\in B:x+h\in B\}\), \(b_h=|B_h|\), and let \(W_h\) be the set of *actual* integers
\[
z=(F(x+h)-F(x))+(F(y+h)-F(y)),\qquad x,y\in B_h.
\]
Then
\[
 E_+(B)=\sum_h b_h^2\ll L\bigl(m^2+|2S-2S|\bigr)\ll L|2S-2S|.                 \tag{1}
\]
**Proof.** Put \(u=3a\), \(v=3ah+2b\), \(w=ah^2+bh+c\). Each actual pair giving \(z\) has
\[
 (2u x+v)^2+(2u y+v)^2=4u\,z/h+2v^2-8uw .
\]
For given \(h,z\) there are \(O(L)\) ordered integer pairs, by the ordinary sum-of-two-squares divisor bound, with at most one if the right side vanishes and none if negative. In particular this covers \(z=0\), without requiring a monotonicity chart for either true chord. Every \(z\ne0\) lies in \(2S-2S\) and \(h\mid z\), so it occurs in at most \(L\) different **actual** shifts. Zero costs \(L|B-B|\le Lm^2\); \(h=0\) is precisely the raw diagonal \(m^2\). For the last inequality, there are \(m^2-O(m)\) actual pairs with \(F(x)\ne F(y)\) if \(m\) is sufficiently large. For each nonzero difference \(t\), \(x-y\mid t\); after fixing \(x-y\), the difference polynomial is quadratic with nonzero lead. Thus \(|S-S|\gg m^2/L\). Small \(m\) is absorbed. This proves (1). The same argument bounds \(\sum_{h\ne0}|B_h'||B_h''|\) if the two true row sets are prescribed subsets of \(B_h\) that can depend on \(h\).

A useful one-shift refinement applies when the complete containing score range and its residue classes are known. Set \(r_h=|S\bmod |h||\) and assume the local progression receiver \(T_8(B_\rho)\ll L U_h |B_\rho|^4\) for \(B_\rho=\{x\in B:F(x)\equiv\rho\bmod |h|\}\). Then
\[
 |3S-2S|\ \ge\ r_h |W_h|\ \gg\ r_h b_h^2/L,\qquad
 |4S|\gg \frac{m^4}{L U_h r_h^3}.                                               \tag{2}
\]
For the first inequality choose a single \(S\) representative of each residue and add the whole \(W_h\), which lives in \(h\mathbb Z\); these are disjoint translates. For the second, \(|4F(B_\rho)|\ge |B_\rho|^8/T_8(B_\rho)\), and a given \(4\rho\) has at most four antecedents modulo \(|h|\). Sum and apply Hölder. The [uniform progression receiver](https://github.com/Su-long-ai/math/blob/3cff454e/checkpoints/original-octet-pair-menus-before-spectral-selection.md) gives \(U_h\ll_F1+M/|h|^{1/3}\); for the stated fixed-nonpure regime its true raw pitch gives \(U_h\ll_F1+M/|h|^{1/2}\). For example, at \(M=n^{2+o(1)}\), \(m=n^{1-o(1)}\), and \(|4S|,|3S-2S|\le n^{2+o(1)}\), (2) gives \(b_h\le n^{1+o(1)}|h|^{-1/18}\) (nonpure \(1/12\)). The all-shift energy statement (1) is stronger than summation of (2), and does not need this progression input.

## 2. Cost in true octets

For three specified distinct positions among the eight physical slots, impose an affine raw equation with all three integer coefficients nonzero. The number of permissible raw triples in \(B\) is at most \(m^{1/2}E_+(B)^{1/2}\): integrate the three true raw scalar sums and use Hölder with \((2,4,4)\). For a four-position affine raw equation with all four coefficients nonzero the bound is \(E_+(B)\), by four \(L^4\) norms. Integer nonzero dilations preserve these Haar norms *exactly*, independently of how large the coefficients are. This is the raw circle, used only as an exact integer receiver; the original \(F\)-score band is not changed.

For any signed required cubic subtotal, four remaining coordinates have \(O(Lm^2)\) completions; five have \(O(Lm^3)\). Indeed after depressing the cubic by the exact integral affine change \(Z=3aX+b\) and scaling/translating its value, the two-slot equation is a signed difference of an odd cubic. A nonzero signed difference has \(O(L)\) representations by its true linear factor and residual quadratic; the single exceptional level in each signed placement has \(O(m)\) representations. Split four coordinates into two signed pairs, keeping the case in which both pairs take their exceptional levels separately. For five, give one actual coordinate. Consequently if \(|2S-2S|\le H\), these restrictions in the full original cubic energy cost
\[
 \#\{\text{three-slot event}\}\ll L m^{7/2} H^{1/2},\qquad
 \#\{\text{four-slot event}\}\ll L m^2 H.                                       \tag{3}
\]
The same upper bounds hold in absolute value for any additional weight of modulus at most one, including pre-existing signed weights and masks on the eight roots. If a finite menu of equations was fixed first, sum its sizes. The argument does not allow the equation chosen from an arbitrary late menu which depends on the tuple itself.

## 3. How the original stock supplies the input, and its scope

The [actual endpoint container](https://github.com/Su-long-ai/math/commit/d90f33a38732d16b0c831007bb74e186b2cfddd8) supplies original subalphabets \(A_*\) of cardinality \(n^{1-O(\eta)-o(1)}\), preserving original eighth energy to within its stated subpower/exponent loss, with \(F(A_*)\) in one translate of a real \(B_{\rm sc}\) whose bounded sum-difference sets lie below \(n^{h_*+O(\eta)+o(1)}\). Here \(h_*=8-t\), \(t=\log_n T_8(A)\); this is not replaced by a lower-bound excess exponent. Apply (1) and (3) to \(B=A_*\). Thus \(E_{\rm raw}(A_*)\le L n^{h_*+O(\eta)+o(1)}\); **only** when \(t=6-o(1)\), \(\eta=o(1)\) is this \(n^{2+o(1)}\). On the general endpoint input the costs in (3) are \(L n^{7/2+h_*/2+O(\eta)+o(1)}\) and \(L n^{2+h_*+O(\eta)+o(1)}\), not universally \(n^{9/2+o(1)}, n^{4+o(1)}\).

The stronger hypotheses of the [solid band](https://github.com/Su-long-ai/math/commit/c304d663aade1709aea1b9d1d356df433f790004) give \(m\gg n\) and \(T_8(A_x)\gg T\) in each true translate of one fixed-constant doubling container of size \(\asymp n^8/T\). Plünnecke therefore gives \(H\ll n^8/T\) for each such genuine \(A_x\). In the [simultaneous translate upgrade](https://github.com/Su-long-ai/math/commit/9978a00a8ae9dda37ab03db5560d563fd417b8f3), the same retained original records have a positive number proportion of valid translates. To apply (3) to their unmarked union, sum the bad counts over anchors and divide by the guaranteed number of placements per retained record; the ambient number of anchors is at most \(n\) and the guaranteed number \(\gg n\). This pays no extra power. No disjointness of the actual \(A_x\) is asserted.

The raw divisor input of (1) has an antecedent: [the hereditary-raw-energy note, §1](https://github.com/Su-long-ai/math/commit/363f40dfd45da8c95f867a9afa810f33eb312f84) already counts nonzero coefficients of the *difference* of two true same-gap cubic differences by divisors; taking their sum instead gives the explicit positive-definite norm above. The large-subpalette bound of that note uses raw BSG and a different hereditary hypothesis. Here the arithmetic is applied directly to the real score-container stock and its paid raw slot equations; no claim of priority for the raw factorization or its bare support consequence is made.

Related but different: [Hanson–Roche-Newton–Rudnev, Theorem 1.4](https://arxiv.org/pdf/2005.00125#page=3) gives, for a monotone chart where the cubic is \(2\)-convex and \(|B+B-B|\le K|B|\), the lower \(|4S-3S|\gg m^3/(K^4(\log m)^{10})\). It already excludes genuinely small **raw** doubling if the fixed score fold is only \(n^{2+o(1)}\). It does not give (1), which has no small raw doubling assumption, uses the four-entry \(|2S-2S|\), and puts a quadratic upper on the energy of **all original raw slots** at the near-top endpoint. In particular a power-large raw energy would really contradict the supplied container at that endpoint, while absence of such raw energy is consistent with the estimates proved here. We do not derive that power-large raw energy from the cubic excess. Likewise the present arithmetic does not supply a raw linear relation for an unrestricted original octet.


## 4. Close the old deep-six branch on a stated stock, not by changing its labels

Run the [locked physical supplier](locked-q-row-octagons-or-large-q-hexagons.md) **anew on the true** \(A_x\) (or its allowed common-sign chart), not on the ambient input followed by an unjustified assumption that the selected labels land in \(A_x\). Write \(n=|A_x|\), \(T_x=n^{5+\delta}\) for its actual energy, \(P_0=n^a,\ Q=n^b,\ b=1/2+\beta\). In the solid case the old critical height \(M\asymp n^2\) is preserved up to a constant. In the \(n^{1-O(\eta)-o(1)}\) alternative, rewrite all inequalities in the actual \(n\), so \(M\le n^{2+O(\eta)+o(1)}\); any use of the old supplier keeps its strict exponent margins after this loss. This is a local rerun whenever the supplier's other actual-input assumptions hold. The true hexagon lower required of a surviving sector is \(\mathcal H\gtrsim_L T_x/(nP_0Q^2)\). An arbitrary sparse subfamily of a different supplier is not promised this lower.

If its actual common-depth-two sector carries this lower, [pinned stationary length, §2](pinned-stationary-length-and-ordinary-energy.md) gives
\[
 E_2\ \gg_L\ T_x^2/(n^4 P_0^2 M^2),\qquad
 E_2:=\sum_{\substack{h\ne0\\ \exists q\ \mathrm{in\ actual\ bank}:q^2\mid h}} b_h^2 .            \tag{4}
\]
Indeed the original fixed-length Cauchy lower is \(\mathcal H^2Q^2/(Mn^2)\). Its upper chooses two genuine square-depth chords and is at most \(L (M/Q^2)E_2\), so the energy in (4) may be restricted: every true gap there has an actual \(q^2\) factor. In particular the unconditional (1) with the input \(H\ll n^8/T_x\) now contradicts (4) once \(3\delta>1+2a\) at solid critical height, with \(O(\eta)+o(1)\) margins for the weaker container. This does not count the all-depth-one six or the distinct-eight branch. The old one-deep-head estimate in [actual prime-power depth, §3](large-q-hexagon-prime-power-depth.md) also removes any single depth-three contact at the same threshold; for a single depth-two contact, (1) alone needs \(\delta>(1+2a+b)/3\), beyond the useful range of that route.

There is a narrow improvement when the true container supplied by the solid band fits inside a proper rank-\(d\) progression \(G\) of volume \(H_G\asymp n^{3-\delta}\) having a long coordinate of length \(J\), nonzero step \(w\). Fix that coordinate *before* rerunning the positive prime supplier, which may not use the at most \(O(1)\) bad bank primes \(q\mid w\). For this specific [supercritical crossed supplier](forced-both-open-supercritical-crossed-product.md) the removal is valid: a full-order \(q\)-prime family still has \(\gg Q/\log Q\) labels, the omitted-norm bounds sum nonnegative terms over a smaller bank, and the preliminary Cauchy lower is per good independent triple \(p,q,s\). All subsequent numerator bounds remain upper bounds after restricting the bank. This is not an upper for an already irrevocably chosen bad \(q\). All heights of active strides are polynomial for a bounded-height true proper progression, or the hypothesis \(|w|\le M^{O(1)}\) can be imposed explicitly. For \(\rho=2,3\),
\[
 E_\rho \ll L \left(\frac{M}{Q^{\rho-1}}+
         H_G\left(Q^{1-\rho}+\frac{Q}{J}\right)\right).                     \tag{5}
\]
To prove this, first sum the two-square argument over all \((q,h)\) with \(q^\rho\mid h\), retaining \(z\ne0\). Each such \(z\) lies in \(q^\rho\mathbb Z\), and for fixed \(q,z\) there are only divisor-many \(h\). The zero case costs at most \(L\sum_q M/q^\rho\). In the box \(2G-2G\), for \(q\nmid w\) fix all other progression coordinates; the active one lies in a single residue class modulo \(q^\rho\). This gives \(O_d(H_G(q^{-\rho}+J^{-1}))\) possible distinct values, whether or not \(2G-2G\) is still proper, and summing \(q\) proves (5). The proof covers each actual physical alphabet in its own translate: \(2G-2G\) is independent of that shift.

If \(J=n^\ell\), (5) gives \(E_\rho\ll L n^{3-\delta-\kappa_\rho}\) with \(\kappa_\rho=\min((\rho-1)b,\ell-b)\) whenever this is positive, in the old critical-height window. Equations (4)–(5) remove common depth two under \(3\delta>1+2a-\kappa_2\). For a **single** depth-\(\rho\) contact, Cauchy on its actual eligible \((q,h)\) yields at most \(L\sqrt{M E_\rho/Q^{\rho-1}}\) choices for that labelled edge in total. Choose a second ordinary \(q\)-edge in the stated light bound \(Ln^2/Q\), complete the third by the exact nonzero binary difference, and append the original \(p\) by divisors. Comparing to the true \(\mathcal H\) removes this labelled sector if \(3\delta>1+2a+(3-\rho)b-\kappa_\rho\). All comparisons use the unnormalised physical counts, not selected Haar frequencies.

For context only, with \(a,\beta>0\) sufficiently small and the bounded rank actually at most \(d\), take \(\ell\ge(3-\delta)/d-o(1)\). The common-depth-two thresholds are respectively \(1/6\) for \(d\le2\), \(3/16\) for \(d=3\), \(3/11\) for \(d=4\), and \(9/28\) for \(d=5\), always with strict exponent slack. In rank at most two the single depth-three branch is removed for every fixed \(\delta>0\), and the single depth-two branch for \(\delta>1/3\). In rank three the single depth-three threshold is \(3/16\). These statements do **not** assert that the original solid inverse has rank at most five. For an arbitrary bounded-rank progression we can always retain the earlier \(1/3\)-type common-depth-two gate from (1), regardless of (5).


## 5. Distinct-eight extension in the same original crossing

If the [same locked supplier](locked-q-row-octagons-or-large-q-hexagons.md) instead preserves the distinct-eight branch, its unnormalised count is \(\gtrsim_L T_x/(P_0^2 Q^2)\). Its four \(q\)-contacts are four disjoint actual chords on these very eight roots. For a prescribed one of these contacts at depth at least \(\rho\), expose that contact and any two others; for prescribed two deep contacts, expose both and one other. The complete remaining signed binary score is exact and nonzero, since its two roots are distinct on the injective tail. Thus it has divisor-many physical lifts. The \(p,s\) labels in the underlying two original blocks append by their real nonzero gaps; they do not cost any whole prime band after this exposure. The true light \(q\)-row bound gives at most \(L n^2/Q\) ordinary chords per \(q\).

For a single deep mark, Cauchy across the actual \((q,h)\) support bounds the number of labelled deep chords by \(L\sqrt{M E_\rho/Q^{\rho-1}}\). For two deep marks, squaring and summing at the same \(q\) costs at most \(L(M/Q^\rho)E_\rho\), as in the six-root proof. At the stated critical parameters \(\rho=2,3\), \(\beta\) sufficiently small, these yield
\[
 N_8^{(1,\rho)} \ll L (n^2/Q)^2\sqrt{M E_\rho/Q^{\rho-1}},
 \qquad
 N_8^{(2,\rho)} \ll L (n^2/Q)(M/Q^\rho) E_\rho .                              \tag{6}
\]
A missing prescribed position may be chosen from the four positions at constant factor. For input \(E_\rho\le L n^{3-\delta-\kappa_\rho}\), (6) is power-small relative to the actual locked lower when, respectively,
\[
 3\delta>3+4a-(\rho-1)b-\kappa_\rho,\qquad
 2\delta>2+2a-(\rho-1)b-\kappa_\rho .
\]
In particular, even without further progression geometry, on the solid rather-high moment branch \(\delta>5/6\) with fixed margin, \(a,\beta\) sufficiently small and positive, the real \(q\) in the retained distinct-eight branch can be required to have exact ordinary depth one in **all four** actual contacts. No derivative comparison is needed. This removes deeper literal rows while leaving the depth-one stock, and is not an unrestricted eight-root upper.


## 6. True one-, two-, and three-row early-polynomial veto on the locked distinct-eight count

In the same distinct-eight count, label the true consecutive alternating cycle \(z_0,\ldots,z_7\) with \(p\) on every \(z_{2i},z_{2i+1}\) and \(q\) on every \(z_{2i+1},z_{2i+2}\) (indices modulo eight). The signs alternate, so its original score total remains zero after a cyclic recut. For each starting even position, the four consecutive roots form a genuine \(p,q,p\) path. Its two endpoints and middle \(q\)-edge represent three of the four \(q\)-rows. Its complementary \(p,q,p\) path has endpoints in the same respective \(q\)-rows as the first path's endpoints. Only the true \(p,q\) are used here. The original \(s_i\) labels are checked or appended at the end, by their original nonzero gaps; no new \(s\) on the recut is assumed. The uniform \(p,q,pq\)-light sets are the original ones, defined before variation of \(s_i\).

Fix one, two, or three of the four \(q\)-row positions. For a test using just the residues, representatives of the selected rows can be taken along a suitable actual \(p,q,p\) path as below. A test **adaptive to actual roots** is allowed only after fixing those representative slots beforehand. Given all but the last selected representative and the genuine \(p\), prescribe a nonzero integer polynomial of bounded degree and polynomial height in the last representative; the prescription may not use \(q\). There may be a bounded or separately paid menu. Its zero modulo \(q\) has actual count at most
\[
                   L\left(\frac{n^6}{P_0 Q^3}+\frac{n^5}{Q^2}\right).             \tag{7}
\]
In particular this is power-small on the original lower \(T_x/(P_0^2 Q^2)\) when \(\delta>1+a-b\) and \(\delta>2a\) with fixed margins. The two estimates below explain why this does not assert arbitrary late forecast exclusion.

* If the integer evaluation is **nonzero**, \(q\) is named by its actual divisors after exposing the selected true roots and \(p\). For one selected root, choose it and \(p\) freely, append \(q\), and complete a \(p,q,p\) path using two \(p\)-light choices and one \(q\)-light choice, giving \(Ln^4/(P_0Q)\). For two adjacent \(q\)-rows, use the representatives on their connecting actual \(p\)-edge, so this edge also names \(p\). Complete the first path by one \(q\)-light and one \(p\)-light choice, the same bound. For two opposite \(q\)-rows, use them as endpoints of a first true path. Sum \(p\) early; one middle root is \(p\)-light and the other \(pq\)-light, giving the same bound. For three rows take endpoints and the nearer representative of the middle \(q\)-edge from the chosen path. A genuine \(p\)-edge is exposed by those three roots, so \(p\) appends, \(q\) appends from the nonzero polynomial evaluation, and the fourth root is \(pq\)-light. Again the first-path count is \(Ln^4/(P_0Q)\). The complementary path has its two real endpoints in given \(q\)-cells, costing \(L(n/Q)^2\); the two middle roots form an opposite-sign actual pair of fixed nonzero score, so complete by divisors. This proves the first summand of (7).

* If the integer evaluation is **exactly zero**, give the early one or two roots and \(p\), then there are boundedly many possibilities for the last actual root. Now \(q\) may be enumerated, paying \(Q\), so the corresponding first-path budget is at most \(Ln^3\), including the worst case in which \(p\) must be enumerated before seeing the root on its actual marked edge. For example, adjacent selected rows yield \(n\cdot P_0\cdot O(1)\cdot Q\cdot(n/Q)\cdot(n/P_0)\); three selected rows yield \(n^2\cdot P_0\cdot O(1)\cdot Q\cdot(n/(P_0Q))\). The same complementary count gives the second summand of (7). This uses the stated nonzero polynomial for each allowed early record; an identically zero specialization is not an admissible test.

For instance take \(F'(z)\) for a single row, or \(F'(Y)-F'(x)\) for two rows. The truly retained \(q\) can thus be required to give four pairwise distinct nonzero derivatives in the high-excess range, on the *same* original eight-root stock. If the score is the fixed cubic the polynomials are always nonzero. Combined with (6), when \(\delta>5/6\) with fixed slack and small \(a,\beta\), this gives four distinct unit derivatives and four actual ordinary contacts of exact depth one. No forecast on all four rows jointly follows just by this proof: an arbitrary fourth row is in the other real path and moves the exposure budget.


## 7. Adaptive true gap operators and near-height windows on the same eight paths

This receiver concerns the four actual disjoint \(q\)-chords of §5, not their arbitrary residue representatives. Select three named \(q\)-chords and complete the fourth by its nonzero exact binary score. After a complete **third** chord \(e_3\) and the true \(q\) are given, put any nonnegative bounded selection matrix on labels of the other two chosen chords. Each label must be determined separately by its own legitimate actual chord and refine its exact signed gap \(h\) (it may also contain its actual row, midpoint, or entire ordered pair). Fixing \(e_3,q\) before labelling is allowed; attaching every possible independent prime to each chord without cost is not. Let the counting-measure \(\ell^2\)-operator norm of the resulting matrix be \(\le\Lambda\) uniformly in \(q,e_3\). Then the unnormalised restricted distinct-eight count is at most
\[
                  N_8({\rm selector})\ \ll\ L\,(n^2/Q)\Lambda E_{\rm raw}^*,
       \qquad E_{\rm raw}^*=\sum_{h\ne0} b_h^2 .                               \tag{8}
\]
Indeed the occurrence vector on either label space has squared \(\ell^2\) norm at most \(E_q=\sum_{q\mid h,\ h\ne0}b_h^2\), since splitting the physical gap into further labels only decreases squared mass. The selected mass is at most \(\Lambda E_q\) by Cauchy. There are \(\le L n^2/Q\) possible actual third chords. The fourth true exact signed score is prescribed after these three, and the original \(p,s_i\) label multiplicities are bounded by divisors of nonzero original gaps. Sum \(\sum_q E_q\le L E_{\rm raw}^*\) by divisors. Bounded prior signed weights on the record are allowed after absolute values. A selector depending on the as-yet unexposed fourth chord, or an extra unpriced independent \(p\), does not have the asserted interpretation.

For the original score-container input \(|2S-2S|\le L n^{3-\delta}\), divide (8) by the genuine lower \(T_x/(P_0^2 Q^2)\). The relative upper is
\[
                          L\Lambda P_0^2 Q\,n^{-2\delta}.                       \tag{9}
\]
Three concrete forms need no completion of raw labels:
* Let \(h_1,h_2\) be the two actual integer gaps. After \(q,e_3\) choose arbitrary real \(a,b\) with \(|a|,|b|\ge1\), and any real interval of length \(K\) for \(a h_1+b h_2\). For each fixed one of the gaps, the other lies in an interval of length at most \(K\) and in \(q\mathbb Z\). The maximal row and column degrees of this true gap selector are \(O(1+K/Q)\), hence so is its operator norm. For \(K\ge Q\), its relative count is \(L K P_0^2 n^{-2\delta}\). At a solid near-\(n^6\) endpoint this excludes an arbitrary such translated near-height window \(K\le n^{2-\xi}\) for sufficiently small \(a\) in \(P_0=n^a\) (not the real slope above). A predetermined or separately paid list of windows is allowed. It can exclude, for instance, unusually close ordinary gaps in a complete three-chord neighbourhood, not force such closeness.
* Let the selector on \(u_i=(h_i/q)\bmod q\) have bounded row and column degrees, but otherwise depend arbitrarily on \(q,e_3\). Lifting to the **exact gap** spaces costs at most \(O(1+M/Q^2)\) per row and column, as each residue gives pitch \(q^2\) in \(h_i\). Thus (9) at \(M\asymp n^2\) is power-small when \(\delta>1-b/2+a\), with strict margin. In particular it is a genuine next-digit forecast exclusion at the old physical \(q\). If the requested operator instead involves unknown separate row coordinates, those must be present in the actual \(\ell^2\) norm calculation, not freely discarded; the previous \(q^2\) pitch estimate prices only the gap-coordinate selector.
* The single short-gap event \(0<|h_1|\le K\) is bounded directly by \(L(n^2/Q)^2\sqrt{K E_{\rm raw}^*}\). The total number of bounded-size actual nonzero lengths is \(O(K)\), and each length attaches only \(L\) true \(q\)'s. Choose two more ordinary \(q\)-chords and complete as above. This relative count is power-small if \(\log_n K<3\delta-1-4a\), with margin.

There is no claim here that the original scalar equation supplies one of these forecasts. In the depth-one unit-derivative case its first normalised \(q\)-adic linear equation couples **four** actual first gap digits and all four rows. Treating the fourth digit or the first two derivative rows as given without their true cost would not follow from (8).

The exact fixture in the existing support regression checks true pure and nonpure cubics on signed integer roots, mixed affine raw counts, and the non-injective zero-score branch.