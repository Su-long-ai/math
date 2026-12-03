# C02 checkpoint 18 — homogeneous same-first-line matching is injective in the non-coboundary cofactor determinant

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED interface to the latest C01 cofactor-determinant formula. Scalar eighth remains open.

Checkpoint 13 proves that on one homogeneous canonical first-line fibre
\[
(p,t,a,U,h)
\]
with \(U\ne0\), the exact second lift \(V\) is injective on the positive
physical records.

Main's new C01 determinant identity proves, on the generic chart
\[
a\not\equiv\pm1\pmod p,\qquad U\ne0,
\]
that the physical cofactor determinant is an affine function of \(V\) with
nonzero coefficient once \((p,t,a,U,h)\) are fixed.

Therefore the homogeneous C2 matching is not merely \(V\)-rich:

\[
\boxed{
\text{it is injective in the genuine non-coboundary determinant }
\Omega_{\rm det}.
}
\]

This replaces an artificial hidden-lift coordinate by an A05 physical
rainbow color already present in the cycle architecture.

## 1. Canonical fixed-line data

For one cleaned transition write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
\[
t=jq-j'q'=pT,\qquad T\ne0.
\]
The canonical lifts are
\[
j-a j'=pU,\qquad q'-a q=pV,
\tag{1}
\]
and the ordinary defect is
\[
h=j-j'.
\tag{2}
\]

Fix
\[
(p,t,a,U,h),
\qquad
a\not\equiv\pm1\pmod p,
\qquad
U\ne0.
\]

## 2. Latest C01 exact determinant formula

Let
\[
\Omega_{\rm det}=jq'-j'q
\]
be A01/A05's exact cofactor determinant.

Main checkpoint
\`C01 checkpoint — exact canonical-lift formula for the Type-II determinant\`
proves
\[
\boxed{
\Omega_{\rm det}
=
T\,\frac{(a+1)h-pU}{U}
+
V\,\frac{h((a+1)h-2pU)}{U(a-1)}.
}
\tag{3}
\]

The coefficient of \(V\) is
\[
c_V
=
\frac{h((a+1)h-2pU)}{U(a-1)}.
\tag{4}
\]
On the p-unit generic chart,
\[
\boxed{
c_V=0
\Longleftrightarrow
a\equiv\pm1\pmod p.
}
\tag{5}
\]
Hence under the retained generic assumptions,
\[
\boxed{c_V\ne0.}
\tag{6}
\]

Consequently, at fixed \((p,t,a,U,h)\),
\[
\boxed{
V\longmapsto\Omega_{\rm det}
}
\]
is injective.

## 3. Recall the homogeneous C2 matching

Use the two physical chords
\[
(A,B),\qquad(C,D)
\]
with gaps
\[
j=A-B,\qquad r=C-D
\]
and pair-sums
\[
S=A+B,\qquad R=C+D.
\]
(To avoid collision with the exact carry \(T=t/p\), the second pair-sum is
called \(R\) here.)

On checkpoint 13's homogeneous branch,
\[
\boxed{jS^2=rR^2.}
\tag{7}
\]
The second-lift identity becomes
\[
\boxed{
4pV
=
\frac{3pU}{j}R^2
+
r^2-aj^2+4\kappa(1-a).
}
\tag{8}
\]
At fixed \((p,t,a,U,h)\), the first-line equation fixes \(j,r\), and
\[
U\ne0,\qquad j\ne0.
\]
Since the physical roots are positive,
\[
R=C+D>0.
\]
Thus (8) proves
\[
\boxed{
R\longmapsto V
}
\]
is injective on the physical homogeneous fibre.

## 4. Exact determinant injectivity

Combining (3), (6), and (8), the determinant is an affine nonconstant
function of \(R^2\):
\[
\boxed{
\Omega_{\rm det}
=
\Omega_0
+
c_V
\left[
\frac{3U}{4j}R^2
+
\frac{r^2-aj^2+4\kappa(1-a)}{4p}
\right],
}
\tag{9}
\]
where
\[
\Omega_0
=
T\,\frac{(a+1)h-pU}{U}
\]
is fixed by the line data.

Therefore
\[
\boxed{
\#\{
\text{positive homogeneous records with fixed }
(p,t,a,U,h,\Omega_{\rm det})
\}
\le1
}
\tag{10}
\]
in the chosen role orientation.

With the finite integrator role/orientation menu this becomes only an
absolute constant.

Equivalently, if the homogeneous matching contains \(R_0\) physical
records, then
\[
\boxed{
\#\{\Omega_{\rm det}\}=R_0.
}
\tag{11}
\]

## 5. Why this is stronger than second-lift support spread

C01's zero-mode audit proves that merely having many integer lift values
does not imply Fourier cancellation: the positive fan is the zero
frequency.

Equation (11) does not claim such cancellation.  Its advantage is
structural:

- \(\Omega_{\rm det}\) is an actual physical non-coboundary determinant;
- A05 already uses \(h\) and \(\Omega_{\rm det}\) as rainbow cycle colors;
- main's exact formula reconstructs \(V\) from
  \((a,U,h,\Omega_{\rm det})\);
- no hidden second-lift multiplicity survives inside the homogeneous C2
  matching.

Thus the canonical C2 lane can be represented entirely by the physical
palette
\[
\boxed{
(a,U;\,h,\Omega_{\rm det})
}
\tag{12}
\]
without introducing a separate \(V\)-frequency.

## 6. Interaction with checkpoints 15--17

There are two different non-coboundary quantities and they must not be
confused:

1. \(\Omega_{\rm det}=jq'-j'q\), the A01/A05 cofactor determinant of one
   transition, used in this checkpoint;
2. \(\mathscr V_{\rm B04}\), the B04 all-unity voltage of a closed physical
   cycle.

Checkpoint 15 classifies
\[
\mathscr V_{\rm B04}=0
\]
for a same-first-line \(h\)-rainbow \(C_4\) as the antipodal defect branch.

Checkpoint 18 says that, along every homogeneous C2 edge of such a carrier
on the generic slope chart, the **single-edge** determinant
\(\Omega_{\rm det}\) is injective.

Hence a large zero-B04-voltage family cannot also hide its homogeneous
edge multiplicity inside a repeated cofactor determinant.

## 7. Updated canonical C-lane normal form

The same-first-line cross-label lane is now:

### C1 — nonresonant
A prescribed nonzero C02 \(J\) has subpower physical fibre and is
Hilbert-diagonal after direct-summing deterministic first lines.

### C2 — homogeneous
At most three defects per first line; graph support is fixed-gap matching;
on the generic chart the matching is exactly injective in
\[
\Omega_{\rm det}.
\]

Thus the surviving physical coordinates are not
\[
(J,V),
\]
but
\[
\boxed{
J\quad\text{or}\quad\Omega_{\rm det},
}
\tag{13}
\]
both already meaningful in the existing global architecture.

## 8. Successor

Use C04 checkpoint 12's genuine row-normalized cross-code wedges.

After role-switching a positive fraction of those wedges into A05
root-private paths, refine the canonical C-lane as follows:

- C1 edges: charge by exact \(J\);
- C2 edges: charge by the already-rainbow exact determinant
  \(\Omega_{\rm det}\).

The only remaining issue is the weight-preserving Cartesian-wedge to
physical-role-path conversion; no extra second-lift fibre theorem is
needed.

No scalar-eighth closure is claimed.
