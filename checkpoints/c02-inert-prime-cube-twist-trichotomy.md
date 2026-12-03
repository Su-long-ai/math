# C02 checkpoint — inert-prime Frobenius trichotomy for cube-root multiplier twists

**Status: PROVED finite-field reduction on the good-reduction B04 chart.**
Scalar eighth remains open.

The current first-prime pool has already been restricted to
\[
p\equiv11\pmod{12},
\]
so in particular
\[
p\equiv2\pmod3.
\]
Let
\[
q_\circ(z)=z^2+z+1.
\]
Then \(q_\circ\) is irreducible over \(\mathbf F_p\), and its two roots
\(\omega,\omega^2\in\mathbf F_{p^2}\) satisfy
\[
\omega^p=\omega^2.
\]

This checkpoint turns the characteristic-zero cube-product prefix
resonances into much simpler finite-field norm/split alternatives.

## 1. Abstract twist lemma for two quadratics

Let
\[
q_a(z)=z^2-S_a z+P_a,
\qquad
q_b(z)=z^2-S_b z+P_b
\]
be monic quadratics over \(\mathbf F_p\).

Assume there are roots
\[
\lambda\in Z(q_a),\qquad
\mu\in Z(q_b)
\]
and \(\xi\in\{\omega,\omega^2\}\) such that
\[
\boxed{\lambda=\xi\mu.}
\tag{1}
\]

If \(\lambda=\mu=0\), then \(q_a,q_b\) already share the root zero.  On the
current early-nonresonant prefix this case is absent.  Hence below the
twisted roots are nonzero.

Exactly one of the following three alternatives holds.

### A. Both twisted roots are non-rational over \(\mathbf F_p\)

Then both quadratics are irreducible and Frobenius sends each selected root
to the other root.  Therefore
\[
P_a=\lambda\lambda^p
=
\xi\xi^p\,\mu\mu^p
=
\mu\mu^p
=P_b,
\]
because
\[
\xi\xi^p=\omega^3=1.
\]
Thus
\[
\boxed{P_a=P_b.}
\tag{2}
\]

### B. \(\mu\in\mathbf F_p\)

Then \(\lambda=\xi\mu\notin\mathbf F_p\), so the roots of \(q_a\) are
\[
\xi\mu,\qquad \xi^p\mu.
\]
Since
\[
\xi+\xi^p=-1,
\]
we get
\[
S_a=-\mu,\qquad P_a=\mu^2=S_a^2.
\]
Also \(\mu=-S_a\) is a root of \(q_b\).  Hence
\[
\boxed{
P_a=S_a^2,\qquad q_b(-S_a)=0.
}
\tag{3}
\]

### C. \(\lambda\in\mathbf F_p\)

Symmetrically,
\[
\boxed{
P_b=S_b^2,\qquad q_a(-S_b)=0.
}
\tag{4}
\]

Because \(\xi\notin\mathbf F_p\), the selected nonzero roots cannot both lie
in \(\mathbf F_p\).  Thus (2)--(4) exhaust all cases.

> **Twist trichotomy.**  
> A nonzero cube-root twist between roots of two \(\mathbf F_p\)-quadratics
> forces
> \[
> \boxed{
> P_a=P_b
> \quad\text{or}\quad
> (P_a=S_a^2,\ q_b(-S_a)=0)
> \quad\text{or}\quad
> (P_b=S_b^2,\ q_a(-S_b)=0).
> }
> \tag{5}
> \]

No character estimate is used.

## 2. Apply to \(\operatorname{Res}(q_1,\Pi_{2,\circ})=0\)

On a good-reduction prefix, the roots of \(\Pi_{2,\circ}\) are
\[
\mu_2^\star\omega,\qquad
\mu_2^\star\omega^2
\]
for the two roots \(\mu_2^\star\) of \(q_2\).

Therefore
\[
\operatorname{Res}(q_1,\Pi_{2,\circ})=0
\]
is exactly a twist relation of the form (1) between \(q_1\) and \(q_2\).
Hence it is contained in the union
\[
\boxed{
P_1=P_2,
}
\tag{6a}
\]
\[
\boxed{
P_1=S_1^2,\qquad q_2(-S_1)=0,
}
\tag{6b}
\]
\[
\boxed{
P_2=S_2^2,\qquad q_1(-S_2)=0.
}
\tag{6c}
\]

The same statement, with \(1\) replaced by \(3\), holds for
\[
\operatorname{Res}(q_3,\Pi_{2,\circ})=0.
\tag{7}
\]

Thus two of the four cube-product prefix exceptions reduce from degree-12
resultants to a union of elementary coefficient conditions.

## 3. Apply to \(\operatorname{Res}(\Pi_{13},q_\circ)=0\)

Assume first that the relevant roots of \(q_1\) are nonzero; a zero root
cannot participate in a product equal to \(\omega\) or \(\omega^2\).

Define the reciprocal quadratic
\[
q_1^\vee(z)
=
z^2-\frac{S_1}{P_1}z+\frac1{P_1},
\tag{8}
\]
whose roots are the reciprocals of the roots of \(q_1\).

The relation
\[
\mu_1^\star\mu_3^\star=\xi
\]
is equivalent to
\[
\mu_3^\star
=
\xi\,(\mu_1^\star)^{-1}.
\]
Thus it is a twist relation between \(q_3\) and \(q_1^\vee\).

Applying (5) gives the following union.

### Generic norm branch
\[
\boxed{
P_1P_3=1.
}
\tag{9a}
\]

### Split branch on \(q_3\)
\[
\boxed{
P_3=S_3^2,\qquad
q_1^\vee(-S_3)=0.
}
\tag{9b}
\]

### Split reciprocal branch on \(q_1\)

Since
\[
P(q_1^\vee)=1/P_1,\qquad
S(q_1^\vee)=S_1/P_1,
\]
the split condition for \(q_1^\vee\) is
\[
\frac1{P_1}
=
\frac{S_1^2}{P_1^2},
\]
equivalently
\[
P_1=S_1^2.
\]
The companion condition is
\[
\boxed{
P_1=S_1^2,\qquad
q_3(-S_1/P_1)=0.
}
\tag{9c}
\]

Hence the third prefix exception also reduces to three simple lanes.

## 4. The fourth exception is a ratio-orbit twist

For
\[
\operatorname{Res}(\Pi_{13},\Pi_{2,\circ})=0
\]
one has
\[
\mu_1^\star\mu_3^\star
=
\xi\mu_2^\star,
\]
so
\[
\mu_3^\star
=
\xi\,\frac{\mu_2^\star}{\mu_1^\star}.
\tag{10}
\]

All roots of \(q_1,q_2\) lie in \(\mathbf F_{p^2}\).  Hence every ratio
\[
\nu=\mu_2^\star/\mu_1^\star
\]
also lies in \(\mathbf F_{p^2}\).  Frobenius partitions the at most four
ratios into orbits of size one or two.  Consequently the ratio multiset is
the union of at most two monic factors over \(\mathbf F_p\), each of degree
at most two.

For every quadratic orbit factor
\[
r(z)=z^2-S_rz+P_r,
\]
equation (10) is again the twist relation (1), now between \(q_3\) and
\(r\), so the same trichotomy applies:
\[
P_3=P_r,
\]
or
\[
P_3=S_3^2,\quad r(-S_3)=0,
\]
or
\[
P_r=S_r^2,\quad q_3(-S_r)=0.
\tag{11}
\]

A linear orbit \(\nu\in\mathbf F_p\) is even more special: then
\(\xi\nu\notin\mathbf F_p\), so \(q_3\) must have roots
\(\xi\nu,\xi^p\nu\), forcing
\[
\boxed{
S_3=-\nu,\qquad P_3=\nu^2=S_3^2.
}
\tag{12}
\]

Thus the fourth exception is also reduced to at most two
degree-\(\le2\) Frobenius-orbit twist problems.

## 5. Good-reduction scope

The characteristic-zero B04 multiplier polynomials have rational
coefficients in the physical shape variables.  The reduction above applies
on the current p-unit/good-reduction chart where:

- the shape denominators are p-units;
- the monic quadratic denominators \(A_{2,i}\) are p-units;
- the relevant nontrivial multiplier polynomials retain degree two.

If \(p\mid A_{2,i}\), that is a separate explicit bounded-degree
bad-reduction edge condition and should not be silently merged into
(5)--(12).

## 6. Impact

The four cube-product prefix resonances no longer need to be treated as
opaque degree-12/24 resultants on the inert first-prime pool.

Three are explicitly contained in elementary norm/split lanes
(6)--(9).  The fourth is a union of at most two quadratic Frobenius-orbit
lanes (11)--(12).

These conditions are natural inputs for B01/A01 direction/phase
dispersion, because they are coefficient/norm equalities rather than
closing-endpoint elimination resultants.

## 7. Successor

Pull the coefficient pairs
\[
(S_i,P_i)
\]
back to the canonical physical direction/lift coordinates
\((a,U;h,\Omega)\).  The first target is to show that the generic norm
lanes
\[
P_1=P_2,\qquad P_1P_3=1
\]
have bounded or low-degree fibres in the first-lift variable \(U\);
the split lanes \(P_i=S_i^2\) should be checked against the already-removed
finite split-direction/bad-reduction cells.
