# C01 checkpoint — fixed physical port has absolute four-to-one B04 voltage fibre

**Status: PROVED unconditional fixed-port fibre + critical-book consequence. Scalar eighth remains OPEN.**

The critical matching-cover inverse now supplies one fixed physical center
record and one fixed ordered physical boundary supporting
\[
L\ge n^{2-2\varepsilon-o(1)}
\]
actual two-port walks.

For each individual port, the source chord and the boundary endpoint are
therefore fixed.  On such a fixed physical port, the genuine level-weighted
B04 voltage is an absolute finite-to-one coordinate with **no exceptional
alignment locus**.

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix one physical source chord
\[
c=(x,y),\qquad j=x-y\ne0,
\qquad
g=P_\kappa(x)-P_\kappa(y)\ne0,
\]
and fix the first endpoint \(a\) of the target chord
\[
d(v)=(a,v).
\]

Put
\[
k=a-v,\qquad
h(v)=P_\kappa(a)-P_\kappa(v).
\]

The genuine level-weighted B04 voltage is
\[
\boxed{
\zeta_{c,a}(v)
=
\frac{k\,(g-h(v))}{j-k}.
}
\tag{1}
\]

For every prescribed voltage value \(Z\),
\[
\boxed{
\#\{v:\zeta_{c,a}(v)=Z\}\le4
}
\tag{2}
\]
over the algebraic closure, hence also on the physical support.

At the usual critical-scale lift resolution this becomes
\[
\boxed{
\#\{\text{physical target leaves with one fixed port and voltage }Z\}
\le M^{o(1)}.
}
\tag{3}
\]

Unlike the joint two-port \((Z,Q)\) fibre theorem, (2) has no pole-cancellation,
birationality, or port-alignment exceptional locus.

---

## 1. Fixed-voltage equation is a genuine quartic

Equation (1) is equivalent, on the live denominator chart, to
\[
(a-v)\bigl(g-P_\kappa(a)+P_\kappa(v)\bigr)
-
Z\,(v-a+j)
=0.
\tag{4}
\]

Since
\[
P_\kappa(v)=v^3+\kappa v,
\]
the left side of (4) is a polynomial in \(v\) with leading term
\[
\boxed{-v^4.}
\tag{5}
\]

Therefore it is never the zero polynomial, for any choice of
\[
c,\ a,\ Z,\ \kappa.
\]

It has degree exactly four over the algebraic closure, so (2) follows.

The excluded denominator point
\[
v=a-j
\]
can only delete roots from the quartic; it cannot add any.

---

## 2. Orientation and inverse edges

Reversing the B04 edge changes the oriented voltage by the corresponding
deterministic sign/convention already built into the physical voltage
transform.

Thus for either oriented port, fixing the oriented voltage still reduces to
one equation of the form
\[
\zeta_{c,a}(v)=Z_0
\]
after a fixed invertible rescaling/sign.

Hence the absolute fibre bound (2) is orientation-stable.

---

## 3. Rooted-book Bessel consequence

Let \(S\) be a leaf family on one fixed rooted port and let
\[
z(s)=\zeta_{c,a}(s)
\]
be its physical voltage.

The analysis map
\[
(\mathcal A f)(Z)
=
\sum_{s:z(s)=Z}f(s)
\tag{6}
\]
has row degree at most \(4M^{o(1)}\) and column degree one.

Therefore
\[
\boxed{
\|\mathcal A\|_{2\to2}
\le
2M^{o(1)}.
}
\tag{7}
\]

This is a genuine vertex-attached coordinate on the fixed port.  No
edge-copy or endpoint replication occurs.

Moreover the additive Fourier transform in \(Z\) is already the existing
physical B04 voltage frequency.  Thus retaining \(z(s)\) before the
two-port walk is formed is spectrally legal; no new Fourier projector is
introduced.

---

## 4. Critical fixed-boundary book forces both ports to be voltage-rich

Let the fixed-boundary critical book be
\[
\mathscr W\subset S\times U
\]
with
\[
|\mathscr W|
=
L
\ge
n^{2-2\varepsilon-o(1)}.
\tag{8}
\]

On a fixed physical boundary endpoint, one target port leaf is determined by
one companion physical root, up to the standard subpower provenance/lift
multiplicity.  Hence
\[
|S|,\ |U|
\le
n^{1+o(1)}.
\tag{9}
\]

Since
\[
L\le |S||U|,
\]
both sides satisfy
\[
\boxed{
|S|,\ |U|
\ge
n^{1-2\varepsilon-o(1)}.
}
\tag{10}
\]

Apply the fixed-port fibre theorem separately to the two ports:
\[
\boxed{
|\zeta(S)|,\ |\zeta(U)|
\ge
n^{1-2\varepsilon-o(1)}.
}
\tag{11}
\]

Thus critical saturation forces **both** rooted physical ports to be
near-linearly broad in the genuine existing B04 voltage coordinate.

At the first-prime scale
\[
p=n^{2+o(1)},
\]
this is exactly the square-root spectral scale
\[
|\zeta(S)|,\ |\zeta(U)|
\ge
p^{1/2-o(1)}.
\tag{12}
\]

---

## 5. Why this is stronger than the generic two-port fibre theorem

The generic two-port theorem retains the pair
\[
(\text{total walk voltage},\text{quotient phase})
\]
and proves an \(O(1)\) walk fibre away from explicit bounded-degree
exceptions.

The present theorem is different:

- it is one-port;
- it uses voltage alone;
- it has no exceptional algebraic locus;
- it is valid before the two ports are coupled;
- it is compatible with arbitrary support thinning and reciprocal-row
  coefficients.

Therefore every exceptional two-port alignment branch still has both
individual port voltages broad at the scale (11).

Any positive-dimensional two-port label collapse must come from a
correlation **between two already-broad port-voltage sets**, not from one
port carrying a large fixed-voltage fibre.

---

## 6. Weighted port Parseval

For arbitrary complex leaf coefficients \(a_s\), the already-existing
voltage Fourier average gives
\[
\frac1p
\sum_{\xi\in\mathbf F_p}
\left|
\sum_{s\in S}
a_s e_p(\xi\zeta(s))
\right|^2
=
\sum_Z
\left|
\sum_{\zeta(s)=Z}a_s
\right|^2.
\tag{13}
\]

By the absolute fibre bound,
\[
\boxed{
\frac1p
\sum_\xi
\left|
\sum_s a_s e_p(\xi\zeta(s))
\right|^2
\le
4M^{o(1)}
\sum_s|a_s|^2.
}
\tag{14}
\]

This is a legal physical Bessel estimate on each rooted port.

It does **not** by itself control the total two-port walk voltage
\[
Z_{\rm walk}
=
\epsilon_1\zeta(s)+\epsilon_2\zeta(u),
\]
because different port pairs may have the same sum.

The remaining obstruction is therefore an additive/quotient-phase
correlation between two square-root-scale voltage sets.

---

## 7. Updated critical-book endpoint

Near-critical fixed-boundary saturation now forces
\[
\boxed{
\begin{array}{c}
|\mathscr W|\ge n^{2-o(1)},\\[2mm]
|S|,|U|\ge n^{1-o(1)},\\[2mm]
|\zeta(S)|,|\zeta(U)|\ge n^{1-o(1)},
\end{array}
}
\tag{15}
\]
with fixed physical source chords and fixed boundary endpoints.

So the next analytic problem is no longer a one-port fibre problem.

It is:

> bound the collision energy of the **total** physical walk labels
> \[
> \bigl(
> -\zeta_1(s)+\zeta_2(u),\
> \nu_2(u)/\nu_1(s)
> \bigr)
> \]
> on a dense subset of the product of two square-root-scale voltage sets,
> using the already-existing joint voltage/character transform.

The generic branch is covered by the known finite two-port
\((Z,Q)\)-fibre theorem.  Only its explicit algebraic alignment/pole/
non-birational exceptional loci can support a positive-dimensional
collision family.

This is the precise successor.

No global STATUS/HANDOFF edit is made.
