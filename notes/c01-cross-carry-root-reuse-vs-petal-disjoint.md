# C01 successor — cross-carry root-reuse versus petal-disjoint transversal

**Status: PROVED combinatorial successor for the A05 pinned multi-carry fan.**  
The scalar eighth remains OPEN.

This note advances the exact open point in
\`notes/a05-pinned-carry-row-two-dimensional-fan.md\`: the right-side
witnesses may reuse physical roots across different carries.  After one
dyadic regularization in the partner-row degree, either that reuse itself
creates a rooted star across many **different exact carries**, or one can
extract many different carries whose full right witnesses are mutually
endpoint-disjoint and also avoid all other selected central partner
chords.

No arithmetic fibre theorem is used here, so the statement is safe under
the current C04 audits.

## 1. Input from the A05 pinned array

Fix the A05 central chord
\[
c_*=(x_*,y_*)
\]
in the central score row \(g_*\).

For every carry \(t\) in the surviving high-degree family there is a
central partner chord
\[
c_t
\]
with
\[
\omega(c_*)-\omega(c_t)=t,
\]
and a set \(\mathcal H_t\) of other score rows.  For each
\(h\in\mathcal H_t\), choose one right-side four-root record
\[
s_{t,h}
\]
of exact level \(t\), endpoint-disjoint from the central record
\[
r_t=(c_*,c_t).
\]

The central chords
\[
c_*,\quad c_t
\]
are pairwise endpoint-disjoint except for the deliberate common centre
\(c_*\).

Dyadically regularize the row degree.  Thus, after losing only
\(n^{o(1)}\), there are:
- a carry set \(\mathcal T\) of size \(m\);
- a number \(D\ge1\);

such that
\[
\boxed{
D\le |\mathcal H_t|<2D
\qquad(t\in\mathcal T).
}
\tag{1}
\]

Let
\[
\mathcal E
=
\{(t,h):t\in\mathcal T,\ h\in\mathcal H_t\}.
\]
Then
\[
\boxed{
mD\le |\mathcal E|<2mD.
}
\tag{2}
\]

For \(e=(t,h)\), write
\[
S_e=V(s_{t,h})
\]
for its four physical right-side roots, and
\[
C_t=V(c_t)
\]
for the two roots of the central partner chord.

By construction,
\[
S_e\cap (V(c_*)\cup C_t)=\varnothing.
\tag{3}
\]

## 2. Root reuse multiplicity

For a physical root \(z\), define its right-witness cell multiplicity
\[
\Delta(z)
=
\#\{e\in\mathcal E:z\in S_e\}.
\tag{4}
\]

Fix a parameter
\[
B\ge1.
\]

If
\[
\Delta(z)>2BD
\tag{5}
\]
for some \(z\), then \(z\) must occur in right witnesses belonging to
more than \(B\) **distinct carries**.

Indeed one fixed carry contributes fewer than \(2D\) cells by (1).
Therefore
\[
\boxed{
\#\{t\in\mathcal T:
z\in S_{t,h}\text{ for some }h\in\mathcal H_t\}
>B.
}
\tag{6}
\]

This is the desired genuine cross-carry rooted star, not merely repeated
use inside one vertical fibre.

So it remains to treat the complementary case
\[
\boxed{
\Delta(z)\le2BD
\quad\text{for every physical root }z.
}
\tag{7}
\]

## 3. Conflict graph for a globally clean transversal

Build a graph \(\Gamma\) on the cells \(e=(t,h)\in\mathcal E\).
Join two distinct cells
\[
e=(t,h),\qquad e'=(t',h')
\]
if any of the following holds:

1. \(t=t'\);
2. \(S_e\cap S_{e'}\ne\varnothing\);
3. \(S_e\cap C_{t'}\ne\varnothing\);
4. \(S_{e'}\cap C_t\ne\varnothing\).

An independent set therefore has:
- distinct exact carries;
- pairwise endpoint-disjoint right witnesses;
- every selected right witness disjoint from every selected central
  partner chord other than its own;
- and (3) already gives disjointness from its own central record and the
  common centre.

Hence for an independent set \(\mathcal I\), the eight-root petals
\[
C_t\cup S_{t,h},
\qquad (t,h)\in\mathcal I,
\]
are pairwise disjoint.  The only physical roots shared by the full
selected covariance atoms are the two fixed roots of \(c_*\).

## 4. Maximum-degree bound

Assume (7) and fix one cell \(e=(t,h)\).

### Same carry

By (1), fewer than
\[
2D
\tag{8}
\]
other cells have the same carry.

### Right witness versus right witness

The set \(S_e\) has four roots.  Each root belongs to at most \(2BD\)
right cells by (7).  Hence this creates fewer than
\[
8BD
\tag{9}
\]
conflicts.

### Central partner versus another right witness

The set \(C_t\) has two roots.  Again using (7), these two roots create
fewer than
\[
4BD
\tag{10}
\]
conflicts.

### This right witness versus another central partner

The central partner chords \(c_{t'}\) are pairwise endpoint-disjoint.
Therefore one root of \(S_e\) belongs to at most one \(C_{t'}\).
There are four roots in \(S_e\), and each such carry \(t'\) has fewer
than \(2D\) cells.  Hence this contributes fewer than
\[
8D.
\tag{11}
\]

Combining (8)--(11), for \(B\ge1\),
\[
\boxed{
\Delta(\Gamma)<22BD.
}
\tag{12}
\]

A greedy independent-set bound gives
\[
|\mathcal I|
\ge
\frac{|\mathcal E|}{1+\Delta(\Gamma)}
\gg
\frac{mD}{BD}
=
\boxed{\frac{m}{B}}.
\tag{13}
\]

## 5. Tunable dichotomy

Combining Sections 2 and 4:

> For every \(B\ge1\), one of the following holds.
>
> **Rooted-reuse branch.**  
> Some physical root belongs to selected right witnesses on more than
> \(B\) distinct exact carries.
>
> **Petal-disjoint branch.**  
> There are \(\gg m/B\) distinct exact carries
> \[
> t_1,\ldots,t_J
> \]
> and cells \((t_i,h_i)\) such that the corresponding full petals
> \[
> C_{t_i}\cup S_{t_i,h_i}
> \]
> are pairwise endpoint-disjoint.  Every right witness is also disjoint
> from the fixed central chord \(c_*\).

Choosing
\[
B=m^{1/2}
\]
gives the balanced form
\[
\boxed{
\text{either a root is reused on }m^{1/2}\text{ carries,}
\quad
\text{or there are }\gg m^{1/2}
\text{ globally petal-disjoint carries.}
}
\tag{14}
\]

All \(n^{o(1)}\) losses from the initial dyadic regularization can be
absorbed into the exponents already present in A05.

## 6. Why this is stronger than the previous pinned array

The previous A05 checkpoint knew:
- each vertical fibre \(t=\mathrm{const}\) has many rainbow rows;
- right roots may repeat between different vertical fibres.

Equation (14) removes that ambiguity at polynomial scale.

The obstruction is now forced into one of two concrete geometries:

1. a **single physical right root** participating in many different exact
   carry equations against the same fixed central chord; or
2. a **sunflower with fixed two-root centre \(c_*\)** and polynomially
   many completely disjoint six-root petals
   \[
   c_t\cup s_{t,h}.
   \]

Neither branch can be dismissed by a support-count or by the
phase/lift-spread theorem alone.

## 7. Arithmetic successors

### 7.1 Rooted-reuse branch

Fix the repeated root \(z\).  The next equation has three pieces of fixed
physical data:
- the central chord \(c_*\);
- the root \(z\);
- the genuine first prime \(p_*\).

The exact carry varies.  This is the correct place to apply a
rooted multi-level theorem; a fixed-level rooted bound is insufficient
(A05 already has sharp rooted-star counterexamples).

The target should control the number of **distinct carries** through the
same rooted right endpoint, not the number of records on one carry.

### 7.2 Petal-disjoint branch

Now all noncentral physical endpoints are globally distinct.  This is the
right input for:
- A05 endpoint-disjoint cycle extraction;
- a coarse B03-label \(C_4/\theta\) argument that must not over-refine
  away the projected defect;
- or a signed B01 line-voltage relation on a genuine cycle.

The zero-mode obstruction from
\`notes/c01-phase-lift-zero-mode-obstruction.md\` shows why one must form
this multi-edge object **before** using phase/lift Fourier orthogonality.

## 8. Scope

This checkpoint is combinatorial and exact.  It does not claim that
either branch is already at target scale.  Its purpose is to replace the
vague “cross-carry root reuse may occur” residual by a quantitative,
tunable two-branch successor.

No global STATUS/HANDOFF file is edited.
