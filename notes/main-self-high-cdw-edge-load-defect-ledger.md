# Self-high C4s: edge-load × six-root-defect menu ledger

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED weighted counting consequence of the CDW six-root gate.
This is a genuine short-\(C_4\) ledger on actual selected edge chords. It
does not by itself close the broad/high-load branch.

Use the current self-high short-\(C_4\) family after the six-high /
high-compatible reductions. Fix one oriented edge role, say \(01\).

Every retained hollow state \(C\) has in that role one actual ordered chord

\[
e(C)=(a,b),
\qquad
q(C)=P(a)-P(b)\in\mathcal K_V,
\tag{1}
\]

so

\[
R_{q(C)}\ge V.
\]

By the root-private strengthening of
\`main-self-high-cdw-six-root-linear-defect.md\`, every such actual chord has
\(\gg V\) genuine four-root \(R_q\)-witnesses \(W\) for which the anchor
roots and the witness roots are all six pairwise distinct.

Each pair \((e,W)\) has the genuine ordinary six-root defect

\[
H(e,W)
=
x+v+b-y-u-a.
\tag{2}
\]

For every fixed integer \(H\), Cushman--Demeter--Wu plus the shifted
Cauchy argument gives

\[
\boxed{
\#\{(e,W):H(e,W)=H\}
\ll_\varepsilon n^{3+\varepsilon}.
}
\tag{3}
\]

The key point below is to insert the **actual \(C_4\) multiplicity of the
anchor chord** into this bound.

---

## 1. Edge loads

For one actual ordered chord \(e\) in the chosen role, put

\[
m(e)
=
\#\{C:e(C)=e\}.
\tag{4}
\]

Then

\[
\boxed{
\sum_e m(e)=N,
}
\tag{5}
\]

where \(N\) is the number of retained hollow states in the family.

Dyadically localize the edge loads.  On one nonempty dyadic block we may
assume

\[
D\le m(e)<2D
\tag{6}
\]

for every active edge \(e\).  The number of dyadic blocks is polynomial-log
and is absorbed into \(M^{o(1)}\).

Nothing about the witness \(W\) depends on which hollow state using \(e\)
is later selected.  It is attached to the actual self-high chord \(e\)
itself.

---

## 2. Augment every hollow state by an independent private \(R_q\) witness

For every active \(e\), choose its whole private witness reservoir

\[
\mathcal W_e
\]

from the preceding CDW checkpoint, with

\[
|\mathcal W_e|
\gg M^{-o(1)}V.
\tag{7}
\]

Count augmented pairs

\[
(C,W),
\qquad
e(C)=e,\quad W\in\mathcal W_e.
\]

Their total number is

\[
\begin{aligned}
\mathcal A
&=
\sum_e m(e)|\mathcal W_e|\\
&\gg
M^{-o(1)}V
\sum_e m(e).
\end{aligned}
\]

Hence

\[
\boxed{
\mathcal A
\gg
M^{-o(1)}VN.
}
\tag{8}
\]

The witness roots do not need to be disjoint from the other ten roots of
the hollow state for this counting identity.  What matters is that they
are private relative to their own anchor chord and that the witness is
chosen **before** reading the rest of the hollow state.

If a later same-carrier theorem needs total disjointness from the full
hollow state, that is an additional pruning step and is not claimed here.

---

## 3. Fixed defect with edge weights

Fix one integer \(H\).

Equation (3) says that the number of distinct physical pairs \((e,W)\)
having defect \(H\) is at most

\[
M^{o(1)}n^3.
\tag{9}
\]

Each such pair can be lifted back to at most

\[
2D
\]

hollow states in the present dyadic edge-load block, by (6).

Therefore

\[
\boxed{
\#\{(C,W):H(e(C),W)=H\}
\ll
M^{o(1)}D n^3.
}
\tag{10}
\]

This is the weighted form of the fixed-\(H\) six-root theorem.

No Cauchy loss in the chord multiplicity \(m(e)\) appears: the load is paid
once, exactly where it belongs.

---

## 4. Defect-menu theorem

Let

\[
\mathcal H\subset\mathbb Z
\]

be any set of allowed ordinary six-root defects, with

\[
J=|\mathcal H|.
\]

Suppose a fraction at least \(\theta\) of the private witness reservoir of
every active edge lies in this menu:

\[
\#\{W\in\mathcal W_e:H(e,W)\in\mathcal H\}
\ge
\theta|\mathcal W_e|.
\tag{11}
\]

Then the augmented count contributed by the menu is, from below,

\[
\gg
M^{-o(1)}\theta VN.
\tag{12}
\]

From above, by (10),

\[
\ll
M^{o(1)}D J n^3.
\tag{13}
\]

Thus

\[
\boxed{
N
\ll
M^{o(1)}
\frac{D\,J\,n^3}{\theta V}.
}
\tag{14}
\]

This is the basic edge-load × defect-menu payment.

The hypothesis (11) may be weakened to an average statement

\[
\sum_e
m(e)
\#\{W\in\mathcal W_e:H(e,W)\in\mathcal H\}
\ge
\theta
\sum_e m(e)|\mathcal W_e|,
\tag{15}
\]

with exactly the same conclusion.

So no per-edge uniformity is needed.

---

## 5. Complete defect support version

Let

\[
\mathcal H_{\rm all}
=
\{H(e,W):e\text{ active},\ W\in\mathcal W_e\}
\]

and put

\[
J_{\rm all}=|\mathcal H_{\rm all}|.
\]

Taking \(\theta=1\) in (14),

\[
\boxed{
N
\ll
M^{o(1)}
\frac{D\,J_{\rm all}\,n^3}{V}.
}
\tag{16}
\]

Equivalently, any family of size \(N\) in an edge-load block of height
\(D\) must satisfy

\[
\boxed{
J_{\rm all}
\gg
M^{-o(1)}
\frac{NV}{D n^3}.
}
\tag{17}
\]

This is a genuine entropy alternative involving

- one actual \(C_4\) edge load;
- one actual self-high scalar witness reservoir;
- one actual six-root ordinary defect.

It does not pass through an abstract scalar-level support.

---

## 6. Target-scale threshold

The lawful private-\(C_4\) budget is

\[
M^{o(1)}nU^2.
\tag{18}
\]

Equation (14) pays the dyadic edge-load block whenever

\[
\boxed{
D J
\le
M^{-o(1)}
\theta V\,{U^2\over n^2}.
}
\tag{19}
\]

At the strongest critical-height/top-dyad normalization

\[
M\asymp n^2,
\qquad
V\asymp U\asymp n^2,
\]

this becomes

\[
\boxed{
D J
\le
M^{-o(1)}\theta n^4.
}
\tag{20}
\]

This threshold is naturally matched to the rooted-book scale.

A rooted edge whose high-compatible book has the borderline size

\[
T\asymp U/\sqrt n\asymp n^{3/2}
\]

can support at most the crude quadratic book count

\[
D\asymp T^2\asymp n^3.
\]

At precisely that scale, (20) pays every six-root defect menu of size

\[
\boxed{
J\le n^{1-o(1)}.
}
\tag{21}
\]

So the natural book-square edge load and the root-scale CDW defect breadth
meet at the correct fifth-power boundary.

This numerical match is not a proof that every active edge has
\(D\le T^2\) with that exact \(T\); the ordinary rooted-book theorem supplies
the corresponding bound after its own dyadic localization.  Equation (20)
is the interface into which that load information should be inserted.

---

## 7. Bad-family dichotomy

On any exponent-relevant edge-load block, a family above target must
therefore have at least one of:

\[
\boxed{
\textbf{A. high actual edge load }D,
}
\]

or

\[
\boxed{
\textbf{B. broad six-root defect support }J,
}
\]

quantitatively satisfying

\[
\boxed{
D J
\gg
M^{-o(1)}
V\,{U^2\over n^2}.
}
\tag{22}
\]

At the top scale,

\[
D J\gg n^{4-o(1)}.
\tag{23}
\]

This is a useful complement to the existing broad Hamiltonian-curl theorem:

- the Hamiltonian curl lives on the actual eight roots of one hollow
  parallelogram;
- the CDW defect lives on an anchor chord plus one independent private
  \(R_q\) witness;
- the edge load \(D\) is the bridge between the two populations.

A future coupling theorem may now spend either side of (22):

1. **high-load route:** use the six broad high-compatible books / shared
   hollow carriers;
2. **broad-defect route:** retain \(H\), and optionally the quadratic
   coordinate \(K\), into the rooted face-label or multi-record incidence
   machinery.

---

## 8. Weighted version

The argument is unchanged for nonnegative hollow weights \(w(C)\), provided
the actual edge load is replaced by

\[
m_w(e)
=
\sum_{C:e(C)=e}w(C)
\]

and one localizes to a block with

\[
m_w(e)\le D_w.
\]

Then the augmented weighted mass is

\[
\sum_e m_w(e)|\mathcal W_e|
\]

and a fixed \((e,W)\) contributes at most \(D_w\).  Therefore

\[
\boxed{
\sum_C w(C)
\ll
M^{o(1)}
\frac{D_w\,J\,n^3}{\theta V}.
}
\tag{24}
\]

This form is compatible with retaining the original positive scalar
multiplicities instead of first flattening the hollow states.

**Main scalar eighth remains OPEN.**
