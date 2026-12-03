# C02 checkpoint — pure-cubic rational isogeny lane equals the already-paid isomorphism lane

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED complete \(\mathbf Q\)-isogeny classification for the pure-cubic exact-score rows. Scalar eighth remains OPEN only on higher-genus / non-graph carriers.

Main
\`notes/integrator-pure-cubic-homogeneous-scaling-divisor-sparsity.md\`
pays the rational **isomorphism** lane between the exact pure-cubic
pair-score rows
\[
\mathcal C_S:x^3+y^3=S,
\qquad
\mathcal C_T:x^3+y^3=T,
\qquad
T=S-h,\quad h\ne0.
\]

That note leaves rational isogenies of degree \(>1\) open.

There is in fact no additional row-pair lane.

Using the standard Mordell model
\[
\boxed{
E_S:\ Y^2=X^3-432S^2,
}
\tag{1}
\]
one has the following complete classification:

> For \(B,C\in\mathbf Q^\times\), the \(j=0\) curves
> \[
> E_B:y^2=x^3+B,\qquad E_C:y^2=x^3+C
> \]
> are \(\mathbf Q\)-isogenous iff
> \[
> \boxed{
> C=u^6B
> \quad\text{or}\quad
> C=-27u^6B
> }
> \tag{2}
> \]
> for some \(u\in\mathbf Q^\times\).

Apply (2) to
\[
B=-432S^2,\qquad C=-432T^2.
\]
Then
\[
\frac CB=\left(\frac TS\right)^2>0.
\tag{3}
\]

The second alternative in (2) is negative:
\[
-27u^6<0,
\]
so it is impossible over \(\mathbf Q\).

Hence every rational isogeny between two exact-score rows necessarily
satisfies
\[
\boxed{
\left(\frac TS\right)^2=u^6,
\qquad
\frac TS=\pm u^3.
}
\tag{4}
\]

But (4) is exactly the rational cubic-twist **isomorphism** condition already
paid by main.

Therefore:

\[
\boxed{
\mathcal C_S\sim_{\mathbf Q}\mathcal C_{S-h}
\Longrightarrow
\mathcal C_S\simeq_{\mathbf Q}\mathcal C_{S-h}.
}
\tag{5}
\]

At one fixed nonzero literal level \(h\), the entire rational-isogeny row
menu is therefore
\[
\boxed{M^{o(1)}}
\tag{6}
\]
by the divisor argument already proved for
\[
(S-h)/S=\pm(a/b)^3.
\]

So the pure-cubic genus-one graph/isogeny branch is now completely paid.
There is no separate degree-\(>1\) rational-isogeny obstruction.

The remaining pure-cubic algebraic obstruction is only:

- higher-genus correspondences in
  \[
  \mathcal C_S\times\mathcal C_{S-h};
  \]
- or modular correspondences which do not lift to a rational
  characteristic-zero isogeny.

This exactly parallels the corrected non-pure genus split.

---

## 1. The j=0 isogeny classification

For completeness we give a short proof of (2).

Let
\[
E_B:y^2=x^3+B,
\qquad
E_C:y^2=x^3+C,
\qquad
B,C\ne0.
\]

Over \(\overline{\mathbf Q}\) the two \(j=0\) curves are isomorphic.
Choose
\[
v\in\overline{\mathbf Q}^\times,
\qquad
C=Bv^6,
\]
and let
\[
\psi:E_B\to E_C,
\qquad
(x,y)\mapsto(v^2x,v^3y).
\tag{7}
\]

Assume there is a \(\mathbf Q\)-isogeny
\[
\phi:E_B\to E_C.
\]

Then
\[
\alpha=\psi^{-1}\circ\phi
\]
is an element of
\[
\operatorname{End}_{\overline{\mathbf Q}}(E_B)\otimes\mathbf Q.
\]

For a \(j=0\) elliptic curve, the CM endomorphism algebra is
\[
\mathbf Q(\sqrt{-3}),
\]
and all geometric endomorphisms are defined over
\[
K=\mathbf Q(\sqrt{-3}).
\]

Since \(\phi\) is defined over \(\mathbf Q\subset K\) and
\[
\psi=\phi\circ\alpha^{-1}
\]
in the rational Hom-space, the isomorphism \(\psi\) is defined over \(K\).
Thus
\[
\boxed{v\in K.}
\tag{8}
\]

Write
\[
v=a+b\sqrt{-3},
\qquad
a,b\in\mathbf Q.
\]

The coefficient of \(\sqrt{-3}\) in \(v^6\) is
\[
\boxed{
6ab(a-b)(a+b)(a-3b)(a+3b).
}
\tag{9}
\]

Because
\[
v^6=C/B\in\mathbf Q,
\]
one of the six factors in (9) vanishes.

Checking the six cases gives exactly
\[
\boxed{
v^6=u^6
\quad\text{or}\quad
v^6=-27u^6
}
\tag{10}
\]
for some \(u\in\mathbf Q^\times\).

This proves the necessary part of (2).

Conversely:

- \(C=u^6B\) gives the obvious rational isomorphism;
- \(C=-27u^6B\) is obtained from the standard rational \(3\)-isogeny
  \[
  E_B\longrightarrow E_{-27B}
  \]
  followed by rational scaling.

Hence (2) is exact.

---

## 2. Apply to the pair-score Mordell family

For
\[
\mathcal C_S:x^3+y^3=S
\]
use the standard birational model
\[
E_S:Y^2=X^3-432S^2.
\]

Suppose
\[
E_S\sim_{\mathbf Q}E_T.
\]

By (2),
\[
-432T^2
=
u^6(-432S^2)
\tag{11}
\]
or
\[
-432T^2
=
-27u^6(-432S^2).
\tag{12}
\]

Equation (11) gives
\[
(T/S)^2=u^6,
\]
hence
\[
T/S=\pm u^3.
\]

Equation (12) gives
\[
(T/S)^2=-27u^6,
\]
impossible in \(\mathbf Q\) for nonzero \(S,T,u\).

So (4) follows.

---

## 3. Fixed exact h gives divisor sparsity

Put
\[
T=S-h.
\]

Write
\[
u=a/b,
\qquad
\gcd(a,b)=1.
\]

The two signs in
\[
\frac{S-h}{S}=\pm(a/b)^3
\]
give
\[
S(b^3-a^3)=hb^3
\]
or
\[
S(b^3+a^3)=hb^3.
\]

Since
\[
\gcd(b^3\mp a^3,b^3)=1,
\]
one has
\[
b^3-a^3\mid h
\]
or
\[
b^3+a^3\mid h.
\]

Factoring
\[
b^3-a^3=(b-a)(b^2+ab+a^2),
\]
\[
b^3+a^3=(b+a)(b^2-ab+a^2)
\]
gives only
\[
M^{o(1)}
\]
possible rational ratios \(a/b\), and then \(S\) is fixed.

This is exactly main's existing divisor payment, now shown to cover **all**
rational isogenies, not only isomorphisms.

---

## 4. Consequence for the corrected genus split

On the pure-cubic branch, let
\[
\Gamma\subset\mathcal C_S\times\mathcal C_{S-h}
\]
be a bounded-degree carrier whose normalization has genus one and whose two
projections are nonconstant.

Then the normalization is an elliptic curve isogenous over \(\mathbf Q\) to
both row curves, so the two rows are \(\mathbf Q\)-isogenous.

By (5), they are already \(\mathbf Q\)-isomorphic, hence belong to the
divisor-sparse lane (6).

Therefore:

\[
\boxed{
\text{pure cubic + genus-one rational carrier}
\Longrightarrow
\text{already paid}.
}
\tag{13}
\]

Combined with main's corrected non-pure argument, the live
characteristic-zero algebraic carrier on **both** cubic branches may now be
assumed to have normalization genus at least two.

This is the clean successor interface for the exact-lift stability problem.

---

## 5. Reference / verification note

The classification (2) is the standard \(j=0\) twist-isogeny
classification.  An explicit \(3\)-isogeny is
\[
(x,y)\mapsto
\left(
x+\frac{4B}{x^2},
\;
y\left(1-\frac{8B}{x^3}\right)
\right):
E_B\to E_{-27B}.
\]

The CM proof above is included so the checkpoint does not depend on a
black-box classification.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
