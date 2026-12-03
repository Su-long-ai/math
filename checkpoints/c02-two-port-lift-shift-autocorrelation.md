# C02 checkpoint — two-port non-broad shifts force large same-center lift autocorrelations

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact combinatorial reduction of the simultaneous non-translation-broad branch. Scalar eighth remains OPEN at the same-center physical carrier extraction.

Continue CP88 / main broad-shift synthesis and
\`c02-dense-lift-to-shift-small-menu.md\`.

Fix one exponent-relevant terminal partner center-pair \(f\), with anchor
\(e_0\), on a synchronized strip
\[
\Gamma,\qquad |\Gamma|=K^{1+o(1)}.
\]

Assume we are in the **simultaneous non-translation-broad branch** on both
ports: after discarding only a constant/subpower fraction of the common
critical group-shift menu, there is a set
\[
\mathcal A,\qquad |\mathcal A|=K^{1-o(1)},
\]
such that for every \(a\in\mathcal A\)

- the left correspondence contains
  \[
  K^{1-\varepsilon-o(1)}
  \]
  edges with one fixed canonical lift vector \(v_a^L\);
- the right correspondence contains
  \[
  K^{1-\varepsilon-o(1)}
  \]
  edges with one fixed canonical lift vector \(v_a^R\).

Here
\[
0<\varepsilon<1/8
\]
may be fixed arbitrarily small.

Then there exist two **distinct** critical shifts
\[
a,b\in\mathcal A
\]
such that, after the anchor labels cancel, the partner \(f\) itself has:

### left same-center autocorrelation
a nonzero canonical lift difference
\[
d_L=v_a^L-v_b^L\ne0
\]
and a matching of at least
\[
\boxed{
K^{1-4\varepsilon-o(1)}
}
\]
ordered target pairs \((y,y+d_L)\) satisfying
\[
\boxed{
\ell_f(y+d_L)\ell_f(y)^{-1}=a^{-1}b;
}
\tag{1}
\]

### right same-center autocorrelation
a nonzero canonical lift difference
\[
d_R=v_a^R-v_b^R\ne0
\]
and a matching of at least
\[
\boxed{
K^{1-4\varepsilon-o(1)}
}
\]
ordered target pairs \((z,z+d_R)\) satisfying
\[
\boxed{
\rho_f(z+d_R)\rho_f(z)^{-1}=ab^{-1}.
}
\tag{2}
\]

Thus the two physical relative labels are automatically inverse:
\[
\boxed{
(a^{-1}b)(ab^{-1})=1.
}
\tag{3}
\]

For \(\varepsilon<1/8\), each side has occupancy
\[
>K^{1/2+o(1)}.
\]
So if either fixed-lift same-center relation (1) or (2) is captured by one
bounded-degree exact characteristic-zero curve in the synchronized cell,
the existing cross-prime rich-carrier theorem pays it immediately.

The important structural gain is that **the anchor center \(e_0\) has
disappeared completely**.  The remaining arithmetic object is one physical
center \(f\) and two large target-target autocorrelations at fixed nonzero
literal lift differences.

---

## 1. Left-port incidence sets

For \(a\in\mathcal A\), let
\[
E_a^L
\subset
\{x\in\Gamma:x+v_a^L\in\Gamma\}
\]
be the set of source lift states retained after the CP88/930 refinement.
Thus
\[
|E_a^L|
\ge
K^{1-\varepsilon-o(1)}.
\tag{4}
\]

For every \(x\in E_a^L\),
\[
\ell_{e_0}(x)
=
a\,\ell_f(x+v_a^L).
\tag{5}
\]

The notation \(\ell_c(x)\) means the physical one-port label attached to
the unique strip record with canonical lift state \(x\), after the fixed
finite role choice.

Different critical shifts have disjoint **ordered physical edges**, but their
source domains \(E_a^L\) may overlap.

---

## 2. A pair of critical shifts has a large common left domain

Put
\[
d_L(x)
=
\#\{a\in\mathcal A:x\in E_a^L\}.
\]

Let
\[
R=|\mathcal A|,
\qquad
m=\min_a|E_a^L|.
\]
Then
\[
\sum_x d_L(x)\ge Rm.
\]

Cauchy gives
\[
\sum_x d_L(x)^2
\ge
\frac{R^2m^2}{|\Gamma|}
=
K^{3-2\varepsilon-o(1)}.
\]
Hence
\[
\sum_{a\ne b}|E_a^L\cap E_b^L|
=
\sum_x d_L(x)(d_L(x)-1)
\ge
K^{3-2\varepsilon-o(1)}.
\tag{6}
\]

Averaging over \(R(R-1)=K^{2-o(1)}\) ordered pairs gives some
\[
a\ne b
\]
with
\[
|E_a^L\cap E_b^L|
\ge
K^{1-2\varepsilon-o(1)}.
\tag{7}
\]

For the simultaneous two-port theorem below we will use a product version
which loses another \(2\varepsilon\), but (7) is already a useful one-port
statement.

---

## 3. Anchor cancellation on an overlap

Take
\[
x\in E_a^L\cap E_b^L.
\]
Equation (5) for \(a\) and \(b\) gives
\[
a\,\ell_f(x+v_a^L)
=
b\,\ell_f(x+v_b^L).
\]
Therefore
\[
\boxed{
\ell_f(x+v_a^L)
\ell_f(x+v_b^L)^{-1}
=
a^{-1}b.
}
\tag{8}
\]

Set
\[
y=x+v_b^L,
\qquad
d_L=v_a^L-v_b^L.
\]
Then (8) is exactly (1).

If
\[
v_a^L=v_b^L,
\]
the two ordered physical edges from the same \(x\) would be identical.
A physical ordered pair carries one unique quotient shift, so distinct
\(a,b\) cannot both occur on that edge. Thus a nonempty overlap forces
\[
d_L\ne0.
\tag{9}
\]

Distinct \(x\)'s give distinct \(y\)'s, so the resulting target pairs form a
matching at the fixed canonical translation \(d_L\).

---

## 4. Use the same pair of shifts on both ports

For each \(a\), define analogously the right source-domain set
\[
E_a^R,
\qquad
|E_a^R|
\ge
K^{1-\varepsilon-o(1)},
\]
with
\[
\rho_{e_0}(x)
=
a^{-1}\rho_f(x+v_a^R).
\tag{10}
\]

Consider the Cartesian incidence set
\[
P_a=E_a^L\times E_a^R
\subset
\Gamma^2.
\]
It has
\[
|P_a|\ge K^{2-2\varepsilon-o(1)}.
\]

Let
\[
D(x,z)
=
\#\{a:(x,z)\in P_a\}.
\]
Then
\[
\sum_{x,z}D(x,z)
\ge
R K^{2-2\varepsilon-o(1)}
=
K^{3-2\varepsilon-o(1)}.
\]

Since
\[
|\Gamma^2|=K^{2+o(1)},
\]
Cauchy gives
\[
\sum_{x,z}D(x,z)^2
\ge
K^{4-4\varepsilon-o(1)}.
\]
Equivalently,
\[
\sum_{a\ne b}
|E_a^L\cap E_b^L|
|E_a^R\cap E_b^R|
\ge
K^{4-4\varepsilon-o(1)}.
\tag{11}
\]

Averaging over \(K^{2-o(1)}\) ordered shift pairs gives distinct
\[
a,b
\]
such that
\[
|E_a^L\cap E_b^L|
|E_a^R\cap E_b^R|
\ge
K^{2-4\varepsilon-o(1)}.
\tag{12}
\]

Each factor is at most \(K^{1+o(1)}\). Therefore **both** factors satisfy
\[
\boxed{
|E_a^L\cap E_b^L|,
\ |E_a^R\cap E_b^R|
\ge
K^{1-4\varepsilon-o(1)}.
}
\tag{13}
\]

This is the claimed simultaneous pair.

---

## 5. Right-port anchor cancellation

For
\[
x\in E_a^R\cap E_b^R,
\]
equation (10) gives
\[
a^{-1}\rho_f(x+v_a^R)
=
b^{-1}\rho_f(x+v_b^R).
\]
Hence
\[
\rho_f(x+v_a^R)
\rho_f(x+v_b^R)^{-1}
=
ab^{-1}.
\tag{14}
\]

Putting
\[
z=x+v_b^R,
\qquad
d_R=v_a^R-v_b^R
\]
gives (2).

As on the left, nonempty overlap with \(a\ne b\) forces
\[
d_R\ne0.
\]

Equations (8) and (14) give the inverse relation (3).

---

## 6. Physical interpretation

The canonical lift difference
\[
d=(\Delta\rho,\Delta L)
\]
retains simultaneously:

- a literal exact score translation
  \[
  U=\Delta\rho+pq\,\Delta L;
  \]
- the genuine q-column shift;
- the p-row congruence;
- the canonical CRT wrap;
- the integer lift jump.

Therefore (1)--(2) are not abstract label autocorrelations.

They are **same-center physical target-target correspondences at a fixed
nonzero exact CRT lift difference**.

The cross-center ambiguity which produced CP73 has disappeared.

---

## 7. Relation to the two current terminal branches

The main broad-shift synthesis leaves:

1. at least one port is translation-broad on a near-linear critical-shift
   menu; or
2. the exact strip score set has the low-doubling/lift-graph structure and
   both ports admit the popular-vector refinement.

This checkpoint applies to branch 2 after taking the common non-broad
critical-shift subfamily.

Thus branch 2 can be sharpened to:

> one physical center \(f\) supports two power-rich same-center
> target-target matchings at fixed nonzero canonical lift differences, whose
> physical one-port relative labels are inverse.

For \(\varepsilon<1/8\), both matchings are already above the
\(\sqrt K\) occupancy threshold needed by the cross-prime carrier payment
**once a bounded-degree exact curve is extracted**.

---

## 8. Exact successor

The next theorem is now local to one center.

Fix:

- one center \(f\);
- one nonzero canonical target lift difference \(d\);
- one nontrivial relative one-port label \(b\in G_q\).

Study the physical relation
\[
\boxed{
y,\ y+d\in\Gamma,
\qquad
\ell_f(y+d)\ell_f(y)^{-1}=b.
}
\tag{15}
\]

Useful outcomes are:

1. **exact carrier extraction:** a \(K^{1/2+\delta}\)-rich relation (15)
   lies on one bounded-degree characteristic-zero curve;
2. **strict incidence saving:** (15) has \(o(K^{1/2+\delta})\) physical
   pairs outside paid carriers;
3. **counterfamily:** construct a synchronized cubic strip where (15) has
   power-rich matching size without an exact low-degree carrier.

The same problem exists on the right port, with the inverse label.
The simultaneous inverse pair (1)--(3) should be retained if one-port
carrier extraction alone is insufficient.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
