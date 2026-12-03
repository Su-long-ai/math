# C02 checkpoint 19 — unconditional fixed-defect injectivity of the canonical second lift and cofactor determinant

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED strengthening of checkpoints 13 and 18. Scalar eighth remains open.

Checkpoints 13 and 18 proved second-lift and cofactor-determinant injectivity
on the homogeneous C2 resonance.

The homogeneous norm is actually unnecessary.

On the generic canonical chart, once
\[
(p,t,a,U,h)
\]
is fixed, the two chord gaps are fixed.  The exact carry/lift identities then
make the second lift \(V\) an affine function of the graph-chord divided
difference, and that divided difference is a strictly one-to-one quadratic
function of the positive graph pair-sum.

Therefore:

\[
\boxed{
(p,t,a,U,h,V)
\text{ fixes the positive physical record uniquely}
}
\]
in one role orientation, and on
\[
a\not\equiv\pm1\pmod p
\]
the same is true with \(V\) replaced by the exact cofactor determinant
\(\Omega_{\rm det}\).

This applies to both the nonresonant and homogeneous same-first-line
sectors.

## 1. Exact canonical identities

Use the two chords
\[
(A,B),\qquad(C,D),
\]
with gaps
\[
j=A-B,\qquad r=C-D,
\]
and divided differences
\[
q=P_\kappa[A,B],\qquad
q'=P_\kappa[C,D].
\]

The canonical exact lifts satisfy
\[
\boxed{
j-ar=pU,
\qquad
q'-aq=pV.
}
\tag{1}
\]

The exact scalar level is
\[
t=jq-rq'=pT,
\qquad
T=t/p\ne0.
\tag{2}
\]

The ordinary defect is
\[
h=j-r.
\tag{3}
\]

Fix
\[
p,t,a,U,h,
\qquad
a\ne1,\quad U\ne0.
\]

Solving (1) and (3),
\[
\boxed{
r=\frac{h-pU}{a-1},
\qquad
j=\frac{ah-pU}{a-1}.
}
\tag{4}
\]
Thus both physical chord gaps are fixed.

## 2. Carry identity eliminates the hidden companion divided difference

Substitute (1) into (2):
\[
\begin{aligned}
t
&=
(ar+pU)q-r(aq+pV)\\
&=
p(Uq-rV).
\end{aligned}
\]
Hence
\[
\boxed{
T=Uq-rV.
}
\tag{5}
\]
Since \(U\ne0\),
\[
q=\frac{T+rV}{U}.
\tag{6}
\]
Then the second lift equation gives
\[
\begin{aligned}
q'
&=
a\frac{T+rV}{U}+pV\\
&=
\frac{aT}{U}
+
V\frac{ar+pU}{U}.
\end{aligned}
\]
Using \(ar+pU=j\),
\[
\boxed{
q'=\frac{aT+jV}{U}.
}
\tag{7}
\]

Equivalently,
\[
\boxed{
V=\frac{Uq'-aT}{j}.
}
\tag{8}
\]
On the p-unit clean chart,
\[
j\ne0.
\]

## 3. The graph pair-sum is determined by \(V\)

Put
\[
R=C+D>0.
\]
For the depressed cubic,
\[
\boxed{
q'
=
C^2+CD+D^2+\kappa
=
\frac{3R^2+r^2+4\kappa}{4}.
}
\tag{9}
\]

Combining (7) and (9),
\[
\boxed{
4(aT+jV)
=
U\bigl(3R^2+r^2+4\kappa\bigr).
}
\tag{10}
\]

All quantities except \(R,V\) are fixed.  If two positive physical records
have the same \(V\), (10) gives the same \(R^2\), and
\[
R>0
\]
gives the same \(R\).  Together with the fixed gap \(r=C-D\),
\[
C=\frac{R+r}{2},
\qquad
D=\frac{R-r}{2}
\]
are fixed.

The first chord is then also fixed.  Indeed (6) fixes \(q\), while its gap
\(j\) is fixed.  With
\[
S=A+B>0,
\]
\[
q=\frac{3S^2+j^2+4\kappa}{4}
\]
fixes \(S\), and hence
\[
A=(S+j)/2,\qquad
B=(S-j)/2.
\]

Therefore
\[
\boxed{
\#\{\text{positive physical records with fixed }
(p,t,a,U,h,V)\}
\le1.
}
\tag{11}
\]

Under the finite role/orientation menu this becomes an absolute constant.

No nonzero binary-norm assumption has been used.

## 4. Exact \(V\)-spread at every fixed defect

Let
\[
\mathcal R(p,t,a,U,h)
\]
be any positive physical fibre on the generic first line.  Equation (11)
gives the exact support identity
\[
\boxed{
\#\{V(q):q\in\mathcal R(p,t,a,U,h)\}
=
|\mathcal R(p,t,a,U,h)|
}
\tag{12}
\]
in one orientation.

Thus:
- checkpoint 13's homogeneous \(V\)-injectivity is a special case;
- checkpoint 10's possible linear homogeneous fibre is necessarily
  linearly \(V\)-spread;
- a large **nonresonant** fixed-defect fibre would be equally \(V\)-spread,
  although checkpoint 10 already bounds that fibre by \(M^{o(1)}\).

## 5. Replace \(V\) by the physical cofactor determinant

Main commit
\[
\texttt{ff7486ce}
\]
proves the exact determinant formula
\[
\Omega_{\rm det}
=
T\,\frac{(a+1)h-pU}{U}
+
V\,\frac{h((a+1)h-2pU)}{U(a-1)}.
\tag{13}
\]

On the generic slope chart
\[
a\not\equiv\pm1\pmod p,
\]
the coefficient of \(V\) is nonzero.

Therefore at fixed
\[
(p,t,a,U,h),
\]
\[
\boxed{
V\longleftrightarrow\Omega_{\rm det}
}
\]
is injective, and (11) strengthens to
\[
\boxed{
\#\{\text{positive physical records with fixed }
(p,t,a,U,h,\Omega_{\rm det})\}
\le1.
}
\tag{14}
\]

Again this is one orientation; the global integrator pays only the finite
orientation constant.

## 6. Consequence for the canonical full label

Main's integrated C04/C02 theorem gives a subpower global fibre for a fixed
canonical full label
\[
(a,U,V).
\]

Checkpoint 19 identifies the much sharper local geometry:
after one ordinary defect \(h\) is fixed, the full label has **absolute**
physical multiplicity.  Equivalently, on the generic chart
\[
\boxed{
(a,U;\,h,\Omega_{\rm det})
}
\tag{15}
\]
is an absolute physical code at fixed \((p,t)\).

Unlike the over-refined C04 pair-code that was retracted, this statement is
not used as the projected \(h\)-vertex state.  It is a local fibre theorem
after \(h\) is already prescribed, so it does not delete the live
off-diagonal \(h\ne h'\) interaction.

## 7. Updated role of the homogeneous resonance

The homogeneous resonance of checkpoint 10 remains real:
if the binary norm level vanishes, one fixed first line can carry a linear
number of records while \(h\) varies over its exceptional menu.

What checkpoint 19 proves is that this mass has no hidden multiplicity at
one \(h\):
it is exactly dispersed in
\[
V
\quad\text{and, generically, in}\quad
\Omega_{\rm det}.
\]

Thus the C2 branch is not a large same-\(h\) pile; it is a fixed-gap matching
whose physical edges are separated by an existing non-coboundary
determinant color.

## 8. Successor

Use the new absolute local code in the row-normalized Cartesian wedge of C04
checkpoint 12.

For a cross-code wedge centered at a record \(r\), any role-switch branch
that fixes
\[
(a,U,h,\Omega_{\rm det})
\]
on one physical A05 edge has only \(O(1)\) realizations.  Therefore the
remaining Cartesian-to-A05 path multiplicity can only come from changing
one of the genuine coordinates
\[
a,\quad U,\quad h,\quad\Omega_{\rm det},
\]
or from a repeated physical-root/role collision already isolated by A05.

This is the concrete code to use in the role-switch audit; no separate
second-lift multiplicity needs to be carried.

No scalar-eighth closure is claimed.
