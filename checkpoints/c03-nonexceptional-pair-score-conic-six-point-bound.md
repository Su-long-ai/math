# C03 checkpoint 108 — nonexceptional cubic pair-score rows contain at most six points of any conic

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED degree-two carrier exclusion on the canonical pair-score row. Scalar eighth remains OPEN, but the synchronized-strip algebraic obstruction now begins at degree at least three.

C02 \`388c0f5b\` classifies every affine line contained in one depressed cubic pair-score row:
\[
P_\kappa(X)+P_\kappa(Y)=C,
\qquad
P_\kappa(T)=T^3+\kappa T.
\]
For a good prime
\[
p>3,\qquad p\equiv2\pmod3,
\]
a nonconstant affine line can contain four points of one row only on the unique exceptional row
\[
C=0,
\]
where the anti-diagonal
\[
X+Y=0
\]
is an actual component.

The next structural threshold proposed by C02 was degree two.

It closes immediately by Bézout plus the line classification:

> **Theorem.** Fix a nonexceptional row
> \[
> C\ne0.
> \]
> Let
> \[
> Q(X,Y)=0
> \]
> be any affine conic, reducible or irreducible, over the algebraic closure. Then
> \[
> \boxed{
> \#\{(X,Y):
> P_\kappa(X)+P_\kappa(Y)=C,\ Q(X,Y)=0\}
> \le6
> }
> \tag{1}
> \]
> counting distinct affine intersection points.
>
> Hence any physical subset of a nonexceptional canonical score row lying on one conic has only
> \[
> O_P(1)
> \]
> residue points and \(M^{o(1)}\) integer lifts.

Therefore a polynomial-size curve-supported synchronized strip cannot be explained by any degree-one **or degree-two** pair-state carrier on a live nonexceptional row.

The first unresolved bounded-degree carrier degree is now
\[
\boxed{3.}
\]

The result is sharp at the exceptional row:
\[
F_0(X,Y)
=
(X+Y)\bigl(X^2-XY+Y^2+\kappa\bigr),
\tag{2}
\]
so \(C=0\) genuinely contains both a line and a conic component.

---

## 1. Pair-score cubic

Write
\[
F_C(X,Y)
=
X^3+Y^3+\kappa(X+Y)-C.
\tag{3}
\]

The physical pair-score row is
\[
F_C(X,Y)=0.
\]

Its total degree is three.

For \(C=0\),
\[
F_0
=
(X+Y)(X^2-XY+Y^2+\kappa),
\tag{4}
\]
which displays the known exceptional anti-diagonal and an actual quadratic component.

We now assume
\[
\boxed{C\ne0.}
\tag{5}
\]

---

## 2. Nonexceptional row has no affine line component

Suppose
\[
L(X,Y)=0
\]
is a nonconstant affine line component of \(F_C=0\).

Then the line contains all of its field/algebraic-closure points on the cubic, in particular at least four distinct points after passing to a sufficiently large extension field.

The polynomial proof of C02 \`388c0f5b\` is algebraic, not a counting accident: substituting an affine line
\[
(X,Y)=(A+ru,B+rv)
\]
into \(F_C\) and comparing the cubic coefficients forces
\[
v=-u,\qquad B=-A,\qquad C=0.
\]

Thus (5) forbids any line factor:
\[
\boxed{
C\ne0
\Longrightarrow
F_C
\text{ has no affine linear component.}
}
\tag{6}
\]

Equivalently, every affine line meets \(F_C=0\) in at most three points counting multiplicity.

---

## 3. Reducible conic

Assume first that
\[
Q=L_1L_2
\]
over the algebraic closure, allowing repeated lines.

By (6), neither \(L_i\) is a component of \(F_C\).

Bézout for a line and a cubic gives at most three intersections counting multiplicity:
\[
I(F_C,L_i)\le3.
\]

Therefore
\[
\boxed{
I(F_C,Q)
\le3+3=6.
}
\tag{7}
\]

This includes a double line:
\[
Q=L^2,
\]
for which the set of distinct affine intersection points is even smaller.

---

## 4. Irreducible conic

Now suppose \(Q\) is irreducible of degree two.

If \(F_C\) and \(Q\) have no common component, Bézout gives
\[
\boxed{
I(F_C,Q)\le 3\cdot2=6.
}
\tag{8}
\]

So the only possible obstruction is that the conic itself is a component of the cubic.

Assume for contradiction
\[
Q\mid F_C.
\]

Since
\[
\deg F_C=3,\qquad \deg Q=2,
\]
there is a nonconstant affine linear polynomial \(L\) and scalar \(\alpha\ne0\) such that
\[
F_C=\alpha QL.
\tag{9}
\]

Thus \(L=0\) is an affine line component of \(F_C=0\), contradicting (6).

Hence an irreducible conic cannot be a component on a nonexceptional row.

Combining with (8):
\[
\boxed{
I(F_C,Q)\le6.
}
\tag{10}
\]

---

## 5. Projective/infinity issue

The affine bound above is enough for physical roots, but no component can hide only at infinity.

Homogenize:
\[
\overline F_C(X,Y,Z)
=
X^3+Y^3+\kappa(X+Y)Z^2-CZ^3.
\]

If an affine conic shared a positive-dimensional affine component with \(F_C\), their projective closures would share the projective closure of that component.

Conversely, Bézout counts projective intersections, including infinity, so
\[
I_{\mathbf P^2}(\overline F_C,\overline Q)\le6
\]
whenever there is no common component.

Thus the affine distinct-point bound (1) follows a fortiori.

---

## 6. Original integral cubic

For
\[
P(x)=ax^3+bx^2+cx+d,\qquad a\ne0,
\]
use the standard affine depression
\[
X=3ax+b,\qquad Y=3ay+b.
\]

There are fixed constants \(\kappa,\mu\) such that
\[
27a^2(P(x)+P(y))-2\mu
=
X^3+\kappa X+Y^3+\kappa Y.
\tag{11}
\]

Therefore every original pair-score residue maps to one depressed row
\[
C_{\rm dep}
=
27a^2 C_{\rm orig}-2\mu.
\]

The unique exceptional original row is
\[
\boxed{
27a^2 C_{\rm exc}-2\mu=0.
}
\tag{12}
\]

Because the change \((x,y)\mapsto(X,Y)\) is affine invertible modulo every good prime, conics map to conics and the six-point theorem transfers unchanged.

Hence on every live nonexceptional original score row:
\[
\boxed{
\text{one conic}
\Longrightarrow
\le6
\text{ residue pair states}.
}
\tag{13}
\]

---

## 7. Physical lifting

At the current root-scale/critical-prime setup, one fixed residue pair state has only the already-standard
\[
M^{o(1)}
\]
literal integer lifts after the retained exact score / row / root-injective provenance is restored.

Therefore:
\[
\boxed{
\text{one conic on one live nonexceptional score row}
\Longrightarrow
M^{o(1)}
\text{ physical pair states}.
}
\tag{14}
\]

Endpoint-disjointness, synchronized companion conditions, exact-\(h\) conditions, and CRT strip restrictions only delete candidates.

So no polynomial heavy strip can be supported on finitely many conics.

---

## 8. Sharp exceptional row

At
\[
C=0,
\]
equation (4) gives the genuine quadratic component
\[
\boxed{
X^2-XY+Y^2+\kappa=0.
}
\tag{15}
\]

Thus the degree-two theorem cannot be extended to the exceptional row.

This is useful rather than problematic:

- the exceptional row is already a separately routed singular/zero-sum sector;
- the conic shows that this routing is genuinely necessary;
- it gives the correct negative control for any future degree-two argument.

---

## 9. Consequence for synchronized CRT strictness

C02's all-boundary relative-Sidon no-go shows that local finite-to-one label geometry alone cannot improve the final Young/Cauchy step.

The remaining possible positive extremizer must use the synchronized exact-level companion structure.

Checkpoint 108 now rules out the two lowest algebraic explanations for such a synchronized carrier on a live nonexceptional score row:

1. affine line carrier: impossible by C02 \`388c0f5b\`;
2. conic carrier: at most six points by (1).

Therefore any polynomial-size algebraic carrier in the pair-state plane must have
\[
\boxed{
\deg\ge3.
}
\tag{16}
\]

This materially narrows the “whole-strip algebraic coupling” branch in C01 \`68ee642a\`.

---

## 10. Exact successor

The degree-three threshold is qualitatively different because the score row itself is cubic.

For another cubic carrier
\[
G(X,Y)=0,
\]
more than nine common points force a common component. Since \(F_C\) is itself degree three, the only polynomial-size possibility is that \(G\) contains the **actual pair-score cubic component**.

Thus the next carrier theorem should be formulated as:

> if a synchronized strip has polynomially many upper pair states on a bounded-degree curve of degree three, then either that curve is exactly the native pair-score row (or its exceptional factor), or the intersection is \(O(1)\).

The nontrivial content after that is no longer Bézout; it is whether the **translated companion pair states at the same exact nonzero level** can simultaneously remain on the required second row while the upper pairs range on the whole native cubic.

That is the first genuinely synchronized degree-three problem.

---

## 11. Verdict

**PROVED:** every conic meets a live nonexceptional cubic pair-score row in at most six residue points.

**SHARP:** the exceptional zero-sum row contains a genuine conic component.

**CONSEQUENCE:** canonical curve-supported heavy strips on nonexceptional rows cannot be degree one or two.

**NEXT:** degree-three synchronized companion classification.
