# C03 checkpoint 50 — classify every possible positive-dimensional joint pair-state fibre to explicit reflection/symmetric resonances

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED common-component reduction. Scalar eighth remains OPEN only on explicit bounded-degree resonance branches listed below.

Checkpoint 49 proves that, for fixed source ports and fixed graph-boundary roots, the genuine joint
\[
(\text{weighted voltage},\text{one-character quotient phase})
\]
pair-state fibre is at most \(20\) unless the two cleared plane curves share a common component.

This checkpoint classifies the mechanism by which such a common component could occur.

The key new point is that, away from one explicit critical-reflection phase resonance, the one-port map
\[
v\longmapsto
\bigl(
\mathcal W_{c,z}(v),\,
\theta_{c,z}(v)
\bigr)
\]
is **birational onto its image**.

Hence a positive-dimensional two-port joint fibre cannot be an arbitrary algebraic correspondence: it must come from a Möbius change of the companion-root parameter. The asymmetric pole divisor of the genuine voltage then forces that Möbius map into a short explicit list.

## 1. Exact one-port functions

Retain the notation of checkpoint 49.

Fix
\[
c=(x,y),
\qquad
j=x-y\ne0,
\qquad
G=P_\kappa(x)-P_\kappa(y)\ne0,
\]
and a fixed boundary root \(z\).

Put
\[
d_v=(z,v).
\]

The exact physical functions are
\[
\mathcal W(v)
=
\bigl(G-(P(z)-P(v))\bigr)
\frac{z-v}{j-z+v},
\tag{1}
\]
\[
\lambda(v)
=
\frac{jQ(z,v)}{G}
-\frac{z-v}{j},
\tag{2}
\]
\[
\mu(v)
=
\frac{(z-x)Q(v,y)}{P(z)-P(x)}
-\frac{v-y}{z-x},
\tag{3}
\]
and
\[
\theta(v)=\lambda(v)/\mu(v).
\tag{4}
\]

Here
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

All statements are on the live chart where the displayed denominators and both phases are nonzero and the four physical roots are distinct.

## 2. Exact pole decomposition of the weighted voltage

Define the same-gap boundary score defect
\[
\boxed{
E(c,z)
=
G-\bigl(P(z)-P(z-j)\bigr).
}
\tag{5}
\]

Polynomial division gives the exact identity
\[
\boxed{
\mathcal W(v)
=
-v^3+jv^2+(zj-j^2-\kappa)v+C_{c,z}
+
\frac{jE(c,z)}{v+j-z},
}
\tag{6}
\]
for one irrelevant constant \(C_{c,z}\).

Thus:

### Regular port
If
\[
E(c,z)\ne0,
\]
then \(\mathcal W\) has exactly two poles on \(\mathbf P^1\):

- \(v=\infty\), order \(3\);
- \(v=z-j\), order \(1\).

As a rational map,
\[
\deg \mathcal W=4.
\]

### Reflected same-score port
If
\[
E(c,z)=0,
\]
the finite pole cancels and \(\mathcal W\) is a cubic polynomial:
\[
\deg\mathcal W=3.
\]

There is then only the order-\(3\) pole at infinity.

## 3. The finite-pole cancellation is exactly a reflected chord

For fixed nonzero gap \(j\), the score
\[
P(u)-P(u-j)
=
j(3u^2-3ju+j^2+\kappa)
\tag{7}
\]
is quadratic in \(u\).

If
\[
E(c,z)=0,
\]
then the chord
\[
(z,z-j)
\]
has the same directed gap and score as
\[
(x,y)=(x,x-j).
\]

The two roots of the quadratic (7) sum to \(j\). Hence
\[
z=x
\quad\text{or}\quad
z=j-x=-y.
\tag{8}
\]

The first alternative repeats the source endpoint and is outside the four-distinct live chart.

Therefore every live pole-cancelled state satisfies
\[
\boxed{
E(c,z)=0
\Longrightarrow
z=-y.
}
\tag{9}
\]

So the polynomial-voltage branch is not arbitrary: it is precisely the modular reflected-boundary branch.

## 4. Exact classification of a constant one-character phase

The next possible obstruction to birationality is that
\[
\theta(v)
\]
itself is constant.

Both \(\lambda\) and \(\mu\) are quadratic polynomials in \(v\).

Their leading-coefficient ratio is
\[
C_0
=
\frac{Q(x,z)}{Q(x,y)}.
\tag{10}
\]

A direct subtraction gives
\[
\lambda-C_0\mu
=
0
\]
identically only if the two remaining coefficients vanish.

After removing the live nonzero factors
\[
z-y,\qquad
Q(x,y),\qquad
Q(x,z),
\]
those two conditions are
\[
\kappa+x^2+2xy+2xz-2yz=0,
\tag{11}
\]
and a second polynomial equation.

Eliminating \(\kappa\) between them gives exactly
\[
-3(x-y)(x-z)(y+z)=0.
\tag{12}
\]

The live chart has
\[
x\ne y,\qquad x\ne z.
\]

Hence
\[
z=-y.
\tag{13}
\]

Substituting back into (11) gives
\[
\boxed{
\theta(v)\text{ constant}
\iff
z=-y,
\qquad
\kappa+x^2+2y^2=0
}
\tag{14}
\]
on the live denominator chart.

Conversely these two equations make the quadratic phase polynomials proportional, so (14) is exact.

For a fixed boundary root \(z\), equation (14) fixes
\[
y=-z
\]
and
\[
x^2=-\kappa-2z^2.
\]
Therefore there are at most two source chords in one constant-phase boundary cell.

This is a genuine bounded critical-reflection resonance, not a large generic port family.

## 5. Birationality of the one-port joint map

Assume now that \(\theta\) is nonconstant.

Let
\[
K=\mathbf F_p,
\qquad
L=K(\mathcal W,\theta)\subset K(v).
\]

By Lüroth,
\[
L=K(r(v))
\]
for one rational parameter \(r\), and
\[
d:=[K(v):L]=\deg r.
\]

Because both \(\mathcal W\) and \(\theta\) factor through \(r\),
\[
d\mid \deg\mathcal W,
\qquad
d\mid \deg\theta.
\tag{15}
\]

But
\[
\deg\theta\le2.
\]

### Pole-cancelled branch

If \(E=0\),
\[
\deg\mathcal W=3.
\]
Thus
\[
d\mid\gcd(3,\deg\theta)=1,
\]
so
\[
d=1.
\]

### Regular branch

If \(E\ne0\),
\[
\deg\mathcal W=4.
\]

The only possible nontrivial common divisor in (15) is
\[
d=2.
\]

But if
\[
\mathcal W=F(r(v)),
\qquad
\deg r=2,
\]
then every pole order of \(\mathcal W\) is a product
\[
(\text{pole order of }F)\times
(\text{ramification index of }r).
\]

Both factors are at most \(2\).

The actual voltage has a pole of order \(3\) at infinity, impossible in such a degree-two composition.

Therefore \(d\ne2\), and again
\[
d=1.
\]

Hence, outside the constant-phase resonance (14),
\[
\boxed{
v\mapsto(\mathcal W(v),\theta(v))
\text{ is birational onto its image.}
}
\tag{16}
\]

## 6. Consequence for a two-port common component

Take two fixed live port states
\[
(c_1,z_1),
\qquad
(c_2,z_2),
\]
with nonconstant \(\theta_1,\theta_2\).

Suppose the prescribed joint equations
\[
\mathcal W_2(w)-\mathcal W_1(v)=H,
\tag{17}
\]
\[
\theta_2(w)=C\theta_1(v)
\tag{18}
\]
have a positive-dimensional common component.

By (16), both image curves are normalized by their companion parameters.

Therefore (17)--(18) induce a normalization isomorphism
\[
\boxed{
w=\phi(v),
\qquad
\phi\in\mathrm{PGL}_2(\mathbf F_p),
}
\tag{19}
\]
satisfying identically
\[
\mathcal W_2(\phi(v))
=
\mathcal W_1(v)+H,
\tag{20}
\]
\[
\theta_2(\phi(v))
=
C\theta_1(v).
\tag{21}
\]

Thus every remaining common-component problem is reduced to classifying one Möbius map.

## 7. A regular port cannot match a reflected polynomial port

Suppose
\[
E_1\ne0,
\qquad
E_2=0,
\]
or vice versa.

Then one voltage has pole divisor
\[
3[\infty]+[z_i-j_i],
\]
while the other has only
\[
3[\infty].
\]

No Möbius substitution can turn one divisor into the other.

Therefore
\[
\boxed{
E_1E_2=0,\quad E_1\ne E_2
\Longrightarrow
\text{no common component}.
}
\tag{22}
\]

## 8. Regular--regular common components have only two possible geometries

Assume
\[
E_1E_2\ne0.
\]

The unique order-three poles force
\[
\phi(\infty)=\infty.
\]
The unique order-one poles force
\[
\phi(z_1-j_1)=z_2-j_2.
\]

Thus
\[
\phi(v)=cv+d.
\tag{23}
\]

Comparing the leading cubic coefficient in (20),
\[
c^3=1.
\]

The active prime pool has
\[
p\equiv11\pmod{12},
\qquad
p\equiv2\pmod3,
\]
so \(\mathbf F_p\) has no nontrivial cube root of unity. Hence
\[
\boxed{c=1.}
\tag{24}
\]

Put
\[
\Delta=j_2-j_1.
\]

Comparing the \(v^2\)-coefficient in (20) gives
\[
\boxed{
d=\Delta/3.
}
\tag{25}
\]

The finite-pole location then gives
\[
\boxed{
z_2-z_1=\frac43\Delta.
}
\tag{26}
\]

Finally, comparing the \(v\)-coefficient gives
\[
\boxed{
\Delta(3z_1+2\Delta)=0.
}
\tag{27}
\]

Therefore there are only two regular--regular possibilities.

### Branch R0 — identical gap/boundary data

If
\[
\Delta=0,
\]
then
\[
d=0,
\qquad
j_2=j_1,
\qquad
z_2=z_1.
\]

Equation (20) can be constant only if
\[
G_2=G_1.
\]

Thus
\[
\boxed{
(j_2,G_2,z_2)=(j_1,G_1,z_1).
}
\tag{28}
\]

For a cubic, fixed \((j,G)\) contains at most two physical source chords.

This is the obvious bounded same-gap/same-score resonance. The literal identical-port diagonal is included here.

### Branch R1 — the only nontrivial regular symmetry

If
\[
\Delta\ne0,
\]
equation (27) gives
\[
\Delta=-\frac32z_1.
\]

Using (26),
\[
\boxed{
z_2=-z_1,
\qquad
j_2-j_1=-\frac32z_1,
\qquad
d=-\frac12z_1.
}
\tag{29}
\]

For the voltage difference to have no remaining finite pole, the two pole residues must agree:
\[
\boxed{
j_2E(c_2,z_2)
=
j_1E(c_1,z_1).
}
\tag{30}
\]

And the one-character phase must satisfy the rational identity
\[
\boxed{
\theta_2(v-z_1/2)
\equiv
C\theta_1(v).
}
\tag{31}
\]

Hence **every nontrivial regular common component lies in the explicit symmetric branch (29)--(31)**.

There is no other regular common-component geometry.

## 9. Reflected--reflected common components are also affine and explicit

Now assume
\[
E_1=E_2=0.
\]

By (9),
\[
z_i=-y_i
\]
on the live four-distinct chart.

Both voltages are cubic polynomials with unique pole \(\infty\) of order \(3\).

Therefore (20) again forces
\[
\phi(v)=cv+d,
\qquad
c^3=1,
\]
hence
\[
c=1.
\]

Comparing \(v^2\),
\[
\boxed{
d=(j_2-j_1)/3.
}
\tag{32}
\]

Comparing \(v\),
\[
\boxed{
3z_1j_1-3z_2j_2
=
2(j_1^2-j_2^2).
}
\tag{33}
\]

A common component further requires
\[
\boxed{
\theta_2(v+d)
\equiv
C\theta_1(v).
}
\tag{34}
\]

Thus the reflected--reflected branch is also a bounded-degree explicit resonance; it is no longer hidden inside a generic resultant.

Finite-field stress shows that the only linearly growing examples found on this branch are either

- the literal identical-port diagonal, or
- the constant-phase critical reflection (14).

After deleting those, sampled live joint fibres remain bounded.

This observation is regression evidence, not yet used as a theorem.

## 10. Updated exceptional list

Checkpoint 49's abstract resultant hypersurface has now been reduced to the following explicit branches.

1. **Constant-phase critical reflection**
   \[
   z=-y,
   \qquad
   \kappa+x^2+2y^2=0.
   \]
   At fixed boundary: at most two source chords.

2. **Identical same-gap/same-score/boundary state**
   \[
   (j,G,z)_1=(j,G,z)_2.
   \]
   Fixed \((j,G)\): at most two source chords.

3. **Nontrivial regular symmetric resonance**
   \[
   z_2=-z_1,
   \qquad
   j_2-j_1=-3z_1/2,
   \]
   together with residue equality (30) and phase identity (31).

4. **Reflected--reflected resonance**
   \[
   z_i=-y_i,
   \]
   plus (32)--(34).

5. Removed denominator/zero-phase/repeated-root lanes.

Therefore:
\[
\boxed{
\text{outside branches 1--4, the joint pair-state fibre is }\le20.
}
\tag{35}
\]

## 11. Impact on the current spectral frontier

C04 checkpoint 38's \(n\)-degree comes from discarding the genuine voltage and retaining only one-character holonomy.

C08 checkpoint 20 retains both physical invariants in the same joint spectral object.

Checkpoints 49--50 show that the corresponding pair-state graph is already \(O(1)\)-degree **except on four explicit resonance families**.

Thus the remaining spectral problem is no longer:

> remove one arbitrary free physical root.

It is:

> charge the four explicit common-component resonances above, or show that the actual cross-code/two-port word excludes them.

If all four are paid, the pair-state Schur factor \(n\) in checkpoint 38 drops to \(M^{o(1)}\) on the genuine joint spectral carrier.

## 12. Highest-value successor

Test branches 1--4 against the actual C02 cross-code and two-port role constraints.

Priority order:

1. branch 1 is bounded per boundary and should be paid immediately;
2. branch 2 should coincide with the same-code/diagonal term already subtracted in signed amplification;
3. classify branch 3 by substituting the physical source-score formulas into (30)--(31);
4. classify branch 4 using the explicit reflected phase
   \[
   \theta_{c,-y}(v)
   =
   \text{const}\cdot
   \frac{
   \kappa+v(x-y)+xy+2y^2
   }{
   \kappa+v(x+y)-xy+2y^2
   },
   \]
   whose nonconstant part is Möbius.

No new fibre theorem is needed off these branches.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
