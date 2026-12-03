# C01 checkpoint — pole-chain reduction of the fixed-H native TT* rank-drop source-pair locus

**Status: PROVED algebraic reduction of the generic fixed-H TT* exceptional locus. Scalar eighth remains OPEN only on an explicit small gap-alignment menu plus the already-paid same-potential lane.**

The generic fixed-graph-voltage native TT* theorem proves target-scale Schatten-fourth control whenever, for two fixed source conditional records \(q,q'\), the target map
\[
d\longmapsto
\left(
H_q(d),\ H_{q'}(d),\ \frac{w_q(d)}{w_{q'}(d)}
\right)
\]
has rank three.

Exhaustive exact Jacobian stress over all clean source pairs for \(p=7\) and \(p=11\) found that every identically rank-drop pair has the same ordered natural potential.  This checkpoint proves a substantial part of that classification algebraically.

Write source records in midpoint-gap coordinates:
\[
q=(m,j;n,s),
\qquad
q'=(m',j';n',s').
\]
The two chord score rows are
\[
G(j,m)=G(s,n)=g,
\]
\[
G(j',m')=G(s',n')=g',
\]
where
\[
G(r,u)=r\left(3u^2+\frac{r^2}{4}+\kappa\right).
\]

For a target record
\[
d=(u,r;v,t)
\]
with
\[
G(r,u)=G(t,v)=h,
\]
the literal graph voltage relative to \(q\) has the exact form
\[
\boxed{
H_q(d)
=
(g-h)
\left(
\frac{u-m}{j-r}
-
\frac{v-n}{s-t}
\right).
}
\tag{1}
\]

The native product ratio is
\[
R_{q,q'}(d)
=
\frac{
(A_d-A_q)(B_d-B_q)
}{
(A_d-A_{q'})(B_d-B_{q'})
}.
\tag{2}
\]

Assume the ordered source potentials differ:
\[
(A_q,B_q)\ne(A_{q'},B_{q'}).
\tag{3}
\]

Then the following sufficient condition gives rank three:
\[
\boxed{
j'\ne j
\quad\text{and}\quad
s'\ne-j.
}
\tag{4}
\]

By the symmetric second-chord argument, rank three also follows from
\[
\boxed{
s'\ne s
\quad\text{and}\quad
j'\ne-s.
}
\tag{5}
\]

Consequently every rank-drop pair satisfying (3) must lie in the explicit gap menu
\[
\boxed{
(j'=j\ \text{or}\ s'=-j)
\quad\text{and}\quad
(s'=s\ \text{or}\ j'=-s).
}
\tag{6}
\]

Thus outside same-potential, the full algebraic exceptional locus is reduced to:
- the same oriented gap pair;
- or a source record with opposite gaps, together with one shared corresponding gap;
- or the negative-reversed gap pair.

No diffuse source-pair rank-drop remains.

---

## 1. Exact graph-voltage formula

For a source chord with midpoint \(m\), gap \(j\),
\[
x=m+\frac j2,\qquad y=m-\frac j2.
\]

For a target chord with midpoint \(u\), gap \(r\),
\[
a=u+\frac r2,\qquad b=u-\frac r2.
\]

The crossed graph voltage on this port is
\[
W_{\rm gr}
=
(a-x)\frac{g-h}{j-r}.
\]

But
\[
a-x
=
(u-m)-\frac{j-r}{2},
\]
hence
\[
W_{\rm gr}
=
(g-h)
\left(
\frac{u-m}{j-r}-\frac12
\right).
\]

Subtract the two port voltages.  The \(-1/2\) terms cancel, proving (1).

This form makes the source-gap polar divisors completely explicit.

---

## 2. The native ratio is nonconstant on a clean fixed-gap target curve

Fix nonzero target gaps
\[
r=\alpha,\qquad t=\beta.
\]

The target row equation is
\[
G(\alpha,u)=G(\beta,v).
\tag{7}
\]

The target natural potentials are
\[
A_d
=
3\left[
\left(u+\frac\alpha2\right)^2
+
\left(v-\frac\beta2\right)^2
\right],
\]
\[
B_d
=
3\left[
\left(u-\frac\alpha2\right)^2
+
\left(v+\frac\beta2\right)^2
\right].
\tag{8}
\]

If
\[
\alpha+\beta\ne0,
\tag{9}
\]
then on every clean non-diagonal component of (7), the image
\[
(A_d,B_d)
\]
is not contained in an affine line.

Indeed
\[
A_d+B_d
=
6(u^2+v^2)
+
\frac32(\alpha^2+\beta^2),
\tag{10}
\]
while
\[
A_d-B_d
=
6(\alpha u-\beta v).
\tag{11}
\]

Equation (7) gives
\[
\alpha u^2-\beta v^2=\text{constant}.
\]
Under (9), (10) has a genuine quadratic variation.  Equation (11) is linear in \(u,v\).  On the clean component they cannot satisfy one fixed affine relation.  The only linear target component on which (11) vanishes identically is the repeated-chord diagonal, already deleted from the endpoint-disjoint support.

Now suppose the ratio (2) were constant on this curve.  At infinity numerator and denominator have the same leading \(A_dB_d\) term, so the constant must be \(1\).  Hence
\[
(A_d-A_q)(B_d-B_q)
=
(A_d-A_{q'})(B_d-B_{q'}).
\]
After cancellation this is an affine linear relation in \((A_d,B_d)\):
\[
A_d(B_{q'}-B_q)
+
B_d(A_{q'}-A_q)
+
A_qB_q-A_{q'}B_{q'}
=
0.
\tag{12}
\]

Because the image is not contained in a line, all coefficients in (12) vanish.  Therefore
\[
A_q=A_{q'},
\qquad
B_q=B_{q'},
\]
contradicting (3).

Thus under (3) and (9),
\[
\boxed{
R_{q,q'}\text{ is nonconstant on the fixed-gap target curve.}
}
\tag{13}
\]

---

## 3. First valuation: make H_q transcendental over (H_q',R)

Assume (4):
\[
j'\ne j,\qquad s'\ne-j.
\]

On the target threefold, take the divisor
\[
D_1:\ r=j.
\]

From (1), \(H_q\) has a genuine simple pole on \(D_1\): its polar numerator is
\[
(g-G(j,u))(u-m),
\]
which is not identically zero.

Since
\[
j'\ne j,
\]
\(H_{q'}\) is finite generically on \(D_1\).

The ratio \(R\) is also finite and nonzero generically there.

Inside \(D_1\), take the divisor
\[
D_2:\ t=s'.
\]

Now \(H_{q'}\) has a genuine simple pole on \(D_2\), because its second-port term contains
\[
\frac{(g'-G(s',v))(v-n')}{s'-t}.
\]

On the intersection
\[
r=j,\qquad t=s',
\]
the fixed target gaps are
\[
(\alpha,\beta)=(j,s').
\]

By the second condition in (4),
\[
j+s'\ne0.
\]

Hence (13) applies:
\[
R|_{D_2}
\]
is nonconstant.

Therefore the divisorial valuation of \(D_2\) on the function field of \(D_1\) is trivial on
\[
\mathbf k(R)
\]
but negative on \(H_{q'}\).

An element algebraic over a trivially valued base field cannot acquire a nonzero divisorial value.  Thus
\[
\boxed{
H_{q'}\text{ is transcendental over }\mathbf k(R)
}
\tag{14}
\]
on \(D_1\).

Equivalently,
\[
(H_{q'},R)
\]
has rank two on \(D_1\).

Return to the outer divisor \(D_1\).  Its valuation is therefore trivial on
\[
\mathbf k(H_{q'},R),
\]
while
\[
v_{D_1}(H_q)<0.
\]

The same valuation argument gives
\[
\boxed{
H_q\text{ is transcendental over }\mathbf k(H_{q'},R).
}
\tag{15}
\]

Thus
\[
\boxed{
\operatorname{trdeg}
\mathbf k(H_q,H_{q'},R)=3.
}
\tag{16}
\]

This proves rank three under (4).

---

## 4. Symmetric second-port criterion

Repeat the same argument with the source ports swapped.

Use the outer divisor
\[
t=s
\]
for \(H_q\), then inside it the \(q'\) first-port divisor
\[
r=j'.
\]

The fixed-gap intersection is
\[
(r,t)=(j',s).
\]

If
\[
s'\ne s
\]
then \(H_{q'}\) is finite on the first divisor until the nested \(r=j'\) pole; and if
\[
j'+s\ne0,
\]
the ratio \(R\) is nonconstant on the intersection by (13).

Hence (5) implies rank three.

---

## 5. Explicit exceptional gap menu

If rank drops while potentials differ, both sufficient criteria must fail.

Failure of (4) is
\[
j'=j
\quad\text{or}\quad
s'=-j.
\]

Failure of (5) is
\[
s'=s
\quad\text{or}\quad
j'=-s.
\]

Therefore every remaining source pair satisfies (6):
\[
(j'=j\ \text{or}\ s'=-j)
\ \land\
(s'=s\ \text{or}\ j'=-s).
\]

This leaves only the four algebraic combinations:

1. \(j'=j,\ s'=s\): same oriented gap pair;
2. \(j'=j,\ j'=-s\): the first source has opposite gaps and \(q'\) shares its first gap;
3. \(s'=-j,\ s'=s\): the first source has opposite gaps and \(q'\) shares its second gap;
4. \(s'=-j,\ j'=-s\): negative-reversed gap pair.

All are codimension-one/two source alignments, not a diffuse six-dimensional rank-drop family.

---

## 6. Exact finite-field stress

A separate exact Jacobian regression was run over:
- every clean conditional record pair in \(\mathbf F_7\);
- every clean conditional record pair in \(\mathbf F_{11}\).

For each source pair, the Jacobian determinant of
\[
(H_q,H_{q'},R)
\]
on the target conditional-record tangent space was evaluated over every clean target chart point.

Results:
- \(p=7\): every identically rank-drop source pair had
  \[
  (A_q,B_q)=(A_{q'},B_{q'});
  \]
- \(p=11\): same result, with no additional gap-alignment exception.

So the explicit menu (6) is likely still reducible to the already-paid same-potential lane after using the source row equations.  That final algebraic reduction is the exact next task.

---

## 7. Next task

On each of the four gap-alignment cases in Section 5, impose the two source conditional-row equations and prove one of:

1. the ordered natural potentials are equal, hence the branch is already paid by the same-potential/off-phase theorem; or
2. the source pair lies on a previously paid reflection/equal-gap/harmonic-row lane; or
3. isolate a genuinely new low-dimensional source relation and bound its weighted TT* mass directly.

No further generic fixed-H source-synthesis work is needed.

No global STATUS.md or HANDOFF.md edit is made.
