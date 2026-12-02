# A05 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/6

Branch: `research/a05-deterministic-core`

Workstream: deterministic hereditary good core / fixed-ratio selector inverse

## CLAIM

**A05 has a proved generic extraction theory and a sharp fixed-ratio structural reduction.  The unrestricted scalar eighth remains OPEN.**

### Generic deterministic-core results

1. Same-side repeated roots and all shared-endpoint same-level record pairs are analytically target-sized; the genuinely difficult weighted form is the eight-distinct / endpoint-disjoint part.
2. The random physical selector has an exact finite conditional-expectation derandomization.
3. Matching number is the correct elementary hereditary parameter: if every fixed-level four-record hypergraph has matching number at most (K), then
   [
   int|F|^8ll M^eta(1+K^2)|w|_2^8.
   ]
4. If every nonzero fixed level has at most (B) records, the ambient roots admit a deterministic partition into
   [
   O(B^{1/4})
   ]
   hereditary weighted-good classes; equivalently one obtains a good subset of size
   [
   gg N B^{-1/4}.
   ]
5. The generic exponent (3/4) is sharp.  There are critical-height inputs with maximal physical expansion and linear fixed-level matching number, while every hereditary diagonal core has size at most (N^{3/4+o(1)}).

Therefore a generic near-linear hereditary core is false.  Any better extraction must use the extra structure of a hypothetical spectral counterexample.

### Fixed-ratio high-branch results

Let the fixed-ratio counterexample excess be (n^{5+delta}).

6. The fixed-ratio high-fold core plus the deterministic coloring bridge would close the branch if the fixed-level exponent improved below
   [
   n^{1+delta/2-o(1)}.
   ]
7. Logarithmic matching entropy is **not** an easier power-saving target on the actual high branch.  A level with
   [
   m=n^{1+gamma+o(1)}
   ]
   has, for (L=O(log M)),
   [
   mathfrak M_L(t)=m^L n^{o(L)},
   ]
   because each physical root lies in only (M^{o(1)}n) records.  Since the current branch forces
   [
   mge n^{1+delta/2-o(1)},
   ]
   it already saturates the coloring entropy threshold.
8. Shared-endpoint pairs satisfy
   [
   sum_t m_t^2/
u_tll M^eta n^5,
   ]
   so after trimming the heavy branch every surviving heavy level has
   [
   
u_tge n^{delta/2-o(1)}.
   ]
   The same holds inside the super-fifth same-first-prime collision reservoir.
9. The colored reservoir
   [
   sum_{p,t}m_{p,t}^2=n^{5+delta/2-o(1)}
   ]
   forces one actual same-prime / same-exact-level cell
   [
   mathcal E_{p_0,t_0}
   ]
   with
   [
   m:=|mathcal E_{p_0,t_0}|
   ge n^{1+delta/2-o(1)}.
   ]
10. Inside this canonical cell, after fifth-scale conflict deletions, there is a family of
    [
    n^{delta/2-o(1)}
    ]
    pairwise endpoint-disjoint records that is simultaneously rainbow in
    [
    g, j, j', h, A, B, C, R, Omega,
    ]
    widely separated / noncommensurable in the A07 product, resultant and A01 determinant coordinates, off the corrected tangent locus, outside cross-gap divisibility, and nondegenerate in both A03 pair-code coordinates.
11. Keeping root reuse instead of thinning everything to a matching yields a second exact dichotomy.  If
    [
    m=n^{1+gamma+o(1)},
    ]
    then for any threshold (D=n^{1-sigma}), either:
    - polynomially many reused physical roots support large **rainbow sunflowers** whose petals share only the center and are distinct in (h,A,B,R,Omega); or
    - the cell contains an amplified endpoint-disjoint matching of size
      [
      n^{gamma+sigma-o(1)}.
      ]
    With (sigma=gamma/2), this is
    [
    n^{gamma-o(1)}
    ]
    rich centers with (n^{1-gamma/2-o(1)}) petals, or a matching of size (n^{3gamma/2-o(1)}).

The surviving obstruction is therefore no longer random-selection entropy, rooted degree, one prime row, one gap, one defect row, or one resultant/determinant row.  It is a genuinely **cross-row signed/root-reuse problem inside one actual ((p,t)) cell**.

## IMPACT

A05 has eliminated the following as viable final strategies:

- generic near-linear derandomization;
- repeating conditional expectation / ordinary discrepancy with the old completion table;
- controlling raw rooted degree (B_3);
- using broad (h,q,R) support alone;
- hoping large matching number itself is exceptional;
- treating logarithmic matching entropy as a weaker fixed-power substitute for the bad-level problem;
- one-row or fixed-gap explanations of the canonical cell.

The fixed-ratio problem is now aligned with A01's exact remaining harmonic obstruction: coherent signed summation across many genuine first-prime rows before absolute values, or the equivalent affine-center / dual-hyperbola code.

## PROOF / MECHANISM

### Shared endpoints self-absorb

For four-distinct records, all same-level pairs sharing a physical root cost
[
O(M^eta n^5).
]
In the weighted form, a specified shared endpoint reduces to a sixth moment and self-absorbs using the binary weighted fourth moment plus (L^4)-(L^8) interpolation.

### Matching selector

A maximal matching on one level gives a vertex cover of at most (4K) roots.  Assign every level record to one cover root and use Cauchy plus the shared-root sixth-moment bound.  Avoiding logarithmic matchings by root coloring gives the deterministic hereditary partition.

### Entropy saturation

For one level with (m) records, a chosen record forbids only (O(M^eta n)) further records through endpoint overlap.  Hence an ordered (L)-matching can be built in
[
prod_{k<L}(m-O(kM^eta n))
]
ways.  When (m/n) is a fixed power and (L=O(log M)), this is (m^L n^{o(L)}).

### Canonical cell

From
[
sum_{p,t}m_{p,t}^2=n^{5+delta/2-o(1)},
qquad
sum_{p,t}m_{p,t}le n^{4+o(1)},
]
one cell has (mge n^{1+delta/2-o(1)}).

Inside that cell, every conflict family already paid at the fifth scale contributes only (M^{o(1)}nm) pairs.  This includes endpoint overlap, equal (h), near/commensurable (A,B,C,R,Omega), cross-gap divisibility, corrected tangent-near pairs, A03 zero-code branches, and now equal first-prime row (g) or exact gaps (j,j').  Caro--Wei/Turán therefore extracts the cross-row rainbow family of size (m/n).

### Star-or-matching

Every root degree is (O(M^eta n)), every fixed two-root codegree is (M^{o(1)}), and at a fixed root each fixed (h,A,B,R,Omega) fibre is (M^{o(1)}).  This gives the rainbow-sunflower / amplified-matching dichotomy.

## EXPONENT LEDGER

At critical height (M=n^{2+o(1)}):

- generic fixed-level completion: (Ble n^{2+o(1)});
- generic selector from this bound: (n^{1/2-o(1)});
- conjectural sharp fixed-level linear bound: (Ble n^{1+o(1)});
- resulting generic hereditary core: (n^{3/4-o(1)}), exponent-sharp;
- fixed-ratio marked mass: (n^{4-o(1)});
- retained heavy level threshold: (n^{1+delta/2-o(1)});
- same-((p,t)) collision energy: (n^{5+delta/2-o(1)});
- canonical cell size: (mge n^{1+delta/2-o(1)});
- baseline clean cross-row rainbow extraction: (m/nge n^{delta/2-o(1)});
- pair-code support generated by that family: at least (n^{delta-o(1)}).

## OBSTRUCTIONS / FAILED CANDIDATES

1. **REFUTED:** every critical input has a near-linear hereditary core.
2. **REFUTED:** large physical additive expansion removes the (3/4) obstruction.
3. **REFUTED:** broad (h,q,R) support forces small rooted degree.  The exact rooted-star identity
   [
   (9s^4)^3-(9s^4-3s)^3-(9s^3-1)^3=1
   ]
   produces broad-label stars.
4. **REFUTED as a shortcut:** abstract label-only DRC/codegree forcing (A04).
5. **NOT A WEAKER FIXED-POWER TARGET:** logarithmic matching entropy.  A power-superlinear level saturates it.
6. **GENERICALLY SHARP:** linear fixed-level matching number.  The nonlinear fixed-(h) family gives (
u_tasymp n) under critical density, maximal expansion and full-length gaps.
7. **A08 frontier:** known same-prime active-row constructions can be linear and can vary exact gap pairs, but the strongest nonlinear family still fixes (h); divisor barriers prevent stacking its binary/two-cube layers into the polynomially broad (h)-rainbow package forced here.

## DURABLE FILES

Core generic selector:
- `notes/deterministic-selector-derandomization-and-exponent-barrier.md`
- `notes/a05-matching-selector-hereditary-weighted.md`
- `notes/a05-three-quarter-obstruction-with-large-expansion.md`
- `notes/a05-linear-matching-sharpness-from-nonlinear-fixed-h.md`
- `notes/a05-good-coloring-fixed-ratio-closure.md`
- `notes/a05-logarithmic-matching-entropy.md`

Structural obstructions / reductions:
- `notes/a05-rooted-star-broad-label-obstruction.md`
- `notes/a05-shared-endpoint-pairs-target-scale.md`
- `notes/a05-heavy-branch-forces-large-matchings.md`
- `notes/a05-clean-monochromatic-rainbow-matching.md`
- `notes/a05-canonical-same-prime-bad-level.md`
- `notes/a05-star-or-matching-dichotomy.md`
- `notes/a05-matching-entropy-saturation-on-bad-level.md`
- `notes/a05-row-gap-rainbow-canonical-matching.md`

Matching checkpoints and exact finite regressions are in `checkpoints/` and `experiments/`.

## NEXT

**Highest-value A05 successor: preserve the full canonical cell and attack its signed root reuse, not another selection exponent.**

Two equivalent interfaces are now live:

1. **rainbow-sunflower branch:** feed the many reused physical centers and otherwise-disjoint, row/gap/product/determinant-rainbow petals into A01's signed shared-root operator;
2. **cross-row canonical matching branch:** use the forced distinct (g,j,j',h,A,B,C,R,Omega) rows against A01's row-factorized dual-hyperbola / affine-center harmonic obstruction.

A05 should only return to coloring if a new arithmetic theorem lowers the actual bad-level exponent.  Do not restart generic entropy, rooted-degree, label-only DRC, or static spectral arguments.

## Integration rule

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch.  Expose substantive branch-local results to the integrator through Issue #6 / branch commits.


## 2026-12-02 continuation — mass-preserving stars and normalized shared-root closure

### PROVED 12 — every superlinear canonical cell has a mass-preserving rainbow-star scale

Let
[
|mathcal E_{p_0,t_0}|=m=n^{1+gamma+o(1)}.
]
Assign each record to one endpoint and dyadically regularize the assigned
degrees.  There is a scale
[
D=n^{kappa+o(1)},qquad gammalekappale1,
]
and
[
r=n^{1+gamma-kappa-o(1)}
]
physical centers with (rD=m^{1-o(1)}).

After fixing a role and greedy rooted-thin conflicts, each center supports a
rainbow sunflower of (D M^{-o(1)}) petals.  The disjoint union of these
record-stars retains (m^{1-o(1)}) records.  They are rainbow in
[
g,h,A,B,C,R,Omega,N
]
plus the incident exact gap and exact same-sign side score.

Inside one star, the exact A01/A02 switching frequency is just a binary cubic
difference of the varying same-sign mates, so every exact nonzero switch has
(M^{o(1)}) petal-pair multiplicity.  Consequently
[
#operatorname{supp}(x,Delta_{m sw})
gg M^{-o(1)}mD
ge M^{-o(1)}m^2/n.
]

Weighted form:
[
sum_xsum_{	au
e0}|B_x(	au)|^2
ll
M^eta
sum_xleft(sum_{rinmathcal S_x}|c_r|^2ight)^2.
]

Durable:
- notes/a05-mass-preserving-rainbow-sunflower-switch-code.md
- checkpoints/a05-rainbow-sunflower-switch-code.md
- experiments/a05_sunflower_switch_code_checks.py

### PROVED 13 — the entire shared-root cross-row covariance is target-sized after row normalization

For A01's row-normalized chord counts, let
[
D_{g,t}(x)
]
count row-(g), exact-carry-(t) chord pairs whose four-root record contains
(x).  If (d_g(x)) is the number of row-(g) chords incident to (x),
then
[
sum_tD_{g,t}(x)le2d_g(x)N_g.
]
Therefore
[
sum_{g,t}rac{D_{g,t}(x)}{N_g}
ll
sum_gd_g(x)
ll n.
]
Summing the squared same-frequency mass over at most (n) physical roots,
[
sum_xsum_t
left(sum_grac{D_{g,t}(x)}{N_g}ight)^2
ll n^3.
]
After the genuine (n^{-4}) first-prime normalization, every cross-row pair
of same-carry records sharing a physical endpoint contributes only
[
oxed{O(n^{-1})}.
]

Thus A01's final medium/small-row covariance may be restricted to
**endpoint-disjoint** cross-row record pairs.  Positive root reuse is no
longer part of the zero-mode obstruction.

Durable:
- notes/a05-row-normalized-shared-root-covariance.md
- checkpoints/a05-shared-root-row-covariance.md

## UPDATED NEXT

The live A05/A01 interface is now narrower than the previous sunflower
formulation.

Work only on endpoint-disjoint medium/small-row covariance after the exact
(1/N_g) normalization.  Combine:
1. A07's near-Sidon exact moment-shift / two-frequency codes;
2. main's mutual-Sidon row theorem;
3. A01's complete-field cofactor-chirp orthogonality.

Do not spend more work on positive root-reuse counts: they are already at the
normalized target scale.


### PROVED 14 — one exact cell has superlinear active rows and a dense endpoint-disjoint row graph

Using A01's normalized lower
[
sum_{p,t}W_p(t)^2ge n^{1+delta/2-o(1)},
]
subtract the globally target-sized sectors:

- same-row self energy;
- near-linear / large rows;
- A05 shared-root cross-row covariance.

The remaining endpoint-disjoint medium/small-row energy is still
[
n^{1+delta/2-o(1)}.
]

Since
[
sum_{p,t}W_p(t)le n^{2+o(1)}
]
and (E^{m disj}_{p,t}le W_p(t)^2), one exact cell satisfies
[
W_{p_0}(t_0)ge n^{-1+delta/2-o(1)},
qquad
E^{m disj}_{p_0,t_0}ge n^{-2+delta-o(1)}.
]

A01's row bound
[
C_g(t)/N_gle M^{o(1)}
]
then forces
[
oxed{
R_{p_0}(t_0)ge n^{1+delta/2-o(1)}
}
]
different active score rows.

The graph on these rows, joining two rows when they admit an
endpoint-disjoint same-(t_0) witness pair, has
[
oxed{
ege n^{2+delta-o(1)}.
}
]
After pruning it has minimum degree (n^{delta-o(1)}).

Durable:
- notes/a05-superlinear-active-row-dense-graph.md
- checkpoints/a05-superlinear-active-row-dense-graph.md

### PROVED 15 — a bounded active-row cycle is unavoidable

The dense row graph has at most (n^{2+o(1)}) vertices and a nonempty
minimum-degree core of degree (n^{delta-o(1)}).

If its girth exceeded (2k), breadth-first growth to depth (k) would
force
[
n^{2+o(1)}
ge
(n^{delta-o(1)})^k.
]
Taking a fixed (k>2/delta) with margin gives a contradiction.

Hence the residual forces a simple row cycle of length
[
oxed{O_delta(1)}.
]
Every cycle edge is backed by two endpoint-disjoint four-root records at
the same exact (t_0) and same genuine first prime (p_0).

Durable:
- notes/a05-bounded-active-row-cycle.md
- checkpoints/a05-bounded-active-row-cycle.md

## UPDATED NEXT — dense row graph / active-row theorem

The sharpest current discriminator is now
[
R_{p_0}(t_0)ge n^{1+delta/2-o(1)}
]
at the critical height (p_0asymp M^{1-o(1)}).

A08 has local algebraic examples with linear active-row scale, including
broad ordinary defect, but no critical-height superlinear model.

Attack this superlinear active-row cell using the exact A01 light-cone
factorization and A07 curved/two-frequency codes.  In parallel, use the
forced bounded row cycle as the smallest closed trace object for main's
mutual-Sidon/nontranslation row kernels.

Do not return to single-row estimates, positive root-reuse counts, or generic
selector entropy.


## 2026-12-02 continuation — one-prime multi-carry frontier

### PROVED 16 — popular-record exact-switch fan

Inside the dense endpoint-disjoint active-row graph of one exact ((p_0,t_0))
cell, the total number of exact-(t_0) row records is only
[
sum_g C_g(t_0)le M^{o(1)}n^2.
]
Choosing one endpoint-disjoint witness per row edge therefore gives one fixed
record (r_ast) incident to
[
n^{delta-o(1)}
]
different partner rows.

After deleting the standard exceptional same-sign pair-score target, fixing
(r_ast,t_0) and one exact switching frequency (	au) leaves only
(M^{o(1)}) partner records. Hence the fan occupies
[
n^{delta-o(1)}
]
different exact integer switching frequencies.

Durable:
- notes/a05-popular-record-exact-switch-fan.md
- checkpoints/a05-popular-record-exact-switch-fan.md

### PROVED 17 — fully rainbow same-((p,t)) physical cycle

From
[
R_{p_0}(t_0)ge n^{1+delta/2-o(1)}
]
active score rows, choose one record per row and use one physical chord as a
graph edge.  The existing Janzer conflict-cycle theorem, together with A07/A01
rooted and fixed-value fibre bounds, gives for every fixed
(k) with (1/k<delta/2) a (2k)-cycle such that:

- all (6k) physical roots are distinct;
- all records have the same genuine first prime (p_0) and exact level (t_0);
- the cycle is simultaneously rainbow in
  [
  g,h,A,B,C,R,Omega,N
  ]
  (and the exact same-sign side score after deleting its one exceptional target).

Durable:
- notes/a05-fully-rainbow-active-row-cycle.md
- checkpoints/a05-fully-rainbow-active-row-cycle.md

### PROVED 18 — superlinear rows concentrate on one primitive conductor

Fixed ((t_0,Omega))-fibres are (M^{o(1)}).  Pigeonholing
[
d=gcd(t_0,Omega)
]
over divisors of the fixed (t_0) leaves
[
n^{1+delta/2-o(1)}
]
different active rows with the same
[
t_0=dT,qquad Omega=dD,
qquad p_0mid T,qquad p_0
mid dD,
]
and with (D) still taking that many distinct values.

They satisfy
[
d(T+D)=h_-q_+,qquad d(T-D)=h_+q_-.
]
If (r=h_+/h_-pmod{p_0}), then
[
4gequiv dD(r-r^{-1})pmod{p_0},
]
so fixed ((g,D)) has at most two modular light-cone slopes.

Durable:
- notes/a05-primitive-conductor-active-rows.md
- checkpoints/a05-primitive-conductor-active-rows.md

### PROVED 19 — Lai--Wu saving survives first-prime coloring

A09's new fixed-power two-phase bound gives, at (Masymp n^2),
[
sum_{t,h}m_{t,h}^2ll n^{5-ho+o(1)},
qquad
ho=1/23750.
]
After assigning one real first-prime color to every record,
[
sum_{p,t,h}m_{p,t,h}^2
le
sum_{t,h}m_{t,h}^2,
]
so the same saving survives without paying for the number of primes.

With
[
mathsf H(p,t)
=
m_{p,t}^2/sum_hm_{p,t,h}^2
]
and (W_p(t)le m_{p,t}/n^2), cells with
[
mathsf H(p,t)le n^{ho+delta/2-arepsilon}
]
are power-negligible in the normalized colored energy.

Thus the canonical cell can be chosen simultaneously with
[
W_{p_0}(t_0)ge n^{-1+delta/2-o(1)},
]
[
E^{m disj}_{p_0,t_0}ge n^{-2+delta-o(1)},
]
[
R_{p_0}(t_0)ge n^{1+delta/2-o(1)},
]
and
[
oxed{
mathsf H(p_0,t_0)
ge n^{1/23750+delta/2-o(1)}.
}
]

Durable:
- notes/a05-lai-wu-colored-defect-dispersion.md
- checkpoints/a05-lai-wu-colored-defect-dispersion.md

### PROVED 20 — one genuine prime is supercritical across many exact carries

Since
[
R_p(t)ge M^{-o(1)}n^2W_p(t),
]
the normalized lower implies
[
sum_{p,t}R_p(t)^2
ge
n^{5+delta/2-o(1)}.
]
There are at most (n^{2+o(1)}) first primes in the relevant band, so one
genuine prime (p_ast) satisfies
[
oxed{
mathcal I(p_ast)
=
sum_{t
e0}R_{p_ast}(t)^2
ge
n^{3+delta/2-o(1)}.
}
]

This is exactly A09's sharp physical support target: a theorem
[
mathcal I(p)ll n^{3+o(1)}
]
would close the support form of the zero mode.

Durable:
- notes/a05-one-prime-multicarry-support-excess.md
- checkpoints/a05-one-prime-multicarry-support-excess.md

### PROVED 21 — sharp-linear versus fixed-row multi-carry dichotomy

Dyadically regularize the active-row counts (R_{p_ast}(t)):
[
|mathcal T|S^2
ge
n^{3+delta/2-o(1)}.
]

If (S) is genuinely superlinear in (n), use the single-carry fully-rainbow
machinery above.

If instead every relevant carry stays at the A08-sharp pointwise-linear scale
(Sle n^{1+o(1)}), then
[
|mathcal T|ge n^{1+delta/2-o(1)}
]
and the row--carry incidence count is at least
[
n^{2+delta/2-o(1)}.
]
Hence one fixed score row (g_ast) participates in
[
oxed{
n^{delta/2-o(1)}
}
]
different exact carries and necessarily has
[
N_{g_ast}ge n^{delta/4-o(1)}.
]

Durable:
- notes/a05-pointwise-linear-multicarry-dichotomy.md
- checkpoints/a05-pointwise-linear-multicarry-dichotomy.md

## UPDATED NEXT — fixed-row multi-carry provenance

A08.17 proves the pointwise linear active-row scale is genuinely sharp even
at critical height; do not pursue a sublinear (R_p(t)) theorem.

The exact live alternatives are now:

1. one superlinear carry, already reduced to a bounded fully-rainbow physical
   cycle / dense row graph; or
2. one fixed medium score row (g_ast) participating in
   (n^{delta/2-o(1)}) different exact carries at one genuine prime.

Attack branch 2 by retaining the normalized lift set
[
K_g={(omega-g)/p}
]
of the central row and using that each selected difference in
(K_{g_ast}-K_{g_ast}) is simultaneously realized by another genuine
cubic score row.  Abstract large-difference-set information alone is not
enough; the gain must come from this shared physical provenance.


## 2026-12-02 integration — maximal-band primitive determinant and cycle packing

### PRIORITY CORRECTION

The earlier fixed-row multi-carry fan (notes a05-cross-row-fixed-chord-multicarry-fan.md and a05-pinned-carry-row-two-dimensional-fan.md) remains a valid general auxiliary reduction, but it is **not** the primary route on a maximal excess band.

A01's global-eighth self-bootstrap now forces one exact \((p,t)\) cell with
\[
m_{p,t}\ge n^{1+\delta_*/2-o(1)},\qquad
N_g\le n^{\delta_*/4+o(1)},\qquad
R_p(t)\ge n^{1+\delta_*/4-o(1)}.
\]
The primary problem is one carry across superlinearly many tiny rows.

### PROVED INTEGRATION — one exact primitive determinant

A02's pair-sum plane theorem shows that the same heavy cell has
\[
n^{1+\delta_*/2-o(1)}
\]
distinct nonresonant pair-sum points \((s,r)\).

After the \(p\nmid s r a b\) cleanup, set
\[
g_0=\gcd(s,r),\quad h_0=\gcd(a,b),\quad
s=g_0s_0,\ r=g_0r_0,\ a=h_0a_0,\ b=h_0b_0.
\]
A07 gives
\[
g_0h_0\mid t,\qquad s_0a_0-r_0b_0=t/(g_0h_0).
\]
There are only \(n^{o(1)}\) divisor pairs \((g_0,h_0)\), so a power-sized subfamily has one common exact determinant
\[
T=t/(g_0h_0)\ne0,\qquad p\mid T,\qquad
p\nmid s_0r_0a_0b_0.
\]
The tiny-row cap ensures this subfamily still has \(n^{1+\delta_*/4-o(1)}\) distinct score rows.

### PROVED INTEGRATION — common lifted shift

For \(P(x)=\rho_x+pL_x\), define \(V_p(x)=(\rho_x,L_x)\). The exact record equation gives
\[
V_p(x)+V_p(w)-V_p(y)-V_p(z)=(p\eta,K-\eta),
\quad \eta\in\{-1,0,1\}.
\]
After selecting one record per active row and pigeonholing \(\eta\), at least
\[
n^{1+\delta_*/4-o(1)}
\]
distinct score rows realize one common lifted shift. This combines the A01 lifted-root normal form with the maximal-band exponent.

### NEW COMBINATORIAL CONSEQUENCE — edge-disjoint rainbow cycle packing

The active-row graph has \(e\ge n^{1+\delta_*/4-o(1)}\) edges on at most \(n\) physical vertices, and its local arithmetic-conflict parameter is \(n^{o(1)}\).

Fix \(k\) with \(1/k<\delta_*/4\). Janzer's rainbow-cycle theorem applies to every remaining subgraph above \(n^{1+1/k+o(1)}\) edges. Repeatedly remove one fully rainbow \(C_{2k}\) until the residual falls below that threshold. This yields
\[
\gg n^{1+\delta_*/4-o(1)}
\]
pairwise edge-disjoint fully rainbow cycles. The cycles are not asserted vertex-disjoint across the packing.

Using the fixed-\((t,\Omega)\) subpower fibre, first retain one record per exact integer \(\Omega\) at subpower cost; the packed edge family can be globally injective in integer \(\Omega\).

### PHASE NO-GO ABSORBED

Main's exact cycle identity gives
\[
\sum_i k_i=-p^{-1}\sum_i g_i
\]
for every closed physical root cycle. Thus carry-only cycle phases are determined by the row residues and cannot provide independent cancellation.

For the cofactor determinant
\[
\Omega=(x-y)q(z,w)-(z-w)q(x,y),
\]
the mixed unit finite difference is
\[
\Delta_x\Delta_z\Omega=a(2z+w-2x-y),
\]
so \(\Omega\) is not a sum of one-root potentials. It is a legitimate non-cocyclic phase candidate, but no cancellation theorem is claimed.

### DURABLE FILES

- notes/a05-maximal-band-primitive-determinant-and-cycle-packing.md
- checkpoints/a05-maximal-band-primitive-determinant-and-cycle-packing.md
- experiments/a05_cycle_phase_checks.py

### UPDATED NEXT

Attack either:
1. the fixed-\(T\) physical primitive-matrix incidence problem with many distinct row colors and common lifted-root provenance; or
2. a row-normalized cofactor-chirp / cycle-trace estimate on the edge-disjoint rainbow cycle packing, retaining \(1/N_g\) and the actual physical coefficients.

Do not return to the fixed-row multi-carry fan as the maximal-band primary route, and do not use carry-only cycle phases.
## 2026-12-02 integration — square-neutral quadratic mode paid by C-bucket

### PROVED — the exceptional quadratic block is physically sparse

A05's DeltaTau Jacobi operator had one model exception:
\[
\chi=\chi_2,\qquad p\mid\Delta\Tau,\qquad
\Delta\mathcal A+\Delta\mathcal B=0\pmod p.
\]
On this line the kernel is the constant phase \(\chi_2(-1)\), so the full unweighted model operator still has eigenvalue \(p-1\).

However, A05's fixed-C three-code fibre gives at most \(M^\eta n\) actual records in a C-bucket. Since every actual coefficient satisfies \(|a_e|\le n^{-2}\), every finer bucket
\[
(C,S),\qquad S=\mathcal A+\mathcal B,
\]
has positive mass at most \(M^\eta/n\).

For a fixed exact outer shift \(\tau_0=\Delta C_{\mathbf Z}\), every exceptional pair has
\[
C_1=C_0+\bar\tau_0,\qquad S_1=S_0.
\]
Thus, even summing over **all exact** \(\Delta\Tau\in p\mathbf Z\) at once,
\[
\begin{aligned}
|\mathrm{Exc}_{p,t,\tau_0}|
&\le \sum_{C,S}\mu(C,S)\mu(C+\bar\tau_0,S)\\
&\le \left(\max_{C,S}\mu(C,S)\right)W_p(t)\\
&\ll M^\eta n^{-1}W_p(t).
\end{aligned}
\]
This matches the nonexceptional Jacobi scale
\[
\sqrt p\,n^{-2}W_p(t)=n^{-1+o(1)}W_p(t).
\]

This is a physical weighted bound, not an unweighted operator-norm improvement. It pays the entire exceptional quadratic mode for each fixed exact \(\Delta C\), without a factor for the number of multiples of \(p\).

### EXACT FINITE-FIELD CHECK

The exceptional operator identity was tested for \(p=5,7,11\):
\[
\sum_{a\ne0}\overline{f(C,A,B)}\,g(C+\tau,A+a,B-a)
=
\overline{F_f(C,S)}F_g(C+\tau,S)
-\sum_A\overline{f(C,A,S-A)}g(C+\tau,A,S-A),
\]
summed over \(C,S\), with
\[
F_f(C,S)=\sum_A f(C,A,S-A).
\]
The direct and bucket forms agree exactly in the regression.

### DURABLE FILES

- notes/a05-square-neutral-quadratic-mode-paid-by-C-bucket.md
- checkpoints/a05-square-neutral-quadratic-mode-paid.md
- experiments/a05_square_neutral_jacobi_check.py

### UPDATED NEXT

The exceptional \(\chi_2,\ p\mid\Delta\Tau\) branch is no longer the blocker. The remaining target is to aggregate the nonexceptional fixed-\((\Delta C,\Delta\Tau)\) square-root bounds across many exact shifts and transfer A02's hybrid exact-shift \(L^2\) energy to the physical \(\beta=0\) evaluation.

Use the exact affine-center degree-six fibre (at most 24 continuations after fixing the source, \(\Delta\Sigma,\Delta\Tau,\Theta_{\mathbf Q}\)) as the next algebraic input. Do not reopen the carry-only cycle phase or the square-neutral quadratic exception.
## 2026-12-02 integration — affine-center discriminant sparsity

### PROVED — only two reducible center buckets per genuine source

Fix a genuine source record \(r_0=(S_0,h_0,T_0,q_0,\Omega_0)\), a nonzero total-sum shift \(u=\Delta\Sigma\), and a rational affine center \(\Theta\). The target coordinates \(H=h_1,z=\Delta\Tau\) lie on the degree-six plane curve
\[
F(H,z)=4u\Delta\Omega+3((\Delta q)^2-z^2)-8u\Theta=0,
\]
quadratic in \(z\).

Let \(D(H)\) be its discriminant in \(z\). After multiplying by \((S_0+u)^2\), it is monic degree six with no \(H^5\) term. If it is a square, its square root must be \(H^3+bH+c\). Coefficient comparison forces
\[
P_{r_0}(u)=0,
\]
where
\[
P_{r_0}(u)=88q_0u^2+(3h_0E+80S_0q_0)u
+2S_0h_0E+8q_0(2S_0^2-3T_0),
\quad E=3S_0^2-6T_0+h_0^2.
\]

This polynomial is nonzero for every genuine positive four-distinct source:
- if \(q_0\ne0\), its leading coefficient is \(88q_0\);
- if \(q_0=0\), write \(\alpha=x+w,\beta=y+z,\gamma=x-w,\delta=y-z\). Positivity and \(q_0=0\) imply \(E>0\); four-distinctness implies \(h_0\ne0\). Then \(P_{r_0}(u)=h_0E(3u+2S_0)\).

Thus at most two \(u\) values per source can have square discriminant. The next coefficient residual has \(\Theta\)-coefficient \(96u\), so for each such \(u\) at most one \(\Theta\) can make all square conditions hold. There are at most two exceptional \((u,\Theta)\) buckets per source.

For every other center bucket, the primitive part of \(F\) is irreducible over \(\mathbb C(H)\). Its content divides \(H^2-(S_0+u)^2\), so after removing impossible boundary fibres \(H=\pm(S_0+u)\), the primitive curve has degree at least four. The uniform affine-curve point bound in the box \(|H|\ll M, |z|\ll M^2\) gives \(O(M^{1/2+o(1)})=n^{1+o(1)}\) physical target records per fixed source, \(u\), and \(\Theta\).

The coefficient obstruction and the \(q_0=0\) positivity branch passed an exact-integer regression on 1,680 genuine positive source tuples (roots 1 through 8).

### DURABLE FILES

- notes/a05-affine-center-discriminant-sparsity.md
- checkpoints/a05-affine-center-discriminant-sparsity.md
- experiments/a05_affine_center_discriminant_checks.py

### UPDATED NEXT

The reducible center curves are now classified and the local per-source, per-\((u,\Theta)\) continuation bound is target-scale in every case. The only remaining issue is aggregation over all center buckets for each source, then over sources, using A02's hybrid exact-shift energy without losing the physical \(\beta=0\) value.

## 2026-12-02 integration — reducible center curves classified

### PROVED — every fixed center bucket is target-scale

When the center-curve discriminant is square, each nonvertical component is linear in \(z\), and its coefficient divides \(H^2-S^2\). Integer points therefore split into:
- a divisor branch, where \(H-S\) or \(H+S\) divides a fixed nonzero endpoint remainder; or
- a polynomial graph \(z=Q(H)\).

The highest-degree part of the exact center equation is
\[
\frac{3H^2}{S^2}\left(z-\frac{H^2}{6}\right)^2,
\]
so every polynomial branch has
\[
Q(H)=H^2/6+aH+b.
\]
The cubic terms cancel in \(q_1(H,Q(H))\), making both \(q_1\) and \(\Tau_1\) quadratic. The two physical pair-gap squares are therefore quadratic polynomials \(G_U(H),G_V(H)\).

If either gap polynomial is nonsquare, its conic has \(O(M^{1/2+o(1)})=n^{1+o(1)}\) integer points. If both are rational squares, all four target roots are affine functions of \(H\). At least one is nonconstant; its intersection with \(A\) has at most \(n\) points. Thus this branch is also pointwise target-scale. No global A09 line-pair theorem is used for a source-to-target pair, since the fixed source need not lie on the target line.

Combined with the nonsquare-discriminant degree-\(\ge4\) curve bound, this proves
\[
\#\{\text{targets for fixed source},u,\Theta\}\ll n^{1+o(1)}
\]
for every center bucket, including the at-most-two reducible buckets per source.

### DURABLE FILES

- notes/a05-affine-center-discriminant-sparsity.md
- notes/a05-affine-center-reducible-curve-classification.md
- checkpoints/a05-affine-center-reducible-curve-classification.md
- experiments/a05_affine_center_branch_checks.py

### NEXT

Aggregate this per-source, per-center target-scale fibre estimate over all \(u=\Delta\Sigma\) and \(\Theta_{\mathbf Q}\), then over sources, while retaining A02's hybrid exact-shift \(L^2\) energy and the physical \(\beta=0\) evaluation. The local geometry is now closed; the global signed aggregation is still OPEN.


## 2026-12-02 continuation — polynomial-arm common-boundary theta in the maximal-band cell

### PROVED — the maximal-band exact-selector graph contains a growing theta

Use the current maximal-band graph after common ((p,t,T,eta)) selection:
[
Nle n,qquad e(G)ge n^{1+gamma-o(1)},qquad
gamma=delta_*/4,
]
with local A05 conflict parameter (s=n^{o(1)}).

The quantitative theta form already proved in main's
`notes/polynomial-native-theta-and-fourth-books.md` gives a conflict-free
(	heta_{k,L}) whenever
[
egg_k sL^2N^{1+1/k}.
]
Choose fixed (k) with (1/k<gamma) and any fixed
[
0<chi<(gamma-1/k)/2,qquad L=lfloor n^chifloor.
]
Then the threshold is power-smaller than the maximal-band edge count. Hence
there are (n^{chi+o(1)}) length-(k) physical paths with the same two
graph endpoints.

The theta may simultaneously use the full existing A05 conflict palette.
Thus all internal graph roots and all companion roots are private across
different arms; the only intended cross-arm root overlap is the pair of
common graph endpoints. Score rows and the A05 colours
(h,A,B,C,R,Omega,N) are globally rainbow across the theta edges.
The current integrator colours (ho), exact (Sigma), and the B04
tangent-refined colour ((Omega/g,ell)) may also be included at subpower
local cost.

Since (k) is any sufficiently large fixed integer, (chi) can approach
(gamma/2) with fixed margin.

### POWER-HIGH UPGRADE

Apply the same extraction after main/B08 checkpoint 09 deletes all rows
containing an (alpha)-low or (eta)-low record at
[
H=n^{gamma/3-	heta}.
]
That deletion retains (n^{1+gamma-o(1)}) rows in the same exact
((p,t,T,eta)) cell. Therefore the common-boundary theta can be taken with
**every edge power-high in both switch ratios**.

### B03/B04 INTERFACE

This supplies the exact common-boundary carrier that the main handoff had
left open. For arms (H_i,H_j), the pairwise cycle return is literally
(H_i^{-1}circ H_j). B04's exact all-unity path voltage therefore compares
the two arms by
[
mathcal V(H_i)-mathcal V(H_j).
]
B03's four-coordinate turn code applies to every root-private three-edge
segment of every arm.

Durable:
- `notes/a05-polynomial-arm-common-boundary-theta.md`

### NEXT

Do not spend another round proving existence of common-boundary paths.
On this theta, prove a subpower fibre for one exact path invariant
(starting with B04's all-unity voltage), or prove that a B03-coded
middle-segment invariant is nonconstant after the two common boundaries are
fixed. Then use the (n^chi) arms to force polynomially many values.
The nontrivial exact multiplier branch still needs its own exceptional-locus
count; no scalar-eighth closure is claimed.


## 2026-12-02 continuation — row normalization pays bounded-fibre endpoint-feature collisions

### PROVED — modular endpoint aliases are target-scale

The shared-root covariance proof extends to any endpoint feature
(phi:A	omathcal S) with maximum physical fibre (b_phi).

If (D_{g,t}(s)) counts same-row transitions of exact difference (t)
containing an endpoint with (phi=s), and (d_g(s)) is the corresponding
row chord-endpoint incidence, then
[
sum_t D_{g,t}(s)le2d_g(s)N_g,
qquad
sum_gd_g(s)ll n,a_s,
]
where (a_s=|phi^{-1}(s)|). Hence
[
sum_ssum_t
left(sum_grac{D_{g,t}(s)}{N_g}ight)^2
ll b_phi n^3.
]
After the outer (n^{-4}) normalization, all cross-record collisions in
this feature cost
[
ll b_phi/n.
]

At the maximal-band first-prime scale (pasymp Masymp n^2),
(B=1+M/p=n^{o(1)}), so the features
[
xmod p,qquad P(x)mod p,qquad P'(x)mod p
]
have fibres at most (B,3B,2B), respectively.  Any fixed bounded-degree
nonconstant polynomial endpoint feature has the same subpower fibre bound.

Therefore, after paying only (n^{-1+o(1)}), the endpoint-disjoint residual
may also be assumed cross-distinct in root residues, score residues, and
derivative residues modulo the genuine first prime.

Durable:
- `notes/a05-row-normalized-endpoint-feature-covariance.md`

### NEXT

Rerun the A04/B09 switch dictionary only on this alias-free residual.
Any remaining obstruction is then a genuine row/lift/code correlation, not
an endpoint root/score/derivative alias.  Do not pay these aliases again by
an unnormalized positive count.


## 2026-12-02 continuation — row normalization also pays one-chord feature collisions

For any feature (psi(c)) of a single physical chord, let
[
m_s=#{c:psi(c)=s}.
]
If (D_{g,t}(s)) counts same-row exact-(t) transitions containing a
chord of feature (s), then
[
sum_tD_{g,t}(s)le2d_g(s)N_g,qquad
sum_gd_g(s)=m_s.
]
Therefore the row-normalized same-feature covariance is at most
[
4sum_s m_s^2,
]
before the single outer (n^{-4}).

For the ordinary oriented gap (h=x-y),
[
sum_hm_h^2=E_+(A)le n^3,
]
so all cross-record reuse of one physical gap costs only (O(n^{-1})).
For the exact cubic chord score, binary divisor fibres give
[
sum_vm_v^2le n^{2+o(1)},
]
hence cost (n^{-2+o(1)}).

This complements the endpoint-feature covariance cleanup.  The endpoint-
disjoint residual may now also be taken cross-rainbow in ordinary chord gap
and exact chord score at target cost.

Durable:
- `notes/a05-row-normalized-chord-feature-covariance.md`
- `experiments/a05_chord_feature_covariance.py`

### NEXT

A09 checkpoint 33 already pays projected-fiber common-neighbor multiplicity
at one prescribed gap.  The remaining problem is purely many-gap support:
bound the row-normalized total number/weight of *distinct* gaps used by one
projected vertex pair.  Do not pay same-gap reuse again.
