# A06 checkpoint — weight-16 obstruction closed; final coverage audit still OPEN

**CORRECTED STATUS.**

The new low-pole arguments close the canonical weight-16 obstruction throughout the
remaining short-physical-primary endpoint:

- genus two forces an independent weight <= 3 auxiliary;
- genus one forces an independent weight <= 4 auxiliary;
- the low-weight endpoint certificates pay those auxiliaries over the full residual range.

The exact endpoint regression is in
`experiments/a06_short_primary_low_weight_endpoint.py`.

However this does **not yet close the whole A06 workstream**.  The preceding residual-polytope
audit also reported isolated near-diagonal cells carrying canonical weight-15 and weight-18
profiles.  Those cells must be checked against the existing whole-space/face staircases or
given their own low-weight reduction before Issue #7 can be marked proved.

Therefore the current state is:

[
\boxed{\text{weight-16 residual CLOSED; A06 global coverage audit OPEN.}}
]

The unrestricted scalar eighth remains OPEN as well.

Next:
1. enumerate every surviving weight-15/18 high-u cell with exact rational arithmetic;
2. test existing whole-space, dominant-face, and short-face terminal conditions;
3. if any cell survives, derive its precise subsidiary-curve profile and close it separately;
4. only then mark A06 CLOSED.
