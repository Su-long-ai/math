# C01 checkpoint — coherent \(s_1\)-synthesis reduces to a harmonic original-row load

**Status: PROVED cross-\(s_1\) weighted common-target reduction. Scalar eighth remains OPEN on the large harmonic-row branch.**

The local same-character theorem fixes
\[
(C_d,s_1(d))=(D,\sigma)
\]
and gives only \(O_P(1)\) common targets for two distinct source potential
points.

The preceding copy-norm audit shows that this cannot simply be summed over
\(\sigma\).

There is, however, more physical structure after \(s_1\) is forgotten.

For two distinct source potential points
\[
P_0=(A_0,B_0),\qquad P_1=(A_1,B_1),
\]
the literal one-character \(TT^*\) equality
\[
W_\square(q_0,d)=W_\square(q_1,d)
\]
is one fixed affine line in the target potential plane.  The already-proved
row-score geometry says that at fixed target native score \(D\), this affine
line meets **each original target row** in only \(O_P(1)\) physical
potential points.

Therefore the full coherent synthesis over all \(s_1\)-blocks obeys
\[
\boxed{
\sum_{\substack{
d:\ C_d=D\\
W_\square(q_0,d)=W_\square(q_1,d)
}}
b_d
\ll
M^{o(1)}n^{-2}
\sum_{h\in\mathcal H(D,L)}
\frac1{N_h},
}
\]
where \(b_d=1/(n^2N_{h(d)})\) and \(\mathcal H(D,L)\) is the set of original
rows which actually meet the line.

Thus the \(s_1\)-synthesis blocker is exactly a **rooted harmonic row load**.
If the right side is target-safe, the block synthesis closes.  If it is
power-large, the failure already produces a genuine multi-row small-row
carrier; no further fixed-\(s_1\) fibre theorem is relevant.

---

## 1. Same-character equality is one affine line

For source potentials
\[
P_i=(A_i,B_i),
\]
the native product label is
\[
W_\square(q_i,d)
=
-(A-A_i)(B-B_i),
\]
where
\[
(A,B)=(A_d,B_d).
\]

The equality
\[
W_\square(q_0,d)=W_\square(q_1,d)
\]
expands to
\[
\boxed{
A(B_1-B_0)
+
B(A_1-A_0)
+
A_0B_0-A_1B_1
=
0.
}
\tag{1}
\]

If
\[
P_0\ne P_1,
\]
this is a genuine affine line
\[
L=L(q_0,q_1)
\subset\mathbf A^2_{A,B}.
\tag{2}
\]

Importantly, (1) contains no \(s_1\).  So after character orthogonality the
entire cross-\(s_1\) common-target set still lies on this **same** line.

---

## 2. Fix one original target row

Fix a nonzero original target row \(h\) and the target native score
\[
C_d=D.
\]

The physical target records in this row-score cell satisfy
\[
P_\kappa(u)-P_\kappa(v)=h,
\]
\[
P_\kappa(u')-P_\kappa(v')=h,
\]
\[
P_\kappa(u)+P_\kappa(v')=D.
\tag{3}
\]

Their potential image
\[
(A_d,B_d)
\]
lies on the fixed row-score algebraic curve
\[
\Gamma_{h,D}.
\]

C01's row-score affine-line theorem proves on the retained good-prime
class:
\[
\boxed{
\#\bigl(\Gamma_{h,D}^{\rm phys}\cap L\bigr)
\le
C_P\,M^{o(1)}
}
\tag{4}
\]
for every affine line \(L\), with a crude residue bound \(C_P=54\).

The theorem is uniform in \(h,D,L\) on the live \(h\ne0\) chart.

Equation (4) already ranges over **all values of**
\[
s_1(d)=\frac{h}{(u'-v')^2}.
\]

Thus no sum over \(s_1\) appears inside one original row.

---

## 3. Weighted common-target mass in one row

Every physical target record in original row \(h\) has the true scalar
vertex mass
\[
b_d
=
\frac1{n^2N_h}.
\tag{5}
\]

Combining (4) and (5),
\[
\boxed{
\sum_{\substack{
d:\ h(d)=h,\ C_d=D\\
W(q_0,d)=W(q_1,d)
}}
b_d
\ll
M^{o(1)}
\frac1{n^2N_h}.
}
\tag{6}
\]

All endpoint-disjoint, exact-lift, role, A02/B03, and live-chart
restrictions only decrease the left side.

---

## 4. Sum the original rows, not the \(s_1\)-blocks

Define
\[
\mathcal H(D,L)
=
\left\{
h\ne0:
\exists d\text{ with }
h(d)=h,\ C_d=D,\ (A_d,B_d)\in L
\right\}.
\]

Since every target record has exactly one original row, summing (6) gives
\[
\boxed{
\mathcal G_D(q_0,q_1)
:=
\sum_{\substack{
d:\ C_d=D\\
W(q_0,d)=W(q_1,d)
}}
b_d
\ll
M^{o(1)}
n^{-2}
R_D(q_0,q_1),
}
\tag{7}
\]
where
\[
\boxed{
R_D(q_0,q_1)
:=
\sum_{h\in\mathcal H(D,L(q_0,q_1))}
\frac1{N_h}.
}
\tag{8}
\]

This is the exact cross-\(s_1\) synthesis quantity.

No block-count factor
\[
\#\{s_1\}
\]
appears.  The only possible loss is the physical harmonic row load (8).

---

## 5. Dyadic form

Restrict target rows to one dyadic class
\[
N_h\asymp G.
\]

Let
\[
R_G(D,L)
=
\#\left\{
h:\ N_h\asymp G,\ 
\Gamma_{h,D}^{\rm phys}\cap L\ne\varnothing
\right\}.
\]

Then (7) becomes
\[
\boxed{
\mathcal G_{D,G}(q_0,q_1)
\ll
M^{o(1)}
\frac{R_G(D,L)}{n^2G}.
}
\tag{9}
\]

Hence a power violation
\[
\mathcal G_{D,G}
\ge
n^{-2+\eta}
\]
forces
\[
\boxed{
R_G(D,L)
\ge
n^{\eta-o(1)}G.
}
\tag{10}
\]

So a bad cross-\(s_1\) synthesis cannot be supported on a few rows.  It
forces a polynomial number of genuine target rows, scaled by their actual
row population.

---

## 6. Relation to the old harmonic-row obstruction

Equation (8) is the same type of reciprocal-row statistic that has already
appeared repeatedly in the fixed-level C01/C03/C06 inverse:

- positive endpoint replication becomes a harmonic row load;
- fixed-power excess forces multi-row spread;
- matching-only/subpower-cover families are target-safe;
- the surviving branch is superlinear/cycle-rich or phase-rich.

The present theorem shows that **coherent \(s_1\)-synthesis does not create
a new kind of loss**.  It returns to this existing harmonic-row geometry.

What is new is the route:
\[
\text{one native character}
\to
\text{affine potential line}
\to
\text{one }O(1)\text{ point menu per original row}
\to
\text{harmonic row load}.
\]

No second character or \(s_1\)-Fourier coordinate is used.

---

## 7. Equal-potential source diagonal

If
\[
P_0=P_1,
\]
equation (1) is identically zero and the affine-line argument does not
apply.

This is the explicit source diagonal already separated in the local
same-character theorem.

It retains its existing treatment by:

- fixed-potential vertex-mass bounds;
- original-row/cofactor bounded incidence;
- same-potential distinct-cofactor signed closure.

The present checkpoint only concerns
\[
P_0\ne P_1.
\]

---

## 8. Consequence for the \(s_1\) blocker

The previous abstract synthesis no-go remains correct: per-\(s_1\) bounds
alone do not control the synthesis map.

But the physical cubic problem has a stronger statement:
\[
\boxed{
\text{cross-}s_1\text{ synthesis}
\ \le\
n^{-2+o(1)}
\times
\text{harmonic original-row load}.
}
\]

Therefore the next step is no longer “sum the \(s_1\)-blocks”.

It is one of:

1. prove
   \[
   R_D(q_0,q_1)\le M^{o(1)}
   \]
   on the live source Gram;
2. if \(R_D\) is power-large, convert the many actual rows meeting one
   affine potential line into the existing row/cofactor phase-rich or
   root-private theta carrier;
3. use an already-present row/cofactor vertex Bessel map on precisely this
   harmonic-row family.

No additional fixed-\(s_1\) algebraic fibre is needed.

No global STATUS.md or HANDOFF.md edit is made.
