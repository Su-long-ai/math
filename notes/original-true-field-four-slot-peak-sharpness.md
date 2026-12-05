# The four-slot peak already saturates its conditional scale on genuine cubic residue levels

**No-go, not a counterexample over the integers.** At the literal pure level \(t=126\), take all physical residue rows
\[
 X(\mathbf F_q)=\{(x,y,u,v):x^3-y^3-u^3+v^3=126\}
\]
at large primes, with the actual four-source-recut observation map \(\mathcal H(E,F)\), its common unit chart, and two **physical existential** unary masks (there is a field partner realizing the forecasts). The same fourfold centered lower as in [the original measure](https://github.com/Su-long-ai/math/blob/2d777f885fc594967f20807523b17ba0f2d9c482/notes/original-bilateral-full-support-fourier.md) has natural conditional size \(q^{-2}\), not \(o(q^{-2})\). No fictitious independent residues, invented phases, or arbitrary pair weights are needed to saturate it.

More precisely, for every sufficiently large prime there are \(\gg q^4\) regular forecasts \(h\in(\mathbf F_q^\times)^4\) with
\[
 J_4(h)\asymp q^2,\qquad S_{q,h}(0)\asymp q^4,\qquad
 C_{q,h}:=q^{-4}\!\!\sum_{\xi_i\ne0\ (1\le i\le4)}
       \operatorname{Re}[e_q(-\xi\cdot h)S_{q,h}(\xi)]
       = J_4(h)+O(q^{3/2}).
\]
Here \(S_{q,h}(0)\) and every Fourier sum use the same full product of the viable two shores, restricted only by the common chart, not by already matching the observations. In particular those forecasts give \(C_{q,h}/S_{q,h}(0)\asymp q^{-2}\) and at least one genuinely full-support mode of normalized size \(\gg q^{-2}\). This is sharpness of the **scale forced by that lower**, not a uniform upper on individual modes.

## Actual map and fibres

The projective closure of \(X\) is a smooth diagonal cubic threefold over characteristic zero and all sufficiently large primes; it is geometrically integral. The product has dimension six. Use the source good gates from the leave-one-out result and nonzero native target gaps and all actual denominators and numerators. The [literal \(q=101\) rank certificate](https://github.com/Su-long-ai/math/blob/cc01e97faa4a80ef46c28eca9163ceafe92e037e/notes/original-bilateral-four-root-prime-gcd.md) at the rational raw pair \((19,21;6,14),(97,45;99,53)\) proves that on this **fixed exact level** the four observations are dominant and separable; the derivative at each individual shore also has rank three. Indeed the four-minor reduces to 69 and the two three-minors to 23 and 11. Intersecting the corresponding nonempty dense opens removes at most \(O(q^5)\) pairs. On the open of the two nonvanishing shore minors, a fixed \(F,h\) or \(E,h\) has at most a uniform constant of partners on this open: rank three gives dimension zero in that shore and bounded-degree intersection gives the uniform bound. No birationality is assumed.

A nonempty open of forecast space has all full live fibres of dimension at most two, by generic fibre dimension, after excluding finitely many primes. The preimage of the deleted proper forecast set is proper in the integral sixfold, so costs \(O(q^5)\) pairs. These uniform statements also follow by clearing the finitely many coefficients in a characteristic-zero elimination stratification. By [Lang–Weil, in the finite-type uniform form, Theorem 7.7.1](https://math.mit.edu/~poonen/papers/Qpoints.pdf), there are \(q^6+O(q^{11/2})\) pairs on the open sixfold, and at most \(Cq^2\) points on each regular two-dimensional fibre. Reverse averaging therefore gives a positive proportion of all \(h\)'s with \(\gg q^2\) full genuine hits **already on the open of both shore minors**. This does not assume that every rational forecast fibre is nonempty, geometrically irreducible, or split. The upper \(J_4\ll q^2\) is on the entire regular fibre, not only on its smooth part.

## The common-live product is genuinely four-dimensional

The two physical unary masks retain the images of the genuine field full-hit pairs in their respective shores; for each regular \(h\) these masks have size \(O(q^2)\), by projection of the full fibre. They need not form complete bipartite marked edges. Among the positive-stock forecasts found above, a single geometric two-dimensional component \(Z\) of the clean pair fibre carries \(\gg q^2\) hits (uniformly bounded number of components). It can be chosen Frobenius-stable: a non-stable geometric component's rational points are on its proper intersection with its conjugate, contributing \(O(q)\). The two projection closures \(Y_+,Y_-\) of this component are geometrically integral and two-dimensional by the bounded-degree shore maps; there are \(\gg q^2\) actual viable rows in each projection. All common-live factors are simultaneously nonzero at one of the hits on \(Z\), so **none vanishes identically** on the geometrically integral \(Y_+\times Y_-\). The number of dead pairs there is \(O(q^3)\). Thus the true Cartesian product of the two projected viable *field point sets* has \(\gg q^4\) live edges, giving the lower for \(S(0)\). We do not assume independent empirical distributions of the observations.

## After product centering

Let \(J_I\) use these same masks and common chart, imposing just the observations in \(I\). For uniform \(h\) and \(I\subsetneq[4]\), the specified coordinates cost \(q^{-|I|}\) on each actual source/target pair. Freeze the other forecasts except any one omitted coordinate; the [physical complement-pole receiver](https://github.com/Su-long-ai/math/blob/b3cdaa6783f193bb0c5cedcd06c0eaf52621df75/notes/support-native-recut-bilinear-residue-decoder.md) bounds the number of possible remaining values consistent with the source's entire unary mask by four. Hence
\[
 \mathbf E_h\sum_{I\subsetneq[4]}q^{-(4-|I|)}J_I \ll q.
\]
With probability \(1-O(q^{-1/2})\) the entire absolute proper-term sum is at most \(q^{3/2}\). Intersect with the previous positive-density forecasts and expand the product \(\prod_i(1_{\mathcal H_i=h_i}-q^{-1})\). This proves the estimate with its positive sign and original four actual recuts. We assert this explicit sharpness for full-coordinate-support centering, not for every imaginable extra frequency filter.

One can take a **single** polynomial-height integer forecast over a whole bank \(q\asymp Q\), attaining the same saturation at a positive fraction of its primes: independent coordinates drawn from a sufficiently long integer grid give positive mean fraction of good primes by the individual result, whence positive probability of a fixed positive fraction. This requires no independence across primes. The probability of the original legality failures (an integer row's unary polynomial vanishes exactly, or two forecast integers coincide) is \(o(1)\) by the same polynomial-height grid avoidance; thus legality may be required simultaneously. This bank statement concerns the complete field rows at each prime, not a simultaneous integer lift.

[Exact small-prime enumeration of physical four-root rows](https://github.com/Su-long-ai/math/blob/ff69cb13fe224e853b2be7d0b67197317880027a/experiments/original-full-level-fourier-geometric-baseline.js) checks the signs, both observed masks and the surviving live cross pairs; at \(q=17\) one forecast has 16 and 48 viable rows, 306 live cross pairs, 48 four-hits and fourfold-centered mass 37.664. These small constants are not used to prove the asymptotic. The correct next upper must use arithmetic of one and the same small integer support, weights, prime sharing across such integer records, or center against the *actual* conditional geometric fibre baseline. The field obstruction neither lifts to a scalar counterexample nor shows the original theorem false.
