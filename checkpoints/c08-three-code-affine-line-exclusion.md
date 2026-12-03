# C08 checkpoint — a genuine three-code affine line contains only \(n^{1+o(1)}\) physical codes

**Status: PROVED rank-one exclusion for the three-code BSG branch. Scalar eighth remains OPEN.**

C08 has shown that near-saturation of the native vertex-to-difference map
\[
f\mapsto f*\widetilde f
\]
forces a large low-doubling subset of the genuine modular three-code support
\[
(C,A,B)
=
\bigl(
T(U),\Phi(U),\Phi(V)
\bigr).
\]

The sharp abstract Young extremizer is a coset of an additive subgroup; in
\(\mathbf F_p^3\) the simplest critical model is an affine line of size
\(\asymp p\asymp n^2\).

That model is impossible physically.

For every affine line
\[
L\subset\mathbf F_p^3,
\]
the number of genuine three-code values on the retained first-prime root
core satisfies
\[
\boxed{
|\operatorname{Code}(\mathcal A)\cap L|
\le
n^{1+o(1)}.
}
\tag{1}
\]

Because the three-code fibre is \(O_P(1)\), the same bound holds for
physical conditional records mapping to \(L\).

Therefore a critical
\[
n^{2-o(1)}
\]
low-doubling carrier cannot be rank one.  Any surviving BSG/Freiman
structure must have genuine rank at least two.

---

## 1. Pair-score and pair-potential coordinates

For an ordered physical pair
\[
U=(u,v)
\]
write
\[
T(U)=P(u)+P(v)
\]
for the pair score and
\[
\Phi(U)
\]
for the standard A01 pair-potential coordinate.

For a fixed cubic \(P\),

- \(T(u,v)\) has degree \(3\) in each endpoint;
- \(\Phi(u,v)\) is a fixed nonconstant polynomial of degree at most \(2\)
  in each endpoint.

The A01 three-code of one conditional state is
\[
(C,A,B)
=
\bigl(
T(U),\Phi(U),\Phi(V)
\bigr),
\]
with
\[
T(U)\equiv T(V)\equiv C\pmod p.
\]

The physical fibre of one prescribed
\[
(C,A,B)
\]
is \(O_P(1)\) (at most the existing constant \(36\)).

---

## 2. Lines whose score coordinate varies

Let
\[
L=z_0+t\,d
\]
be an affine line and suppose its score direction is nonzero:
\[
d_C\ne0.
\]

Then \(C\) is a valid line parameter.  Along \(L\),
\[
\boxed{
A=\alpha C+\beta
}
\tag{2}
\]
for fixed
\[
\alpha,\beta\in\mathbf F_p.
\]

Every physical code point on \(L\) supplies an ordered pair
\[
U=(u,v)\in\mathcal A^2
\]
satisfying
\[
\boxed{
\Phi(u,v)
=
\alpha T(u,v)+\beta.
}
\tag{3}
\]

Fix the first endpoint
\[
u\in\mathcal A.
\]

If
\[
\alpha\ne0,
\]
then (3), viewed as an equation in \(v\), has degree exactly \(3\): the
cubic term comes from
\[
-\alpha P(v)
\]
and cannot cancel against the quadratic pair potential.

Hence there are at most \(3\) values of \(v\).

If
\[
\alpha=0,
\]
then
\[
\Phi(u,v)=\beta
\]
is a nonconstant equation of degree at most \(2\) in \(v\), so again there
are \(O_P(1)\) choices.

Therefore
\[
\boxed{
\#\{
U\in\mathcal A^2:
(\,T(U),\Phi(U)\,)
\text{ lies on (2)}
\}
\ll_P n.
}
\tag{4}
\]

Each three-code point on \(L\) must use one such \(U\), so
\[
\boxed{
|\operatorname{Code}(\mathcal A)\cap L|
\ll_P n.
}
\tag{5}
\]

The \(B\)-coordinate can only delete possibilities.

---

## 3. Lines whose score coordinate is constant

Now suppose
\[
d_C=0.
\]

Then the line lies in one pair-score residue plane
\[
C=C_0.
\]

Because the line is nontrivial, at least one of
\[
d_A,\qquad d_B
\]
is nonzero.

Assume first
\[
d_A\ne0.
\]

Distinct code points on \(L\) have distinct \(A\)-coordinates, so they
require distinct outer pair-code values
\[
(C_0,A).
\]

The retained first-prime root core has pair-score population
\[
d_{C_0}\le nM^{o(1)}.
\]

Therefore
\[
|\operatorname{Code}(\mathcal A)\cap L|
\le
d_{C_0}
\le
nM^{o(1)}.
\tag{6}
\]

If
\[
d_A=0,\qquad d_B\ne0,
\]
use the inner pair \(V\) instead and obtain the same bound.

Thus
\[
\boxed{
d_C=0
\Longrightarrow
|\operatorname{Code}(\mathcal A)\cap L|
\le
nM^{o(1)}.
}
\tag{7}
\]

Combining (5) and (7) proves (1).

---

## 4. Physical-record count

The modular three-code fibre is \(O_P(1)\), so
\[
\boxed{
\#\{
\text{physical conditional records with code in }L
\}
\le
n^{1+o(1)}.
}
\tag{8}
\]

This is far below the critical three-code mass
\[
n^{2-o(1)}
\]
forced by a near-saturated vertex-to-difference Young step.

---

## 5. Consequence for the BSG inverse

C08's BSG checkpoint gives, on a near-extremal branch, a large code subset
\[
X\subset\mathbf F_p^3
\]
with
\[
|X|=n^{2-o(1)}
\]
and
\[
|X-X|=n^{2+o(1)}.
\]

Equation (1) proves that \(X\) cannot be contained, up to subpower loss, in
one affine line.

More quantitatively, covering \(X\) by affine lines requires at least
\[
\boxed{
n^{1-o(1)}
}
\tag{9}
\]
distinct lines.

Thus the remaining low-doubling branch has genuine affine/Freiman rank at
least two.

The one-dimensional subgroup/coset extremizer of Young is physically
excluded.

---

## 6. What remains

A two-dimensional generalized arithmetic progression of size
\[
n^{2-o(1)}
\]
can still have subpower doubling and is not ruled out by this checkpoint.

So the next structural target is now sharper:

> bound the intersection of the physical three-code support with a
> rank-two affine progression / approximate plane, retaining the
> first-prime row provenance.

A single affine plane can still contain \(n^{2+o(1)}\) code points
abstractly, so a genuinely new two-coordinate arithmetic input is required.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
