# C03 checkpoint 127 — swapped-word dispersion can coexist with maximally coherent complete-book collision

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED abstract sharpness/no-go after checkpoint 126. Scalar eighth remains OPEN; C04 checkpoint 94 Branch B now requires genuine cubic/divisor arithmetic, not only complete-book operator placement.

C03 checkpoint 126 proves that on the canonical complete root-private CRT
reservoir the broad companion derivative is a legitimate existing physical
swapped-word relative label.

It is tempting to hope that this alone forces a strict saving in the full
complete-book word collision.

That implication is false even in the exact complete ordered-pair
architecture.

There is an explicit finite-group model with

- \(K=p\) outer leaves;
- one fixed first-port derivative along the shift \(d=1\);
- companion derivative of effective support \(\asymp p\);
- swapped-word quotient of the same effective support;
- yet the full ordered-pair word measure has only \(p\) labels, each with
  exactly \(p\) representations, so its collision energy is
  \[
  \boxed{p^3}.
  \]

Thus the complete-book tensor/product structure by itself does not turn
swapped dispersion into a global \(p^{-1}\) or \(K^{-\delta}\) saving.

A genuine arithmetic property of the cubic physical maps is still required.

---

## 1. Model

Take a prime
\[
p\equiv2\pmod3
\]
and work in the additive group
\[
G=\mathbf F_p.
\]

Let the outer book be
\[
\mathcal B=\mathbf F_p.
\]

Define abstract left/right port label maps
\[
L(s)=s,
\qquad
R(s)=s^3.
\tag{1}
\]

Because
\[
\gcd(3,p-1)=1,
\]
the cubic map
\[
s\mapsto s^3
\]
is a permutation of \(\mathbf F_p\).

Define the complete ordered-pair word label
\[
\boxed{
W(s,u)=L(s)+R(u)=s+u^3.
}
\tag{2}
\]

This is the additive analogue of the genuine abelian two-port product
\[
\ell(s)^{\varepsilon_L}\rho(u)^{\varepsilon_R}.
\]

The multiplicative coordinate of the actual product group can be frozen to
\(1\); the obstruction already occurs in one group factor.

---

## 2. First-port derivative is perfectly concentrated

Use the nonzero shift
\[
d=1.
\]

Then
\[
\boxed{
L(s+1)-L(s)=1
}
\tag{3}
\]
for every \(s\).

So the first-port heavy derivative fibre has full size
\[
|A|=p.
\]

This is stronger than the C04 checkpoint-94 hypothesis.

---

## 3. Companion derivative is broad

The right-port derivative is
\[
c(s)
=
R(s+1)-R(s)
=
(s+1)^3-s^3
=
3s^2+3s+1.
\tag{4}
\]

For odd \(p>3\), this is a nonconstant quadratic polynomial.

Every value has at most two preimages, so
\[
\boxed{
|\operatorname{im}c|
\ge
\frac p2.
}
\tag{5}
\]

If
\[
n(t)=\#\{s:c(s)=t\},
\]
then
\[
n(t)\le2
\]
and
\[
\sum_t n(t)=p.
\]

Hence
\[
\boxed{
\sum_t n(t)^2\le2p,
}
\tag{6}
\]
so the effective companion support satisfies
\[
\boxed{
R_{\rm comp}^{\rm eff}
=
\frac{p^2}{\sum_tn(t)^2}
\ge
p/2.
}
\tag{7}
\]

This is essentially maximal Branch-B dispersion.

---

## 4. Swapped-word relative label is equally broad

Compare the two genuine ordered-pair labels
\[
W(s+1,s)
\quad\text{and}\quad
W(s,s+1).
\]

Their difference is
\[
\begin{aligned}
Q(s)
&=
W(s+1,s)-W(s,s+1)\\
&=
1-\bigl((s+1)^3-s^3\bigr)\\
&=
1-c(s).
\end{aligned}
\tag{8}
\]

Thus translation by \(1\) preserves every fibre multiplicity:
\[
\boxed{
R_{\rm swap}^{\rm eff}
=
R_{\rm comp}^{\rm eff}
\ge p/2.
}
\tag{9}
\]

So checkpoint 126's physical swapped-word placement is present at the
strongest possible scale.

---

## 5. Full complete-book word collision is nevertheless critical

For every target label
\[
g\in\mathbf F_p
\]
and every
\[
u\in\mathbf F_p,
\]
there is exactly one
\[
s=g-u^3
\]
with
\[
W(s,u)=g.
\]

Therefore each group label has exactly
\[
p
\]
ordered-pair representations:
\[
\boxed{
r_W(g)=p
\qquad
(g\in\mathbf F_p).
}
\tag{10}
\]

The complete word mass is
\[
\sum_gr_W(g)=p^2.
\]

Its collision energy is
\[
\boxed{
\sum_g r_W(g)^2
=
p\cdot p^2
=
p^3.
}
\tag{11}
\]

This is the exact subgroup/Latin-square saturation scale for a
\(p^2\)-atom complete ordered-pair reservoir supported on only \(p\) labels.

So maximal companion/swapped dispersion does not force any improvement of
the global complete-book collision.

---

## 6. Why the model is structurally relevant

The example respects the exact combinatorial features being used in the
Branch-B operator argument:

- one common book of \(p\) outer states;
- every ordered pair \((s,u)\) is available;
- the word label factors as one left map times one right map;
- one fixed shift has constant left derivative;
- the companion derivative on the same physical shift is highly dispersed;
- both swapped orientations are available;
- no artificial second character is needed.

The only ingredient it does **not** impose is the actual cubic
exact-\(h\)/CRT companion relation between the two physical port maps.

Therefore any proof which uses only the complete-book tensor structure and
the abstract group labels is sharp against this model.

---

## 7. Consequence for checkpoint 126's successors

### Swapped-pair mass inverse

False abstractly.

The swapped block can be maximally dispersed while the global word measure
remains maximally coherent.

### Involution-aware TT*

Also insufficient without physical arithmetic.

The involution block sees (9), but the rest of the complete word tensor can
still produce (11).

### Arithmetic fallback

Mandatory.

The only remaining way to exploit C04 Branch B is to use a property absent
from the model:

- the two port maps come from the same literal four-root exact-\(h\) record;
- exact score/lift translation is fixed;
- the four-divisor coordinates have fixed-support gcd;
- the labels are the genuine B04/B09 rational functions of those same
  roots.

This is exactly the C02 heavy-derivative divisor-normal-form successor.

---

## 8. Relation to the broader terminal sharpness models

This model is the same qualitative obstruction as the earlier translated
low-doubling / Latin--Sidon examples, but now adapted to the **complete
ordered-pair two-port reservoir** and the precise Branch-B companion
derivative.

It proves a stronger no-go:

\[
\boxed{
\text{even legal physical placement of the companion coordinate does not
make abstract group combinatorics sufficient.}
}
\]

The missing theorem must distinguish the actual cubic pair
\[
(\ell_e,\rho_e)
\]
from an arbitrary pair of permutations/functions on the book.

---

## 9. Exact next target

Work in C02's exact four-divisor normal form for two translated exact-\(h\)
records.

Fix

- center state \(e\);
- exact score translation \(U\ne0\);
- first-port derivative \(b\).

On the physical integer solutions, prove one of:

1. the complementary derivative \(\partial_U\rho_e\) has subpower image
   unless the solutions lie on a bounded-degree exact carrier;
2. a polynomially broad complementary image forces a power-rich bounded
   degree characteristic-zero relation among the four divisor coordinates;
3. construct a genuine literal cubic/CRT family realizing the abstract
   sharpness pattern.

No further purely group-theoretic refinement can close Branch B.

---

## 10. Verdict

**PROVED SHARPNESS:** near-maximal companion/swapped-word dispersion is
compatible with critical \(K^3\) complete-book word collision.

**CONSEQUENCE:** Branch B is now definitively an arithmetic cubic/CRT
problem, not an operator-placement or abstract BSG problem.
