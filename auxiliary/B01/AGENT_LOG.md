# B01 research log — primitive slope lattice, exact carry, and true-root windows

Date: 2026-12-02 (UTC+8)
Owner branch: `research/aux-b01-height-lattice`
Scope: Issue #11 only. This is a mathematical checkpoint, not a claim that the scalar eighth is closed.

## 0. Live-state reconciliation

Read current main HANDOFF.md, STATUS.md and the integrator synthesis at main SHA `e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d`, plus the pinned task packet and shared two-switch note at `792af678b1bfa5c2c870be0521b5771879d0af8f`. The live target remains the maximal-band one-prime/one-carry cell with fixed primitive determinant T, common lifted-root shift, and a superlinear fully-rainbow cycle family. The scalar eighth remains OPEN.

The shared input already proves the low-height union estimate and anchored two-switch conic estimates. The integrator synthesis supplies the exact cofactor identity and the A08 linear extremizer. These are prior inputs, not new results of this log.

## 1. Primitive slope lattice: exact formulation

For alpha in F_p^x, define

    Lambda_alpha = {(k,m) in Z^2 : k*alpha = m (mod p)}.

This is an index-p rank-two lattice. Its primitive vectors are rational projective approximants to alpha. For actual physical gaps (j,j') with j = alpha*j' (mod p), every (k,m) in Lambda_alpha gives the exact integer carry

    k*j - m*j' = p*u,   u in Z.

No real approximation or rounding is involved.

For a fixed primitive direction (k,m) and a fixed exact lift u, each exact affine line costs

    << M^eps * n.

A direction of height at most H has O(1+H*M/p) possible u labels, so its full slope fibre costs

    << M^eps * n * (1 + H*M/p).

The union over all primitive directions of height at most H is

    << M^eps * n * (H^2 + H^3*M/p).

At the critical scale M ~ p ~ n^2, this is M^eps*n*(H^2+H^3). Thus a sector with n^(1+sigma-o(1)) records leaves a positive n^(1+sigma-o(1)) remainder outside all directions H <= n^(sigma/3-epsilon_0), whenever the threshold is at least one.

This is a genuine low-height exclusion, but not a high-height saving. Geometry of numbers gives a short nonzero vector of Lambda_alpha at scale O(sqrt(p)); it does not force that vector below n^(sigma/3-epsilon_0). In the unresolved regime the primitive height can be comparable to sqrt(p). Choosing a reduced basis or invoking Dirichlet alone does not lower the height enough to close the count.

## 2. Exact carry is not an independent random label

For j=x-y, j'=z-w, q=q(x,y), q'=q(z,w), define

    t = j*q - j'*q',       Omega = j*q' - j'*q.

The live integrator identity gives

    Omega/g = j/j' - j'/j  (mod p).

Fixing lambda=Omega/g leaves at most two alpha=j/j' values, roots of alpha^2-lambda*alpha-1=0. For one chosen integer representative of alpha, write the exact lifts

    j - alpha*j' = p*u,
    q' - alpha*q = p*v.

Then the exact carry is

    t/p = u*q - j'*v.

This couples the two lift coordinates; treating u or v as a freely distributed residue loses the key arithmetic.

The A08 family in the current integrator checkpoint is a sharp obstruction to a sublinear fibre claim: alpha=211, u=-16103880, and v=-48810860280*(918120*p+37*r) give a one-parameter exact solution, retaining >> n records after fixed-T/borrow selection. It is a root-disjoint matching, not a superlinear cycle-rich family. Linear concentration is possible; the live target is to show that a superlinear cycle-rich family cannot share this exact affine-lattice pattern, or to extract a stronger invariant from cycle overlaps.

## 3. Why the raw high-height split currently fails

The available estimates classify low projective heights and control supplied bounded-degree forecasts at fixed alpha. They do not constrain the actual varying high-height alpha values in the selected physical graph. Nor does t/p=u*q-j'*v by itself bound the number of integer pairs (u,v): both variables move with the physical chord and the coefficients q,j' are not independent.

A tempting but invalid shortcut is to count all possible (u,v) as if they were a fixed finite menu, or to replace physical gaps by arbitrary representatives of their residue classes. The interval has M/p=O(1) lifts per fixed residue, but the direction and exact lift change together. No exponent saving follows without an incidence or overlap statement.

Conclusion: do not claim the high-height primitive-lattice route has closed. Switch to the task packet's prescribed fallback, retaining the actual root x and charging overlap among physical windows.

## 4. Fallback: anchored true-root windows

Fix the physical anchor x before any modular projection. For each selected record, keep the actual signed gaps and actual endpoints; do not replace them by residue classes. A window is a pair of integer intervals I_x,J_x for the two physical endpoints (equivalently, the two signed gaps from x), together with exact carry/lift labels (u,v) and the primitive direction class. Count the attained root set, not the full ambient interval.

The required estimate is a charged-cover inequality. For a cover W_x of the actual records R_x, require

    sum_{W in W_x, record in W} charge(W,record) >= 1

for every selected record, with total charge controlled by the actual overlap multiplicity. A useful saving would follow if one exhibits a cover with:
1. n^o(1), or otherwise explicitly bounded, overlap on selected physical records;
2. a per-window bound retaining true-root divisor/curve completion rather than an ambient M-length bound;
3. total window cost with exponent strictly below the n^(1+delta/4-o(1)) cycle-rich family.

First discriminating test: fix x, enumerate actual (y,z,w) satisfying the exact integer equation and all current gcd/borrow/unit selections, and compare (i) primitive direction height, (ii) exact carry pair (u,v), (iii) physical gap windows, and (iv) multiplicity with which each record is covered by dyadic windows. Include A08 as a regression: it must show linear concentration with no cycles, not a false saving.

A window proof cannot simply sum over all x and all dyadic scales: that introduces uncontrolled overlap. The overlap charge must be written down and proved against actual record incidence.

## 5. Current status and next active subclaim

- Proved input (not new here): low-height union bound; anchored two-switch conic/rational-forecast bound; exact cofactor/Jacobi identities; A08 linear fixed-ratio/fixed-T obstruction.
- New conclusion of this pass: the natural geometry-of-numbers scale is sqrt(p) ~ n, while the known low-height saving only reaches n^(sigma/3-epsilon_0). The raw height split leaves a genuine intermediate/high-height regime; Dirichlet alone cannot remove it.
- Open: any saving for the unrestricted high-height primitive-lattice sector; any charged true-root window cover with subcritical total cost.
- Next test: build a fixed-anchor exact-record enumerator with primitive-lattice reduction and dyadic physical windows; validate against the A08 linear extremizer, then test whether cycle-rich records force lower window overlap or multiple independent carry directions.
- Do not claim: a high-height theorem, a superlinear fixed-lambda fibre bound, cancellation, or closure of the scalar eighth.

## Sources pinned

- Task packet: auxiliary/2026-12-02/B01.md, SHA 79b572244769f80cd62b83c307cbf09888d1a11e.
- Shared two-switch input: notes/support-two-switch-conic.md, SHA 792af678b1bfa5c2c870be0521b5771879d0af8f.
- Live integrator synthesis: checkpoints/integrator-main-agent-synthesis-2026-12-02.md, main SHA e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d.
- Exact cofactor/Jacobi bridge and regression: notes/integrator-cofactor-row-color-jacobi-bridge.md and experiments/integrator_cofactor_row_color_jacobi_checks.py, main SHA e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d.



## 6. Exact line-label spread and high-height A08 stress tests (2026-12-02)

Rechecked the live source branches: main remains at e37b748; A01 at 7f497bb; A02 at 675a4f6; A05 at 1bd2c3d; A08 at 5d75f13. A05 has now closed every fixed affine-center fibre at target scale, while its global signed-center aggregation remains open. The shared two-switch note already supplies arbitrary-height fixed-alpha moving-forecast bounds; B01 now writes the exact true-root list that those bounds charge.

For a primitive direction (k,m) and fixed exact lift U, the exact-line divisor cut gives O(M^eps n) records. Therefore a sector with n^(1+sigma-o(1)) records must occupy at least n^(sigma-o(1)) distinct triples (k,m,U). If the Jacobi phase Omega/g is fixed, at most two gap ratios alpha remain, so the same mass must spread over at least n^(sigma-o(1)) first-lift values U. This is a necessary spread, not a closing estimate.

The two exact lifts are now kept together:
    k*j - m*j' = p*U,
    k*q' - m*q = p*V,
    k*t = p*(U*q - j'*V).

The fixed-alpha true-root fallback is made explicit by anchoring the actual w and writing
    y-w = (x-w-p*U) - alpha*(z-w).
For each actual anchor w, the intercept list L_w(alpha) is the list of x-w-p*U values. The shared conic theorem bounds hits by
    M^eps*(1+M/p)*(n + sum_w |L_w(alpha)|),
with its already-paid exceptional anchors/split case. A fixed-alpha superlinear slice therefore needs superlinear total true-root list size; the remaining task is to charge repeated intercepts across a second physical anchor rather than count ambient intervals.

Two complementary A08 regressions were added:
- A08.17 affine family: one low-height exact line (k,m,U)=(1,211,-16103880) retains n^(1-o(1)) records after gcd/borrow selection; the second lift V varies. The finite p=10007 audit enumerates 352 records on 88 four-root packets and retains 16 on this line with distinct V, row colors and integer Omega.
- A08.20 quadratic depth-one family: p=478801, 392 parameters, n=1568, M=955205, t=p. For the designated orientation j=rho+1, j'=rho, the primitive direction (k,m)=(rho,rho+1) has height comparable to sqrt(p), while both exact lifts are fixed (U,V)=(0,-1). The 392 directions are distinct. Thus high height does not force lift spread at linear scale; direction spread can carry it instead.

The anchor/window regression returns 16/16 occupied windows for the affine control and 392/392 for the high-height quadratic control, each with maximum overlap one. Neither control is falsely compressed. Regression command:
    python3 auxiliary/B01/b01_exact_line_label_spread_checks.py
Result: PASS.

Durable files:
- auxiliary/B01/exact-line-label-spread.md
- auxiliary/B01/b01_exact_line_label_spread_checks.py

Next: pin one physical root shared by two consecutive fully-rainbow cycle records, retain both exact lifts (U,V), and bound the joint true endpoint-window list before summing over anchors. The A08 matching and high-height quadratic family remain mandatory controls. No high-height theorem or scalar-eighth closure is claimed.


## 7. Phase-or-lift dichotomy (2026-12-02)

The line-label spread from Section 6 has a direct integration consequence. If D is the number of selected primitive directions and U_count the number of first-lift values, then D*U_count >= n^(sigma-o(1)). The Jacobi phase lambda=alpha-alpha^(-1) is at most two-to-one in alpha, so the number D_phase of cofactor phases satisfies D_phase >= D/2. Hence
    max(D_phase,U_count) >= n^(sigma/2-o(1)).

This splits any hypothetical superlinear cell into two live interfaces:
- phase-rich: many distinct cofactor phases, to be fed to A01's cofactor-chirp/cycle-trace estimate;
- lift-rich: many exact first-lift values, so the integer lift Fourier variable must be retained rather than collapsed at zero frequency.

The A08.20 high-height regression is phase-rich (392 directions and 392 phases) with U=0,V=-1 fixed. A08.17 is phase-poor (one direction/phase) with U fixed and V varying. Both are only linear, so they test the boundary but do not settle either interface.

The dichotomy is proved; the transfer to signed cancellation or a charged two-anchor cycle bound remains OPEN. Next: test the two consecutive records around a shared physical root, keeping both (U,V) pairs and the actual endpoint windows.


## 8. Low-height exact-line labels acquire a cycle voltage

The old low-height union bound pays (H^2) primitive directions and
(O(1+HM/p)) exact line lifts (U) per direction.  The difficult
(H^3M/p) term is therefore exactly the freedom of those integer lifts.

For one native A05 edge put
[
r=C-D,qquad j=A-B,qquad h=j-r.
]
A chosen primitive low direction ((k,m)) and its exact lift satisfy
[
kj-mr=pU.
]
Hence
[
(k-m)r+kh=pU.
]
On an actual bipartite cycle, with traversal signs (arepsilon_i),
the graph gaps telescope:
[
sum_iarepsilon_i r_i=0.
]
Therefore the exact line labels obey
[
oxed{
psum_iarepsilon_irac{U_i}{k_i-m_i}
=
sum_iarepsilon_irac{k_i h_i}{k_i-m_i}.
}
]
This is an exact rational identity, not a mod-(p) reduction.

In the same-direction case it becomes
[
ksum_iarepsilon_i h_i
=
psum_iarepsilon_i U_i.
]
If the whole even cycle lies on one exact line ((k,m,U)), then
(sum_iarepsilon_i U=0) and consequently
[
sum_iarepsilon_i h_i=0.
]

This gives the first explicit multi-edge coupling between the line-lift
variable responsible for the (H^3) loss and A05's already-rainbow exact
ordinary-defect colour.  It also explains why A08.17 does not refute a
cycle-based improvement: its sharp common-selector exact-line family is a
matching.

Durable:
- `auxiliary/B01/checkpoint-08-low-height-cycle-line-voltage.md`
- `auxiliary/B01/b01_low_height_cycle_voltage_checks.py`

The exact integer regression fixture has been corrected and independently
rechecked.

### Next

Do not try to improve the (O(n)) single-line fibre.  Instead test whether
the small-coefficient cycle relation above gives subpower closing
multiplicity on the fully-rainbow A05 cycle packing, or construct a genuine
superlinear cycle-rich low-height family satisfying it.  Preserve (U);
reducing the line equation modulo (p) erases the variable responsible for
the current (H^3) threshold.
