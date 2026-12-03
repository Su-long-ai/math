# C04 checkpoint 54 — m=5 reflection audit: native pair potential is even, literal graph voltage is the missing odd colour

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED parity/no-go for the simplest native-state repair of the m=5 placement obstruction. Scalar eighth remains OPEN.

C01's exact m=5 fixture shows that the second additive B04 voltage is not a
function of the existing
\[
(t,\zeta,\nu)
\]
state.  The natural next question was whether the already-present A01 native
potential/product state automatically supplies the missing reflection bit.

At the **single crossed-port** level the answer is no.

For a depressed cubic and a fixed target gap, all of

- target chord score;
- first B04 voltage;
- A01 pair potential;
- the first cofactor phase;

are even under target-midpoint reflection
\[
m\mapsto -m.
\]

The second B04 voltage is affine/odd in that midpoint.

By contrast, the literal C04 graph voltage is also affine in the target
midpoint and separates the two sheets on the clean chart.

Thus the reflection obstruction is now typed exactly:

\[
\boxed{
\text{native pair potential does not supply the m=5 sheet bit;}
\quad
W_{\rm gr}\text{ does.}
}
\]

This explains why checkpoint 53 gains a full root factor while the existing
first-voltage state can remain blind.

It does **not** license a new graph-voltage projector.  \(W_{\rm gr}\) may be
used only where checkpoint 47 already gives legal placement, or as a
deterministic conflict colour.

---

## 1. Midpoint-gap coordinates

Work with
\[
P(X)=X^3+\kappa X.
\]

Fix an oriented target gap
\[
q\ne0
\]
and write the target chord as
\[
d_m
=
\left(
m+\frac q2,\,
m-\frac q2
\right).
\tag{1}
\]

Let the fixed source chord be
\[
c=(x,y),
\qquad
j=x-y.
\]

The target reflection
\[
m\mapsto -m
\]
preserves the oriented gap \(q\).

---

## 2. Chord score is even in the midpoint

A direct expansion gives
\[
\boxed{
G(d_m)
=
P\!\left(m+\frac q2\right)
-
P\!\left(m-\frac q2\right)
=
q\left(
3m^2+\frac{q^2}{4}+\kappa
\right).
}
\tag{2}
\]

Hence
\[
G(d_m)=G(d_{-m}).
\tag{3}
\]

For fixed source \(c\), the crossed exact/residue level
\[
t=G(c)-G(d_m)
\]
is therefore reflection-even.

---

## 3. First B04 voltage is even

The existing first additive edge voltage is
\[
\boxed{
\zeta(c,d_m)
=
t\,\frac{q}{j-q}.
}
\tag{4}
\]

Once \(c,t,q\) are fixed, (4) is independent of \(m\).

Thus
\[
\zeta(c,d_m)=\zeta(c,d_{-m}).
\tag{5}
\]

This is the structural reason C01's m=5 return family can have equal first
voltage.

---

## 4. The genuine A01 pair potential is also even

For the depressed cubic, A01's pair potential is
\[
\phi(u)=3u^2.
\]

On one physical pair/chord define
\[
\Phi(d_m)
=
\phi\!\left(m+\frac q2\right)
+
\phi\!\left(m-\frac q2\right).
\]

Then
\[
\boxed{
\Phi(d_m)
=
6m^2+\frac32q^2.
}
\tag{6}
\]

Hence
\[
\boxed{
\Phi(d_m)=\Phi(d_{-m}).
}
\tag{7}
\]

Therefore merely retaining the native pair-potential coordinate on this port
does not distinguish the reflection sheets.

In particular, any split-product label in which the other multiplicative
factor is held fixed remains reflection-blind on this port.

This is the precise scope of the no-go: it does not claim that an arbitrary
two-port native product is always reflection-even if the other port changes.

---

## 5. First cofactor phase is even

For the depressed cubic the divided chord score is
\[
Q(d_m)
=
\frac{G(d_m)}{q}
=
3m^2+\frac{q^2}{4}+\kappa.
\tag{8}
\]

The first B09/A01 cofactor phase at fixed source has the form
\[
\lambda
=
\frac{Q(d_m)}{Q(c)}
-
\frac qj
\]
up to the same fixed orientation convention as the current operator.

By (8),
\[
\boxed{
\lambda(c,d_m)=\lambda(c,d_{-m}).
}
\tag{9}
\]

C01's explicit fixture further shows that the full quotient holonomy
\(\nu=\lambda/\mu\) can also be reflection-blind on the live clean support,
although that stronger statement is fixture-dependent rather than a universal
parity identity for \(\mu\).

---

## 6. The second B04 voltage is midpoint-odd

C01 gives the normalized second additive edge voltage
\[
\boxed{
E_2(c,d_m)
=
\frac{
jq\bigl((x+y)-2m\bigr)
}{
(j-q)^3
}
}
\tag{10}
\]
up to one fixed nonzero scalar on a fixed exact-level branch.

Therefore
\[
\boxed{
E_2(c,d_m)-E_2(c,d_{-m})
=
-\frac{4mjq}{(j-q)^3}.
}
\tag{11}
\]

On the clean chart
\[
mjq(j-q)\ne0,
\]
the two reflected sheets have different second voltage.

So the m=5 coordinate detects exactly the reflection bit invisible to
(2), (4), (6), and (9).

---

## 7. Literal graph voltage is also midpoint-odd

C04's physical graph voltage is
\[
W_{\rm gr}(c,d_m)
=
\frac{
\left(m+\frac q2-x\right)
\bigl(G(c)-G(d_m)\bigr)
}{
j-q
}.
\tag{12}
\]

At fixed \(c,t,q\),
\[
W_{\rm gr}(c,d_m)
=
\frac{t}{j-q}
\left(m+\frac q2-x\right).
\tag{13}
\]

Hence
\[
\boxed{
W_{\rm gr}(c,d_m)-W_{\rm gr}(c,d_{-m})
=
\frac{2mt}{j-q}.
}
\tag{14}
\]

On the live nonzero chart this is nonzero.

Thus \(W_{\rm gr}\) is a genuine already-physical label that sees the same
missing midpoint sheet as \(E_2\), though it is **not** equal to \(E_2\) and
is not the existing first B04 voltage.

---

## 8. Exact C01 fixture

Use C01's clean fixture
\[
P(X)=X^3+X,
\qquad
p=47,
\]
with source
\[
c=(0,1)
\]
and reflected targets
\[
d_+=(2,13),
\qquad
d_-=(34,45)=(-13,-2).
\]

Both targets have the same oriented gap and opposite midpoints.

Directly:
\[
\Phi(c)=3,
\qquad
\boxed{
\Phi(d_+)=\Phi(d_-)=2
}
\pmod{47}.
\tag{15}
\]

C01 already verifies
\[
t(d_+)=t(d_-),
\quad
\zeta(d_+)=\zeta(d_-),
\quad
\nu(d_+)=\nu(d_-),
\]
while
\[
E_2(d_+)\ne E_2(d_-).
\]

For the literal graph voltage,
\[
\boxed{
W_{\rm gr}(c,d_+)=26,
\qquad
W_{\rm gr}(c,d_-)=19
}
\pmod{47}.
\tag{16}
\]

So the native pair potential does not repair the reflection ambiguity, while
the literal graph voltage does.

---

## 9. Consequence for the current m=5 successor

A repair of the m=5 operator placement cannot simply say:

> retain the A01 native pair potential on the crossed port.

That label is reflection-even.

The viable options are now more precise:

1. use a **genuinely two-port** native product/cross-state whose other factor
   changes and prove it separates the reflection sheet;
2. use \(W_{\rm gr}\) as a deterministic conflict colour in the
   common-boundary theta/cycle extraction;
3. on a branch where the literal graph-voltage partition is already legally
   retained by checkpoint 47, combine checkpoint 53 with the native product;
4. classify/pay the reflection family directly.

Do not introduce a new Fourier projector merely because \(W_{\rm gr}\) sees
the sheet.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
