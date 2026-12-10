# First-power prime quotients: unpruned energy, and an original-octet price for the discarded pairs

**The unrestricted eighth moment is open.** Let \(f\) be a fixed integral cubic, \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and write \(F,T,r_d,Z\) as in the [prime-square note](original-cubic-intensity-prime-square-bessel.md); \(L=M^{o(1)}\). Take any bank of ordinary primes \(p\in[P,2P]\) and, for \(s\ne0\), form the **first-power** true quotient multiplicity \(a_s=\sum_p r_{ps}\), without any same-residue restriction. Then
\[
          \sum_{s\ne0} a_s^2\le L(n^2+nP). \tag{1}
\]
In particular for the union of all primes \(p\le n\), \(\sum_s(\sum_{p\le n}r_{ps})^2\le Ln^2\). The same upper pays the **total** of all distinct-prime off-diagonal inner products \(\langle Z(p\cdot),Z(q\cdot)\rangle\), not each inner product separately.

**Proof of (1).** Work in the usual fixed depressed integral chart \(u=3a x+b,\ g(u)=u^3+\kappa u\), scaling \(s\) by the fixed nonzero factor \(27a^2\). For \(B\ge1\), the [true one-chord divisor/square-congruence theorem](https://github.com/Su-long-ai/math/blob/92311df9b01ae1110825080c9fc842b51a4e2159/notes/support-native-one-chord-quotient-core-veto.md) deletes at most \(L n(1+P/B)\) marked pairs and retains at most \(L(1+B)\) at any one \(s\), over the whole bank. Its proof includes both \(p\mid u-v\) and the different-raw-residue arm \(p\mid u^2+uv+v^2+\kappa\), with no prime-inertness hypothesis. Note also \(\sum_s a_s\le Ln^2\), by prime divisors of genuine nonzero differences, and \(\sup_s a_s\le LP\) since each \(r_{ps}\le L\). Fix a common divisor-loss constant \(L_0\ge1\) for these estimates. The bins with \(a_s\le 8L_0\) contribute \(Ln^2\) to the squared norm. In a dyad \(D\le a_s<2D\) above it take \(B=D/(4L_0)\). At least half of its mass is among the deleted records. Its square mass is therefore at most \(L(nD+nP)\le LnP\). Sum the logarithmically many live dyads, absorbing divisor losses into \(L\). To collect all primes below \(n\), sum the dyadic vectors via the \(\ell^2\) triangle inequality and absorb the logarithm. Distinct primes satisfy \(p d=q d'\) iff \(d=q s,\ d'=p s\); the equal-prime Gram diagonal is the original nonzero fourth-energy and is not obtained by setting \(p=q\) in this collision formula.

**Unpruned eight-root use at ordinary prime multipliers.** For \(K\ge4\) distinct primes in one bank and \(D=\prod_{i=1}^4p_i\), the [exact reciprocal expansion](original-cubic-intensity-prime-square-bessel.md) now works with \(D/p_i\), not \(D/p_i^2\):
\[
 \sum_{p_1,\ldots,p_4\ \mathrm{distinct}}\int
     \prod_{i=1}^4 |F((D/p_i)\theta)|^2
 \ \le\ L\{K^4n^4+(K^2n^2+Kn^3+n^4)(n^2+nP)\}. \tag{2}
\]
Indeed the four-, three-, and two-nonzero-leg contributions are respectively at most \(\|a\|_1^2\|a\|_2^2,\ O(Kn)\|a\|_1\|a\|_2^2,\ O(K^2n^2)\|a\|_2^2\). Within \(p\le n\) the same bound uses \(n^2\) in place of \(n^2+nP\), even when the primes need not be in one dyad. These are true rescaled octets: no high-weight *lower* for all four simultaneous reciprocal dilates is assumed.

**The bad marked chords are inexpensive on the original octets themselves, even at superlinear \(P\).** For any \(B\ge1\) the deletion in the quoted theorem can be made so that the total number of *original undilated ordered octets with one designated actual nonzero chord carrying a deleted mark* is
\[
              \ll L\{n(1+P/B)^{1/4}T^{3/4}+T^{7/8}\}. \tag{3}
\]
This counts with the true octet multiplicity; an additional sum over all compatible prime marks costs at most \(L\) since the designated nonzero chord is fixed in each octet. The assertion is not relative to some much smaller marked subpopulation.

Here is the genuine arithmetic-to-moment transfer. On a raw height dyad \(X\) with \(\max(|u|,|v|)\asymp X\), every deleted chord from the different-residue arm either has a bounded exceptional endpoint or admits a positive integer \(d_0\) satisfying
\[
      d_0\gg_f BX/P,\qquad d_0\mid (u^2+\kappa),\quad d_0\mid u+v,\quad d_0\mid(v^2+\kappa).
\]
These are consequences of the square congruence in the cited proof; in particular the last follows from \(v\equiv-u\pmod{d_0}\). Discard at most \(O_f(1)\) exceptional raw endpoints (including actual zeros of \(u^2+\kappa\)) separately. All octets containing one cost \(O_f(T^{7/8})\) by integrating seven other factors and Hölder. For each \(X,d_0\) and residue \(b\bmod d_0\) with \(b^2+\kappa\equiv0\), form the actual alphabet \(E_b\) in \([-2X,2X]\) and this residue, excluding the exceptional endpoints. Its progression **index length** is at most \(H=O_f(1+P/B)\). Its mirror is \(E_{-b}\). We do not bound the total number of root residues for a modulus: rather each fixed raw input belongs to at most \(L\) of these indexed alphabets, by actual nonzero divisors of \(u^2+\kappa\) and dyadic heights. Thus \(\sum_{X,d_0,b}|E_b|\le Ln\), including the mirrored collection. Every designated deleted pair is captured by one of these actual class pairs.

The [undilated raw-slice inequality](original-cubic-eighth-raw-projection-slices.md) gives \(T_8(E_b)\le L H |E_b|^4\), since its raw difference set has size \(O(H)\), regardless of the size of \(d_0\) or of any large common scale. With the other six original roots unrestricted, positivity in the integer expansion and Hölder price all pairs by
\[
 \sum_{X,d_0,b}\int |F|^6 |F_{E_b}|\,|F_{E_{-b}}|
 \ \le\ T^{3/4}\sum_{X,d_0,b} T_8(E_b)^{1/8}T_8(E_{-b})^{1/8}
 \ \le\ L T^{3/4} H^{1/4} n .
\]
This proves (3); fixed affine changes do not replace the original roots or create additional records.

In particular, if \(T\ge n^{5+\delta}\), \(M=n^{O(1)}\), \(P=n^{1+\beta}\) with \(0<\beta<\delta\), taking \(B=1\) deletes at most \(n^{-(\delta-\beta)/4+o(1)}T+O(LT^{7/8})\) of the original marked octets. On the survivors every fixed true quotient \(s\) names only \(L\) possible \((p,x,y)\) across the whole bank. A union over the bounded number of directed positive-minus-negative chord slots is harmless. A prior claim of large supply for some native \(p\mid t\), where \(t\) is the *four-root* lag, does **not** assert \(p\mid f(x)-f(y)\) in one constituent binary chord. Nor does an error \(o(T)\) automatically bound a signed population of size \(T/P\) for a prescribed prime. Transferring such a lower on the same marked records, or bounding the genuinely four-root quotient instead, remains an open interface.

**Independent receipts and native scope.** [Exact GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48563428409/job/149211612062) verifies 13,008 actually enumerated distinct-prime linear collisions (including 2,316 pure-cubic ones), with the same-prime quotient square explicitly subtracted; [immutable supporting program](https://github.com/Su-long-ai/math/blob/b2f99b920bb093dfba2d6ac7917dc90920c1320c/experiments/support_native_one_chord_quotient_core.js). The marked raw-class Hölder argument was independently checked including the finite integer zeros. On an old **signed-score-injective** prime palette, the actual private binary chords individually have \(p\)-unit nonzero scores; they cannot automatically be substituted for the four-root lag divisible by that very \(p\). The [fixed first-block \(D,K\), shallow valuation and genuinely live phase family](https://github.com/Su-long-ai/math/blob/3391f721f758f565f82f1420abad6c9d3037661d/notes/support-original-native-DK-wide-private-family.md) likewise explains why the peer's valid fixed-\((D,K)\) divisor estimate is not a global supply of short residue menus.
