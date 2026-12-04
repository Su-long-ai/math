# C03 pair-state R1: the regular symmetric common component is zero-dimensional off one explicit phase-cancellation locus

**Branch:** \`research/c03-r1-common-component-classification-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact elimination on the reduced-phase R1 branch. The unrestricted scalar eighth remains OPEN only on the explicit one-port phase-cancellation locus and the separately listed reflected branches.

This continues the common-component classification in
\`research/c03-normalization-audit/checkpoints/c03-joint-pair-state-common-component-reduction.md\`.

That checkpoint reduces every regular--regular positive-dimensional joint
\((H,\nu)\) pair-state fibre to the nontrivial affine symmetry
\[
z_2=-z_1,\qquad
j_2-j_1=-\frac32z_1,
\qquad
w=v-\frac12z_1,
\tag{1}
\]
together with

- equality of the finite-pole residues;
- an exact translated quotient-phase identity.

The present note eliminates this R1 branch completely on the open chart on
which each one-port quotient phase is already reduced as a genuine
quadratic-over-quadratic rational function.

The only live residue pattern is
\[
\boxed{
c_2=-c_1,\qquad
z_2=-z_1,\qquad
16\kappa+21z_1^2=0.
}
\tag{2}
\]
Thus for fixed \(\kappa\) and one good prime \(p>11\), R1 has at most two
boundary residues \(z_1\), hence only \(O(1)\) residue port states on a
root-injective carrier.

Everything else is a repeated-root / zero-gap branch or an algebraic
contradiction.

---

## 1. Exact reduced numerator and denominator quadrics

For one live source chord
\[
c=(x,y),\qquad j=x-y\ne0,
\]
and one fixed target boundary root \(z\), write
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

The exact B09 first and second phases from C03 checkpoint 49 may be written,
up to nonzero factors independent of the moving companion \(v\), as
\[
\lambda(v)\sim \Lambda_{x,j,z}(v),
\qquad
\mu(v)\sim M_{x,j,z}(v),
\]
where
\[
\boxed{
\Lambda_{x,j,z}(v)
=
jQ(z,v)-Q(x,x-j)(z-v),
}
\tag{3}
\]
and
\[
\boxed{
M_{x,j,z}(v)
=
(z-x)Q(v,x-j)-Q(z,x)(v-x+j).
}
\tag{4}
\]

Both are quadratics in \(v\).

Their resultant is
\[
\begin{aligned}
\operatorname{Res}_v(\Lambda,M)
&=
-3j(x-z)(x-j-z)^2(x-j+z)\,
\mathfrak C(x,j,z;\kappa),
\end{aligned}
\tag{5}
\]
with
\[
\boxed{
\begin{aligned}
\mathfrak C
={}&j^2x-j^2z+j\kappa-2jx^2+4jxz+jz^2\\
&+\kappa x-\kappa z+3x^3-3x^2z.
\end{aligned}
}
\tag{6}
\]

On the regular four-distinct live chart,

- \(j\ne0\);
- \(x\ne z\);
- \(x-j\ne z\);
- \(x-j\ne-z\), the last because the regular finite-pole residue is nonzero.

Hence
\[
\boxed{
\gcd_v(\Lambda,M)=1
\iff
\mathfrak C\ne0.
}
\tag{7}
\]

The branch
\[
\mathfrak C=0
\tag{8}
\]
is the only phase-cancellation locus excluded from the present theorem.

---

## 2. Phase identity forces numerator and denominator quadrics separately

Assume (7) for both ports.

The R1 common-component identity is
\[
\theta_2\!\left(v-\frac12z\right)
\equiv
C\,\theta_1(v),
\qquad C\ne0,
\tag{9}
\]
where from now on
\[
z=z_1,\qquad
j=j_1,
\]
and
\[
z_2=-z,\qquad
j_2=j-\frac32z.
\tag{10}
\]

Because both quotient phases are reduced and both numerator and denominator
have degree two, (9) implies separately
\[
\boxed{
\Lambda_2(v-z/2)\propto\Lambda_1(v),
}
\tag{11}
\]
and
\[
\boxed{
M_2(v-z/2)\propto M_1(v).
}
\tag{12}
\]

No root-set permutation between numerator and denominator is possible.

---

## 3. Eliminate the second source head

Write
\[
d=x_2-x_1.
\]

Comparing the two non-leading coefficients in (11), and using
\[
z\ne0,\qquad
j\ne0,\qquad
j_2\ne0,
\]
first determines \(\kappa\) rationally from
\[
(x_1,d,j,z),
\]
and the second reduces to the exact equation
\[
\boxed{
-2d^2+2dj-4dx_1-3dz+4jz-3x_1z-3z^2=0.
}
\tag{13}
\]

If
\[
4d+3z\ne0,
\]
then
\[
\boxed{
x_1
=
-\frac{
2d^2-2dj+3dz-4jz+3z^2
}{
4d+3z
}.
}
\tag{14}
\]

The exceptional denominator
\[
4d+3z=0
\tag{15}
\]
is treated separately in Section 7.

---

## 4. The voltage pole-residue identity factors completely

The regular--regular R1 branch also requires equality of the finite-pole
residues:
\[
j_2E(c_2,z_2)=j_1E(c_1,z_1),
\tag{16}
\]
where
\[
E(c,z)
=
[P(x)-P(x-j)]-[P(z)-P(z-j)].
\]

Substitute (10), the \(\kappa\) value from the first equation of (11), and
(14).  The exact numerator of (16) factors as
\[
\boxed{
z\,
(-2d+z)\,
(d+j)\,
(d+2z)\,
(-4j+3z)\,
(2d-2j+3z)=0.
}
\tag{17}
\]

Since \(z\ne0\), every R1 state lies in one of the five displayed linear
candidate branches.

This is the key simplification: no high-degree resultant remains.

---

## 5. Pole-quadratic proportionality removes all generic candidates

Substitute each factor of (17) into the first non-leading coefficient
condition from (12).

### 5.1 \(d=z/2\)

The residual is
\[
625z^6,
\]
hence impossible for good \(p>5\).

### 5.2 \(d=-j\)

The residual is
\[
-j(-4j+3z)^3(-2j+3z)(-j+2z).
\]

The live chart already has
\[
j\ne0,\qquad
-2j+3z\ne0.
\]

If
\[
j=2z,
\]
then (14) gives
\[
x_1=z,
\]
a repeated boundary/source root.

Thus only
\[
j=\frac34z
\tag{18}
\]
can survive.

### 5.3 \(d=-2z\)

Equation (14) gives
\[
x_1=z,
\]
again a repeated root.

### 5.4 \(d=j-3z/2=j_2\)

The residual is
\[
\frac12
j(-4j+3z)^3(-2j+3z)(2j+z).
\]

The option
\[
j=-z/2
\]
again gives
\[
x_1=z.
\]

Thus only (18) survives here as well.

Therefore every nonrepeated candidate has
\[
\boxed{
j=\frac34z.
}
\tag{19}
\]

---

## 6. The special ratio \(j=3z/4\) leaves one live state

Under (19), the two pole-quadratic proportionality conditions factor with
the common zero set
\[
(d+2z)(2d+z)(2d+7z)(4d+3z)^3=0.
\tag{20}
\]

The four candidates are:

### \(d=-2z\)

As above,
\[
x_1=z,
\]
repeated.

### \(d=-z/2\)

This gives
\[
\boxed{
x_1=\frac z4,\qquad
x_2=-\frac z4,
}
\tag{21}
\]
and
\[
\boxed{
\kappa=-\frac{21}{16}z^2.
}
\tag{22}
\]

Since
\[
y_1=x_1-j=-\frac z2,
\qquad
j_2=-\frac34z,
\qquad
y_2=x_2-j_2=\frac z2,
\]
we obtain
\[
\boxed{
c_2=-c_1,
\qquad
z_2=-z_1.
}
\tag{23}
\]

This is the sole live reduced-phase R1 pattern.

### \(d=-7z/2\)

Here
\[
x_1=\frac74z,
\qquad
y_1=x_1-j=z,
\]
so the source chord repeats the target boundary root.

### \(4d+3z=0\)

This is exactly the exceptional denominator from (15), handled next.

---

## 7. The exceptional denominator \(4d+3z=0\) has no good-prime solutions

Set
\[
d=-\frac34z.
\]

Equation (13) becomes
\[
-\frac58z(-4j+3z)=0.
\]

Since \(z\ne0\),
\[
j=\frac34z.
\]

The first equation from (11) then gives
\[
\kappa
=
-\frac{
48x_1^2-36x_1z+27z^2
}{16}.
\tag{24}
\]

The two non-leading conditions from (12) reduce respectively to
\[
16x_1^2-12x_1z+5z^2=0,
\tag{25}
\]
and
\[
1152x_1^3-1216x_1^2z-24x_1z^2+133z^3=0.
\tag{26}
\]

Their resultant in \(x_1\) is
\[
\boxed{
2^{12}3^8\cdot11\,z^6.
}
\tag{27}
\]

Thus for every good bank prime
\[
p>11
\]
the exceptional denominator branch is empty.

The finitely many excluded primes are harmless in the asymptotic bank.

---

## 8. Exact R1 conclusion

Combining Sections 3--7:

> On the regular four-distinct R1 branch, for \(p>11\), and away from the
> explicit one-port phase-cancellation locus
> \(\mathfrak C_1\mathfrak C_2=0\), every positive-dimensional
> common-component state is forced into
> \[
> c_2=-c_1,\qquad
> z_2=-z_1,\qquad
> 16\kappa+21z_1^2=0.
> \]

For fixed \(\kappa\), the last equation has at most two values of
\[
z_1\in\mathbf F_p.
\]

Once \(z_1\) is fixed, (21)--(23) determine both source chords and both
boundary residues completely.

Therefore
\[
\boxed{
\#\{\text{reduced-phase R1 residue port states}\}
=O(1)
}
\tag{28}
\]
for every fixed good \(p\).

On the globally root-injective carrier this is already \(O(1)\) physical
states; under the standard physical lifting convention it is at worst
\(M^{o(1)}\).

So R1 cannot carry a polynomial pair-state degree on this open chart.

---

## 9. What remains of R1

The only R1 branch not covered by (28) is
\[
\boxed{
\mathfrak C(x_1,j_1,z_1;\kappa)
\mathfrak C(x_2,j_2,z_2;\kappa)
=0.
}
\tag{29}
\]

By (5), this is exactly the locus on which a one-port phase numerator and
denominator share a linear factor after the already-paid repeated and
reflected lanes are removed.

This is a proper bounded-degree characteristic-zero/algebraic locus, not a
generic common component.

The next exact task is now:

1. reduce the one-port phase on \(\mathfrak C=0\) to its linear-over-linear
   Möbius form;
2. impose the R1 affine voltage symmetry (1);
3. classify whether the two reduced Möbius phases can match on a
   positive-dimensional family.

No generic R1 geometry remains outside (29).

---

## 10. Impact on the C08 joint pair-state frontier

C03 checkpoint 50 listed four possible common-component families.

The present theorem removes the only nontrivial regular--regular family
away from the explicit phase-cancellation divisor.

Thus the generic joint pair-state degree is now absolute except for:

- constant-phase critical reflection;
- literal same-port diagonal;
- the phase-cancellation divisor (29);
- reflected--reflected resonance.

The first two are already bounded/diagonal-scale in checkpoint 50.

Consequently the highest-value pair-state successor is the Möbius
classification on (29), not another resultant or generic fibre theorem.

**Main scalar eighth remains OPEN.**
