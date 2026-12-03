# C01 checkpoint — the \(Q(V_0)=\pm Q(V_1)\) Mellin resonance survives only on \(p\mid J\)

**Status: PROVED algebraic repair of the remaining \(Q\)-resonant endpoint lanes. Scalar eighth remains OPEN.**

The generic joint Mellin/C02 checkpoint proved an absolute \((V,J)\to\lambda\)
fibre when
\[
q_0:=Q(V_0)\ne\pm Q(V_1)=:\pm q_1.
\]
The only reason those two ratios were excluded was that the degree-four
homogeneous parts of the two elimination curves then share a factor at
infinity.

This note resolves that loss.

After the already-paid double-zero pair-score sector is removed, if
\[
\boxed{J\not\equiv0\pmod p,}
\]
then the same two quartics have **no common algebraic component even when
\(q_0=\pm q_1\)**.

Hence the absolute joint fibre
\[
\#\{\lambda:(V,J,\lambda)\text{ is live}\}=O(1)
\]
holds on every endpoint except the single combined modular resonance
\[
\boxed{
q_0=\pm q_1,\qquad p\mid J.
}
\]

## 1. Setup

Use the notation of the preceding joint checkpoint. The eliminated Mellin
curve is
\[
H(X,Y)
=
q_0Y(X^3-2\kappa X+2c_0)
-q_1X(Y^3-2\kappa Y+2c_1),
\tag{1}
\]
while the fixed-\(J\) curve is
\[
G(X,Y)
=
(X-s_0)^4+4\kappa(X-s_0)^2
-(s_1-Y)^4-4\kappa(s_1-Y)^2-\bar J,
\tag{2}
\]
with
\[
\bar J=3J\bmod p.
\]

Throughout \(p>3\), and the standard \(p\equiv3\pmod4\) core makes
\(q_0q_1\ne0\).

The double-zero pair-score sector
\[
c_0=c_1=0
\]
has already been paid globally at \(n^{3+o(1)}\). We may therefore invoke
that payment whenever both pair scores vanish.

## 2. Equal pair potentials: \(q_0=q_1\)

Put
\[
q_0=q_1=q\ne0.
\]
After dividing by \(q\),
\[
\boxed{
H_+(X,Y)
=
XY(X^2-Y^2)+2(c_0Y-c_1X).
}
\tag{3}
\]

Regard (3) as a cubic in \(Y\) over the rational function field
\(\overline{\mathbf F}_p(X)\):
\[
-X Y^3+(X^3+2c_0)Y-2c_1X.
\tag{4}
\]

Assume first \(c_0c_1\ne0\). By the rational-root theorem, a rational root
can only have one of the forms
\[
Y=\alpha,\qquad
Y=\alpha X,\qquad
Y=\alpha/X.
\]
Direct substitution shows:
- \(Y=\alpha\) is impossible;
- \(Y=\alpha/X\) is impossible;
- \(Y=\alpha X\) is possible only for
  \[
  \alpha=\pm1,\qquad c_1=\alpha c_0.
  \]

Therefore, unless
\[
c_1=\pm c_0,
\]
the cubic (4), hence \(H_+\), is irreducible over the rational function
field.

Since the degree-four leading form of \(H_+\) is
\[
XY(X^2-Y^2),
\]
while that of \(G\) is
\[
X^4-Y^4=(X^2-Y^2)(X^2+Y^2),
\]
an irreducible degree-four \(H_+\) cannot divide \(G\). Thus there is no
common component.

### The factor \(c_1=c_0\)

For \(c_1=c_0=c\ne0\),
\[
H_+
=
(X-Y)\,C_+(X,Y),
\]
where the residual cubic has leading form
\[
XY(X+Y).
\]

The cubic is irreducible: as a quadratic in \(Y\), its discriminant is a
nonzero scalar multiple of
\[
X(X^3+8c),
\]
which is not a square in \(\overline{\mathbf F}_p(X)\) because it has odd
valuation at \(X=0\).

Its leading form cannot divide \(X^4-Y^4\), so the only possible common
factor is the line
\[
X=Y.
\]

On that line,
\[
G(X,X)
=
f(X-s_0)-f(X-s_1)-\bar J,
\qquad
f(z)=z^4+4\kappa z^2.
\]
If this is identically zero, comparison of the cubic coefficient gives
\[
s_0=s_1,
\]
after which the two \(f\)-terms are identical and
\[
\boxed{\bar J=0.}
\tag{5}
\]

Thus for \(\bar J\ne0\), the line is not common.

### The factor \(c_1=-c_0\)

The same argument gives
\[
H_+=(X+Y)C_-(X,Y),
\]
with an irreducible cubic. The only possible common line is
\[
X=-Y.
\]
There
\[
G(X,-X)
=
f(X-s_0)-f(X+s_1)-\bar J.
\]
Identity forces
\[
s_0=-s_1
\]
and then again
\[
\boxed{\bar J=0.}
\tag{6}
\]

### One zero pair score

If exactly one of \(c_0,c_1\) is zero, \(H_+\) factors off \(X\) or \(Y\);
the remaining cubic is irreducible because its quadratic discriminant has
a simple zero at the origin. The coordinate line is not a factor of \(G\),
whose restriction there is still a genuine quartic.

If \(c_0=c_1=0\), the sector is already globally paid; moreover the only
possible common diagonal/anti-diagonal lines again require \(\bar J=0\).

Therefore
\[
\boxed{
q_0=q_1,\ \bar J\ne0
\Longrightarrow
\gcd(H,G)=1.
}
\tag{7}
\]

## 3. Opposite pair potentials: \(q_0=-q_1\)

Write
\[
q_0=q,\qquad q_1=-q.
\]
After dividing by \(q\),
\[
\boxed{
H_-(X,Y)
=
XY(X^2+Y^2-4\kappa)+2c_0Y+2c_1X.
}
\tag{8}
\]

As a cubic in \(Y\),
\[
X Y^3+(X^3-4\kappa X+2c_0)Y+2c_1X.
\tag{9}
\]

When \(c_0c_1\ne0\), the same rational-root theorem leaves only
\[
Y=\alpha,\quad \alpha X,\quad \alpha/X.
\]
The first and third are impossible. The second is possible only if
\[
\alpha^2=-1,\qquad
\kappa=0,\qquad
c_1=-\alpha c_0.
\tag{10}
\]

So outside the pure-cubic special case (10), \(H_-\) is irreducible and
cannot divide \(G\), since its leading form
\[
XY(X^2+Y^2)
\]
is not proportional to \(X^4-Y^4\).

In the exceptional case (10), \(H_-\) has one linear factor
\[
Y=\alpha X,\qquad \alpha^2=-1,
\]
and an irreducible residual cubic. On that line, with \(\kappa=0\),
\[
G(X,\alpha X)
=
(X-s_0)^4-(s_1-\alpha X)^4-\bar J.
\]
For this to be identically zero, comparison of coefficients forces
\[
s_0=\alpha^3s_1,
\]
in which case the two fourth powers coincide identically and again
\[
\boxed{\bar J=0.}
\tag{11}
\]

If exactly one of \(c_0,c_1\) vanishes, (8) factors off one coordinate
line and an irreducible cubic; the coordinate line is never a factor of
\(G\).

If both vanish, the entire double-zero pair-score endpoint sector is already
paid by the preceding C01 checkpoint.

Hence
\[
\boxed{
q_0=-q_1,\ \bar J\ne0
\Longrightarrow
\gcd(H,G)=1
}
\tag{12}
\]
after the paid double-zero sector is removed.

## 4. Absolute fibre on every nonzero \(J\bmod p\) lane

Equations (7) and (12), combined with the generic
\(q_0\ne\pm q_1\) theorem, show:

\[
\boxed{
\bar J\ne0
\Longrightarrow
\#\{(X,Y):H=G=0\}\le16
}
\tag{13}
\]
for every live compressed endpoint outside the already-paid double-zero
pair-score sector.

At least one of \(X,Y\) determines \(\lambda\), so
\[
\boxed{
\#\{\lambda:
(V,J,\lambda)\text{ is live}\}
\le16.
}
\tag{14}
\]

Thus the previous \(Q\)-resonant exception disappears completely whenever
\[
p\nmid J.
\]

## 5. The exact remaining joint resonance

The only unresolved endpointwise joint lane is now
\[
\boxed{
p\mid J
\quad\text{and}\quad
Q(V_0)=\pm Q(V_1),
}
\tag{15}
\]
with the double-zero pair-score sector already deleted.

This is much smaller than the previous \(O(n^3)\) unconditional
\(Q\)-resonant support.

Moreover C02's divisor identity
\[
3J
=
(h-h')\Big((h+h')(h^2+h'^2+4\kappa)-4t\Big)
\]
and \(p\mid t,J\) give the exact modular split
\[
\boxed{
(h-h')(h+h')(h^2+h'^2+4\kappa)
\equiv0\pmod p.
}
\tag{16}
\]

Therefore the only remaining joint resonance is a union of three explicit
finite-field defect loci:
\[
\boxed{
h\equiv h',
\qquad
h\equiv-h',
\qquad
h^2+h'^2+4\kappa\equiv0
\pmod p.
}
\tag{17}
\]

The next task is to pay (17) with the actual first-prime row weights, not
to revisit the generic Mellin/J elimination.

No global STATUS.md or HANDOFF.md edit is made.
