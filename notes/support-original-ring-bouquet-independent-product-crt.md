# Full weighted ring bouquets give product-height CRT measurements on the same true hub

The exact integer receiver asks for one true opposite matching product after the whole first quartet. The construction here supplies independent genuine congruences at the full **integer product height** on a common actual old record, retaining essentially all the original marked weight. It does not supply the companion data as a free function of the first quartet alone.

## Original data and one auxiliary prime

Use [the original exact prime/pivot ring corpus](https://github.com/Su-long-ai/math/blob/f701382fd8c49fd1afe6b5be3424b437019f2bbf/notes/original-crossed-five-native-rings-and-anchor-crt.md), with \(B=(a,b;c,d)\), true record
\[
 e=(B,p,x,y,u,v,t),\qquad
 t=d(a,b)-d(x,y)=d(c,d)-d(u,v)\ne0,\quad p\mid t,
\]
and actual positive weights \(0\le w(e)\le1\) of sum \(S\ge n^{5+\delta}\). The bank at the old \(p\asymp n\) and the original physical privacy/decoder are unchanged. Write
\[
 Q(e)=(c-d)(u-v)
\]
for the actual same chosen opposite matching product, and suppose \(M\le n^C\) for a fixed \(C\).

Fix an independent small auxiliary prime \(r\asymp n^\beta\), \(0<\beta<\delta\). At any \(B\), group the true old edges by the value \(\rho=Q(e)\pmod r\) but keep the actual old \(p\leftrightarrow x\) vertices within each group. Equivalently split both shores by the same residue. This is not a new condition \(r\mid t\), nor an assertion of score/raw injection at \(r\). It is only a partition by an actual integer computed on each old edge. All weights are literally unchanged.

In each subgroup use the original length-\(2\ell\) weighted ring packing with its original conflicts. Vertex counts are \(O(n)\) per subgroup, the true \((p,x)\) multiplicity and edge conflicts remain \(L=M^{o(1)}\), and the subgroup has no new dependence on weighted upper estimates. Summing the leftover over the at most \(r\) subgroups and the at most \(n^4\) base \(B\)'s gives
\[
 O_\ell(L\,r\,n^{5+1/\ell}).
\]
On every retained ring all original contrasts remain physically genuine, and every edge has the same **literal opposite product** modulo this actual independent \(r\). Distinct split prime or pivot vertices in a ring give distinct old primes or true pivot roots because the residue is constant throughout the ring. The weights on the edges of each single ring packet are its same subtraction coefficient as in the original construction.

## Same hub for many primes, controlled helper capacity, and exact integer reading

Fix in advance a list of \(s\) distinct auxiliary primes \(r_i\asymp n^\beta\), with \(s\beta>2C\). Choose the ring half-length \(\ell\) fixed, sufficiently large that \(\beta+1/\ell<\delta\) and \(2\ell>11(s+1)\). At each \(r_i\) separately perform the preceding packing. Denote by \(a_i(D)\) the weight on a single \(r_i\)-ring \(D\), and by
\[
 u_i(e)=\sum_{D\ni e}a_i(D)
\]
the true edge coverage in that packing. Then \(u_i(e)\le w(e)\). A common old hub \(e\) has assigned mass \(w_*(e)=\min_i u_i(e)\). It follows pointwise that
\[
 w(e)-w_*(e)\le\sum_i\bigl(w(e)-u_i(e)\bigr).
\]
Consequently the hub mass remains \(S-O_{\ell,s}(L n^{5+\beta+1/\ell})=(1-o(1))S\). No equal-residue requirement was imposed on two distinct auxiliaries on the **same** ring.

There is an honest joint weighted bouquet, rather than a copy blowup: conditional on a hub with \(w_*(e)>0\), independently select each of its \(r_i\)-rings with probability \(a_i(D)/u_i(e)\). Give the resulting tuple weight \(w_*(e)\) times the product of these conditional probabilities. At a fixed \(i,D\), its contribution from each possible distinguished hub is at most \(a_i(D)\); it has \(2\ell\) hubs. Thus any old edge, summed over all its helper appearances at a fixed \(i\), has load at most \(2\ell w(e)\), and over \(i\) at most \(2s\ell w(e)\). The vertex \(B\), the whole hub, its old exact \(t\), and its old \(p\) are shared literally. No assertion of full disjointness between complete rings is needed.

Choose one comparison edge \(e_i\) away from the hub in each \(r_i\)-ring. These \(s\) comparisons can be made mutually private outside the common \(B\) and also private from the hub. In a clean original ring any particular physical root outside \(B\) meets at most two edges, an old prime at most two, and an exact level at most one. Each already selected record therefore forbids at most eleven edges of the next ring (four true witness roots, one prime, one level), and the indicated lower bound on \(2\ell\) suffices. The selected comparison edges really satisfy
\[
Q(e)\equiv Q(e_i)\pmod{r_i}\qquad(1\le i\le s).
\]
Given just the \(s\) comparison products modulo their globally fixed \(r_i\)'s, CRT now reads the **exact** hub product in its physical interval of length \(O(M^2)\). For sufficiently large \(n\) the modulus \(\prod_i r_i\) exceeds that interval length. The decoder does not need \(B\) once those product residues are given. With the ordinary gap instead of \(Q\), the same construction reaches its \(O(M)\) integer height at \(s\beta>C\). Choosing a fixed finite tuple of tags is also possible with the corresponding number of residue groups, at the resulting smaller allowed \(\beta\).

**Remaining counting cost.** This is a genuine original-weight positive supplier and gives actual independent measurements at the desired height using different helper rings. It is not an all-prime prediction from the first original quartet \((a,b;x,y)\). The other two fixed base roots \((c,d)\) were shared within the proof, not given by that first quartet. The companion residue sequence is newly exposed data; unrestricted enumeration of all residues can cost essentially the entire product height. Resolving its aggregate cost on the **same** unpolarized first-quartet source is the new interface. Without that step the original scalar eighth remains open.

A [genuine source regression](../experiments/support-original-ring-bouquet-product-crt.mjs) verifies one nontrivial fresh colour: two original primes \(59,113\), both old banks jointly valid, all true hidden roots separately private, and four distinct opposite exact products \(180,-2592,-2466,-5238\) with common residue \(5\) at the independent auxiliary prime \(7\). This finite test checks one colour rather than purporting to simulate the asymptotic many-prime packing.
