# Same exact cubic word: a native-prime cap and a genuine cross-prime full-hole obstruction

**Status: proved exact marked-word cap and offset receiver on the canonical same-graph lane.** This audits the attempted simultaneous use of unmarked broad full-label words and one original bank-native prime. The arbitrary cubic eighth moment remains OPEN. A new common **measuring** prime with no divisor requirement is a different proposal, needing its own support and weight proof.

## 1. Fix an exact alternating word before pairing old levels

Use a real alternating graph path with old graph edges \((x_i,y_i)\), actual witness chords \(w_i=(u_i,v_i)\), and one old true level
\[
 t=P(x_i)-P(y_i)+d_i,\qquad d_i=P(u_i)-P(v_i)\ne0
\]
at every edge (fixed finite orientation conventions cost constants). The exact cubic increment word is \(D_i=d_{i+1}-d_i\), with all the used increments nonzero. In at least two successive alternating turns, one increment is an actual nonzero cubic difference on each graph shore. Consequently, for a fixed numerical word \(\mathbf D\), the whole underlying old graph path has only \(M^{o(1)}\) possible ordered actual realizations: the two indicated opposite-shore pairs have divisor size, and all later same-shore scores are read by the exact increments and the real score-injective piece. No assertion is made for a single-turn word lacking one of the anchor pairs.

Distinct witness chains need not produce distinct graph paths. On one fixed \(\mathbf D\), a polynomially broad witness-only carrier can have most of its pairs on the same literal old graph path, where the graph anchors coincide and only witnesses and old levels differ. The observed witness privacy of an unmarked parallel bundle is not cross-privacy of all its original graph roots.

## 2. One fixed genuine bank-native prime allows only \(M^{o(1)}n\) such words

Now require the old first native mark \(p\asymp n\), \(p\mid t\), and all actual roots in the single frozen globally \(p\)-root-injective bank support \(A_p\). After fixing one of the \(M^{o(1)}\) old graph paths, the initial witness score has the fixed residue
\[
 d_0\equiv -P(x_0)+P(y_0)\pmod p .
\]
Choose one actual witness endpoint in at most \(n\) ways; the cubic congruence for the other has bounded residue fibre, and root injection gives bounded actual lifts. Its actual chord score then gives true \(t\), and every other witness chord is divisor-thin at its exact \(d_i=d_0+\sum_{a<i}D_a\). This proves
\[
 \boxed{K_{\mathbf D,p}\ll M^{o(1)}n} \tag{1}
\]
for actual bounded-length old words (also for full-label projections and canonical witness chains). No mod \(p\) output is interpreted as an exact score without this old anchored readout.

Across the actual bank marks an unmarked witness chain may have \(M^{o(1)}\) old graph realizations, and each such \(t\ne0\) has only divisor-many native primes. Thus if \(K\) canonical witness chains at fixed \(\mathbf D\) are genuinely supplied, each with at least one native mark, the same-\(p\) paired count summed over the bank is bounded by
\[
 \sum_p K_{\mathbf D,p}^2
 \ll M^{o(1)}nK.
\]
At \(K\ge n^{1+\eta}\) this is power-small relative to the unmarked \(K^2\) pairing. Equivalently that broad a marked cover requires at least \(n^{\eta-o(1)}\) distinct first bank primes. This is a raw or comparable actual-weight statement, not an assertion that arbitrary heterogeneous original weights cannot concentrate on a few primes. The original reciprocal weights along a fixed graph path are constant in the old level \(t\) at fixed \(p\), since the original row of every edge is determined by its original graph anchors. On comparable-pair weight dyads the preceding count is unchanged up to subpower factors.

## 3. An offset Gram receiver is thin at the same original prime, but cannot be inserted

Consider one known input edge record of a physical marked word and any specified output position of another word on the **same** old graph path and the **same** old first prime \(p\). The old target graph edge and its native row are already known. If the actual native single-state C01 Gram gives the alternate sum \(C\), then the score of one actual target witness endpoint is \(C-P(x_j)\) or \(C-P(y_j)\) in the appropriate original role. Root/score injection reads that endpoint up to bounded true choices. The known old native row, using \(p\mid t'\) on the actual output, then pins the other witness endpoint. Thus the output exact \(t'\) is read, and the rest of its exact witness word is divisor-thin. This proves subpower true offset degree across all \(t'\), with original weights still attached to their actual old anchors.

At the **same** position two such records from different old levels share both old graph roots. The native single-state alternate-score mate rigidity then forces both witness roots identical, contradicting the different true levels. Thus that particular corresponding-position Gram receiver is empty. The offset result is conditional on genuine type: it does not derive an offset shared projector in a mixed ladder or identify a raw positive pair count with a nonprincipal coefficient.

## 4. Literal finite counterexample to a common old divisor or cross-graph privacy

Use pure cubes and the **full** input \(A=[1,64]\cap\mathbb Z\). The common old graph path is \((43,20,30,12)\), with original edge scores \(71507,19000,25272\). The two physical witness strands are
\[
 \begin{array}{c|r|c}
 p&t&(u_i,v_i)_{i=0}^2\\\hline
 113&29719& (57,61),(36,33),(39,38)\\
 107&24824& (37,46),(18,2),(4,8)
 \end{array}
\]
Their exact cubic increment words both equal \((52507,-6272)\). The twelve witness roots are all distinct, all avoid the four old graph roots, and each original path is truly signed-root/score-injective on its own actual native \(p\)-support. For **each** old level the only off-path cross cell \((43,12)\) requires a witness difference absent from the full \(A\)-difference support. One has \(\gcd(29719,24824)=1\), so no prime can be an old native divisor for both actual paths. Their underlying graph roots nevertheless coincide. This is a genuine short full-hole obstruction, not a growing family or a claimed pair of complete induced closed cycles.

The [exact regression](../experiments/support_five_root_b04_b09_eliminant_and_native_word.py) enumerates the full difference support and checks these identities. The example does not rule out using a separate measuring prime for a mixed-row aggregate after verifying its real physical dictionary, retained weights, and shared projection. It does refute the deterministic claim that the unmarked witness-only pairing itself provides the same old native mark.
