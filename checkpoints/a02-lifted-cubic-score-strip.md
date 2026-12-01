# A02 checkpoint — superlinear rows = lifted cubic vertical-difference problem

## CLAIM — PROVED exact reformulation

For each cleaned root write
\[
P(x)=r_x+p q_x,\qquad 0\le r_x<p,
\]
and set
\[
Z_x=(r_x,q_x).
\]

Every nonzero chord score has a unique representation
\[
P(x)-P(y)=g+pk,\qquad 1\le g\le p-1.
\]
Let \(m_p(g,k)\) count physical chords with this exact score.

Then for \(t=pL\),
\[
\boxed{
C_g(pL)=\sum_k m_p(g,k)m_p(g,k-L),
}
\]
and
\[
\boxed{
R_p(pL)
=
\#\{g:\exists k,\ (g,k),(g,k-L)\text{ are physical chord scores}\}.
}
\]

The chord score point is the folded lifted-root difference
\[
(g,k)=Z_x-Z_y+\varepsilon_{xy}(p,-1),
\qquad \varepsilon_{xy}\in\{0,1\}.
\]

Hence two same-row chords with exact carry \(pL\) satisfy
\[
\boxed{
Z_x-Z_y-Z_z+Z_w=(mp,L-m),
\qquad m\in\{-1,0,1\}.
}
\]

Therefore if \(R_p(pL)\ge R\), one of these three fixed target vectors is
represented by at least \(R/3\) **distinct folded horizontal chord-difference
classes**.

A05's hypothetical residual
\[
R_{p_0}(t_0)\ge n^{1+\delta/2-o(1)}
\]
would thus force one fixed target on the \(n\)-point lifted cubic graph
\[
\mathcal Z_{p_0}
=
\{(P(x)\bmod p_0,\ (P(x)-(P(x)\bmod p_0))/p_0):x\in A\}
\]
to carry \(n^{1+\delta/2-o(1)}\) distinct horizontal classes.

A08 shows the linear \(n\)-scale is attainable, so the sharp target is now
to prove an \(n^{1+o(1)}\) bound for this lifted physical problem.

## IMPACT

This retains exactly the two data pieces that all previous black-box routes
lost:

- the genuine first-prime residue;
- the exact integer carry.

It is the natural arithmetic-algebraic interface for the superlinear
active-row theorem.

## FILES

- \`notes/a02-lifted-cubic-score-strip.md\`
- \`experiments/a02_lifted_cubic_score_strip.py\`

## NEXT

Attack the three fixed lifted targets directly.  Do not eliminate the lift
back to the group-related four-cube hypersurface and do not reduce away the
integer quotient.
