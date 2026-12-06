# Additive phases and exact separated forecasts of the unmodified native numerator

**Unrestricted scalar E8 OPEN.** This treats the actual *unreduced integer* \(A_c\) for \(c=0,\pm1\), not the rational trace itself or a squareclass. Its global positive count is complementary to the [separated native squareclass theorem](https://github.com/Su-long-ai/math/blob/b898810de271206d6ad8100341f088ae38428164/notes/original-separated-cm-squareclass-fifth-power.md). Neither theorem supplies separated patterns on the original excess.

At each true nonzero lag \(s\), use the original list of four-root shores of size \(U_s\) and the original independent upper/lower copies. Set \(W=\sum_s U_s\le n^4,\ T=\sum_s U_s^2\ll Ln^6,\ L=M^{o(1)}\). As on the [native integer chart](https://github.com/Su-long-ai/math/blob/8918943a159b1fae38b4ef0e9ff958ea4d406f94/notes/original-three-unreduced-cm-trace-numerators.md), each original integer \(x=N_E\) has multiplicity at most \(L\) for fixed \(s\). The excluded repeated/zero-gap physical shores retain the original \(Ln^5\) discard budget if included initially; the improvement below is stated on the independent live chart, not after re-adding a crude error term. With \(y=N_F\),
\[
 A_c(x,y;s)=2(x+y)(xy-s^2)-cs(x-y)^2,\qquad
 P_{c,s}(z)=\tfrac23z^3+csz^2,\quad
 Q_{c,s}(z)=-P_{c,s}(z)-csz^2-2s^2z .
\]
The exact identity
\[
          A_c(x,y;s)=P_{c,s}(x+y)+Q_{c,s}(x)+Q_{c,s}(y)      \tag{1}
\]
keeps the same \(s\), physical pairing and both original abscissae. This is not an identity after reducing the rational trace.

## 1. An unconditional positive bound for exact sums of two arbitrary forecasts

Take any real unary forecasts \(D(E),H(F)\). The number of actual octets with \(A_c=D(E)+H(F)\), on the live chart, is
\[
                       \ll L W^{2/3}T^{1/3}\ll L n^{14/3}. \tag{2}
\]
Indeed in each \(s\)-list retain the exact multiplicity at cost \(L\) (split either list into \(\le L\) parts on which the integer abscissa is injective; absorb the fixed powers of \(L\)). Absorb the two \(Q\)'s into the unary values \(D',H'\). Condition (1) is a point \((y,H'(F))\) on the plane graph \(z=P_{c,s}(x+u)-D'(E)\). Two different curves intersect in at most two points, since their difference has degree two and nonzero leading coefficient \(2(x-x')\). Two distinct points here have distinct \(y,y'\), and imposing both incidences gives a quadratic in the source \(x\), with nonzero leading coefficient \(2(y-y')\), after subtracting. Thus this is a two-degrees-of-freedom system with bounded multiplicity; the [Pach–Sharir incidence theorem](https://doi.org/10.1017/S0963548397003192) gives \(O((UV)^{2/3}+U+V)\) for \(U\) upper and \(V\) lower objects. In particular the true \(s\)-layer cost is \(\ll L U_s^{4/3}\), with no bound on the range or height of the two forecasts. Hölder gives (2).

Now let \(r(F)\) be any given unary colour of the opposite shore taking at most \(b\) values, in particular a specified *physical fifth raw root* (\(b\le n\)). Allow \(D(E,r(F))\), keeping \(H(F)\) unary. The matching count is
\[
                  \ll L\big(b^{1/3}W^{2/3}T^{1/3}+bW\big).              \tag{3}
\]
Apply the same proof in each true colour, with lower sizes \(V_{s,r}\) summing to \(U_s\). The incidence main terms sum to \(\ll b^{1/3}U_s^{4/3}\); the \(U_s\) term is billed **separately for every nonempty colour**. This gives \(Ln^5\) unconditionally in the five-plus-four case using \(T\ll Ln^6\). For the four-plus-four case the same estimate is stable under a genuinely supplied common error menu of size \(J\): partition by the error and vary one unary forecast by that constant. If it covers a positive fixed fraction, then \(T\ll L J^{3/2}W\); in particular \(J\le n^{2/3-o(1)}\) is compatible with fifth-power closure, not only subpower menus. This does not include an arbitrary continuous approximation error. The bounds remain upper bounds for any selected subset of matching edges of that ambient list. No arbitrary pair-dependent term was inserted into a linear norm. A union of \(J\) actual such fifth-root templates would cost \(Ln^5J\), but there is no imposed or demonstrated coverage by a short \(J\) on the original positive source.

The actual additive four-shore rectangle also has an exact test:
\[
 \Delta A_c=(x-x')(y-y')\,2(x+x'+y+y'+cs).                 \tag{4}
\]
Thus the number of ordered flat rectangles at a true \(s\), including exact abscissa aliases, is \(\ll L U_s^3\): choose any other three when one abscissa on the other shore is then determined by the sum, or use the fixed-\(s\) multiplicity for one repeated abscissa. Summing divided by \(U_s^2\) costs \(LW\), not \(LT\). Reducing (4) modulo \(p\) gives a **sum** resonance after excluding the two modular alias axes. It is not a difference co-bin that follows from a positivity square. Both terms and the exact outer-score normalization matter.

## 2. Exact modular additive operator with unchanged unary gauges

For \(p>3\), any \(\xi\ne0\bmod p\), and any \(s\bmod p\) (including an actual old \(p\mid s\)), the counting matrix \(e_p(\xi A_c)\) on the abscissa letters has operator norm at most \(2\sqrt p\). By (1), multiply rows and columns by their actual unitary \(Q\)-gauges. The remaining kernel is a single additive convolution, up to the reflection \(y\mapsto-y\). Its eigenvalues in absolute value are the complete cubic sums with phase \(\xi P_{c,s}(z)+\eta z\). The cubic leading coefficient is a unit, independent of \(s,c\). The [Weil II estimate, Theorem 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/) on \(\mathbb A^1\) applies with nontrivial Artin–Schreier monodromy, pole order three prime to \(p\) and compact first cohomology of dimension two. These are additive phases of the actual *unreduced* integers with no extra unit chart. Neither \(\mathcal T_i/s\) nor the original B09 word has been replaced by this cubic additive matrix.

At a prime square the same argument gives norm at most \(2p\) for a primitive additive \(\xi\). More generally, modulo \(p^m\) a primitive \(\xi\) gives norm at most \(2p^{2m/3}\) for \(m\ge2\), with the stronger just-stated square bound. To check this explicitly, translate the complete sum to \(a z^3+bz\) with \(a\) a unit. At \(m=2\), split the last digit and the at most two critical residues give \(2p\). At \(m\ge3\), if \(b\not\equiv0\bmod p\) all stationary residues are simple; ordinary one-dimensional Hensel and the last-digit transform give at most \(2p^{m/2}\) (one additional quadratic Gauss block at odd depth). If \(p\mid b\), the only critical residue is zero. Set \(z=pw\). For \(v_p(b)=1\) the remaining complete sum has polynomial \(pa w^3+(b/p)w\) with unit derivative modulo \(p\), hence zero at \(m\ge3\) (a nonzero linear sum at \(m=3\)). Otherwise the exact recurrence is \(S_m(a,b)=p^2 S_{m-3}(a,b/p^2)\), with \(S_0=1\). This proves the uniform bound and also proves an obstruction to replacing it by the square-root bound at all depths: choose the genuine Fourier eigenfrequency making \(b=0\); when \(3\mid m\) there is an eigenvalue of magnitude exactly \(p^{2m/3}\). This is a worst-case completed eigenmode, not a construction of an original high-width weighted roster.

For combinations of the three \(c\)'s at one physical pairing, \(\sum_c\xi_c A_c=(\sum_c\xi_c)A_0-s(\xi_1-\xi_{-1})(x-y)^2\). If the cubic coefficient vanishes, a unit quadratic coefficient instead has the usual quadratic norm; if both vanish the phase is principal. In particular \(A_0,A_1,A_{-1}\) are all the **same residue** at an old \(p\mid s\), not three independent active phase slots. One may tensor truly distinct residue fields at a squarefree modulus, with a counting factor \(O(\sqrt p)\) for each active nonprincipal additive mode and a factor \(p\) for an inactive prime. Tensoring three separate physical internal pairings is another operation, requiring their genuine joint abscissa atom as in the [old-prime physical three-trace projection](https://github.com/Su-long-ai/math/blob/962c8d8ea7bddf8d794fcddf624e5f36d1abde2b/notes/support-original-old-prime-trace-spectrum.md), not three copies of \(c\).

## 3. Average measuring-prime congruences with exact original rows

Use integer forecasts here, or rational forecasts with denominators units on the whole billed lists at the given prime. If unit testing removes rows, replace the principal term by the actual retained list-product mass, not by \(T/p\). At a fixed \(p>3\) let
\[
 P_p=\sum_s\sum_{z\bmod p}\#\{E\text{ in the original }s\text{-list}:N_E\equiv z\bmod p\}^2.
\]
Distinct copies can be treated by the corresponding two factors. The positive exact congruence with \(D(E,r(F))+H(F)\bmod p\) has total discrepancy from \(T/p\) at most \(O(\sqrt{bp}\,P_p)\) for arbitrary such assignments, even when the assignments depend on the known measuring prime. Expand the ordinary additive projector, keep the exact principal \(T/p\) on the entire independent lists, then use §2 on the genuine folded upper/lower weights with unary forecast twists after fixing the actual colour \(r\). Cauchy in colours costs \(\sqrt b\): one upper norm \(\le\sqrt{P_{p,s}}\) per colour, while the sum of squared lower norms is \(\le P_{p,s}\). This is a discrepancy estimate on the original lists, not merely an estimate from a completed uniform-field surrogate, and does not similarly assume T/p after an independently paid co-bin.

For an independent full bank \(p\in[Q,2Q]\) with \(Q\ge n^\epsilon\), \(\mathbb E P_p\ll L(W+T/Q)\): exact integer equality costs \(LW\), and each nonzero polynomial-height \(N_E-N_{E'}\) has \(O(\log M/\log Q)\) prime factors in the dyad. The prime number theorem supplies the bank size; no unit condition \(p\nmid s\) is needed for this additive phase. Consequently the average number of matches to arbitrary prime-dependent unary forecasts is \(\ll L[T/Q+\sqrt b(\sqrt Q\,W+T/\sqrt Q)]\). If instead the forecasts are fixed across the bank and polynomial-height integers, an independent comparison is just (3) plus \(LT/Q\), by the nonzero integer \(A_c-D-H\) divisor receipt. The latter does **not** authorize treating a prime chosen retrospectively from this difference as a typical independent measuring prime.

No conclusion here says the late genuine native prime names are cheap or that the true scalar band supplies a separated exact or congruence template of \(A_c\) above the stated null.

[Exact native regression](https://github.com/Su-long-ai/math/blob/2372c329d1becccab210f9adbd3ca59266a4edda/experiments/support-native-numerator-additive.js): 7,705,440 actual split identities, 1,134,656 eight-distinct two-shore rows, 48,617,766 rectangle checks, 4,109 genuinely nonalias exact flat instances, 126,382 finite Fourier coefficients and 84 primitive prime-power coefficients. Run `node experiments/support-native-numerator-additive.js`. The finite data are not evidence of a short exact template on a hypothetical excess.
