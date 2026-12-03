# C03 checkpoint 108 — nonexceptional cubic pair-score rows contain at most six points of any conic

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED degree-two carrier exclusion on the canonical pair-score row. Scalar eighth remains OPEN, but every proper degree-two carrier is now excluded.

C02 \`388c0f5b\` proves the \(\mathbf F_p\)-rational degree-one classification on one depressed cubic pair-score row. For the conic theorem we need the slightly stronger geometric statement over the algebraic closure. It is elementary and is proved directly below.

Write
\[
F_C(X,Y)=X^3+Y^3+\kappa(X+Y)-C.
\tag{1}
\]

For every nonexceptional row
\[
\boxed{C\ne0,}
\tag{2}
\]
the projective cubic \(\overline F_C=0\) has **no line component over the algebraic closure**, hence is geometrically irreducible.

Therefore every conic \(Q=0\) which is not the cubic itself has no common component with \(F_C\), and Bézout gives
\[
\boxed{
\#\{(X,Y):F_C(X,Y)=Q(X,Y)=0\}\le6
}
\tag{3}
\]
counting distinct affine points.

The exceptional row is genuinely different:
\[
F_0(X,Y)
=
(X+Y)\bigl(X^2-XY+Y^2+\kappa\bigr),
\tag{4}
\]
so it contains both a line and a conic component.

---

## 1. Projective line-factor classification over the algebraic closure

Homogenize:
\[
\overline F_C(X,Y,Z)
=
X^3+Y^3+\kappa(X+Y)Z^2-CZ^3.
\tag{5}
\]

A reducible projective cubic over an algebraically closed field has a projective line factor. We classify all possible line factors of (5), in characteristic \(>3\).

### The line at infinity is not a component

If
\[
Z=0
\]
were a component, then
\[
\overline F_C(X,Y,0)=X^3+Y^3
\]
would vanish identically on the line at infinity. It does not.

So \(Z\) is not a factor.

### A vertical affine line is impossible

A vertical projective line has form
\[
X=aZ.
\]

Substitution gives
\[
\overline F_C(aZ,Y,Z)
=
Y^3+\text{terms of degree at most one in }Y.
\]

The coefficient of \(Y^3\) is \(1\), so this cannot vanish identically. Hence no vertical line is a component.

### Every remaining line forces \(C=0\)

Every other projective line may be written
\[
Y=mX+bZ.
\]

Substitute into (5):
\[
\begin{aligned}
\overline F_C(X,mX+bZ,Z)
={}&
(1+m^3)X^3
+3m^2b\,X^2Z\\
&+\bigl(3mb^2+\kappa(1+m)\bigr)XZ^2\\
&+\bigl(b^3+\kappa b-C\bigr)Z^3.
\end{aligned}
\tag{6}
\]

For the line to be a component, all four coefficients must vanish.

The \(X^3\)-coefficient gives
\[
m^3=-1.
\tag{7}
\]

Thus \(m\ne0\). Since the characteristic is \(>3\), the \(X^2Z\)-coefficient then gives
\[
3m^2b=0
\quad\Longrightarrow\quad
b=0.
\tag{8}
\]

The constant coefficient in (6) becomes
\[
-C=0.
\]

Hence
\[
\boxed{
\text{any projective line factor of }\overline F_C
\Longrightarrow
C=0.
}
\tag{9}
\]

Therefore for every nonexceptional row \(C\ne0\),
\[
\boxed{
\overline F_C
\text{ has no line factor over }\overline{\mathbf F}_p.
}
\tag{10}
\]

Because every reducible cubic over an algebraically closed field has a line factor,
\[
\boxed{
C\ne0
\Longrightarrow
\overline F_C
\text{ is geometrically irreducible.}
}
\tag{11}
\]

This is the geometric statement needed for Bézout. It does not rely on the restriction \(p\equiv2\pmod3\); only the usual good-characteristic condition \(p>3\) is used.

---

## 2. Reducible conic

Let
\[
Q=L_1L_2
\]
over the algebraic closure, allowing a repeated line.

By (10), neither line is a component of \(\overline F_C\).

Bézout gives
\[
I(\overline F_C,L_i)\le3.
\]

Hence
\[
\boxed{
I(\overline F_C,\overline Q)\le6.
}
\tag{12}
\]

So the number of distinct affine common points is at most six.

---

## 3. Irreducible conic

If \(Q\) is irreducible of degree two, geometric irreducibility (11) implies that \(Q\) cannot be a component of the cubic.

Therefore the projective curves have no common component, and Bézout gives
\[
\boxed{
I(\overline F_C,\overline Q)
\le
3\cdot2
=
6.
}
\tag{13}
\]

Again this bounds the number of distinct affine intersections by six.

This proves (3).

---

## 4. Exceptional row is genuinely sharp

At
\[
C=0,
\]
the exact factorization is
\[
\boxed{
F_0=(X+Y)(X^2-XY+Y^2+\kappa).
}
\tag{14}
\]

Thus the exceptional row contains:

- the anti-diagonal line \(X+Y=0\);
- the conic \(X^2-XY+Y^2+\kappa=0\).

So neither the degree-one nor degree-two carrier exclusion can hold on this row.

This is the correct negative control and justifies keeping the exceptional row in its separate ledger.

---

## 5. Original integral cubic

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
\tag{15}
\]

Thus an original pair-score residue maps to
\[
C_{\rm dep}=27a^2C_{\rm orig}-2\mu.
\]

The unique exceptional original row is
\[
\boxed{
27a^2C_{\rm exc}-2\mu=0.
}
\tag{16}
\]

At every good prime the affine change of coordinates is invertible, so a conic remains a conic and the six-point theorem transfers unchanged:
\[
\boxed{
C_{\rm orig}\ne C_{\rm exc}(p)
\Longrightarrow
\text{one conic contains at most six residue pair states.}
}
\tag{17}
\]

---

## 6. Physical lifting

At the current root-scale/critical-prime setup, one fixed residue pair state has only
\[
M^{o(1)}
\]
literal physical lifts after exact score, row, and retained provenance are restored.

Therefore
\[
\boxed{
\text{one conic on one live nonexceptional score row}
\Longrightarrow
M^{o(1)}
\text{ physical pair states}.
}
\tag{18}
\]

Endpoint-disjointness, synchronized companion conditions, exact-\(h\) conditions, and CRT-strip restrictions only delete candidates.

So a polynomial heavy strip cannot be supported on finitely many proper conics.

---

## 7. Consequence for synchronized CRT strictness

C08's all-boundary relative-Sidon no-go proves that local finite-to-one label geometry alone cannot improve the final Young/Cauchy step. The remaining possible extremizer must use synchronized exact-level companion structure.

Checkpoint 108 rules out every degree-two explanation inside one live nonexceptional pair-score row:
\[
\boxed{
\text{proper conic carrier}
\Longrightarrow
O_P(1)
\text{ residue points}.
}
\tag{19}
\]

Together with the C02 affine-line classification, the first algebraic carrier not already excluded is degree three.

But degree three is qualitatively different: the pair-score row itself is a geometrically irreducible cubic.

Hence the next question is not another low-degree intersection count. It is whether an alleged cubic carrier is simply the native score cubic itself, and then how the synchronized lower companion pair behaves.

---

## 8. Exact successor

The correct next theorem is the arbitrary bounded-degree version:

> on a nonexceptional score row, every fixed-degree curve which does not contain the native cubic has only \(O_d(1)\) common points.

That follows immediately from geometric irreducibility and Bézout and is recorded separately in checkpoint 109.

After that, the only genuine algebraic strictness problem is a **correspondence problem between the upper and lower companion score cubics** at one exact nonzero level.

No further line/conic classification is needed.

---

## 9. Verdict

**PROVED:** for \(C\ne0\), the pair-score cubic is geometrically irreducible.

**PROVED:** every conic meets it in at most six points.

**SHARP:** \(C=0\) contains a genuine line and conic component.

**NEXT:** arbitrary bounded-degree carrier exclusion, then synchronized upper/lower cubic correspondence.
