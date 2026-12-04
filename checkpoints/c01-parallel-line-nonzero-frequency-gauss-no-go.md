# C01 checkpoint — nonzero internal frequency does not make parallel potential lines orthogonal

**Branch:** \`research/c01-parallel-line-gauss-no-go-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED complete-model sharpness / route correction. This is not a
physical scalar-eighth counterexample. It shows that the remaining
cross-potential-line aggregation cannot be closed merely by deleting the
internal additive zero frequency.

The current natural-potential-line decomposition has two established facts.

1. For every fixed pair of surviving potential lines, the native Jacobi
   block has operator norm \(O(\sqrt p)\).
2. On one fixed line slope \(\rho\), the internal additive zero-frequency
   component across distinct parallel line intercepts is a genuine rank-one
   coherent mode. The cofactor-phase average pays that zero mode at the
   required physical scale.

A tempting successor is therefore:

> after the zero internal frequency is removed, sum the
> \(O(\sqrt p)\) line-pair blocks over the parallel line family and hope
> for a global \(O(\sqrt p)\) operator.

That implication is false even in the exact complete Jacobi model.

For every nonprincipal multiplicative character \(\chi\), every nonzero
parallel-line slope \(\rho\), and every nonzero internal additive frequency
\(\xi\), the operator in the **line-intercept variable** is a convolution
whose additive Fourier multipliers have absolute value exactly \(p\) at
all but two frequencies. Hence its complete \(\ell^2\)-operator norm is

\[
\boxed{p,}
\]

not \(O(\sqrt p)\).

Thus deleting the internal zero mode does not by itself create
cross-intercept almost orthogonality. A second physical coordinate
(cofactor phase, row normalization, a true nonseparable B09 modulation, or
a higher-order carrier) is still necessary.

---

## 1. Parallel natural lines and their complete Jacobi block

Fix a non-axis line slope
\[
                    \rho\in\mathbf F_p^\times
\]
and write the complete parallel family as
\[
                    L_b:\qquad B=\rho A+b,
                    \qquad b\in\mathbf F_p.
\tag{1}
\]

Parameterize a point on \(L_b\) by
\[
                    (A,B)=(u,\rho u+b).
\]

For two lines \(L_{b_0},L_{b_1}\), put
\[
                    \beta=b_1-b_0.
\]

The genuine native product-difference argument between points \(u\) and
\(v\) is, up to a fixed nonzero scalar,
\[
 -(v-u)\bigl(\rho(v-u)+\beta\bigr).
\]
The harmless global sign/scalar may be absorbed into the character.
Thus the complete line-pair kernel is
\[
 \boxed{
 K_\beta(u,v)
 =
 \chi\!\left((v-u)(\rho(v-u)+\beta)\right).
 }
\tag{2}
\]

This is exactly the parallel-line block from
\`c01-natural-potential-line-jacobi-blocks.md\` and
\`c01-parallel-potential-lines-cofactor-exit.md\`.

For fixed \(\beta\), (2) is additive convolution in
\[
                     d=v-u.
\]

---

## 2. Freeze a nonzero internal additive frequency

Use the unnormalised additive character
\[
                     e_p(x)=e^{2\pi i x/p}.
\]

At internal additive frequency \(\xi\in\mathbf F_p\), the line-pair
multiplier is
\[
 \boxed{
 M_\xi(\beta)
 =
 \sum_{d\in\mathbf F_p}
 \chi\!\left(d(\rho d+\beta)\right)e_p(\xi d).
 }
\tag{3}
\]

For each fixed pair of distinct parallel lines, Weil/Gauss gives
\[
                       |M_\xi(\beta)|\ll\sqrt p
\]
uniformly in \(\xi\) (apart from the already-understood complete-model
degeneracies). The question is whether the matrix
\[
                       (b_0,b_1)\mapsto M_\xi(b_1-b_0)
\]
has only \(O(\sqrt p)\) norm after \(\xi\ne0\) is fixed.

Because it is convolution in the line intercept, the answer is determined
exactly by its additive Fourier transform.

---

## 3. Exact Fourier transform in the line-intercept difference

For \(\zeta\in\mathbf F_p\), define
\[
 \widehat M_\xi(\zeta)
 =
 \sum_{\beta\in\mathbf F_p}
 M_\xi(\beta)e_p(-\zeta\beta).
\tag{4}
\]

Insert (3) and interchange the two sums:
\[
\begin{aligned}
\widehat M_\xi(\zeta)
&=
\sum_d
\chi(d)e_p(\xi d)
\sum_\beta
\chi(\rho d+\beta)e_p(-\zeta\beta).
\end{aligned}
\tag{5}
\]

Set
\[
                       t=\rho d+\beta.
\]
Then
\[
\begin{aligned}
\sum_\beta
\chi(\rho d+\beta)e_p(-\zeta\beta)
&=
e_p(\zeta\rho d)
\sum_t\chi(t)e_p(-\zeta t).
\end{aligned}
\tag{6}
\]

Write
\[
 G_\chi(a)
 :=
 \sum_{x\in\mathbf F_p}\chi(x)e_p(ax),
\]
with the standard extension \(\chi(0)=0\).

Since \(\chi\) is nonprincipal,
\[
                         G_\chi(0)=0,
\tag{7}
\]
and for every \(a\ne0\),
\[
                         |G_\chi(a)|=\sqrt p.
\tag{8}
\]

Equations (5)--(6) give the exact factorization
\[
 \boxed{
 \widehat M_\xi(\zeta)
 =
 G_\chi(-\zeta)\,
 G_\chi(\xi+\rho\zeta).
 }
\tag{9}
\]

This is the whole cross-intercept spectral calculation.

---

## 4. Nonzero internal frequency still has full \(p\)-scale norm

Assume
\[
                         \xi\ne0,
                         \qquad
                         \rho\ne0.
\]

By (7)--(9),
\[
\widehat M_\xi(\zeta)=0
\]
at
\[
                         \zeta=0
\]
and at
\[
                         \zeta=-\xi/\rho.
\tag{10}
\]

These two frequencies are distinct because \(\xi\ne0\).

For every other
\[
 \zeta\in\mathbf F_p
 \setminus\{0,-\xi/\rho\},
\]
both Gauss factors in (9) are nonzero, and therefore
\[
 \boxed{
 |\widehat M_\xi(\zeta)|=p.
 }
\tag{11}
\]

The convolution operator
\[
 \mathcal T_{\rho,\xi}f(b_1)
 =
 \sum_{b_0\in\mathbf F_p}
 M_\xi(b_1-b_0)f(b_0)
\tag{12}
\]
is diagonalized by the additive Fourier basis in \(b\), with multipliers
\(\widehat M_\xi(\zeta)\). Hence
\[
 \boxed{
 \|\mathcal T_{\rho,\xi}\|_{2\to2}=p.
 }
\tag{13}
\]

This holds for every nonprincipal \(\chi\), including the quadratic
character, and for every nonzero \(\xi,\rho\).

So the internal nonzero-frequency sector is not a small perturbation of the
zero-mode obstruction. It carries a complete family of \(p\)-sized
cross-intercept singular values.

---

## 5. Why this is compatible with the fixed-line-pair \(\sqrt p\) theorem

There is no contradiction between

\[
                  |M_\xi(\beta)|\ll\sqrt p
\tag{14}
\]
for every fixed line-pair difference \(\beta\), and
\[
                  \|\mathcal T_{\rho,\xi}\|=p.
\tag{15}
\]

A convolution on \(p\) intercepts may have pointwise kernel size
\(O(\sqrt p)\) while its Fourier multiplier has size \(p\).
Indeed (9) exhibits exactly that phenomenon: the \(p\)-scale operator is a
product of two \(\sqrt p\)-scale Gauss transforms.

Therefore one may not combine the existing fixed-line-pair
\(O(\sqrt p)\) bounds by a Schur/orthogonality slogan after merely deleting
the internal zero frequency.

The line-pair estimate is a **local block** theorem. Equation (13) is the
sharp complete-model aggregation obstruction.

---

## 6. Relation to the previously paid zero mode

At \(\xi=0\), the earlier checkpoint identifies the dangerous line-index
zero mode and pays it after retaining the genuine cofactor phase.

The present calculation shows that the statement

> “the remaining \(\xi\ne0\) frequencies are automatically harmless”

is false.

For \(\xi\ne0\), the line-intercept Fourier transform has only the two zero
multipliers in (10); all other frequencies are exactly \(p\)-sized.

Thus the cofactor/row/nonseparable physical structure is not merely a repair
for one exceptional \(\xi=0\) mode. Some such structure is necessary for
the whole parallel-line family.

---

## 7. Scope: this is a complete-model no-go, not a physical counterexample

Equation (13) is proved on the complete family
\[
                    \{L_b:b\in\mathbf F_p\}
\]
with every point of every line available.

The actual cubic physical support is a sparse compression of this model.
It may have a much smaller global norm.

Therefore this checkpoint does **not** show that the physical scalar
operator has norm \(p\), and it is not a counterexample to the desired
scalar eighth estimate.

What it proves is the logical obstruction:

\[
\boxed{
\text{fixed line-pair }\sqrt p
+
\text{nonzero internal frequency}
\not\Longrightarrow
\text{global cross-line }\sqrt p.
}
\tag{16}
\]

Any physical gain must visibly use information absent from the complete
parallel-line model.

---

## 8. Correct successor

The potential-line route should now retain a second physical coordinate
*before* line intercepts are coherently synthesized.

The strongest already-proved candidates are:

1. **cofactor phase**  
   fixed \((\rho,\lambda_{\rm cof})\) has only
   \(n^{-1+o(1)}\) physical mass, while potential-point/phase and
   row/phase incidences have bounded degree;

2. **original row normalization**  
   row \(\leftrightarrow\) potential-line transport is a legitimate
   \(M^{o(1)}\) Hilbert map;

3. **nonseparable B09 voltage/quotient phase**  
   unlike the native cofactor coordinate before role switch, this can
   genuinely modulate the middle edge;

4. **higher-order carrier**  
   a power-rich family of line-intercept coherences may be routed to the
   existing C4/theta or exact-carrier payment.

A useful next theorem is therefore not another one-line Weil estimate. It
should bound the **joint**
\[
        (\text{line intercept},\lambda_{\rm cof})
\]
or
\[
        (\text{line intercept},\text{B09 voltage})
\]
operator on the actual physical support, using the already-proved
two-sided bounded row/phase and potential/phase incidence.

**Scalar eighth remains OPEN.**
