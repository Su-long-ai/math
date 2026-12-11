# Primary native occurrence progressions: exact CRT, fixed-p gains and a many-p transfer

**The unrestricted cubic eighth moment remains open.** This note receives a single ordinary arithmetic progression already capturing original native **four-root occurrence** mass. It does not make a matched-octet weight proportional to \(r_4(t)^2\) into this law, or claim the ordinary auxiliary inverse sieve reaches the rank-two equality case. The distinct many-primary result permits different, arbitrarily late steps at every primary prime.

Let \(A\) be an actual \(n\)-root alphabet of polynomial height for a fixed integral cubic \(f\). Use \(t=f(x_1)+f(x_2)-f(x_3)-f(x_4)\), \(r_4(t)\) for its entire ordered histogram, \(T=\sum_t r_4(t)^2\), \(W=n^8/T\). For one primary prime \(p\asymp P=n^\rho\), \(0<\rho<1\) fixed, let
\[
 V_p=\sum_{p\mid t}r_4(t),\qquad
 \lambda_p(u)= r_4(pu)/V_p .
\]
Primes dividing fixed coefficients can be discarded. Throughout \(L=n^{o(1)}\) may be enlarged by bounded powers; all density or exponent savings stated below have fixed slack. The hypothesis at a primary prime is a true ordinary integer progression \(u_0+d[0,R-1]\), \(d\ge1\), with \(\lambda_p\)-mass at least a fixed positive constant. Neither its step nor its center need be fixed early. The case of only one occupied quotient value cannot meet the hypothesis: its actual mass is \(\ll L n^2\) by the binary cubic divisor bound, while \(V_p\ge n^4/p\). Thus \(d\ll M^3/p\) from two occupied actual values, justifying subpower CRT constants uniformly.

## 1. Exact one-primary transfer, with the critical alternative

Write \(d=p^b d_0\) with \(p\nmid d_0\). Fix three true roots and regard the last actual score as lying in a translated or reflected progresssion of step \(pd\). For each \(\ell^e\Vert d_0\), solutions to \(f(x)\equiv c\pmod{\ell^e}\) lie in at most three raw classes mod \(\ell^{j_\ell}\), where
\[
   j_\ell=\max\{0,\lceil(e-v_\ell(a_3))/3\rceil\}
\]
and \(a_3\) is the fixed leading coefficient. Otherwise four distinct classes make every term of the divided-difference expression for \(a_3\) have valuation strictly above \(v_\ell(a_3)\). This gives one common \(d_0\)-pitch \(D_0=\prod_\ell \ell^{j_\ell}\gg_f d_0^{1/3}\) and at most \(L\) classes. For the distinguished \(p\) part, a *regular* root \(f'(x)\not\equiv0\pmod p\) gives a unique Hensel lift from each possible raw residue to modulus \(p^{1+b}\). Thus there are at most \(L\) classes of common pitch \(D=p^{1+b}D_0\) on the regular fourth-slot set. The real score interval is a union of at most three inverse monotone intervals, each of length \(O_f((pdR)^{1/3})\). This also follows directly from the real divided-difference identity at four spaced points. In each raw class and interval the true fourth roots are inside an affine raw progression of pitch \(D\) and index length
\[
 O_f\bigl(1+(R/p^{2+2b})^{1/3}\bigr). \tag{1}
\]
The number of intervals or CRT classes is independent of the actual late step except through \(L\).

By Cauchy on the exact residues of pair scores, \(V_p\ge n^4/p\). If a fixed fraction of the captured quartets have a regular slot, pigeonhole its slot and fix three actual other roots. There are \(\gg n/p\) true regular fourth roots, so (1) gives
\[
 R\gg L^{-1}n^3 p^{2b-1}.
\]
In particular one cannot lose the \(p\)-factor when \(p\mid d\); it becomes stronger. If instead a fixed fraction of capture has *all four roots critical*, let \(C\) be the number of actual critical roots. Their scores use at most two residue classes, so independently \(V_p\gg C^4\). Fix three on that actual critical subalphabet. The fourth-root set has size at least
\[
 \gg \max\{n^4/(p C^3),C\}\ \ge\ c n p^{-1/4}.
\]
Use the ordinary cubic AP inverse also on the full \(pd\) (without the regular lift). This gives \(R\gg L^{-1}n^3 p^{-3/4}\), strictly stronger than \(n^3/p\), regardless of critical degeneracy. Both branches count original physical occurrences, including all repeated slots when present.

## 2. Typical primary primes and two fixed-p gains on a ratio-extremal input

For a typical \(p\asymp P\), let \(N_a=\#\{x:f(x)\equiv a\pmod p\}\). Applying integer divisor multiplicity to nonzero pair score differences and the at most cubic-degree true aliases gives
\[
 \sum_aN_a^2\ll L n^2/p.
\]
The exceptional proportion can be made subpower-small as usual: sum the nonzero exact differences over the entire prime bank, each with \(O(1)\) prime names at polynomial height, and use an enlarged subpower cutoff. The count of native triples that can complete **any fixed true fourth root** is at most \(n\sum_aN_a^2\ll L n^3/p\): the residue convolution of two marginals is pointwise at most \(\sum_aN_a^2\) by Cauchy, even with signs. Similarly \(V_p\asymp_L n^4/p\). All-critical capture is now negligible, as \(C^2\le 2\sum_a N_a^2\) and hence \(C^4\ll L^2n^4/p^2\).

For the **effective label support** of the probability, write \(U_p=\sum_{p\mid t}r_4(t)^2\). Positive \(p\)-averaging of the full autocorrelation of \(|F_A|^4\) gives \(U_p\ge T/p\). The same integer divisor averaging on nonzero actual lags and the true exact self bound \(r_4(0)^2\ll L n^4\) give \(U_p\ll L(T/p+n^4)\) on typical primes. Hence for \(T\ge n^{5+\delta}\) the conditional effective support is really \(V_p^2/U_p\asymp_L W/p\), not \(W\), even though the raw transfer uses \(V_p\).

Suppose in addition \(A\) is ratio-extremal for \(T_8(B)/|B|^5\) over its true subalphabets, with \(T=n^{5+\delta}\). This is only a hypothesis on this actual \(A\); it does not preserve an arbitrary preselected outside stock. For any \(B\subset A\), \(|B|=en\), Minkowski and optimality on \(A\setminus B\) imply \(T_8(B)\gg e^8 T\).

* **Small prime-to-\(p\) stride.** For \(0<c<\delta/5\) and \(X=n^{1+c}\), the actual root fraction in \(|x|\le X\) is \(O(Ln^{-(\delta-5c)/8})\), by the preceding hereditary lower and the sharp complete fixed-cubic \(I_8\ll_f X^5\) [Hughes–Wooley, discussion after Thm. 4.1](https://arxiv.org/pdf/1911.12262), [Shin, Lemma 4.7](https://arxiv.org/pdf/2609.01690). The uniform triple bound makes the loss of native occurrences containing any such root negligible, without assuming low-root occurrence weights are uniform. On each of the two remaining real half-lines \(|f'|\gg_f X^2\); hence each fourth-score lift has real raw interval length \(\ll pdR/X^2\), or index length \(\ll L(1+Rd_0^{2/3}/X^2)\) in the actual regular raw pitch. Therefore
\[
 R\gg L^{-1} n^{3+2c}/(p d_0^{2/3}).
\]
This is a fixed-power improvement for \(d_0\le n^{3c-\epsilon}\), including stride one, at every fixed sublinear prime exponent. No such claim is made for arbitrary large prime-to-\(p\) strides.

* **Random physical prefixes (independent check of the main argument).** Retain a fixed slot with regular capture \(\gg n^4/p\). Sample \(\lceil p\rceil\) independent uniform actual three-root prefixes. For a true regular root \(x\), its one-prefix hit probability \(a_x\) is at most \(L/p\) by the triple bound, and \(\sum_x a_x\gg n/p\). Since \(1-(1-a_x)^p\gg p a_x/L\), one sample covers a true \(B\subset A\) of size \(\gg n/L\), lying in \(Lp\) raw progressions of the same pitch \(D\), each of index length \(H\ll L(1+(R/p^{2+2b})^{1/3})\). Thus \(|B-B|\ll Lp^2 H\), with \(p^2\) (not \(p\)) reserved for pairs of different origins. The [original raw-projection slice upper](https://github.com/Su-long-ai/math/blob/b82095cf5b6100be9ca4e7ed21ca2acb26edb564/checkpoints/original-cubic-eighth-raw-projection-slices.md), \(T_8(B)\ll L|B|^4|B-B|\), combines with the hereditary lower to give \(1+(R/p^{2+2b})^{1/3}\gg L^{-1}n^{1+\delta}/p^2\). For \(b=0\) this in particular beats \(n^3/p\) when \(p\le n^{\delta-\epsilon}\), giving \(R\gg L^{-1}n^{3+3\delta}/p^4\).

## 3. A many-primary transfer with independent arbitrary late strides

Suppose the AP hypothesis holds at \(P/L\) of the typical actual primary primes in the dyad, with lengths \(\le R\); steps, centers and captured subsets may all change. Keep genuine regular capture at each prime, selecting a slot (the actual paired roots below do not depend on its slot label). For each true three-root prefix partition its possible fourth roots into the \(L\) raw residue and real interval cells from §1. Let \(m_{p,h}\) be the occupancies, with the refined category included in \(h\). Thus
\[
 \sum_h m_{p,h}\gg n^4/P,\qquad
 \sum_h m_{p,h}^2\gg n^5/(L P^2).
\]
The paired occurrences with equal fourth raw root (or equal score) cost at most \(O(\sum_h m_{p,h})\ll L n^4/P\), negligible as \(P<n\) by a fixed power. Forget each prefix only after dividing by the uniform native triple cap for that fixed real fourth root; a fixed ordered pair belongs to at most that many same-prefix pairings. There remain \(\gg n^2/(L P)\) **different physical ordered root pairs per prime** with a nonzero actual raw difference in
\[
 {\cal D}_p=\{D_p j:0<|j|\ll L(R/P^2)^{1/3}\}.
\]
Here \(D_p=p^{1+b}D_0\) is the one common raw pitch for that prime, regardless of the selected prefix. We used \(R\gg n^3/(LP)\), so the additive one in the index bound is harmless. Each pair is charged at most \(O(1)\) primes across the bank since every \(D_p\) is divisible by its genuine primary \(p\), and its raw difference is a fixed nonzero integer of polynomial height. Consequently one gets a bipartite graph on two copies of the one actual alphabet, of density \(\alpha\gg 1/L\), with all edge differences in the **global** menu
\[
 {\cal D}=\bigcup_p{\cal D}_p,\qquad |{\cal D}|\ll L(PR)^{1/3}.
\]

The final step pays a real quadratic cost in the menu size; a linear BSG bound is not assumed. Fix \(\epsilon>0\) and choose \(k=\lceil 4/\epsilon\rceil\) independent uniform right vertices. Their common neighborhood on the left has expected size at least \(n\alpha^k\), by Jensen. The expected number of pairs in it whose true codegree is less than \(n^{1-\epsilon}\) is at most \(n^2 n^{-\epsilon k}\). Subtract this expectation and remove one endpoint per bad pair. There remains an actual \(B\subset A\) of size \(\gg n\alpha^k=n/L\), all distinct left pairs having at least \(n^{1-\epsilon}\) common true neighbors. For a fixed pair \(x,x'\), these give distinct representations \((x-y,x'-y)\in{\cal D}^2\) of \(x-x'\). Fix just one pair for each difference in \(B-B\); different differences cannot reuse the same ordered representation. Hence
\[
 |B-B|\ll 1+n^{-1+\epsilon}|{\cal D}|^2\ll L n^{-1+\epsilon}(PR)^{2/3}.
\]
On the ratio-extremal input use the same true raw-projection upper and hereditary lower as above. This proves
\[
 \boxed{\ R\gg L^{-1}n^{\,3+3\delta/2-3\epsilon/2}/P\ },
\]
for arbitrarily small fixed \(\epsilon\) (or an \(o(1)\) change using a slowly growing \(k\)). For the non-extremal case the physical dense restricted-difference graph and the displayed \(|B-B|\) upper still follow, with no independent claim on its moment.

Relative to the [squarefree physical grid](https://github.com/Su-long-ai/math/blob/b82095cf5b6100be9ca4e7ed21ca2acb26edb564/checkpoints/original-squarefree-cross-prime-physical-grid.md), the gain is after an AP has been obtained. The [ordinary diffusive inverse](https://github.com/Su-long-ai/math/blob/b82095cf5b6100be9ca4e7ed21ca2acb26edb564/checkpoints/original-robust-modular-progression-four-root-receiver.md) still needs \(|Q_{\rm bank}|\) to exceed a fixed multiple of \(R^2/(W/p)\), including logs and captured-mass effects. Natural rank-two width \(\sqrt{qW/p}\) remains at that capacity boundary; improving the contradiction after inversion is not itself a tighter inverse or a supplied strict modular-width gain.

## 4. Sharp true one-primary endpoint with all primary fibres, no excess

A pure cubic dense interval \([1,N]\) already has all quotients in an integer interval of \(\asymp N^3/p\) terms for every sublinear \(p\). One can keep critical height and a second actual macroscopic population: take \(C=N+1\),
\[
 A=C[1,N]\ \cup\ (C+1)[1,\lfloor \eta N\rfloor]
\]
for a fixed small \(\eta>0\). The slabs are disjoint by coprimality and the index cutoffs, \(n\asymp N\), \(M\asymp N^2\), and the score difference gcd is one (inside the two slabs it is exactly \(C^3\), respectively \((C+1)^3\), by the initial three cubes). Minkowski and the dense pure interval bound give \(T_8(A)\asymp N^5\).

For every inert \(p\asymp N^\rho\), \(p\nmid C(C+1)\), raw and score residue populations in both slabs are \(N_i/p+O(1)\) uniformly, since cubing permutes the field. Thus \(V_p=n^4/p(1+o(1))\), and the first-slab contribution alone has fixed relative share \((N/n)^4+o(1)\), as close to one as a fixed choice of \(\eta\) permits. All those actual native quotients lie in the single ordinary AP \(C^3[-\lceil 2 N^3/p\rceil,\lceil 2 N^3/p\rceil]\) of \(\asymp n^3/p\) terms. The same fixed share guarantees a truly spread native law on these captured records: each raw residue is used, and each specific fourth residue has probability \((1+o(1))/p\) within the first-slab native stock. Critical slots lose only \(O(1/p)\) of that stock. To see even true depth one dominates there, for one regular fourth actual slot its fixed three true other roots allow \(O(1+N/p^2)\) possible regular fourth roots of exact \(p^2\)-divisible lag by Hensel, so deeper mass is \(O(N^3(1+N/p^2))=o(N^4/p)\); the all-critical and zero-lag parts are negligible. The very same AP still carries the fixed share after these gates. Thus no power strengthening of \(n^3/p\) follows merely from sharply uniform real primary fibres, derivative regularity, shallow actual lags or polynomial height. This does not claim small RMS at a broad \(q\)-bank, high moment excess, or a counterexample to the many-primary excess transfer.


## 5. Stronger derivative normalization: arbitrary late AP stride, all fixed cubics

The weak size restriction on \(d_0\) in §2 is not needed if one first normalizes the derivative on the actual fourth roots. This section supersedes both that restriction and the lengths used in the ratio-extremal applications of §§2–3. Put \(G_0=T/n^4=n^{1+\delta}\) (not a raw pitch), and take \(X=G_0 n^{-\varepsilon}\) with any sufficiently small fixed \(\varepsilon>0\). For a typical primary prime retain regular fourth-slot capture as in §2.

**Nonsingular normalization of any late stride.** Suppose first that \(f'\) has nonzero discriminant. For each \(q^e\Vert d_0\) and each actually used regular fourth root \(x\) choose
\[
 c_q=\min\{v_q(f'(x)),\,\lceil e/2\rceil\},\qquad x\bmod q^{c_q}.
\]
A zero derivative over the integers is interpreted with valuation \(+\infty\). There are at most \(L\) patterns globally. Indeed the valuation choices cost at most the divisor function of \(d_0\). For \(c>0\) the actual class is a root of the fixed quadratic \(f'\) mod \(q^c\), of which there are at most two at each good \(q\). At a fixed bad \(q\) the number is \(O_f(1)\), uniformly in \(c\): an integral Bézout identity for \(f',f''\) bounds \(v_q(f''(x))\le B_f\) if \(v_q(f'(x))>B_f\). Split mod \(q^{B_f+1}\); within one class the valuation of the quadratic difference \(f'(x)-f'(x')\) is \(v_q(x-x')+v_q(f''(x))\) by Taylor. Two roots mod \(q^c\) in one class therefore coincide mod \(q^{c-B_f}\), giving a fixed bound. The valuation and class at \(c=0\) carry no cost.

Fix such a global pattern (depending on \(p,d\), not on the three-root prefix). CRT writes \(x=A_0+G y\), \(|A_0|\le G\), \(G=\prod q^{c_q}\), and set \(D_c=\prod q^{\min(e,2c_q)}\le G^2\). Taylor at \(A_0\) has integral coefficients, and \(q^{c_q}\mid f'(A_0)\), so
\[
 F_{\rm norm}(y)=\bigl(f(A_0+G y)-f(A_0)\bigr)/D_c
\]
is integral. The score progression of this normalized value has step \(Q=p^{1+b} d_0/D_c\) and length at most \(R\): if a pattern is nonempty, the center is divisible by \(D_c\) after subtracting \(f(A_0)\). For every \(q^e\Vert d_0\) surviving in \(Q\), \(e>2c_q\) implies \(v_q(f'(x))=c_q\), so \(F_{\rm norm}'(y)=G f'(x)/D_c\) is a unit at the actual root there. It is also a unit at \(p\), since \(p\) is coprime to \(G D_c\) and the original fourth root was regular. Consequently the residual congruence is covered by at most \(L\) raw **\(y\)** classes of pitch \(Q\), not merely \(Q^{1/3}\). This is an exact variable transformation and Hensel lifting at the very prime powers occurring in the late AP step.

If \(f'\) has repeated root, use instead the exact affine transformation \(z=3a_3x+a_2\):
\[
 27 a_3^2 f(x)=z^3+\kappa z+\lambda,\qquad
 \kappa=9a_3 a_1-3a_2^2=0.
\]
More explicitly, use the exact identity \(27a_3^2 f(x)= (3a_3x+a_2)^3+(9a_3a_1-3a_2^2)(3a_3x+a_2)+(2a_2^3-9a_3a_2a_1+27a_3^2a_0)\). Balanced true lags change by a fixed nonzero multiplier, so \(p\)-native conditioning and the hereditary moment are unchanged outside the finitely many prime divisors of that multiplier. For the resulting pure cubic use \(D_0=\prod_{q^e\Vert d_0}q^{\lceil e/3\rceil}\), split by \(\gamma=\gcd(|z|,D_0)\) (at most \(L\) choices) and write \(z=\gamma y\). Intersect the original score AP with \(\gamma^3\mathbb Z\) before dividing. The new integer progression has length at most \(R\) and step \(Q=p^{1+b} d_0/\gcd(d_0,\gamma^3)\): its original indices come in one progression of step \(\gamma^3/\gcd(d_0,\gamma^3)\), if nonempty. At a remaining \(q^e\Vert d_0\) one has \(e>3v_q(\gamma)\), so \(y\) is a unit there. A fixed unit cube congruence has at most three roots modulo each prime power, including \(q=3\) (at \(3\) the kernel of cubing on units has order at most three, and at \(2\) cubing is an automorphism). The pure primary \(p\)-unit gate follows from regularity. Thus one again has at most \(L\) normalized \(y\) classes of the full common pitch \(Q\).

**True low normalized intervals are globally cold.** For any one of these at most \(L\) patterns, the roots with \(|y|\le X\) lie in an actual affine raw AP of at most \(O(X)\) positions. The true raw-projection upper gives \(T_8(B)\ll L |B|^4 X\) for this subalphabet, not the weaker complete interval \(O(X^5)\). Hereditary extremality gives \(|B|/n\ll L(X/G_0)^{1/4}\). This is power-small even after the union over patterns, and the uniform actual triple completion bound makes their total captured fourth occurrences negligible. In the pure affine transformation one can apply this directly on the transformed true root alphabet; affine scaling preserves \(|B-B|\) and the balanced moments.

In each positive or negative remaining \(y\)-half-line, the normalized real derivative is \(\gg_f X^2\). For the first case this follows from \(|A_0|\le G\) and
\[
 |F_{\rm norm}'(y)|\gg_f (G^3/D_c)|y|^2\ge |y|^2
\]
up to a fixed constant. In the pure case it is immediate. Thus in every normalized congruence class of pitch \(Q\), the entire actual fourth-root score progression of length \(R\) spans at most \(O_f(1+R/X^2)\) normalized raw steps. Undoing the affine map gives one true raw pitch per pattern, \(GQ\) or \(\gamma Q\), always divisible by the actual primary prime (in the repeated-root case undoing the fixed affine map can divide this pitch by a fixed coprime factor, which does not remove \(p\)). Number of patterns and classes is \(L\). Crucially this bound is uniform in the exact late stride \(d\), even when \(p\mid d\) and its unit part is highly powerful.

**Consequences.** One fixed true three-root prefix has \(\gg n/p\) captured fourth roots after the deletions, hence \(1+R/X^2\gg n/(Lp)\) and
\[
 \boxed{\ R\gg n^{3+2\delta-o(1)}/p\quad\text{at a fixed typical primary prime, arbitrary late stride.}\ }
\]
Here and below the \(o(1)\) includes taking \(\varepsilon\) arbitrarily small with fixed exponent slack. The \(O(p)\)-prefix cover in §2 still retains \(n/L\) true high regular roots. Pigeonhole one global normalization pattern out of \(L\): the remaining raw union consists of \(Lp\) pieces of the SAME pitch and index length \(O(1+R/X^2)\). Its \(|B-B|\) is \(\ll Lp^2(1+R/X^2)\). Thus also \(R\gg n^{3+3\delta-o(1)}/p^2\) when \(p^2<G_0\) by a fixed power; this is stronger than the boxed fixed-prime estimate only for \(p<n^\delta\) by a fixed power.

On a subpower fraction of the primary bank integrate the same normalized high split in §3. The paired real rows now give at most \(L\) raw pitches per primary \(p\), each still divisible by \(p\); pair multiplicity and the global restricted-difference graph proof are unaffected. The new total menu has size \(\ll LP(1+R/X^2)\). DRC and hereditary \(|B-B|\gg n^{1+\delta-o(1)}\) now give \(|{\cal D}|\gg n^{1+\delta/2-o(1)}\), so
\[
 \boxed{\ R\gg n^{3+(5/2)\delta-o(1)}/P\quad\text{on a thick primary bank, arbitrary unrelated late strides.}\ }
\]
Both statements improve only the true cubic **transfer after an ordinary AP is delivered**; the unresolved rank-two ordinary-RMS inverse-sieve capacity remains unchanged.


## 6. A hereditary extremizer preserving the actual solid band

The ratio-extremal requirement of §5 can be imposed in a way compatible with the actual solid-band branch. Suppose \(E\) is the originally supplied physical measurable band, \(T_E(A)=\int_E|F_A|^8\gg T_A\) and \(|F_A|\ge c n\) there, with fixed constants. Choose a true \(B\subset A\), \(m=|B|\), maximizing \(T_E(B)/m^5\) over subalphabets while holding \(E\) **fixed**. Then
\[
 |E|\,m^8\ge T_E(B)\ge (m/n)^5T_E(A)\ge c^8 |E|\,m^5n^3.
\]
Hence \(m\gg n\), \(T_E(B)\gg T_A\), and \(T_E(B)\gg T_B\) since \(T_B\le T_A\) by genuine unweighted exact-octet inclusion. By its mean and \(|F_B|\le m\), on a fixed positive fraction \(E_*\subset E\) one has \(|F_B|\gg m\) and \(T_{E_*}(B)\gg T_B\). Thus \(B\) remains at the same fixed-power excess and solid band scale on a subset of the actual physical band, not a new synthetic angle.

For every true \(C\subset B\) of relative size \(e\), Minkowski on this same original \(E\) plus the fixed-band optimality of \(B\) on the complement gives \(\|F_C\|_{L^8(E)}\ge [1-(1-e)^{5/8}]\|F_B\|_{L^8(E)}\). Thus \(T_8(C)\gg e^8 T_B\), exactly the hereditary property used by §5. This argument does **not** assert that a preselected constant-fraction AP capture on \(A\) persists on \(B\). On typical primary primes the honest occurrence weights do satisfy \(\lambda_{p,B}\le L\lambda_{p,A}\), because \(r_{4,B}(pu)\le r_{4,A}(pu)\), \(V_{p,B}\ge m^4/p\), and \(V_{p,A}\le L n^4/p\). Thus controlled RMS about the same actual primitive auxiliary angle transfers with a subpower factor (and near-full probability capture with a sufficiently small miss likewise), but arbitrary fixed-density masks do not. The inverse-sieve capacity boundary is still distinct.


## 7. Optional linear graph price paid by the actual weight of a power-near-unit band

Let \(E\) be an actual band with pointwise \(|F_A|\ge(1-n^{-\xi})n\), \(\xi>0\) fixed, and share \(f_E=\int_E|F_A|^8/T\). No dominance of this band is asserted. In fact \(f_E\ll n^{-\xi/2}\): the actual score-pair phase distance \(d(\theta)=(2(1-|F_A(\theta)/n|^2))^{1/2}\) obeys \(d(\theta+\phi)\le d(\theta)+d(\phi)\) by the \(L^2\) triangle inequality on true pair phases. Hence the \(\lfloor c n^{\xi/2}\rfloor\)-fold real sumset of \(E\) remains at fixed positive relative amplitude and has measure \(\ll T/n^8\). The [circle sumset lower](https://arxiv.org/abs/1711.04337), applied first to compact inner approximations, is at least \(\min(1,\lfloor c n^{\xi/2}\rfloor |E|)\). This gives the displayed power cost.

On this band, a true graph \(G\) of physical density \(\alpha=n^{-o(1)}\) with differences in the menu \({\cal D}\) has \(\operatorname{Re}B_G(\theta)\gg\alpha n^2\), where \(B_G=\sum_{(x,y)\in G}e((f(x)-f(y))\theta)\): at most \(O(n^{1-\xi})\) roots lie outside a fixed narrow arc about the actual resultant, so they affect only \(O(n^{2-\xi})\) actual edges. The varying center is used only in this lower, not as an angular edge mask. The same physical \(\int |F_A|^4|B_G|^2\) is at least \(c\alpha^2 f_E T\) by the band but at most \(L n^4 |{\cal D}|\) by the [raw projected squared-cell upper](https://github.com/Su-long-ai/math/blob/b82095cf5b6100be9ca4e7ed21ca2acb26edb564/checkpoints/original-cubic-eighth-raw-projection-slices.md). Thus \(|{\cal D}|\gg L^{-1} f_E n^{1+\delta}\). Applied to the normalized primary menu this gives \(1+R/X^2\gg L^{-1} f_E n^{1+\delta}/P\), paying the share in full. In particular it is a conditional improvement on the DRC exponent only if such a small band has known share larger than \(n^{-\delta/2}\) by a power. No source of that share is asserted, and a power-near-unit dominant band would be a vacuous hypothesis.

## 8. Actual GitHub regression

[GitHub Actions 48798757945, job 150030796458](https://github.com/Su-long-ai/math/actions/runs/48798757945/job/150030796458) passed at exact script [2abfaa0c](https://github.com/Su-long-ai/math/commit/2abfaa0c18871010759de9e53115cd5a19dcd129). It enumerates original occurrence counts (not squares) on 61 distinct real roots in two scaled slabs, four primary primes \(5,11,17,23\) with four different actual late AP steps, and respective positive physical paired-root ledgers \(180,36,18,6\). It independently checks absolute same-prefix multiplicity against the true native triple cap, bounded prime names per physical pair, a global 16-label raw difference menu with 240 true edges, and 68 actual common-neighbor representations. A separate nonpure \(x^3+x\) arm keeps both critical and regular exact \(p\)-adic lifts, and checks derivative-normalized residual pitch 245 (49 live actual values, six raw classes) and the saturated arm with pitch 5 (25 live values, three raw classes). These are finite checks of literal arithmetic and weight identities, not an excess example.
