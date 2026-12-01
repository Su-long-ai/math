# Parallel Research Program — 10 Agents + Integrator

Baseline: `f49a418` and later `main`.

Primary target:
[
E_8(P,A)ll_{P,arepsilon} M^arepsilon |A|^5.
]

Current high-branch state:
- genuine fixed-ratio excess gives a retained (n^{4-o(1)}) marked four-root family;
- occupied ((t,h)) cells are (n^{3-o(1)});
- occupied ((t,h,q)) cells are (n^{4-o(1)});
- heavy levels have effective ordinary-defect support (n^{delta/2-o(1)});
- heavy levels have effective ((h,q))-support and resultant support (n^{1+delta/2-o(1)});
- equal/small-difference/small-reduced-ratio/cross-gap-dividing resultant branches are already paid.

Do not pursue a theorem saying the genuine high branch concentrates on a subpower ordinary-defect menu; the latest checkpoint proves the opposite.

## Shared rules

Each agent owns one durable workstream and may continue for many rounds. Do not stop after one negative lemma. If a route fails:
1. record the obstruction/counterexample;
2. identify the strongest surviving statement;
3. continue to the next highest-yield variant in the same workstream.

Every substantive result must be committed on the agent's branch, with:
- a proof note in `notes/`;
- exact regression / symbolic experiment in `experiments/` when applicable;
- a short checkpoint in `checkpoints/`;
- explicit OPEN / PROVED / CONDITIONAL labels.

Do not edit the same global `STATUS.md` from parallel branches. The integrator updates global STATUS/HANDOFF after merging.

Branch convention:
- `research/a01-signed-dispersion`
- `research/a02-resultant-incidence`
- `research/a03-resultant-energy`
- `research/a04-defect-graph`
- `research/a05-deterministic-core`
- `research/a06-anisotropic-rank3`
- `research/a07-generic-fixed-level`
- `research/a08-counterexample-lab`
- `research/a09-external-tools`
- `research/a10-formal-audit`

Each branch keeps `AGENT_LOG.md` with current theorem, failed candidates, exact next move, and dependencies on other agents.

## A01 — Signed dispersion with the first-prime mark

Long-term goal: derive a cross-cell signed/large-sieve saving for the broad ((t,h)) family while retaining the actual first-prime mark from the heavy-mass inverse.

Primary objects:
[
sum_{p}left|sum_{(t,h)inmathcal G_p} w_{t,h}ight|^2
]
and refinements by primitive conductor / slope.

Tasks:
- build an exact dictionary between the heavy-branch first-prime data and the Type-II variables;
- test primitive conductor grouping;
- separate zero/nonzero frequencies;
- study slope determinants (jq'-j'q);
- exploit true shared weights before absolute values;
- produce either a power-saving inequality or a sharp model obstruction.

This is a multi-round analytic program, not a one-lemma task.

## A02 — Quartic resultant incidence

Core identity:
[
h^4+3q^2-4hell_3=12R.
]

Goal: show that (n^{4-o(1)}) occupied full-moment cells cannot maintain all currently forced separation conditions.

Tasks:
- incidences on the quartic surface;
- difference surfaces for two cells;
- determinant / Bombieri–Pila / determinant-method cuts;
- fixed (h), fixed (q), dyadic (R), and mixed projections;
- identify low-degree exceptional components and classify them;
- connect any exceptional component to already-paid fixed-score curve theorems.

## A03 — Additive/multiplicative energy of resultants

Treat the surviving resultant set as an arithmetic object.

Goal: force one of:
- small (R-R');
- large common gcd;
- repeated quotient;
- low-dimensional multiplicative structure;
- a sum-product expansion contradiction.

Tasks:
- bound (E_+(R)), (E_	imes(R)), quotient energy, gcd energy;
- use the fact each heavy scalar level realizes nearly as many distinct (R)'s as records;
- exploit the four-factor structure
  [
  R=(x-y)(x-z)(w-y)(w-z);
  ]
- search for Balog–Szemerédi / sum-product statements that preserve actual-root provenance;
- classify product-set countermodels.

## A04 — Broad defect graph / graph-theoretic inverse

Build the bipartite/hypergraph on scalar levels, ordinary defects, square defects and resultants.

Goal: convert
[
#(t,h)ge n^{3-o(1)},qquad #(t,h,q)ge n^{4-o(1)}
]
plus heavy-level lower degrees into a structured subgraph that one of the existing arithmetic cuts can pay.

Tasks:
- dyadic degree regularization;
- dependent random choice;
- codegree and cycle extraction;
- endpoint-disjoint cycles;
- mixed (h,q,R) cycle identities;
- compare resulting cycles against existing CRT / chord-expansion machinery.

## A05 — Deterministic extraction of a hereditary good core

Start from `physical-random-selector-lambda-eight.md`.

Random selection gives a square-root-sized hereditary subset with weighted diagonal eighth for all weights.

Goal: derandomize and enlarge this to a near-linear core under the hypotheses of a hypothetical counterexample.

Tasks:
- conditional expectation / entropy method;
- iterative sparsification;
- discrepancy / partial coloring;
- BSS/spectral sparsification analogues for the exact defect hypergraph;
- use heavy-level broadness to show bad masks cannot dominate;
- determine the maximal deterministic core exponent obtainable from current collision budgets.

Do not assume a generic random subset theorem already implies a deterministic near-linear core.

## A06 — Remaining anisotropic rank-three boxes

Balanced rank-three is closed. Work only on genuinely unbalanced leftover shapes.

Tasks:
- map the full exponent simplex ((u,b,v)), (u+b+v=2);
- combine short-axis slicing, dominant-long shear, face refunds and mixed physical axes;
- close open cells with exact finite-weight determinant staircases;
- isolate any truly exceptional anisotropic surface profiles;
- avoid redoing balanced weight-nine or balanced all-weight work.

Deliverable should be an explicit covered-region plot/table in exponent space and rigorous inequalities for each new region.

## A07 — Generic nonzero fixed-level target

Target:
[
c_tll M^arepsilon n
]
for every nonzero scalar level.

Already paid:
- commensurate critical centres;
- supplied bounded-degree defect curves;
- many resultant / cofactor / norm sectors.

Tasks:
- remove the commensurability assumption;
- classify exceptional centre vectors;
- use the exact quartic norm/resultant identities across arbitrary centres;
- study whether broad defect dispersion can replace a short forecast;
- search for a finite-dimensional obstruction to sharp fixed-level linearity.

This workstream should stay separate from the full eighth unless a theorem genuinely transfers.

## A08 — Counterexample / obstruction laboratory

Purpose: kill false forcing statements early.

Build parameterized and computational examples satisfying as many real residual conditions as possible:
- eight distinct roots;
- large ordinary defects;
- (R
e R');
- large (|R-R'|);
- large reduced resultant ratios;
- no cross-gap divisibility;
- many (h,q,R);
- first-prime noncollision conditions.

Methods:
- exact integer enumeration;
- modular SAT/SMT / ILP where useful;
- symbolic elimination;
- search for growing parametric families, not just isolated tiny examples.

Every failed conjecture must be recorded with the strongest correct replacement.

## A09 — External theorem extraction

Continuously scan relevant current literature/upstream work, but only for results that can attach directly to the residual.

Targets:
- signed large sieve with moving moduli;
- polynomial incidence on quartic surfaces;
- additive/multiplicative energy of polynomial images;
- shifted sparse cubic sixth correlations;
- sparse two-phase Vinogradov moments;
- divisor correlations retaining signs;
- sum-product with gcd restrictions.

For every candidate theorem:
1. write its exact hypotheses;
2. map them to our variables;
3. identify the missing hypothesis;
4. attempt the smallest adaptation needed;
5. reject it if it does not reduce the residual.

No literature-summary-only commits.

## A10 — Formal audit, Lean-ready interfaces and regression

Continuously audit the strongest new claims from all branches.

Tasks:
- verify normalization for general (P=aX^3+bX^2+cX+d);
- detect marked-vs-full multiplicity mistakes;
- check exponent losses;
- formalize stable algebraic identities in Lean;
- build randomized/exhaustive exact regressions for analytic reductions;
- maintain a dependency graph of proved lemmas versus heuristic inputs.

A10 should actively challenge A01–A07 rather than merely formalize them.

## Integrator (main ChatGPT)

Owns:
- the A01/A02 interface;
- merge decisions;
- global exponent ledger;
- cross-agent dependency resolution;
- `STATUS.md` / `HANDOFF.md`;
- choosing the next global highest-yield target after each batch.

Priority order for integration:
1. a theorem reducing unrestricted high-branch mass;
2. a counterexample eliminating a major candidate forcing statement;
3. a new deterministic inverse;
4. closure of a substantial anisotropic/fixed-level sector;
5. isolated local lemmas.

## Reporting contract

Each agent keeps working until one of these happens:
- it proves a theorem that materially reduces the residual;
- it finds a serious obstruction and then develops the strongest surviving alternative;
- its workstream is subsumed by another theorem.

Per checkpoint report:

CLAIM — exact proved/conditional statement.

IMPACT — which residual shrinks.

PROOF — key mechanism, not prose summary.

EXPONENTS — all powers of (n,M,delta,arepsilon).

OBSTRUCTIONS — failed candidate statements / examples.

FILES — durable artifacts.

NEXT — next theorem to attempt in the same workstream.

The goal is sustained research, not one-shot answers.
