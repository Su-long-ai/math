# C02 checkpoint 11 — the same-\((a,U)\), different-\(V\) lane is an exact split quadric

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact Lane-C reduction and a no-go for a bare divisor argument. Scalar eighth remains open.

Checkpoint 10 partitions every surviving canonical single-label interaction at
one fixed nonzero \((p,t)\) into three lanes.  This note analyzes Lane C:
\[
a=a',\qquad U=U',\qquad V\ne V'.
\]

The positive result is an exact pair of difference-of-squares identities for
two states meeting the same projected defect.  The negative result is equally
important: after eliminating that defect, the universal relation is a split
quadric with large integer families.  Therefore the relation alone cannot
supply the missing subpower cross-label bound.  Any saving in Lane C has to
retain additional physical/row/root-set information.

## 1. Canonical state and one common projected defect

Let
\[
P(X)=AX^3+BX^2+CX+D,\qquad A\ne0.
\]
For one signed record put
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
and
\[
t=jq-j'q'=pT\ne0.
\]

Use the canonical single label
\[
\sigma=(a,U,V),
\]
with
\[
j-aj'=pU,\qquad q'-aq=pV.
\tag{1}
\]
On the off-diagonal-capable branch,
\[
a\ne1,\qquad U\ne0.
\tag{2}
\]

Fix two distinct states
\[
\sigma_1=(a,U,V_1),\qquad
\sigma_2=(a,U,V_2),
\qquad
\Delta V:=V_1-V_2\ne0,
\tag{3}
\]
at the same \((p,t)\).

Suppose both states are physically realized at the same projected defect
\[
h=j-j'.
\]
Since \(a,U,h\) are common, (1) gives the same two chord gaps in both records:
\[
\boxed{
j'=\frac{h-pU}{a-1},
\qquad
j=aj'+pU.
}
\tag{4}
\]

The exact carry equation
\[
T=Uq-j'V
\tag{5}
\]
then gives
\[
\boxed{
q_1-q_2
=
\frac{j'}U\,\Delta V,
}
\tag{6}
\]
and from \(q'=aq+pV\),
\[
\boxed{
q'_1-q'_2
=
\frac jU\,\Delta V.
}
\tag{7}
\]

Thus Lane C is exactly a same-gap, different-cofactor problem on both chords.

## 2. Centered chord coordinates

For a chord of gap \(j\), let
\[
S=x+y.
\]
The cubic divided difference is
\[
q
=
\frac A4(3S^2+j^2)+BS+C.
\tag{8}
\]

Define the centered coordinate
\[
\boxed{
X=3AS+2B.
}
\tag{9}
\]
A direct expansion gives
\[
\boxed{
12Aq
=
X^2+3A^2j^2+12AC-4B^2.
}
\tag{10}
\]

For the second chord, with sum \(S'=z+w\), define
\[
\boxed{
Y=3AS'+2B.
}
\tag{11}
\]
Then
\[
\boxed{
12Aq'
=
Y^2+3A^2(j')^2+12AC-4B^2.
}
\tag{12}
\]

Let \(X_i,Y_i\) denote the centered coordinates of the physical record
realizing \(\sigma_i\).

Because the two records have the same \(j,j'\), subtracting (10) and (12)
and using (6)--(7) gives the exact identities
\[
\boxed{
X_1^2-X_2^2
=
12A\,\frac{j'\Delta V}{U},
}
\tag{13}
\]
\[
\boxed{
Y_1^2-Y_2^2
=
12A\,\frac{j\Delta V}{U}.
}
\tag{14}
\]

No congruence or asymptotic approximation is involved.

## 3. Eliminate the projected defect

Using
\[
j=aj'+pU
\tag{15}
\]
in (13)--(14),
\[
\boxed{
(Y_1^2-Y_2^2)
-a(X_1^2-X_2^2)
=
12Ap\,\Delta V.
}
\tag{16}
\]

Equivalently, with
\[
r=X_1-X_2,\quad s=X_1+X_2,
\]
\[
u=Y_1-Y_2,\quad v=Y_1+Y_2,
\]
the whole universal Lane-C relation is
\[
\boxed{
uv-a\,rs=12Ap\,\Delta V.
}
\tag{17}
\]

This constant is nonzero because
\[
A\ne0,\qquad p\ne0,\qquad \Delta V\ne0.
\]

Equation (17) is the exact two-center carry left after the common projected
defect has been eliminated.

## 4. The split-quadric identity alone is not divisor-thin

It is tempting to treat (17) as a divisor equation.  That is not valid
globally: it is a four-variable split quadric, not a fixed product.

Indeed for any integers \(r,s\), choosing
\[
u=1,
\qquad
v=12Ap\,\Delta V+a\,rs
\tag{18}
\]
produces an integral solution of (17).

Thus the abstract equation has two freely varying integer parameters even
after \((p,a,\Delta V)\) are fixed.  In polynomial-height boxes it can carry
power-many integer points.

Consequently:

> **No-go.** A Lane-C estimate cannot be obtained merely by factoring the
> left side of (13), (14), or (17) and invoking the divisor bound.  One must
> retain at least one further physical restriction tying
> \(X_i,Y_i\) back to the same root set, the original score rows, a fixed
> anchor, or an independent A02/B03/B01 label.

This is the same logical distinction encountered earlier for \(J\):
an exact algebraic factorization is not automatically an independent saving.

## 5. What the identities still give

Although (17) is not a closure theorem, it is a useful exact interface.

### Fixed common defect

If \(h\) is fixed, then (4) fixes \(j,j'\).  Equations (6)--(7) fix
\((q_1,q_2,q'_1,q'_2)\) once one state-pair is fixed.  Each fixed
\((j,q_i)\) or \((j',q'_i)\) has at most two physical chord lifts.
Therefore one fixed
\[
(p,t,a,U,V_1,V_2,h)
\]
has only \(O(1)\) physical record-pair realizations.

This is consistent with C04's bounded local support.

### Translation form

Because the gaps are common, two first chords differ only by translation
once an ordering is fixed.  If
\[
d_x=\frac{S_1-S_2}{2},
\qquad
d_y=\frac{S'_1-S'_2}{2},
\]
then
\[
X_1-X_2=6A d_x,
\qquad
Y_1-Y_2=6A d_y.
\tag{19}
\]

Hence (17) can be read as an exact relation between the two physical
translation increments and the corresponding centered sums.  This is the
natural point of contact with the repository's true-rectangle
center/norm/gcd machinery.

### Nonzero carry

The right side
\[
12Ap\Delta V
\]
is a genuine nonzero exact integer, retaining the actual first prime.
Therefore any later gcd/window argument may use the real prime divisor
rather than a surrogate modulus.

## 6. Interaction with the current high-\(Q\) residual

Checkpoint 09 reduces the legitimate colored low-codegree branch to
distinct-state rectangle mass \(Q\).  Checkpoint 10 removes equal canonical
full labels at the Hilbert-diagonal scale.  Lane C is one part of the
remaining cross-label mass.

The present checkpoint says that every Lane-C common projected vertex
carries the exact split-quadric certificate (17).

But because (17) itself has large abstract fibres, the correct successor is
not another pointwise label theorem.  The next useful options are:

1. keep the original dyadic row indices and prove that a fixed row-pair cuts
   the split quadric to divisor-many physical points;
2. use a fixed physical anchor, so one of the centered translation variables
   is no longer free;
3. combine (17) with the A02 transition code or B03 exact turn vector before
   absolute values;
4. feed the nonzero \(p\Delta V\) determinant into the existing
   true-rectangle diagonal-center norm/gcd cuts.

No scalar-eighth closure is claimed.
