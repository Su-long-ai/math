# Integrator — generic two-port (voltage, quotient-phase) walk fibre is finite

**Status: PROVED generic algebraic reduction. Scalar eighth remains OPEN.**

The current C04/C08 pair-state bounds leave one factor \(n\): after the two
full center records and one two-port walk are fixed, one companion root on
the opposite walk is still free if one retains only the common graph
boundary and the single B09 quotient character.

The genuine joint C08 spectrum retains one more physical coordinate: the
multi-level B04 voltage.  This note proves that the pair
\[
(\text{walk voltage},\text{walk quotient phase})
\]
does remove that one-dimensional freedom **away from an explicit
bounded-degree alignment locus**.

The point is not another single-edge fibre theorem.  It is a two-edge
sum/product theorem on one physical walk.

---

## 1. One fixed port as a rational label curve

Work with
\[
P_\kappa(X)=X^3+\kappa X
\]
over a good odd prime.

Fix one physical source chord
\[
c=(x,y),\qquad j=x-y\ne0,
\qquad g=P_\kappa(x)-P_\kappa(y)\ne0,
\]
and fix the first endpoint \(a\) of the crossed target chord
\[
d(v)=(a,v).
\]

Put
\[
k=a-v,\qquad
h(v)=P_\kappa(a)-P_\kappa(v).
\]

On the live cross-row/voltage chart the genuine level-weighted B04
coordinate is
\[
\boxed{
\zeta_{c,a}(v)
=
\frac{k(g-h(v))}{j-k}.
}
\tag{1}
\]

For
\[
Q(u,w)=u^2+uw+w^2+\kappa,
\]
the actual one-character quotient phase from the B09 paired phase may be
written
\[
\boxed{
\nu_{c,a}(v)
=
\frac{
\bigl(P_\kappa(a)-P_\kappa(x)\bigr)
\bigl(j^2Q(a,v)-g(a-v)\bigr)
}{
gj\bigl((a-x)Q(v,y)-(v-y)Q(a,x)\bigr)
}.
}
\tag{2}
\]

Thus one fixed source/boundary port gives a rational label curve
\[
\Gamma_{c,a}
=
\overline{
\{(\zeta_{c,a}(v),\nu_{c,a}(v)):v\in\mathbf P^1\}
}
\subset
\mathbf P^1\times\mathbf P^1.
\tag{3}
\]

The live physical restrictions only thin this algebraic curve.

---

## 2. Exact pole structure of the voltage coordinate

Polynomial division in (1) gives
\[
\begin{aligned}
\zeta_{c,a}(v)
={}&
-v^3+jv^2+(aj-j^2-\kappa)v\\
&+
a^3+a^2j-2aj^2+a\kappa-g+j^3+j\kappa\\
&-
\frac{
j(3a^2j-3aj^2-g+j^3+j\kappa)
}{
v-a+j
}.
\end{aligned}
\tag{4}
\]

Hence, unless
\[
\boxed{
\mathcal R(c,a)
:=
3a^2j-3aj^2-g+j^3+j\kappa
=0,
}
\tag{5}
\]
the function \(\zeta_{c,a}\) has exactly:

- one pole of order \(3\) at \(v=\infty\);
- one pole of order \(1\) at
  \[
  v_0=a-j.
  \]

The locus (5) is one explicit bounded-degree exceptional relation.

In particular the degree of \(\zeta\) as a map \(\mathbf P^1\to\mathbf
P^1\) is \(4\) on this chart.

---

## 3. The joint single-port map is generically birational

Equation (2) is a ratio of two quadratics in \(v\).  Away from its ordinary
resultant/leading-coefficient degeneracies,
\[
\deg \nu_{c,a}=2.
\tag{6}
\]

Let
\[
K_{c,a}
=
\mathbf k(\zeta_{c,a},\nu_{c,a})
\subset
\mathbf k(v).
\]
Then
\[
[\mathbf k(v):K_{c,a}]
\mid 4
\quad\text{and}\quad
[\mathbf k(v):K_{c,a}]
\mid 2.
\]
Thus the only possibilities are \(1\) and \(2\).

The degree-\(2\) case is algebraic: it says that \(\zeta\) is fixed by the
nontrivial involution of the separable quadratic extension
\(\mathbf k(v)/\mathbf k(\nu)\).  After clearing denominators this is a
finite list of bounded-degree polynomial identities in
\((x,y,a,\kappa)\).  Denote their common exceptional locus by
\[
\boxed{\mathcal B(c,a)=0.}
\tag{7}
\]

This locus is proper.  One exact witness is
\[
\kappa=1,\qquad c=(1,2),\qquad a=4.
\]
Then
\[
\zeta(v)
=
-\frac{(v-4)(v^3+v-76)}{v-5},
\tag{8}
\]
and
\[
\nu(v)
=
\frac{33(v^2-4v+49)}
{4(3v^2-16v+59)}.
\tag{9}
\]
The two points
\[
v=0,\qquad v=\frac{137}{22}
\]
have the same quotient phase
\[
\nu=\frac{1617}{236},
\]
but
\[
\zeta(0)=\frac{304}{5},
\qquad
\zeta\!\left(\frac{137}{22}\right)
=
-\frac{3318231}{10648}.
\]
Therefore \(\zeta\notin\mathbf k(\nu)\) in this sample, so the degree-\(2\)
condition is not an identity.

Consequently, outside
\[
\mathcal B(c,a)=0,
\]
the normalization of \(\Gamma_{c,a}\) is exactly the physical \(v\)-line.

---

## 4. Two ports and fixed total walk labels

Take two fixed source/boundary ports
\[
(c_1,a_1),\qquad(c_2,a_2),
\]
with source gaps
\[
j_i=x_i-y_i.
\]

Let the oriented two-port walk labels be
\[
Z
=
\epsilon_1\zeta_1(v_1)
+
\epsilon_2\zeta_2(v_2),
\tag{10}
\]
\[
Q
=
\nu_1(v_1)^{\epsilon_1}
\nu_2(v_2)^{\epsilon_2},
\qquad
\epsilon_i\in\{\pm1\}.
\tag{11}
\]

Put
\[
s=-\epsilon_1\epsilon_2\in\{\pm1\}.
\]

Fixing \((Z,Q)\) identifies the second label point from the first by one
automorphism of the label plane:
\[
(\zeta_2,\nu_2)
=
T_{Z,Q}(\zeta_1,\nu_1),
\tag{12}
\]
where the first coordinate has the form
\[
\zeta_2=H+s\zeta_1
\tag{13}
\]
and the second is a fixed multiplicative scaling of either
\(\nu_1\) or \(\nu_1^{-1}\).

Therefore a positive-dimensional fibre of (10)--(11) forces
\[
\boxed{
\Gamma_{c_2,a_2}
=
T_{Z,Q}(\Gamma_{c_1,a_1}).
}
\tag{14}
\]

If both single-port maps are on the birational chart of §3, (14) induces
an automorphism
\[
\phi:\mathbf P^1\to\mathbf P^1
\]
satisfying
\[
\zeta_2(\phi(v))
=
H+s\zeta_1(v).
\tag{15}
\]

---

## 5. Pole comparison forces an explicit affine alignment

Assume additionally
\[
\mathcal R(c_i,a_i)\ne0.
\]

By §2, each \(\zeta_i\) has one order-\(3\) pole at infinity and one
order-\(1\) pole at
\[
v_i^0=a_i-j_i.
\]

Equation (15) therefore forces
\[
\phi(\infty)=\infty,\qquad
\phi(v_1^0)=v_2^0.
\]
Hence
\[
\phi(v)=Av+B
\tag{16}
\]
with
\[
B=v_2^0-A v_1^0.
\tag{17}
\]

Compare the cubic leading terms in (4).  Since
\[
\zeta_i(v)=-v^3+j_i v^2+O(v),
\]
equation (15) gives
\[
\boxed{A^3=s.}
\tag{18}
\]

Compare the \(v^2\)-coefficients.  Using (17) yields
\[
\boxed{
3A a_1-3a_2+4j_2-4A j_1=0.
}
\tag{19}
\]

Thus every positive-dimensional fixed-\((Z,Q)\) walk fibre is contained in
the finite algebraic alignment menu
\[
\boxed{
\prod_{A^3=s}
\left(
3A a_1-3a_2+4j_2-4A j_1
\right)
=0,
}
\tag{20}
\]
or in one of the two single-port exceptional loci
\[
\mathcal R(c_i,a_i)\mathcal B(c_i,a_i)=0.
\]

For the standard physical two-port orientation
(first edge reversed, second edge forward),
\[
\epsilon_1=-1,\qquad\epsilon_2=+1,
\]
so \(s=1\).  Over the retained base field
\(p\equiv11\pmod{12}\), the only base-field cube root of \(1\) is \(1\),
and the visible alignment is
\[
\boxed{
3(a_1-a_2)=4(j_1-j_2).
}
\tag{21}
\]
Equation (20) is the algebraic-closure-safe formulation.

---

## 6. Generic bounded fibre

All functions in (10)--(11) have absolute bounded degree.

Outside
\[
\boxed{
\mathfrak E
=
\{\mathcal R_1\mathcal R_2\mathcal B_1\mathcal B_2=0\}
\cup
\{\text{alignment (20)}\},
}
\tag{22}
\]
the two equations cannot share a positive-dimensional component by
§4--§5.

Bézout therefore gives an absolute algebraic bound
\[
\boxed{
\#\{(v_1,v_2):(Z,Q)\text{ fixed}\}
=O_P(1)
}
\tag{23}
\]
on the generic two-port walk.

At the critical integer lift scale this remains \(M^{o(1)}\).

This is the missing generic strengthening of the current
\(nM^{o(1)}\) pair-state bound: the last free companion root is not generic
once the **genuine voltage and the actual quotient phase are retained
simultaneously**.

---

## 7. What this does and does not close

This theorem does **not** by itself close the scalar eighth.

C04 checkpoint 38 shows that merely replacing its pair-state degree \(n\)
by \(M^{o(1)}\) is not automatically enough under the current signed
normalization ledger.  The gain must be used at the full C08
same-\((\xi,\chi)\) collision moment, where voltage and character are
already legitimate simultaneous coordinates.

The theorem does, however, identify exactly where diagonal-frequency
synchronization can still hide:

1. pole-cancellation loci \(\mathcal R_i=0\);
2. non-birational single-port label curves \(\mathcal B_i=0\);
3. the explicit port-alignment locus (20).

All three are bounded-degree physical conditions.  There is no generic
one-dimensional walk fibre left.

---

## 8. Exact successor

The next global step should split the C08
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}DY_{\xi,\chi}\|_{HS}^4
\]
into:

- the generic walk-pair branch, where (23) supplies subpower
  same-\((Z,Q)\) pair degree;
- the exceptional branch (22).

On the generic branch, redo the pair-state/Schur or entropy bound **inside
the full joint collision moment**, not only inside the one-character trace.

On the exceptional branch, pull (20), \(\mathcal R_i=0\), and
\(\mathcal B_i=0\) back to the original center/boundary roots and charge
them against the existing A05/B03 bounded-degree conflict/hypersurface
palette or prove a direct reciprocal-row bound.

Do not return to another single-edge closing theorem.
