# Private C4 successor: a genuine double-principal hollow fixture has full source-mu tangent rank

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** EXACT COUNTERMODEL to the proposed shortcut “two crossed principal equations force a curve in the \((M_1,M_2)\) source-\(\mu\) plane.” The equations are independent on the hollow incidence variety, but at a genuine double-principal point their common zero locus still projects with full rank two to the source-\(\mu\) coordinates.

This corrects the interpretation of
\`successor-c4-source-mu-generic-principal-fifth-scale.md\`.

The source-\(\mu\) inversion remains valid and useful, but the dominating
two-dimensional source projection is not merely a hypothetical exceptional
component.  It occurs on a real twelve-root hollow fixture.

## 1. Exact hollow fixture

Take
\[
P(x)=x^3-x
\]
and the twelve pairwise distinct roots
\[
(a_0,a_1,a_2,a_3)
=
(-8,-6,9,1),
\tag{1}
\]
with four target chords
\[
e_{02}=(15,18),
\qquad
e_{13}=(-11,5),
\tag{2}
\]
\[
e_{03}=(-18,-16),
\qquad
e_{12}=(-13,-3).
\tag{3}
\]

Use the source chords
\[
c_{02}=(a_0,a_2),\quad
c_{13}=(a_1,a_3),\quad
c_{03}=(a_0,a_3),\quad
c_{12}=(a_1,a_2).
\]

Every target-source score increment is exactly
\[
\boxed{
d(e_{ij})-d(c_{ij})=1230.
}
\tag{4}
\]

Hence the root-scale measuring prime
\[
\boxed{p=41}
\tag{5}
\]
is native:
\[
41\mid1230.
\]

Because all twelve integer roots lie strictly between \(-41/2\) and
\(41/2\), the root residues are globally injective at this prime.

## 2. Reconstruct the six translate blocks and check all holes

Put
\[
b_{01}=0,\qquad b_{23}=1230.
\]
The four physical vertex scores are
\[
(v_0,v_1,v_2,v_3)
=
(-504,-210,1950,1230).
\tag{6}
\]

The remaining block translations recovered from (2)--(4) are
\[
b_{02}=-3864,\qquad
b_{13}=1110,
\tag{7}
\]
\[
b_{03}=5310,\qquad
b_{12}=1974.
\tag{8}
\]

For every block \(ij\), the two incidence scores
\[
v_i-b_{ij},\qquad v_j-b_{ij}
\]
are exactly the cubic scores of the selected roots in that block.

The twelve nonincidence scores are:

\[
\begin{array}{c|cc}
01&1950&1230\\
23&-1734&-1440\\
02&3654&5094\\
13&-1614&840\\
03&-5520&-3360\\
12&-2478&-744.
\end{array}
\tag{9}
\]

None belongs to the cubic score set of the twelve selected roots.

Therefore this is a genuine
\[
\boxed{\text{twelve-root hollow }C_4}
\tag{10}
\]
rather than merely a common-increment transition rectangle.

The regression checks all twelve holes directly.

## 3. Both crossed B09 ladders are principal

Use the literal repository convention
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d).
\]

For the first crossed pairing
\[
(c_{02},e_{02};c_{13},e_{13})
\]
and the second
\[
(c_{03},e_{03};c_{12},e_{12}),
\]
all standard B09 numerators and denominators are nonzero modulo \(41\).

The two literal holonomies satisfy
\[
\boxed{
\mathcal H_1=\mathcal H_2=1\pmod{41}.
}
\tag{11}
\]

Thus the fixture lies on the true **double-principal** branch.

## 4. Incidence and principal Jacobian ranks

Use the twelve root variables in the order
\[
a_0,a_1,a_2,a_3,
e_{02}^-,e_{02}^+,
e_{13}^-,e_{13}^+,
e_{03}^-,e_{03}^+,
e_{12}^-,e_{12}^+.
\]

Let the three common-increment incidence equations be
\[
F_1=T_{13}-T_{02},
\qquad
F_2=T_{03}-T_{02},
\qquad
F_3=T_{12}-T_{02}.
\tag{12}
\]

At the fixture, over \(\mathbf F_{41}\),
\[
\boxed{
\rank d(F_1,F_2,F_3)=3.
}
\tag{13}
\]

Adjoin the two literal principal equations.
Since the holonomies are nonzero, one may differentiate either
\[
\mathcal H_i-1
\]
or any cleared numerator defining the same live local hypersurface.

The exact dual-number regression gives
\[
\boxed{
\rank d(F_1,F_2,F_3,\mathcal H_1,\mathcal H_2)=5.
}
\tag{14}
\]

Hence the two crossed principal equations are genuinely independent on the
hollow incidence tangent space at this point.

This positively confirms the “two principal equations should be
independent” part of the latest short-\(C_4\) program.

## 5. But the source-mu coordinates remain full rank on the double-principal tangent

Define the two crossed source-horizontal factors
\[
M_1=\mu(c_{02},c_{13}),
\qquad
M_2=\mu(c_{03},c_{12}).
\tag{15}
\]

At the fixture,
\[
(M_1,M_2)\equiv(18,10)\pmod{41}.
\]

Their differentials are independent modulo the incidence equations:
\[
\boxed{
\rank d(F_1,F_2,F_3,M_1,M_2)=5.
}
\tag{16}
\]

Most importantly,
\[
\boxed{
\rank d(F_1,F_2,F_3,
M_1,M_2,
\mathcal H_1,\mathcal H_2)=7.
}
\tag{17}
\]

Subtracting (14) from (17) shows that the differential of
\[
(M_1,M_2)
\]
restricted to the **double-principal tangent space** has rank
\[
\boxed{2.}
\tag{18}
\]

So locally, after imposing both crossed principal equations, the
source-\(\mu\) pair still varies in two independent directions.

Equivalently, the double-principal locus projects submersively to the
\((M_1,M_2)\)-plane at this live hollow point.

## 6. Exact consequence: source-mu curve counting cannot close the principal branch

The following hoped-for implication is false:
\[
\boxed{
\mathcal H_1=\mathcal H_2=1
\Longrightarrow
(M_1,M_2)\text{ lies on a one-dimensional curve}.
}
\tag{19}
\]

The source-\(\mu\) inversion theorem still says that a prescribed physical
pair
\[
(t_0,h,M_1,M_2)
\]
has only subpower true integer lifts.

But the two principal equations do **not** reduce the entropy of
\((M_1,M_2)\) at the generic differential level.

Therefore the counting scheme
\[
\#(M_1,M_2)\sim p^2
\quad\stackrel{\rm principal}{\longrightarrow}\quad
O(p)
\]
is unavailable without an additional target-horizontal / connector /
characteristic-zero restriction.

The “dominating principal component” from the preceding checkpoint is a
real phenomenon, not a negligible algebraic exception.

## 7. What the fixture does prove positively

Two useful positive facts survive.

### A. Principal equations are not dependent

Equation (14) proves that the two crossed B09 equations genuinely cut two
independent directions of the full hollow incidence geometry.

Thus a future proof should not collapse them to one principal condition.

### B. Their missing gain is specifically source-versus-target placement

Equation (18) identifies where the two cuts occur: they can be absorbed
entirely in target-horizontal directions while leaving the two source
coordinates free.

This exactly matches the latest main diagnosis:

> the remaining principal geometry lives in the coupled source/target
> horizontal \(\mu\) transport, not in the two-dimensional source image
> itself.

## 8. Updated successor

The correct next target is therefore not another source-\(\mu\) image rank
theorem.

One must retain a target-horizontal observable that cannot be freely adjusted
while \((M_1,M_2)\) move.

The latest exact normal form
\[
\mu(c,d)
=
\frac{4Aq}{q^2-A^2}
-
\frac{V(d)-V(c)}
{(w-y)Q_\kappa(z,x)}
\tag{20}
\]
shows the available nonseparable datum: the horizontal factor is a
projective slope plus an exact score displacement times a real crossed
connector chord.

A sufficient successor is one of:

1. prove that the two target-horizontal connector corrections have
   one-dimensional joint fibres once the source pair \((M_1,M_2)\) and
   exact score hexagon are fixed;
2. prove that a two-dimensional target adjustment forces one of the existing
   switch-shifted connector chords into a paid high-\(R\) / exact carrier;
3. use the D-free curved labels \((t,\ell,\ell^+)\) together with one
   target-horizontal \(\mu\) factor to obtain a finite physical fibre.

The rank computation shows precisely why source coordinates alone cannot
supply the missing \(n^{-1}\).

## 9. Reproducibility

The standard-library regression
\[
\texttt{experiments/c4\_double\_principal\_source\_mu\_dominance.py}
\]
checks:

- the exact common level \(1230\);
- all twelve roots distinct;
- all twelve nonincidence holes absent;
- both holonomies equal \(1\bmod41\);
- the four rank statements (13)--(17).

No symbolic assumption from this note is needed by the test.
