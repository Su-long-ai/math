# C02 checkpoint 44 — exact multilevel voltage projector uses the crossed level; weighted voltage fibres are quadratic

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED scope correction + exact weighted-voltage fibre theorem. Scalar eighth remains open.

The recently integrated shared-character/voltage fourth-trace theorem uses the
shape coordinate
\[
v(c,d)=\frac{q}{j-q}.
\]
That is the correct B04 **shape coefficient**, but checkpoint 21's genuine
multilevel all-unity voltage is level-weighted:
\[
t(c,d)\frac{q}{j-q}.
\]

Therefore the unweighted \(v\)-Fourier average is not automatically an
existing B04 projector on a genuine crossed multi-level family.

This checkpoint gives the exact physical coordinate and proves that it has
stronger local fibres than the unweighted coordinate.

## 1. Source/target chord notation

Let
\[
c=(x,y),\qquad j=x-y\ne0,
\]
and
\[
d=(z,w),\qquad q=z-w\ne0.
\]
Write the exact oriented chord scores
\[
G(c)=P(x)-P(y),
\qquad
G(d)=P(z)-P(w).
\]

Use the native B04 edge
\[
(D,C,A,B)=(w,z,x,y).
\]
Then
\[
r=C-D=q,
\qquad
j_{\rm B04}=A-B=j,
\qquad
h=j-q.
\]
Its exact B04 level is
\[
\boxed{
t(c,d)=G(c)-G(d).
}
\tag{1}
\]

Checkpoint 21 therefore attaches the exact local multilevel voltage
contribution
\[
\boxed{
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)\frac{q}{j-q}.
}
\tag{2}
\]

The unweighted shape coordinate
\[
v(c,d)=q/(j-q)
\]
is recovered only when the relevant edge levels are common up to one global
nonzero scalar.

## 2. Two fixed source chords

Fix
\[
c_i=(x_i,y_i),
\qquad
j_i=x_i-y_i,
\qquad
g_i=G(c_i),
\qquad i=1,2.
\]

For one target \(d\), define the true source-difference voltage
\[
\boxed{
\mathcal W_{12}(d)
=
\mathcal W(c_1,d)-\mathcal W(c_2,d).
}
\tag{3}
\]

Let
\[
g_d=G(d).
\]
A direct common-denominator calculation gives
\[
\boxed{
\mathcal W_{12}(d)
=
\frac{
q\left[
g_1j_2-g_2j_1
+q(g_2-g_1)
+(j_1-j_2)g_d
\right]
}{
(j_1-q)(j_2-q)
}.
}
\tag{4}
\]

This is the exact coordinate which appears if a genuine B04 voltage
projector is inserted before the endpoint fourth trace.

## 3. Fixed target gap and fixed weighted voltage have fibre at most two

Assume first
\[
j_1\ne j_2.
\tag{5}
\]

Fix a live target gap
\[
q\ne0,j_1,j_2
\]
and a prescribed voltage value
\[
\mathcal W_{12}(d)=W_0.
\]

Equation (4) solves **linearly** for the exact target chord score:
\[
\boxed{
g_d
=
\frac{
W_0(j_1-q)(j_2-q)/q
-(g_1j_2-g_2j_1)
-q(g_2-g_1)
}{
j_1-j_2
}.
}
\tag{6}
\]

Thus \(q\) and \(W_0\) fix \(g_d\) exactly.

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
write
\[
w=z-q.
\]
Then
\[
\frac{g_d}{q}
=
P_\kappa[z,w]
=
3z^2-3qz+q^2+\kappa.
\tag{7}
\]

Hence (7) is a genuine quadratic equation in \(z\). Therefore
\[
\boxed{
\#\{d:
z-w=q,\ \mathcal W_{12}(d)=W_0\}
\le2.
}
\tag{8}
\]

This is a geometric bound over the algebraic closure. Physical/root-set
restrictions only thin it.

## 4. Equal source gaps become easier, not harder

Now suppose
\[
j_1=j_2=j.
\tag{9}
\]

Equation (4) collapses to
\[
\boxed{
\mathcal W_{12}(d)
=
(g_1-g_2)\frac{q}{j-q}.
}
\tag{10}
\]

If
\[
g_1\ne g_2,
\]
the map
\[
q\longmapsto \frac{q}{j-q}
\]
is injective on the live chart. Hence
\[
\boxed{
\mathcal W_{12}(d_1)=\mathcal W_{12}(d_2)
\Longrightarrow
q_1=q_2.
}
\tag{11}
\]

So the genuine level-weighted voltage removes the equal-source-gap gauge
which was present for the unweighted coordinate.

If \(j_1=j_2\) and \(g_1=g_2\), the two source chords lie in one fixed
gap/score cell. On the retained monotone tail this cell is bounded; without
monotonicity the cubic fixed-gap equation is quadratic in the basepoint, so
it still contains only \(O(1)\) oriented source chords.

Thus there is no large equal-gap/equal-score source family.

## 5. Exact fourth-trace voltage equation

For a fourth-trace rectangle
\[
(c_1,c_2;d_1,d_2),
\]
a genuine Fourier projector in the **multilevel B04 voltage** imposes
\[
\boxed{
\mathcal W_{12}(d_1)
=
\mathcal W_{12}(d_2).
}
\tag{12}
\]

This is the correct replacement for the unweighted equation
\[
v_1(q_1)-v_2(q_1)
=
v_1(q_2)-v_2(q_2).
\]

When \(j_1=j_2\), (12) forces \(q_1=q_2\) by Section 4.

When \(j_1\ne j_2\), fixing \(q_2\) and the left-hand value leaves at most two
target chords \(d_2\) by Section 3.

The remaining problem is therefore only to control the number of possible
target gaps \(q_2\) after the physical single-character holonomy is imposed.

## 6. Algebraic degree of one weighted-voltage level

For fixed sources and fixed \(W_0\), clear denominators in (4):
\[
\boxed{
\begin{aligned}
V_{W_0}(z,w)
={}&
q\left[
g_1j_2-g_2j_1
+q(g_2-g_1)
+(j_1-j_2)(P(z)-P(w))
\right]\\
&-
W_0(j_1-q)(j_2-q),
\qquad q=z-w.
\end{aligned}
}
\tag{13}
\]

For cubic \(P\),
\[
\boxed{\deg V_{W_0}\le4.}
\tag{14}
\]

Thus the true joint fourth-trace fibre is the intersection of:
- the single-character holonomy curve \(H_C(z,w)=0\), degree at most 8;
- the weighted-voltage curve \(V_{W_0}(z,w)=0\), degree at most 4.

If these two curves have no common component, Bézout gives
\[
\boxed{
\#d_2\le32
}
\tag{15}
\]
for fixed \(c_1\ne c_2,d_1\).

This would be strictly stronger than the \(O(n)\) Cartesian holonomy fibre.

## 7. Precise projector audit

Checkpoint 21 proves that the B04 multilevel path voltage is
\[
\sum_e
\varepsilon_e\,t_e\,\frac{r_e}{h_e}.
\]

Therefore a Fourier average in the unweighted shape coordinate
\[
r_e/h_e
\]
is a genuine existing projector only in a sector where all selected
\(t_e\)'s are equal up to one common invertible scalar.

On a general crossed B09 family the exact levels vary. A single change of
Fourier variable
\[
\xi\mapsto u\xi
\]
can normalize one common coefficient \(u\), but cannot simultaneously erase
several different edge levels.

Hence:

\[
\boxed{
\text{the unweighted shared-character/voltage fourth trace cannot be
inserted globally merely by citing multilevel B04 voltage.}
}
\tag{16}
\]

Its weighted trace bound remains a valid abstract theorem. To use B04 as the
source of the Fourier projector on a genuine multi-level family, one must
replace its voltage coordinate by (2)--(4), or first prove an equal-level
reduction.

## 8. Successor

The correct next algebraic target is now exact and small:

> For every pair of distinct live source chords \(c_1,c_2\), prove that the
> degree-\(\le8\) physical single-character holonomy level curve
> \[
> H_C(z,w)=0
> \]
> and the degree-\(\le4\) genuine weighted-voltage level curve
> \[
> V_{W_0}(z,w)=0
> \]
> have no common live component, except for an explicitly paid source
> resonance.

A universal no-common-component theorem would give the constant joint fibre
(15) and validate a **genuine multilevel** shared-character/voltage fourth
trace without inventing an auxiliary unweighted Fourier average.

No scalar-eighth closure is claimed.
