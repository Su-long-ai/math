# Companion-complete heavy derivative: modular curve is not yet an exact carrier

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exponent audit / projection guardrail.  The companion-complete branch is genuinely curve-scale modulo the native second prime, but the standard two-prime determinant lift is still short by an exact factor two at critical height.  Scalar eighth remains OPEN.

The heavy one-port derivative dichotomy on main has an attractive concentrated
branch.

Fix:

* one exact nonzero record level \(h\);
* one nonzero canonical exact score translation \(U\);
* one physical center \(e\);
* one first-port derivative value \(b\in G_q\);
* one companion-port derivative value \(c\in G_q\).

On
\[
K^{1-\delta-o(1)}
\]
actual ordered record pairs
\[
(s,s')
\]
one has
\[
S(s')-S(s)=U,
\]
\[
\partial\ell_e(s,s')=b,
\qquad
\partial\rho_e(s,s')=c.
\tag{1}
\]

C04 correctly observes that this is **dimensionally curve-scale** over
\(\mathbf F_q\): the exact pair-record ambient has dimension five and the
two \(G_q=\mathbf G_a\times\mathbf G_m\) labels contribute four scalar
congruence equations.

The missing point is that the terminal cross-prime theorem requires a
bounded-degree **characteristic-zero** curve, not merely a modular curve.

This note quantifies the gap.

## 1. Exact ambient dimension

Let
\[
V_h
=
\{r=(a,a_2;v,v_2):
P(a)+P(a_2)-P(v)-P(v_2)=h\}.
\]
Every live component has dimension three.

For two records at fixed exact score translation
\[
S(s')-S(s)=U,
\]
the pair variety
\[
X_{h,U}
\subset
V_h\times V_h
\]
has
\[
\boxed{\dim X_{h,U}=5}
\tag{2}
\]
on the live chart.

Let the physical root height be
\[
B\asymp M.
\]
At the critical scale,
\[
p,q\asymp n,
\qquad
M=n^{2+o(1)},
\]
so
\[
\boxed{p,q=B^{1/2+o(1)}}.
\tag{3}
\]

## 2. Native q companion-complete fibre has codimension four

Fixing
\[
\partial\ell_e=b,
\qquad
\partial\rho_e=c
\]
gives four bounded-degree rational scalar equations modulo \(q\), away from
the standard denominator/zero-phase charts.

On the generic companion-complete chart their Jacobian rank is at most four
and is expected to be four.  Grant the strongest possible case:
\[
\boxed{\operatorname{codim}_{X_{h,U}}W_q=4.}
\tag{4}
\]

Thus the reduction modulo \(q\) is a curve.

This is the legitimate content of “curve-scale”.

## 3. The first-prime row contributes only one further normal direction

Inside the exact pair variety \(X_{h,U}\), the two records lie in the
synchronized first-prime score rows.

Because the exact score translation \(U\) is already fixed, prescribing the
upper score residue of the first record modulo \(p\) automatically
prescribes that of the second:
\[
S(s')\equiv S(s)+U\pmod p.
\]

So the first-prime row data contributes only
\[
\boxed{\operatorname{codim}_{X_{h,U}}W_p=1.}
\tag{5}
\]

Counting two p-row labels as two independent p-adic equations would double
charge the exact translation.

## 4. Degree-E determinant budget in dimension five

Let \(\mathcal P_E\) be the restrictions to \(X_{h,U}\) of integer
polynomials of degree at most \(E\).

For a fixed-degree five-dimensional affine variety,
\[
N(E)=cE^5+O(E^4).
\]

The total degree of a graded monomial basis has leading size
\[
\boxed{
S_{\rm arch}(E)
=
\left(\frac56+o(1)\right)E\,N(E).
}
\tag{6}
\]

Hence an evaluation determinant on integer points of coordinate height
\(B\) has Hadamard scale
\[
|\Delta_E|
\le
B^{(5/6+o(1))EN(E)}.
\tag{7}
\]

For a smooth codimension-\(c\) congruence subvariety of a five-dimensional
local chart, the standard ideal-order filtration contributes
\[
\boxed{
S_c(E)
=
\left(\frac{c}{6}+o(1)\right)E\,N(E).
}
\tag{8}
\]

Therefore the q-curve contributes at most
\[
S_q(E)
=
\left(\frac46+o(1)\right)E\,N(E),
\tag{9}
\]
and the p-row contributes
\[
S_p(E)
=
\left(\frac16+o(1)\right)E\,N(E).
\tag{10}
\]

## 5. Critical-height comparison: again exactly one half

Using
\[
\log_Bp=\log_Bq=\frac12+o(1),
\]
the guaranteed B-exponent from the two congruence systems is
\[
\begin{aligned}
\frac12
\left(
\frac46+\frac16
\right)EN(E)
&=
\boxed{
\left(\frac5{12}+o(1)\right)EN(E).
}
\end{aligned}
\tag{11}
\]

The archimedean exponent is
\[
\boxed{
\left(\frac56+o(1)\right)EN(E).
}
\tag{12}
\]

Hence
\[
\boxed{
\text{naive companion-complete p/q determinant divisibility}
=
\frac12
\times
\text{the required Hadamard exponent}.
}
\tag{13}
\]

Increasing \(E\) cannot repair the ratio.

This is the exact five-dimensional analogue of the existing
three-dimensional \(3/8\) versus \(3/4\) determinant barrier.

## 6. Consequence: Branch A is not automatically paid by the terminal-curve theorem

The following implication is **not** presently justified:
\[
\text{many pairs with fixed }(U,b,c)\bmod q
\Longrightarrow
\text{one exact bounded-degree curve}.
\tag{14}
\]

What is proved is only:
\[
\boxed{
\text{fixed companion-complete labels}
\Longrightarrow
\text{bounded-degree modular q-curve}.
}
\tag{15}
\]

The cross-prime rich-carrier theorem becomes applicable only after a
characteristic-zero curve has been independently extracted.

So the phrase “route Branch A to terminal exact-curve payment” must be read
as a successor target, not as an already-completed arrow.

## 7. How much extra depth would repair the elementary determinant

The ledger also shows exactly what would be sufficient.

### One extra root-scale normal direction

If a third independent root-scale congruence contributes one further normal
direction, the divisor exponent becomes
\[
\frac12\frac{6}{6}EN(E)
=
\frac12 EN(E),
\]
still below \(5/6\).  Thus **one extra depth-one scalar congruence is not
enough** in the equal-box determinant.

### q²-depth on all four companion coordinates

If the four q-label equations are genuinely known modulo \(q^2\), their
contribution is doubled:
\[
1\cdot\frac46 EN(E)
+
\frac12\frac16 EN(E)
=
\boxed{\frac34 EN(E)},
\tag{16}
\]
still below
\[
\frac56 EN(E).
\]

So even full q² depth on the two-port label is short by
\[
\frac1{12}EN(E).
\]

### q² depth plus one additional independent root-scale normal

Adding one further codimension-one root-scale condition contributes
\[
\frac1{12}EN(E),
\]
bringing the leading exponents exactly to the Hadamard threshold:
\[
\boxed{
\frac34+\frac1{12}
=
\frac56.
}
\tag{17}
\]

To force vanishing robustly one still wants fixed slack, deeper depth, a
smaller archimedean box, or an exact dimension reduction.

Thus a viable elementary exactification package is roughly:
\[
\boxed{
\text{four q-label coordinates to depth }q^2
+
\text{one extra independent root-scale normal}
+
\text{slack}.
}
\tag{18}
\]

This is much stronger than the currently proved companion-complete data.

## 8. Legal ways forward

The companion-complete concentrated branch now has four honest successor
types.

1. **Exact integer relation first.**  
   Produce one genuine characteristic-zero equation from an exact carry,
   score, stationary length, or raw moment.  Reducing ambient dimension
   before the determinant may change the budget materially.

2. **Deeper physical label depth.**  
   Obtain genuine q-adic depth beyond the first residue digit on the same
   two-port derivative equations.  Score-phase coherence alone does not
   count.

3. **Independent additional modulus on the same pair.**  
   Supply another actual physical prime/modulus relation whose normal
   direction is independent after the exact \(U\) constraint.

4. **Direct arithmetic incidence.**  
   Bypass modular-to-exact lifting and bound the integer points in the
   companion-complete modular curve using the synchronized CRT lift,
   private-prime data, or another exact physical structure.

## 9. Updated supplier guardrail

The generic heavy-derivative route now has two distinct unresolved pieces:

* **companion broad:** genuine arithmetic delocalization, but not a free
  CP20 operator saving because of port polarization;
* **companion concentrated:** genuine modular curve, but not yet an exact
  terminal curve.

Neither may be declared paid without an additional physical bridge.

This sharpens the exactification target for the multi-prime supplier
program.
