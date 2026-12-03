# C01 checkpoint — naive two-prime determinant lifting is short by a factor two at critical height

**Status: PROVED exponent audit / route warning for the standard equal-box congruence determinant. This does not rule out a more refined anisotropic determinant method. Scalar eighth remains OPEN.**

The current CRT strictness frontier naturally suggests:

> a rich fixed-\((Z,Q)\) fibre is a bounded-degree curve modulo the second
> root-scale prime \(q\); all its physical centers also lie in one fixed
> first-prime score row modulo \(p\).  Can a standard \(p\)-adic determinant
> argument automatically lift this to an exact bounded-degree carrier and
> then invoke the cross-prime incidence theorem?

At the critical scales, the straightforward answer is **no**.

The basic congruence-filtration determinant has only half the divisibility
needed to beat the archimedean determinant bound.

This explains why the repository's cross-prime theorem correctly requires an
already-supplied **exact** carrier.

---

## 1. Ambient exact center variety

Fix one exact nonzero q-native center level \(h\).

The physical center roots satisfy one exact cubic equation
\[
F_h(x_1,x_2,y_1,y_2)=0.
\]

Thus, away from the standard singular charts, the exact center space is a
three-dimensional affine hypersurface
\[
V\subset\mathbf A^4.
\]

Let the root height be
\[
B\asymp M.
\]

At the critical scalar scale,
\[
p,q\asymp n,
\qquad
M=n^{2+o(1)},
\]
so
\[
\boxed{
p,q=B^{1/2+o(1)}.
}
\tag{1}
\]

---

## 2. Congruence codimensions

### q-side

Fix a live two-port label
\[
(Z,Q).
\]

On the generic chart this gives two independent bounded-degree equations
inside \(V_{\mathbf F_q}\).

Therefore the q-fibre is generically a curve:
\[
\dim W_q=1,
\qquad
\operatorname{codim}_V W_q=2.
\tag{2}
\]

### p-side

Fix the two original p-rows of the synchronized strip.

Because the exact level \(h\) is already fixed, fixing one shore's pair-score
residue modulo \(p\) fixes the other shore residue automatically:
their difference is \(h\).

Hence the p-row condition contributes only **one independent** congruence
inside \(V_{\mathbf F_p}\):
\[
\dim W_p=2,
\qquad
\operatorname{codim}_V W_p=1.
\tag{3}
\]

Counting the two row labels as two independent p-adic equations would double
charge the exact-level identity.

---

## 3. Degree-\(E\) polynomial space

Let \(\mathcal P_E\) be the restrictions to \(V\) of integer polynomials of
total degree at most \(E\).

For a fixed-degree threefold hypersurface,
\[
N(E):=\dim\mathcal P_E
=
c_VE^3+O(E^2).
\tag{4}
\]

The sum of the total degrees of a graded monomial basis satisfies
\[
\boxed{
S_{\rm arch}(E)
=
\left(\frac34+o_E(1)\right)E\,N(E).
}
\tag{5}
\]

Thus an evaluation determinant on integer points of coordinate height at
most \(B\) has the standard Hadamard scale
\[
|\Delta_E|
\le
B^{(3/4+o(1))EN(E)}.
\tag{6}
\]

Only the exponent ratio matters below.

---

## 4. Best divisibility from the naive ideal-order filtration

For a smooth codimension-\(c\) subvariety of a smooth
three-dimensional local chart, choose local coordinates with \(c\) normal
variables.

Among all monomials of total degree at most \(E\), the average total degree
in those \(c\) normal variables is
\[
\frac{c}{4}E+o(E).
\]

Therefore the total ideal-order budget is
\[
\boxed{
S_c(E)
=
\left(\frac c4+o(1)\right)E\,N(E).
}
\tag{7}
\]

This is the standard congruence-filtration quantity behind the elementary
p-adic determinant method: if every evaluated point reduces into the
subvariety, one can adapt the basis to powers of its ideal and guarantee the
corresponding prime power in the determinant.

For the q-label curve, \(c=2\):
\[
S_q(E)
=
\left(\frac12+o(1)\right)E\,N(E).
\tag{8}
\]

For the p-row surface, \(c=1\):
\[
S_p(E)
=
\left(\frac14+o(1)\right)E\,N(E).
\tag{9}
\]

Even granting that the two prime divisibilities multiply with no overlap,
the total guaranteed divisor is at most the scale
\[
q^{S_q(E)}p^{S_p(E)}.
\tag{10}
\]

---

## 5. Critical-height comparison

Using (1),
\[
\log_B p
=
\log_B q
=
\frac12+o(1).
\]

Hence the \(B\)-exponent supplied by (10) is
\[
\begin{aligned}
\left(\frac12\right)
\left(
\frac12+\frac14
\right)
EN(E)
&=
\boxed{
\left(\frac38+o(1)\right)EN(E).
}
\end{aligned}
\tag{11}
\]

The archimedean exponent from (6) is
\[
\boxed{
\left(\frac34+o(1)\right)EN(E).
}
\tag{12}
\]

Thus
\[
\boxed{
\text{naive p/q divisibility}
=
\frac12
\times
\text{the required Hadamard exponent}.
}
\tag{13}
\]

Increasing \(E\) does not repair the ratio: both sides scale by the same
leading \(EN(E)\).

So the basic equal-box determinant cannot force the evaluation determinant
to vanish.

---

## 6. Why this is compatible with standard p-adic determinant theorems

The classical p-adic determinant method is extremely strong when many
points lie in one sufficiently deep congruence class, or when the prime
modulus is large enough relative to the archimedean box.

Here the geometry is different:

- the q-points spread along an entire one-dimensional modular curve;
- the p-condition is only one further independent normal direction;
- both primes are only \(B^{1/2+o(1)}\).

The ideal-order calculation above is precisely the loss from allowing the
points to spread along those tangential directions.

This does not contradict global determinant methods; it says that a direct
application with only these two first-order congruence conditions has no
numerical room at the present critical box.

---

## 7. What extra input would make determinant lifting viable

The missing factor two can be supplied by genuinely stronger arithmetic
information, for example:

1. **deeper q-adic or p-adic level**
   \[
   q^2\mid(\text{label equations})
   \quad\text{or}\quad
   p^2\mid(\text{row equation});
   \]
2. another independent root-scale congruence direction;
3. a substantially smaller anisotropic archimedean box in the normal
   coordinates;
4. an exact polynomial/carry relation which removes one ambient dimension
   before the determinant is formed;
5. an already-supplied exact bounded-degree curve, in which case the
   repository's cross-prime incidence theorem applies directly and no
   modular-to-exact lifting is needed.

Generic \(v_p=v_q=1\) gives none of these for free.

---

## 8. Scope

This is an exponent audit for the **standard equal-box ideal-filtration
determinant**.

It is not a theorem that every sophisticated determinant method must fail.
In particular, a problem-specific weighted/anisotropic determinant exploiting
the exact cubic equations more efficiently could improve (11).

Any such proposal must display where it beats the explicit
\[
3/8\quad\text{versus}\quad3/4
\]
budget above.

Thus the modular fixed-\((Z,Q)\) curve still cannot be silently promoted to
the exact carrier required by \`339b34e\`.

---

## 9. Updated successor

The cross-prime strictness route now needs one of two genuinely new inputs:

- extract an additional exact/deep carry relation on the rich
  \((Z,Q)\)-fibre, so that the determinant budget gains another normal
  direction or prime digit; or
- bypass lifting and prove a direct incidence bound on the frozen
  two-prime matching array using its exact integer lift \(L_{ij}\).

Do not treat “bounded-degree modulo q + fixed p-row” as an already-paid exact
carrier.
