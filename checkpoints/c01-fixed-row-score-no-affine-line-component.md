# C01 checkpoint — live fixed row-score potential curves have no affine-line component

**Status: PROVED elimination of the last local zero mode in the native product-character C4. Scalar eighth remains OPEN only in coherent aggregation across distinct original row pairs.**

The previous signed fourth-trace checkpoint reduced every possible
high-multiplicity rooted closing to one case:
\[
K=1,
\]
where the unknown target potential point lies on an affine line.

This checkpoint proves that this line cannot be a component of a live fixed
original-row / fixed alternate-score potential curve.

Work over the standard good first-prime class
\[
p\equiv11\pmod{12},
\]
and let the original modular row satisfy
\[
h\ne0.
\]

For every fixed alternate score \(D\), every affine line in the normalized
potential plane
\[
A=x^2+w^2,\qquad B=y^2+z^2
\]
meets the physical row-score curve in only \(O_P(1)\) geometric points.

A crude uniform Bézout bound is
\[
\boxed{54.}
\tag{1}
\]

Consequently the \(K=1\) line branch in the native character C4 also has
constant rooted closing fibre.

Combining with the previous \(K\ne1\) bound, **every** rooted holonomy-one
closing on one pair of original row-score cells is \(O_P(1)\).

---

## 1. The row-score curve

Use
\[
P_\kappa(X)=X^3+\kappa X.
\]

The target conditional record
\[
(x,y,z,w)
\]
satisfies
\[
P_\kappa(x)-P_\kappa(y)=h,
\tag{2}
\]
\[
P_\kappa(z)-P_\kappa(w)=h,
\tag{3}
\]
\[
P_\kappa(x)+P_\kappa(w)=D.
\tag{4}
\]

As before,
\[
P_\kappa(y)+P_\kappa(z)=D
\]
is automatic.

Assume that a positive-dimensional component of this row-score curve maps
into an affine potential line.

Vertical or horizontal lines are impossible immediately: at every branch at
infinity both \(A\) and \(B\) have a genuine pole of order two.

Thus write the alleged line as
\[
\boxed{
B=mA+b.
}
\tag{5}
\]

We rule out (5) separately for \(\kappa=0\) and \(\kappa\ne0\).

---

## 2. Pure cubic: branch loci are translated by the nonzero row

Assume
\[
\kappa=0.
\]

Use the score variable
\[
u=x^3.
\]

On one normalization branch,
\[
x=\alpha u^{1/3},
\qquad
y=\beta (u-h)^{1/3},
\]
\[
w=-r(u-D)^{1/3},
\qquad
z=-s(u-D-h)^{1/3},
\tag{6}
\]
with
\[
\alpha^3=\beta^3=r^3=s^3=1.
\]

Therefore
\[
A(u)
=
\alpha^2u^{2/3}
+
r^2(u-D)^{2/3},
\tag{7}
\]
while
\[
B(u)
=
\beta^2(u-h)^{2/3}
+
s^2(u-D-h)^{2/3}.
\tag{8}
\]

The branch locus of \(A\) is exactly
\[
\{0,D\}
\]
with repetitions removed.

Indeed, if \(D\ne0\), the two branch points are distinct and only one term
ramifies at each.  If \(D=0\), the two terms coalesce but their coefficient
cannot cancel:
\[
\alpha^2+r^2\ne0,
\]
because otherwise \((r/\alpha)^2=-1\) with
\((r/\alpha)^3=1\), impossible in odd characteristic.

Likewise the branch locus of \(B\) is exactly
\[
\{h,D+h\}.
\]

If (5) held with \(m\ne0\), the two branch loci would have to be equal:
\[
\boxed{
\{0,D\}
=
\{h,D+h\}.
}
\tag{9}
\]

For \(h\ne0\), this is impossible.

The only nontrivial matching would require
\[
0=D+h,\qquad D=h,
\]
hence
\[
2h=0,
\]
contrary to odd characteristic.

Thus the pure-cubic row-score curve has no affine-line component.

---

## 3. Nonzero kappa: infinity expansion

Assume
\[
\kappa\ne0.
\]

Put
\[
u=q^3
\]
and choose one branch at infinity.

After rescaling \(q\) by a cube root of unity, write the leading branches as
\[
x\sim q,
\qquad
y\sim\zeta q,
\qquad
w\sim-rq,
\qquad
z\sim-sq,
\tag{10}
\]
where
\[
\zeta^3=r^3=s^3=1.
\]

The standard inverse-cubic expansion
\[
P_\kappa(X)=\epsilon q^3+d
\]
gives
\[
X
=
a q
-\frac{\kappa}{3a}q^{-1}
+\frac{d}{3a^2}q^{-2}
+O(q^{-4}),
\qquad
a^3=\epsilon.
\tag{11}
\]

Squaring and summing the appropriate branches yields

\[
\begin{aligned}
A
={}&
(1+r^2)q^2
-\frac{4\kappa}{3}
-\frac{2D}{3r}q^{-1}\\
&+
\frac{\kappa^2}{9}(1+r)q^{-2}
+O(q^{-3}),
\end{aligned}
\tag{12}
\]

and

\[
\begin{aligned}
B
={}&
(\zeta^2+s^2)q^2
-\frac{4\kappa}{3}\\
&+
\frac23\left(
-\frac h\zeta-\frac{D+h}s
\right)q^{-1}\\
&+
\frac{\kappa^2}{9}(\zeta+s)q^{-2}
+O(q^{-3}).
\end{aligned}
\tag{13}
\]

The leading coefficients
\[
1+r^2,\qquad \zeta^2+s^2
\]
are nonzero: a vanishing one would give a ratio with square \(-1\) and cube
\(1\), impossible.

---

## 4. Consequences of a line identity

Assume
\[
B=mA+b
\]
on this branch.

Comparing \(q^2\) gives
\[
m
=
\frac{\zeta^2+s^2}{1+r^2}.
\tag{14}
\]

Because \(\kappa\ne0\), comparing \(q^{-2}\) gives the independent relation
\[
\boxed{
\zeta+s=m(1+r).
}
\tag{15}
\]

Comparing \(q^{-1}\), and writing
\[
X=\frac Dh,
\]
gives
\[
\boxed{
\frac1\zeta+\frac{X+1}s
=
\frac{mX}{r}.
}
\tag{16}
\]

Equations (14)--(16) involve only three cube roots of unity and \(X\).

Let
\[
\omega^2+\omega+1=0.
\]

An elementary enumeration of the \(3^3\) triples
\[
(\zeta,s,r)\in\{1,\omega,\omega^2\}^3
\]
shows that (14)--(16) have only the following possibilities:

\[
\begin{array}{c|c|c}
(\zeta,s,r) & m & X^2\\
\hline
(\omega,1,\omega) & 1 & -1/3\\
(\omega^2,1,\omega^2) & 1 & -1/3\\
(\omega,\omega,\omega^2) & -2 & -4/3\\
(\omega^2,\omega^2,\omega) & -2 & -4/3\\
(\omega,\omega^2,1) & -1/2 & -4/3\\
(\omega^2,\omega,1) & -1/2 & -4/3.
\end{array}
\tag{17}
\]

There are no other solutions.

---

## 5. The prime class excludes every possibility

For
\[
p\equiv11\pmod{12},
\]
one has
\[
\boxed{
\left(\frac{-3}{p}\right)=-1.
}
\tag{18}
\]

Hence neither
\[
-1/3
\]
nor
\[
-4/3
\]
is a square in \(\mathbf F_p\).

But
\[
X=D/h\in\mathbf F_p
\]
because \(h\ne0\).

Thus none of the possibilities in (17) can occur on a physical
\(\mathbf F_p\)-defined affine line.

This contradicts the assumed line identity (5).

Therefore no live nonzero-row component lies in an affine potential line.

---

## 6. Uniform line-intersection bound

Homogenize the row-score equations (2)--(4), of degrees
\[
3,3,3,
\]
and one affine potential line
\[
uA+vB+w_0=0.
\]

Since \(A,B\) are quadratic in the roots, the homogenized line equation has
degree two.

Sections 2--5 prove that the common zero set has no positive-dimensional
component on the live \(h\ne0\) prime class.

Therefore the intersection is zero-dimensional and Bézout gives
\[
\boxed{
3\cdot3\cdot3\cdot2
=
54
}
\tag{19}
\]
as a crude geometric bound.

At physical lift resolution this is \(M^{o(1)}\).

---

## 7. Complete native character-C4 consequence

Return to the rooted holonomy equation from the previous checkpoint.

For
\[
K\ne1,
\]
the closing fibre is at most 108.

For
\[
K=1,
\]
the closing point lies on one affine potential line.  Equation (19) gives at
most 54 target states.

Hence **every** rooted holonomy-one triple has only
\[
O_P(1)
\]
closing states.

For fixed row-score cells
\[
X=\mathcal R_{g,C},
\qquad
Y=\mathcal R_{h,D},
\]
the full character-averaged rectangle count is therefore
\[
\boxed{
N_{\rm hol}^{(4)}
\ll
GH\min(G,H).
}
\tag{20}
\]

With the genuine state weights
\[
b_q=\frac1{n^2G},
\qquad
b_r=\frac1{n^2H},
\]
this gives the complete, not merely generic, bound
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
\frac{M^{o(1)}}{n^8\max(G,H)}.
}
\tag{21}
\]

There is no remaining local line/cofactor exception inside one original
row-pair.

---

## 8. What remains after this checkpoint

The thin-row signed problem is now **purely cross-row placement**.

Inside every fixed original row-pair:

- matched \((\tau,c)\) fibres are constant;
- the native multiplicative-character C4 has constant rooted codegree;
- its complete weighted fourth trace is (21);
- no affine-line identity component survives.

Therefore any remaining power loss must come from coherently reusing the
same physical state across many distinct original row-pairs before the
character trace is formed.

This is exactly the two-sided vertex-replication object isolated by the
C05 row-to-cofactor Bessel transfer.

No further single-row, single-score, hyperbola, line, or local character
estimate is needed.

No global STATUS/HANDOFF edit is made.
