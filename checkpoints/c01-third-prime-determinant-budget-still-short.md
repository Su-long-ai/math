# C01 checkpoint — one extra ordinary root-scale prime still cannot close the determinant budget

**Status: PROVED determinant-budget corollary / route pruning. Scalar eighth remains OPEN.**

The two-prime audit gives, on the exact fixed-level center threefold of root height \(B\),

- q-side fixed genuine two-port label: codimension \(2\);
- p-side fixed synchronized score row: codimension \(1\);
- root-scale primes
  \[
  p,q=B^{1/2+o(1)}.
  \]

For degree-\(E\) determinant space of dimension \(N(E)\), a codimension-\(c\) root-scale congruence contributes at most
\[
\boxed{
\left(\frac{c}{8}+o(1)\right)E\,N(E)
}
\tag{1}
\]
to the \(B\)-exponent of the guaranteed determinant divisor.

The existing p/q data therefore contribute
\[
\frac28+\frac18
=
\frac38,
\]
while Hadamard costs
\[
\frac34.
\]

This checkpoint records the immediate consequence:

> adding **one more ordinary root-scale prime** with one fixed generic two-port label (codimension \(2\)) only raises the divisor exponent to
> \[
> \boxed{\frac58<\frac34.}
> \]
> It still cannot force the standard equal-box evaluation determinant to vanish.

Even an additional root-scale congruence of full codimension \(3\) only reaches
\[
\boxed{
\frac38+\frac38=\frac34,
}
\]
the leading Hadamard line, with no strict room for lower-order terms or uniformity.

Thus a single third-prime refinement is not, by itself, the missing determinant input.

---

## 1. General root-scale budget

On a smooth three-dimensional fixed-level chart, the ideal-order budget of a codimension-\(c\) congruence is
\[
S_c(E)
=
\left(\frac c4+o(1)\right)E\,N(E).
\]

For a prime
\[
\ell=B^{1/2+o(1)},
\]
this becomes the \(B\)-divisibility exponent
\[
\log_B(\ell)\,S_c(E)
=
\left(\frac12\right)
\left(\frac c4\right)
E\,N(E)
=
\boxed{
\frac c8 E\,N(E).
}
\tag{2}
\]

The archimedean exponent remains
\[
\boxed{
\frac34 E\,N(E).
}
\tag{3}
\]

So the standard determinant method needs total independent root-scale codimension strictly exceeding
\[
6.
\tag{4}
\]

The current synchronized p/q information supplies total codimension
\[
1+2=3.
\]

---

## 2. One extra two-port label prime

Suppose a third root-scale prime \(r\) could legitimately be inserted and the same physical centers were all constrained to one generic fixed
\[
(Z_r,Q_r)
\]
cell.

This contributes codimension \(2\), so total codimension becomes
\[
1+2+2=5.
\]

The divisor exponent is
\[
\boxed{
\frac58E\,N(E),
}
\]
still short of
\[
\frac68E\,N(E)
=
\frac34E\,N(E).
\]

Hence even granting the nontrivial placement of that third-prime label for free would not close the naive determinant.

---

## 3. One extra full three-coordinate prime condition

Suppose instead a third prime supplied three independent normal equations on the center threefold.

Then total codimension would be
\[
1+2+3=6,
\]
and the leading divisor exponent would be exactly
\[
\boxed{\frac34E\,N(E).}
\]

Equality is insufficient for the usual strict determinant-vanishing argument. Uniform lower-order losses, singular charts, denominator clearing, and the \(o_E(1)\) terms leave no positive margin.

Thus even this optimistic one-prime scenario requires an additional refinement such as

- deeper prime power;
- a smaller anisotropic box;
- an exact dimension reduction;
- or a further independent congruence.

---

## 4. What would be enough at leading order

Examples with genuine leading-order room include:

1. two additional codimension-2 root-scale label primes:
   \[
   1+2+2+2=7,
   \qquad
   7/8>3/4;
   \]
2. one additional codimension-3 prime plus any extra independent codimension-1 digit:
   \[
   1+2+3+1=7;
   \]
3. sufficiently deep p- or q-adic conditions whose extra ideal-order is equivalent to more than three further root-scale normal directions.

None is currently available for free on the canonical heavy strip.

In particular, pigeonholing a third or fourth prime label would itself require a mass-preserving theorem; it may cost more than the determinant gain.

---

## 5. Consequence for the live frontier

The determinant route should not be redirected merely by selecting one more root-scale prime from the existing prime bank.

The useful remaining possibilities are narrower:

- derive a **deep** prime digit / exact carry relation from the synchronized strip;
- use the low-doubling q-column core to reduce the archimedean normal box anisotropically;
- or bypass determinant lifting and exploit the cubic-image/carry graph directly.

This agrees with the C02 whole-strip stability reduction:
the live object is now a subpower-doubling q-column core with a common but uncontrolled exact carry profile.

No global STATUS.md / HANDOFF.md edit is made.
