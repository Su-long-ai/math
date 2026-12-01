# A05 checkpoint — fixed physical chord across many exact carries

Keep only the endpoint-disjoint cross-row normalized energy.  If
(e_p(t)) counts ordered row pairs at exact carry (t) with an actual
eight-distinct witness, then
[
sum_{p,t}e_p(t)ge n^{5+delta/2-o(1)}.
]
Hence one genuine prime satisfies
[
sum_te_p(t)ge n^{3+delta/2-o(1)}.
]

In the A08-sharp branch (R_p(t)le n^{1+o(1)}), choose one physical witness
per ordered row edge.  There are (n^{3+delta/2-o(1)}) such witness
incidences but only (n^{2+o(1)}) physical chords.  Therefore one fixed
chord (c_ast) occurs in
[
n^{1+delta/2-o(1)}
]
incidences.

A single exact carry can account for at most (n^{1+o(1)}) of them
(partner-row count times the divisor-thin completion of the other central
chord).  Thus (c_ast) participates in
[
oxed{n^{delta/2-o(1)}}
]
different exact carries.

All corresponding partner chords lie in the same score row as (c_ast)
and are pairwise endpoint-disjoint, and every carry also has an
endpoint-disjoint witness in another score row.

## NEXT

Exploit the fixed physical gap/cofactor of (c_ast) against the many
partner chords and their other-row re-realizations.
