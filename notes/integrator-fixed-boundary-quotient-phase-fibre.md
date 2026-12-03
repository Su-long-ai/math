# Integrator — fixed source and graph boundary leave at most two companions at one physical quotient phase

**Status: PROVED on the live positive-tail B09 chart. Scalar eighth remains OPEN.**

C03's graph-theta/chord-\(S_4\) audit identifies a real coordinate mismatch:
a common graph boundary root does not determine the full target chord because
its companion root may vary.

For the actual physical B09 quotient phase
\[
\theta=\lambda/\mu,
\]
this companion freedom is nevertheless bounded once the source chord and the
graph boundary root are fixed.

Work after depression:
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix one live source chord
\[
c=(x,y),\qquad x\ne y,
\]
and one target graph endpoint
\[
z
\]
with
\[
z\ne x,\qquad z\ne y.
\]
Let the target chord be
\[
d=(z,w).
\]

On the generic B09 chart all phase denominators are nonzero.

## 1. The quotient phase is quadratic over quadratic in the companion root

Write
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]
The first B09 phase is
\[
\lambda
=
\frac{x-y}{z-w}
\frac{P(z)-P(w)}{P(x)-P(y)}
-
\frac{z-w}{x-y},
\]
and the switched phase is
\[
\mu
=
\frac{z-x}{w-y}
\frac{P(w)-P(y)}{P(z)-P(x)}
-
\frac{w-y}{z-x}.
\]

After cancelling source/boundary scalar units,
\[
\theta(c;z,w)
=
\text{const}_{c,z}\,
\frac{N_{c,z}(w)}{D_{c,z}(w)},
\tag{1}
\]
where both \(N,D\) are quadratics in \(w\).

Their coefficients, from \(w^2,w,1\), are
\[
N:
\quad
y-x,\quad
-\kappa-x^2-xy-xz-y^2+yz,\quad
N_0,
\tag{2}
\]
\[
D:
\quad
z-x,\quad
-\kappa-x^2-xy-xz+yz-z^2,\quad
D_0,
\tag{3}
\]
with
\[
N_0
=
-\kappa x+\kappa y+\kappa z
+x^2z+xyz-xz^2+y^2z+yz^2,
\tag{4}
\]
\[
D_0
=
-\kappa x+\kappa y+\kappa z
+x^2y-xy^2+xyz+y^2z+yz^2.
\tag{5}
\]

Thus for fixed \((c,z,\theta_0)\), the companion \(w\) satisfies a quadratic
equation unless the two quadratics \(N,D\) are proportional.

## 2. Exact classification of proportionality

The three \(2\times2\) coefficient minors all contain \(y-z\).

Since the live four-root chart has \(y\ne z\), proportionality forces
\[
\boxed{
\kappa+x^2+2xy+2xz-2yz=0.
}
\tag{6}
\]

Using (6), either remaining independent minor reduces exactly to
\[
-3(x-y)(x-z)(y+z).
\tag{7}
\]

The live chart has
\[
x\ne y,\qquad x\ne z,
\]
so proportionality implies
\[
\boxed{z=-y.}
\tag{8}
\]

Substituting this into (6) gives
\[
\boxed{
\kappa+x^2+2y^2=0.
}
\tag{9}
\]

Conversely, (8)--(9) make all coefficient minors vanish, so this is the exact
vertical-constant resonance.

## 3. The resonance is absent on the physical positive tail

The main cubic normalization discards only \(O_P(1)\) initial roots and works
on the tail where the depressed integer root coordinate is positive.

Thus physical transformed roots satisfy
\[
y>0,\qquad z>0.
\]
Equation
\[
z=-y
\]
is impossible.

Hence on the live physical tail
\[
\boxed{
\theta(c;z,w)
\text{ is never constant in }w.
}
\tag{10}
\]

Without the positive-tail convention, the exceptional source/boundary
configuration is still zero-dimensional over the integers: (9) is a fixed
positive-definite binary quadratic equation up to the sign of the fixed
constant \(-\kappa\), so it has \(O_P(1)\) integer solutions.

## 4. Uniform companion fibre

For every live fixed
\[
(c,z,\theta_0),
\]
the equation
\[
N(w)-\theta_0' D(w)=0
\]
is a nonzero quadratic.

Therefore
\[
\boxed{
\#\{w:
(z,w)\text{ is live and }\theta(c;z,w)=\theta_0\}
\le2.
}
\tag{11}
\]

Physical root-set restrictions only reduce this fibre.

## 5. Character-Hilbert boundary compression

Let \(a_{c,z,w}\) be arbitrary Hilbert-valued coefficients supported on the
live chart. Define
\[
X_\chi(z,c)
=
\sum_w
a_{c,z,w}\,
\chi(\theta(c;z,w)).
\tag{12}
\]

Multiplicative character orthogonality and (11) give
\[
\boxed{
\frac1{p-1}
\sum_\chi
\sum_{c,z}
\|X_\chi(z,c)\|^2
\le
2
\sum_{c,z,w}
\|a_{c,z,w}\|^2,
}
\tag{13}
\]
up to the already-separated zero-phase lane.

Thus forgetting the target companion root while retaining the **actual one
physical character** has bounded analysis norm.

There is no target-row slice, crossed-level slice, or \(n\)-sized companion
copy map in (13).

## 6. Impact on the two-port carrier

In the exact two-port HS normal form
\[
M=XDY,
\]
one port column retains a full center record \(r\); hence its source chord
\[
c=\pi_i(r)
\]
is fixed.  The graph boundary coordinate is exactly the first target root
\(z\).

Equation (13) therefore applies directly to each port analysis map with the
full center record retained as Hilbert decoration.

This closes the **one-column companion replication** part of C03's
graph-theta/chord realignment gap.

It does not yet prove an averaged \(S_4\) bound for two different center
records: the off-diagonal character holonomy between two source ports still
has to be controlled in the HS product.

## 7. Successor

Use the already-proved distinct-source quotient-holonomy polynomial together
with the fixed-boundary reduction above.

The exact next theorem is a vertical-codegree statement:

> for two distinct source chords \(c_1,c_2\), one fixed graph boundary
> \(z\), and one prescribed quotient
> \[
> \theta(c_2;z,w)/\theta(c_1;z,w),
> \]
> bound the number of companions \(w\) by \(O(1)\), apart from explicitly
> paid shared-root/finite resonances.

That statement would turn the boundary-compressed port matrix into a genuine
bounded-codegree physical mask for the one-character \(S_4\) trace.

No scalar-eighth closure is claimed.
