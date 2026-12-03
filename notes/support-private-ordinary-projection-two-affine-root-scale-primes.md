# Two native-scale affine score marks on the short ordinary-imbalance projection

**Proved:** under fixed-power scalar excess in the critical macro range, there is a single choice of two small integer offsets for which many actual short-ordinary-imbalance collisions carry two independently variable root-scale primes. One may instead take one macroscopic offset with opposite signs, leaving the two diagonal binary tables literally unshifted. Neither assertion asserts that the original unshifted differences have those prime divisors, nor an upper bound.

Let \(A\subset[X,2X]\), \(X\asymp n^2\), \(n=|A|\), \(P\) a fixed cubic. Write \(M\asymp X\), restrict to a sign-monotone macroscopic interval for its raw argument and scores, and use the usual divisor losses \(n^{o(1)}\). By [the private imbalance projection](support-scalar-private-imbalance-and-two-prime-norm.md), \(E_8(P,A)\ge n^{5+\delta}\) supplies \(W\gg n^{4+\delta-o(1)}\) actual eight-distinct records with ordinary signed imbalance \(|d|\le J\asymp n\). Write their four unsigned true binary scores in shape
\[
\begin{matrix}v_1&v_2\\v_3&v_4\end{matrix},\qquad
t=v_1-v_2=v_3-v_4,\quad H=v_1-v_3=v_2-v_4.
\]
A nonzero exact binary score has divisor-many true representations here (depressed integral coordinates give a sum factor of the adjusted score; the macro range prevents its vanishing). Exact equalities among the four scores cost \(n^{4+o(1)}\): for collapsed rows or columns choose two exact true pair scores, then lift; for a collapsed diagonal choose the two independent scores, with all others determined. We can remove these, retaining \(W\) up to a constant. In particular \(t,H,t-H,t+H\) are nonzero. Use disjoint prime banks \(\mathcal P,\mathcal Q\subset[n,4n]\), each of size \(\gg n/\log n\). One may choose constant-density compatible prime progressions.

## 1. Physical sparsification before bias selection (optional)

For a fixed true root \(a\), count coincidences \(a'\equiv\pm a\bmod p\) or \(P(a')\equiv\pm P(a)\bmod p\), separating identical integer values before divisor counting. The sum of its nontrivial coincidence degrees over all bank primes is \(O_P(n)\), because nonzero differences and sums have polynomial size and only boundedly many divisors of size \(\ge n\). Thus for each fixed record nearly every \(p,q\) is cold in all individual signed raw/score cells at the eight actual positions, with cap \((\log n)^3\). Exclude the \(O_P(1)\) prime choices giving an internal signed equality. For each individual \(v\), sum over distinct other integer scores \(v'\) with \(pq\mid v-v'\): over all \(p,q\) this is \(O_P(n^2)\). Same-integer binary representations have maximum \(D=n^{o(1)}\). Thus for each genuine record and nearly every pre-bias prime pair all four of its score CRT cells have at most \(D(\log n)^4\) physical unordered binary pairs. Their four cells are different except at boundedly many prime-pair choices. Also discard any \(p,q\) dividing any of \(t,H,t-H,t+H\); still nearly every pre-bias pair per record.

At each \(p,q\) sample one real root per occupied signed bucket, separately in each of the four raw/score and \(p/q\) families and intersect; separately sample one true unordered binary pair per unshifted score CRT cell. All choices are pre-bias, allowed to depend on \(p,q\) alone. For any of the retained record-bank incidences the probability of keeping all its literal roots and pairs is \(n^{-o(1)}\): within each bucket family its required cells are distinct. Freeze one collection of masks with total pre-bias mass \(\gg W|\mathcal P||\mathcal Q|n^{-o(1)}\). This step never resquares a masked family or counts a newly substituted root.

## 2. Two independent short offsets

Draw \(s,u\) independently from \([1,\lceil100n\rceil]\). For each pre-bias incidence,
\[
 p\mid t-s,\ q\nmid t-s,\qquad q\mid H-u,\ p\nmid H-u
\]
has probability \(\gg1/(pq)\). In the first linear progression there are \(\gg n/p\) choices; at most one lies in the forbidden second residue since \(pq>100n\) for large \(n\). Likewise independently in the other direction. Some common \(s,u\) therefore gives summed output \(\gg W n^{-o(1)}\) over prime pairs. For every output the two differences are nonzero integers of polynomial height by the cross filters, hence each physical record attaches only \(O_P(1)\) ways. Its exact original ordinary imbalance and exact score equality remain unchanged. By the same bounded total attachment, a subpower fraction of choices in this averaging suffice with a subpower loss.

The four *typed* score tables carry
\[
 (v_1,v_2+s,v_3+u,v_4+s+u).
\]
Columns agree modulo \(q\), rows agree modulo \(p\), and the two row/column coordinates are distinct by the cross filters. The curl is zero as an **exact integer**, not just a congruence. Within each typed role the underlying CRT physical-pair dictionary is a translate of the pre-bias dictionary; it need not be the same table across types. The offsets introduce no scalar Fourier factor into the four-role product, since \(0+(s+u)=s+u\).

Some pair has at least \(n^{2+\delta-o(1)}\) true outputs; the pairs above \(n^{2+\delta/2}\) retain \(\gg Wn^{-o(1)}\) in aggregate. At a fixed pair there are at most \(n^{4+o(1)}\) masked records: expose three source-row roots, use the first prime and score injectivity of the remaining root to recover the fourth, expose one target-upper root, use the second prime and score injectivity to recover its mate, then the exact scalar subtotal fixes the target-lower binary score and divisor-lifts its roots. In particular at least \(n^{\delta-o(1)}\) distinct prime pairs contribute above this threshold. This elementary argument does not imply near-all post-bias pairs are rich.

## 3. One shared bias, both diagonal tables unshifted

When common roles are preferable, use a single \(b\in[1,\lceil100n^2\rceil]\), set \(s=b,\ u=-b\), and keep the pre-bias deletion \(p,q\nmid t+H\). For each incidence the simultaneous requirements
\[
 b\equiv t\pmod p,\qquad b\equiv-H\pmod q
\]
are exactly one residue class modulo \(pq\). Since \(pq\le16n^2\), its probability is \(\gg1/(pq)\) uniformly. The two cross noncongruences hold automatically since \(t+H\) is nonzero modulo both primes. All mass/attachment statements above hold with the single global \(b\); the four adjustments are \((0,b,-b,0)\), so the two diagonal roles really are the original physical binary table, unlike a generic four-offset lift. Alternatively \(s=u=b\), exclude \(p,q\mid t-H\), keep one residue class \(b=t\bmod p,\ b=H\bmod q\), and obtain the same *middle* two tables. Both are global gauges, not record-dependent recentering.

There is also a perfect-cube gauge: choose the two banks \(p,q\equiv2\bmod3\), choose \(c\) in that same interval of length \(100n^2\), and take \(b=c^3\). Each cube map is a permutation modulo its bank prime, so the same one-class CRT proof and bounded attachment apply, now with \(b=O(n^6)\). Even for \(P(z)=z^3\), \(c\) need not belong to \(A\). An added cube is not an existing eighth-moment root, and no original binary-chord identity can simply be evaluated at a shifted score. This alternative is useful only for estimates allowing a fixed external cube. Likewise symmetry of the two unchanged diagonal roles does not by itself justify applying an unshifted signed-prime theorem to all four roles.

Exact nonpure fixture and marginal checks: [script](../experiments/check_private_projected_affine_two_prime_marks.js), commit e8f337ff7bb90c8d1ac27f0d19e068735e51392b. Genuine \(P(z)=2z^3+z^2-3z\), \(x=(2,11,7,32),y=(5,10,18,30)\) gives \(d=7,\ t=-64414,\ H=434,\ (p,q,s,u)=(47,53,23,10)\); neither original mark divides its old axis. This small fixture verifies the exact typed rectangle, not macro asymptotics.