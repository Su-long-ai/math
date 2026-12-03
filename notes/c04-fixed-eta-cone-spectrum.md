# C04 checkpoint 22 — exact fixed-\(\eta\) cone spectrum and the pure-\(\Sigma\) large mode

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact ambient Fourier spectrum / no-go for free all-\(z\) aggregation. Scalar eighth remains OPEN.

Checkpoint 21 shows that no **fixed pair** of distinct affine-center colors can hide a power-size mixed common-neighbor fibre. The next temptation is therefore to fix
\[
\eta\ne0
\]
and sum all exact
\[
z=\Delta\Tau
\]
by a Fourier transform in the natural-coordinate differences.

This checkpoint computes that completed operator exactly enough to rule out the shortcut.

Put
\[
u=\Delta\Sigma,\qquad
z=\Delta\Tau,\qquad
y=\Delta k,
\]
and
\[
\alpha=\frac{8\eta}{3}\in\mathbf F_p^\times.
\]

The fixed-\(\eta\) relation is
\[
\boxed{
y^2-z^2=\alpha u.
}
\tag{1}
\]

For the quadratic assigned-prime character \(\chi\),
\[
\chi(W_\square)
=
\chi\!\left(\frac94(y^2-z^2)\right)
\]
differs only by a fixed nonzero square, so the completed fixed-\(\eta\) difference kernel on
\[
\mathbf F_p^3
\]
is
\[
\boxed{
K_\alpha(u,z,y)
=
1_{\{y^2-z^2=\alpha u\}}\chi(u).
}
\tag{2}
\]

Its Fourier multiplier has a maximal family
\[
\boxed{
(\xi,\beta,\gamma)=(\xi,0,0),\qquad \xi\ne0,
}
\]
of exact size
\[
\boxed{
|\widehat K_\alpha(\xi,0,0)|
=
(p-1)\sqrt p.
}
\tag{3}
\]

Hence the complete fixed-\(\eta\) convolution has
\[
\boxed{
\|K_\alpha*\|_{2\to2}
=
(p-1)\sqrt p
}
\tag{4}
\]
for the retained large odd primes.

So:

> summing all \(z\)-colors at fixed \(\eta\) by ambient Fourier completion is **not** a closing step.

The bad eigenspace is completely explicit: it consists of nonzero Fourier modes depending only on the coarse \(\Sigma\)-coordinate. The factor \(p-1\) is the exact multiplicity of the hyperbola of \((y,z)\)-factorizations above one nonzero \(u\).

This is the many-color replication that fixed-pair codegree cannot see.

---

## 1. Fourier transform of the fixed-\(\eta\) cone

Use the unnormalized additive Fourier transform
\[
\widehat K_\alpha(\xi,\beta,\gamma)
=
\sum_{u,z,y\in\mathbf F_p}
K_\alpha(u,z,y)
e_p(\xi u+\beta z+\gamma y).
\tag{5}
\]

Equation (1) determines
\[
u=\frac{y^2-z^2}{\alpha}.
\]

Since the quadratic character is extended by
\[
\chi(0)=0,
\]
the \(u=0\) / neutral factor is automatically absent.

Thus
\[
\widehat K_\alpha(\xi,\beta,\gamma)
=
\chi(\alpha^{-1})
\sum_{y,z}
\chi(y^2-z^2)
e_p\!\left(
\frac{\xi}{\alpha}(y^2-z^2)
+\beta z+\gamma y
\right).
\tag{6}
\]

Make the invertible change of variables
\[
r=y-z,\qquad
s=y+z.
\tag{7}
\]
Then
\[
y=\frac{r+s}{2},
\qquad
z=\frac{s-r}{2},
\qquad
y^2-z^2=rs.
\tag{8}
\]

Set
\[
A=\frac{\xi}{\alpha},
\qquad
B=\frac{\gamma-\beta}{2},
\qquad
C=\frac{\beta+\gamma}{2}.
\tag{9}
\]

Up to the harmless factor \(\chi(\alpha^{-1})\),
\[
\boxed{
\widehat K_\alpha
=
S(A,B,C)
:=
\sum_{r,s}
\chi(r)\chi(s)
e_p(Ars+Br+Cs).
}
\tag{10}
\]

---

## 2. The \(A=0\) slice

If
\[
A=0,
\]
then (10) factorizes:
\[
S(0,B,C)
=
G(B)G(C),
\tag{11}
\]
where
\[
G(\lambda)
=
\sum_x\chi(x)e_p(\lambda x).
\tag{12}
\]

For the nonprincipal quadratic character,
\[
G(0)=0,
\]
and for
\[
\lambda\ne0,
\]
\[
G(\lambda)=\chi(\lambda)G(1),
\qquad
|G(1)|=\sqrt p.
\tag{13}
\]

Therefore
\[
\boxed{
A=0:
\quad
S=0
\text{ if }BC=0,
}
\tag{14}
\]
while
\[
\boxed{
A=0,\ BC\ne0:
\quad
|S|=p.
}
\tag{15}
\]

So the zero-\(\Sigma\)-frequency slice is not the maximal obstruction.

---

## 3. The \(A\ne0\) reduction

Assume
\[
A\ne0.
\]

Sum first in \(s\):
\[
\sum_s
\chi(s)e_p((Ar+C)s)
=
G(1)\chi(Ar+C),
\tag{16}
\]
where the formula also holds when
\[
Ar+C=0
\]
because both sides vanish.

Hence
\[
\boxed{
S(A,B,C)
=
G(1)
\sum_r
\chi\!\big(r(Ar+C)\big)e_p(Br).
}
\tag{17}
\]

The remaining one-dimensional sum is a quadratic multiplicative character with an optional additive twist.

---

## 4. Exact pure-\(\Sigma\) large mode

Take
\[
B=C=0.
\]

Then
\[
\chi\!\big(r(Ar)\big)
=
\chi(A)\chi(r^2)
=
\chi(A)
\]
for every
\[
r\ne0.
\]

Therefore
\[
S(A,0,0)
=
G(1)\chi(A)(p-1),
\]
and
\[
\boxed{
|S(A,0,0)|
=
(p-1)\sqrt p.
}
\tag{18}
\]

By (9),
\[
B=C=0
\iff
\beta=\gamma=0.
\]

Also
\[
A\ne0
\iff
\xi\ne0.
\]

Thus every nonzero pure-\(\Sigma\) frequency satisfies (3).

There is no cancellation among the \(p-1\) factor pairs
\[
rs=\alpha u
\]
above a fixed nonzero \(u\): on the fixed-\(\eta\) cone,
\[
\chi(rs)=\chi(\alpha u)
\]
is constant on that whole hyperbola.

---

## 5. The remaining frequencies are smaller

Still assume
\[
A\ne0.
\]

### \(C=0,\ B\ne0\)

Equation (17) gives
\[
\sum_r
\chi(Ar^2)e_p(Br)
=
\chi(A)\sum_{r\ne0}e_p(Br)
=
-\chi(A).
\]

Hence
\[
\boxed{
|S(A,B,0)|=\sqrt p
\qquad(B\ne0).
}
\tag{19}
\]

### \(B=0,\ C\ne0\)

The quadratic polynomial
\[
Ar^2+Cr
\]
has nonzero discriminant. The standard quadratic-character identity gives
\[
\sum_r\chi(Ar^2+Cr)=-\chi(A).
\]

Hence
\[
\boxed{
|S(A,0,C)|=\sqrt p
\qquad(C\ne0).
}
\tag{20}
\]

### \(B\ne0,\ C\ne0\)

The sum in (17) is a bounded-conductor mixed additive/multiplicative character sum on a quadratic polynomial with distinct roots. Weil gives
\[
\left|
\sum_r
\chi(r(Ar+C))e_p(Br)
\right|
\le 2\sqrt p.
\]

Therefore
\[
\boxed{
|S(A,B,C)|\le2p.
}
\tag{21}
\]

For the current large first primes,
\[
(p-1)\sqrt p>2p,
\]
so (18) is the actual maximum.

This proves (4).

---

## 6. Interpretation in natural potential coordinates

Define
\[
A_{\rm nat}=\Tau+k,
\qquad
B_{\rm nat}=\Tau-k.
\]

Then
\[
\Delta A_{\rm nat}=z+y=s,
\qquad
\Delta B_{\rm nat}=z-y=-r,
\]
and
\[
y^2-z^2
=
-\Delta A_{\rm nat}\Delta B_{\rm nat}.
\tag{22}
\]

So the \(p-1\) multiplicity in (18) is exactly the multiplicative factorization freedom
\[
\Delta A_{\rm nat}\Delta B_{\rm nat}
=
-\alpha u.
\]

This is the same geometry seen from C01's natural-potential-line decomposition, but here the obstruction is visible as an exact Fourier eigenvalue.

Checkpoint 21 says no **fixed pair** of affine colors has a hidden large fibre.

Checkpoint 22 says the union of many colors can nevertheless be large because the factor pairs above one \(\Sigma\)-difference can add coherently.

Both statements are simultaneously true.

---

## 7. Consequence for the many-color successor

The following route is now ruled out:

\[
\boxed{
\text{fix }\eta
\ +\
\text{complete all }z
\ +\
\text{ambient Fourier in }(\Sigma,\Tau,k)
\quad\Longrightarrow\quad
\text{target norm}.
}
\]

The completed norm is instead
\[
p^{3/2+o(1)},
\]
with an explicit bad mode.

A valid closure must break the hyperbola multiplicity in (18) **before** the color coordinate is collapsed.

The existing labels designed for exactly this purpose are:

1. C01/B01 cofactor slope / cofactor phase;
2. the natural-potential-line slope and intercept;
3. C02's nonzero \(J\) / exact outer-score shift;
4. B03/A05 turn or path voltage.

The sharpest next target is the bad pure-\(\Sigma\) mode itself:

> refine the fixed-\(\eta\) hyperbola
> \[
> (y-z)(y+z)=\alpha u
> \]
> by one genuine non-coboundary physical label and prove that each refined class contains only \(M^{o(1)}\) factor pairs, or that the refined bad-mode operator has square-root fourth trace.

This is now preferable to another unrefined Fourier transform.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
