# A07 — rainbow \(h,A,B\) does not eliminate genuine four-cycles

**Status: exact obstruction to a tempting graph-theoretic shortcut.**

The rooted-colored cycle amplification proves that a bad fixed level forces
many genuine cycles after thinning so that the edge values of each of
\[
h,\qquad A,\qquad B
\]
are pairwise distinct around the cycle.

It is tempting to hope that these three simultaneous rainbow conditions
already exclude \(C_4\), which would allow a pure extremal-graph bound.
That statement is false.

For the pure cube, use graph vertices
\[
x_1=14,\quad x_2=7,\qquad
y_1=22,\quad y_2=16
\]
and complementary ordered label pairs
\[
(c_1,d_1)=(10,6),\quad
(c_2,d_2)=(17,12),\quad
(c_3,d_3)=(2,15),\quad
(c_4,d_4)=(4,18).
\]

The four cycle edges, in the standard order, are
\[
(14,22,10,6),\quad
(7,22,17,12),\quad
(7,16,2,15),\quad
(14,16,4,18).
\]

All twelve physical roots are pairwise distinct.  Every edge has the same
nonzero scalar level
\[
x^3-y^3+c^3-d^3=-7120.
\]

With the A07 rooted colors
\[
h=x-y-d+c,
\qquad
A=(x-y)(c-d),
\qquad
B=(x-d)(c-y),
\]
the four triples are
\[
(-4,-32,-96),\qquad
(-10,-75,25),\qquad
(-22,117,112),\qquad
(-16,28,48).
\]

Thus:
- the four \(h\)-values are pairwise distinct;
- the four \(A\)-values are pairwise distinct;
- the four \(B\)-values are pairwise distinct;
- nevertheless the genuine \(C_4\) exists.

So the colored-cycle reduction cannot be closed by claiming a girth
increase from proper/rainbow \(h,A,B\) colors.

The surviving useful structure is arithmetic: the four edge triples are
not arbitrary, and each exact \((t,h,A,B)\) has at most eight lifts.  Any
cycle upper must exploit algebraic relations between **successive**
\((h,A,B)\)-triples and their shared roots, or a signed/height constraint;
ordinary \(C_4\)-free extremal graph theory is unavailable.
