# C03 checkpoint 41 — the all-unity return germ has a second explicit shape-sensitive invariant at \(W^{-5}\)

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact formal return-germ expansion / new non-coboundary path invariant. Scalar eighth remains OPEN.

The fixed-voltage return-book branch needs a second genuine path invariant. Edge-voltage rainbowness cannot supply it, and the \(W^{-4}\) coefficient of the B04 all-unity branch turns out to contain no new information.

The first new coefficient occurs at \(W^{-5}\).

For one generic B04 edge with exact level \(t\), shape
\[
\alpha=\frac{A-B}{C-D},
\qquad
L=\frac{B-D}{C-D},
\]
and live chart
\[
t\ne0,\qquad \alpha\ne0,1,
\]
write the all-unity local correspondence as
\[
W'
=
W
+\frac{A_e}{W^2}
+\frac{B_e}{W^4}
+\frac{C_e}{W^5}
+O(W^{-6}).
\]

Then
\[
\boxed{
A_e
=
\frac{9a_P^2t}{\alpha-1},
}
\tag{1}
\]
\[
\boxed{
B_e
=
-D_cA_e,
}
\tag{2}
\]
and
\[
\boxed{
C_e
=
-\frac{A_1}{\alpha-1}A_e^2,
}
\tag{3}
\]
where
\[
A_1=2\alpha L+\alpha^2-1,
\qquad
D_c=3a_Pc_P-b_P^2.
\]

Define the edge second invariant
\[
\boxed{
J_e
:=
C_e+A_e^2.
}
\tag{4}
\]

It simplifies to
\[
\boxed{
J_e
=
-81a_P^4t^2\,
\frac{
\alpha(\alpha-1+2L)
}{
(\alpha-1)^3
}.
}
\tag{5}
\]

For a finite oriented B04 word
\[
\mathcal C=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m}),
\qquad
\varepsilon_i\in\{\pm1\},
\]
put
\[
\mathcal H
=
\sum_i\varepsilon_iA_{e_i},
\]
\[
\boxed{
\mathcal J
=
\sum_i\varepsilon_iJ_{e_i}.
}
\tag{6}
\]

Then the all-unity return germ is
\[
\boxed{
W_{\rm out}
=
W
+\frac{\mathcal H}{W^2}
-\frac{D_c\mathcal H}{W^4}
+
\frac{\mathcal J-\mathcal H^2}{W^5}
+
O(W^{-6}).
}
\tag{7}
\]

Thus:

- \(W^{-2}\) is the known multi-level voltage;
- \(W^{-4}\) is only a fixed multiple of the same voltage;
- after fixing \(\mathcal H=H_*\), the first genuinely new return coordinate is
  \[
  \boxed{\mathcal J.}
  \]

Moreover \(J_e\) is affine and nonconstant in the edge shape coordinate \(L\) on every live fixed-\((t,\alpha)\) line.

This is the exact second invariant required by the fixed-\(H_*\) book route.

## 1. Exact single-edge cubic correspondence

Use the exact lifted B04 score equation from the characteristic-zero cubic lift.

Let
\[
q=\alpha-1.
\]

For one edge the increment
\[
\Delta=W'-W
\]
satisfies
\[
\boxed{
A_2\Delta^3
+
3A_1W\Delta^2
+
3q(W^2+D_c)\Delta
=
27a_P^2t.
}
\tag{8}
\]

Here
\[
A_1=2\alpha L+\alpha^2-1,
\]
and \(A_2\) is the usual cubic shape coefficient.  The precise formula for \(A_2\) is not needed until order \(W^{-6}\).

Seek the all-unity branch in the form
\[
\Delta
=
a_2W^{-2}
+a_4W^{-4}
+a_5W^{-5}
+O(W^{-6}).
\tag{9}
\]

There is no \(W^{-3}\) term.

## 2. Solve the first three nonzero coefficients

Substitute (9) into (8).

### Constant term

The constant term is
\[
3qa_2=27a_P^2t,
\]
so
\[
\boxed{
a_2=\frac{9a_P^2t}{q}.
}
\tag{10}
\]

This is the known multi-level voltage coefficient.

### \(W^{-2}\) term

The \(W^{-2}\) coefficient is
\[
3q(a_4+D_ca_2)=0,
\]
hence
\[
\boxed{
a_4=-D_ca_2.
}
\tag{11}
\]

So the \(W^{-4}\) coefficient is completely determined by the first voltage.

### \(W^{-3}\) equation, producing the \(W^{-5}\) increment

The \(W^{-3}\) coefficient in (8) is
\[
3A_1a_2^2+3qa_5=0.
\]

Thus
\[
\boxed{
a_5
=
-\frac{A_1}{q}a_2^2.
}
\tag{12}
\]

This is the first edge coefficient that sees the B04 shape \(L\).

Equations (10)--(12) give (1)--(3).

## 3. Composition law to order \(W^{-5}\)

Consider two near-identity maps
\[
f(W)
=
W+aW^{-2}+bW^{-4}+cW^{-5}+O(W^{-6}),
\]
\[
g(W)
=
W+AW^{-2}+BW^{-4}+CW^{-5}+O(W^{-6}).
\]

Direct substitution gives
\[
\boxed{
f\circ g(W)
=
W
+(A+a)W^{-2}
+(B+b)W^{-4}
+
(C+c-2aA)W^{-5}
+
O(W^{-6}).
}
\tag{13}
\]

The inverse map is therefore
\[
\boxed{
f^{-1}(W)
=
W
-aW^{-2}
-bW^{-4}
-(c+2a^2)W^{-5}
+
O(W^{-6}).
}
\tag{14}
\]

These formulas are exact formal-series identities at the displayed order.

## 4. Oriented word formula

For one physical edge \(e_i\), write its forward coefficients as
\[
(A_i,B_i,C_i).
\]

Under orientation
\[
\varepsilon_i=+1,
\]
the coefficients are
\[
(A_i,B_i,C_i).
\]

Under
\[
\varepsilon_i=-1,
\]
equation (14) gives
\[
(-A_i,-B_i,-C_i-2A_i^2).
\]

Iterating (13), the \(W^{-2}\) coefficient of the whole word is
\[
\mathcal H
=
\sum_i\varepsilon_iA_i.
\tag{15}
\]

The \(W^{-4}\) coefficient is
\[
\sum_i\varepsilon_iB_i.
\]

Since every edge satisfies
\[
B_i=-D_cA_i,
\]
this equals
\[
\boxed{
-D_c\mathcal H.
}
\tag{16}
\]

For the \(W^{-5}\) coefficient, the composition cross terms give
\[
\sum_i C_i^{(\varepsilon_i)}
-
2\sum_{i>j}
(\varepsilon_iA_i)(\varepsilon_jA_j).
\tag{17}
\]

Use
\[
2\sum_{i>j}
(\varepsilon_iA_i)(\varepsilon_jA_j)
=
\mathcal H^2-\sum_iA_i^2
\]
and
\[
C_i^{(\varepsilon_i)}
=
\varepsilon_iC_i+(\varepsilon_i-1)A_i^2.
\]

Then (17) becomes
\[
\boxed{
\sum_i
\varepsilon_i(C_i+A_i^2)
-
\mathcal H^2.
}
\tag{18}
\]

This proves (6)--(7).

Importantly, the displayed coefficient is independent of traversal order after the orientation signs are fixed.  Order dependence first appears at later terms.

## 5. Closed form for the edge invariant

From (3)--(4),
\[
J_e
=
A_e^2
\left(
1-\frac{A_1}{\alpha-1}
\right).
\tag{19}
\]

Now
\[
A_1
=
2\alpha L+\alpha^2-1
=
2\alpha L+(\alpha-1)(\alpha+1).
\]

Hence
\[
(\alpha-1)-A_1
=
-\alpha(\alpha-1+2L).
\]

Therefore
\[
\boxed{
J_e
=
-
A_e^2
\frac{
\alpha(\alpha-1+2L)
}{
\alpha-1
}.
}
\tag{20}
\]

Using (1),
\[
\boxed{
J_e
=
-81a_P^4t^2
\frac{
\alpha(\alpha-1+2L)
}{
(\alpha-1)^3
}.
}
\tag{21}
\]

## 6. Nonconstancy on every live fixed-direction line

Fix
\[
t\ne0,
\qquad
\alpha\ne0,1.
\]

Differentiate (21) with respect to \(L\):
\[
\boxed{
\frac{\partial J_e}{\partial L}
=
-162a_P^4t^2
\frac{\alpha}{(\alpha-1)^3}.
}
\tag{22}
\]

On the live chart this is nonzero.

Therefore
\[
\boxed{
L\longmapsto J_e
\text{ is affine and nonconstant.}
}
\tag{23}
\]

So the second return invariant genuinely sees the transverse B04 shape that the first voltage forgets.

## 7. Fixed-voltage book consequence

C01 extracts a power-large physical fibre with
\[
\mathcal H=H_*.
\]

On that fibre,
\[
W_{\rm out}
=
W+\frac{H_*}{W^2}
-\frac{D_cH_*}{W^4}
+
\frac{\mathcal J-H_*^2}{W^5}
+
O(W^{-6}).
\tag{24}
\]

Thus two return arms with the same voltage can still be distinguished by
\[
\boxed{\mathcal J.}
\]

The high-load fixed-edge book cannot be dismissed by saying that the first nonzero germ coefficient is already fixed.  The \(W^{-5}\) coefficient is a second independent shape-sensitive coordinate.

## 8. Relation to the augmented B03 decoder

C03 checkpoint 40 proves that
\[
X_1,X_2,X_4,\ 
t_1,t_2,t_3,\ 
D_1,Q_1,D_2,Q_2
\]
determine the full three-edge return arm up to at most \(108\) residue realizations.

Therefore each edge shape
\[
(\alpha_i,L_i)
\]
and hence
\[
\mathcal J
\]
is an algebraic finite-valued function of the augmented path code.

Eliminating the at most \(108\) branches gives a bounded-degree polynomial relation
\[
\boxed{
F_{\rm ret}
(
X_2,t_1,t_2,t_3,D_1,Q_1,D_2,Q_2,\mathcal J
)
=0
}
\tag{25}
\]
with the graph boundary fixed.

The remaining task is to prove that, on the relevant fixed-\(\mathcal H\) physical component,
\[
F_{\rm ret}(\cdot,J_0)
\]
is not identically zero for a prescribed \(J_0\).

Checkpoint 41 supplies the local nonconstancy input (23), but does not yet prove global nonconstancy after all path constraints are imposed.

## 9. Exact successor

Attack the fixed-\(H_*\) book with the pair
\[
\boxed{
(\mathcal H,\mathcal J).
}
\]

The next falsifiable target is:

> For fixed graph boundary, fixed decorated closing edge, and fixed \(H_*\), every clean irreducible augmented-code component on which \(\mathcal J\) is constant is contained in a bounded-degree exceptional locus already described by the B04 multiplier/identity menu.

If true, B03 hypersurface avoidance can remove fixed-\(\mathcal J\) concentration while retaining a polynomial family of return arms.

If false, the constant-\(\mathcal J\) component is an explicit new obstruction and should be classified directly.

## 10. Verdict

**PROVED:** the \(W^{-4}\) coefficient carries no information beyond the known voltage.

**PROVED:** the \(W^{-5}\) return coefficient introduces the explicit second invariant \(\mathcal J\).

**PROVED:** \(J_e\) is nonconstant in the live B04 shape coordinate \(L\).

**NEXT:** prove or refute nonconstancy of \(\mathcal J\) on the fixed-voltage augmented B03 path components.
