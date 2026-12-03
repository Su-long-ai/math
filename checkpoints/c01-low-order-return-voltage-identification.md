# C01 checkpoint — the first differing all-unity return order below nine is exactly one of the three B04 voltage coordinates

**Status: PROVED low-order return classification + exact operator identification for the m=2 branch. Scalar eighth remains OPEN.**

The current P0-B handoff asks to identify the fixed-order return coefficient
\[
\Delta=c_m(F_i^{-1}\circ F_j)
\]
from the C08/C01 return-Sidon theta with an already-retained physical
spectral coordinate, or with a bounded algebraic transfer to one.

For the actual all-unity B04 composite germs, the first possible differing
order below 9 is much more rigid than the generic statement
\[
2\le m\le17.
\]

For every physical path composite
\[
F(W)=W+\sum_{\nu\ge2}c_\nu(F)W^{-\nu}
\]
built from the native/inverse all-unity B04 edge branches of one fixed
ambient cubic, one has the universal identities
\[
\boxed{c_3(F)=0,}
\tag{1}
\]
\[
\boxed{c_4(F)=-D_c\,c_2(F),}
\tag{2}
\]
\[
\boxed{c_6(F)=D_c^2\,c_2(F),}
\tag{3}
\]
and
\[
\boxed{c_7(F)=-3D_c\,c_5(F),}
\tag{4}
\]
where
\[
D_c=3ac-b^2
\]
depends only on the fixed ambient cubic.

Consequently, if two physical arms agree in all Laurent coefficients below
their first difference \(m<9\), then
\[
\boxed{m\in\{2,5,8\}.}
\tag{5}
\]

Moreover these three possibilities are exactly the first three B04
all-unity return coordinates:

1. \(m=2\): the genuine multilevel B04 voltage;
2. \(m=5\): the second exact additive B04 voltage;
3. \(m=8\): the Heisenberg central return coordinate after the first two
   additive coordinates agree.

In particular the \(m=2\) return-Sidon branch is **already in the existing
physical additive voltage frequency**. No new Fourier projector is needed.

---

## 1. One-edge coefficient identities

Use the exact all-unity edge recursion already established in the existing
multilevel-voltage and second-voltage C01 checkpoints.

For one oriented edge, after absorbing its traversal orientation into the
signed exact level, write
\[
F_e(W)
=
W+cW^{-2}
+d_3W^{-3}
+eW^{-4}
+fW^{-5}
+gW^{-6}
+hW^{-7}
+iW^{-8}
+O(W^{-9}).
\]

The exact recurrence gives
\[
\boxed{d_3=0,}
\tag{6}
\]
\[
\boxed{e=-D_c c,}
\tag{7}
\]
\[
\boxed{g=D_c^2c,}
\tag{8}
\]
and
\[
\boxed{h=-3D_cf.}
\tag{9}
\]

The first coefficient is
\[
\boxed{
c
=
9a^2t_e\,\frac r h,
}
\tag{10}
\]
for the exact oriented edge level \(t_e\), graph gap \(r\), and ordinary
defect \(h\).

Thus \(c\) is precisely the local contribution to the genuine multilevel
B04 voltage.

---

## 2. The identities are preserved by composition

Take two germs satisfying (6)--(9):
\[
F_\nu(W)
=
W+c_\nu W^{-2}
+e_\nu W^{-4}
+f_\nu W^{-5}
+g_\nu W^{-6}
+h_\nu W^{-7}
+O(W^{-8}).
\]

The universal composition laws through \(W^{-7}\), already recorded in the
Heisenberg checkpoint, are
\[
c_{12}=c_1+c_2,
\tag{11}
\]
\[
e_{12}=e_1+e_2,
\tag{12}
\]
\[
f_{12}=f_1+f_2-2c_1c_2,
\tag{13}
\]
\[
g_{12}=g_1+g_2,
\tag{14}
\]
and
\[
h_{12}
=
h_1+h_2-4c_1e_2-2c_2e_1.
\tag{15}
\]

There is no \(W^{-3}\) term generated because the first nonlinear
composition interaction of two \(W^{-2}\) terms occurs at \(W^{-5}\).

Using (7),
\[
e_{12}
=
-D_c(c_1+c_2)
=
-D_cc_{12}.
\tag{16}
\]

Using (8),
\[
g_{12}
=
D_c^2(c_1+c_2)
=
D_c^2c_{12}.
\tag{17}
\]

Finally, using (7), (9),
\[
\begin{aligned}
h_{12}
&=
-3D_cf_1-3D_cf_2
+4D_cc_1c_2+2D_cc_1c_2\\
&=
-3D_c(f_1+f_2-2c_1c_2)\\
&=
-3D_cf_{12}.
\end{aligned}
\tag{18}
\]

Hence (1)--(4) are closed under composition.

They are also closed under inversion, because the inverse traversal is the
same physical all-unity correspondence with reversed orientation.

Induction proves (1)--(4) for every finite physical path composite.

---

## 3. First-difference classification below order nine

Let \(F,G\) be two common-boundary physical arm germs from C08 checkpoint
38, and suppose \(m<9\) is their first differing Laurent order.

### \(m=3\) is impossible

Both germs satisfy
\[
c_3=0.
\]

### \(m=4\) is impossible

If \(m=4\), then \(c_2(F)=c_2(G)\). Equation (2) forces
\[
c_4(F)=-D_cc_2(F)=-D_cc_2(G)=c_4(G).
\]

### \(m=6\) is impossible

If \(m=6\), then in particular \(c_2(F)=c_2(G)\). Equation (3) forces
\[
c_6(F)=c_6(G).
\]

### \(m=7\) is impossible

If \(m=7\), then all lower coefficients agree, in particular
\[
c_5(F)=c_5(G).
\]
Equation (4) forces
\[
c_7(F)=c_7(G).
\]

Therefore the only possible first differing orders below 9 are
\[
\boxed{2,\ 5,\ 8.}
\tag{19}
\]

---

## 4. The \(m=2\) coefficient is exactly the existing physical voltage

For a physical path
\[
\mathcal P=(e_1^{\varepsilon_1},\ldots,e_s^{\varepsilon_s}),
\]
equation (10) and additivity (11) give
\[
\boxed{
c_2(F_{\mathcal P})
=
9a^2
\sum_{\nu=1}^s
\varepsilon_\nu t_\nu\frac{r_\nu}{h_\nu}.
}
\tag{20}
\]

The sum on the right is exactly C01/C02's genuine multilevel B04
voltage
\[
\mathcal V_{\rm ml}(\mathcal P).
\]

Hence for two common-boundary arms,
\[
\boxed{
c_2(F_i^{-1}F_j)
=
9a^2
\bigl(
\mathcal V_{\rm ml}(F_j)
-
\mathcal V_{\rm ml}(F_i)
\bigr).
}
\tag{21}
\]

The fixed scalar \(9a^2\) is nonzero on every retained good prime.

Therefore the return-Sidon colour in the \(m=2\) branch is related to the
already-retained additive voltage coordinate by an invertible linear change
of variables.

This is an exact unitary reindexing of the existing additive Fourier
frequency:
\[
e_p(\xi\,c_2)
=
e_p((9a^2\xi)\,\mathcal V_{\rm ml}).
\tag{22}
\]

Since
\[
\xi\longmapsto9a^2\xi
\]
permutes \(\mathbf F_p\), normalized Plancherel measure is unchanged.

Thus:
\[
\boxed{
m=2
\Longrightarrow
\text{the return-Sidon Fourier moment uses the existing genuine voltage
frequency, with no new projector and no normalization loss.}
}
\tag{23}
\]

This is exactly the operator-identification demanded by the current main
handoff for this subbranch.

---

## 5. The \(m=5\) coefficient is the second additive voltage

Define the exact additive Heisenberg coordinate
\[
E(F)=c_5(F)+c_2(F)^2.
\tag{24}
\]

The universal composition law is
\[
\boxed{E(F_2F_1)=E(F_1)+E(F_2).}
\tag{25}
\]

Suppose \(m=5\). Then
\[
c_2(F)=c_2(G),
\]
so
\[
E(F)-E(G)
=
c_5(F)-c_5(G).
\tag{26}
\]

Hence
\[
\boxed{
m=5
\Longrightarrow
\Delta=c_5(F_i^{-1}F_j)
=
E(F_j)-E(F_i).
}
\tag{27}
\]

On a fixed exact-level edge, \(E\) is the second B04 additive voltage
computed explicitly in the existing second-voltage checkpoint.

Thus \(m=5\) is not an arbitrary new Laurent coordinate. It is the next
existing exact additive physical path invariant.

What is **not** yet proved is that the current C04/C07 spectral operator
already carries a Fourier frequency in \(E\). Therefore this branch remains
an operator-placement problem, but no further return algebra is needed.

---

## 6. The \(m=8\) coefficient is the Heisenberg central return

The normalized Heisenberg central coordinate is
\[
Z(F)
=
c_8(F)
-\frac53c_2(F)^3
+\frac72c_2(F)E(F)
+D_c^3c_2(F).
\tag{28}
\]

Suppose \(m=8\). Then all lower coefficients agree, hence
\[
c_2(F)=c_2(G),
\qquad
c_5(F)=c_5(G),
\]
and therefore
\[
E(F)=E(G).
\]

All correction terms in (28) cancel between \(F\) and \(G\). Hence
\[
\boxed{
Z(F)-Z(G)
=
c_8(F)-c_8(G).
}
\tag{29}
\]

Thus
\[
\boxed{
m=8
\Longrightarrow
\Delta=c_8(F_i^{-1}F_j)
=
Z(F_j)-Z(F_i)
}
\tag{30}
\]
on the lower-coordinate-equal branch.

The \(Z\)-coordinate is the already-proved non-coboundary Heisenberg return
invariant, with exact ordered-area composition law.

Again, this identifies the arithmetic object completely. What remains is
spectral/operator placement, not local germ classification.

---

## 7. Consequence for the current P0-B split

C08 checkpoint 38 originally leaves
\[
m\in\{2,\ldots,17\}.
\]

The present theorem gives the sharper low-order split:
\[
\boxed{
m<9
\Longrightarrow
\begin{cases}
m=2 &: \Delta \text{ is the genuine existing multilevel voltage};\\
m=5 &: \Delta \text{ is the second additive B04 voltage};\\
m=8 &: \Delta \text{ is the Heisenberg central return}.
\end{cases}
}
\tag{31}
\]

In particular the entire \(m=2\) return-Sidon theta branch is now
operator-identified with the existing C04/C07 additive frequency and may
use the already-proved nontrivial-frequency return-Sidon fourth moment
without introducing a projector.

The genuinely new operator-identification problem begins only at:

- \(m=5\), where a second additive voltage frequency would be needed;
- \(m=8\), where the central Heisenberg coordinate is non-coboundary;
- or \(m\ge9\), where higher jet structure must be analyzed.

---

## 8. Successor

There are now two high-value directions.

1. **Spectral reuse at \(m=5\):** determine whether the existing two-port
   C04/C07 frequency pair already contains the second additive voltage
   \(E\) after the first voltage is fixed. If yes, the same unitary
   reindexing closes \(m=5\) exactly as in Section 4.

2. **Higher-jet classification:** prove that the passive Laurent orders
   between the active jet coordinates are algebraically determined by the
   preceding active coordinates. The existing six-jet map
   \[
   (c_2,c_5,c_8,c_{11},c_{14},c_{17})
   \]
   strongly suggests that the only possible first-difference orders through
   \(17\) are
   \[
   2,5,8,11,14,17.
   \]
   This must be proved from the exact composition law before being used.

No global STATUS.md or HANDOFF.md edit is made.
