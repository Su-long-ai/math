# Parallel-ladder side voltage has an exact affine base-gap law and bounded physical fibres

**Status: PROVED deterministic ladder-label theorem. This is not a claim of a new Fourier projector or a free \(p^{-1}\) saving. Scalar eighth remains OPEN.**

The current two-center long-necklace frontier keeps genuine parallel
\(S_4\) ladder cells before the positive TT* collapse.  The repository also
has the physical one-edge voltage coordinate

\[
v(\alpha)=\frac1{\alpha-1}
\]

for a transition between two chord states.  On a genuine common-boundary
B04 closed word, the signed level-weighted sum of these edge voltages is the
physical multi-level voltage.

A parallel ladder is not yet proved to be that common-boundary carrier, so
one must **not** insert a Fourier projector in the quantity below.

Nevertheless the same edge formula defines an honest deterministic
rational label of every clean ladder cell.  This note proves that this label
has a much stronger algebraic property than was previously recorded:

> after fixing the two exact score increments, the two horizontal
> \(J\)-increments and one vertical \(J\)-displacement, the four-side voltage
> is affine in the absolute base gap \(J(a)\).  Outside one explicit
> resonance polynomial, one voltage value determines the absolute base gap
> uniquely.

Since a cubic chord with fixed exact score and fixed oriented gap has only
two possible physical realizations, a fixed nonresonant voltage packet has
at most \(16\) physical ladder realizations.

This is a real TT* collision/fibre statement.  It uses no character
orthogonality and no normalization convention.

---

## 1. Genuine parallel ladder notation

Use one physical ladder cell

\[
a\longrightarrow b\longrightarrow b'\longrightarrow a'\longrightarrow a
\]

from
\`notes/integrator-parallel-ladder-s4-b09-holonomy.md\`.

Its exact cubic chord scores are

\[
d(a)=s,\qquad d(b)=s+D,
\]

\[
d(a')=s+\Delta,\qquad d(b')=s+D+\Delta,
\tag{1}
\]

with

\[
D\ne0,\qquad \Delta\ne0.
\]

For a chord state \(c=(x,y)\), write its oriented ordinary gap as

\[
J(c)=x-y.
\]

Set

\[
\boxed{
J(a)=A,
}
\]

\[
\boxed{
u=J(b)-J(a),
\qquad
u'=J(b')-J(a'),
\qquad
e=J(a')-J(a).
}
\tag{2}
\]

Then

\[
J(b)=A+u,
\]

\[
J(a')=A+e,
\]

\[
J(b')=A+e+u'.
\tag{3}
\]

The next vertical gap displacement is

\[
e_1
=
J(b')-J(b)
=
e+u'-u.
\tag{4}
\]

The clean side-voltage chart is

\[
\boxed{
u\,u'\,e\,e_1\ne0.
}
\tag{5}
\]

These are exactly the four nonzero differences of the \(J\)-coordinates
along the four ladder sides.

---

## 2. One-edge voltage term

For an oriented transition from a source chord \(c\) to a target chord
\(d\), use the same rational voltage coordinate as in the physical B04/B09
intertwining theorem:

\[
v(c,d)
=
\frac{J(d)}{J(c)-J(d)}.
\tag{6}
\]

The exact transition level is

\[
t(c,d)=d(c)-d(d).
\tag{7}
\]

Define the four-side deterministic ladder voltage

\[
\boxed{
\mathscr V_\square
=
\sum_{c\to d\in
(a\to b\to b'\to a'\to a)}
t(c,d)\,v(c,d).
}
\tag{8}
\]

With the orientation above, the four exact levels are

\[
-D,\qquad -\Delta,\qquad D,\qquad \Delta.
\tag{9}
\]

If a future theorem identifies this ladder with a genuine common-boundary
B04 closed word in the same orientation, (8) is exactly its multi-level
voltage.  The present theorem does **not** assume that identification.

---

## 3. Exact general formula

Substitute (3) and (9) into (8):

\[
\begin{aligned}
\mathscr V_\square
={}&
-D\,\frac{A+u}{A-(A+u)}
-\Delta\,\frac{A+e+u'}{(A+u)-(A+e+u')}
\\
&+
D\,\frac{A+e}{(A+e+u')-(A+e)}
+
\Delta\,\frac{A}{(A+e)-A}.
\end{aligned}
\tag{10}
\]

Put

\[
\boxed{
\mathscr R
=
D e(u+u')(u-u'-e)
+
\Delta u u'(u-u'-2e).
}
\tag{11}
\]

A direct simplification gives

\[
\boxed{
\mathscr V_\square
=
\frac{
A\mathscr R
+
e u(e+u')
\bigl[D(u-u'-e)-\Delta u'\bigr]
}{
e u u'(u-e-u')
}.
}
\tag{12}
\]

Since

\[
u-e-u'=-e_1,
\]

the denominator in (12) is nonzero precisely on the clean chart (5).

The crucial point is:

\[
\boxed{
\mathscr V_\square
\text{ is affine in }A.
}
\tag{13}
\]

No equality \(u=u'\) is required.

---

## 3.1 Two-corner slope-defect normal form

The expanded formula (12) has a much cleaner intrinsic form.

Put

\[
e_1=e+u'-u
\]

as in (4), and define the two corner defects

\[
\boxed{
\kappa_0
=
\frac{D}{u}
+
\frac{\Delta}{e}
=
\frac{De+\Delta u}{ue},
}
\tag{13a}
\]

\[
\boxed{
\kappa_1
=
\frac{D}{u'}
+
\frac{\Delta}{e_1}
=
\frac{De_1+\Delta u'}{u'e_1}.
}
\tag{13b}
\]

Then direct regrouping of the four side terms gives the exact identity

\[
\boxed{
\mathscr V_\square
=
J(a)\,\kappa_0
+
J(b')\,\kappa_1.
}
\tag{13c}
\]

Since

\[
J(a)=A,
\qquad
J(b')=A+e+u',
\]

this is

\[
\boxed{
\mathscr V_\square
=
A(\kappa_0+\kappa_1)
+
(e+u')\kappa_1.
}
\tag{13d}
\]

Thus the coefficient of the missing absolute base gap is simply the sum of
two local corner defects.

Equivalently,

\[
\mathscr R
=
-\,euu'e_1\,(\kappa_0+\kappa_1).
\tag{13e}
\]

So the polynomial resonance below has the geometric normal form

\[
\boxed{
\kappa_0+\kappa_1=0.
}
\tag{13f}
\]

Each \(\kappa_i\) is a sum of the horizontal exact-score slope and the
vertical exact-score slope in the corresponding \(J\)-coordinates.  No
absolute chord position appears in it.

This is useful for the current affine-Kummer/tangent-defect frontier: the
exception is a cancellation of two true local slope defects, not an
unstructured high-degree equation.

---

## 4. Exact resonance

The coefficient of the absolute base gap \(A\) is the polynomial

\[
\boxed{
\mathscr R(D,\Delta,u,u',e)
=
D e(u+u')(u-u'-e)
+
\Delta u u'(u-u'-2e).
}
\tag{14}
\]

Thus there are exactly two algebraic branches.

### Nonresonant branch

If

\[
\mathscr R\ne0,
\tag{15}
\]

then fixed

\[
(D,\Delta,u,u',e,\mathscr V_\square)
\]

determines \(A\) uniquely:

\[
\boxed{
A
=
\frac{
e u u'(u-e-u')\mathscr V_\square
-
e u(e+u')
[D(u-u'-e)-\Delta u']
}{
\mathscr R
}.
}
\tag{16}
\]

### Resonant branch

If

\[
\boxed{\mathscr R=0,}
\tag{17}
\]

equivalently

\[
\boxed{\kappa_0+\kappa_1=0,}
\tag{17'}
\]

then \(\mathscr V_\square\) is independent of the absolute base gap \(A\).

This is an explicit bounded-degree exact relation in the two score
increments and the three \(J\)-displacements.  It is a genuine structural
exception, not a Fourier-normalization artefact.

---

## 4.1 The resonance has at most two vertical-gap offsets per horizontal packet

For fixed

\[
D,\Delta,u,u'
\]

regard the resonance polynomial as a polynomial in the left vertical
displacement \(e\).

Expanding (14),

\[
\boxed{
\begin{aligned}
\mathscr R(e)
={}&
-D(u+u')e^2
\\
&+
\bigl[
D(u+u')(u-u')
-
2\Delta uu'
\bigr]e
\\
&+
\Delta uu'(u-u').
\end{aligned}
}
\tag{17a}
\]

On the clean long branch

\[
D\Delta uu'\ne0
\]

and in characteristic different from \(2\), the polynomial (17a) cannot
vanish identically.

Indeed, if its quadratic coefficient vanished then

\[
u'=-u.
\]

But the linear coefficient would then be

\[
-2\Delta u(-u)=2\Delta u^2\ne0.
\]

Therefore

\[
\boxed{
\#\{e:\mathscr R(D,\Delta,u,u',e)=0\}\le2
}
\tag{17b}
\]

over every good field, and likewise over the integers.

So once the two horizontal \(J\)-transition labels and the two exact score
increments are fixed, the resonant branch has only a two-element menu for
the vertical \(J\)-offset.

This is an actual reduction of the two-center raw-state entropy.  It does
not require fixing a voltage value and does not use Fourier analysis.

---

## 5. Equal-horizontal-increment special case

If the two full-label transitions happen to have the same ordinary
increment,

\[
u'=u,
\]

then

\[
e_1=e
\]

and (12) collapses to

\[
\boxed{
\mathscr V_\square
=
\frac{(De+\Delta u)(2A+e+u)}{eu}.
}
\tag{18}
\]

The resonance becomes

\[
\boxed{
De+\Delta u=0.
}
\tag{19}
\]

This is the formula that first appears if one incorrectly assumes the two
parallel witness chains share the complete \(J\)-transition word.  The
general formula (12) is the one valid for the actual main carrier, where the
two full-label words may differ.

---

## 6. Fixed exact score and oriented gap give at most two cubic chords

Now use the real cubic geometry.

For a depressed cubic

\[
P(x)=x^3+\kappa x
\]

and an oriented chord

\[
c=(x,y),
\qquad
J=x-y\ne0,
\]

its exact score is

\[
d=P(x)-P(y).
\]

Fix \(d\) and \(J\).  Writing \(x=y+J\),

\[
P(y+J)-P(y)=d
\tag{20}
\]

is a genuine quadratic equation in \(y\), with leading coefficient

\[
3J\ne0.
\]

Hence over every good field of characteristic \(>3\),

\[
\boxed{
\#\{(x,y):x-y=J,\ P(x)-P(y)=d\}\le2.
}
\tag{21}
\]

The same statement over the physical integers is immediate from the same
quadratic equation.

Equivalently, using

\[
Q=x^2-y^2,
\]

the chord surface identity is

\[
\boxed{
4dJ
=
J^4+3Q^2+4\kappa J^2.
}
\tag{22}
\]

Once \(J,Q\) are fixed, the oriented endpoints are recovered uniquely from

\[
x+y=Q/J,
\qquad
x-y=J.
\tag{23}
\]

---

## 7. Constant fibre of a nonresonant voltage packet

Fix exact values

\[
s,\ D,\ \Delta,\ u,\ u',\ e,\ V
\]

on the clean nonresonant chart

\[
u u'e(e+u'-u)\mathscr R\ne0.
\tag{24}
\]

Require a physical ladder to have

\[
\mathscr V_\square=V.
\]

Equation (16) determines \(A=J(a)\) uniquely.  Then (3) determines all four
oriented gaps:

\[
J(a),J(b),J(a'),J(b').
\]

Equation (1) fixes all four exact cubic scores.

By (21), each of the four chord states has at most two physical
realizations.  Therefore

\[
\boxed{
\#\{
(a,b,a',b'):
\text{ fixed packet }(s,D,\Delta,u,u',e,V)
\}
\le16.
}
\tag{25}
\]

Endpoint-private/root-disjoint conditions only reduce this number.

Restoring the repository's finite role/orientation bookkeeping changes
\(16\) only by an absolute constant.

This is stronger than a generic algebraic-fibre statement: it is an
explicit elementary bound on the real ladder variables.

---

## 8. Relation to the exact full-transition labels

The physical witness tag is

\[
\Xi=(J,Q,d).
\]

For the two horizontal transitions,

\[
L=\Xi(b)-\Xi(a),
\qquad
L'=\Xi(b')-\Xi(a').
\]

Thus

\[
u=[L]_J,
\qquad
u'=[L']_J.
\tag{26}
\]

For the initial vertical relative state

\[
\Omega=\Xi(a')-\Xi(a),
\]

one has

\[
e=[\Omega]_J,
\qquad
\Delta=[\Omega]_d.
\tag{27}
\]

Therefore the resonance polynomial (14) is already a polynomial in
coordinates carried by the genuine two-center/full-transition-word TT*
state.

No synthetic root coordinate has been introduced.

The absolute base gap \(A=J(a)\) is exactly the coordinate that the
nonresonant voltage recovers.

---

## 9. What the theorem gives to the corrected TT* frontier

The normalization correction in
\`notes/integrator-long-startup-two-center-ttstar.md\`
shows that the bare positive hard-level correlation

\[
\sum_{t,t'}R_{t'-t}
\]

is too large for a direct positive closure.  A successful TT* theorem must
retain a nonlinear physical label or the induced holes before that
collapse.

The present theorem supplies a precise deterministic nonlinear label for
the genuine ladder.

It gives the following legal collision statement:

> On a fixed local two-transition packet
> \[
> (s,D,\Delta,u,u',e),
> \]
> outside the exact resonance \(\mathscr R=0\), equality of the
> four-side voltage forces equality of the absolute base gap \(J(a)\), and
> the entire physical ladder then has \(O(1)\) fibre.

This can be used as

- a conflict colour inside TT*;
- a bounded-fibre coordinate in a nonlinear collision count;
- a target for an arithmetic inverse on the resonant branch.

It may **not** yet be used as a \(p^{-1}\) Fourier projector merely because
the coordinate takes values modulo \(p\).

---

## 10. Updated nonlinear split

The ladder nonlinear route can now be separated into:

### A. Nonresonant side-voltage branch

\[
\mathscr R\ne0.
\]

The candidate voltage is one-to-one in the missing absolute \(J\)-base
coordinate and fixed packets have \(O(1)\) physical fibres.

### B. Exact resonance branch

\[
\boxed{
D e(u+u')(u-u'-e)
+
\Delta u u'(u-u'-2e)
=0.
}
\tag{28}
\]

This is a fixed low-degree characteristic-zero relation among true
full-transition labels.  If it supports polynomial mass, it is a concrete
arithmetic inverse/carrier to classify.

### C. Side-gap degeneracies

\[
u u'e(e+u'-u)=0.
\]

These are explicit repeated-\(J\) / zero-transition lanes and should be
routed through the existing degeneracy ledgers rather than hidden in the
generic estimate.

---

## 11. Verdict

**PROVED**

\[
\boxed{
\mathscr V_\square
=
\frac{
A\mathscr R
+
e u(e+u')
[D(u-u'-e)-\Delta u']
}{
e u u'(u-e-u')
}
}
\]

for every clean genuine parallel ladder.

Consequences:

- the voltage is affine in the absolute base gap even when the two chains
  have different full \(J\)-transition words;
- the only loss of injectivity is the explicit resonance (28);
- a fixed nonresonant exact-score/transition/voltage packet has at most
  \(16\) physical ladder realizations.

**NOT CLAIMED**

- that \(\mathscr V_\square\) is already a physical common-boundary B04
  projector on every ladder;
- a free \(p^{-1}\) saving from Fourier transforming it;
- a bound for the entire TT* sum after forgetting the local packet.

The next useful theorem is a **packet-aggregation / resonance payment**
inside the centered, hole-sensitive two-center TT* before the positive
collapse.
