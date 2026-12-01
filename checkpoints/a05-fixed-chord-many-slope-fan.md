# A05 checkpoint — fixed-chord fan is generic in slope and determinant

For the fixed-chord multi-carry fan of size
[
Lge n^{delta/2-o(1)},
]
all partner chords lie in one score row (g).

A fixed exact gap (j) gives a quadratic row equation modulo the good first
prime, so it supports at most two actual chords.  Hence the fan has
[
#{j_i}, #{h_i=j_ast-j_i}
ge n^{delta/2-o(1)}.
]

With
[
r_i=j_i/j_ast,
]
the A01 determinant satisfies
[
Omega_i/gequiv r_i^{-1}-r_ipmod p.
]
This map is at most two-to-one, so
[
#{Omega_imod p}
ge n^{delta/2-o(1)}.
]

A02's positive-dimensional scaled-Gram exceptions correspond to only
(O(1)) slope values, so deleting them preserves the whole exponent.

## NEXT

Attack the pinned **many-slope** cross-row re-realization; fixed-slope and
local Gram-degeneracy routes are exhausted.
