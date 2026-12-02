# B07 checkpoint — near-N independent two-prime repeat cut

**Status: PROVED conditional counting cut; not a closure of the unrestricted eighth moment.**  
This checkpoint records a new exact-divisor upper for the eight-root open-repeat stratum, together with the precise near-N hypotheses it needs. It deliberately does not promote the near-N prime/matching input to a theorem: that extraction is still the next interface to prove.

## 0. Source pins and ownership

- B07 task packet: commit \`792af678b1bfa5c2c870be0521b5771879d0af8f\`, file \`auxiliary/2026-12-02/B07.md\`, blob \`69c2c71316b9d33adb5b425d4a02ffe9e2a64b2d\`.
- Live main at this pass: \`e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d\`.
- High-fold physical core: \`notes/fixed-ratio-highfold-physical-core.md\`, blob \`f3cf3e311162f4006dccb2a7f6c61144f7b0a7c9\`.
- Independent actual prime-stride inverse: \`notes/independent-prime-stride-inverse.md\`, blob \`49c7aa75b3c986ee50c6bbffb6e194256d1c1bbd\`.
- Two-switch seed: \`notes/support-two-switch-conic.md\`, blob \`9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776\`.
- Adjacent fifth-scale two-switch cut: \`notes/opposite-axis-two-switch-joint-cut.md\`, blob \`504fcd2fb29ce2d7fd9cc603c6f9f0905cc9a397\`.
- Pointwise fixed-anchor obstruction: \`notes/open-coherent-crt-fixed-label-obstruction.md\`, blob \`11d72e1396a773ca15b66aa6bafc2d3dfa0419ee\`.
- A05 matching interface (branch head \`1bd2c3dd46d22f9faf03736f6622535a50b45d83\)): \`checkpoints/a05-rooted-star-and-matching-interface.md\`, blob \`6615447e02fa5c90edbcf18dcc4852e3b25794d4\`.
- A05 eight-distinct reduction: \`checkpoints/a05-weighted-endpoint-disjoint-reduction.md\`, blob \`c48e12e4e7e8adde806348404aa666783b8d9ffd\`.
- A08 row-gluing obstruction (branch head \`5d75f132436caabe1030a3c224105e76aada2202\`): \`checkpoints/a08-independent-first-prime-row-gluing.md\`, blob \`9077a6fc546db0e6fe4591dd58c6887dcb5e188d\`.

Only files under \`auxiliary/B07/\` are changed on this branch. No main handoff, A-owner log, or upstream repository is edited.

## 1. Exact model

Let \(C\subset[1,M]\cap\mathbb Z\), \(|C|=N\), and let \(f\in\mathbb Z[X]\) be a fixed cubic with nonzero leading coefficient, injective on \(C\). Put \(S=f(C)\). Assume the high-fold core condition

\[
             |2S-2S|\le N^{3-\delta},\qquad 0<\delta<1.
\]

Assume polynomial density/height: \(M\le N^{C_0}\) for a fixed \(C_0\). The standard exact binary cubic-difference bound then gives, for every \(\eta>0\),

\[
L:=\sup_{c\ne0}\#\{(x,y)\in C^2:f(x)-f(y)=c\}
       \ll_{f,\eta} M^\eta=N^{o(1)}.
\tag{1}
\]

Indeed, for \(h=x-y\ne0\), \(f(x)-f(y)=hQ_h(y)\), where \(Q_h\) is a genuine quadratic. Thus \(h\mid c\), and each signed divisor \(h\) gives at most two values of \(y\). The bound is \(O_f(\tau(|c|))\). Injectivity on \(C\) ensures that every distinct-root chord has nonzero score.

Let \(\mathcal P,\mathcal Q\) be disjoint banks of primes with scales \(P_0,Q_0=N^{1-o(1)}\), each containing \(\gg P_0/\log N\) and \(\gg Q_0/\log N\) primes respectively. Constant-factor bands around \(N\) are the main case. Every nonzero level below has height \(O(M^3)\), so it has only \(O_{C_0}(1)\) prime divisors in either bank.

The records of interest have an exact nonzero subtotal

\[
d=f(a)-f(b)+f(c)-f(e)\in (2S-2S)\setminus\{0\}.
\]

A p-side record uses two nonzero actual p-chords, so \(p\mid d\). A q-side record uses two nonzero actual q-chords, so \(q\mid d\). The open conditions require the q-prime to be a unit on the p-side chord lengths/vertical scores and the p-prime to be a unit on the q-side ones. The eight-root repeat is a pair of such four-root records with the same exact \(d\), all eight actual roots distinct.

The open and eight-distinct conditions will be dropped in the upper bounds below. This only enlarges the counted family.

## 2. A near-N transverse difference list

For a prime \(q\in\mathcal Q\), define the *actual score-difference list*

\[
D_q=\{c\in(S-S)\setminus\{0\}:q\mid c\}.
\]

Each nonzero \(c\in S-S\) has \(O_{C_0}(1)\) prime divisors in \(\mathcal Q\), since \(|c|\ll M^3\le N^{3C_0}\) and \(q\ge N^{1-o(1)}\). Hence

\[
                    \sum_{q\in\mathcal Q}|D_q|\ll_{C_0}N^2.
\tag{2}
\]

For any fixed \(\varepsilon>0\), the number of primes with
\[
                    |D_q|>N^{2+\varepsilon}/Q_0
\]
is \(O(Q_0N^{-\varepsilon})\). This is an \(o(1)\) fraction of the prime bank. Thus, for a proportion \(1-o(1)\) of near-N q-primes,

\[
                    |D_q|\ll N^{2+\varepsilon}/Q_0
                           =N^{1+\varepsilon+o(1)}.
\tag{3}
\]

This choice is global in \(S\), not adapted to a tested record. It can be intersected with any existing positive-density prime restrictions (fixed congruence classes, avoidance of finitely many coefficient primes, etc.). If the upstream lower is uniform over the independent prime bank, this deletion retains a \(1-o(1)\) fraction of its prime pairs.

A useful fixed-prime fallback is already present in the high-fold core: for every integer \(q\) and the prescribed small-sumset core,
\[
 |S\bmod q|\cdot |(S-S)\cap q\mathbb Z|
                 \le N^{3-\delta/2}.
\]
So a specified q with \(|S\bmod q|\ge N^{1-\sigma}\) also has
\[
 |D_q|\le N^{2-\delta/2+\sigma}.
\]
This is weaker than (3), but does not require selecting q from a prime bank.

## 3. The exact-level two-prime divisor budget

Let
\[
\mathcal D=(2S-2S)\setminus\{0\},\qquad
\mathcal D_{p,q}=\{d\in\mathcal D:pq\mid d\}.
\]

For every \(d\in\mathcal D\), there are \(O_{C_0}(1)\) p-divisors from \(\mathcal P\) and \(O_{C_0}(1)\) q-divisors from \(\mathcal Q\). Therefore

\[
       \sum_{p\in\mathcal P}\sum_{q\in\mathcal Q}
                  |\mathcal D_{p,q}|
            \ll_{C_0}|\mathcal D|
            \le N^{3-\delta}.
\tag{4}
\]

There are \(\gg P_0Q_0/(\log N)^2=N^{2-o(1)}\) independent prime pairs. Markov gives, for every fixed \(\varepsilon>0\), all but an \(o(1)\) fraction of pairs satisfying

\[
                    |\mathcal D_{p,q}|
                         \le N^{3-\delta+\varepsilon}/(P_0Q_0)
                         =N^{1-\delta+\varepsilon+o(1)}.
\tag{5}
\]

This is the key joint budget: it counts actual nonzero integer levels divisible by both labelled primes. It does not replace the level by a residue class, and it never assigns prime divisors to \(d=0\).

The good-pair condition (5) and the good-q condition (3) fail on \(o(1)\) fractions of their respective banks. Their intersection still contains \(1-o(1)\) of the independent prime pairs.

## 4. Per-level record bounds and the eight-root repeat cut

Fix a good pair \((p,q)\) and a nonzero \(d\in\mathcal D_{p,q}\).

### p-side matching

Let \(\mathcal M_p\) be an actual endpoint-disjoint matching of nonzero p-chords in \(C\). It has at most \(N/2\) unoriented edges, hence at most \(N\) oriented edges. A p-side four-root record is an ordered pair of distinct oriented matching edges whose exact scores sum to \(d\).

Expose the first oriented edge in at most \(N\) ways. The second chord must have the prescribed nonzero score \(d-c\), so (1) gives at most \(L\) actual lifts. Consequently

\[
                         K_p(d)\le NL.
\tag{6}
\]

This only uses the endpoint-disjoint matching; no residue independence is assumed.

### q-side transverse bank

A q-side record consists of two nonzero actual q-chords with exact score sum \(d\). Expose the first chord score \(c\). Since its actual gap is divisible by q, \(c\in D_q\). For each such \(c\), there are at most \(L\) actual first chords; the second score is the fixed nonzero integer \(d-c\), with at most \(L\) lifts. Thus

\[
                         K_q(d)\le |D_q|L^2.
\tag{7}
\]

The exactness matters: because \(q\mid d\) and \(q\mid c\), the second score is also q-divisible. The open condition on the opposite block is not being silently used as a substitute for this divisibility.

Combining (3), (6), and (7),

\[
 \#\{(B_p,B_q):d(B_p)=d(B_q)=d\}
       \le K_p(d)K_q(d)
       \ll N^{2+\varepsilon+o(1)}.
\tag{8}
\]

This counts a superset: it permits internal or cross-block endpoint repeats and ignores the open restrictions. It therefore upper-bounds the genuine eight-distinct open repeats.

Summing over the exact level list (5), for a fixed good pair,

\[
\boxed{\quad
\mathcal R_{p,q}^{\rm open,8}
       \ll N^{3-\delta+2\varepsilon+o(1)}.
\quad}
\tag{9}
\]

Taking \(\varepsilon\) arbitrarily small gives \(N^{3-\delta+o(1)}\) per good near-N pair. If the p-side matching has \(N^{1+\kappa}\) oriented edges rather than \(O(N)\), replace the exponent in (9) by \(3-\delta+\kappa+o(1)\); the saving persists when \(\kappa<\delta\).

For the union over all good labelled pairs, each nonzero \(d\) has only \(O_{C_0}(1)\) possible \((p,q)\) labels, so (8) also gives

\[
\boxed{\quad
\mathcal R_{\rm all\ labels}^{\rm open,8}
       \ll N^{5-\delta+o(1)}.
\quad}
\tag{10}
\]

No extra factor \(N^2\) is paid for the prime labels. Conversely, (9) is a fixed-pair estimate and must not be multiplied by all prime pairs unless one has first returned to the exact per-level label multiplicity in (10).

## 5. What is new, and what is not

The positive exponent is paid in two explicit places:

1. The exact level list is \(N^{1-\delta+o(1)}\), not \(N^{3-\delta}\), for almost every fixed near-N prime pair, by the joint divisor budget (4).
2. The transverse q-side chord list has only \(N^{1+o(1)}\) distinct exact score differences, by (2)–(3). Each difference has only \(M^{o(1)}\) actual endpoint lifts.

The argument retains the actual nonzero subtotal, both prime labels, and the actual endpoint lifts throughout. It does not multiply independent-label heuristics.

It does **not** prove that the main high-fold core necessarily supplies a near-N p-chord matching and a uniform positive lower over the near-N q-bank. The currently pinned independent-prime inverse is a near-sixth-moment theorem with its displayed scale restriction \(P_j\le N^{1-8\delta}\); it does not by itself provide this near-N/fifth-scale input. The high-fold physical core supplies the small difference set, not the missing prime matching. This is the main remaining interface.

Nor does (9) bound every eight-distinct collision in \(E_8\): it bounds only the labelled two-bank open stratum. A05's weighted endpoint-disjoint reduction says the eight-distinct form is the true global obstruction, but no theorem yet says all its mass enters this B07 stratum.

A pointwise fixed-anchor estimate is also not claimed. Main already has an explicit family with \(\gg N/q\) coherent open paths at one fixed level, one fixed label triple, and one fixed outer block; it refutes the naive per-anchor budget while remaining compatible with averaged estimates. The present count is an averaged exact-level/prime-bank cut, not a pointwise anchor cut.

## 6. Third-modulus audit: a third near-N prime on the same level is usually impossible

Let \(\mathcal R\) be a third disjoint near-N prime bank. For every \(d\in\mathcal D\), it has only \(O_{C_0}(1)\) divisors in each of the three banks. Hence

\[
 \sum_{p\in\mathcal P,q\in\mathcal Q,r\in\mathcal R}
       |\{d\in\mathcal D:pqr\mid d\}|
             \ll_{C_0}|\mathcal D|\le N^{3-\delta}.
\]

There are \(N^{3-o(1)}\) prime triples. Therefore the fraction of triples admitting even one nonzero exact level divisible by \(pqr\) is \(O(N^{-\delta+o(1)})\). A third independent near-N prime required to divide the *same exact subtotal* is thus absent for almost every triple. It is not legitimate to multiply a third near-N label into the two-prime lower.

If the third scale is \(R_0=N^\kappa\) rather than near N, the average number of exact levels per \((p,q,r)\) is at most \(N^{1-\delta-\kappa+o(1)}\). This leaves room at the level-support stage only for \(\kappa<1-\delta\); the other analytic and repeat-error margins can be stricter. Alternatively, a third prime may be useful if it marks a new actual edge without being required to divide the same subtotal. That requires a genuine two-block/three-edge prediction, not an independent-label product.

## 7. Regression and exponent ledger

The standard-library script \`prime_level_regression.py\` checks:

- exact prime-divisor incidence for a finite \(2S-2S\) support;
- the exact cubic pair-lift bound on a deterministic root set;
- the per-level inequalities \(K_p(d)\le NL\) and \(K_q(d)\le |D_q|L^2\);
- the open and eight-distinct subcounts as subsets of the unrestricted per-level product.

The sample is a finite arithmetic regression only. It is not an asymptotic small-sumset example and is not used as proof.

Finite output (deterministic seeds):

- Level-divisor sample: \(N=30\), 7 p-primes and 13 q-primes; maximum p/q label multiplicities per nonzero level are both 4; total prime-pair/level incidences are 5,040 over 190,530 levels.
- Chord-lift sample: \(N=80\), \(p=83,q=311\), a 22-edge p-matching, 28 q-divisible distinct score differences, and maximum actual pair-lift multiplicity 1. There are 2 common open levels and 8 open block pairs; this sample has 0 eight-distinct pairs. Every per-level inequality passes. This is a sanity check, not an asymptotic witness.

| Input | Bound |
|---|---:|
| \(|2S-2S|\) | \(N^{3-\delta}\) |
| p-side oriented matching size | \(N^{1+o(1)}\) |
| good q difference list | \(N^{1+o(1)}\) |
| repeats per exact level | \(N^{2+o(1)}\) |
| levels for a good fixed \((p,q)\) | \(N^{1-\delta+o(1)}\) |
| repeats for a good fixed pair | \(N^{3-\delta+o(1)}\) |
| all labelled pairs, using \(O(1)\) labels per nonzero d | \(N^{5-\delta+o(1)}\) |

## 8. Next active subclaim

1. Verify that the actual near-N construction supplies an endpoint-disjoint p-chord matching and a q-prime bank with a lower that is uniform enough to discard the \(o(1)\) bad q's and bad \((p,q)\) level lists. This is the missing transfer; do not cite the near-sixth \(N^{1-8\delta}\) result as if it already did it.
2. If this transfer fails, test whether the mass concentrates on the exceptional prime pairs from (3) or (5). Any obstruction must retain actual roots, exact nonzero d, both prime labels, and the open conditions.
3. For the next modulus, first test a same-edge q/r contact or a true three-edge prediction. A third near-N prime required on d is ruled out for almost every prime triple by §6.

The accepted conclusion of this round is (9)–(10), conditional on the stated near-N matching/bank input. The unrestricted scalar eighth remains OPEN.


## 9. Many native exact levels and weighted external turn-path reuse

Main advanced to \`c5891c893bfd99bab1bbeff465b74a6353b2e360\`; B07 stayed on its own branch and did not merge main. The latest Issue #17 direction was followed: do not seek a third near-N divisor of the same level; compare the high-prime native ring's companion-turn source with the smaller-p eight-root packet.

New checkpoint:
- \`checkpoints/many-exact-layers-and-external-turn-reuse.md\`
- \`experiments/native_turn_external_path_reuse_checks.py\`

The proof combines A05's
\[
\sum_{p,t}m_{p,t}^2\ge n^{5+\delta_*/2-o(1)}
\]
with \(\sum m_{p,t}\ll n^{4+o(1)}\), the exact cell cap \(m_{p,t}\ll n^{2+o(1)}\), and the \(n^{\delta_*/4+o(1)}\) row cap. It yields at least
\[
n^{1+\delta_*/2-o(1)}
\]
distinct exact levels with a cycle-rich high-prime native cell. Each such level admits a polynomial bank of prescribed independent turn moduli \(m\), without requiring \(m\mid t\).

For each cell and prescribed \(m\), the native cycle packing has \(n^{1+\gamma_1-o(1)}\) edge-disjoint cycles. A fixed physical root occurs in at most \(n^{1+o(1)}\) native records, so greedily selecting vertex-disjoint cycles gives \(n^{\gamma_1-o(1)}\) disjoint three-edge/ten-root paths. Each path has two exact turn increments, both \(m\)-divisible and native-\(p_0\)-units. For all but \(O(n^\eta)\) primes in an independent small-prime bank, all but \(n^{-\eta}\) of the cycles are also small-prime units; this is the explicit hot-prime exponent.

For any eight-root object \(B\) already at the same exact level \(t\), at most eight paths in the vertex-disjoint family meet \(B\). Therefore arbitrary nonnegative weights \(w_B\) satisfy
\[
\sum_Bw_B\#\{Q:V(Q)\cap V(B)=\varnothing\}
\ge (|\mathcal Q|-8)\sum_Bw_B
\gg n^{\gamma_1-o(1)}\sum_Bw_B.
\]
This proves weighted external-endpoint reuse on a shared exact layer. It does not claim that one external path alone is a q-side two-chord block with subtotal \(t\).

Finite regression passes: five exact \(P(X)=X^3\), \(p_0=101\), \(t=187759\) turn fixtures for \(m=2,3,5,7,11\), plus the ten-root path matching/weighted-externality check.

**Remaining interface:** the high-prime native levels and the smaller-p curved-score packet are still different carriers. The latter note does not yet lower-bound its exact-level weight on the native level set \(\mathcal L_{\rm native}\). Also, the small-prime average does not certify a particular small prime forced to divide a fixed \(t\), since there are only \(O(1)\) such divisors. Next attack the exact-level overlap \(W_{\rm small}(t)\) and the hot-divisor/root-class case; do not silently identify the two witnesses.


## 10. Exact three-edge prediction and hot-divisor boundary

New checkpoint:
- `checkpoints/three-edge-prediction-and-hot-divisor-boundary.md`
- `experiments/three_edge_prediction_checks.py`

The native ten-root path has a more precise interpretation. In native orientation its three records are
`(X1,X2,a1,b1)`, `(X3,X2,a2,b2)`, `(X3,X4,a3,b3)`, all at the same exact level (t). The first and third records are disjoint and themselves form a genuine eight-root collision at level (t). The middle record is a third same-level bridge. The two actual turn increments are
[
D_1=P(b_1)-P(b_2),qquad D_2=P(a_2)-P(a_3),
]
and the exact residual identity is
[
t=D_1+D_2+R,qquad R=P(X_1)-P(X_4)-P(a_1)+P(b_3).
]
Thus the path is a true two-increment/three-edge prediction; it is not falsely promoted to a two-q-chord block with subtotal (t).

For any same-level eight-root object (B), the existing vertex-disjoint family gives (gg n^{gamma_1-o(1)}) completely external ten-root predictions, and the two-increment decoder makes their ordered ((D_1,D_2)) labels distinct up to (M^{o(1)}). The weighted lower (14) is unchanged.

The mandatory hot-divisor fixture is explicit:
[
t=187759=11cdot13^2cdot101,quad p_0=101,quad
m=11,quad (D_1,D_2)=(1896642,908424).
]
Both increments are divisible by the hot divisor 11 of (t), but remain units modulo (p_0=101). The new regression checks the ten distinct roots, the outer eight-root identity, the middle same-level record, the exact residual identity, and this hot-divisor countercontrol for (m=2,3,5,7,11); it passes.

The root-class capacity audit also shows why the crude hot-prime argument is insufficient: for (p_sasymp n^{1+delta/2}) and (masymp n^{gamma_1}), a single (Pmod p_sm) class can still hold more than the (n^{gamma_1}) disjoint paths when the two excess parameters are aligned and (delta<1). The hot-divisor proof must use the fixed native selectors, not only ambient root occupancy.

**Next:** test a p_s-divisible turn pair inside the exact ((p_0,t,T,eta)) incidence, and try to rerun p_s-injective root/value/derivative thinning inside one fixed native cell. The cross-witness weighted overlap (W_{m small}(t)) remains OPEN; the two carrier supports are not identified.


## 11. Strengthen weighted externality: retain the edge-disjoint cycle family

New checkpoint:
- `checkpoints/edge-disjoint-cycle-weighted-externality.md`

Correction to checkpoint 09's vertex-disjoint extraction: it is not needed for external reuse. The prescribed-turn theorem already supplies (n^{1+\gamma_1-o(1)}) edge-disjoint physical cycles. A fixed physical root belongs to at most (n^{1+o(1)}) native records in the cell; since the cycles are edge-disjoint, it can therefore occur in at most (n^{1+o(1)}) packed cycles. For any eight-root object (B), at most (8n^{1+o(1)}) cycles meet its roots. Taking one three-edge path per cycle leaves
[
n^{1+\gamma_1-o(1)}-8n^{1+o(1)}
gg n^{1+\gamma_1-o(1)}
]
external paths for every B.

Hence the arbitrary nonnegative weighted lower improves from (n^{\gamma_1-o(1)}sum_Bw_B) to
[
sum_Bw_B\#\{Q:V(Q)\cap V(B)=\varnothing\}
\gg n^{1+\gamma_1-o(1)}\sum_Bw_B.
]
The two-increment decoder gives the same lower for distinct ordered ((D_1,D_2)) labels. The independent small-prime unit filter survives: subtracting the (n^{1+o(1)}) paths meeting B is still negligible against (n^{1+\gamma_1-o(1)}).

Updated regression `experiments/native_turn_external_path_reuse_checks.py` now checks a deliberately overlapping path family using only a per-root incidence cap, in addition to the earlier vertex-disjoint matching check. Both finite regressions and all five exact turn fixtures pass.

This is a stronger conditional same-layer transfer. It does not resolve the exact-level overlap or the fixed-layer hot-divisor case.


## 2026-12-02 continuation 12 — rooted two-level strip path code

- Read the latest fifth-threshold strip source `notes/support-rooted-private-score-strip.md` (support commit `38a5eb074ebb18893b1d7643bf6feb463d38fc8a`) and the latest Issue #17 direction. Kept the three original strip alternatives separate.
- Rejected the naive two-row C4 as a two-coordinate code: one turn is the fixed difference (b_1-b_2=t_2-t_1). Instead use three moving rows (r_0,r_1,r_2) with (u_r=a-c_r) and the two exact increments (Delta_1=u_{r_0}-u_{r_1}), (Delta_2=u_{r_1}-u_{r_2}).
- Refined selected-prime privacy to the FULL admissible switched-bank divisor sets (mathcal Q_r). Each row has (O(1)) such primes. A (sqrt L) degree split gives either a common (q) on (ge L^{1/2}) rows (which forces moving-root privacy by the source pair-codegree bound), or (ge L^{1/2-o(1)}) rows with pairwise disjoint full divisor sets. The latter retains either full moving-root privacy or the one-common-root alternative.
- Proved the exact prime behavior: common (q) divides both increments and is a unit on both fixed levels; in the private case the adjacent row primes are units on the corresponding increment and both fixed levels. The common-root case turns the increments into genuine binary score differences of the other endpoints in the shared slot.
- Proved an (M^{o(1)}) rooted fibre bound after fixing the physical middle-row chord and ((Delta_1,Delta_2)). Also proved exact (mathbb Q)-polynomial curve avoidance for any anchor-dependent pre-supplied menu of (S) degree-(le d) curves with (Sdll L_*), where (L_*ge n^{delta/2-o(1)}). No finite-field curve avoidance is claimed.
- Added `checkpoints/rooted-two-level-strip-path-code.md` and `experiments/rooted_two_level_strip_path_code.py`; exact finite fixture passes all identities and root/prime checks. The unrestricted scalar eighth remains open.
- Next: test this rooted code against B08's joint-shape/dual-switch map and B04's shared-anchor jet menu, preserving the original four row denominators.
