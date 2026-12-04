# Alternate-pair full-transition decoder: every \((\Delta J,\Delta Q)\) color is a degree-two physical matching

**Status: PROVED exact physical decoder / local operator theorem. Scalar eighth remains OPEN at centered aggregation across the broad color family.**

This note refines the alternate-pairing geometry from B09 checkpoint 11 and
the current parallel-ladder/full-transition frontier.

Let two actual oriented chords be

\[
a=(x,y),
\qquad
b=(z,w).
\]

Write their genuine raw tags

\[
\Xi(a)=(J_a,Q_a,d_a),
\qquad
\Xi(b)=(J_b,Q_b,d_b),
\]

with

\[
J(x,y)=x-y,
\qquad
Q(x,y)=x^2-y^2,
\qquad
d(x,y)=P(x)-P(y).
\]

The full transition label is

\[
\boxed{
L(a,b)
=
(u,k,D)
:=
\Xi(b)-\Xi(a).
}
\tag{1}
\]

Use the alternate B09/A01 pairing of the same four physical roots:

\[
\boxed{
U=(x,w),
\qquad
V=(y,z).
}
\tag{2}
\]

Then the first two coordinates \((u,k)\) already determine \(V\) from
\(U\) with fibre at most two, and symmetrically determine \(U\) from \(V\)
with fibre at most two.

The exact score increment \(D\) is only an additional consistency check.

Consequently, for every fixed full transition color \(L\), the actual
alternate-pair incidence graph

\[
U\sim_L V
\]

has maximum degree at most two on both shores.  Therefore every scalar or
Hilbert-decorated matrix supported on one color class, with entry norm at
most \(\alpha\), has

\[
\boxed{
\|A_L\|_{2\to2}\le 2\alpha.
}
\tag{3}
\]

The result is exact, characteristic-free away from \(2\), preserves all four
physical roots, and introduces no Fourier projector.

Its role in the current centered A1/A2 frontier is precise:

> the local full-transition colors are already bounded-degree physical
> matchings; the only remaining one-power problem is how to sum the broad
> family of such colors with the centered hard-level phase
> \(\psi_D(\alpha)\) and the genuine nonlinear B09/Kummer phase **before**
> scalarizing them.

---

## 1. The two elementary identities

From (1),

\[
u
=
(z-w)-(x-y).
\]

Rearranging,

\[
\boxed{
y+z
=
x+w+u.
}
\tag{4}
\]

Similarly,

\[
k
=
(z^2-w^2)-(x^2-y^2),
\]

so

\[
\boxed{
y^2+z^2
=
x^2+w^2+k.
}
\tag{5}
\]

Thus, after \(U=(x,w)\) and \((u,k)\) are fixed, the two coordinates of
\(V=(y,z)\) have both their sum and their sum of squares fixed.

Put

\[
S_V=x+w+u,
\]

\[
M_V=x^2+w^2+k.
\]

Then

\[
y+z=S_V
\]

and

\[
y^2+z^2=M_V.
\]

Hence

\[
2yz
=
S_V^2-M_V,
\]

so

\[
\boxed{
yz
=
\frac{S_V^2-M_V}{2}.
}
\tag{6}
\]

Therefore \(y,z\) are the roots of

\[
T^2-S_VT+\frac{S_V^2-M_V}{2}=0.
\tag{7}
\]

Over every field of characteristic not \(2\),

\[
\boxed{
\#\{V:(U,V)\text{ has prescribed }(u,k)\}\le2.
}
\tag{8}
\]

This is an algebraic-closure bound, not merely a physical-integer count.

---

## 2. Reverse fibre is also at most two

Fix instead

\[
V=(y,z)
\]

and \((u,k)\).

Equation (4) gives

\[
\boxed{
x+w
=
y+z-u.
}
\tag{9}
\]

Equation (5) gives

\[
\boxed{
x^2+w^2
=
y^2+z^2-k.
}
\tag{10}
\]

Exactly the same quadratic reconstruction yields

\[
\boxed{
\#\{U:(U,V)\text{ has prescribed }(u,k)\}\le2.
}
\tag{11}
\]

Thus both bipartite degrees are bounded by two.

---

## 3. The exact score coordinate is automatically consistent or rejects the pair

Once \(U=(x,w)\) and \(V=(y,z)\) are known, the original two chords are
reconstructed uniquely:

\[
\boxed{
a=(x,y),
\qquad
b=(z,w).
}
\tag{12}
\]

Therefore the exact score increment

\[
D
=
P(z)-P(w)-P(x)+P(y)
\tag{13}
\]

is determined.

So prescribing the full label

\[
L=(u,k,D)
\]

can only delete some of the at-most-two solutions from (8).

Hence

\[
\boxed{
\deg_U(\mathcal G_L)\le2,
\qquad
\deg_V(\mathcal G_L)\le2,
}
\tag{14}
\]

where

\[
\mathcal G_L
=
\{(U,V):L(a(U,V),b(U,V))=L\}.
\]

No divisor theorem or genericity is needed.

---

## 4. Conversely the alternate pair determines the full transition label uniquely

Given \(U=(x,w)\) and \(V=(y,z)\), reconstruct \(a,b\) by (12).

Then

\[
u=(z-w)-(x-y),
\]

\[
k=(z^2-w^2)-(x^2-y^2),
\]

\[
D=P(z)-P(w)-P(x)+P(y).
\]

Thus

\[
\boxed{
(U,V)\longmapsto L
}
\tag{15}
\]

is deterministic.

In particular, the color classes \(\mathcal G_L\) are **entrywise
disjoint**:

\[
\mathcal G_L\cap\mathcal G_{L'}=\varnothing
\qquad(L\ne L').
\tag{16}
\]

This does not imply that their operator norms add orthogonally after the
color is forgotten.  It does prove there is no hidden replication of one
physical alternate edge into several full-transition colors.

---

## 4.1 The full transition label is an exact additive difference of alternate-pair absolute coordinates

Define the absolute alternate-pair map

\[
\boxed{
\Sigma(r,s)
=
\bigl(
r+s,\ r^2+s^2,\ P(r)+P(s)
\bigr).
}
\tag{16a}
\]

For

\[
U=(x,w),
\qquad
V=(y,z),
\]

equations (4)--(5) and the score identity give

\[
[\Sigma(V)-\Sigma(U)]_1
=
(y+z)-(x+w)
=
u,
\]

\[
[\Sigma(V)-\Sigma(U)]_2
=
(y^2+z^2)-(x^2+w^2)
=
k,
\]

and

\[
\begin{aligned}
[\Sigma(V)-\Sigma(U)]_3
&=
P(y)+P(z)-P(x)-P(w)
\\
&=
[P(z)-P(w)]-[P(x)-P(y)]
\\
&=
D.
\end{aligned}
\]

Therefore

\[
\boxed{
L(a,b)
=
\Sigma(V)-\Sigma(U).
}
\tag{16b}
\]

So the full raw transition color is not an arbitrary three-coordinate edge
label.  It is the exact additive difference of one absolute physical
three-coordinate map on the alternate-pair vertices.

This explains both the bounded decoder and a crucial normalization
guardrail.

### Raw full-label characters are only diagonal gauges

For any additive character \(\eta\) of the ambient label group,

\[
\eta(L(a,b))
=
\eta(\Sigma(V)-\Sigma(U))
=
\eta(\Sigma(V))
\overline{\eta(\Sigma(U))}.
\tag{16c}
\]

Hence multiplying an alternate-pair matrix by a raw full-label character is
exactly left/right multiplication by diagonal unitaries.

It changes no singular value:

\[
\boxed{
\|(\eta\circ L)\odot A\|_{S_r}
=
\|A\|_{S_r}.
}
\tag{16d}
\]

Thus a Fourier transform in the complete raw transition label cannot by
itself supply the missing one-power cancellation.

This is the same gauge phenomenon already seen for the raw hard-level phase.

### Exact link to the centered hard-level phase

The third coordinate of (16b) is

\[
D=T(V)-T(U),
\qquad
T(r,s)=P(r)+P(s).
\]

For a scalar frequency \(\alpha\),

\[
e(-\alpha D)
=
e(-\alpha T(V))
\overline{e(-\alpha T(U))},
\tag{16e}
\]

so the raw hard-level phase is again a diagonal conjugation.

Current main instead uses

\[
\psi_D(\alpha)
=
e(-\alpha D)-m_D,
\qquad
m_D=\frac{R_D}{R_0}.
\]

The first term in \(\psi_D\) is the gauge (16e); the subtraction of the
principal mean is exactly what prevents the centered kernel from collapsing
to a pure unitary conjugation.

Therefore the decoder and the canonical centered covariance are perfectly
compatible:

\[
\boxed{
\text{raw full label = bounded-degree physical color but spectral gauge;}
\quad
\text{centered }D\text{ covariance = genuinely nonprincipal scalar piece.}
}
\tag{16f}
\]

The remaining cancellation must come from coupling this centered piece to a
non-gauge physical coordinate such as the literal B09/Kummer holonomy or the
induced-hole structure.

---

## 5. Operator norm on one full-transition color

Let

\[
A_L:
\ell^2(\mathcal V)\otimes\mathcal H_{\rm in}
\longrightarrow
\ell^2(\mathcal U)\otimes\mathcal H_{\rm out}
\]

be any block matrix supported on \(\mathcal G_L\).

Assume every nonzero block satisfies

\[
\|A_L(U,V)\|_{\mathcal H_{\rm in}\to\mathcal H_{\rm out}}
\le\alpha.
\tag{17}
\]

By (14), every row and every column contains at most two nonzero blocks.

The block Schur bound gives

\[
\|A_L\|_{2\to2}
\le
\sqrt{
\sup_U\sum_V\|A_L(U,V)\|
\;
\sup_V\sum_U\|A_L(U,V)\|
}
\le
2\alpha.
\]

Therefore

\[
\boxed{
\|A_L\|_{2\to2}\le2\alpha.
}
\tag{18}
\]

Arbitrary unit-modulus B09, graph-gap, carry or centered scalar phases may be
inserted entrywise without changing the bound.

So the full-transition label is already a valid **bounded-degree local
operator color**.

---

## 6. Exact relation to B09 checkpoint 11

For one eight-root covariance atom, write

\[
c=(x,y),
\qquad
c'=(z,w).
\]

Checkpoint 11 uses

\[
\widehat U_0=(x,w),
\qquad
\widehat V_0=(y,z).
\]

These are exactly (2).

Its prime-color theorem fixes a first prime \(p\mid D\) and obtains the
coarse class-size bound

\[
|\mathcal V_p(\widehat U_0)|
\le n^{1+o(1)}.
\]

The present theorem says something different and strictly more local:

\[
\boxed{
\widehat U_0
+
(\Delta J,\Delta Q)
\Longrightarrow
\le2\text{ possible }\widehat V_0.
}
\tag{19}
\]

It does **not** replace the prime-color theorem in arguments where the prime
is the only legal global mark.  It says that on the current full-label
long-necklace carrier, where \((\Delta J,\Delta Q,\Delta d)\) are already
physical data, the local alternate-pair replication is actually constant.

---

## 7. Parallel ladder: both horizontal sides have constant alternate fibres

Use the genuine ladder states

\[
a,\ b,\ a',\ b'
\]

with full horizontal transition labels

\[
L=\Xi(b)-\Xi(a),
\qquad
L'=\Xi(b')-\Xi(a').
\tag{20}
\]

Map the first horizontal transition to

\[
(\widehat U_0,\widehat V_0)
\]

by (2).

For the second transition, use the checkpoint-11 orientation

\[
\widehat U_1=(\text{first root of }b',
                \text{second root of }a'),
\]

\[
\widehat V_1=(\text{second root of }b',
                \text{first root of }a').
\]

This is the same decoder with the horizontal orientation reversed.

Hence

\[
\boxed{
(\widehat U_0,L)
\Longrightarrow
O(1)\ \widehat V_0,
}
\tag{21}
\]

\[
\boxed{
(\widehat U_1,L')
\Longrightarrow
O(1)\ \widehat V_1.
}
\tag{22}
\]

Fixing both alternate outer pairs and both full labels leaves only

\[
O(1)
\]

physical eight-root ladder completions.

The exact score anti-diagonal from checkpoint 11,

\[
T(\widehat U_0)+T(\widehat U_1)
=
T(\widehat V_0)+T(\widehat V_1),
\tag{23}
\]

then holds automatically on every genuine ladder completion.

---

## 8. Why this is relevant to the centered one-power problem

Current main has isolated the correct scalar phase

\[
\psi_D(\alpha)
=
e(-\alpha D)-m_D
\]

in

\[
L^2(\mu),
\qquad
d\mu=\frac{|S(\alpha)|^4}{R_0}\,d\alpha.
\]

The top long-necklace carrier simultaneously provides

- the exact hard horizontal increment \(D\);
- the two full transition labels \(L,L'\);
- the genuine ladder B09 holonomy;
- the two induced holes;
- broad support in the full-label words.

The present theorem proves that **inside one fixed full-transition color**
there is no residual \(n\)-scale endpoint multiplicity to pay.

Therefore a future centered operator may carry

\[
(D,L,L')
\]

as its real physical transition data and use the B09/Kummer phase on the
constant-degree alternate matching blocks.

The unresolved problem is only the aggregation across the broad color
family:

\[
\boxed{
\text{sum the }O(1)\text{-degree color blocks with }
\psi_D(\alpha)
\text{ and the nonlinear physical phase without losing }n.
}
\tag{24}
\]

One must not declare the colors orthogonal unless the operator construction
retains them as a common physical Hilbert coordinate.

---

## 9. Comparison with the old one-character source-pair gap

The general single-character holonomy theorem gives an \(O(n)\) rooted
closing fibre after fixing a source pair.  Its remaining loss is one
\(n\)-factor in the source-pair population.

On the full-label ladder, the alternate-pair decoder shows that the local
source-pair geometry is far more rigid:

\[
\boxed{
\text{fixed alternate outer state}
+
\text{full transition color}
\Longrightarrow
O(1)
\text{ inner state}.
}
\]

Thus another target-fibre theorem is not the right successor here.

The only possible remaining \(n\)-loss is global color coherence / centered
aggregation.

---

## 10. Verdict

**PROVED**

\[
\boxed{
\deg\mathcal G_L\le2
}
\]

on both shores for every exact full transition label

\[
L=(\Delta J,\Delta Q,\Delta d).
\]

Also:

- \((U,V)\) determines \(L\) uniquely;
- color supports are entrywise disjoint;
- one color block has Hilbert-valued \(2\to2\) norm at most \(2\alpha\);
- both horizontal sides of a genuine ladder have this constant alternate
  fibre;
- no physical root, original weight, score or transition coordinate is
  replaced.

**OPEN**

- a centered \(L^2(\mu)\) aggregation theorem across the broad color family;
- a proof that the nonlinear B09/Kummer phase supplies the missing
  cancellation across those colors;
- unrestricted scalar eighth closure.
