# C02 checkpoint — all 27 infinity branches of the native three-edge block are locally finite germ colours

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED generic all-branch upgrade of C08 checkpoint 34, with every spectrum-degenerate one-edge lane separately paid. Scalar eighth remains OPEN.

C08 checkpoint 34 proves the key local statement for the canonical all-unity branch of the native alternating three-edge B03 block:

> on the actual traversal-level pattern
> \[
> (+t,-t,+t)
> \]
> (or its global reverse), after removing one bounded-degree exceptional
> hypersurface, fixing the source graph root and the six unit-branch Laurent
> coefficients
> \[
> (c_2,c_5,c_8,c_{11},c_{14},c_{17})
> \]
> leaves only \(M^{o(1)}\) physical three-edge paths.

That theorem controls only one of the \(3^3=27\) projective branch words of
the exact cubic correspondence.

This checkpoint proves the corresponding nondegeneracy for **all other 26
branch words**.

For every branch word
\[
\beta\in\{0,+,-\}^3\setminus\{(0,0,0)\},
\]
where \(0\) denotes the unit branch and \(+,-\) the two nonunit infinity
branches, consider the selected composite branch
\[
F_\beta(W)
=
M_\beta W
+\sum_{r\ge1}c_r^{(\beta)}W^{-r}.
\]
On the finite simple branch chart use the six coordinates
\[
\boxed{
\mathcal J_\beta
=
\left(
M_\beta,\,
c_2^{(\beta)},\,
c_5^{(\beta)},\,
c_8^{(\beta)},\,
c_{11}^{(\beta)},\,
c_{14}^{(\beta)}
\right).
}
\tag{1}
\]

For the actual alternating level pattern, the Jacobian
\[
\det
\frac{\partial\mathcal J_\beta}
{\partial(B_1,L_1,B_2,L_2,B_3,L_3)}
\]
is a nonzero rational function for **every rational cubic** and every
nonzero rational exact level.

Consequently, after the finite collection of its zero hypersurfaces is
removed by the same B03/C06 augmented-code hypersurface avoidance used by
C08, a prescribed selected nonunit branch germ has an absolute finite shape
fibre and an \(M^{o(1)}\) physical path fibre.

Together with C08 checkpoint 34 and the already-paid spectrum-degenerate
one-edge lanes, every projective branch germ of the native three-edge block
is therefore a legitimate two-sided locally \(M^{o(1)}\)-bounded
**deterministic conflict colour**.

This eliminates a large typing gap in the higher-return route:

- a physical common-boundary cycle may use a nonunit branch, so the
  all-unity return alone is not a terminal contradiction;
- nevertheless, nonunit branch-germ equality is now just as locally thin as
  unit-branch germ equality.

It still does **not** create a new Fourier coordinate and does not say that a
nonidentity branch cannot have the observed finite common-boundary fixed
point.

---

## 1. One-edge projective branches

Use
\[
B=\alpha-1\ne0,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1,
\]
and
\[
K=9a^2t,\qquad D_c=3ac-b^2.
\]

The exact edge correspondence is
\[
A_2\Delta^3
+3A_1W\Delta^2
+3B(W^2+D_c)\Delta
=3K.
\tag{2}
\]

At infinity,
\[
W'\sim\mu W,
\]
and the branch multiplier equation is
\[
\boxed{
(\mu-1)
\left[
A_2(\mu-1)^2+3A_1(\mu-1)+3B
\right]
=0.
}
\tag{3}
\]

Thus every live simple edge has the branch set
\[
\{1,\mu_+,\mu_-\}.
\]

The unit branch is C08's existing case.  We treat every word containing at
least one of \(\mu_\pm\).

---

## 2. Exact rational witness common to all 26 branch words

Use the three rational shapes
\[
\boxed{
(B_1,L_1)=\left(2,\frac13\right),\qquad
(B_2,L_2)=\left(3,\frac12\right),\qquad
(B_3,L_3)=\left(2,\frac23\right).
}
\tag{4}
\]

Their nonunit multiplier pairs are respectively
\[
\boxed{
\left\{\frac12,\frac23\right\},\qquad
\left\{\frac23,\frac7{10}\right\},\qquad
\left\{\frac12,\frac34\right\}.
}
\tag{5}
\]

All are finite, nonzero, simple, and different from the unit multiplier.

Use the actual native alternating traversal levels
\[
(K_1,K_2,K_3)=(K,-K,K).
\tag{6}
\]

For the globally reversed pattern
\[
(-K,K,-K),
\]
the same calculation is obtained by \(K\mapsto-K\); the final determinant
changes only by the expected odd global power of \(K\).

---

## 3. Laurent recursion on an arbitrary simple branch

For one selected simple multiplier \(\mu\), write
\[
W'
=
\mu W
+a_1W^{-1}
+a_2W^{-2}
+a_3W^{-3}
+\cdots .
\tag{7}
\]

There is no constant term.  Substituting (7) into (2), the coefficient of
each successive inverse power is linear in the next \(a_r\), because the
selected multiplier is a simple root of (3).  Hence the full Laurent germ
is an exact rational function of
\[
(B,L,K,D_c,\mu),
\]
with \(\mu\) differentiated implicitly through (3).

Composing three such germs in the order of the physical path gives the
coordinates (1).

The accompanying exact-arithmetic certificate performs this recursion
through \(W^{-14}\), carries the six shape derivatives by dual numbers, and
computes all 26 determinants.

---

## 4. Homogeneity reduces the cubic parameter to one rational variable

For the selected coefficient orders
\[
2,5,8,11,14,
\]
weighted homogeneity gives
\[
\operatorname{wt}(c_{3r+2})=3(r+1),
\]
with
\[
\operatorname{wt}(K)=3,\qquad
\operatorname{wt}(D_c)=2.
\]

Therefore at the fixed shape witness each branch-word determinant has total
weight
\[
3+6+9+12+15=45.
\]

Moreover the \(3r+2\) grading permits \(D_c\) only through powers of
\(D_c^3\).  Hence
\[
\boxed{
\Delta_\beta
=
C_\beta K^{15}
P_\beta(y),
\qquad
y=\frac{D_c^3}{K^2},
}
\tag{8}
\]
for one nonzero rational constant \(C_\beta\), with
\[
\deg P_\beta\le6.
\tag{9}
\]

For a rational cubic and nonzero rational \(t\),
\[
K\ne0,\qquad y\in\mathbf Q.
\]

Thus uniform nonvanishing reduces to proving that \(P_\beta\) has no rational
root.

---

## 5. Exact factorization of all 26 parameter polynomials

The certificate evaluates each exact determinant at the seven distinct
rational values
\[
y=d^3,\qquad d=0,1,\ldots,6,
\]
interpolates the degree-\(\le6\) polynomial \(P_\beta\), and verifies the
result at additional values \(d=7,-1\).

Exact factorization over \(\mathbf Q[y]\) gives:

### Degree 3
Four branch words:
\[
001,\ 002,\ 100,\ 200.
\]

### Degree 4
Two branch words:
\[
010,\ 020.
\]

### Degree 5
Twelve branch words:
\[
011,\ 012,\ 021,\ 022,
\]
\[
101,\ 102,\ 110,\ 120,
\]
\[
201,\ 202,\ 210,\ 220.
\]

### Degree 6
Eight branch words:
\[
111,\ 112,\ 121,\ 122,
\]
\[
211,\ 212,\ 221,\ 222.
\]

Here \(0\) is the unit branch, \(1\) the first rational nonunit root in
(5), and \(2\) the second.

In **every one of the 26 cases**, the interpolated polynomial
\[
P_\beta(y)
\]
is irreducible over \(\mathbf Q\) of the displayed degree.

In particular
\[
\boxed{
P_\beta(y)\ne0
\qquad
\text{for every }y\in\mathbf Q.
}
\tag{10}
\]

Hence
\[
\boxed{
\Delta_\beta\ne0
}
\tag{11}
\]
at the rational witness for every rational cubic and every \(t\ne0\).

This proves that the Jacobian polynomial for every non-all-unit branch word
is genuinely nonzero on the actual alternating-level path family.

---

## 6. From the witness to the B03 path code

Fix the cubic and the nonzero native level.

For each of the 26 branch words, the determinant in (11) is a
bounded-degree nonzero rational function of the six physical shape
coordinates.

Pull it through each finite branch of the augmented B03 three-edge decoder.
Exactly as in C08 checkpoint 34, it becomes a bounded-degree nonzero
condition on the augmented path code.

There are only 26 such conditions.

Therefore C06's anchor-augmented hypersurface-avoidance theorem may remove
their union at only subpower cost.

On the retained family, every selected nonunit branch-word map (1) has full
rank six.  Thus a prescribed six-tuple (1) has an absolute finite algebraic
shape fibre.

A prescribed exact branch germ fixes (1), so it has no larger fibre.

Fixed exact levels and fixed shapes have only \(M^{o(1)}\) physical edge
lifts.  For three edges this remains \(M^{o(1)}\).

Hence, with one source graph root fixed,
\[
\boxed{
\text{prescribed nonunit composite branch germ}
\Longrightarrow
M^{o(1)}
\text{ physical native three-edge arms}.
}
\tag{12}
\]

The reverse-endpoint version follows by inverting the selected branch germ.

---

## 7. Spectrum-degenerate lanes are separately paid

The argument above uses finite simple nonunit branches.

Its complement is now explicit and already charged:

1. \(A_2=0\), one multiplier at infinity: checkpoint 42 gives absolute
   physical fibre at fixed \((h,t,\Omega)\);
2. nonunit product \(P_{\rm mult}=0\): checkpoint 40 gives absolute fibre
   for every prescribed multiplier product;
3. repeated nonunit multiplier
   \[
   3A_1^2-4A_2B=0:
   \]
   checkpoint c02-repeated-multiplier-lane-finite.md gives absolute fibre
   \(\le48\);
4. \(r=0,j=0,h=0\) and reflection: existing deleted / paid elementary
   lanes.

Thus no positive-dimensional spectrum-degenerate family has been hidden by
working on the simple chart.

---

## 8. Full branch-germ conflict colour

One retained native three-edge block has at most
\[
3^3=27
\]
projective branch germs at source infinity.

C08 checkpoint 34 gives the local \(M^{o(1)}\) bound for the unit-unit-unit
germ.

Equation (12) gives it for each of the other 26.

Therefore, at a fixed supergraph endpoint, if two blocks are declared in
conflict whenever **any** projective branch germ of one equals a branch germ
of the other, the local conflict parameter is at most
\[
\boxed{
27^2M^{o(1)}=M^{o(1)}.
}
\tag{13}
\]

This may be added to the C08 supergraph/theta Janzer palette without changing
any exponent.

Consequently the native three-edge carrier can be thinned/extracted so that
different retained blocks have disjoint projective branch-germ sets, while
preserving the existing root privacy and arithmetic rainbow conditions.

---

## 9. Exact scope: what this buys and what it does not

Suppose two common-boundary blocks had exact composed correspondences sharing
an identity branch in their relative return.

Then the two source-to-target correspondences would share one local
projective branch germ at infinity.

The full branch-germ conflict in Section 8 excludes this on the retained
simple chart, while Section 7 pays the degenerate chart.

Thus:
\[
\boxed{
\text{full branch-germ-rainbow}
\Longrightarrow
\text{no relative exact identity component between two retained blocks}.
}
\tag{14}
\]

This closes the **alternate-branch identity escape** which the unit-only
return coefficient could not close.

However (14) is not yet a scalar-eighth contradiction.

A physical common-boundary cycle only requires a finite physical branch to
return to the common boundary point.  A nonidentity algebraic return may
still have that fixed point.

Therefore this checkpoint does **not** claim:

- every physical cycle is impossible;
- a deterministic germ colour is a new Hilbert/Fourier coordinate;
- the \(m=5\) second voltage has been spectrally inserted.

The remaining higher-return problem is now more sharply typed:

> exploit the fact that every physical closing branch is genuinely
> nonidentity, with the exact common boundary as a fixed point, using an
> existing terminal-cofactor / root-coefficient / spectral-spike structure.

No new projector is introduced.

No global STATUS.md / HANDOFF.md edit is made.
