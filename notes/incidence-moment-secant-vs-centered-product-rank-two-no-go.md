# Moment secant and the A02 centered product are generically independent

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved characteristic-zero rank-two obstruction to an automatic squareclass splice. The unrestricted scalar eighth remains **OPEN**.

The incidence branch now has two genuine higher-order tools:

1. the exact moment-secant squareclass colouring, with rooted squareclass codegree \(M^{o(1)}\);
2. the heavy-strip exact switching-centered code
   \[
   (\tau,W_\square),\qquad
   W_\square=-\Delta A\,\Delta B.
   \]

A tempting shortcut is to hope that the broad \(W_\square\)-code automatically predicts the exact moment secant, or at least its rational squareclass. That would feed the heavy strips directly into the rooted squareclass wedge theorem.

This note proves that no such universal algebraic transfer exists.

After one true source record is fixed, the map
\[
\text{target record at the same exact scalar level}
\longmapsto
(\text{moment secant},W_\square)
\]
has generic rank two. In particular its image is Zariski dense in a plane. There is no nonzero bounded-degree relation
\[
F(\sigma,W_\square)=0
\]
forced by the common exact scalar level alone.

Therefore a legal squareclass splice still needs genuinely additional multi-record information: a third-record determinant, a same-prime exactification, a hollow-\(K_4\) relation, or another physical selector. Broad centered-product support by itself does not create the required rooted secant-colour collision.

## 1. Pair-sum/product coordinates on one target record

Work with
\[
f(X)=X^3+\kappa X.
\]

Fix one true source record \(E\) at exact nonzero scalar level \(t\). Write its moment coordinates as
\[
d_0,\qquad Q_0,\qquad
\rho_0=\frac{Q_0}{d_0},
\]
and its upper/lower potential coordinates as
\[
A_0,\qquad B_0.
\]

Let the moving target record \(F\) have upper pair sum/product
\[
r=x+w,\qquad m=xw
\]
and lower pair sum/product
\[
s=y+z,\qquad n=yz.
\]

The two binary cubic scores are
\[
T(r,m)=r^3-3rm+\kappa r,
\]
\[
T(s,n)=s^3-3sn+\kappa s.
\]

The same-level condition is
\[
T(r,m)-T(s,n)=t.
\tag{1}
\]

On the live chart
\[
s\ne0,
\]
equation (1) solves linearly for the lower product:
\[
\boxed{
n
=
\frac{
s^3+\kappa s-r^3+3rm-\kappa r+t
}{3s}.
}
\tag{2}
\]

Thus \((r,s,m)\) are rational coordinates on a dense open subset of the target fixed-level threefold.

## 2. Target moment ratio is linear in \(m\)

The target ordinary and quadratic defects are
\[
d=r-s,
\tag{3}
\]
\[
Q=(r^2-2m)-(s^2-2n).
\tag{4}
\]

Substitute (2). The coefficient of \(m\) in \(n\) is \(r/s\), hence
\[
Q
=
Q_{\rm base}(r,s)
+
2\left(\frac r s-1\right)m.
\]
Since
\[
\frac r s-1=\frac{r-s}{s}=\frac d s,
\]
we obtain
\[
\boxed{
\rho:=\frac Qd
=
\rho_{\rm base}(r,s)
+
\frac{2m}{s}.
}
\tag{5}
\]

Fix the source record and work away from
\[
d=d_0.
\]
Its exact moment secant is
\[
\boxed{
\sigma(E,F)
=
\frac{\rho_0-\rho}{d_0-d}.
}
\tag{6}
\]

Put
\[
D=d_0-d=d_0-r+s.
\tag{7}
\]
By (5),
\[
\boxed{
\frac{\partial\sigma}{\partial m}
=
-\frac{2}{sD}.
}
\tag{8}
\]

So on every fixed generic \((r,s)\)-slice, the moment secant is an affine-linear coordinate in the target product \(m\).

## 3. The centered switching product is quadratic in \(m\)

The target potentials are
\[
A=3(x^2+w^2)=3(r^2-2m),
\tag{9}
\]
\[
B=3(y^2+z^2)=3(s^2-2n).
\tag{10}
\]

Using (2),
\[
A-A_0
=
A_{\rm base}(r)-6m,
\]
\[
B-B_0
=
B_{\rm base}(r,s)-6\frac r s\,m.
\]

For the ordered pair \((E,F)\), the exact A02 centered product is
\[
\boxed{
W_\square(E,F)
=
-(A-A_0)(B-B_0).
}
\tag{11}
\]

Therefore, as a polynomial in \(m\),
\[
\boxed{
W_\square
=
-\frac{36r}{s}m^2
+
O_{r,s}(m)
+
O_{r,s}(1).
}
\tag{12}
\]

On the live chart \(rs\ne0\), this is genuinely quadratic.

## 4. Rank-two Jacobian

Keep \(s\) fixed and use \((m,r)\) as two local coordinates.

From (8),
\[
\sigma_m
=
-\frac2{sD}.
\tag{13}
\]

The coefficient of \(m\) in \(\sigma\) is
\[
b(r,s)=-\frac2{sD},
\]
so
\[
\boxed{
\partial_r b
=
-\frac2{sD^2}.
}
\tag{14}
\]

Hence
\[
\sigma_r
=
-\frac2{sD^2}m+O_{r,s}(1).
\tag{15}
\]

From (12),
\[
(W_\square)_m
=
-\frac{72r}{s}m+O_{r,s}(1),
\tag{16}
\]
\[
(W_\square)_r
=
-\frac{36}{s}m^2+O_{r,s}(m).
\tag{17}
\]

Thus
\[
J
:=
\det
\frac{\partial(\sigma,W_\square)}
{\partial(m,r)}
=
\sigma_m(W_\square)_r
-
\sigma_r(W_\square)_m.
\]

Its \(m^2\)-coefficient is
\[
\begin{aligned}
\frac{72}{s^2D}
-
\frac{144r}{s^2D^2}
&=
\boxed{
\frac{72(D-2r)}{s^2D^2}
}\\
&=
\boxed{
\frac{72(d_0+s-3r)}{s^2(d_0-r+s)^2}.
}
\end{aligned}
\tag{18}
\]

This rational function is not identically zero.

Consequently
\[
\boxed{
\operatorname{rank}
\frac{\partial(\sigma,W_\square)}
{\partial(r,s,m)}
=2
}
\tag{19}
\]
on a nonempty Zariski-open subset of the true same-level target threefold.

The exceptional hyperplanes/poles in (18) are bounded-degree charts. They do not alter the generic conclusion.

## 5. No universal secant--centered-product curve

Suppose a nonzero polynomial
\[
F(X,Y)\in\overline{\mathbf Q}[X,Y]
\]
depending on the fixed source data vanished for every live same-level target:
\[
F(\sigma(E,F),W_\square(E,F))=0.
\]

Then the image of the rational map
\[
F\longmapsto(\sigma,W_\square)
\]
would lie in a plane curve and have differential rank at most one everywhere on its regular locus.

This contradicts (19).

Therefore
\[
\boxed{
\text{same exact scalar level}
\not\Longrightarrow
\text{a bounded-degree relation between }
\sigma\text{ and }W_\square.
}
\tag{20}
\]

The same conclusion holds after any fixed nondegenerate affine normalization of the cubic.

## 6. Consequence for rational squareclass Haar

For fixed projector labels
\[
\lambda_1,\lambda_2,\lambda_3,
\]
the exact secant colour is
\[
\Xi(\sigma)
=
\left[
\prod_{i=1}^3(\sigma+\lambda_i)
\right]
\in
\mathbf Q^\times/\mathbf Q^{\times2}.
\]

Equation (20) rules out an automatic algebraic factorization
\[
\Xi(\sigma)
=
\mathcal F(W_\square)
\]
or a bounded algebraic menu of secant slopes obtained from \(W_\square\) on the full live same-level family.

A fortiori, broad support of the assigned-\(q\) centered code
\[
(\tau\bmod q,W_\square\bmod q)
\]
does not by itself force two edges from one source row to have equal exact secant squareclass.

The rooted squareclass wedge theorem remains valid and strong, but it still needs a **positive collision supplier**.

## 7. Higher-order square identities are not enough

For three potential points
\[
(A_i,B_i),\qquad i=1,2,3,
\]
put
\[
W_{ij}=-(A_j-A_i)(B_j-B_i).
\]
Then the tautological identity
\[
\boxed{
(W_{13}-W_{12}-W_{23})^2
-
4W_{12}W_{23}
=
\bigl(
(A_2-A_1)(B_3-B_2)
-
(A_3-A_2)(B_2-B_1)
\bigr)^2
}
\tag{21}
\]
shows that the corresponding discriminant is a square.

This is a useful exact check on three-leaf codes, but it is true for arbitrary plane points. It is analogous to the already-audited cycle-parity phenomenon: a squareclass/parity identity alone does not imply a repeated rooted secant colour.

Therefore (21) is **not** a substitute for the missing supplier.

## 8. Correct successor

The incidence line must now produce a genuinely new physical equation involving at least three records.

Viable forms are:

1. two secants sharing one physical source row are forced to have the same exact \(\Xi\)-colour;
2. the pair \((\sigma,W_\square)\) is restricted only after one additional outer/companion code is retained;
3. a same-prime determinant/resultant exactifies a relation between two rooted secants;
4. the hollow-\(K_4\) / \(4\times3\) incidence-grid geometry supplies a shared characteristic-zero carrier before either code is projected away.

Do not use broad \(W_\square\)-support, the triangle square identity (21), or closed-cycle squareclass parity as if they supplied rooted squareclass collisions.

**Main scalar eighth remains OPEN.**
