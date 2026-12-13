# Bounded character and sparse-defect receivers for the true cyclic lift

**Conditional algebraic and arithmetic receivers.** These statements concern one actual section on \(\mathbb Z/N\), not an arbitrary approximate modulus reading. No general small-palette structural theorem is asserted.

## 1. What a bounded character chart suffices to prove

Let \(N=d^3=n^{2+o(1)}\), \(M=n^{O(1)}\), and let \(Y=f(X)\) for \(n\) genuine integer roots, with fixed cubic \(f\). Suppose \(Y\) is contained in \(n^{o(1)}\) translates of a true section \(s\) of \(\mathbb Z\to\mathbb Z/N\) of polynomial height. Suppose that section has the full-domain decomposition
\[
  \frac{s(g)}N=\sum_{j\le r} A_j\{\chi_j(g)\}+w(g)+e(g),\qquad
 r=o(\log n),\quad |\operatorname{im}w|=n^{o(1)},\quad |e|\le 1/100.       \tag{1}
\]
The \(\chi_j:\mathbb Z/N\to\mathbb R/\mathbb Z\) are actual homomorphisms. The arbitrary values of \(w\) need not form a progression, be numerically small, or have small individual denominators.

Fix one section translate and one value of \(w\), retaining \(n^{1-o(1)}\) roots. Then write the true addresses as
\[
       z_x=(y,\{\ell_1y/N+\beta_1\},\ldots,
                         \{\ell_ry/N+\beta_r\},Ne(y-c)),\quad y=f(x),
\]
where \(c\) is the fixed section translate. Fix one short interval of bounded length less than \(1/10\) for each fractional coordinate, costing only \(\exp(O(r))\). The address-difference lattice is the graph of the fixed linear residual form \(e'=u-N\sum_j A_j t_j\) on
\[
      (u,t_j)=(u,\ell_j u/N-m_j),\qquad u,m_j\in\mathbb Z .
\]
All addresses are in one translate of the symmetric convex box given by the score height, the selected phase widths and the last-coordinate width \(O(N/100)\), interpreted on the linear span of the lattice. On **the entire lattice in this box**, \(u\in N\mathbb Z\) implies all \(t_j\in\mathbb Z\), therefore \(t_j=0\), and then \(|u|=|e'|<N\), so \(u=0\). Thus the one-modulus cubic occupancy theorem has \(D_d=1\), giving only \(d M^{o(1)}=n^{2/3+o(1)}\) roots, a contradiction. The small fixed-constant version \(r\le c_f\log n\) also works if \(\exp(O(r))\) and the number of noise colors together only cost a sufficiently small fixed power. This is a receiver, not a claim to have obtained (1) from small doubling.

## 2. Exact one-scale near-divisibility and its controlled iteration

For a map \(\phi:G\to\mathbb R\) on a finite cyclic group write
\(\delta\phi(g,h)=\phi(g)+\phi(h)-\phi(g+h)\), and let \(\mathcal D\) be its genuine defect palette. Always \(\phi(g)=\mathbb E_h\delta\phi(g,h)\). If for some \(Q>0\)
\[
           \max_{D\in\mathcal D}|D|\le C Q,\qquad
           \max_{D\in\mathcal D}\|D/Q\|_{\mathbb R/\mathbb Z}\le\rho<1/4,    \tag{2}
\]
let \(b(g,h)\) be the centered representative of \(\delta\phi(g,h)/Q\) modulo one. The four \(b\)'s in its cocycle identity have an integer discrepancy of absolute value \(<1\), hence the identity is exact. Averaging in the third variable gives \(B(g)=\mathbb E_h b(g,h)\) with \(\delta B=b\) and \(|B|\le\rho\). Thus \(\phi/Q-B\bmod1\) is a genuine character \(\chi\), and
\[
                    \phi=Q\{\chi\}+Q w+QB,\qquad w\in\mathbb Z,\ |w|\le C+2.
\]
The new \(\phi_1=QB\) has defect palette **exactly a subset of the centered \(Q\)-remainders of the old actual palette**, of size at most \(|\mathcal D|\), and its defect height is \(\le Q\rho\). One can first subtract a fixed center from \(\phi\) if the near-integer condition is for \(\mathcal D\) translated by that center. On iteration the number of complete winding colors is at most the product of the individual \(O(C+1)\)'s, and each step contributes one bounded character. Thus a sequence of scales satisfying (2) with no excessive winding budget and reducing the normalized residual to \(1/100\) supplies (1). A sufficiently large fixed contraction with uniform \(C\) allows the small-logarithmic-rank version; a fixed power contraction needs only boundedly many steps at polynomial height. Existence of such scales for arbitrary small palettes is not proved here.

## 3. Approximate sparse cocycle identities give a different contraction

For any \(b:G\to\mathbb R/\mathbb Z\), let
\(\eta=\mathbb E_{g,h}\|\delta b(g,h)\|\). There is a genuine character \(\chi\) with
\[
                         \mathbb E_g\|b(g)-\chi(g)\|\le C_0\eta.           \tag{3}
\]
For small \(\eta\), expand the threefold correlation of \(e(b)\): its real part is \(1-O(\eta)\) and it equals \(\sum_\chi |\widehat{e(b)}(\chi)|^2\widehat{e(b)}(\chi)\). By Parseval one coefficient has real part \(1-O(\eta)\). The centered real lift \(u\) of the distance to this character then has \(\mathbb E|u|^2=O(\eta)\). The real \(\delta u\) differs from its centered representative by a bounded integer only if at least one of \(|u(g)|,|u(h)|,|u(g+h)|\) exceeds \(1/6\), an \(O(\eta)\)-probability event. Hence \(\mathbb E|\delta u|=O(\eta)\), and averaging over \(h\) gives (3). Large \(\eta\) is trivial via a fixed absolute constant.

Let \(\mathcal D=\{d_i\}_{1\le i\le K}\) be the palette of a real \(\phi\) and \(D(g,h)=\delta\phi(g,h)\). Define the *observed formal collision rate* \(\epsilon\) as the uniform triple probability that the two multisets
\[
          \{D(g,h),D(g+h,z)\},\qquad \{D(g,h+z),D(h,z)\}
\]
differ, though their scalar sums always agree. Let \(p_i(g)=\Pr_h(D(g,h)=d_i)\). Averaging the one-hot version of the cocycle identity in \(z\) gives
\[
          \sum_i \mathbb E_{g,h}\|\delta p_i(g,h)\|_{\mathbb R/\mathbb Z}
                 \le4\epsilon ,
\]
because the failure vector in the displayed multiset test has \(\ell^1\)-norm at most four. Apply (3) to each \(p_i\); the sum of the mean circle errors is \(O(\epsilon)\). Only \(O(1)\) of the resulting \(\chi_i\) can be nontrivial: every nonzero finite cyclic character has mean distance from zero bounded below absolutely, while \(\sum_i p_i(g)=1\) and the total mean error is \(O(\epsilon)\). Use \(\{\chi_i\}\in[0,1)\) and the nearest-integer corrections \(w_i\) in \(p_i-\{\chi_i\}\). At inactive characters at most two \(w_i\)'s are nonzero, since \(p_i\ge0\) and their sum is one; all active corrections are bounded integers. As \(\phi=\sum_i d_i p_i\), we obtain
\[
      \phi(g)=\sum_{i:\chi_i\ne0}d_i\{\chi_i(g)\}+W(g)+E(g)
\]
with a \(K^{O(1)}\)-valued \(W\) and \(\mathbb E|E|\ll\epsilon\max|d_i|\).

**All-domain correction.** This mean estimate need not only hold on the roots by chance. Take a good set of measure over \(3/4\) where \(|E|\ll\epsilon\max |d_i|\) (or the entire group when this bound is zero). For every \(g\), choose \(h\) with both \(h,g+h\) good. Use
\(\phi(g)=\phi(g+h)-\phi(h)+D(g,h)\). The active character differences give the same character terms at \(g\) with bounded integer carries; the two good noises, that one actual \(D\) label, and the carries are still a \(K^{O(1)}\)-valued noise. The residual now is uniformly \(O(\epsilon\max|d_i|)\). Its next actual defect palette is at most \(K^{O(1)}\) as well (subtract the finitely many active character carry values and the three noise values). In particular the formal-Sidon case \(\epsilon=0\) supplies an exact bounded-role decomposition; a bounded number of steps with a fixed power-small observed collision rate also supplies (1). This does not claim a small collision rate for the section generated by a general cubic score set.

The same correction can be used for a statistical version of Section 2: if the **mean** centered remainder of \(\delta\phi/Q\) is \(\eta\), (3) gives a mean real residual \(O(Q\eta)\) after a character and a bounded winding (when \(\max|\mathcal D|\ll Q\)); using two good translates gives an everywhere residual of the same order and a \(K^{O(1)}\)-valued extra noise. Unlike the exact maximum-error version, this statistical correction need not preserve the old palette cardinal literally.


## 4. Small true palettes alone need not furnish a scalar scale at subpower cost

There are actual full sections with \(|k\mathcal D|=n^{o(1)}\) for every fixed \(k\) such that the first **maximum-error** step (2) cannot both shrink the defect height and keep a subpower range for the scalar winding. This is not a cubic-score counterexample; in fact the sections have an explicit sublogarithmic-rank character chart.

Take \(N=d^3=n^{2+o(1)}\), \(r=\lfloor c\log n/\log\log(3n)\rfloor\), and \(a_i=10^i\) for \(0\le i\le r\). Take \(A_1,\ldots,A_r\) independently uniformly from the integers in \([W,2W]\), with \(W=n^{C+o(1)}\) integral and \(C>3\) sufficiently large. Choose \(A_0\in[W,W+N]\) so that \(\sum_i A_i a_i\equiv1\pmod N\). Then
\[
               s(g)=N\sum_{i=0}^r A_i\{a_i g/N\}
\]
is an integer of polynomial height with residue \(g\bmod N\). Its palette is **exactly** the subset sums of the \(A_i\)'s: each coordinate contributes zero or its coefficient. To realize every subset, prescribe the leading decimal digit of both corresponding \(a_i g/N\) and \(a_i h/N\) to be \(0\) at carry-zero positions and \(8\) at carry-one positions. These are genuine choices of adjacent digit positions in \(g/N,h/N\), whose intervals have length comparable to \(10^{-r-1}\gg1/N\). Thus the selections have actual integer lifts. In particular \(|k\mathcal D|\le(k+1)^{r+1}=n^{o(1)}\), and its largest value is \(D_{\max}=\sum_i A_i\asymp rW\).

Fix any absolute \(\rho_0<1/4\) and \(0<\eta<c\). For all sufficiently large \(n\) one can choose the \(A_i\)'s above so that the following holds. If \(\max_{D\in\mathcal D}\|D/Q\|\le\rho\le\rho_0\) and \(\rho Q<D_{\max}\) (genuine contraction), then \(W/Q>n^\eta\). Indeed, take centered residues of \(A_i/Q\). The sum of all positive residues must be at most \(\rho\): the first partial sum exceeding it would lie in \((\rho,2\rho]\), contradicting the same bound for the appropriate subset. The negative side is identical. Hence
\[
                       \sum_{i=1}^r\|t A_i/W\|\le 2\rho,
                       \qquad t=W/Q.
\]
If \(t<1/4\), all individual residues (including \(A_0\)) are positive and unwrapped; the same partial-sum argument requires \(tD_{\max}/W\le\rho\), contrary to contraction. On \(t\in[1/4,n^\eta]\), use a mesh of width \(1/(100r)\), increasing the allowed sum by an absolute constant. At any fixed mesh point, independent continuous uniform \(A_i/W\in[1,2+1/W)\) give independent phases of uniformly bounded densities, since \(t\ge1/4\). Taking integer floors gives the desired independent integer coefficients and changes the summed distances by only \(O(rt/W)=o(1)\) (choose \(C>\eta\)). The probability of the required \(r\)-dimensional \(\ell^1\) ball of fixed radius is at most \(C_1^r/r!\). The \(O(rn^\eta)\) mesh points cost \(n^{\eta-c+o(1)}=o(1)\) in a union bound. This proves the assertion.

Such a \(Q\) therefore has \(D_{\max}/Q\gg r n^\eta\), rather than subpower outer-scale ratio. This refutes a black-box supply of a low-cost *single scalar maximum-error* step from small cardinalities of the true defect palette and all of its fixed folds. It does not refute the bounded-role receiver: the example itself already decomposes into the \(r+1=o(\log n)\) displayed characters. No computational experiment is invoked.


## 5. Dyadic phase transport: cumulative wrap cost, not uniform contraction

There is a separate sufficient criterion that does not require either the scalar contraction in §2 or repeated small formal collision rates. Let \(\phi=s/N\), with actual scalar defect \(D=\delta\phi\) on the full cyclic group. Take a single dyadic chain \(Q_j=2^j Q_0\), \(0\le j\le J=O(\log n)\), with \(Q_0<1/100\) and \(Q_J>\sup|\phi|\). Allow a fixed center \(c_j\in\mathbb R/\mathbb Z\) at each level, and assume the **total mean circular defect cost**
\[
                  \sum_{j=0}^J \eta_j=o(\log n),\qquad
       \eta_j=\mathbb E_{g,h}\|D(g,h)/Q_j-c_j\|_{\mathbb R/\mathbb Z}.       \tag{4}
\]
A fixed-radix chain of any fixed bounded integer ratios works by the same proof with altered constants. Then the true cubic support in §1 cannot occur.

For clarity take \(c_j=0\) first. Put \(v_j(g)=\phi(g)/Q_j\bmod1\) and apply (3), choosing a true character \(\chi_j\) and the centered real error \(u_j(g)=v_j(g)-\chi_j(g)\bmod1\) with \(\mathbb E|u_j|\ll\eta_j\). Declare the deterministic levels with \(\eta_j>\eta_0\) bad, for a sufficiently small absolute \(\eta_0\). If two consecutive levels are deterministically good, the relation \(v_{j-1}=2v_j\) implies that the character \(\chi_{j-1}-2\chi_j\) has mean distance to zero \(O(\eta_0)\). A nonzero character has an absolute positive lower bound for this mean, so the two are exactly compatible.

For each \(g\) also mark levels with \(|u_j(g)|>1/10\). The expected **total** number of marked levels is \(O(\sum_j\eta_j)=o(\log n)\). Thus on a set of \(g\)'s of measure at least \(3/4\), the union of deterministic and individual marks has size at most \(m=o(\log n)\). Separate by their positions; the number of such patterns among \(O(\log n)\) levels is
\(\exp(O(m\log(2+J/m)))=n^{o(1)}\). On consecutive unmarked levels, compatibility and the small centered errors give the exact real equality \(u_{j-1}=2u_j\); there is no wrap.

Write the exact real dyadic digit identity for \(\phi\): its top integer part is \(Q_J\lfloor\phi/Q_J\rfloor\), each edge \(j\) contributes the bit
\(Q_j\{v_j\}-Q_{j-1}\{v_{j-1}\}\in\{0,Q_{j-1}\}\), and the final error is \(Q_0\{v_0\}\). The top integer part takes only two values. The at most \(2m\) bits incident to a marked level may all be fixed by a further \(2^{2m}\) colors. On each remaining consecutive run \([a,b]\) of unmarked levels, telescope its bits to
\(Q_b\{v_b\}-Q_a\{v_a\}\). Replace each endpoint by its character representative plus \(u_j\) plus a bounded integer winding. The real errors cancel **exactly** as \(Q_b u_b=Q_a u_a\), and the bounded integer windings at the two endpoints can be fixed using \(\exp(O(m+1))\) further colors. Thus on each color we have at most \(O(m+1)=o(\log n)\) bounded characters, one fixed real noise and error \(<Q_0\). No expectation is spent separately at each retained edge.

If the centers \(c_j\) are used, apply (3) to \(v_j-c_j\). On consecutive deterministically good levels the same character compatibility follows: a nonzero character has mean distance bounded below absolutely from **every** fixed constant. The centered errors obey \(u_{j-1}\equiv2u_j+2c_j-c_{j-1}\) modulo one; the centered representative of the fixed constant is \(O(\eta_0)\) by averaging. At consecutive unmarked levels this equality is therefore exact over the reals after using that centered representative. The telescoped difference of weighted errors is now one fixed deterministic constant per run, absorbed into its noise. The endpoint predictors are still affine character representatives (character plus fixed center).

Finally the genuine score residues need not lie in the \(3/4\) good set by chance. For any given residue \(g\), averaging over \(h\) shows that both \(h,g+h\) are good with probability at least \(1/2\). Thus a single fixed good \(h\) works for a fixed positive fraction of the original roots. Use \(\phi(g)=\phi(g+h)-\phi(h)+D(g,h)\), with \(\phi(h)\) now fixed, and fix the good color of \(g+h\) and the genuine palette label \(D(g,h)\) at subpower cost. The retained characters have the same slopes with an extra fixed phase offset. The resulting core supplies exactly the chart from §1 with residual \(<1/100\) and is contradictory.

Condition (4) includes, for example, defects that after one common real scaling have signed binary expansions with expected digit count \(o(\log n)\). Indeed a power \(2^i\) contributes at most one to the sum of the dyadic circular distances, and triangle inequality handles signed combinations. It also permits an \(o(\log n)\) set of arbitrarily bad levels or different errors at different roots. Small cardinalities alone are not proved to force (4), nor do large cumulative scalar costs rule out multi-character structure (as §4 emphasizes).


## 6. The same genuine example can obstruct low cumulative scalar cost

For the example in §4 one can also arrange that (4) is false for **every** dyadic ladder spanning the full normalized score range, even with independently chosen centers at every level. Choose \(c>2\eta\) in that construction. For the proof first replace the two grid-uniform indices by independent continuous \(x,y\) uniform in \([0,1)\). Their carry vectors can be coupled to the original grids \(g/N,h/N\) with failure probability \(O(10^r/N)=o(1)\): at position \(j\), perturbing each real input by \(1/N\) changes the fractional input by \(O(10^j/N)\) except within that distance of a wrap, and a carry can then change only within that distance of its threshold. Each bad interval has the corresponding Haar size. Thus characteristic functions of \(D\) change by \(o(1)\) uniformly at every test frequency.

Write \(B_j\) for the carry of the two fractional tails at digit position \(j\). The sum of their independent decimal digits at that position forces \(B_j=0\) if at most eight, forces \(B_j=1\) if at least ten, and gives \(B_j=B_{j+1}\) if it is nine. The forced/not-forced flags are independent across positions, the forced values are fair and independent conditional on the flags. If both positions \(j-1,j\) are forced, the fairness bit \(B_j\) occurs in no other \(B_i\). Take either parity of \(j=1,\ldots,r\) to make the flag pairs disjoint. Conditioning on all flags, averaging the independent isolated fair bits, then averaging flags gives
\[
 \left|\mathbb E e(tD/W)\right|
   \le \prod_{j\text{ in the chosen parity}}\bigl(1-\xi+
                                \xi|\cos(\pi tA_j/W)|\bigr)+o(1),
 \qquad \xi=(9/10)^2 .
\]
Consequently if the characteristic function has modulus at least \(1/2\), then
\(\sum_{j=1}^r\|tA_j/W\|^2=O(1)\), applying both parities. For
\(1/4\le t\le n^\eta\) this has probability at most \((C_2/\sqrt r)^r\) for the independent random \(A_j\)'s, by the same integer-to-continuous coupling and mesh as in §4 and the Euclidean \(r\)-ball volume. The union bound is \(n^{\eta-c/2+o(1)}=o(1)\). Thus the coefficients can be chosen so that throughout this band
\[
       \left|\mathbb E e(tD/W)\right|<1/2,\qquad
                \inf_{b\in\mathbb R/\mathbb Z}\mathbb E\|tD/W-b\|\gg1 .
\]
The second inequality follows from \(1-\cos(2\pi u)\le 2\pi\|u\|\). Each dyadic chain ending at \(Q_J>\sup|\phi|\) and starting at a small constant spans this frequency band: indeed \(\mathbb E\phi\asymp rW\), because each displayed fractional character has order \(\gg N/10^r\). There are \(\gg_\eta\log n\) ladder levels with \(W/Q_j\) in the band. Therefore the cumulative centered mean cost is \(\gg_\eta\log n\), though the example itself has \(o(\log n)\) bounded character roles. This is an exact existence argument, not a failure of the cubic occupancy receiver.

## 7. Compressing a furnished long list of roles under sparse signed weight representations

Suppose in another model a list of genuine characters, perhaps much longer than \(\log n\), is already available:
\(\phi(g)=\sum_{i=1}^R w_i\{\chi_i(g)\}\). Let the genuine subset-sum alphabet of the \(w_i\)'s have cardinal \(K\). Suppose \(w_i=\sum_{j=1}^r v_j C_{ji}\), with integer \(C_{ji}\), \(r\le\log_2 K\), and every column of \(C\) of \(\ell^1\)-norm at most \(B\). Then (1) holds exactly, with \(r\) true characters and at most \(K(2B+3)^r\) winding colors. In particular a uniform \(B=O(1)\) suffices for \(K=n^{o(1)}\).

Here is the elementary floating argument. At a given \(g\) start with the fractional vector \(t_i=\{\chi_i(g)\}\). Preserve any row whose remaining floating coefficients have sum of absolute values \(>B\). There are strictly fewer such rows than floating variables by the column bound. Move in a nonzero real null direction of these rows, staying in the cube until a variable is integral, and iterate. Once a row ceases to be protected, its remaining possible change is at most \(B\), so the final zero-one vector \(\varepsilon\) satisfies \(\|Ct-C\varepsilon\|_\infty\le B\). The aggregate \((Ct)_j\bmod1\) is a genuine character. Since \(C\varepsilon\) is integral, the integer winding differs from \((C\varepsilon)_j\) by at most \(B+1\). The physical reading of \(C\varepsilon\) has only the original \(K\) genuine subset-sum choices. This gives the stated winding budget and no numerical approximation.

Taking the \(v_j\)'s to be any maximal dissociated sublist always gives signed representations with entries in \(\{-1,0,1\}\) and \(r\le\log_2 K\). Without column sparsity, preserving all rows until only \(r\) fractional variables remain and then rounding gives the weaker \(K(2r+3)^r\). It is still subpower when \(\log(2K)\log\log(3K)=o(\log n)\). This section assumes the long character list and its weight subset-sum alphabet; it does not manufacture characters from an arbitrary small cocycle palette.


## 8. Weighted sparse integer lifts suffice

The sparsity cost can be weighted by the actual defect law, rather than imposed separately on every entry of the palette. Suppose there is an exact lifted cocycle \(\widetilde D:G^2\to\mathbb Z^r\), with a fixed real linear score reading equal to \(D\). If
\[
                    B=\mathbb E_{g,h}\|\widetilde D(g,h)\|_1 ,
\]
then averaging gives \(V(g)=\mathbb E_h\widetilde D(g,h)\), \(\delta V=\widetilde D\), and \(\mathbb E\|V\|_1\le B\). Each coordinate of \(V\bmod\mathbb Z^r\) is a genuine character. At most \(O(B)\) are nontrivial, by summing their fixed positive mean circle norms. On a set of measure at least \(3/4\), \(\|V\|_1\le4B\) and the vector of centered integer windings has \(\ell^1\)-norm \(O(B+1)\). Its number of possibilities is at most
\[
                  2^{O(B+1)}\binom{r+O(B+1)}{O(B+1)} .
\]
Thus if \(B=o(\log n)\) and this expression is subpower, the lifted score has a suitable bounded-role decomposition on that good set. The same two-good-translates argument moves it to a large genuine score core with one extra true defect-palette label. For example \(B=O(1)\), \(r=n^{o(1)}\) suffices, as does \(B=O(r)\), \(r=o(\log n)\). This confirms the receiver can ignore extremely rare costly labels. A true weighted-sparse integral lift is still a hypothesis.


## 9. The bare prime-cube section is a general small-doubling normal form

The existence of a full cyclic section with a small true palette is not, by itself, extra cubic structure. Let \(A\subset\mathbb Z\) be **any** set of polynomial height, \(|A|=L\), with \(|kA|\le L^{1+o(1)}\) for fixed \(k\). By [the typical power projection theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md), choose \(p\asymp L^{1/3}\) with \(|A\bmod p^3|\ge L^{1-o(1)}\). Any fixed signed fold \(F\) has at most \(L^{o(1)}\) real integers in **each** residue fiber \(B\) modulo \(p^3\): distinct residue representatives in \(A\) give disjoint translates of \(B\) into \(A+F\), whose total size is \(\le L^{1+o(1)}\) by Plünnecke–Ruzsa. No global injectivity is needed.

A set of \(L^{o(1)}\) shifts \(T\), including zero, covers the full cyclic group by \((A\bmod p^3)+T\), by randomly translated copies or the elementary greedy cover. For each residue choose an actual section value \(s(g)=a+t\) with \(a\in A,t\in T\) (physical integer representatives), using \(t=0\) whenever possible. For a fixed number \(k\), any sum of \(k\) genuine defects \((s(g)+s(h)-s(g+h))/p^3\) has one of \(L^{o(1)}\) signed sums of at most \(3k\) specified tags. Once these tags are fixed, its remaining \(2kA-kA\) word is in a prescribed residue fiber, and thus has at most \(L^{o(1)}\) physical readings. Hence \(|k\mathcal D|=L^{o(1)}\). Also \(A\) is contained in \(L^{o(1)}\) true translates of the section image: compare \(a\in A\) with \(s(a\bmod p^3)\in A\) and use the same uniform fiber bound on \((A-A)\cap p^3\mathbb Z\). Conversely, positive folds of a full section with this defect condition trivially have \(|k s(G)|\le |G|\,|(k-1)\mathcal D|\), by telescoping about the group sum.

Consequently the bare prime-cube section and fixed-fold defect cardinalities are already available for general polynomial-height small-doubling sets. These facts alone do not supply the special cubic structure, the low cumulative digit cost, or the economical integral lift used in the earlier receivers.
