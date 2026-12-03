# Adversarial verifier — one center-dependent Latin holonomy simultaneously saturates both current signed four-word bounds

**Audited frontier:** current signed upper
\[
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll
M^{o(1)}
\min(A_t^2J_t^3,\ nJ_t^4)
\]
and the HANDOFF request for a new pair-center / two-port relation.

**Status:** exact abstract sharpness model.  Bounded three-edge completion, all four closing symmetries, fixed-center pair degree \(n\), original reciprocal-row moments, and an arbitrary center-dependent one-character holonomy can all be saturated **simultaneously**.  Therefore a new relation which merely changes the right-hand side as a function of the center pair cannot improve either exponent.

---

## 1. Weighted record model

Let \(G\) be a finite cyclic group of size
\[
N.
\]

Use one record for every element of \(G\), all with the same original-style weight
\[
m_x=\rho>0.
\]

Then
\[
A=\sum_xm_x=N\rho,
\qquad
J=\sum_xm_x^2=N\rho^2.
\tag{1}
\]

Take the same weighted record set for the two center roles and the four outer roles.

Let
\[
\Phi:G\times G\to G
\]
be an **arbitrary** function of the two full center records.

No regularity, linearity or low-complexity assumption on \(\Phi\) is needed.

---

## 2. Center-dependent Latin holonomy

For a center pair
\[
(r,\bar r)\in G^2
\]
declare an outer four-word
\[
(x_1,x_2,x_3,x_4)\in G^4
\]
valid exactly when
\[
\boxed{
x_1x_2x_3x_4
=
\Phi(r,\bar r).
}
\tag{2}
\]

This is the multiplicative analogue of the Latin-cube relation
\[
x_1+x_2+x_3+x_4=\phi(r,\bar r)
\]
after choosing discrete logarithms.

Equation (2) may be read as one physical one-character holonomy whose required value depends on the retained center pair.

---

## 3. Every three-edge completion theorem is sharp

Fix the centers.

Any three outer labels determine the fourth uniquely:
\[
x_4
=
\Phi(r,\bar r)(x_1x_2x_3)^{-1}.
\]

The same is true after cyclic permutation or reversal.

Therefore the closing multiplicity is exactly \(1\) in **all four** outer positions.

There are exactly
\[
N^3
\]
valid outer quadruples for every center pair.

Their weighted outer mass is
\[
N^3\rho^4.
\]

Using (1),
\[
\boxed{
N^3\rho^4=A^2J.
}
\tag{3}
\]

So the symmetric CP33 mechanism is saturated even though the holonomy may depend arbitrarily on the centers.

---

## 4. The fixed-center pair-state degree is also sharp

Group the outer records into pair states
\[
P=(x_1,x_2),
\qquad
Q=(x_3,x_4).
\]

Fix the centers and one \(P\).

Choose \(x_3\) freely in \(G\); then (2) determines \(x_4\) uniquely.

Hence
\[
\boxed{
\deg(P)=N.
}
\tag{4}
\]

Conversely, fixing \(Q\), choose \(x_1\) freely and solve for \(x_2\), so
\[
\boxed{
\deg(Q)=N.
}
\tag{5}
\]

Thus the Schur pair-state factor \(n\) is also saturated when
\[
n=N.
\]

For fixed centers, the pair-state weighted mass is
\[
N^3\rho^4
=
N(N\rho^2)^2
=
\boxed{N J^2}.
\tag{6}
\]

This is exactly the \(nJ^2\) fixed-center scale behind the second current upper.

---

## 5. Sum the two center records

The full physical word weight has the repeated-center form
\[
m_r^2m_{\bar r}^2\prod_{i=1}^4m_{x_i}.
\]

There are
\[
N^2
\]
center pairs, each with center weight
\[
\rho^4.
\]

Hence the total valid word mass is
\[
N^2\rho^4\cdot N^3\rho^4
=
\boxed{
N^5\rho^8.
}
\tag{7}
\]

But
\[
A^2J^3
=
(N\rho)^2(N\rho^2)^3
=
N^5\rho^8,
\tag{8}
\]
and
\[
N J^4
=
N(N\rho^2)^4
=
N^5\rho^8.
\tag{9}
\]

Therefore
\[
\boxed{
\text{word mass}
=
A^2J^3
=
N J^4.
}
\tag{10}
\]

The **same** model saturates both branches of the current minimum.

---

## 6. Retaining the full center state gives no automatic gain

The centers in (2) are never identified or flattened.

One may keep the complete ordered pair
\[
(r,\bar r)
\]
as an orthogonal Hilbert coordinate throughout.

The model still saturates (10), because the outer Latin relation is solved independently inside each center block and the center blocks are summed with their original
\[
m_r^2m_{\bar r}^2
\]
weights.

Thus the statement

> retain the full center pair and let the required holonomy depend on it

is only correct typing.  It is not a saving.

Likewise, replacing \(\Phi(r,\bar r)\) by any bounded-degree or injective-looking formula does not alter the count unless that formula interacts with the **available outer labels** in a way which prevents the Latin completion.

---

## 7. Shared-character formulation

Let \(\chi\) run over the physical character group of \(G\).

The indicator of (2) is
\[
1_{\{x_1x_2x_3x_4=\Phi(r,\bar r)\}}
=
\frac1N
\sum_\chi
\chi(x_1x_2x_3x_4\Phi(r,\bar r)^{-1}).
\tag{11}
\]

There is one shared character.

All four outer factors and the center-dependent right-hand side lie on the same \(\chi\)-diagonal.

Separate edgewise Parseval cannot reduce (7): the inverse character synthesis reconstructs the Latin relation exactly.

So this model simultaneously exhibits

- the shared-character normalization barrier;
- the CP33 three-edge-completion sharpness;
- the pair-state degree-\(N\) sharpness;
- and the repeated-center tensor.

---

## 8. What a genuine pair-center theorem must do

A useful new theorem must violate at least one structural feature of the model.

Examples:

1. **non-Latin pair-center geometry:** fixing three outer records and the center pair should overdetermine the fourth on most center pairs, not merely specify it;
2. **cross-center coupling:** valid outer tuples for different center pairs must obey a common algebraic relation so that center blocks cannot be summed independently;
3. **shared-frequency cancellation:** work on the same physical \((\xi,\chi)\) diagonal before absolute values and prove a Schatten/trace saving unavailable to the positive Latin relation;
4. **second independent physical selector:** introduce a genuinely independent constraint, not another expression of the same holonomy.

A theorem of the form
\[
x_1x_2x_3x_4=\Phi(r,\bar r)
\]
with bounded completion is provably insufficient, regardless of how complicated \(\Phi\) is.

---

## 9. Verifier verdict

**SIMULTANEOUSLY SHARP**
\[
\boxed{
A^2J^3
\quad\text{and}\quad
nJ^4.
}
\]

**FALSE SUCCESSOR**

“Use one additional center-dependent holonomy / closing equation while keeping the full center pair.”

That can be absorbed into the Latin right-hand side and gives no power.

**LIVE SIGNED P0**

Find a genuinely nonseparable relation coupling center pairs and multiple outer edges, or prove cancellation directly in the character-retained two-port operator on the shared spectral diagonal.

No scalar-eighth closure is claimed.
