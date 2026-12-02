# Integrator correction — B10 fixed-shape alternative-root audit

**Status:** the B10 conclusion “no complete alternate fixed-shape four-root edge” survives this finite fixture, but the stronger claim “no pair of the three alternative roots can both be physical” is false. The current B10 regression fails exactly at that stronger assertion.

## Exact counterexample

Use B08's \(P(X)=X^3\) fixture:
\[
p=51343,\quad A=\{300,600,\ldots,90000\},\quad M=90000.
\]
For the first displayed path shape \(1\to8\), the alternative root residues at anchor index \(223\) are
\[
(49026,21557,17957)\pmod p.
\]
The anchor itself is the physical root \(300\cdot223=66900\), residue \(15557\). Of the three alternative roots, the first has no physical lift in \(A\), while the other two do:
\[
21557\longleftrightarrow72900,\qquad
17957\longleftrightarrow69300.
\]
Thus the membership vector is exactly \((0,1,1)\). This is a genuine pairwise lift, contradicting B10's assertion that no pair can occur.

Exhausting all 300 anchors for all eight displayed path shapes gives:
- no anchor with all three alternative roots in \(A\);
- one pair-hit, at index \(223\) on shape \(1\to8\);
- no pair-hit on the other seven shapes;
- the original branch has exactly its designated physical anchor on each shape.

Therefore the valid conclusion is only that **no complete alternate four-root edge** is realized in this fixture. Any later argument that needs the absence of two simultaneously physical alternatives is unsupported.

## Regression

Run:
\`\`\`bash
python experiments/integrator_b10_fixed_shape_lift_audit_correction.py
\`\`\`

The script recomputes the eight fixed-\((\alpha,L)\) shapes, the alternative \(\Delta\)-root, and all 300 anchor memberships. It asserts the exact \((0,1,1)\) witness and the absence of a full three-root alternative. The original B10 compatibility_checks.py fails at line 492 because it asserts “not anchor_hits and not pair_hits”. Replacing that with “assert not anchor_hits” makes the remaining compatibility checks pass in the independent run.

This is a finite correction, not a counterexample to B10's weaker no-complete-edge conclusion and not an asymptotic statement.
