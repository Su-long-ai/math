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
