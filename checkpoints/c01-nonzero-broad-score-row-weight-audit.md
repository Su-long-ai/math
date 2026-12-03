# C01 checkpoint — exact row-weight audit of the nonzero broad-score low-doubling carrier

**Status: PROVED weighted dichotomy for the physical broad-score carrier. Scalar eighth remains OPEN.**

The preceding checkpoint constructs, for the pure cubic \(P(X)=X^3\) at a
retained prime \(p\equiv11\pmod{12}\), a physical score-one carrier
\[
\mathcal X_{\rm code}
=
\{(1,a,b):a,b\in Y,\ a\ne b\}
\]
with
\[
|Y|=r\asymp \sqrt p,\qquad |Y-Y|=O(r),
\]
on a root set of size
\[
n=2r.
\]

That support-level construction did not yet audit the genuine first-prime
row normalization.

This checkpoint gives an exact formula for those row populations and shows
that the only possible suppression is the additive energy of one endpoint
score set.

Let the selected score-one pair attached to \(a\in Y\) be
\[
U_a=(x_a,w_a),
\qquad
x_a^3+w_a^3=1.
\]
Put
\[
\boxed{
X=\{x_a^3:a\in Y\}\subset\mathbf F_p.
}
\tag{1}
\]

Then the cube scores of the full selected root set are exactly
\[
\boxed{
B=X\sqcup(1-X).
}
\tag{2}
\]
The union is disjoint because the selected score-one pairs are mutually
endpoint-disjoint and the cube map is injective.

For \(g\ne0\), write
\[
m_g=r_{X-X}(g)
\tag{3}
\]
for the number of constructed Cartesian records in original row \(g\).

The **full** physical row population on the root set is
\[
\boxed{
N_g
=
2r_{X-X}(g)
+
r_{X+X}(g+1)
+
r_{X+X}(1-g).
}
\tag{4}
\]

Consequently the total genuine A01 mass of the constructed carrier is
\[
\boxed{
\mu_{\rm car}
=
\frac1{n^2}
\sum_{g\ne0}\frac{m_g}{N_g}.
}
\tag{5}
\]

Let
\[
E^+(X)
=
\sum_g r_{X-X}(g)^2.
\tag{6}
\]

Then
\[
\boxed{
\mu_{\rm car}
\ge
\frac{(r-1)^2}{16\,E^+(X)}.
}
\tag{7}
\]

Equivalently, if
\[
E^+(X)=K_Er^2,
\]
then
\[
\boxed{
\mu_{\rm car}
\ge
\frac1{16K_E}
\left(1-\frac1r\right)^2.
}
\tag{8}
\]

Thus:

- if \(X\) has Sidon-scale energy
  \[
  E^+(X)\le r^{2+o(1)},
  \]
  the broad-score support countermodel retains
  \[
  \boxed{\mu_{\rm car}\ge r^{-o(1)}}
  \]
  of genuine row-normalized mass;
- if the row weights suppress the carrier by a fixed power
  \[
  \mu_{\rm car}\le r^{-\delta},
  \]
  then necessarily
  \[
  \boxed{
  E^+(X)\ge r^{2+\delta-o(1)}.
  }
  \tag{9}
  \]

So the reciprocal-row normalization does **not** automatically destroy the
support countermodel.  It converts the problem into one explicit additive
energy of the first-end cubic scores.

---

## 1. Original rows of the Cartesian carrier

Index the selected score-one pairs by
\[
i=1,\ldots,r
\]
and write
\[
a_i=x_i^3,\qquad
w_i^3=1-a_i.
\]

The Cartesian record
\[
q_{i,j}
=
(x_i,x_j,w_j,w_i),
\qquad i\ne j,
\]
lies in original row
\[
g_{ij}
=
x_i^3-x_j^3
=
a_i-a_j.
\tag{10}
\]

Hence the number of constructed records in row \(g\ne0\) is exactly
\[
\boxed{
m_g
=
\#\{(i,j):a_i-a_j=g\}
=
r_{X-X}(g).
}
\tag{11}
\]

Also
\[
\sum_{g\ne0}m_g
=
r(r-1).
\tag{12}
\]

---

## 2. Full row population on the selected root set

The full first-prime root score set is
\[
B
=
X\cup(1-X).
\]

For \(g\ne0\),
\[
N_g
=
r_{B-B}(g).
\tag{13}
\]

Expand the four difference types.

### X minus X
\[
r_{X-X}(g).
\]

### (1-X) minus (1-X)

The equation
\[
(1-a)-(1-b)=g
\]
is
\[
b-a=g.
\]
By swapping the ordered variables,
\[
r_{X-X}(-g)=r_{X-X}(g).
\]
Hence this contributes another
\[
r_{X-X}(g).
\]

### X minus (1-X)

\[
a-(1-b)=g
\iff
a+b=g+1.
\]
Contribution:
\[
r_{X+X}(g+1).
\]

### (1-X) minus X

\[
(1-a)-b=g
\iff
a+b=1-g.
\]
Contribution:
\[
r_{X+X}(1-g).
\]

Adding gives (4).

No approximation or dyadic replacement is involved.

---

## 3. Genuine carrier mass

One selected record \(q_{i,j}\) in row \(g\) has genuine A01 positive mass
\[
\frac1{n^2N_g}.
\tag{14}
\]

Therefore, summing the constructed records,
\[
\mu_{\rm car}
=
\sum_{g\ne0}
m_g\frac1{n^2N_g},
\]
which is (5).

This is a lower bound for the mass of the full physical three-code measure,
because the latter may contain additional records outside the constructed
Cartesian subfamily.

---

## 4. Weighted Cauchy reduces the row audit to one mixed energy

Put
\[
M_0
=
\sum_{g\ne0}m_g
=
r(r-1).
\]

Cauchy gives
\[
\left(\sum_{g\ne0}m_g\right)^2
\le
\left(\sum_{g\ne0}\frac{m_g}{N_g}\right)
\left(\sum_{g\ne0}m_gN_g\right).
\tag{15}
\]

Hence
\[
\boxed{
\sum_{g\ne0}\frac{m_g}{N_g}
\ge
\frac{r^2(r-1)^2}{H},
}
\tag{16}
\]
where
\[
H
:=
\sum_{g\ne0}m_gN_g.
\tag{17}
\]

Using (4),
\[
\begin{aligned}
H
={}&
2\sum_{g\ne0}r_{X-X}(g)^2\\
&+
\sum_{g\ne0}
r_{X-X}(g)r_{X+X}(g+1)\\
&+
\sum_{g\ne0}
r_{X-X}(g)r_{X+X}(1-g).
\end{aligned}
\tag{18}
\]

---

## 5. Every term in H is controlled by E+(X)

The first term is at most
\[
2E^+(X).
\]

For the first mixed term, Cauchy gives
\[
\begin{aligned}
\sum_g
r_{X-X}(g)r_{X+X}(g+1)
&\le
\left(\sum_g r_{X-X}(g)^2\right)^{1/2}
\left(\sum_g r_{X+X}(g+1)^2\right)^{1/2}\\
&=
E^+(X),
\end{aligned}
\tag{19}
\]
because additive difference energy and additive sum energy are equal:
\[
\sum_g r_{X-X}(g)^2
=
\sum_s r_{X+X}(s)^2
=
E^+(X).
\]

The second mixed term is identical after the affine change
\[
s=1-g.
\]
Therefore
\[
\boxed{
H\le4E^+(X).
}
\tag{20}
\]

Insert (20) into (16):
\[
\sum_{g\ne0}\frac{m_g}{N_g}
\ge
\frac{r^2(r-1)^2}{4E^+(X)}.
\tag{21}
\]

Since
\[
n=2r,
\]
divide by \(n^2=4r^2\):
\[
\boxed{
\mu_{\rm car}
\ge
\frac{(r-1)^2}{16E^+(X)}.
}
\tag{22}
\]

This is (7).

---

## 6. Exact dichotomy

Define the normalized additive-energy factor
\[
K_E
=
\frac{E^+(X)}{r^2}.
\tag{23}
\]

Then
\[
1\le K_E\le r
\]
and (22) is
\[
\mu_{\rm car}
\ge
\frac{(1-1/r)^2}{16K_E}.
\]

Therefore one of two things happens.

### Low-energy X

If
\[
K_E=r^{o(1)},
\]
then
\[
\boxed{
\mu_{\rm car}\ge r^{-o(1)}.
}
\tag{24}
\]

So the nonzero broad-score, constant-doubling physical carrier also survives
the **actual reciprocal-row normalization** at critical/subpower scale.

This still does not prove scalar-eighth failure: signed native
\((\gamma,\chi)\) cancellation may pay it.

### High-energy X

If
\[
\mu_{\rm car}\le r^{-\delta},
\]
then (22) forces
\[
K_E\ge r^{\delta-o(1)}
\]
and hence
\[
\boxed{
E^+(X)\ge r^{2+\delta-o(1)}.
}
\tag{25}
\]

By BSG, this produces a polynomially large subset
\[
X'\subset X
\]
with polynomial/subpower small additive doubling.

But the selected potential set \(Y\) already lies in one short interval and
has constant additive doubling.

Thus the only way row normalization can suppress the broad-score carrier is
to force **simultaneous additive structure in the two algebraically linked
coordinates**
\[
x^3\in X,
\qquad
3(x^2+w^2)\in Y,
\qquad
x^3+w^3=1.
\tag{26}
\]

This is a strictly sharper arithmetic successor than trying to eliminate
low-doubling \(Y\) alone.

---

## 7. Finite fixtures

The companion regression computes the exact selected carrier, full root-row
populations, additive energy \(E^+(X)\), and the bound (22).

For the retained-prime fixtures from the support construction it observes
small row populations and a stable positive normalized carrier mass.

Typical values are:

- \(p=1019\): \(r=18\), \(n=36\), max row population \(6\),
  carrier mass about \(0.087\);
- \(p=2039\): \(r=26\), \(n=52\), max row population \(8\),
  carrier mass about \(0.089\);
- \(p=5003\): \(r=42\), \(n=84\), max row population \(8\),
  carrier mass about \(0.089\);
- \(p=10007\): \(r=57\), \(n=114\), max row population \(10\),
  carrier mass about \(0.089\).

These are finite regressions, not an asymptotic proof of the low-energy
branch.  They show that row normalization does not visibly destroy the
physical carrier and motivate the dichotomy above.

---

## 8. Consequence for route selection

The broad-score support branch cannot be closed by:

- \(S_3\) monodromy alone;
- low-doubling exclusion in the potential coordinate;
- reciprocal-row normalization alone.

The valid next arithmetic target is now:

> for the score-one algebraic relation
> \[
> x^3+w^3=1,
> \]
> rule out simultaneous critical additive structure of
> \[
> X=\{x^3\}
> \quad\text{and}\quad
> Y=\{3(x^2+w^2)\}
> \]
> on a large endpoint-disjoint selection, or exploit that simultaneous
> structure with the genuine native character/voltage operator.

No global STATUS.md / HANDOFF.md edit is made.
