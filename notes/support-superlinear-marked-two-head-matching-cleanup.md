# Cleaning genuine large-prime marked octets before a late quotient test

**Scope.** This prices two actual pre-phase erasures on the complete original \(p\)-marked ledger, at the largest primary primes in the [nonzero-lag theorem](https://github.com/Su-long-ai/math/blob/c92bd5fa/checkpoints/original-squarefree-marked-lags-beyond-self.md). It gives a two-head score matching on the *same* retained terms, and keeps a late short-AP occurrence condition if one is actually supplied. It is not an upper bound for the resulting matching or for the unrestricted eighth moment.

Take a fixed integral cubic and its true alphabet \(A\subset[-M,M]\), \(|A|=n\), with \(M\) polynomial in \(n\). Pass by a fixed integral affine change to \(f(x)=x^3+\kappa x\), keeping the actual inherited raw lattice. Cubic score differences are rescaled by a fixed integer; ignore its finitely many prime divisors. Write \(L=M^{o(1)}\), \(R_4(t)=\#\{(x,y,u,v)\in A^4:f(x)+f(y)-f(u)-f(v)=t\}\), \(T=\sum_tR_4(t)^2\), and \(W=n^8/T\). Split an actual octet into its two natural complementary \(2+2\) quartets with the same genuine oriented lag \(t\). We count \(t\ne0\) and use the proper octet condition if explicitly indicated. Original phases such as \(e((t/p)\ell/q)\), and any other already-fixed complex weights of absolute value at most one on the actual terms, are unchanged.

## 1. Two true erasures, before either maximizing or reweighting

Let \(p\) range over a full prime bank of size \(P/L\), \(p\asymp P\), with \(P\) a fixed positive power of \(n\). Define these sets without looking at any numerator, angular shift, or quotient AP:

* \(X_p\) contains each raw \(x\) having a distinct actual raw point \(y\) with \(f(x)\equiv f(y)\pmod p\). For \(x\ne y,\ f(x)=f(y)\), the positive definite equation \(x^2+xy+y^2=-\kappa\) allows only \(O_f(1)\) such roots, which are included.
* \(Y_p\) contains each actual oriented chord \(e=(x,y)\) of nonzero raw gap \(h=x-y\) for which an actual distinct chord \(e'\) has the same raw gap, a **different exact cubic score**, but equal score modulo \(p\). In a fixed raw gap, all chords with the same **exact** score have at most two raw lifts: \(f(x)-f(y)=h(h^2+3(x+y)^2+4\kappa)/4\). They are not rejected just for being exact aliases. Write \(\mathcal R=\sum_{h\ne0}r_{\rm raw}(h)(r_{\rm raw}(h)-1)\), with \(r_{\rm raw}(h)=\#\{x-y=h\}\).

A nonzero integer of polynomial height names at most \(L\) of the genuine primes under consideration. Summing over the true compared pairs gives
\[
 \sum_p |X_p|\ll L(n^2+|\mathcal P|),\qquad
 \sum_p |Y_p|\ll L\mathcal R.
\]
The first contains the all-primes exact finite aliases just described. With \(\mu_p(a)=\#\{x\in A:f(x)\equiv a\bmod p\}\), the nonzero-score part of \(\sum_a\mu_p(a)^2\) has bank average \(\ll Ln^2/P\); its exact part is \(O_f(n)\). Also the bank average of \(\sum_{p\mid t,\ t\ne0}R_4(t)^2\) is at most \(LT/P\). Allowing a growing subpower factor, for almost all primes in any superlinear dyad these estimates give simultaneously
\[
 |X_p|\ll L(1+n^2/P),\quad |Y_p|\ll L\mathcal R/P,\quad
 \|\mu_p\|_2^2\ll Ln,\quad
 \sum_{\substack{p\mid t\\ t\ne0}}R_4(t)^2\ll LT/P.             \tag{1}
\]
A prime can belong to both banks of two tests only if actually named so; below the simultaneous argument uses distinct, disjoint prime banks. None of (1) asserts uniformity among the \(p\) score residues.

## 2. Same \(p\), same true octets, same phase

Fix one of the eight physical raw slots. A true \(p\)-marked quartet with its root in \(X_p\) has rejected occurrence histogram \(b^X_p(t)\), or any subhistogram from a previous mask. For one fixed bad root, the other three residues satisfying the specified signed cubic sum have \(\le n\|\mu_p\|_2^2\) true lifts: fix one of the other three actual roots and then bound the residue convolution of the last two by Cauchy. At a fixed exact integer \(t\) there are instead only \(Ln\) lifts per bad root. Indeed after one freely chosen root the last two have \(L\) lifts by the binary cubic factorization, except at zero-centered binary score; that exception permits at most three choices of the freely chosen root and then \(O(n)\) lifts. Therefore
\[
 \sum_{\substack{p\mid t\\t\ne0}} b^X_p(t)\ll Ln^2 |X_p|,
 \quad \|b^X_p\|_\infty\ll Ln |X_p|,
 \quad \|b^X_p\|_2\ll L n^{3/2}|X_p|.                        \tag{2}
\]
The \(\ell^2\) norm throughout is only on the marked, nonzero, genuine integer lag axis, not on any coarser quotient.

Fix one of the four genuine opposite-sign original chord ports instead. If it is in \(Y_p\), then after seeing this full chord the other opposite-sign chord has a specified score residue, with \(\le\|\mu_p\|_2^2\) true representatives. At fixed exact \(t\), the second exact chord score has \(L\) representations, except when it is zero. That case is excluded **on proper octets**, since the two actual signed roots would have a vanishing proper subsum. Thus for the histogram \(b^Y_p\) counting rejections on this port while keeping the companion score nonzero,
\[
 \sum_{\substack{p\mid t\\t\ne0}} b^Y_p(t)\ll Ln |Y_p|,
 \quad \|b^Y_p\|_\infty\ll L |Y_p|,
 \quad \|b^Y_p\|_2\ll L\sqrt n |Y_p|.                       \tag{3}
\]
These proofs also handle the alternative opposite-sign physical recut, using the same genuine \(t\). There are only finitely many exact physical ports. By deleting at all of them one gets all the conclusions simultaneously; there is no edge-dependent reorientation.

Compare these measures directly to their **original other quartet**. By (1)–(3), the total absolute changed matched weight, for both erasures and all fixed slots/ports, is at most
\[
  L\left[n^{3/2}(1+n^2/P)+\sqrt n\,\mathcal R/P\right]\sqrt{T/P}.       \tag{4}
\]
Indeed each rejected term has at most \(R_4(t)\) true opposite partners even with an arbitrary coupled edge mask, and \(\sum_t b_p(t)R_4(t)\) is bounded by Cauchy. This is a uniform bound for every actual numerator and every auxiliary \(q\). In particular a pre-existing positive real signed winner need not be re-chosen. Nor is \(R_4\) replaced by a model residue density.

At \(T\ge n^{5+\delta}\) and \(P=n^{2-\nu}\) with \(0<\nu<\delta\) by a fixed margin, \(\mathcal R\le n^3\) always suffices. Relative to \(T/P\), (4) costs \(\ll L n^{-(\delta-\nu)/2}\). Thus the marked \(T/(LP)\) signed winner survives both cleanings. For sparser repeated gaps the separate relative loss in (3) is \(L\mathcal R\sqrt{n/(TP)}\). After the \(X_p\) deletion the actual score residues are injective on \(A_p=A\setminus X_p\); after the \(Y_p\) deletion every \((p,h,\text{score residue})\) has at most the two literal reflected chord lifts on its retained port. These are true p-dependent physical masks, not a global prune falsely independent of the prime name.

## 2a. A single signed-injectivity deletion can replace gap pruning

Instead of \(X_p\), one can delete each actual raw root involved in an alias \(f(x)\equiv \sigma f(y)\bmod p\) with \(x\ne \sigma y\) for \(\sigma\in\{+1,-1\}\). The exact nontrivial aliases lie on \(x^2+\sigma xy+y^2=-\kappa\), so again cost only \(O_f(1)\) fixed raw roots. For odd \(p\), a nontrivial negative-sign self alias \(x=y\ne0\) is included using the nonzero integer \(2f(x)\), or its already-treated exact exception. All divisor averages and the *same* weighted deletion bound (2) hold for this enlarged \(X_p^\pm\) with only a constant change. The signed score residue is now injective on the symmetrically signed actual alphabet \(A_p\cup(-A_p)\), where this union does not add any new physical slots.

After this cleaning, two true signed binary pairs with the same signed raw sum \(h\pmod p\) and the same score sum \(v\pmod p\) are the same up to their actual signed permutation whenever \(h\ne0\). Indeed the signed raw roots \(X,Y\in A_p\cup(-A_p)\) satisfy
\[
 v=h(h^2-3XY+\kappa),
\]
so \(h,v\) give the two literal raw residues via their quadratic. Signed score-injectivity implies raw-residue injectivity on \(A_p\cup(-A_p)\), giving the true signed roots. If either \(h\) or \(v\) is zero, the two raw roots are genuine opposites in the signed coordinates, with zero exact score sum. In particular such a score-residue bin cannot contribute a nonzero \(p\)-marked lag whose two binary scores are congruent. A nonzero \(t\) between two binary sums of the same score residue cannot also have equal raw sums modulo \(p\). This rules out the equal-raw-sum slice *on these marked quartets*, not every auxiliary raw linear equation in the surrounding ten-slot method.

This covers the literal reflected ambiguity when \(h=x-y\) as a special case. Alternatively two chords of the same raw gap \(h\) have score difference \(3h(x-x')(x+x'-h)\). On the signed-clean alphabet \(p\mid h\) is impossible for a nontrivial chord, \(p\mid x-x'\) forces the same true chord, and \(p\mid x+x'-h\) forces true reflection \((x',y')=(-y,-x)\), of equal exact score. Thus in the near-\(n^2\) range one can use only the single vertex mask \(X_p^\pm\) to obtain every gap-port conclusion, with no separate deletion depending on \(\mathcal R\). The independent \(Y_p\) bound is useful if one does not want to remove those negative-score aliases, or if only the gap-port erase is in the better sparse-repeat budget at a smaller prime.

This also gives a receiver for any **supplied** menu of at most \(J\) late raw-sum residues conditioned on the complete true source pair, on \(p\), and even on the actual late AP. Its total occurrence cost is at most \(2n^2J\): the true source fixes \(v\), and each menu member gives at most two literal ordered targets. This would rule out actual \(n^4/(LP)\) late occurrence concentration for \(J<n^2/(LP)\) with power slack. The matching does not itself force such a small raw-sum menu.

## 3. Independent large primes on the very same original winners

For a fixed actual raw root \(x\) outside the finite predeleted exact aliases, the bad foreign primes \(q\) for \(x\in X_q\) arise from at most \(n\) nonzero score differences, giving \(Ln\) possible prime names. For a fixed chord \(e\) the bad foreign primes for \(e\in Y_q\) similarly number at most \(Lr_{\rm raw}(h)\le Ln\). Consequently for each fixed \(p\) and its **whole original positive \(p\)-marked term measure** (before applying the sign), averaging the removal at an independent large bank \(Q\) costs at most \(Ln/Q\) of that measure. This is an exact weighted sum over original terms followed by a divisor count; no independence between two root choices is assumed. The raw exact-alias exceptions belong to \(X_p\) already and are removed only once. Bank Markov, with subpower loss, gives the same bound for almost every pair of primes. Even if the final exact pattern also excludes \(q\mid t\), bound the deletion by the full fixed \(p\)-only nonzero measure. The argument is symmetric, and extends to a fixed finite tuple by union.

When every prime obeys its own useful range in (4), one may therefore take the **same actual** root alphabet \(A_{\mathbf p}=A\setminus\bigcup_iX_{p_i}\) on all the original signed winners (use the enlarged signed bad sets if desired), with the genuine per-port \(Y_{p_i}\) profiles also screened. Signs and all auxiliary mark exclusions are carried unchanged. One can keep the original real angular set rather than reconstructing it: on the whole circle
\[
 |F_{A_{\mathbf p}}(\theta)-F_A(\theta)|\le L\sum_i(1+n^2/P_i).
\]
If the original band amplitude is much larger than this bound, every angle in that same band retains comparable amplitude, as do the two factors on every existing high-angle pair. This does not reassign the value of the original full eighth moment to the modified alphabet. In an asymmetric choice with a cheaper primary prime, its **own** bound (4) must still be checked; foreign deletion is cheaper precisely because it is an independent prime name.

### The smaller all-amplitude winner

The [all-amplitude theorem](https://github.com/Su-long-ai/math/blob/c92bd5fa/checkpoints/original-amplitude-local-marked-variance-and-primitive-lift.md) gives a signed \(T/W\) winner, not \(T/P\). At \(P=n^\rho\) with \(\rho<2\), (4) is automatically power-smaller than this different scale only if \(\rho+\delta>8/3\) by fixed margins (for \(P=n^{2-\nu}\), \(\delta>2/3+\nu\)). Do not subtract the cleanup from an already selected all-amplitude winner in the rest of the parameter range.

One can instead repeat the original joint-positivity selection on the complementary matches **after** the static cleanup, preserving the same \(A\), the same original physical dyad and its projected angular function \(J_E\), but possibly a different winning numerator. In that theorem's primary amplitude-dependent window \(S=\|J_E\|_2^2\asymp_L T/P\); assume (4) and any foreign cleanup have removed \(o(S)\) actual matched mass. For each \(j\) set \(z_j^2\) to the true retained proper matched count at \(t=pj\), with the same even symmetry; if the phases of other edge weights are arbitrary, this uses their unsigned physical population, not an arbitrary complex multiplier. Since \((R_4(pj)-z_j)^2\le R_4(pj)^2-z_j^2\), the original \(\sum_{j\ne0}R_4(pj)|\widehat J_E(j)|\gg S\) persists for \(z\) by Cauchy. Next \(\sum_jz_j\ll Ln^4/P\) is unchanged. The original fourth-power Hölder and nonnegative Fourier matching now apply to this exact cleaned \(z\). The opposite-axis removal can still be bounded by the positive pre-foreign full stock where needed. Thus the unsigned-physical mask admits the same *new* signed \(T/W\) winner under the stated hypotheses. This does not assert preservation of an existing smaller winner or simultaneous selection for several costly arbitrary signed transforms.

## 4. The late progression, and the remaining matching

Suppose a late, possibly \(p\)-adaptive AP \(I_p\) (arbitrary integer stride and offset, at most \(H\) points) captures a positive subpower-comparable part of the natural actual nonzero occurrence stock \(n^4/P\) via \(t/p\in I_p\). That size of the unmasked occurrence stock follows from Cauchy on actual binary mod-\(p\) score sums and deletion of the exact quadruple zero \(O(Ln^2)\), as long as \(P<n^{2-\epsilon}\). Nothing here assumes that every two-head prefix has \(n^2/P\) completions.

The marked \(\ell^2\) upper in (1) first forces \(H\gg W/(LP)\) by Cauchy. At \(P=n^{2-\nu}\) the combined own-prime rejection histogram from (2)–(3) has \(\ell^2\) norm \(\ll Ln^{7/2}/P\); restricting it to a late \(H\)-label AP and using Cauchy gives deleted occurrence \(\ll L\sqrt H\, n^{7/2}/P\). Thus **if \(H<n^{1-\epsilon}\)**, the stated late AP occurrence concentration survives the same own-\(p\) cleaning with power-small relative loss. In particular the entire natural window \(H\asymp_L W/P=n^{1+\nu-\delta+o(1)}\) is eligible when \(\nu<\delta\). Do not infer this occurrence result from (4) alone. For foreign \(q\), the removed \(\ell^2\) histogram is at most the square root of its absolute rejected matched mass, because it is pointwise at most \(R_4(t)\). At a typical \((p,q)\) this gives an additional relative occurrence loss \(\ll L\sqrt{(n/Q)(HP/W)}\), also small in the natural window of comparable large banks.

Now fix any two actual heads on opposite signs of one quartet, one in each of the two plus-pair/minus-pair scores. The two remaining actual roots give a score difference in a specified mod-\(p\) class. On \(A_{\mathbf p}\) one of these two late raw roots determines the other uniquely: its required score residue is known and actual roots are score-injective. Hence the physical completions at those heads form a *partial matching*, even after the late progression gate. The same statement holds if one fixed raw head of that pair is replaced by any other fixed true root on that quartet: fixing three slots uniquely determines the fourth at this \(p\).

This exposes a limitation of the centered single-chord progression theorem. If one tries to compare two distinct accepted completions by freezing both heads and one late raw point, the difference of the two quotient lifts would indeed give a centered cubic chord. But its nonzero stock is **empty** following the same-prime injectivity cleanup. Its bound can control discarded copies, not the remaining different-edge matching. Distinct matching edges change both late raw points, so the actual difference of their cubic scores has four roots. It is not an instance of the centered two-root exponent \(2/3\). Likewise the [adaptive positive chord-dyad spectral estimate](https://github.com/Su-long-ai/math/blob/4faa9e5ff18a60bbe00b2200bde7f653e9ac0495/notes/support-original-centered-stride-two-sided-feedback.md) additionally assumes true positive coefficient dyads on those individual chords; at near-full amplitude its diagonal input \(n/(\mu V^2\tau^2)\) alone can be \(n^{2-\delta+o(1)}\) on the natural amplitude, far above the required \(n^2/P\). The two-coordinate restriction theorem of [Hughes–Wooley, Theorem 1.2](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=2) keeps equality of the *raw* linear reading alongside the cubic, not an arbitrary translated interval in the divided four-score lag; its premise is not a consequence of this matching.

What still needs an upper is the true across-edge distribution on these two-head partial matchings, or a cross-prime estimate charging their many different exact lag values. We have neither assumed a random labeling of \(K_\nu=(d-\nu)/p\) within a physical chord residue cell nor replaced the original \(t\) with a raw gap label. In particular we have not improved \(H\gtrsim W/(LP)\) by an absolute factor in the newly cleaned near-critical branch.


## Remote arithmetic validation

[GitHub Actions 48804314364, job 150050408106](https://github.com/Su-long-ai/math/actions/runs/48804314364/job/150050408106), PASS at 27ee80e90a51687b01df1e9f007f89e8ad66a832. The actual nonpure bank with \(f=x^3+2x\) tested nonzero raw repeats, 804 signed binary signatures, nonempty original late AP deletions (up to 3,846 real occurrences), and the uniform exact-lag Cauchy and crossed-phase triangle bounds. The positive proper cube octet has genuine signed-clean primes \(p=263,q=83\), same nonzero lag \(-16569\) on both actual shores, and \(q\nmid t\). A second \(p=11,q=41\) reading has actual quotient index 23 and primitive numerator 25, so the literal crossed factor is \(e(1/41)\). These are arithmetic regressions, not fixed-power asymptotic examples.
