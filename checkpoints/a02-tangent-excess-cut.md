# A02 checkpoint — target-scale tangent-excess cut

**CLAIM — PROVED.** For two four-distinct blocks on the same pure-cubic
scalar level, with cells \(p=(h,q,R)\) and \(p'=(H,Q,R')\), define
\[
\mathcal E_p(p')
=
12(R'-R)-4(h^3-t)(H-h)-6q(Q-q).
\]
Then
\[
\mathcal E_p(p')
=(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2\ge0.
\]
Uniformly for \(K\ge1\),
\[
\#\{(p,p'):\mathcal E_p(p')\le K\}
\ll_\eta M^\eta n^4(1+K^{3/4}).
\]

At \(K=n^{4/3}\) this is \(O(M^\eta n^5)\).  If a branch really has
\(n^{5+\delta}\) mass, \(K=n^{4/3+\delta}\) still costs only
\(M^\eta n^{5+3\delta/4}\), so a power-size excess can be trimmed to satisfy
\[
\mathcal E_p(p')>n^{4/3+\delta}
\]
in addition to the existing resultant separation conditions.

**IMPACT.** This is a new simultaneous interval cut, not merely one adaptive
bounded-degree curve.  It removes \(K\) tangent-excess shells at once and adds
an independent geometric separation condition to the surviving A02 core.

**EXPONENTS.** The \(K^{3/4}\) comes from
\[
|H-h|\ll K^{1/4},\qquad |Q-q|\ll K^{1/2}.
\]
Each full \((t,H,Q)\) cell has \(M^{o(1)}\) lifts.  Thus target scale is
\(n^4K^{3/4}\le n^5\), i.e. \(K\le n^{4/3}\).

**OBSTRUCTION.** This does not force a collision to have small tangent excess.
The anisotropic box itself can contain \(K^{3/4}\) integer defect pairs, so a
stronger global statement needs extra arithmetic/incidence input.

**FILES.**
- \`notes/a02-tangent-excess-incidence-cut.md\`
- \`experiments/a02_tangent_excess_checks.py\`

**NEXT.** Attack the large-tangent-excess remainder jointly with the existing
large resultant-difference / large reduced-ratio / nondivisibility
conditions, using the two-cell difference surface.
