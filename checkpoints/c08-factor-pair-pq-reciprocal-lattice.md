# C08 checkpoint — factor-pair completion exposes a transverse p-horizontal / q-vertical reciprocal lattice

**Status: PROVED exact CRT ratio structure inside the two-center eight-factor-pair normal form. Scalar eighth remains OPEN at coupling the fixed derivative equations to this lattice.**

Use C01's factor-pair coordinates

\[
d_{r,\epsilon}m_{r,\epsilon}
=
L+c_{r,\epsilon},
\qquad
c_{r,\epsilon}=A(r-\epsilon h),
\]

for

\[
r\in\{0,U,V,U+V\},
\qquad
\epsilon\in\{0,1\}.
\]

After the q zero-\(\Lambda\) cleanup,

\[
q\nmid d_{r,\epsilon}m_{r,\epsilon}
\]

for every cell.

At p, the two pair-score rows are distinct and \(\Lambda\) has only one zero
residue.  Hence at least one of the two role rows

\[
\epsilon=\epsilon_p
\]

is completely p-unit:

\[
p\nmid d_{r,\epsilon_p}m_{r,\epsilon_p}
\qquad\forall r.
\]

On this chart the exact product grid gives two complementary systems.

## Horizontal p-reciprocity

For every horizontal translation \(\Delta\in\{U,V\}\) for which both cells
occur in the parallelogram,

\[
d_{r+\Delta,\epsilon_p}m_{r+\Delta,\epsilon_p}
-
d_{r,\epsilon_p}m_{r,\epsilon_p}
=
A\Delta.
\]

Since \(p\mid U,V\),

\[
d_{r+\Delta,\epsilon_p}m_{r+\Delta,\epsilon_p}
\equiv
d_{r,\epsilon_p}m_{r,\epsilon_p}
\pmod p.
\]

All four factors are p-units, so

\[
\boxed{
\frac{d_{r+\Delta,\epsilon_p}}{d_{r,\epsilon_p}}
\equiv
\frac{m_{r,\epsilon_p}}{m_{r+\Delta,\epsilon_p}}
\pmod p.
}
\tag{1}
\]

Thus every horizontal divisor ratio is the inverse quotient-factor ratio.

## Vertical q-reciprocity

For every record column \(r\),

\[
d_{r,0}m_{r,0}
-
d_{r,1}m_{r,1}
=
Ah.
\]

Since \(q\mid h\) and every factor is a q-unit,

\[
\boxed{
\frac{d_{r,1}}{d_{r,0}}
\equiv
\frac{m_{r,0}}{m_{r,1}}
\pmod q.
}
\tag{2}
\]

Thus each vertical divisor ratio is the inverse quotient-factor ratio at
the native prime q.

Equations (1)--(2) are exact consequences of the characteristic-zero score
grid plus the two physical CRT primes. They do not introduce any extra
spectral coordinate.

---

## 1. Existence of a p-unit role row

Recall

\[
\Lambda(T)=AT+B,
\qquad
p\nmid A.
\]

The congruence

\[
\Lambda(T)\equiv0\pmod p
\]

has one residue \(T_p^*\).

All four upper scores lie in one p-row \(i\); all four lower scores lie in a
different p-row \(i'\).

Hence at most one of \(i,i'\) equals \(T_p^*\).

Choose

\[
\epsilon_p
\]

to be the other role.

Then for every \(r\),

\[
p\nmid\Lambda(S+r-\epsilon_p h).
\]

Since

\[
d_{r,\epsilon_p}m_{r,\epsilon_p}
=
\Lambda(S+r-\epsilon_p h),
\]

both factors are p-units.

This proves the unit hypothesis used in (1).

---

## 2. q-units in all eight cells

C01's factor-pair normal form removes the unique q-column satisfying

\[
\Lambda(T)\equiv0\pmod q.
\]

Therefore

\[
q\nmid\Lambda(S+r-\epsilon h)
\]

for all eight retained score cells.

Hence

\[
q\nmid d_{r,\epsilon},
\qquad
q\nmid m_{r,\epsilon}
\]

for all \((r,\epsilon)\).

So every vertical ratio in (2) is defined.

---

## 3. Horizontal p-holonomy

For the p-unit role row, define

\[
\alpha_U(r)
=
\frac{d_{r+U,\epsilon_p}}{d_{r,\epsilon_p}}
\in\mathbf F_p^\times,
\]

\[
\alpha_V(r)
=
\frac{d_{r+V,\epsilon_p}}{d_{r,\epsilon_p}}
\in\mathbf F_p^\times.
\]

Then (1) gives the quotient-factor companions

\[
\alpha_U(r)^{-1}
=
\frac{m_{r+U,\epsilon_p}}{m_{r,\epsilon_p}},
\]

\[
\alpha_V(r)^{-1}
=
\frac{m_{r+V,\epsilon_p}}{m_{r,\epsilon_p}}.
\]

Around the exact score parallelogram,

\[
\boxed{
\alpha_U(0)\alpha_V(U)
=
\alpha_V(0)\alpha_U(V)
=
\frac{d_{U+V,\epsilon_p}}{d_{0,\epsilon_p}}
\pmod p.
}
\tag{3}
\]

The same identity holds inversely in the m-coordinates.

Thus the horizontal p-factor lattice has zero multiplicative curl.

---

## 4. Vertical q-ratios

For every column \(r\), define

\[
\beta(r)
=
\frac{d_{r,1}}{d_{r,0}}
\in\mathbf F_q^\times.
\]

Then

\[
\boxed{
\beta(r)^{-1}
=
\frac{m_{r,1}}{m_{r,0}}
\pmod q.
}
\tag{4}
\]

The four \(\beta(r)\) are genuine q-native factor ratios attached to the four
translated records.

The fixed one-port derivative equations are additional bounded-degree
relations among these factor pairs and the square roots

\[
3\Delta_{r,\epsilon}^2
=
4m_{r,\epsilon}-d_{r,\epsilon}^2-4\kappa.
\]

So the terminal arithmetic problem can be restated as:

> can the two fixed q-derivative equations coexist on a power-rich family
> of factor-pair parallelograms whose p-horizontal divisor/quotient ratios
> are reciprocal and curl-free, while the q-vertical divisor/quotient
> ratios are reciprocal, and all cross-cell prime support is private?

This is a strictly more structured problem than the one-prime q-native
countermodel.

---

## 5. Cross-ratio form

Equation (3) yields

\[
\boxed{
\frac{d_{U,\epsilon_p}d_{V,\epsilon_p}}
     {d_{0,\epsilon_p}d_{U+V,\epsilon_p}}
\equiv
\frac{
m_{0,\epsilon_p}m_{U+V,\epsilon_p}
}{
m_{U,\epsilon_p}m_{V,\epsilon_p}
}
\pmod p.
}
\tag{5}
\]

Similarly, vertical reciprocity gives for any two columns \(r,r'\)

\[
\boxed{
\frac{
d_{r,1}d_{r',0}
}{
d_{r,0}d_{r',1}
}
\equiv
\frac{
m_{r,0}m_{r',1}
}{
m_{r,1}m_{r',0}
}
\pmod q.
}
\tag{6}
\]

These are the natural projective coordinates for any future mixed-p/q
resultant.

---

## 6. Route consequence

A future lifting step should not treat p merely as the single congruence

\[
S\equiv i\pmod p.
\]

In the factor-pair chart that congruence propagates to the full horizontal
ratio lattice (1),(3),(5).

Likewise q is not merely a label modulus: exact common level \(h\) propagates
to the vertical factor reciprocity (2),(4),(6).

The naive determinant audit still shows these are not automatically extra
independent p/q ideal normals.  Their value is algebraic:

- they permit elimination in unit ratio variables;
- any candidate derivative factor which violates reciprocity is impossible;
- any surviving exact carrier must respect both transverse ratio systems.

No global STATUS.md or HANDOFF.md edit is made.
