# Remaining balanced rank-two cubic window: exact translate search and a gcd exclusion

**Unrestricted \(n^5\) remains OPEN.** This records the parameters not covered by the genuine raw-projection bound and the preceding high-tilt/far-shell theorem. The finite computations are on fixed pure/nonpure cubics and actual scores, not a random model in place of the integer equation. A negative search within sampled coefficients is not a theorem about the full parameter window.

## Necessary physical parameters

Take a fixed cubic, a genuine one-sign raw interval of span \(H\le N\) starting at true raw height \(N\), and \(m\) distinct root scores in one integer rank-two GAP with sides \(U,V\), \(W=UV\), physical steps \(b,c\), common stride \(g=\gcd(b,c)>0\), and \(K=\max(|c|/U,|b|/V)\). Use an actual narrow height shell and actual end-to-end raw span, not a containing interval padded with zero stock. Write
\[
 s=\log_W m,\quad h=\log_W H,\quad \nu=\log_W N,\quad
 \kappa=\log_W K,\quad \gamma=\log_W g,\quad
 d=\log_W |A-A|.
\]
For balanced \(U,V=W^{1/2+o(1)}\) on the critical polynomial-height shell \(N\le m^{2+o(1)}\), an alleged fixed-power excess \(s>1/3\) must satisfy, up to the usual subpower slacks,
\[
 \frac13<s\le\frac25,\qquad
 4s-1\le d\le\min(h,2s),\qquad
 h\le\nu\le 2s+o(1),\qquad
 \kappa\ge 2\nu+h-1,\quad
 \kappa-\gamma\ge 3s-1.
                                                                    \tag{1}
\]
The existing fixed-rank theorem gives \(s\le2/5\). The [true raw projected eighth bound](../checkpoints/original-cubic-eighth-raw-projection-slices.md) gives \(T_8(A)\ll Lm^4 |A-\lambda A|\) for every fixed real \(\lambda\ne0\); Cauchy on the actual four-score sum box gives \(T_8(A)\gg m^8/W\). In particular \(d\ge4s-1\), and small raw sumsets are disallowed too. The exact full score diameter is \(\asymp_f N^2H\le |b|U+|c|V\), giving the first tilt lower. The whole score box fits in a rank-one progression of step \(g\) and length \(O(1+WK/g)\), so the rank-one theorem gives the second. In particular the interesting finite cases are not the known simple mixed-radix interval model and must use genuinely primitive-high steps or nontrivial geometry.

On the interior \(h<2s\) with a fixed margin, the [real adjacent-gap high-tilt upper](support-rank-two-cubic-adjacent-gap-high-tilt-upper.md) additionally forces
\[
             \kappa\le \nu+3(h-s),
                  \qquad \nu\le 2h+1-3s .                            \tag{2}
\]
The second is also obtained from the two opposing tilt inequalities. The \(h=2s\) sparse boundary cannot be removed with the adjacent-gap argument, since its \(\sqrt H\) term may itself be \(m\). On the genuinely critical height \(\nu=2s\), the offset consequence of (2) is weaker than \(h\ge4s-1\) in (1), so do not count that offset comparison twice. The actual coefficient \(K\) restriction itself can be stronger and is observed by the search.

### Uniform common-divisor exclusion with exact arbitrary higher lifts

For the fixed depressed cubic \(X^3+\kappa_f X\) with \(\kappa_f\ne0\), the number of actual \(X\) in an interval of length \(H\) having a specified score modulo \(q\) is
\[
                      O_L(1+H/\sqrt q).                            \tag{3}
\]
For a pure cubic, or without a nonzero centered linear coefficient hypothesis, the analogous elementary worst-case bound is \(O_L(1+H/q^{1/3})\). The bounds are used only at moduli of polynomial physical height. For instance the common step \(g\) divides two distinct true score differences and so is \(O_f(M^3)\).

Here is a divided-difference proof of (3), avoiding derivative-lifting assumptions on a variable target. Fix a prime power \(p^e\). At \(p\nmid 3\kappa_f\), any residue \(X\equiv0\bmod p\) in the target is simple: the divided difference \(X^2+XY+Y^2+\kappa_f\) is a unit for two such roots, so that there is only one raw residue mod \(p^e\) on this branch. At any other raw residue \(t\bmod p\), three solutions in three distinct classes mod \(p^{\lceil e/2\rceil}\) would have second divided difference \(X_1+X_2+X_3\) divisible by \(p\), since its Lagrange formula uses three values \(f(X_i)-\mathrm{target}\) all divisible by \(p^e\) and products of two denominator differences of total valuation \(<e\). This contradicts \(3t\ne0\bmod p\). There are at most three initial raw roots mod \(p\), so at most six classes at the stated square-root stride.

For each of the finitely many primes dividing \(3\kappa_f\), choose a fixed \(B\) with \(2(B-v_p(3))>v_p(\kappa_f)\) and partition modulo \(p^B\). In a cluster \(3t\not\equiv0\bmod p^B\) the same three-value formula, at distinct classes modulo \(p^{\max(0,\lceil(e-B+1)/2\rceil)}\), gives divisibility by \(p^B\), a contradiction. In the other clusters \(X^2+XY+Y^2\) has valuation larger than \(v_p(\kappa_f)\), so the first divided difference has valuation exactly \(v_p(\kappa_f)\); all such roots within the cluster agree mod \(p^{\max(0,e-v_p(\kappa_f))}\). Refining or coarsening to one common modulus \(p^{\max(0,\lfloor e/2\rfloor-C_f)}\) thus leaves \(O_{f,p}(1)\) classes for that fixed bad prime. Combine these with the good powers by CRT; the total modulus is \(\gg_f\sqrt q\) and the number of classes is \(O_L(1)\). The original fixed nonmonic cubic is transferred by the injective affine map \(X=3a_f x+b_f\): an original congruence implies the centered congruence at the same \(q\), and the raw interval grows by only a fixed factor. No inversion mod a bad prime is required.

In the pure case use four points, the third divided difference, and \(p^{\lceil e/3\rceil}\) with the same proof: four distinct residues there would make a unit leading coefficient divisible by \(p\). A fixed nonunit leading coefficient can instead lose a fixed number of powers at its finitely many primes. All solutions to the common GAP residue are covered by these statements. Thus on a genuine \(m\gg L\) excess the remaining parameters also have
\[
  \gamma\le 2(h-s)\quad\text{for the nonpure depressed cubic},\qquad
  \gamma\le 3(h-s)\quad\text{in the pure/general cube-root bound}.    \tag{4}
\]
The rest of the obstruction is not simply a very large score content in a short raw interval.


In fact the residue description, not merely its root count, improves (4). All true roots \(A\) lie in \(O_L(1)\) classes of **one common actual modulus** \(q_*\gg_f g^{1/\rho}\), where \(\rho=2\) for nonpure and \(3\) in the general bound; for the nonmonic affine transform, difference counts in the depressed alphabet equal those in the original raw alphabet. Therefore their true \(A-A\) fits in at most \(O_L(1)\) classes of this very modulus, with true span \(O_f(H)\). Hence
\[
              |A-A|\ll L(1+H/g^{1/\rho}).
\]
Using the projected-Hua bound with the actual difference set rather than its plain diameter gives \(m^4\ll L W(1+H/g^{1/\rho})\). In the surviving excess window this improves (4) to
\[
                       \boxed{\gamma\le \rho(1+h-4s)+o(1).}        \tag{5}
\]
The improvement over the count-only inequality is \(\rho(3s-1)>0\). At the shortest allowable Hua span \(h=4s-1+o(1)\), the common physical score stride must be subpower, even in the nonpure highly ramified branches. For the sharpness of just the common-root modulus exponents, \(X^3\equiv0\bmod p^{3e}\) has the actual grid \(p^e\mid X\), and \((1+p^e t)^3-3(1+p^e t)\equiv-2\bmod p^{2e}\) has the actual grid \(X\equiv1\bmod p^e\). These grids themselves have small raw differences and do not give a rank-two cubic eighth excess.


### A second integer constraint: the true affine lattice index

For genuinely noncollinear \(E\), let \(\Lambda=\langle E-e_0\rangle_{\mathbb Z}\) for one true anchor \(e_0\). Its index \(\Delta>0\) in \(\mathbb Z^2\) is the gcd of the actual \(2\times2\) minors. This is the rotated/sheared **joint** analogue of a simultaneous two-axis divisibility condition, not the common score stride \(g\). The actual coordinates can be re-encoded in a rank-two box of volume \(O(W/\Delta)\) while preserving the exact integer cubic score equation.

Indeed, dilate the axes by \(1/U,1/V\) and let \(v_1\) be a shortest nonzero vector of the resulting lattice \(\Lambda'\), of length \(r\). This vector is lattice-primitive; lift the positive generator of the perpendicular projected one-dimensional lattice to a basis vector \(v_2\), adjusting along \(v_1\) so its parallel component has magnitude at most \(r/2\). Its perpendicular height is \(z=\det\Lambda'/r\). Shortness gives \(z\ge\sqrt3\,r/2\), and the existence of two independent actual difference vectors of norm at most \(\sqrt2\) gives \(z,r\le\sqrt2\). Every actual normalized point relative to \(e_0\) has norm at most \(\sqrt2\), so its integer \(v_2\)-coordinate is \(O(1/z)\); its integer \(v_1\)-coordinate is \(O(1/r+1/z)=O(1/r)\). Scale back to the original integral lattice basis. The new physical score generators are simply \((b,c)\) applied to those two actual integer basis vectors, and its coordinate volume is \(O(1/(rz))=O(W/\Delta)\). Applying the uniform rank-two theorem gives the necessary constraint
\[
              \Delta\ll L W/m^{5/2};
\quad\text{in particular}\quad
              \log_W\Delta\le 1-\tfrac52s+o(1).
\]
Thus a genuine \(s=1/3+\epsilon\) excess cannot concentrate in one affine sublattice of index above \(W^{1/6-5\epsilon/2+o(1)}\). No large-index statement is claimed if only the two separate marginal coordinate sets seem sparse. The search reports the true shared index alongside the raw and score gcds.


Both this modulus bound and the rank-one span restriction may use the **actual** common score divisor \(g_0=\gcd_{x\in A}(f(x)-f(x_0))\), even when \(g_0>g\). If \(\gamma_0=\log_W g_0\), the stronger actual conditions are
\[
            \gamma_0\le\rho(1+h-4s)+o(1),\qquad
            \kappa-\gamma_0\ge3s-1-o(1).
\]
For noncollinear coordinates this content also satisfies \(g_0/g\mid\Delta\): the primitive integer score map \((b/g,c/g):\mathbb Z^2\to\mathbb Z\) is onto and its image on the actual difference lattice is \((g_0/g)\mathbb Z\); that lattice contains \(\Delta\mathbb Z^2\). This is an exact relation between the observed constraints, not a reason to multiply their theoretical gains as if independent.

## Exact maximization over translations of a fixed integer coefficient pair

After a reflection/swap for square boxes assume positive primitive \(b',c'\), \(b'\le c'\), original \(b=gb',c=gc'\), and \(c'>U\). For each residue \(r\) of the actual scores mod \(g\), write \(F_x=(f(x)-r)/g\) on that genuine group. For fixed primitive \(b',c'\) each \(x\) gives integer digits
\[
 r_x\equiv (b')^{-1}F_x\bmod c',\quad 0\le r_x<c',\qquad
 y_x=(F_x-b' r_x)/c' .
\]
If \(a=r+g(b'l+c'k)\), membership in the actual GAP is equivalent to finding the circular representative \(r_x+c'\epsilon\in[l,l+U)\) and requiring \(y_x-b'\epsilon\in[k,k+V)\). Thus finding the best \(a\) is an exact integer rectangle maximum on actual digits, with a single lifted copy at the horizontal wrap. It suffices to start each horizontal or vertical window at an observed digit: shift its left edge to the first point retained. The runner uses a sweep and a range-add maximum tree for the vertical intervals. When a candidate is discarded by the horizontal marginal count, that count is a certified upper on all its translates, not a sampling heuristic. Five small cases with nonprimitive score steps and signed nonpure inputs were checked against brute enumeration of the integer translate histogram.

The first scan proposed coefficients by genuine three/four raw-anchor score determinants, true score differences, a short-direction Bézout constraint, and prime-power/modular seeds. The proposals are sampled, but the translate stage is exact on each. It is useful to distinguish a high true occupancy from four related seed anchors, and to measure actual raw span, both raw sum and difference support, several affine projection supports, actual additive energy of the raw roots, coordinate straight-line occupancy, and exact cubic eighth energy above its finite permutation diagonal. In particular a small count with no eight distinct roots is not a genuine private-octet excess even if the uncentered finite eighth/m^5 normalization happens to exceed one.

The companion *complete small-domain* job chooses four small box widths, a fixed finite list of \(g\)'s and an explicitly logged interval for the largest reduced generator \(c'\). It enumerates all true raw triples and all possible relative \(u\) digits using the minimal-\(u\) anchor. For any noncollinear occupied coordinate triple, with true reduced score differences \(d_1,d_2\), Cramer's rule gives
\[
 0\ne d_1\Delta u_2-d_2\Delta u_1
        = c'\big(\Delta v_1\Delta u_2-\Delta v_2\Delta u_1\big).
\]
Enumerating every possible bounded determinant divisor, solving both congruences for \(b'\), and checking the actual compatible vertical digit span therefore covers **every** coefficient pair in the logged domain which can have a noncollinear coordinate triple. Then apply the exact translate sweep. The resulting maximum is consequently an upper on all genuine noncollinear boxes in these finite windows; collinear support is a separate rank-one pattern. One maximizing witness per candidate-residue group is recorded, not all tied witnesses.

## First targeted scan

[GitHub Actions 48566489226](https://github.com/Su-long-ai/math/actions/runs/48566489226) passed on [251cbb8c55a03a6d1da422f724cb8295014f3a7ccc722f61f9265dc](https://github.com/Su-long-ai/math/tree/251cbb8c55a03a6d1da422f724cb8295014f3a7ccc722f61f9265dc). It covered 32 planned shells, 24,765 distinct proposed coefficient pairs (within their individual shell), 99,092 candidate-residue groups, and 4,417,840 actual digit lifts. Square side lengths ranged from 16 to 352, with \(x^3\) and \(x^3-7x\). Its maximum exact occupancy was five; the best observed \(m/W^{1/3}\) was \(4/16^{2/3}\simeq0.630\). For sides at least 112 the best was \(5/112^{2/3}\simeq0.215\). The latter has 19 actual signed raw difference labels among five roots over span 60, with no three on one coordinate line. Thus the returned witnesses are genuinely two-dimensional sparse finite configurations but not close to a power excess. This is a negative diagnostic for these coefficient proposals, not an upper bound for the unsearched coefficients.


## Complete finite small-domain results

[GitHub Actions 48567811338](https://github.com/Su-long-ai/math/actions/runs/48567811338) passed on [3eb637150a890c711bf1234fea60cabb3f4803db](https://github.com/Su-long-ai/math/tree/3eb637150a890c711bf1234fea60cabb3f4803db); the same results were reproduced with a divisor sieve in [48568180967](https://github.com/Su-long-ai/math/actions/runs/48568180967). The complete job covered six stated shell/polynomial domains, \(U=V=8,12,16\), \(f=x^3,x^3-7x\), \(g\in\{1,2,3,7,9\}\), with the inclusive \(c'\)-interval explicitly printed for every case. It derived 11,791,510 distinct coefficient pairs having a real noncollinear witness triple within those domains. In addition to the exact translate sweep a rigorously counted triple gate can skip a coefficient: any \(j\)-point noncollinear set contains at least \(\binom{j-1}{2}\) noncollinear triples. To see this, start from one noncollinear triple, and each next point sees at least two directions among previous points; cross-direction pairs number at least the number of previous points minus one. Each such triangle generates at least one exact witness vote for its coefficient pair. Overcounting votes across anchors, residues, and multiple candidate placements is harmless for this straight upper. Thus failed-candidate pruning is not a randomized occupancy test.

| Square side | Actual pure maximum | Actual nonpure maximum | Best \(m/W^{1/3}\) |
|---:|---:|---:|---:|
| 8 | 4 | 5 | 1.250 |
| 12 | 5 | 5 | 0.954 |
| 16 | 5 | 5 | 0.787 |

At the smallest nonpure scale, an actual point above the constant-free \(W^{1/3}\) normalization is
\[
 A=\{17,18,23,26,27\},\qquad
 f(x)=x^3-7x,\quad a=-594,\quad b=898,\quad c=2100 .
\]
The real coordinate rows are \((6,0),(0,3),(0,6),(6,6),(6,7)\) in the \(8\times8\) box. This is not an asymptotic violation. Its occupied index is \(\Delta=6\), and actual score content is \(g_0=12\) versus original step content \(g=2\); the two vertical lines are exposed by dividing the first coordinate by six. Raw span \(H=10\) is only twice the root count. Its exact \(T_4=45\) is diagonal, and \(T_8=8685=7885+800\), with **no** eight distinct roots. There are real repeated-root identities, e.g. \(2f(23)+f(17)=2f(18)+f(26)\) and \(f(23)+3f(26)=f(18)+3f(27)\), but not the target private population. Thus this finite point is consistent with the independent lattice and raw-content mechanisms rather than evidence of an unrestricted power excess.

At side 12 the pure five-root \(\{30,32,38,39,43\}\) maximizing box has primitive joint occupied lattice (\(\Delta=1\)), yet both that pure witness and the nonpure five-root witness \(\{27,28,29,39,42\}\) have \(T_8=7885\) exactly equal to the permutation baseline. The side 16 witnesses are more dispersed and also have only the permutation baseline. The larger proposed-coefficient scan's leading five-root example at side 112 also has only that baseline. These are honest diagnostics for the stated small domains and examined large coefficient proposals; neither procedure certifies absence of a higher-scale true coupled excess.

The same Actions check enumerates the actual centered-square/cube residue cosets on 396 pure, \(\kappa_f=-3\), or \(\kappa_f=-7\) test rows. In particular \(X^3\equiv0\bmod3125\) has 125 true residues in one class mod 25, and \(X^3-3X\equiv623\bmod625\) has 26 true residues in two classes mod 25, testing both natural root-stride scales in (3). These finite checks are independent of the high-moment conjecture.


[The tied-translate census, Actions 48568409991](https://github.com/Su-long-ai/math/actions/runs/48568409991), passed on [b971725f242437ab5ee11e2d5296bdd02ce58dd5](https://github.com/Su-long-ai/math/tree/b971725f242437ab5ee11e2d5296bdd02ce58dd5). In the only domain with maximum above \(W^{1/3}\), the nonpure \(8\times8\) box, it sweeps every canonical translate retaining at least five actual scores for every coefficient pair with at least six genuine triple votes. Up to the positive sorted-generator convention, there are **three** actual rank-two representations, all from the **one** raw set \(\{17,18,23,26,27\}\). Their occupied indices are 4 or 6, none is primitive, and the observed raw projection minimum is 14. All give the same exact \(T_8=8685\) and no eight-root private tuple. This excludes a separate primitive or dispersed tied candidate **in that finite domain**, not for other scales.
