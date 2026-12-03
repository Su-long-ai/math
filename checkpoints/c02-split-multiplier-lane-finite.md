# C02 checkpoint 41 — split multiplier lane P=S^2 is also absolute finite

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED. Together with checkpoint 40 this closes the good-reduction norm/split lanes in the cube-twist trichotomy. Scalar eighth remains open.

Checkpoint 40 closes every prescribed multiplier-product lane
\[
P_{\rm mult}=P_0.
\]

The remaining inert-prime twist alternatives contain the split condition
\[
P=S^2
\]
for the monic B04 multiplier quadratic
\[
q(z)=z^2-Sz+P.
\]

This checkpoint proves the analogous absolute fibre theorem:
\[
\boxed{
(h,t,\Omega)\text{ fixed and }P=S^2
\Longrightarrow
O(1)\text{ physical B04 edges}
}
\tag{1}
\]
on the live good-reduction chart.

A crude uniform bound is \(60\).

Therefore the split alternatives in
c02-inert-prime-cube-twist-trichotomy.md are no longer broad direction
families.  Their extra root-evaluation conditions only thin an already
constant fibre.

## 1. Reuse the Hadamard coordinates

Use checkpoint 40:
\[
h=A-B-C+D,
\]
\[
u=A+B-C-D,
\]
\[
v=A-B+C-D,
\]
\[
w=A+B+C+D.
\]

Then
\[
j=A-B=\frac{v+h}{2},
\qquad
r=C-D=\frac{v-h}{2},
\]
and
\[
\alpha=\frac{v+h}{v-h},
\qquad
L=\frac{u-h}{v-h}.
\tag{2}
\]

The live chart has
\[
h\ne0,\qquad
v\ne\pm h,\qquad
v\ne0.
\tag{3}
\]

For fixed \((h,t,\Omega)\), every physical edge projects to the even sextic
\[
F_{h,t,\Omega}(u,v)=0
\]
from checkpoint 40:
\[
\begin{aligned}
F={}&
3hu^2v^2
\bigl(h^2+16\kappa+3u^2+v^2\bigr)\\
&+h\bigl(4(t-\Omega)-hv^2\bigr)^2\\
&-24(t+\Omega)u^2v^2.
\end{aligned}
\tag{4}
\]
It satisfies
\[
F(-u,v)=F(u,v)=F(u,-v),
\qquad
\deg F=6.
\tag{5}
\]

## 2. Trace and product of the B04 multiplier quadratic

Write
\[
A_1=2\alpha L+\alpha^2-1,
\]
\[
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
On \(A_2\ne0\),
\[
S=2-\frac{3A_1}{A_2},
\tag{6}
\]
\[
P=1-\frac{3A_1}{A_2}
+\frac{3(\alpha-1)}{A_2}.
\tag{7}
\]

Introduce the cleared Hadamard polynomials
\[
D_3
=
(u+v)^3-(u-h)^3-(v-h)^3,
\tag{8}
\]
\[
N_3
=
(u+h)^3-(u-v)^3-(v-h)^3,
\tag{9}
\]
and
\[
A_{1,\rm bar}
=
(u+v)^2-(u-h)^2-(v-h)^2.
\tag{10}
\]

Then
\[
A_2=\frac{D_3}{(v-h)^3},
\]
\[
P=\frac{N_3}{D_3},
\tag{11}
\]
and
\[
S=
\frac{
2D_3-3(v-h)A_{1,\rm bar}
}{D_3}.
\tag{12}
\]

Therefore \(P=S^2\) is
\[
N_3D_3-
\left(
2D_3-3(v-h)A_{1,\rm bar}
\right)^2
=0.
\tag{13}
\]

## 3. The split equation factors into one zero-gap line and one quintic

A direct expansion gives
\[
\boxed{
N_3D_3-
\left(
2D_3-3(v-h)A_{1,\rm bar}
\right)^2
=
-3(h+v)Q_h(u,v),
}
\tag{14}
\]
where
\[
\boxed{
\begin{aligned}
Q_h(u,v)
={}&
-4h^4v
-9h^3u^2
+9h^3v^2\\
&+27h^2u^2v
-3h^2v^3\\
&+9hu^4
-9hu^2v^2\\
&+9u^4v
+3u^2v^3.
\end{aligned}
}
\tag{15}
\]

The factor
\[
h+v=0
\]
is exactly
\[
j=\frac{v+h}{2}=0,
\]
the zero companion-gap lane already excluded in (3).

Thus the live split curve is
\[
\boxed{Q_h(u,v)=0.}
\tag{16}
\]

It has total degree five and is even in \(u\).

## 4. Scale h to one and view Q as a biquadratic in u

Since \(h\ne0\), put
\[
x=u/h,\qquad y=v/h.
\]
Up to the nonzero factor \(h^5\), the split quintic becomes
\[
\boxed{
Q(x,y)
=
9(y+1)x^4
+
3(y^3-3y^2+9y-3)x^2
-
y(3y^2-9y+4).
}
\tag{17}
\]

Regard this as a quadratic polynomial in
\[
X=x^2:
\]
\[
A(y)X^2+B(y)X+C(y),
\tag{18}
\]
with
\[
A(y)=9(y+1),
\]
\[
B(y)=3(y^3-3y^2+9y-3),
\]
\[
C(y)=-y(3y^2-9y+4).
\]

## 5. Absolute irreducibility of the split quintic

Work over the algebraic closure of the constant field.

An even quartic in \(x\),
\[
A x^4+B x^2+C,
\]
can factor over the rational function field in \(y\) only in one of two
ways:

1. into factors even in \(x\), which requires the quadratic discriminant
   \[
   B^2-4AC
   \]
   to be a square in the function field;
2. into a conjugate pair with nonzero odd \(x\)-terms, which requires
   \[
   C/A
   \]
   to be a square in the function field.

For (18),
\[
\boxed{
B^2-4AC
=
9(y-1)^2
\bigl(
y^4-4y^3+30y^2-20y+9
\bigr).
}
\tag{19}
\]

The monic quartic factor is not a square polynomial.
Indeed, if
\[
y^4-4y^3+30y^2-20y+9
=
(y^2+ay+b)^2,
\]
then
\[
a=-2,\qquad b=13
\]
from the \(y^3,y^2\) coefficients, but the \(y\)-coefficient would be
\[
2ab=-52\ne-20
\]
in every characteristic different from \(2\).

Hence (19) is not a square in the rational function field.

Also
\[
\boxed{
\frac{C(y)}{A(y)}
=
-\frac{
y(3y^2-9y+4)
}{
9(y+1)
}.
}
\tag{20}
\]
It has a simple zero at \(y=0\) and a simple pole at \(y=-1\); the numerator
at \(y=-1\) equals \(16\), nonzero outside characteristic \(2\).
Therefore (20) is not a square either.

So the quartic in \(x\) is irreducible over
\[
\overline K(y).
\]
By Gauss's lemma,
\[
\boxed{
Q(x,y)
\text{ is absolutely irreducible in }
\overline K[x,y].
}
\tag{21}
\]

This proof is valid in every characteristic different from \(2,3\).

## 6. The split quintic cannot divide the physical sextic

The physical sextic \(F\) is even in \(v\), hence after scaling it is even
in \(y\).

The split quintic \(Q(x,y)\) is not associate to its reflection
\[
Q(x,-y).
\]
For example the \(x^4\)-coefficients are respectively
\[
9(y+1),\qquad 9(1-y),
\]
which are not constant multiples outside characteristic \(2\).

Suppose \(Q(x,y)\) were a component of the physical sextic.
Then evenness of \(F\) would force the distinct irreducible quintic
\[
Q(x,-y)
\]
to be a component as well.

Their product has degree \(10\), contradicting
\[
\deg F=6.
\]

Therefore
\[
\boxed{
\gcd(F,Q_h)=1
}
\tag{22}
\]
on the live chart for every fixed \((h,t,\Omega)\).

## 7. Absolute physical fibre bound

By Bézout,
\[
\boxed{
\#\{(u,v):F=Q_h=0\}
\le6\cdot5=30
}
\tag{23}
\]
over the algebraic closure, counting multiplicity.

For one such \((u,v)\):
- if \(uv\ne0\), equation
  \[
  4(t-\Omega)=v(hv+3uw)
  \]
  fixes \(w\) uniquely;
- if \(u=0\), equation (12) of checkpoint 40 is a genuine quadratic in
  \(w\), so there are at most two values;
- \(v=0\) is the removed reflection direction.

The inverse Hadamard transform fixes the four roots.

Thus
\[
\boxed{
\#\{e:
(h,t,\Omega)\text{ fixed},\ P=S^2\}
\le60.
}
\tag{24}
\]

The constant is not optimized.

## 8. Consequence for every split cube-twist alternative

The inert-prime trichotomy produces split branches such as
\[
P_a=S_a^2,
\qquad
q_b(-S_a)=0.
\]

Equation (24) already bounds the edge carrying
\[
P_a=S_a^2
\]
by an absolute constant once its physical
\[
(h_a,t_a,\Omega_a)
\]
colors are fixed.

The companion root-evaluation condition
\[
q_b(-S_a)=0
\]
only deletes possibilities.

The same applies to the reciprocal split branches and to the split
quadratic orbit factors in the fourth cube-product exception.

Therefore all good-reduction **norm and split** lanes from the
inert-prime cube-twist trichotomy are constant-local-multiplicity after the
existing physical/rainbow colors are retained.

## 9. Updated prefix frontier

Combining checkpoints 40 and 41:

- \(P_i=P_j\): closed at \(O(1)\);
- \(P_iP_j=1\): closed at \(O(1)\);
- \(P_i=S_i^2\): closed at \(O(1)\);
- companion root-evaluation conditions: only thinner;
- zero-gap factors: already deleted;
- purely vertical tracker factors: already closed.

The only cube-product prefix pieces not covered by these good-reduction
arguments are the explicit **bad-reduction cells**
where the multiplier quadratic drops degree or a shape denominator is not
a p-unit.

Thus the next highest-value task is no longer direction summation on the
generic cube-twist branches. It is to enumerate the bad-reduction equations
(\(A_2=0\), denominator/p-unit failures) and match them against the
previously paid identity/reflection/moving-exceptional B03 sectors.

No scalar-eighth closure is claimed.
