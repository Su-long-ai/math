# B07 — many usable exact layers and weighted external turn-path reuse

**Status: PROVED conditional transfer on every A05 cycle-rich layer; the cross-witness exact-level overlap remains OPEN.** This is not a third-prime divisor of the level and does not close the unrestricted eighth moment.

## 0. Source pins and scope

Live main at this pass: \`c5891c893bfd99bab1bbeff465b74a6353b2e360\`. B07 branch base: \`fca68848c7f4d40639fe155d6df797081269eced\`.

Mainline sources used:

- A05 maximal-band cell: \`notes/a05-maximal-band-primitive-determinant-and-cycle-packing.md\`, blob \`a0b208bfe93ac4681a997f1fd9e46d58b9b0e548\`.
- A05 heavy matching energy: \`notes/a05-heavy-branch-forces-large-matchings.md\`, blob \`9ae435f961a44497777ae08985f5876f9c52701b\`.
- Native prescribed turn modulus: \`notes/support-native-prescribed-turn-modulus.md\`, blob \`14bded3bd3deab89bde57086443f4381e019337a\`.
- Oriented two-increment path code: \`notes/support-oriented-midpoint-path-code.md\`, blob \`bb163e506970d97ab7316d425bcce661627fdb76\`.
- Different small-prime curved packet: \`notes/support-global-curved-score-packet.md\`, blob \`9f1fc5966b9ac3c2d42eed6d009ac0f4b9df1305\`.

Only files under \`auxiliary/B07/\` are changed on this branch. The two support carriers remain distinct; this note does not silently identify their root subsets or level supports.

## 1. The A05 energy already forces polynomially many cycle-rich exact levels

Write \(\Delta=\delta_*\), \(\gamma=\Delta/4\), and let \(m_{p,t}\) count the retained genuine four-distinct records in the first-prime/exact-level cell \((p,t)\). The A05 same-prime/same-level collision energy gives

\[
\sum_{p,t}m_{p,t}^{\,2}\ge n^{5+\Delta/2-o(1)}
=n^{5+2\gamma-o(1)}. \tag{1}
\]

The sum of the cell masses is

\[
\sum_{p,t}m_{p,t}\ll n^{4+o(1)}. \tag{2}
\]

Indeed a genuine record has one exact nonzero level, and that level has only \(O(1)\) prime divisors in the band \(p=n^{2-o(1)}\), since its height is \(O(M^3)=n^{6+o(1)}\).

There is also a uniform cell cap

\[
m_{p,t}\ll n^{2+o(1)}. \tag{3}
\]

To see this, expose the first actual ordered chord \((x,y)\), in at most \(n^2\) ways. The second chord has one prescribed nonzero cubic-difference score, hence \(M^{o(1)}=n^{o(1)}\) lifts by the exact binary divisor bound. A zero complementary score gives no four-distinct record on the injective tail.

Fix a small \(\epsilon_0>0\), and set

\[
H=n^{1+2\gamma-\epsilon_0}.
\]

The cells with \(m_{p,t}<H\) contribute at most

\[
\sum_{m_{p,t}<H}m_{p,t}^{\,2}
\le H\sum_{p,t}m_{p,t}
\ll n^{5+2\gamma-\epsilon_0+o(1)}
=o\!\left(n^{5+2\gamma-o(1)}\right). \tag{4}
\]

Thus the cells with \(m_{p,t}\ge H\) carry a fixed positive proportion of (1). By (3), their number is at least

\[
\boxed{\#\{(p,t):m_{p,t}\ge H\}
\ge n^{1+2\gamma-o(1)}.} \tag{5}
\]

For a fixed \(t\), there are only \(O(1)\) possible \(p\)'s in the band. Therefore (5) gives at least

\[
\boxed{\#\mathcal L_{\rm native}
\ge n^{1+2\gamma-o(1)}
=n^{1+\Delta/2-o(1)}} \tag{6}
\]

distinct exact nonzero levels \(t\), each with a high-prime cell.

The A05 row cap is \(N_g\le n^{\gamma+o(1)}\). Hence every cell above the threshold has at least

\[
m_{p,t}/N_g\ge n^{1+\gamma-\epsilon_0-o(1)}
\]

distinct active native rows. The existing primitive-determinant and common-borrow pigeonholes cost only \(n^{o(1)}\), so after taking \(\epsilon_0\) smaller than \(\gamma/4\), each retained cell still has a physical A05 graph with

\[
E_{p,t}\ge n^{1+\gamma_1-o(1)},\qquad
\gamma_1:=\gamma-2\epsilon_0>0. \tag{7}
\]

This is the first new conclusion: the high-prime native source supplies a polynomial bank of exact levels, not merely one maximal cell.

## 2. A prescribed independent modulus gives an external two-turn path on each such level

Fix one of the cells \((p_0,t,T,\eta)\) from (7). Here \(p_0=n^{2-o(1)}\), \(p_0\mid t\), and the exact primitive determinant and lifted-root shift are common throughout the cell.

For every prescribed integer

\[
2\le m\le n^{\gamma_1-\epsilon_m},
\]

the native-clone construction in the prescribed-turn theorem gives

\[
\gg n^{1+\gamma_1-o(1)}
\]

edge-disjoint physical cycles. Every cycle has fixed length \(2k\), all \(6k\) of its physical roots are distinct, and every adjacent companion turn has exact increment

\[
D_i=P(d_i)-P(c_{i+1})
=\frac{\Sigma_{i+1}-\Sigma_i}{2}. \tag{8}
\]

Each \(D_i\) is nonzero, divisible by the prescribed \(m\), and a unit modulo the native prime \(p_0\). No condition \(m\mid t\) is used. The two-increment decoder says that a clean three-edge path is determined up to \(M^{o(1)}\) by its two exact increments.

### Root incidence and a vertex-disjoint path family

A fixed physical root belongs to at most \(n^{1+o(1)}\) records in this one native cell:

- If it is a graph vertex, base-graph simplicity gives at most \(n\) incident records.
- If it is a companion root, expose one of the at most \(n\) graph vertices in its fixed role. The exact record equation leaves a prescribed nonzero binary cubic difference for the other two physical slots, with \(M^{o(1)}\) completions.

Since the cycles are edge-disjoint, a physical root can occur in at most \(n^{1+o(1)}\) packed cycles. Each cycle uses at most \(6k\) roots. Greedily keep one cycle and discard all cycles meeting its roots. This extracts

\[
\boxed{\gg n^{\gamma_1-o(1)}} \tag{9}
\]

pairwise vertex-disjoint cycles. From each selected cycle take one consecutive three-edge path. Each path has ten distinct actual roots and two exact turn increments \(D_1,D_2\), both \(m\)-divisible and \(p_0\)-units. The resulting path family is itself vertex-disjoint and has the lower bound (9).

This matching extraction uses cycle-level root incidence, not an unproved maximum-degree bound for the cloned path graph.

## 3. The small-prime unit filter and the hot-prime exponent

Let \(\mathcal P_s\) be an independently selected bank of small-packet primes with

\[
p_s\ge n^\alpha,\qquad
|\mathcal P_s|\gg n^\alpha/\log n
\]

for some fixed \(\alpha>0\). In the current curved-score packet one has \(p_s\asymp n^{1+\delta/2}\), so \(\alpha=1+\delta/2\) is available.

For a fixed \((p_0,t,m)\) cell, call a native cycle bad for \(p_s\) if one of its \(2k\) turn increments is divisible by \(p_s\). Each nonzero \(D_i\) has height \(O(M^3)=n^{O(1)}\), so it has \(O(1)\) prime divisors in \(\mathcal P_s\). Consequently

\[
\sum_{p_s\in\mathcal P_s}
\#\{\text{cycles bad for }p_s\}
\ll \#\{\text{cycles}\}. \tag{10}
\]

For any fixed \(0<\eta<\alpha\), all but \(O(n^\eta)\) primes \(p_s\) have at most \(n^{-\eta}\) times the total cycle count bad. The exceptional fraction is

\[
O\!\left(n^{\eta-\alpha}\log n\right)=o(1). \tag{11}
\]

For every such good \(p_s\), a positive proportion of the cycles remain, and the same root-incidence extraction gives a vertex-disjoint family of \(\gg n^{\gamma_1-o(1)}\) three-edge paths whose two turn increments are simultaneously

\[
m\mid D_1D_2,\qquad
p_s\nmid D_1D_2,\qquad
p_0\nmid D_1D_2. \tag{12}
\]

The bad-prime count \(O(n^\eta)\) is a power-saving obstruction to a hot-prime explanation for *most* \(p_s\) in the independent bank. It is uniform per fixed native layer and prescribed \(m\), but its exceptional set may depend on that layer and \(m\).

For \(P(X)=X^3\), restrict \(p_s,m\) to primes \(2\bmod3\). Cubing is a permutation modulo each such prime, so (12) is also an ordinary-root-gap statement: both turn gaps are divisible by \(m\) and are units modulo \(p_s,p_0\). For a general cubic, (12) is a score-chord statement; ordinary gap divisibility requires a separate permutation-polynomial hypothesis.

One may also discard the \(O(1)\) values of \(m\) dividing the fixed \(t\). This keeps the two cross-score banks distinct modulo \(m\), but the turn construction itself never required \(m\mid t\).

## 4. Weighted reuse at the same exact level

Fix one native exact level \(t\) from \(\mathcal L_{\rm native}\), one good \((p_s,m)\), and its vertex-disjoint external path family \(\mathcal Q_{t,p_s,m}\) from (9)–(12). Let \(\mathcal B_t\) be **any** family of actual eight-root objects at this same exact integer level \(t\), using roots from the same original input. No assumption is made that their eight roots belong to the native cycle carrier.

For a fixed \(B\in\mathcal B_t\), at most eight paths in \(\mathcal Q_{t,p_s,m}\) meet its eight physical roots, because the paths are pairwise vertex-disjoint. Hence

\[
\#\{Q\in\mathcal Q_{t,p_s,m}:V(Q)\cap V(B)=\varnothing\}
\ge |\mathcal Q_{t,p_s,m}|-8
\gg n^{\gamma_1-o(1)}. \tag{13}
\]

For arbitrary nonnegative weights \(w_B\), this gives the exact weighted lower

\[
\boxed{
\sum_{B\in\mathcal B_t}w_B
\#\{Q\in\mathcal Q_{t,p_s,m}:V(Q)\cap V(B)=\varnothing\}
\ge (|\mathcal Q_{t,p_s,m}|-8)
\sum_{B\in\mathcal B_t}w_B.
} \tag{14}
\]

Thus an independent external two-turn path can be reused at the same exact layer without paying a root-overlap factor depending on the weights or on the size of \(\mathcal B_t\). Its endpoints are genuinely outside each eight-root object; the two increments retain the native \((p_0,t,T,\eta)\) provenance and the independent \(m\)-mark.

This is precisely the useful complement to the smaller-p packet: if its eight roots are globally injective in \(P\bmod p_s\), no reordering of those eight roots can create an internal \(p_s\)-score chord. The external path does not try to do that. It supplies two new \(m\)-turn score chords, disjoint from the eight roots and \(p_s\)-unit for the good small primes.

## 5. Prime-bank multiplicity and the exact limitation

Choose a prime bank

\[
\mathcal M=
\left\{m\equiv2\pmod3:
\tfrac12 n^{\gamma_1-\epsilon_m}\le m\le n^{\gamma_1-\epsilon_m}
\right\},
\qquad 0<2\epsilon_m<\gamma_1.
\]

By the prime number theorem in this progression,

\[
|\mathcal M|\gg n^{\gamma_1-\epsilon_m}/\log n.
\]

For each native layer \(t\), every \(m\in\mathcal M\) except \(O(1)\) divisors of \(t\) is available. A fixed nonzero turn score has only \(O(1)\) prime divisors in \(\mathcal M\), since its height is polynomial in \(n\). Thus summing the external tags over this bank does not create an unbounded label multiplicity.

The proved conclusions are:

1. At least \(n^{1+\Delta/2-o(1)}\) distinct exact levels have a high-p native cell.
2. Each such level supports, for a polynomial bank of prescribed \(m\)'s, a vertex-disjoint external path family of size \(n^{\gamma_1-o(1)}\).
3. For every eight-root object already on that exact level, the external paths are reusable by arbitrary nonnegative weights with the lower (14).
4. For all but a power-small fraction of an independent small-prime bank, the two external turn scores can also be required to be units modulo that small prime.

**Not proved:** the small-p curved-score packet currently has a different carrier. Its note supplies a common quadratic digit chart and p-injective root/value support, but it does not give a lower bound for the exact-level weight

\[
\sum_{t\in\mathcal L_{\rm native}}W_{\rm small}(t).
\]

Therefore (14) is a same-layer transfer theorem, not a proof that the two distinct witnesses already overlap on a positive fraction of their mass. Also, one external two-turn path is not itself a q-side two-chord block with subtotal \(t\); it is an independent three-edge prediction package.

There is a second precise hot-prime caveat: (11) handles almost every \(p_s\) in an independently chosen bank. If a later B07 step forces \(p_s\) to be one of the \(O(1)\) prime divisors of this particular \(t\), the average estimate alone does not guarantee that this specific divisor is good. That is the remaining hot-divisor test, not a reason to multiply a third prime into \(t\).

## 6. Regression and next discriminating test

The standard-library regression in \`experiments/native_turn_external_path_reuse_checks.py\`:

- replays the five exact \(P(X)=X^3\), \(p_0=101\), \(t=187759\) prescribed-turn fixtures for \(m=2,3,5,7,11\);
- checks both exact turn increments, their \(m\)-divisibility and \(p_0\)-unit status;
- tests the vertex-disjoint path matching inequality and the weighted externality bound on a deterministic overlapping hypergraph.

This is a finite check of the local identities and combinatorial reuse lemma, not of the asymptotic A05 extraction.

**Next:** compute or bound the exact-level weight \(W_{\rm small}(t)\) of the smaller-p packet on the native level bank \(\mathcal L_{\rm native}\). The discriminating alternatives are:

- prove a power-sized overlap \(\sum_{t\in\mathcal L_{\rm native}}W_{\rm small}(t)\), retaining the actual p-injective support and exact scalar levels; or
- construct a genuine root set where the two level supports separate while both local constructions survive.

In parallel, test whether the \(O(1)\) small-prime divisors of a hot native level can all be hot for its external turn paths, using actual root-class incidence rather than an average over unrelated primes.
