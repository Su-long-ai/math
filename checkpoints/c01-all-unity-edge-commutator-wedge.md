# C01 checkpoint — the first all-unity commutator jet is the wedge of the first two voltage coordinates

**Status: PROVED exact two-edge noncommutative invariant + rooted shape colour. Scalar eighth remains OPEN.**

Continue from \`c01-second-all-unity-voltage-after-first-cancellation.md\`.
For one fixed nonzero exact level \(t\), an all-unity B04 edge germ has
\[
F_e(W)
=
W+c_eW^{-2}+e_eW^{-4}+f_eW^{-5}+O(W^{-6}),
\]
with
\[
e_e=-D_c c_e,
\qquad
D_c=3ac-b^2,
\]
and
\[
\eta_e:=f_e+c_e^2
=
-81a^4t^2\,
\frac{j_er_e(A_e+B_e-C_e-D_e)}{h_e^3}.
\]

This checkpoint computes the first nonzero jet of the two-edge commutator.
For two physical edge germs \(F_1,F_2\),
\[
[F_1,F_2]
:=
F_1^{-1}\circ F_2^{-1}\circ F_1\circ F_2.
\]
The universal \(W^{-7}\) coefficient vanishes on the B04 all-unity family
because \(e_i=-D_cc_i\).  The next coefficient is
\[
\boxed{
[F_1,F_2](W)
=
W+
3(c_1\eta_2-c_2\eta_1)W^{-8}
+O(W^{-9}).
}
\tag{1}
\]

Hence the first genuinely noncommutative local invariant is the symplectic
area of the two-dimensional jet vectors
\[
\boxed{
\mathbf v(e)=(c_e,\eta_e).
}
\tag{2}
\]

Equivalently, on one fixed nonzero \(t\), define the projective second-jet
shape
\[
\boxed{
\Xi(e)
=
\frac{\eta_e}{c_e}
=
-9a^2t\,
\frac{j_e(A_e+B_e-C_e-D_e)}{h_e^2}.
}
\tag{3}
\]
Then two live edges have a nontrivial \(W^{-8}\) commutator whenever
\[
\Xi(e_1)\ne\Xi(e_2).
\]

After removing the fixed scalar \(-9a^2t\), put
\[
\boxed{
\xi(e)
=
\frac{j(A+B-C-D)}{h^2}.
}
\tag{4}
\]
This normalized shape coordinate has two useful properties:

1. fixed graph endpoints + fixed exact \(t\) + fixed \(\xi\) have at most
   **six** companion lifts;
2. together with the Jacobi/cofactor phase
   \[
   \rho=\Omega/g=\alpha-\alpha^{-1},
   \]
   the pair \((\rho,\xi)\) determines the exact switch shape
   \((\alpha,L)\) up to at most two choices.

Thus \((\rho,\xi)\) is a legitimate rooted bounded-fibre colour for the
A05/C01 short-theta extraction, and \(\xi\) is simultaneously the
projectivized first noncommutative B04 jet.

---

## 1. Universal inverse through \(W^{-8}\)

Write a formal near-identity germ
\[
F(W)
=
W+cW^{-2}+eW^{-4}+fW^{-5}+gW^{-6}+hW^{-7}+iW^{-8}
+O(W^{-9}).
\tag{5}
\]
Direct formal inversion gives
\[
\boxed{
\begin{aligned}
F^{-1}(W)
={}&W-cW^{-2}-eW^{-4}-(2c^2+f)W^{-5}-gW^{-6}\\
&-(6ce+h)W^{-7}
-(7c^3+7cf+i)W^{-8}
+O(W^{-9}).
\end{aligned}}
\tag{6}
\]

No B04 relation is used here.

---

## 2. Universal commutator coefficients

Let
\[
F_\nu(W)
=
W+c_\nu W^{-2}+e_\nu W^{-4}+f_\nu W^{-5}
+g_\nu W^{-6}+h_\nu W^{-7}+i_\nu W^{-8}
+O(W^{-9}),
\qquad \nu=1,2.
\]

Substitute (6) into
\[
F_1^{-1}\circ F_2^{-1}\circ F_1\circ F_2.
\]
Every coefficient through \(W^{-6}\) cancels.  The first two possible terms
are
\[
\boxed{
[W^{-7}]\,[F_1,F_2]
=
2(c_1e_2-c_2e_1),
}
\tag{7}
\]
and
\[
\boxed{
[W^{-8}]\,[F_1,F_2]
=
-3\bigl(
c_1^2c_2-c_1c_2^2-c_1f_2+c_2f_1
\bigr).
}
\tag{8}
\]

The calculation is formal and independent of the unused
\(g_\nu,h_\nu,i_\nu\).

---

## 3. B04 kills the \(W^{-7}\) bracket automatically

For every exact B04 all-unity edge, the previous checkpoint proves
\[
\boxed{e_\nu=-D_cc_\nu,}
\tag{9}
\]
where the same constant
\[
D_c=3ac-b^2
\]
depends only on the ambient cubic.

Therefore
\[
c_1e_2-c_2e_1
=
-D_c(c_1c_2-c_2c_1)=0.
\tag{10}
\]

So the whole B04 all-unity family is automatically collinear at the first
two formal jet coordinates.  The \(W^{-7}\) Lie bracket contains no
information.

---

## 4. The \(W^{-8}\) bracket is the first/second-voltage wedge

Set
\[
\eta_\nu=f_\nu+c_\nu^2.
\tag{11}
\]
Then (8) rewrites exactly as
\[
\boxed{
[W^{-8}]\,[F_1,F_2]
=
3(c_1\eta_2-c_2\eta_1).
}
\tag{12}
\]

Thus
\[
\boxed{
[F_1,F_2](W)
=
W+
3\det
\begin{pmatrix}
c_1&\eta_1\\
c_2&\eta_2
\end{pmatrix}
W^{-8}
+O(W^{-9}).
}
\tag{13}
\]

This is the first nonzero formal Lie bracket available on the all-unity
B04 branch.

The previous checkpoint gives
\[
c
=
9a^2t\,\frac rh,
\tag{14}
\]
and
\[
\eta
=
-81a^4t^2\,
\frac{jr(A+B-C-D)}{h^3}.
\tag{15}
\]

Hence
\[
\boxed{
\frac{\eta}{c}
=
-9a^2t\,
\frac{j(A+B-C-D)}{h^2}.
}
\tag{16}
\]

For fixed \(t\ne0\), \(a\ne0\), and live \(c\ne0\), equation (13) is
nonzero exactly when the normalized shape values
\[
\xi(e)
=
\frac{j(A+B-C-D)}{h^2}
\tag{17}
\]
differ.

Up to the common scalar,
\[
[W^{-8}]\,[F_1,F_2]
=
-2187a^6t^3
\left[
\frac{r_1}{h_1}
\frac{j_2r_2(A_2+B_2-C_2-D_2)}{h_2^3}
-
(1\leftrightarrow2)
\right].
\tag{18}
\]

---

## 5. Shape form

Use B04 shape coordinates
\[
\alpha=\frac jr,
\qquad
L=\frac{B-D}{r}.
\]
Since
\[
A+B-C-D=h+2(B-D),
\]
we have
\[
\boxed{
\xi
=
\frac{\alpha(\alpha-1+2L)}{(\alpha-1)^2}.
}
\tag{19}
\]

This is particularly useful together with the Jacobi phase
\[
\boxed{
\rho=\alpha-\alpha^{-1}.
}
\tag{20}
\]

For one fixed \(\rho\), equation
\[
\alpha^2-\rho\alpha-1=0
\]
leaves at most two values of \(\alpha\).  On the live chart
\[
\alpha\ne0,1.
\]
For each such \(\alpha\), (19) is affine-linear in \(L\), and
\[
\boxed{
L
=
\frac12
\left(
\frac{\xi(\alpha-1)^2}{\alpha}
-(\alpha-1)
\right).
}
\tag{21}
\]

Therefore
\[
\boxed{
(\rho,\xi)
\Longrightarrow
(\alpha,L)
\text{ with fibre at most }2.
}
\tag{22}
\]

This is a cleaner second-jet companion to the existing tangent-refined
Jacobi colour \((\rho,\ell)\): it is extracted directly from the exact
characteristic-zero all-unity commutator rather than from the modular
tangent map.

---

## 6. Fixed graph edge + fixed \(\xi\) has fibre at most six

Fix the graph endpoints
\[
D,C,
\qquad
r=C-D\ne0,
\]
and the exact nonzero level \(t\).

Put
\[
S=A+B,
\qquad
j=A-B.
\]
The companion pair lies on the irreducible cubic
\[
\boxed{
j\left[
\frac a4(3S^2+j^2)+bS+c
\right]
=
\Lambda,
\qquad
\Lambda=t+P(C)-P(D)\ne0.
}
\tag{23}
\]

Fix
\[
\xi=\xi_0.
\]
Equation (17) becomes
\[
\boxed{
j(S-C-D)-\xi_0(j-r)^2=0.
}
\tag{24}
\]
This has total degree at most two in \((S,j)\).

The nonzero-level companion curve (23) is absolutely irreducible of degree
three.  Therefore it cannot share a component with the nonzero quadratic
(24).  For \(\xi_0=0\), (24) is still a nonzero degree-two-or-less
polynomial on the clean chart.

Bézout gives
\[
\boxed{
\#\{(A,B):
D,C,t,\xi\text{ fixed and clean}\}
\le 6.
}
\tag{25}
\]

So \(\xi\) itself is a genuine non-coboundary physical edge observable:
with graph endpoints fixed it still varies, and each value is absolute
finite-fibre.

---

## 7. Rooted \((\rho,\xi)\) colour

Fix one physical graph anchor in a prescribed B04/A05 slot and one exact
nonzero level \(t\).

Equation (22) reduces a prescribed \((\rho,\xi)\) to at most two exact
shape pairs \((\alpha,L)\).

The shared two-switch / B04 rooted shape theorem already gives subpower
physical multiplicity at a fixed anchor for fixed \((\alpha,L)\) on the
generic chart; the finite exceptional shape charts are already separately
paid.

Hence
\[
\boxed{
\#\{
\text{live incident records at one physical anchor with fixed }
(\rho,\xi)
\}
\le M^{o(1)}.
}
\tag{26}
\]

Thus equality of \((\rho,\xi)\) may be added to the A05 conflict palette
without changing the Janzer exponent.

A hard-level common-boundary theta may therefore be refined to be globally
rainbow in this second-jet Jacobi colour as well.

---

## 8. Interpretation for the current hard-level theta

The latest main frontier asks for a genuinely non-coboundary B04/cofactor
return invariant on the short-theta code.

Equations (13), (19), and (26) provide a local noncommutative version:

- the first all-unity edge coordinate is \(c\), equivalently \(r/h\);
- after first-voltage cancellation the next additive coordinate is
  \(\eta\);
- two edge germs fail to commute precisely when their projective
  two-jet slopes \(\xi\) differ;
- \((\rho,\xi)\) is a legitimate rooted sparse physical colour.

So a surviving flat short-theta family cannot merely arrange equal path
first voltages.  To keep the local all-unity edge algebra abelian through
the first nontrivial Lie-bracket order, it must also concentrate the
projective shape
\[
\xi
=
\frac{j(A+B-C-D)}{h^2}.
\]

That concentration is now a physical bounded-rooted-fibre condition, not a
formal jet coincidence.

---

## 9. What is not claimed

This does **not** yet prove that a closed theta return with many different
\(\xi\)-values has nonzero global \(W^{-8}\) coefficient.  The global return
word is ordered and its BCH/Laurent coefficient contains pairwise bracket
terms with signs; those may cancel.

Nor does global rainbow in \((\rho,\xi)\) imply cancellation of an arbitrary
signed scalar coefficient.

The theorem supplies the missing **local Lie-bracket invariant** and a
bounded-fibre arithmetic colour.  The remaining task is an ordered-word
aggregate theorem.

---

## 10. Successor

For a length-\(3\) common-boundary arm, use C06's fixed-boundary decoder and
write the all-unity return word through \(W^{-8}\) in terms of the three
edge pairs
\[
(c_i,\eta_i).
\]

After fixing the two path sums
\[
\sum_i c_i,
\qquad
\sum_i\eta_i,
\]
the first order-sensitive coefficient is a signed sum of wedge products
\[
c_i\eta_j-c_j\eta_i.
\]

The next exact target is:

> prove that this wedge/area coefficient is nonconstant on every generic
> fixed-boundary B03 turn-code component, or classify a constant component
> into the already-paid common-\((\rho,\xi)\), repeated-root, or affine
> shape lanes.

This converts the latest main “non-coboundary return invariant” target into
a concrete bounded-degree function of the C06 path code.

No global STATUS.md or HANDOFF.md edit is made.
