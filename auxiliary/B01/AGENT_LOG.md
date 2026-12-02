# B01 research log — primitive slope lattice, exact carry, and true-root windows

Date: 2026-12-02 (UTC+8)
Owner branch: `research/aux-b01-height-lattice`
Scope: Issue #11 only. This is a mathematical checkpoint, not a claim that the scalar eighth is closed.

## 0. Live-state reconciliation

Read the current `main` handoff/status and integrator synthesis at main SHA `e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d`, plus the pinned task packet and shared two-switch note at `792af678b1bfa5c2c870be0521b5771879d0af8f`. The live target remains the maximal-band one-prime/one-carry cell with fixed primitive determinant (T), common lifted-root shift, and a superlinear fully-rainbow cycle family. The scalar eighth remains OPEN.

The task's shared input already proves the low-height union estimate and the two-switch anchored conic estimates. The integrator synthesis supplies the exact cofactor identity and the A08 linear extremizer. Do not re-prove those as if new.

## 1. Primitive slope lattice: exact formulation

For (alphainmathbf F_p^	imes), define
[
Lambda_alpha={(k,m)inmathbf Z^2:kalphaequiv mpmod p}.
]
This is an index-(p) rank-two lattice. Its primitive vectors are exactly the rational projective approximants to (alpha). For an actual pair of physical gaps ((j,j')) with (jequivalpha j'pmod p), every ((k,m)inLambda_alpha) gives the **exact** integer carry
[
kj-mj'=pu,qquad uinmathbf Z.
]
No real approximation or rounding is involved: (u) is the integral coordinate of the actual gap vector against the primitive lattice covector.

For a primitive ((k,m)), (H=max(|k|,|m|)), the shared input proves that the number of records on this exact line is
[
ll_{P,epsilon} M^epsilon n(1+HM/p),
]
and the union over all primitive directions of height at most (H) is
[
ll_{P,epsilon}M^epsilon nigl(H^2+H^3M/pigr).
]
At the critical scale (Masymp pasymp n^2), this is (M^epsilon n(H^2+H^3)). Thus a sector with (n^{1+sigma-o(1)}) records leaves a positive (n^{1+sigma-o(1)}) remainder outside all directions (Hle n^{sigma/3-arepsilon_0}), whenever the threshold is at least one.

This is a genuine low-height exclusion, but it is not a high-height saving. Geometry of numbers gives a short nonzero vector of (Lambda_alpha) at scale (O(sqrt p)); it does not force that vector below the threshold (n^{sigma/3-arepsilon_0}). In the unresolved regime the primitive height can therefore be comparable to the natural (sqrt p) scale. Merely choosing a reduced basis or invoking Dirichlet does not lower the height enough to close the count.

## 2. Exact carry is not an independent random label

The integrator's cofactor bridge gives, with (j=x-y), (j'=z-w), (q=q(x,y)), (q'=q(z,w)),
[
t=jq-j'q',qquad Omega=jq'-j'q,
]
and
[
rac{Omega}{g}equivrac{j}{j'}-rac{j'}{j}pmod p.
]
Fixing (lambda=Omega/g) leaves at most two (alpha=j/j') values, roots of (alpha^2-lambdaalpha-1=0). For one chosen (alpha), write the exact lifts
[
j-alpha j'=pu,qquad q'-alpha q=pv
]
using an integer representative of (alpha). Then
[
oxed{t/p=uq-j'v.}
]
This is the relevant exact carry equation on the primitive correspondence. It couples the two lift coordinates; treating (u) or (v) as a freely distributed residue loses the key arithmetic.

The A08 family in the current integrator checkpoint is a sharp obstruction to a sublinear fibre claim: (alpha=211), (u=-16103880), and (v=-48810860280(918120p+37r)) give a one-parameter exact solution, retaining (gg n) records after the fixed-(T)/borrow selection. It is a root-disjoint matching, not a superlinear cycle-rich family. Hence linear concentration is possible; the live target is to show that a **superlinear cycle-rich** family cannot share this exact affine-lattice pattern, or to extract a stronger invariant from the cycle overlaps.

## 3. Why the raw high-height split currently fails

The available estimates classify low projective heights and control supplied bounded-degree forecasts at fixed (alpha). They do not constrain the actual varying high-height (alpha)'s in the selected physical graph. Nor does the exact equation (t/p=uq-j'v), by itself, bound the number of integer pairs ((u,v)): both variables move with the physical chord and the coefficients (q,j') are not independent.

A tempting but invalid shortcut is to count all possible ((u,v)) as if they were a fixed finite menu, or to replace the physical gaps by arbitrary representatives of their residue classes. The interval has (M/p=O(1)) lifts per fixed residue, but the *direction* and the exact lift change together. No exponent saving follows without an incidence or overlap statement.

Conclusion: do not claim the high-height primitive-lattice route has closed. Switch to the task packet's prescribed fallback, retaining the actual root (x) and charging overlap among physical windows.

## 4. Fallback: anchored true-root windows

Fix the physical anchor (x) before any modular projection. For each selected record, keep the actual signed gaps and the actual endpoints; do not replace them by residue classes. A window is a pair of integer intervals (I_x,J_x) for the two physical endpoints (equivalently, the two signed gaps from (x)), together with the exact carry/lift labels ((u,v)) and the primitive direction class. The count must be made on the *attained* root set, not on the full ambient interval.

The required estimate is a charged-cover inequality of the form
[
sum_xsum_{Winmathcal W_x}|{cal R}(x;W)|
quad	ext{with}quad
sum_{W
i (x,y,z,w)}mathrm{charge}(W)ge1,
]
where the total charge is bounded by the actual overlap multiplicity of the windows. A useful saving would follow if one can exhibit a cover with:
1. (n^{o(1)}) or otherwise explicitly bounded overlap on the selected physical records;
2. a per-window bound retaining the true-root divisor/curve completion (rather than an ambient (M)-length bound);
3. a total window count whose exponent is strictly below the (n^{1+delta/4-o(1)}) cycle-rich family.

The first discriminating test is to fix (x), enumerate actual ((y,z,w)) satisfying the exact integer equation and all current gcd/borrow/unit selections, and compare (i) primitive direction height, (ii) exact carry pair ((u,v)), (iii) physical gap windows, and (iv) the multiplicity with which each record is covered by dyadic windows. The experiment must include the A08 affine family as a regression: it should show linear concentration with no cycles, not falsely report a saving.

A window proof cannot simply sum over all (x) and all dyadic scales: that introduces an uncontrolled overlap/logarithmic or worse multiplicity. The overlap charge must be written down and proved against the actual record incidence.

## 5. Current status and next active subclaim

- **Proved input (not new here):** low-height union bound; anchored two-switch conic/rational-forecast bound; exact cofactor/Jacobi identities; A08 linear fixed-ratio/fixed-(T) obstruction.
- **New conclusion of this pass:** the natural geometry-of-numbers scale is (sqrt pasymp n), while the known low-height saving only reaches (n^{sigma/3-arepsilon_0}). The raw height split leaves a genuine intermediate/high-height regime; Dirichlet alone cannot remove it.
- **Open:** any saving for the unrestricted high-height primitive-lattice sector; any charged true-root window cover with subcritical total cost.
- **Next test:** build the fixed-anchor exact-record enumerator with primitive-lattice reduction and dyadic physical windows; first validate it against the A08 linear extremizer, then test whether cycle-rich records force lower window overlap or multiple independent carry directions.
- **Do not claim:** a high-height theorem, a superlinear fixed-(lambda) fibre bound, cancellation, or closure of the scalar eighth.

## Sources pinned

- Task packet: `auxiliary/2026-12-02/B01.md`, SHA `79b572244769f80cd62b83c307cbf09888d1a11e`.
- Shared two-switch input: `notes/support-two-switch-conic.md`, SHA `792af678b1bfa5c2c870be0521b5771879d0af8f`.
- Live integrator synthesis: `checkpoints/integrator-main-agent-synthesis-2026-12-02.md`, main SHA `e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d`.
- Exact cofactor/Jacobi bridge: `notes/integrator-cofactor-row-color-jacobi-bridge.md`, main SHA `e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d`.
- Regression: `experiments/integrator_cofactor_row_color_jacobi_checks.py`, main SHA `e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d`.
