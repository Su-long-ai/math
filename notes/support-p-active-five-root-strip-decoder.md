# Original p-active CRT strip: five-root recovery, not a free copy of the carrier

This isolates a genuine positive fifth-scale branch of the [C08 synchronized p/q divisor grid](https://github.com/Su-long-ai/math/blob/research/c08-closure-verifier/checkpoints/c08-eight-divisor-pq-support-grid.md). The starting quartet is an **actual outer record of that score strip**, not an arbitrary CP20 center and not the old chord row \(g\). The predicate must be supplied by the true strip; no condition on the whole generic positive scalar support is inferred.

## 1. Which integers are read from the first four actual roots

Write the fixed cubic \(P(X)=aX^3+bX^2+cX+d\) with \(a\ne0\), and use
\[
 X_{\rm dep}=3aX+b,\qquad
 \kappa=9ac-3b^2,\qquad
 \delta=2b^3-9abc+27a^2d .
\]
Then \(27a^2 P(X)=X_{\rm dep}^3+\kappa X_{\rm dep}+\delta\). For a true pair with exact score \(T\) define the original linear integer
\[
 \Lambda(T)=27a^2T-2\delta
 =(X_{\rm dep}+Y_{\rm dep})
   (X_{\rm dep}^2-X_{\rm dep}Y_{\rm dep}+Y_{\rm dep}^2+\kappa).
 \tag{1}
\]
This is the same conserved score affine form used by the depressed pair-sum divisor codes; only \(D\mid\Lambda(T)\) is needed.

The first exposed true quartet \(r=(x,w;y,z)\) reads independently
\[
      S=P(x)+P(w),\quad S-h=P(y)+P(z),\quad h\ne0 .
\]
Both are **literal pair sums**, and the exact signed scalar level is \(h\). In a frozen two-p-row strip as in the C08 checkpoint, the upper/lower exact scores of every record are \(S+u,S+u-h\) for some actual integer \(u\) with \(p\mid u\). The prime \(q\) divides \(h\), while \(p\nmid h\). Good primes do not divide \(27a^2\).

Suppose any actual row in this supplied strip uses an upper or lower divisor \(D_{u,\epsilon}\) with \(p\mid D_{u,\epsilon}\). From (1) and \(p\mid u\),
\[
          p\mid\Lambda(S+u-\epsilon h)
          \quad\Longrightarrow\quad p\mid\Lambda(S-\epsilon h),
          \qquad \epsilon=0\ \text{or }1 .                              \tag{2}
\]
Thus the same first four true roots read a nonzero polynomial-height integer carrying \(p\); no actual \(u\), witness row or frozen chart must be guessed to reconstruct it. In fact the conclusion applies to the larger *score-active* branch whenever \(p\) divides either \(\Lambda(S)\), \(\Lambda(S-h)\), including a p-unit displayed divisor whose complementary factor in (1) carries \(p\). It does not establish that either factor generally carries \(p\).

The local live assumptions require only the real q-injective mask and the genuine score strip. If one also imposes full **signed** raw injectivity at \(p\), then an actual \(p\)-divisible depressed sum itself forces opposite residues within that pair, hence such a displayed-divisor branch is already empty under that stronger p-mask. No such signed p-injectivity is silently assumed to make (2) useful.

## 2. Five roots read the second record on this genuine branch

Now expose one true positive root \(a'\) of a second same-\(h\) quartet \(r'=(a',w';b',c')\) **on those same two p-score rows**. Since its true upper score is congruent to \(S\) modulo the supplied \(p\),
\[
                        P(w')\equiv S-P(a')\pmod p .
\]
The unknown slot is the *other positive root* \(w'\), not an undisplayed negative or a selected outer gap. There are at most three residue classes because the leading cubic coefficient is a unit. Therefore there are \(O(1+M/p)\) actual physical choices in the height interval. This is \(O(1)\) at the critical \(M\asymp n^2\asymp p\), independently of p-score injectivity; it is also \(O(1)\) at any height if the actual root dictionary is already p-raw-injective.

Now the opposite exact score is the **sum**
\[
                       P(b')+P(c')=P(a')+P(w')-h=C',
\]
not the difference of the negative pair. For \(\Lambda(C')\ne0\), formula (1) gives divisor-many depressed sums \(X_{\rm dep}+Y_{\rm dep}\); each fixed sum and quadratic factor determines at most two roots. If \(\Lambda(C')=0\), the opposite-sum component is forbidden by the genuine signed q-clean mask in depressed coordinates. The alternative definite factor \(X_{\rm dep}^2-X_{\rm dep}Y_{\rm dep}+Y_{\rm dep}^2+\kappa=0\) has only \(O_P(1)\) integer solutions (and in the macro one-sign positive tail it is empty). Thus there is no hidden use of a nonzero **difference** bound at this step. If the setup lacks depressed signed cleanliness and allows signed real roots on the opposite-sum component, that case must be separately paid; it is not a divisor fibre.

Combining (2), the genuine native \(q\mid h\), and the original actual upper-shift relation yields at most \(O(M^\varepsilon(1+M/p))\) possible second real rows above these five literal root roles, including the applicable original prime choices. The raw moment pair of the second quartet can simply be computed from these candidates. The label \(p\) was reconstructed from a true arithmetic incidence rather than inferred from a quotient phase. Any further requirement that pins down the corresponding original \(p\)- or \(q\)-edge only deletes candidates.

If \(\Lambda(S-\epsilon h)=0\) exactly for the first row, handle that first pair separately, rather than applying a divisor bound to zero. On the clean mask the opposite-sum case is forbidden, and the definite quadratic case has \(O_P(1)\) root pairs. Thus there are \(O_P(n^2)\) possible first quartets with this exceptional pair. At a fixed exact nonzero \(h\), the usual binary-score estimate after exposing the second upper pair bounds second quartets by \(O(M^\varepsilon n^2)\); their exceptional lower-score case is handled as above. Their nonzero actual upper jump (distinct q-columns) and exact \(h\) attach \(p,q\) at divisor cost. This exceptional old pair corpus is \(O(M^\varepsilon n^4)\) before any later normalization. If an exact upper jump is zero instead, both exact pair scores are already fixed and the binary bounds apply directly; the distinct-column synchronized strip itself excludes that case.

## 3. Exact scope and projection price

Count the **set of projected true ordered record pairs** for which an active strip witness exists and the two displayed records lie in its same upper/lower p-score rows. Fix any witness and project to these displayed original roots and their actual marks; membership in the projected set already implies (2). No witness is counted as an extra copy of a pair. Exposing the usual five roots now gives \(O(M^\varepsilon n^5)\) actual projected original pair atoms at critical height. Their exact positive reciprocal weight can be kept, and is in particular at most its ordinary unit-count majorant. This is a valid branch deletion in an original pair counting proof **if the active p-score-grid condition on those original pairs is actually supplied**.

The eight-divisor grid is itself a later frozen-strip carrier with one exact pair on each selected (p-row,q-column). It does not say that arbitrary original CP20 outer leaves have equal p-positive-pair score, that the center is in their same two score rows, or that a conditioned lift witnesses an arbitrary positive pair in the original lower. Also a small projected pair set is not an upper for the number or reciprocal-weight mass of arbitrary synchronized rectangles or polarized walk preimages. In one already frozen strip, with two corners fixed, an ordered four-corner score parallelogram may still have \(O(K)\) choices of a further column (then the fourth score fixes its frozen record), plus any outer centers/paths not fixed by this projection. No free \(M^{o(1)}\) copy bound is asserted. If only counting outer four-record active parallelograms directly, expose the first quartet and a positive root from each of two adjacent records, reconstruct those records as above, then the fourth exact upper score is their parallelogram combination and both of its true pair scores are fixed. This gives the distinct outer-rectangle bound \(O(M^\varepsilon n^6)\), still not the original \(n^5\) pair bound for arbitrary later weights.

The generic p-*score*-unit strip with both \(\Lambda(S)\) and \(\Lambda(S-h)\) p-units is unaffected. Neither this criterion nor the old unique active-horizontal-role rule forces p-activity in the live global scalar supplier.

[Exact positive strip replay](../experiments/verify_support_p_active_five_root_strip.js) finds literal two-row p-active examples with pure cubes, separate p/q marks and a q signed-clean dictionary. At \(p=1019,q=29,M=1050\), the recorded first row reads \(27S=28316847321\), the second exposed positive root \(6\) reads \(w'=1013\), and the exact lower **sum** leaves the unique ordered-sorted pair \((20,208)\). These are two actual score-strip records, not a claim of a completed four-corner support. As expected their active upper pair is not signed-injective at \(p\) itself.
