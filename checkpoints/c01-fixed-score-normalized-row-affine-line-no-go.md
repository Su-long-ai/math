# C01 checkpoint — fixed native score and normalized row have no affine potential-line component

**Status: PROVED same-character two-source common-target theorem. Scalar eighth remains OPEN at global source aggregation.**

The recent recoupled forward Bessel theorem retains the deterministic target
vertex coordinate
\[
(C_d,s_1(d)).
\]

A same-character two-source \(TT^*\) comparison does **not** fix two
independent recoupled labels.  Its literal one-character equality is simply
\[
W_\square(q_0,d)=W_\square(q_1,d).
\tag{1}
\]

For distinct source potential points this is an affine line in the target
potential plane.

This checkpoint proves that, on every live nonzero normalized-row block,
that line cannot be a component of the physical fixed-\((C_d,s_1)\) target
curve.

Consequently:
\[
\boxed{
q_0,q_1,\ C_d=D,\ s_1(d)=\sigma\ne0,\
W_\square(q_0,d)=W_\square(q_1,d)
\Longrightarrow
O_P(1)
\text{ target residues}
}
\tag{2}
\]
whenever the two source potential points are distinct.

A crude geometric bound is \(36\), hence the physical common-target mass is
\(n^{-2+o(1)}\).

No second character and no separate fixation of two recoupled labels is used.

---

## 1. Fixed-\((D,\sigma)\) target curve

Work with
\[
P_\kappa(X)=X^3+\kappa X.
\]

Write the target conditional record as
\[
d=((u,v),(u',v')).
\]

Fix
\[
C_d=P_\kappa(u)+P_\kappa(v')=D
\tag{3}
\]
and
\[
s_1(d)
=
\frac{P_\kappa(u')-P_\kappa(v')}
{(u'-v')^2}
=
\sigma\ne0.
\tag{4}
\]

The target equations are
\[
P_\kappa(u)+P_\kappa(v')=D,
\tag{5}
\]
\[
P_\kappa(u)-P_\kappa(v)
-P_\kappa(u')+P_\kappa(v')=0,
\tag{6}
\]
and, since \(u'-v'\ne0\),
\[
u'^2+u'v'+v'^2+\kappa
-\sigma(u'-v')=0.
\tag{7}
\]

The degrees are \(3,3,2\).  Their affine common zero set is a bounded-degree
curve.

Use the normalized target potentials
\[
A=u^2+(v')^2,
\qquad
B=v^2+(u')^2.
\tag{8}
\]

We prove that no irreducible curve component has image contained in an
affine line in the \((A,B)\)-plane.

---

## 2. Formal branches at infinity

Put
\[
t=u'-v'
\]
and
\[
m=\frac{u'+v'}2.
\]

Equation (7) becomes
\[
3m^2+\frac{t^2}{4}+\kappa
=
\sigma t.
\tag{9}
\]

On any branch at infinity,
\[
m
=
\eta t+m_0+O(t^{-1}),
\tag{10}
\]
with
\[
12\eta^2+1=0
\tag{11}
\]
and
\[
m_0=\frac{\sigma}{6\eta}.
\tag{12}
\]

Put
\[
a=\eta-\frac12,
\qquad
b=\eta+\frac12.
\]

Then
\[
v'=at+m_0+O(t^{-1}),
\qquad
u'=bt+m_0+O(t^{-1}).
\tag{13}
\]

The fixed score (5) gives
\[
u
=
\rho a\,t+u_0+O(t^{-1}),
\qquad
\rho^3=-1,
\tag{14}
\]
and cancellation of the \(t^2\) coefficient gives
\[
u_0=-\frac{m_0}{\rho^2}.
\tag{15}
\]

Since the row difference in (6) equals
\[
P_\kappa(u')-P_\kappa(v')
=
\sigma t^2,
\]
we have
\[
P_\kappa(v)
=
P_\kappa(u)-\sigma t^2.
\]

Thus
\[
v
=
\omega\rho a\,t+v_0+O(t^{-1}),
\qquad
\omega^3=1,
\tag{16}
\]
with
\[
3\omega^2\rho^2a^2v_0
=
-3a^2m_0-\sigma.
\tag{17}
\]

Every projective branch at infinity has exactly this form.  The parameter
\(a\) is nonzero on the live characteristic-\(>3\) chart.

---

## 3. First two potential coefficients

Write
\[
A=A_2t^2+A_1t+O(1),
\qquad
B=B_2t^2+B_1t+O(1).
\]

From (13)--(17),
\[
A_2=a^2(\rho^2+1),
\tag{18}
\]
\[
A_1=2(\rho a\,u_0+a m_0),
\tag{19}
\]
\[
B_2=\omega^2\rho^2a^2+b^2,
\tag{20}
\]
\[
B_1=2(\omega\rho a\,v_0+b m_0).
\tag{21}
\]

The coefficient \(A_2\) is nonzero.  Indeed
\[
\rho^2+1=0,\qquad \rho^3=-1
\]
would force
\[
\rho=\rho^3/\rho^2=1,
\]
contradicting \(\rho^2=-1\).

Hence \(A\) has a genuine pole of order two on every infinity branch, so no
component can map to a vertical line.

For a nonvertical affine-line identity
\[
B=M A+B_0,
\tag{22}
\]
the \(t^2\) and \(t\) coefficients require
\[
B_1A_2-B_2A_1=0.
\tag{23}
\]

Using
\[
12\eta^2+1=0,\qquad
\rho^3=-1,\qquad
\omega^3=1,
\]
a direct exact reduction of (18)--(21) gives
\[
\boxed{
B_1A_2-B_2A_1
=
\frac{\sigma}{18\eta\omega\rho}
\left[
(\rho^2+1)(6\eta+1)
+2\omega(\rho-1)
\right].
}
\tag{24}
\]

All displayed denominator factors are nonzero.

Thus a line component would force
\[
\boxed{
(\rho^2+1)(6\eta+1)
+2\omega(\rho-1)
=0.
}
\tag{25}
\]

---

## 4. The branch obstruction has no solution

We now show that (25) is incompatible with
\[
12\eta^2+1=0,\qquad
\rho^3=-1,\qquad
\omega^3=1
\tag{26}
\]
in characteristic \(>3\).

### Case 1: \(\rho=-1\)

Equation (25) gives
\[
6\eta+1=2\omega.
\tag{27}
\]

Using \(12\eta^2+1=0\),
\[
(2\omega-1)^2=-3,
\]
hence
\[
\omega^2-\omega+1=0.
\tag{28}
\]

But \(\omega^3=1\).

If \(\omega=1\), (28) is false.
If \(\omega\ne1\), then
\[
\omega^2+\omega+1=0,
\]
and subtracting gives
\[
2\omega=0,
\]
impossible in characteristic \(>3\).

### Case 2: \(\rho\ne-1\)

Since
\[
\rho^3+1=(\rho+1)(\rho^2-\rho+1)=0,
\]
we have
\[
\rho^2-\rho+1=0.
\tag{29}
\]

Therefore
\[
\rho^2+1=\rho,
\qquad
\rho-1=\rho^2.
\]

Equation (25) becomes
\[
6\eta+1=-2\omega\rho.
\tag{30}
\]

Again using \(12\eta^2+1=0\),
\[
(-2\omega\rho-1)^2=-3,
\]
so
\[
(\omega\rho)^2+\omega\rho+1=0.
\tag{31}
\]

But
\[
(\omega\rho)^3
=
\omega^3\rho^3
=
-1,
\tag{32}
\]
whereas (31) implies
\[
(\omega\rho)^3=1
\]
in characteristic \(>3\).

Contradiction.

Thus (25) has no solution.

Hence
\[
\boxed{
B_1A_2-B_2A_1\ne0
}
\tag{33}
\]
on every infinity branch.

So no nonvertical affine line can contain a target-curve component.
Together with the pole of \(A\), this excludes **every affine line**.

---

## 5. Same-character equality is exactly one affine line

Let the two source native potential points be
\[
P_0=(A_0,B_0),
\qquad
P_1=(A_1,B_1),
\qquad
P_0\ne P_1.
\]

The one physical native product is
\[
W_\square(q_i,d)
=
-(A-A_i)(B-B_i).
\]

The same-character \(TT^*\) equality
\[
W_\square(q_0,d)=W_\square(q_1,d)
\tag{34}
\]
expands to
\[
\boxed{
A(B_1-B_0)
+
B(A_1-A_0)
+
A_0B_0-A_1B_1
=
0.
}
\tag{35}
\]

Because \(P_0\ne P_1\), (35) is a genuine affine line.

Section 4 shows it is not a component of the fixed-\((D,\sigma)\) target
curve.

---

## 6. Uniform finite common-target fibre

The fixed target equations have degrees
\[
3,\ 3,\ 2,
\]
and the line equation (35), after substituting the quadratic potentials,
has degree \(2\) in
\[
(u,v,u',v').
\]

Since there is no positive-dimensional common component, Bézout gives the
crude geometric bound
\[
\boxed{
3\cdot3\cdot2\cdot2
=
36.
}
\tag{36}
\]

Therefore
\[
\boxed{
\#\{
d:
C_d=D,\ s_1(d)=\sigma\ne0,\
W(q_0,d)=W(q_1,d)
\}
\le36
}
\tag{37}
\]
at residue level, for distinct source potential points.

At physical lift resolution this becomes
\[
36M^{o(1)}.
\]

With the genuine target atom mass
\[
b_d\le n^{-2},
\]
the common-target mass is
\[
\boxed{
\sum_{\text{(37)}}b_d
\le
n^{-2+o(1)}.
}
\tag{38}
\]

---

## 7. Why this is the correctly typed TT* input

The preceding 48-target theorem fixed
\[
\Lambda_{q_0}(d)=\rho_0,
\qquad
\Lambda_{q_1}(d)=\rho_1
\]
separately.

That is stronger than what one physical character supplies.

The actual character orthogonality in the forward Bessel \(TT^*\) step
only gives
\[
W(q_0,d)=W(q_1,d).
\]

Equation (37) proves the needed finite fibre for this **literal**
same-character relation.

So the two-source refinement no longer depends on pretending that one
character gives two independent recoupled labels.

---

## 8. Equal-potential source exception

If
\[
P_0=P_1,
\]
equation (34) is an identity and (37) does not apply.

This exception is explicit and already has separate C01 structure:

- fixed native potential point has small total physical mass;
- original row / cofactor refinements have bounded incidence;
- same-potential distinct-cofactor sectors have their own paid signed
  theorem.

No claim is made here that the equal-potential source diagonal is removed by
the affine-line argument.

---

## 9. Successor

Use (38) in the **actual same-character source Gram**, not in an artificial
\((\rho_0,\rho_1)\) direct sum.

The next calculation is now purely weighted:

1. write the two-source Gram kernel after averaging the single nonprincipal
   native character;
2. retain the deterministic target vertex coordinates \((C_d,s_1(d))\)
   only as labels of the common target \(d\), not as copied Hilbert slices;
3. apply (38) off the equal-potential source diagonal;
4. bound the equal-potential source sector by its existing vertex-mass /
   cofactor incidence theorem.

If the resulting source Gram has row and column sums
\(n^{-2+o(1)}\), the \(s_1\)-synthesis blocker is closed without a Paley
direct sum.
