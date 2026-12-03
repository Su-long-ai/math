# C01 checkpoint 13 — fixed cross anchors + exact level + B04 edge voltage have absolute cubic fibre

**Status: PROVED C01–B04 interface. Scalar eighth remains OPEN.**

This gives a direct non-coboundary successor to the canonical-line
phase/lift spread.

Consider one signed four-root transition
\[
r=(x,y,z,w)
\]
on a fixed nonzero exact level
\[
t=P(x)-P(y)-P(z)+P(w)\ne0.
\tag{1}
\]

Use the B04 native quantities
\[
r_0=z-w,
\qquad
j=x-y,
\qquad
h=j-r_0,
\tag{2}
\]
on the generic chart
\[
r_0jh\ne0.
\]

B04's all-unity edge voltage is
\[
\boxed{
\rho=\frac{r_0}{h}.
}
\tag{3}
\]

Fix the C01 cross anchors
\[
(y,z),
\]
the exact level \(t\), and one nonzero rational voltage \(\rho\).
Then:

\[
\boxed{
\#\{(x,w):
P(x)-P(y)-P(z)+P(w)=t,\ 
(z-w)/(x-y-z+w)=\rho
\}
\le3.
}
\tag{4}
\]

Thus inside one fixed-\(t\) transfer, a fixed compressed C01 endpoint cannot
support a polynomial fan at one B04 voltage.  Any such fan is automatically
voltage-rich.

---

## 1. Voltage fixes the exact gap ratio

From (2)--(3),
\[
h=\frac{r_0}{\rho},
\]
so
\[
j=r_0+h
=
\left(1+\frac1\rho\right)r_0.
\]

Put
\[
\boxed{
\beta=1+\rho^{-1}.
}
\tag{5}
\]
Then
\[
\boxed{
j=\beta r_0.
}
\tag{6}
\]

Because \(h\ne0\), the voltage \(\rho\) is finite and nonzero, so
\[
\beta\ne1.
\tag{7}
\]

Let
\[
s:=r_0=z-w.
\]
The fixed cross anchors give
\[
\boxed{
x=y+\beta s,
\qquad
w=z-s.
}
\tag{8}
\]

So a voltage slice is one exact rational affine line in the two moving
endpoints.

---

## 2. The exact carry is a genuine cubic on a voltage line

Write
\[
P(X)=AX^3+BX^2+CX+D,
\qquad A\ne0.
\]

Substitute (8) into (1):
\[
F_{\rho;y,z}(s)
:=
P(y+\beta s)-P(y)-P(z)+P(z-s)-t
=0.
\tag{9}
\]

The coefficient of \(s^3\) is
\[
\boxed{
A(\beta^3-1).
}
\tag{10}
\]

Since \(\beta\in\mathbf Q\) and \(\beta\ne1\), the equation
\[
\beta^3=1
\]
cannot hold: the only rational cube root of \(1\) is \(1\).

Therefore
\[
\boxed{
\deg_sF_{\rho;y,z}=3.
}
\tag{11}
\]

A nonzero cubic has at most three roots over the algebraic closure, so
(4) follows immediately.  Every root \(s\) fixes both \(x\) and \(w\)
through (8).

No divisor estimate, finite-field incidence theorem, or first-prime
genericity is used beyond the chart \(r_0h\ne0\).

---

## 3. Canonical B03 form of the same voltage

If the transition also carries the canonical B03 first line
\[
j=a r_0+pU,
\tag{12}
\]
then
\[
h=(a-1)r_0+pU.
\]
Hence
\[
\boxed{
\rho
=
\frac{r_0}{(a-1)r_0+pU}.
}
\tag{13}
\]

This cleanly separates the two canonical cases.

### \(U\ne0\)

For fixed \((a,U)\), equation (13) is injective in \(r_0\):
\[
\boxed{
r_0
=
\frac{\rho pU}{1-\rho(a-1)}.
}
\tag{14}
\]

Thus on one fixed canonical first line with \(U\ne0\), distinct physical
records have distinct B04 voltages.

### \(U=0\)

Then
\[
\boxed{
\rho=\frac1{a-1}
}
\tag{15}
\]
is constant on the line.

But in one fixed exact level, with
\[
K=t/p\ne0,
\]
the B03 two-lift identity
\[
K=Uq-r_0V
\]
becomes
\[
\boxed{
K=-r_0V.
}
\tag{16}
\]

Therefore every physical record has
\[
r_0\mid K
\]
in the exact integers.  Since \(K\) has polynomial height,
\[
\boxed{
\#\{r_0:U=0,\ K\text{ fixed}\}
\le\tau(|K|)
=
M^{o(1)}.
}
\tag{17}
\]

With the cross anchors fixed, each \(r_0\) fixes the physical endpoints.
Thus the constant-voltage \(U=0\) line is subpower in one fixed-\(t\) cell.

The A08.20 high-direction family remains compatible: it has fixed
\(U=0,V=-1\), but its exact carry relation \(K=r_0\) varies with the
physical parameter unless one freezes the exact level in the relevant
orientation/anchor slice; it is only a linear matching control, not a
superlinear fixed-cross-anchor fixed-level fan.

---

## 4. Full C01 compressed endpoint

Fix
\[
V_{\rm in}
=
((y,z),(v',u))
\]
and one exact carry \(t\).

On the first alternate transition, (4) gives at most three physical
completions for a fixed B04 voltage \(\rho_+\).

Each first completion fixes all of its exact pair-score data.  The second
alternate transition has opposite exact carry \(-t\), fixed cross anchors,
and only \(M^{o(1)}\) complementary pair lifts by the positive cubic
two-sum fibre theorem.

Hence
\[
\boxed{
\#\{
\text{full C01 atoms at fixed }(V_{\rm in},t,\rho_+)
\}
\le M^{o(1)}.
}
\tag{18}
\]

Symmetrically the same is true for the second-side voltage \(\rho_-\).

Therefore a fixed-compressed-endpoint fan of \(L\) atoms **inside one
genuine exact-\(t\) cell** realizes
\[
\boxed{
\gg L\,M^{-o(1)}
}
\tag{19}
\]
distinct B04 edge voltages on either chosen side.

---

## 5. Why this is stronger than phase cardinality

B01/A01's cofactor phase can vary through a linear matching without
producing cancellation; A08.20 is the mandatory control.

The B04 voltage is different.  It is the exact coefficient of the
all-\(\mu=1\) characteristic-zero path branch:
\[
\mathcal V(\mathcal P)
=
\sum_{e\in\mathcal P}
\varepsilon_e\frac{r_e}{h_e}.
\tag{20}
\]
For two common-boundary paths,
\[
\mathcal V(\mathcal P)-\mathcal V(\mathcal Q)
\]
is the first nontrivial exact-lift coefficient of the corresponding closed
return map.

Thus (19) sends a fixed-\(t\) C01 fan directly into the non-coboundary B04
quantity used by the current common-boundary theta program.

This still does **not** prove that path sums of many distinct edge voltages
are distinct.  A set of rich edge labels may have additive cancellations.
The point is that one no longer has to invent a path observable: the
existing B04 voltage already has subpower one-edge fibres in the fixed
cross-anchor exact-level geometry.

---

## 6. Exact successor

Use A05's polynomial-arm common-boundary theta in one fixed
\[
(p,t,T,\eta)
\]
cell.

The next target is an arm-voltage fibre bound:

> for fixed common graph endpoints and fixed arm length \(k\), show that
> after retaining the rooted B03 turn code / broad C02 code, one exact
> rational value
> \[
> \mathcal V(\mathcal P)
> =
> \sum_{e\in\mathcal P}\varepsilon_e r_e/h_e
> \]
> is realized by at most \(n^{o(1)}\) root-private arms, or isolate the
> first algebraic family where this fails.

Checkpoint 13 supplies the required one-edge fixed-cross-anchor fibre.
B03 supplies rooted turn-code near-injectivity.  C02 supplies broad
\((J,\Delta\Sigma,\Delta\Tau)\) conflict labels.  The unresolved work is to
compose them along the root-private arm without paying one free physical
anchor per edge.

No global STATUS.md or HANDOFF.md edit is made.
