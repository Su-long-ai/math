# A09 — Browning--Verzobio side-condition determinant method is too weak for the live first-prime determinant

Status: **REJECTED external candidate after exact exponent audit.**

Source audited: Tim Browning and Matteo Verzobio,
*Counting integer points on affine surfaces with a side condition*,
Discrete Analysis 2025:12.

This is the closest general determinant-method theorem found so far to A02's
new primitive-matrix formulation: it counts integral points on an affine
surface subject to a polynomial congruence, with uniform dependence on a
large modulus.  Nevertheless it does not reach the critical-height
superlinear active-row threshold.

## 1. Source theorem at equal box size

For an absolutely irreducible
\[
f\in\mathbb Z[x_1,x_2,x_3]
\]
and a side polynomial
\[
g\in\mathbb Z[x_2,x_3],
\]
Browning--Verzobio Theorem 1.2 covers the congruence-restricted points by
\[
J\ll_\epsilon \max\{1,KB^\epsilon\}
\]
bounded-degree auxiliary curves, plus
\[
O_\epsilon(\max\{1,KB^\epsilon\}^2)
\]
exceptional points.

When
\[
B_1=B_2=B_3=B,
\]
their parameter is
\[
\boxed{
K=
B^{1/\sqrt{m_1+m_2+m_3}}\,
q^{-\,m_1/
\left(
2(m_1+m_2+m_3)^{3/2}\deg g
\right)}.
}
\tag{1}
\]

This is the exact modulus gain available before any extra geometry of the
auxiliary curves is used.

## 2. Optimistic cubic-surface audit

Give the theorem every favorable simplification compatible with the live
A02 geometry:

- one three-variable absolutely irreducible cubic surface;
- a top monomial with
  \[
  m=(3,0,0);
  \]
- a degree-two side condition;
- modulus
  \[
  q=p\asymp B.
  \]

Then (1) gives
\[
K
=
B^{1/\sqrt3}
B^{-3/(4\cdot3^{3/2})}
=
\boxed{B^{\sqrt3/4}}
=
B^{0.433012\ldots}.
\tag{2}
\]

The exceptional set alone may therefore have size
\[
\boxed{
K^2B^{o(1)}
=
B^{\sqrt3/2+o(1)}
=
B^{0.866025\ldots+o(1)}.
}
\tag{3}
\]

Even if every auxiliary curve were a degree-\(\ge3\) irreducible plane curve
and Bombieri--Pila gave only \(B^{1/3+o(1)}\) integer points on it, the covered
curve contribution would be
\[
B^{\sqrt3/4+1/3+o(1)}
=
B^{0.766\ldots+o(1)}.
\tag{4}
\]

A02 needs to rule out
\[
n^{1+\delta}
=
B^{1/2+\delta/2}
\]
pair-sum support at critical height
\[
B\asymp M\asymp n^2.
\]
Neither (3) nor (4) approaches this scale.

## 3. The specialized quadric application confirms the scale problem

Their Corollary 1.3 gives, for a diagonal quadric with a large coefficient
\(|a|\),
\[
N_1(B)
\ll_\epsilon
\frac{B^{7/6+\epsilon}}{|a|^{1/6}}
+
B^{1/2+\epsilon}.
\tag{5}
\]
At the analogous first-prime size
\[
|a|\asymp B,
\]
the first term is still
\[
B^{1+\epsilon}.
\]
The determinant-method saving only becomes stronger than the ordinary
\(B^{1+\epsilon}\) divisor scale once the side-condition coefficient/modulus
is larger than the ambient box by a fixed power.

Our genuine first prime is only
\[
p\asymp M,
\]
not \(M^{1+\eta}\).

## 4. Structural mismatch with the reduced determinant

A02's surviving primitive matrix satisfies
\[
s_0a_0-r_0b_0
=
\frac{\tau}{gh},
\qquad
p\mid \frac{\tau}{gh},
\qquad
p\nmid s_0r_0a_0b_0.
\tag{6}
\]

Thus the rank-one-mod-\(p\) condition is not an independent random
congruence pasted onto a generic surface.  It is the modular shadow of the
**same exact fixed-level equation**.

The information gained by A02 is that the first prime cannot hide in
\(s,r,a,b\) or in the gcd factors \(g,h\); it is forced into the primitive
determinant.  But after fixing the exact level, the congruence
\[
s_0a_0-r_0b_0\equiv0\pmod p
\]
is already implied by (6).

Therefore the source theorem's side-condition mechanism cannot be expected
to deliver a full independent factor \(p\) here.

## 5. Four-variable formulation is no better

Before A02 removes the internal pair differences, the exact equation
\[
3su^2-3rv^2=N_\tau(s,r)
\]
is a threefold in four variables.  Browning--Verzobio do have a special
four-variable threefold theorem, but it applies to the structured form
\[
(\alpha x_1+\beta x_4+\gamma)h+g(x_2,x_3)=0
\]
and yields exponents designed for high-degree unlike-power equations.

The determinant/pair-norm surface here is low-degree and the modulus is only
of ambient size.  The resulting general threefold bounds are much larger
than \(B^{1/2+o(1)}\), while A02 has already proved the stronger fact that
fixed \((\tau,s,r)\) fibres are merely divisor-sized.

So moving back to the four-variable ambient surface would lose information.

## 6. Consequence

Browning--Verzobio is **not** the theorem needed for the live residual.

The remaining external theorem must exploit at least one extra feature absent
from the general determinant method:

1. the physical pair-sum plane \((s,r)\) has divisor-sized completion fibres;
2. the primitive determinant has one fixed nonzero integer value, divisible
   by one very large prime;
3. all four primitive entries are \(p\)-units;
4. the entries arise from the cubic pair norm identities, not an arbitrary
   integer surface.

A generic congruence-side-condition point count loses too much before these
features are used.

## NEXT

Search determinant/incidence theorems specifically for:

- fixed determinant / rank-one-mod-\(p\) primitive \(2\times2\) matrices;
- projective slope collisions of two physically generated rational maps;
- Cartesian-product determinant equations over \(\mathbf F_p\);
- incidence bounds that count **distinct slope classes** rather than all
  ambient integral points.

The target is a direct \(n^{1+o(1)}\) bound on realized pair-sum classes, not
another \(M^{1-\eta}\) ambient point count.
