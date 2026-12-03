# C01 checkpoint — all-unity jets through \(W^{-8}\) form an exact Heisenberg voltage group

**Status: PROVED exact ordered-word return invariant. Scalar eighth remains OPEN.**

The preceding checkpoints found:

- the first all-unity edge voltage \(c\), controlling \(W^{-2}\);
- the second additive edge voltage
  \[
  \eta=f+c^2,
  \]
  controlling the \(W^{-5}\) coefficient after first-voltage cancellation;
- the first two-edge commutator
  \[
  3(c_1\eta_2-c_2\eta_1)W^{-8}.
  \]

This checkpoint puts those facts into one exact group law.

For an all-unity near-identity germ
\[
F(W)
=
W+cW^{-2}+eW^{-4}+fW^{-5}+gW^{-6}+hW^{-7}+iW^{-8}
+O(W^{-9}),
\]
define
\[
\boxed{
C(F)=c,
}
\tag{1}
\]
\[
\boxed{
E(F)=f+c^2,
}
\tag{2}
\]
and
\[
\boxed{
Z(F)
=
i-\frac53c^3+\frac72cE(F)+D_c^3c,
\qquad
D_c=3ac-b^2.
}
\tag{3}
\]

The final linear gauge \(D_c^3c\) is optional from the formal group
perspective; it is chosen because it removes the ambient-cubic
\(D_c^3\)-term from the one-edge B04 formula.

Then, modulo \(O(W^{-9})\), composition is exactly
\[
\boxed{
C(F_2\circ F_1)=C_1+C_2,
}
\tag{4}
\]
\[
\boxed{
E(F_2\circ F_1)=E_1+E_2,
}
\tag{5}
\]
and
\[
\boxed{
Z(F_2\circ F_1)
=
Z_1+Z_2
-\frac32\,
\omega\bigl((C_1,E_1),(C_2,E_2)\bigr),
}
\tag{6}
\]
where
\[
\omega((x,y),(x',y'))=xy'-x'y.
\]

Also
\[
\boxed{
(C,E,Z)(F^{-1})=(-C,-E,-Z).
}
\tag{7}
\]

Thus the truncated all-unity B04 jet is a three-dimensional
step-two Heisenberg group with central coordinate \(Z\).

For an ordered physical path the third path voltage is therefore
\[
\boxed{
\mathcal V_3(\mathcal P)
=
\sum_i Z_i
-\frac32
\sum_{i<j}
\omega(\mathbf v_i,\mathbf v_j),
\qquad
\mathbf v_i=(C_i,E_i),
}
\tag{8}
\]
with the oriented edge coordinates used for inverse traversals.

For two common-boundary arms with the same first **and** second path
voltages,
\[
\mathcal V_1(\mathcal P)=\mathcal V_1(\mathcal Q),
\qquad
\mathcal V_2(\mathcal P)=\mathcal V_2(\mathcal Q),
\]
their closed return satisfies
\[
\boxed{
[W^{-8}]\,F_{\mathcal P\mathcal Q^{-1}}
=
\mathcal V_3(\mathcal P)-\mathcal V_3(\mathcal Q)
}
\tag{9}
\]
under the normalization (3).

This is the first explicit **order-sensitive, non-coboundary path
coordinate** on the current hard-level short theta.

---

## 1. Universal composition law through \(W^{-8}\)

Let
\[
F_\nu(W)
=
W+c_\nu W^{-2}+e_\nu W^{-4}+f_\nu W^{-5}
+g_\nu W^{-6}+h_\nu W^{-7}+i_\nu W^{-8}
+O(W^{-9}).
\]
A direct Laurent substitution gives, for \(F_2\circ F_1\),
\[
\boxed{c_{12}=c_1+c_2,}
\tag{10}
\]
\[
\boxed{e_{12}=e_1+e_2,}
\tag{11}
\]
\[
\boxed{
f_{12}=f_1+f_2-2c_1c_2,
}
\tag{12}
\]
\[
\boxed{g_{12}=g_1+g_2,}
\tag{13}
\]
\[
\boxed{
h_{12}
=
h_1+h_2-4c_1e_2-2c_2e_1,
}
\tag{14}
\]
and
\[
\boxed{
i_{12}
=
i_1+i_2
+3c_1^2c_2
-5c_1f_2
-2c_2f_1.
}
\tag{15}
\]

Only (10), (12), (15) are needed below.

---

## 2. The second coordinate is exactly additive

Define
\[
E_\nu=f_\nu+c_\nu^2.
\]
Using (10),(12),
\[
\begin{aligned}
E_{12}
&=
f_1+f_2-2c_1c_2+(c_1+c_2)^2\\
&=
(f_1+c_1^2)+(f_2+c_2^2).
\end{aligned}
\]
Hence
\[
\boxed{E_{12}=E_1+E_2.}
\tag{16}
\]

So the second B04 voltage is not merely additive after the first voltage
vanishes; it is an exact additive coordinate on the whole truncated jet
group.

---

## 3. Normalize the \(W^{-8}\) coordinate

Seek a coordinate
\[
Z=i+A c^3+B cE
\]
whose composition defect is purely antisymmetric in the two additive
vectors \((c,E)\).

Substitute (10),(15),(16).  The cubic cross terms vanish for
\[
A=-\frac53.
\]
The symmetric \(cE\) part is removed for
\[
B=\frac72.
\]
One obtains
\[
\boxed{
Z_{12}
=
Z_1+Z_2
-\frac32(c_1E_2-c_2E_1).
}
\tag{17}
\]

Adding any linear multiple of \(c\) leaves (17) unchanged because \(c\) is
additive.  We therefore add
\[
D_c^3c
\]
and use the normalized coordinate (3).

This proves the Heisenberg law (4)--(6).

---

## 4. Inverse

Formal inversion gives
\[
F^{-1}(W)
=
W-cW^{-2}-eW^{-4}-(2c^2+f)W^{-5}
-gW^{-6}
-(6ce+h)W^{-7}
-(7c^3+7cf+i)W^{-8}
+O(W^{-9}).
\tag{18}
\]

Therefore
\[
C(F^{-1})=-c,
\]
and
\[
E(F^{-1})
=
-(2c^2+f)+c^2
=
-(f+c^2)
=-E(F).
\]

Substituting the \(W^{-8}\) inverse coefficient into (3) gives exactly
\[
\boxed{Z(F^{-1})=-Z(F).}
\tag{19}
\]

Thus (7) holds without any extra central correction.

---

## 5. Ordered path law

For an ordered word
\[
\mathcal P=(F_1,\ldots,F_m)
\]
with composition in path order, repeated use of (17) gives
\[
\boxed{
C(\mathcal P)=\sum_i C_i,
}
\tag{20}
\]
\[
\boxed{
E(\mathcal P)=\sum_i E_i,
}
\tag{21}
\]
and
\[
\boxed{
Z(\mathcal P)
=
\sum_i Z_i
-\frac32
\sum_{i<j}
(C_iE_j-C_jE_i).
}
\tag{22}
\]

For a reversed physical edge, use the inverse coordinates
\[
(-C_i,-E_i,-Z_i).
\]
Hence (20)--(22) automatically include all traversal signs.

The central term in (22) is a signed symplectic area of the ordered
two-dimensional voltage path.

It is **not** a vertex-potential coboundary.

---

## 6. Adjacent transposition

Let two adjacent edge germs have vectors
\[
\mathbf v_1=(C_1,E_1),
\qquad
\mathbf v_2=(C_2,E_2).
\]
The additive coordinates \(C,E\) are unchanged when the two edges are
swapped.

But by (17),
\[
Z(F_2\circ F_1)
-
Z(F_1\circ F_2)
=
\boxed{
-3\,\omega(\mathbf v_1,\mathbf v_2).
}
\tag{23}
\]

Thus the third coordinate detects path order exactly at the first
noncommutative jet order.

Equation (23) is the group-law version of the previous
\(W^{-8}\) commutator theorem.

---

## 7. One-edge B04 formula for the central coordinate

For one exact B04 edge put
\[
B_0=\alpha-1,
\]
\[
A_1=2\alpha L+\alpha^2-1,
\]
\[
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1,
\]
and
\[
C_0=27a^2t.
\]

The exact all-unity expansion gives
\[
c=\frac{C_0}{3B_0},
\]
\[
f=-\frac{A_1C_0^2}{9B_0^3},
\]
and
\[
i
=
\frac{C_0\bigl(
6A_1^2C_0^2-A_2B_0C_0^2-27B_0^4D_c^3
\bigr)}
{81B_0^5}.
\]

After inserting (2)--(3), all \(D_c^3\)-dependence cancels and
\[
\boxed{
Z_e
=
\frac{C_0^3}
{162B_0^5}
\left(
12A_1^2
-21A_1B_0
-2A_2B_0
+11B_0^2
\right).
}
\tag{24}
\]

So the central Heisenberg coordinate is again a bounded-degree rational
function of the genuine B04 shape \((\alpha,L)\).

Expanding the numerator in \(L\),
\[
\boxed{
\begin{aligned}
&12A_1^2-21A_1B_0-2A_2B_0+11B_0^2\\
&\quad=
\alpha\Big[
(42\alpha+6)L^2
+(42\alpha^2-36\alpha-6)L\\
&\qquad\qquad
+10\alpha^3-19\alpha^2+8\alpha+1
\Big].
\end{aligned}}
\tag{25}
\]

Thus no hidden transcendental or unbounded-degree path label has been
introduced.

---

## 8. Return of two common-boundary arms

Let \(\mathcal P,\mathcal Q\) have the same physical graph boundary.

The return word is
\[
\mathcal P\mathcal Q^{-1}.
\]
Its Heisenberg coordinates are obtained from (17).

If
\[
C(\mathcal P)=C(\mathcal Q),
\qquad
E(\mathcal P)=E(\mathcal Q),
\tag{26}
\]
then the cross symplectic term between the two total vectors vanishes.
Consequently
\[
\boxed{
C(\mathcal P\mathcal Q^{-1})=0,
}
\]
\[
\boxed{
E(\mathcal P\mathcal Q^{-1})=0,
}
\]
and
\[
\boxed{
Z(\mathcal P\mathcal Q^{-1})
=
Z(\mathcal P)-Z(\mathcal Q).
}
\tag{27}
\]

In the original Laurent germ this is exactly the \(W^{-8}\) return
coefficient after the lower two voltage coordinates agree.

Hence define the third path voltage
\[
\boxed{
\mathcal V_3(\mathcal P):=Z(\mathcal P).
}
\tag{28}
\]

It is genuinely order-sensitive by (23).

---

## 9. Why this is the requested non-coboundary short-theta invariant

The current main frontier asks for a return invariant which:

1. lives on the same hard \((p,t_*)\) theta;
2. is a bounded-degree function of physical edge data / C06 turn code;
3. is not a telescoping edge-potential difference;
4. survives after the first obvious additive voltage is equal.

The Heisenberg coordinate satisfies all four.

- \(C\) is the first B04 voltage.
- \(E\) is the second independent additive voltage.
- \(Z\) contains the ordered area term
  \[
  -\frac32\sum_{i<j}\omega(\mathbf v_i,\mathbf v_j),
  \]
  so it is not a graph coboundary.
- Every edge \(Z_e\) is bounded-degree in \((\alpha,L)\) by (24)--(25).
- C06's finite path decoder therefore makes \(\mathcal V_3\) a
  bounded-degree rational function on every short-theta code branch.

This gives an explicit replacement for the vague phrase
“find a genuinely non-coboundary B04/cofactor return invariant”.

---

## 10. Exact successor

The remaining local theorem is now finite and concrete.

On the fixed-boundary length-\(k\) C06 code, study
\[
\boxed{
(\mathcal V_1,\mathcal V_2,\mathcal V_3).
}
\]

The previous checkpoint proves the first two coordinates have generic rank
two.  The next question is whether \(\mathcal V_3\) is algebraically
independent of them on every generic code component, or whether the
rank drops to two on an explicit bounded-degree shape locus.

A rank-three theorem would match the three-dimensional C02 boundary-code
dispersion and would make a fixed full return-jet triple generically
codimension three.

If rank drops, equation (25) gives the exact polynomial shape relation to
classify; it should be tested against the already-paid affine/repeated-root
and common-\((\rho,\xi)\) lanes.

No global STATUS.md or HANDOFF.md edit is made.
