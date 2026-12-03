# C02 checkpoint 43 — local B04 multiplier algebra is exhausted on the live first-prime branch

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED integration audit. This closes the local multiplier-shape classification; only path/operator aggregation remains. Scalar eighth remains open.

Checkpoints 38--42 close the nontrivial multiplier norm, split, and degree-drop
lanes at fixed physical colors. This audit checks the remaining domain
failures against the already-paid first-prime cleanups.

The conclusion is:
\[
\boxed{
\text{on the live C01/C02 first-prime branch, every local B04 multiplier
shape exception is either }O(1)\text{-fibre or already paid.}
}
\tag{1}
\]

There is no unclassified local algebraic multiplier lane left.

This statement is deliberately local. It does not say that a fixed graph
root has only \(O(1)\) bad incident edges, because the retained physical
colors \(h,\Omega\) can move. The remaining problem is to aggregate the
constant-fibre relations on a root-private path/cycle carrier.

## 1. Live B04 chart

For one B04 edge
\[
e=(D,C,A,B)
\]
write
\[
j=A-B,\qquad r=C-D,\qquad h=j-r.
\]
The shape coordinates are
\[
\alpha=j/r,\qquad L=(B-D)/r.
\]

The nontrivial multiplier chart requires
\[
jr h (j+r)\ne0
\tag{2}
\]
and, for the monic quadratic chart,
\[
A_2\ne0.
\tag{3}
\]

The possible failures are therefore:

1. \(j=0\);
2. \(r=0\);
3. \(h=0\), equivalently \(j=r\), the identity direction;
4. \(j+r=0\), equivalently \(j=-r\), the reflection direction;
5. non-p-unit original chord gaps;
6. \(A_2=0\);
7. nontrivial split/cube-root slopes introduced by finite-field factorization;
8. good-chart multiplier norm/split resonances.

We account for all eight.

## 2. Zero physical gaps

The conditions
\[
j=0
\quad\text{or}\quad
r=0
\tag{4}
\]
are zero-chord-gap branches.

They are absent from the endpoint-distinct/nonzero-score live B04 chart used
by the cycle/monodromy program. In Hadamard coordinates they are precisely
\[
v=-h
\quad\text{or}\quad
v=h.
\]

Checkpoints 40--42 always separated these factors before applying their
finite-fibre arguments.

No new count is required here.

## 3. Original first-prime chord gaps are p-units

The main first-prime smooth-secant cleanup proves that the selected root set
has pairwise distinct \(P\)-values modulo the genuine first prime \(p\).
Hence distinct physical endpoints are also distinct modulo \(p\).

Therefore each original chord gap is a p-unit:
\[
\boxed{p\nmid j r.}
\tag{5}
\]

The same cleanup further retains
\[
p\nmid hqR\Delta
\tag{6}
\]
for the output defect/resultant labels.

Thus denominator failure caused by
\[
p\mid j
\quad\text{or}\quad
p\mid r
\]
does not occur on the live generic first-prime branch.

Reference:
notes/generic-first-prime-smooth-secants.md.

## 4. Identity direction is already removed

The identity direction is
\[
j=r,
\qquad
\alpha=1,
\qquad
h=0.
\tag{7}
\]

C01's direction-height checkpoint states explicitly that the standard
generic B01/B03 switch cell removes
\[
\alpha=0,1.
\]
The prime-pool successor preserves that cleanup.

References:
- checkpoints/c01-direction-height-phase-spread-dichotomy.md;
- notes/c01-prime-pool-removes-split-slopes.md.

So the identity lane is not part of the live multiplier problem.

## 5. Reflection direction is already paid

The reflection direction is
\[
j=-r,
\qquad
\alpha=-1.
\tag{8}
\]

C01's exact canonical-lift/cofactor checkpoint identifies the two zeros of
the second-lift recovery coefficient as exactly
\[
a\equiv\pm1\pmod p
\]
and records that both directions have already been pruned at only linear
fixed-carry cost.

In its notation:
- \(a=1\) is the identity direction;
- \(a=-1\) is the reflection direction.

Reference:
checkpoints/c01-canonical-lift-cofactor-determinant-formula.md.

Thus \(j+r=0\) is a paid named branch, not an unclassified multiplier
denominator.

## 6. Nontrivial cube-root split slopes are empty after prime selection

A separate C01 prime-pool cleanup restricts genuine first primes to
\[
\boxed{p\equiv11\pmod{12}.}
\tag{9}
\]
Hence
\[
p\equiv2\pmod3
\]
and the cube map is a bijection on \(\mathbf F_p^\times\):
\[
\alpha^3=1
\Longrightarrow
\alpha=1.
\tag{10}
\]

The nontrivial finite-field split-slope lane therefore disappears entirely;
the surviving \(\alpha=1\) case is already removed by Section 4.

Reference:
notes/c01-prime-pool-removes-split-slopes.md.

## 7. Leading multiplier degree drop is finite

Checkpoint 42 proves:
\[
\boxed{
(h,t,\Omega)\text{ fixed},\ A_2=0
\Longrightarrow
O(1)\text{ physical edges}.
}
\tag{11}
\]

The proof is characteristic-uniform for every good \(p>3\), using the
absolutely irreducible cleared cubic
\[
D_3=(u+v)^3-(u-h)^3-(v-h)^3
\]
and the even physical sextic.

Thus the monic-chart degree drop is not a broad bad-reduction family.

## 8. Every good-chart norm and split branch is finite

Checkpoint 40 proves, uniformly in a prescribed multiplier product \(P_0\),
\[
\boxed{
(h,t,\Omega,P_{\rm mult})\text{ fixed}
\Longrightarrow
O(1)\text{ physical edges}.
}
\tag{12}
\]

This closes:
\[
P_i=P_j,
\qquad
P_iP_j=1.
\]

Checkpoint 41 proves
\[
\boxed{
(h,t,\Omega)\text{ fixed},\ P=S^2
\Longrightarrow
O(1)\text{ physical edges}.
}
\tag{13}
\]

Any companion root-evaluation condition from the inert-prime cube-twist
trichotomy only thins (13).

Thus the good-reduction norm/split alternatives are all finite.

## 9. Canonical labels carry no hidden B04 shape freedom

Checkpoint 38 proves
\[
\boxed{
(p,t,a,U,h,\Omega)
\Longrightarrow
O(1)\text{ B04 shapes }(\alpha,L).
}
\tag{14}
\]

C01 independently proves that the same data recover the canonical second
lift \(V\) exactly on the generic branch.

Therefore no extra continuous/transverse shape variable is hidden when the
B03/C01 canonical edge colors are transported into the B04 multiplier
language.

## 10. Exhausted local menu

Combining Sections 2--9:

| local multiplier issue | status |
|---|---|
| \(j=0\), \(r=0\) | zero-gap live-chart deletion |
| \(p\mid jr\) | absent on generic first-prime root core |
| \(j=r\) | identity direction removed |
| \(j=-r\) | reflection direction paid |
| nontrivial \(\alpha^3=1\) | empty for \(p\equiv11\bmod12\) |
| \(A_2=0\) | absolute finite fibre |
| fixed multiplier norm | absolute finite fibre |
| split \(P=S^2\) | absolute finite fibre |
| canonical-to-shape replication | absolute finite fibre |

Hence
\[
\boxed{
\text{there is no remaining local B04 multiplier-algebra classification
problem on the live branch.}
}
\tag{15}
\]

## 11. Exact remaining quantifier

Equation (15) must not be misread as a global conflict-degree theorem.

At a fixed graph root, a family of incident edges may vary:
\[
h,\quad \Omega,\quad a,\quad U,\quad t.
\]
The finite-fibre theorems say only that once the relevant physical colors
are fixed, the B04 multiplier shape cannot add another power of
multiplicity.

Therefore the next task is combinatorial/algebraic aggregation:

> On the B03/A05 root-private path or common-boundary theta carrier, show
> that the finitely many cube-product/closing multiplier conditions can be
> included in the existing bounded-degree conflict menu before a path is
> chosen, or prove that a high bad-prefix family forces polynomial spread in
> the already-rainbow colors \((h,\Omega)\) / canonical \((a,U)\).

This is the true remaining quantifier.

## 12. Successor

The cheapest next route is B03 four-coordinate avoidance, but its scope must
be checked carefully: the two internal turn codes decode the middle edge,
not automatically both outer companion endpoints of a three-edge prefix.

So the next theorem must use either:
1. the full exact turn vector plus common-boundary data; or
2. one extra boundary turn/root label;

to make the B04 prefix resonance a supplied bounded-degree hypersurface in
the path code.

Only after that typing check may the path-extraction avoidance theorem be
invoked.

No scalar-eighth closure is claimed.
