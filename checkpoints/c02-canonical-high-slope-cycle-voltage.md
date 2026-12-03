# C02 checkpoint 14 — canonical high-slope cycle voltage and unique closing slope

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact all-height cycle theorem. Scalar eighth remains open.

Checkpoint 13 reduces the generic row-resolved cross-label obstruction to
different canonical slopes.  C01 pays low projective height, so the live
sector is genuinely high-direction / phase-rich.

B01 already records a cycle voltage for arbitrary primitive low-height
directions \((k,m)\).  The point here is that the **canonical residue
representative**
\[
(1,a),\qquad 1\le a\le p-1,
\]
gives an exact cycle identity with **no projective-height hypothesis at all**.
Moreover, once the other cycle edges and the last edge's exact \((h,U)\)
labels are fixed, the final slope \(a\) is unique.

This is the first exact all-height closure constraint on the surviving
different-slope lane.

## 1. One physical A05 edge

Use the A05/B04 native orientation
\[
e=(D,C,A,B).
\]
Put
\[
r=C-D,\qquad j=A-B,\qquad h=j-r.
\tag{1}
\]

On the cleaned first-prime cell,
\[
p\mid t\ne0,\qquad p\nmid rj.
\]
The canonical residue slope is
\[
\boxed{
a\equiv j r^{-1}\pmod p,
\qquad
1\le a\le p-1.
}
\tag{2}
\]

Retain its exact first lift
\[
\boxed{
U=\frac{j-ar}{p}\in\mathbb Z.
}
\tag{3}
\]

Because \(j=r+h\),
\[
\boxed{
(1-a)r+h=pU.
}
\tag{4}
\]

This is the canonical \((k,m)=(1,a)\) specialization of the B01 line-lift
equation.  No bound on \(a\) or on the projective height of the residue line
has been imposed.

On the generic lane
\[
a\ne1,
\tag{5}
\]
and a clean physical graph edge has
\[
r\ne0.
\tag{6}
\]
Hence
\[
\boxed{
pU-h=(1-a)r\ne0.
}
\tag{7}
\]

## 2. Closed physical cycle

Let
\[
e_1,\dots,e_\ell
\]
be a simple A05 bipartite cycle, traversed with signs
\[
\varepsilon_i\in\{+1,-1\}
\]
according to whether the native edge orientation agrees with the cycle
orientation.

The graph vertices close, so the physical gaps telescope:
\[
\boxed{
\sum_{i=1}^{\ell}\varepsilon_i r_i=0.
}
\tag{8}
\]

Substituting
\[
r_i=\frac{pU_i-h_i}{1-a_i}
\tag{9}
\]
from (4) gives the exact all-height voltage
\[
\boxed{
\sum_{i=1}^{\ell}
\varepsilon_i
\frac{pU_i-h_i}{1-a_i}
=0.
}
\tag{10}
\]

This is an identity in \(\mathbb Q\), not a congruence modulo \(p\).

Multiplying by
\[
Q=\prod_i(1-a_i)
\]
gives an exact integer polynomial relation
\[
\boxed{
\sum_i
\varepsilon_i
(pU_i-h_i)
\prod_{j\ne i}(1-a_j)
=0.
}
\tag{11}
\]

For a fixed cycle length \(\ell=O_\delta(1)\), the coefficients have
polynomial height even when the canonical slopes themselves are of
critical/high projective height.

## 3. Unique closing slope

Fix:

- the cycle orientation;
- all data \((a_i,U_i,h_i)\) for \(i<\ell\);
- the exact pair \((U_\ell,h_\ell)\) for the final edge.

The first \(\ell-1\) edges determine
\[
R_*=
-\varepsilon_\ell
\sum_{i<\ell}\varepsilon_i
\frac{pU_i-h_i}{1-a_i}.
\tag{12}
\]

For a physical closing edge, (10) requires
\[
\frac{pU_\ell-h_\ell}{1-a_\ell}
=
R_*.
\tag{13}
\]

If
\[
R_*=0,
\]
then (13) would force
\[
pU_\ell-h_\ell=0,
\]
contradicting (7).  Thus no generic clean closing edge exists.

If
\[
R_*\ne0,
\]
then
\[
\boxed{
a_\ell
=
1-\frac{pU_\ell-h_\ell}{R_*}.
}
\tag{14}
\]

Therefore there is at most one rational candidate, and hence at most one
canonical integer slope
\[
a_\ell\in\{2,\dots,p-1\}
\]
that can close the cycle.

So:

> **Unique-closing-slope theorem.**  
> On the generic \(a_i\ne1\), nonzero-gap first-prime branch, a fixed
> physical cycle word with the exact \((U_i,h_i)\) labels fixed has at most
> one value of the last canonical slope after the other slopes are fixed.

No low-height restriction is used.

## 4. Equivalent unique closing gap

The same statement can be read before solving for the slope.

The first \(\ell-1\) edges fix the required final graph gap
\[
\boxed{
r_\ell
=
-\varepsilon_\ell
\sum_{i<\ell}\varepsilon_i r_i.
}
\tag{15}
\]

A simple physical cycle has \(r_\ell\ne0\).  Then (4) gives
\[
\boxed{
a_\ell
=
1-\frac{pU_\ell-h_\ell}{r_\ell}.
}
\tag{16}
\]

Thus the slope is not a free final colour once the exact lift/defect labels
and the physical cycle closure are retained.

This is stronger than merely saying that many slopes imply many cofactor
phases: it is a genuine multi-edge compatibility equation.

## 5. Relation to cofactor phase

The C01/B01 cofactor phase is
\[
\phi(a)=a-a^{-1}\pmod p.
\tag{17}
\]
Its fibres have size at most two.

Checkpoint 13 leaves only the different-slope lane, and C01's direction
height theorem says a surviving high-load family is phase-rich.  Equation
(10) now shows that these phase-rich slopes cannot be assigned independently
around an A05 closed physical word.

However, (10) is **not yet** a signed large-sieve estimate.  The exact
defects \(h_i\) and lifts \(U_i\) also vary, and one rational closure equation
on a bounded cycle does not by itself sum the row-weighted family.

The correct use is therefore as a closing-multiplicity theorem inside a
cycle/trace expansion, not as a positive cardinality bound on slopes.

## 6. Compatibility with known controls

### A08.17

The sharp low-height exact-line family is matching-like.  It has no physical
cycle, so (10) imposes no false saving.

### A08.20

The high-projective-height control has many slopes with fixed lifts but is
again only linear/matching-like.  It does not contradict the theorem:
the new constraint appears only after a genuine closed physical cycle is
formed.

### Split slope

The lane
\[
a=1
\]
is excluded from (9)--(16), exactly as in C01's split-slope analysis.  On the
preferred prime pool \(p\equiv11\pmod{12}\), the nontrivial cubic split roots
are absent, leaving only this explicit symmetric direction to charge
separately.

## 7. Interface with A05's fully-rainbow cycle

A05 proves that a fixed-power bad \((p,t)\) cell contains a fully-rainbow
simple physical cycle of length
\[
\ell=O_\delta(1)
\]
with all physical roots distinct and with the ordinary defects \(h_i\)
available as exact edge colours.

Thus every surviving high-direction C02 counterexample reaches a physical
cycle on which (10) is valid.

The next quantitative theorem should combine:

1. C02 checkpoint 13: same-slope interactions have subpower row-resolved
   operator norm;
2. C01: low directions are paid and the remaining slope support is
   phase-rich;
3. A05: a bounded fully-rainbow cycle exists in the same genuine \((p,t)\)
   cell;
4. the present theorem: after the \((U_i,h_i)\) labels and
   \(\ell-1\) slopes are fixed, the final slope has multiplicity at most one.

The remaining task is to retain the exact \(U_i\) variable and the original
\(1/(N_gN_h)\) amplitudes through a cycle/trace expansion so that this
one-slope closing loss becomes an actual operator saving.

No scalar-eighth closure is claimed.
