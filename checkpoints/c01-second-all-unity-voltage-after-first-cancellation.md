# C01 checkpoint — equal first B04 voltage exposes a second non-coboundary additive return invariant

**Status: PROVED exact Laurent successor on the fixed nonzero-level hard cell. Scalar eighth remains OPEN.**

The hard-level common-boundary theta already carries B04's all-unity first path voltage
\[
\mathcal V_1(\mathcal P)=\sum_i \varepsilon_i\frac{r_i}{h_i}.
\]
If two common-boundary arms have different \(\mathcal V_1\), their closed return is already nonidentity at the \(W^{-2}\) coefficient. The unresolved branch is therefore the equal-first-voltage branch.

This checkpoint computes the next useful coefficient of the **exact characteristic-zero all-unity branch**. The \(W^{-4}\) term contains no new information: it is a fixed cubic constant times the first voltage and vanishes whenever \(\mathcal V_1\) vanishes. The first genuinely new coefficient is \(W^{-5}\).

On a closed fixed-level return with vanishing first voltage, the \(W^{-5}\) coefficient is again additive over oriented physical edges:
\[
\boxed{
\mathcal V_2(\mathcal C)
=
\sum_{e\in\mathcal C}\varepsilon_e\,
\frac{j_e r_e\,(A_e+B_e-C_e-D_e)}{h_e^3}
}
\]
up to the common nonzero scalar \(-81a^4t^2\).

Moreover, for fixed graph endpoints and fixed exact nonzero level, the one-edge quantity
\[
\frac{jr(A+B-C-D)}{h^3}
\]
is a nonconstant rational function on the irreducible companion cubic, and every prescribed value has at most nine geometric companion lifts.

Thus the equal-\(\mathcal V_1\) theta branch has a genuine second non-coboundary return coordinate. It cannot be dismissed as another copy of the first voltage or a graph coboundary.

---

## 1. Exact all-unity edge correspondence

For
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
use B04's native edge notation
\[
e=(D,C,A,B),
\]
\[
r=C-D,\qquad j=A-B,\qquad h=j-r,
\]
and the shape variables
\[
\alpha=\frac jr,\qquad
L=\frac{B-D}{r}.
\]
Work on the clean chart
\[
rjh\ne0
\]
at one fixed exact nonzero level
\[
P(A)-P(B)-P(C)+P(D)=t\ne0.
\]

Put
\[
W=3aD+b,\qquad
\Delta=W'-W,
\qquad
D_c=3ac-b^2.
\]
B04 checkpoint 09 gives the exact correspondence
\[
A_2\Delta^3
+3A_1W\Delta^2
+3(\alpha-1)(W^2+D_c)\Delta
=27a^2t,
\tag{1}
\]
where
\[
A_1=(L+\alpha)^2-L^2-1
=2\alpha L+\alpha^2-1.
\tag{2}
\]

On the all-unity branch write
\[
\Delta
=cW^{-2}+d_3W^{-3}+d_4W^{-4}+d_5W^{-5}+O(W^{-6}).
\tag{3}
\]

Matching powers in (1) gives successively
\[
\boxed{
c=\frac{9a^2t}{\alpha-1},
}
\tag{4}
\]
\[
\boxed{d_3=0,}
\tag{5}
\]
\[
\boxed{
d_4=-D_c\,c,
}
\tag{6}
\]
and
\[
\boxed{
d_5=-\frac{A_1}{\alpha-1}\,c^2.
}
\tag{7}
\]

Hence one native all-unity edge map has
\[
\boxed{
F_e(W)
=
W+c_eW^{-2}
-D_c c_eW^{-4}
+f_eW^{-5}
+O(W^{-6}),
}
\tag{8}
\]
with
\[
c_e=\frac{9a^2t}{\alpha_e-1},
\qquad
f_e=-\frac{A_{1,e}}{\alpha_e-1}c_e^2.
\tag{9}
\]

Equation (4) is exactly the already-known first B04 voltage:
\[
c_e=9a^2t\,\frac{r_e}{h_e}.
\]

---

## 2. Composition through order \(W^{-5}\)

Let
\[
F_i(W)
=
W+c_iW^{-2}+e_iW^{-4}+f_iW^{-5}+O(W^{-6}).
\]
A direct Laurent substitution gives
\[
F_2\circ F_1(W)
=
W
+(c_1+c_2)W^{-2}
+(e_1+e_2)W^{-4}
+\bigl(f_1+f_2-2c_1c_2\bigr)W^{-5}
+O(W^{-6}).
\tag{10}
\]

For a sequence of native maps,
\[
c_{\rm path}=\sum_i c_i,
\qquad
e_{\rm path}=\sum_i e_i,
\tag{11}
\]
and
\[
f_{\rm path}
=
\sum_i f_i
-2\sum_{i<j}c_ic_j.
\tag{12}
\]

Since every edge has
\[
e_i=-D_c c_i
\]
with the **same** cubic constant \(D_c\),
\[
\boxed{
c_{\rm path}=0
\Longrightarrow
e_{\rm path}=0.
}
\tag{13}
\]
Thus \(W^{-4}\) gives no new invariant after first-voltage cancellation.

If
\[
\sum_i c_i=0,
\]
then
\[
-2\sum_{i<j}c_ic_j=\sum_i c_i^2,
\]
so
\[
\boxed{
f_{\rm path}
=
\sum_i(f_i+c_i^2).
}
\tag{14}
\]

---

## 3. Traversal reversal and the oriented additive formula

If
\[
F(W)=W+cW^{-2}+eW^{-4}+fW^{-5}+O(W^{-6}),
\]
then solving
\[
F^{-1}\circ F=\operatorname{id}
\]
through \(W^{-5}\) gives
\[
\boxed{
F^{-1}(W)
=
W-cW^{-2}-eW^{-4}
+(-f-2c^2)W^{-5}
+O(W^{-6}).
}
\tag{15}
\]

Therefore for an oriented traversal sign
\[
\varepsilon\in\{\pm1\},
\]
the coefficients are
\[
c^{(\varepsilon)}=\varepsilon c,
\qquad
e^{(\varepsilon)}=\varepsilon e,
\tag{16}
\]
and
\[
f^{(\varepsilon)}
=
\varepsilon f-(1-\varepsilon)c^2.
\tag{17}
\]

Now take a closed oriented physical path with
\[
\sum_i\varepsilon_i c_i=0.
\tag{18}
\]
Using (14) with the oriented coefficients,
\[
\begin{aligned}
f_{\rm return}
&=
\sum_i
\left(
f_i^{(\varepsilon_i)}
+
(c_i^{(\varepsilon_i)})^2
\right)\\
&=
\boxed{
\sum_i\varepsilon_i(f_i+c_i^2).
}
\end{aligned}
\tag{19}
\]

Thus the first coefficient surviving after \(\mathcal V_1=0\) is again an **oriented additive edge sum**.

---

## 4. Simplify the second edge voltage

By (2),
\[
A_1
=
(\alpha-1)(\alpha+1)+2\alpha L.
\]
Therefore
\[
1-\frac{A_1}{\alpha-1}
=
-\frac{\alpha(\alpha-1+2L)}{\alpha-1}.
\tag{20}
\]

Since
\[
f+c^2
=
c^2
\left(
1-\frac{A_1}{\alpha-1}
\right),
\]
equations (4),(20) give
\[
\boxed{
f+c^2
=
-81a^4t^2\,
\frac{\alpha(\alpha-1+2L)}
{(\alpha-1)^3}.
}
\tag{21}
\]

Return to physical roots:
\[
\alpha=\frac jr,
\qquad
\alpha-1=\frac hr,
\qquad
L=\frac{B-D}{r}.
\]
Also
\[
h+2(B-D)
=
A+B-C-D.
\]
Hence
\[
\boxed{
\frac{\alpha(\alpha-1+2L)}
{(\alpha-1)^3}
=
\frac{jr(A+B-C-D)}{h^3}.
}
\tag{22}
\]

Define the second exact edge voltage
\[
\boxed{
\vartheta_2(e)
:=
\frac{jr(A+B-C-D)}{h^3}.
}
\tag{23}
\]

Then on every closed fixed-\(t\) return satisfying the first-voltage cancellation
\[
\sum_e\varepsilon_e\frac{r_e}{h_e}=0,
\tag{24}
\]
the exact return germ is
\[
\boxed{
F_{\mathcal C}(W)
=
W
-81a^4t^2
\left(
\sum_e\varepsilon_e\vartheta_2(e)
\right)
W^{-5}
+O(W^{-6}).
}
\tag{25}
\]

Thus the second path voltage is
\[
\boxed{
\mathcal V_2(\mathcal C)
=
\sum_e\varepsilon_e\vartheta_2(e).
}
\tag{26}
\]

For two common-boundary arms \(\mathcal P,\mathcal Q\) with
\[
\mathcal V_1(\mathcal P)=\mathcal V_1(\mathcal Q),
\]
their return satisfies
\[
\boxed{
\mathcal V_2(\mathcal P\mathcal Q^{-1})
=
\mathcal V_2(\mathcal P)-\mathcal V_2(\mathcal Q).
}
\tag{27}
\]

So equal first voltage exposes a second additive arm coordinate.

---

## 5. The second edge voltage is not a graph coboundary

Fix the graph endpoints
\[
D,C,
\qquad
r=C-D\ne0,
\]
and the same exact nonzero edge level \(t\).

Then the companion cubic difference is fixed:
\[
P(A)-P(B)
=
t+P(C)-P(D)
=:\Lambda.
\tag{28}
\]
On a clean physical edge \(A\ne B\), and on the retained monotone/injective integer tail,
\[
\Lambda\ne0.
\]

Use
\[
S=A+B,
\qquad
j=A-B.
\]
The companion curve is
\[
\boxed{
j\left[
\frac a4(3S^2+j^2)+bS+c
\right]
=\Lambda.
}
\tag{29}
\]
It is the linear-coordinate image of
\[
P(A)-P(B)=\Lambda\ne0,
\]
hence is absolutely irreducible by the standard nonzero cubic-difference lemma.

On this curve,
\[
\vartheta_2
=
r\,
\frac{j(S-C-D)}{(j-r)^3}.
\tag{30}
\]

Suppose \(\vartheta_2\) were the constant \(\kappa_0\) on the whole irreducible companion curve.

If \(\kappa_0\ne0\), then the cubic
\[
H_{\kappa_0}(S,j)
=
rj(S-C-D)
-\kappa_0(j-r)^3
\tag{31}
\]
would contain the irreducible cubic (29), so the two degree-three polynomials would be proportional.

But the degree-three homogeneous part of (29) is
\[
\frac a4j(3S^2+j^2),
\tag{32}
\]
which has a nonzero \(jS^2\) coefficient, whereas the degree-three homogeneous part of (31) is only
\[
-\kappa_0j^3.
\tag{33}
\]
They cannot be proportional.

If \(\kappa_0=0\), equation (31) has degree at most two and cannot contain the irreducible cubic (29).

Therefore
\[
\boxed{
\vartheta_2
\text{ is nonconstant on every fixed-graph-edge nonzero-level companion component.}
}
\tag{34}
\]

In particular it cannot be a graph coboundary
\[
G(C)-G(D),
\]
because \(C,D\) are fixed while \(\vartheta_2\) varies with the physical companion pair.

---

## 6. Fixed second-voltage fibre is absolute

For a prescribed value
\[
\vartheta_2=\kappa_0,
\]
the companion roots satisfy the two plane curves (29),(31).

They have degrees at most three and no common irreducible component by Section 5. Bézout therefore gives
\[
\boxed{
\#\{(A,B):
D,C,t,\vartheta_2\text{ fixed and clean}\}
\le9
}
\tag{35}
\]
over the algebraic closure, hence also for physical roots.

All first-prime, row, A02/B03, endpoint-disjoint and theta restrictions only thin this fibre.

This is the exact analogue, at the next Laurent order, of the one-edge fixed-voltage thinness used for \(\mathcal V_1\).

---

## 7. Consequence for the hard-level short theta

On the C08/C03 hard level, C01 already has a root-private common-boundary theta with:

- one fixed exact \(t_*\ne0\);
- common \((p,T,\eta)\);
- globally rainbow score rows / full B03 labels / edge voltages;
- fixed boundary roots;
- finite B03 turn-code fibres.

For two arms \(\mathcal P,\mathcal Q\):

1. if
   \[
   \mathcal V_1(\mathcal P)\ne\mathcal V_1(\mathcal Q),
   \]
   the all-unity return is nonidentity at \(W^{-2}\);

2. if
   \[
   \mathcal V_1(\mathcal P)=\mathcal V_1(\mathcal Q)
   \]
   but
   \[
   \mathcal V_2(\mathcal P)\ne\mathcal V_2(\mathcal Q),
   \]
   it is nonidentity at \(W^{-5}\).

Thus an identity return on the all-unity branch must satisfy the two independent exact constraints
\[
\boxed{
\mathcal V_1(\mathcal P)=\mathcal V_1(\mathcal Q),
\qquad
\mathcal V_2(\mathcal P)=\mathcal V_2(\mathcal Q).
}
\tag{36}
\]

The second constraint is genuinely non-coboundary by (34), and one fixed edge value has absolute fibre by (35).

---

## 8. What remains

This checkpoint does **not** prove that one arm pair realizing both equalities in (36) is rare enough globally. Distinct edge values can still cancel in both additive path sums.

What it removes is the possibility that equal first voltage is already a flat B04 branch with no further local arithmetic information.

The next highest-value target is now sharper:

> On the fixed-boundary length-\(k\) theta code, bound the collision energy of the pair
> \[
> (\mathcal V_1(\mathcal P),\mathcal V_2(\mathcal P)).
> \]
> Equivalently, show that a power-large family of arms sharing both path voltages forces a bounded-degree relation among the B03 refined turn coordinates, or a repeated physical root / already-paid row-color concentration.

For \(k=3\), C06's newly integrated fixed-boundary decoder makes this a finite-dimensional algebraic code problem:
\[
(X_2,D_1,Q_1,D_2,Q_2).
\]
No path-lift multiplicity remains hidden behind that code.

No global STATUS.md or HANDOFF.md edit is made.
