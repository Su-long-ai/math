# C01 checkpoint — exact canonical-lift formula for the Type-II determinant

**Status: PROVED exact algebraic bridge. Scalar eighth remains OPEN.**

This checkpoint connects the deterministic canonical B03 single full label
directly to A01/A05's non-coboundary Type-II determinant.

Work on one original A01 fixed-\((p,t)\) transition. Write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
so
\[
t=jq-j'q'=pT,\qquad T\ne0.
\tag{1}
\]

Let \(a\in\{1,\ldots,p-1\}\) be the canonical slope representative and define
the exact canonical lifts
\[
j-a j'=pU,\qquad
q'-a q=pV.
\tag{2}
\]

Put
\[
h=j-j'
\tag{3}
\]
and use A01's exact cofactor determinant
\[
\Omega=jq'-j'q.
\tag{4}
\]

On the live generic branch
\[
a\not\equiv\pm1\pmod p,\qquad U\ne0,
\tag{5}
\]
the determinant has the exact formula
\[
\boxed{
\Omega
=
T\,\frac{(a+1)h-pU}{U}
+
V\,\frac{h\bigl((a+1)h-2pU\bigr)}
        {U(a-1)}.
}
\tag{6}
\]

The coefficient of \(V\) vanishes only on the already-excluded identity or
reflection slopes. Therefore, on the generic fixed-carry sector,
\[
\boxed{
(p,t,a,U,h,\Omega)
\quad\text{determines}\quad V
}
\tag{7}
\]
exactly.

Combined with C04's global \(M^{o(1)}\) fibre for a fixed canonical full
label \((a,U,V)\) at fixed \((p,t)\), this yields
\[
\boxed{
\#\{\text{physical records with fixed }(p,t,a,U,h,\Omega)\}
\le M^{o(1)}.
}
\tag{8}
\]

Thus the second lift \(V\) need not remain an independent hidden coordinate
on the maximal A05 cycle carrier: it may be replaced by the already physical
rainbow colors \(h,\Omega\).

## 1. Eliminate the physical chord invariants

From (2) and (3),
\[
h=(a-1)j'+pU.
\]
Hence
\[
\boxed{
j'=\frac{h-pU}{a-1}.
}
\tag{9}
\]

The exact two-lift carry identity is
\[
\boxed{
T=Uq-j'V,
}
\tag{10}
\]
so, since \(U\ne0\),
\[
\boxed{
q=\frac{T+j'V}{U}.
}
\tag{11}
\]

Also
\[
j=a j'+pU,\qquad
q'=a q+pV.
\tag{12}
\]

Substitute (11)--(12) into (4):
\[
\Omega
=(a j'+pU)(a q+pV)-j'q.
\tag{13}
\]
Using (9) and collecting the terms in \(T\) and \(V\) gives exactly (6).

No congruence or approximation is used.

## 2. The \(V\)-coefficient has only the split-slope zeroes

The coefficient of \(V\) in (6) is
\[
\boxed{
c_V
=
\frac{h\bigl((a+1)h-2pU\bigr)}
     {U(a-1)}.
}
\tag{14}
\]

### First factor: \(h=0\)

If \(h=0\), then
\[
j=j'.
\]
On the p-unit chord chart,
\[
a\equiv j(j')^{-1}\equiv1\pmod p,
\]
the identity direction already removed from the live generic sector.

### Second factor: \((a+1)h=2pU\)

Assume
\[
(a+1)h=2pU.
\tag{15}
\]
Using (9),
\[
j'
=
-\frac{pU}{a+1}.
\tag{16}
\]
Since \(j=j'+h\),
\[
j=\frac{pU}{a+1}=-j'.
\tag{17}
\]
Therefore
\[
a\equiv j(j')^{-1}\equiv-1\pmod p,
\tag{18}
\]
the reflection direction.

Conversely, on the canonical reflection representative \(a=p-1\), the
exact relation \(j=-j'\) gives (15).

Thus
\[
\boxed{
c_V=0
\Longleftrightarrow
a\equiv\pm1\pmod p
}
\tag{19}
\]
on the p-unit chart.

C01 has already pruned both directions at only linear fixed-carry cost, and
the prime-pool restriction \(p\equiv11\pmod{12}\) removes the other cubic
split slopes.

## 3. Explicit recovery of the second lift

Away from (19), equation (6) can be solved:
\[
\boxed{
V
=
\frac{U(a-1)}
     {h\bigl((a+1)h-2pU\bigr)}
\left[
\Omega
-
T\,\frac{(a+1)h-pU}{U}
\right].
}
\tag{20}
\]

For physical records the right side is automatically an integer. The point
is uniqueness, not a divisibility assertion.

Thus on the generic fixed-\((p,t)\) family the canonical full label
\[
(a,U,V)
\]
is equivalent, after adjoining A05's existing edge colors, to
\[
\boxed{
(a,U;\,h,\Omega).
}
\tag{21}
\]

## 4. Compatibility with the modular row/phase bridge

Reducing (6) modulo \(p\) is consistent with the already-proved identity
\[
\Omega\equiv g(a-a^{-1})\pmod p.
\tag{22}
\]

Equation (6) is strictly finer: it retains the exact lift variables and the
integer determinant rather than only their residues.

It therefore does not collapse B09's crossed nonzero-residue phase; the
formula applies to the original fixed-\((p,t)\) transition before the A04
cross switch.

## 5. Consequence for the global canonical-label cycle packing

The previous C01 checkpoint thins the maximal superlinear cell to a graph
whose canonical full labels are globally unique and then packs
\[
n^{1+\gamma-o(1)}
\]
edge-disjoint fully physical rainbow cycles.

A05's cycle palette already makes \(h\) and \(\Omega\) rainbow on every
cycle, and the packed edge family may additionally be thinned at only
subpower cost to be globally injective in the integer \(\Omega\), using the
existing fixed-\((t,\Omega)\) subpower fibre.

Equation (21) shows that no additional second-lift coordinate is needed to
reconstruct the canonical full label on this carrier. The only canonical
coordinates not already among A05's non-coboundary physical colors are now
\[
\boxed{a\ \text{and}\ U.}
\tag{23}
\]

Equivalently, the remaining cross-label coherence may be organized by
phase/direction and first lift while \(V\) is recovered from \(h,\Omega\).

This is exactly the form needed by the current signed \(C_4\) / equal-voltage
program: the non-coboundary determinant is not merely correlated with the
canonical lift code; it algebraically contains the second lift once
\((a,U,h)\) are retained.

## 6. Successor

On the equal-arm-voltage theta branch, C01 already rewrites the canonical
phase
\[
a-a^{-1}
\]
as a rational function of one graph-potential difference and proves the
complete Jacobi \(C_4\) phase is Weil-nondegenerate.

The remaining physical-mask problem should therefore be attacked with
\[
(a,U;\,h,\Omega)
\]
rather than \((a,U,V)\):

> for a clean signed rectangle / two-arm trace, retain the actual
> \(h,\Omega\) colors and the first lift \(U\). Use (20) to reconstruct
> every second lift, then apply the C04/B03 bounded-label fibres to charge
> repeated physical mask entries. Any surviving high rectangle mass must
> be cross-\((a,U)\), not hidden second-lift replication.

No global STATUS.md or HANDOFF.md edit is made.
