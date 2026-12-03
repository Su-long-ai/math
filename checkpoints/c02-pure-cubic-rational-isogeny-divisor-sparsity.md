# C02 checkpoint — every rational pure-cubic genus-one row correspondence is divisor-sparse at fixed exact level

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED characteristic-zero pure-cubic genus-one payment. Scalar eighth remains OPEN on higher-genus / non-graph carriers and on proving that the modular heavy-book inverse lifts to such a rational correspondence.

Main already proves that a literal rational homogeneous scaling
\[
(x,y)\longmapsto c(x,y)
\]
between the pure-cubic exact score rows
\[
\mathcal C_S:\ x^3+y^3=S,
\qquad
\mathcal C_{S-h}:\ x^3+y^3=S-h
\]
forces
\[
\frac{S-h}{S}\in(\mathbf Q^\times)^3
\]
and therefore
\[
b^3-a^3\mid h
\]
after writing the ratio as \((a/b)^3\).  This leaves only \(|h|^{o(1)}\) exact scores.

The present checkpoint upgrades that payment:

\[
\boxed{
\text{for pure cubic, every }\mathbf Q\text{-rational isogeny between }
\mathcal C_S
\text{ and }
\mathcal C_{S-h}
\text{ already forces the same cube-ratio condition.}
}
\]

In fact no degree bound is needed.

Consequently any \(\mathbf Q\)-defined genus-one correspondence whose two nonconstant projections land on the two exact rows is also paid, because the induced maps on Jacobians make the two rows \(\mathbf Q\)-isogenous.

Thus the pure-cubic \(j=0\) exception in the finite-field row-isogeny argument is a **finite-field phenomenon**.  Once an exact characteristic-zero genus-one carrier is supplied, the fixed nonzero literal level \(h\) collapses the entire rational isogeny lane to a divisor-subpower score menu.

---

## 1. Fermat score row as a Mordell curve

Assume
\[
S\in\mathbf Q^\times.
\]

The smooth projective closure of
\[
\mathcal C_S:\ x^3+y^3=S
\]
has the rational point at infinity
\[
[1:-1:0],
\]
so it is an elliptic curve over \(\mathbf Q\).

Put
\[
u=x+y,
\qquad
v=x-y.
\]
Then
\[
x^3+y^3=\frac{u^3+3uv^2}{4},
\]
hence
\[
u^3+3uv^2=4S.
\tag{1}
\]

On the chart \(u\ne0\), define
\[
\boxed{
X=\frac{12S}{u},
\qquad
Y=\frac{36Sv}{u}.
}
\tag{2}
\]

From (1),
\[
3v^2=\frac{4S}{u}-u^2.
\]
Therefore
\[
Y^2
=
1296S^2\frac{v^2}{u^2}
=
432S^2
\left(
\frac{4S}{u^3}-1
\right)
=
X^3-432S^2.
\]

So
\[
\boxed{
\mathcal C_S
\sim_{\mathbf Q}
E_{B_S}:
Y^2=X^3+B_S,
\qquad
B_S=-432S^2.
}
\tag{3}
\]

The inverse birational map is rational, so the elliptic curves are \(\mathbf Q\)-isomorphic after smooth projective completion.

---

## 2. Classification of rational isogenies between \(j=0\) Mordell curves

We record a self-contained standard lemma.

Let
\[
E_B:y^2=x^3+B,
\qquad
E_C:y^2=x^3+C,
\qquad
B,C\in\mathbf Q^\times.
\]

Then
\[
\boxed{
E_B\sim_{\mathbf Q\text{-isog}}E_C
\iff
C=u^6B
\quad\text{or}\quad
C=-27u^6B
\quad
\text{for some }u\in\mathbf Q^\times.
}
\tag{4}
\]

The forward inclusion has two pieces.

### 2.1 The two displayed classes are isogenous

If
\[
C=u^6B,
\]
the change
\[
(x,y)\mapsto(u^2x,u^3y)
\]
is a \(\mathbf Q\)-isomorphism.

There is also the standard rational \(3\)-isogeny
\[
E_B\longrightarrow E_{-27B},
\]
for example
\[
(x,y)
\longmapsto
\left(
x+\frac{4B}{x^2},
\;
y\left(1-\frac{8B}{x^3}\right)
\right)
\]
on the affine live chart.  Composing with a sixth-power scaling gives every
\[
C=-27u^6B.
\]

### 2.2 Converse

Assume
\[
\phi:E_B\to E_C
\]
is a \(\mathbf Q\)-isogeny.

Choose
\[
v\in\overline{\mathbf Q}^\times
\]
with
\[
C=Bv^6.
\]
Then
\[
\psi:E_B\to E_C,
\qquad
(x,y)\mapsto(v^2x,v^3y)
\]
is an isomorphism over \(\overline{\mathbf Q}\).

Put
\[
\alpha=\psi^{-1}\circ\phi
\in
\operatorname{End}_{\overline{\mathbf Q}}(E_B).
\]

For a \(j=0\) elliptic curve,
\[
\operatorname{End}_{\overline{\mathbf Q}}(E_B)
=
\mathbf Z[\zeta_3],
\]
and every geometric endomorphism is defined over
\[
K=\mathbf Q(\sqrt{-3}).
\]

For
\[
\sigma\in G_K,
\]
we have
\[
\alpha^\sigma=\alpha,
\qquad
\phi^\sigma=\phi.
\]
Since
\[
\phi=\psi\circ\alpha,
\]
also
\[
\phi
=
\psi^\sigma\circ\alpha.
\]
The isogeny \(\alpha\) is surjective, hence
\[
\psi^\sigma=\psi.
\]
So
\[
\psi
\]
is defined over \(K\), and therefore
\[
v\in K.
\]

Write
\[
v=a+b\sqrt{-3},
\qquad
a,b\in\mathbf Q.
\]
The \(\sqrt{-3}\)-coefficient of \(v^6\) is
\[
6a(a-3b)(a-b)b(a+b)(a+3b).
\tag{5}
\]
Because
\[
v^6=C/B\in\mathbf Q,
\]
one of the six factors in (5) vanishes.

Checking the six cases gives
\[
\boxed{
v^6=u^6
\quad\text{or}\quad
v^6=-27u^6
}
\tag{6}
\]
for some
\[
u\in\mathbf Q^\times.
\]

This proves (4).

---

## 3. Apply the classification to pure-cubic score rows

Take
\[
T=S-h,
\qquad
S,T\ne0.
\]

By (3),
\[
\mathcal C_S
\sim_{\mathbf Q}
E_{-432S^2},
\]
\[
\mathcal C_T
\sim_{\mathbf Q}
E_{-432T^2}.
\]

If the two score rows are \(\mathbf Q\)-isogenous, (4) gives either
\[
-432T^2
=
u^6(-432S^2),
\]
or
\[
-432T^2
=
-27u^6(-432S^2).
\]

The second alternative would imply
\[
\left(\frac TS\right)^2
=
-27u^6.
\tag{7}
\]

The left side is a nonzero rational square, while the right side is negative in the real ordering of \(\mathbf Q\).  Hence (7) is impossible.

Therefore
\[
\left(\frac TS\right)^2=u^6.
\]
Thus
\[
\frac TS=\pm u^3.
\]
But \(-u^3=(-u)^3\), so in either case
\[
\boxed{
\frac{S-h}{S}
=
c^3
}
\tag{8}
\]
for some
\[
c\in\mathbf Q^\times.
\]

Hence **every rational isogeny falls into the same cube-ratio lane as homogeneous plane scaling.**

---

## 4. Fixed exact \(h\) gives a divisor-subpower score menu

Write
\[
c=\frac ab
\]
in lowest terms.

Equation (8) gives
\[
S-h=\frac{a^3}{b^3}S,
\]
hence
\[
S(b^3-a^3)=hb^3.
\tag{9}
\]

Since
\[
\gcd(a,b)=1,
\]
we have
\[
\gcd(b^3-a^3,b)=1.
\]
Therefore
\[
\boxed{
b^3-a^3\mid h.
}
\tag{10}
\]

As in the existing homogeneous-scaling checkpoint, fixing
\[
d=b^3-a^3\mid h
\]
leaves only divisor-subpower many coprime pairs \((a,b)\), and once \(a/b\) is fixed,
\[
\boxed{
S=\frac{hb^3}{b^3-a^3}
}
\tag{11}
\]
is determined.

Thus for polynomial-height \(h\),
\[
\boxed{
\#\{
S:
\mathcal C_S
\text{ and }
\mathcal C_{S-h}
\text{ are }\mathbf Q\text{-isogenous}
\}
=
|h|^{o(1)}.
}
\tag{12}
\]

No isogeny-degree cutoff is needed.

---

## 5. Genus-one correspondences are also paid

Let
\[
\Gamma
\subset
\mathcal C_S\times\mathcal C_{S-h}
\]
be a \(\mathbf Q\)-defined irreducible correspondence whose normalization
\[
\widetilde\Gamma
\]
has genus one and whose two projections are nonconstant.

A rational point on \(\widetilde\Gamma\) is not required.

Each projection induces a nonzero homomorphism of Jacobians over \(\mathbf Q\):
\[
J(\widetilde\Gamma)\to J(\mathcal C_S),
\]
\[
J(\widetilde\Gamma)\to J(\mathcal C_{S-h}).
\]

All three Jacobians are elliptic curves.  The nonzero homomorphisms are isogenies onto their images, so
\[
J(\mathcal C_S)
\quad\text{and}\quad
J(\mathcal C_{S-h})
\]
are \(\mathbf Q\)-isogenous.

By Sections 3--4, \(S\) belongs to the divisor-subpower menu (12).

Therefore
\[
\boxed{
\text{every }\mathbf Q\text{-defined genus-one exact pure-cubic correspondence at fixed }h
\text{ is paid.}
}
\tag{13}
\]

This strictly extends the existing homogeneous-graph payment.

---

## 6. Interface with the current heavy-strip frontier

The power-dominant CRT strip may assume smooth p-score rows after the singular-row baseline cut.

For pure cubic, finite-field row \(j\)-invariants are all zero, so modular isogeny sparsity cannot distinguish them.

The present theorem says:

> if the synchronized inverse can be lifted from its finite-field/modular carrier to a \(\mathbf Q\)-defined genus-one correspondence between the **exact score rows**
> \[
> \mathcal C_S,\ \mathcal C_{S-h},
> \]
> then the entire lane is already subpower in \(S\).

Thus the pure and nonpure genus-one sectors now have parallel exact payments:

- \(\kappa\ne0\): bounded row menu from nonzero-shift \(j\)-variation / bounded isogeny degree;
- \(\kappa=0\): divisor-subpower exact score menu for **all rational isogeny degrees**.

The remaining geometric obstruction is therefore genuinely:

\[
\boxed{
\text{higher-genus exact correspondence}
\quad\text{or}\quad
\text{failure to lift the modular rich carrier to characteristic zero}.
}
\]

---

## 7. Scope

This checkpoint does **not** claim:

- that an \(\mathbf F_p\)-isogeny between two reductions lifts to \(\mathbf Q\);
- that every modular heavy-book collision lies on a characteristic-zero correspondence;
- that a higher-genus correspondence implies an isogeny;
- or scalar-eighth closure.

It proves only the exact characteristic-zero genus-one payment, which is precisely the pure-cubic gap left by the finite-field \(j=0\) exception.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
