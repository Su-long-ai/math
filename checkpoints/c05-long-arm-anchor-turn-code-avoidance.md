# C05 checkpoint 14 — one anchor plus the full turn code algebraically decodes every fixed-length common-boundary arm

**Status: PROVED fixed-length long-arm decoder + anchor-augmented hypersurface avoidance. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

C06's latest anchor-augmented theorem proves B03 hypersurface avoidance for
a three-edge path using the five-variable code

\[
(X_2,D_1,Q_1,D_2,Q_2).
\]

Its handoff leaves open whether an A05 theta arm of fixed length
\(k>3\) acquires genuinely free outer coordinates.

It does not.

For a fixed-length common-boundary arm

\[
e_i=(X_{i-1},X_i,c_i,d_i),
\qquad
1\le i\le k,
\]

with exact signed levels \(t_i\in\{\pm t\}\), define the full turn code

\[
D_i=P(d_i)-P(c_{i+1}),
\qquad
Q_i=P[d_i,c_{i+1}],
\qquad
1\le i\le k-1.
\]

Then:

> **Long-arm decoder.**  
> Fix the common graph endpoints \(X_0,X_k\), one internal graph anchor
> \(X_1\), the signed levels \((t_i)\), and the full modular turn code
> \[
> (D_i,Q_i)_{i=1}^{k-1}.
> \]
> On the generic \(Q_i\ne0\) chart the entire physical arm modulo \(p\) has
> at most
> \[
> \boxed{2^{k-1}3^k}
> \]
> residue realizations.

Since \(k=O_\delta(1)\), this is an absolute constant.

Moreover B03's sequential hypersurface-avoidance proof extends verbatim by
induction:

> **Long-arm avoidance.**  
> For any pre-supplied menu of at most
> \[
> n^{\gamma-\varepsilon}
> \]
> nonzero bounded-degree polynomials in
> \[
> \boxed{
> (X_1,D_1,Q_1,\ldots,D_{k-1},Q_{k-1}),
> }
> \]
> the A05/B03 root-private arm extraction retains the original path exponent
> while avoiding every polynomial in the menu.

Consequently, on a common-boundary theta family, every fixed-order B04
return-map coefficient is an algebraic function of this long-arm code with
uniformly bounded branching.  Any **nonconstant** return-germ level pulls
back, after a bounded-degree norm/resultant, to a nonzero polynomial in the
long-arm code and may be avoided.

Thus the long-arm scope issue from C06 is closed:

\[
\boxed{
\text{there is no free outer companion coordinate at fixed }k.
}
\]

The remaining return-germ task is purely a **nonconstancy / identity-locus**
question for the chosen B04 invariant, not a decoding or anchor problem.

---

## 1. Turn code alone decodes each internal companion pair

For one turn put

\[
D=P(u)-P(v),
\qquad
Q=P[u,v],
\qquad
h=u-v.
\]

On \(Q\ne0\),

\[
h=D/Q.
\]

For

\[
P(X)=aX^3+bX^2+cX+d_0,
\qquad
p>3,\quad p\nmid a,
\]

B03 checkpoint 03 gives

\[
Q
=
ah^2-(3au+b)h+(3au^2+2bu+c).
\]

With \(h=D/Q\) fixed, \(u\) satisfies the genuine quadratic

\[
\boxed{
3au^2+(2b-3ah)u+(ah^2-bh+c-Q)=0.
}
\tag{1}
\]

Hence one turn code \((D,Q)\) has at most two residue realizations

\[
\boxed{
(u,v)=(d_i,c_{i+1}).
}
\tag{2}
\]

Therefore the full code

\[
(D_i,Q_i)_{i=1}^{k-1}
\]

determines all internal companion roots

\[
d_1,\ldots,d_{k-1},
\qquad
c_2,\ldots,c_k
\]

with at most

\[
\boxed{2^{k-1}}
\tag{3}
\]

joint branches.

No graph anchor has been used yet.

---

## 2. One internal graph anchor recursively determines the graph path

Fix

\[
X_1.
\]

For edge \(e_2\), the companions \(c_2,d_2\) are already fixed on one
branch of (3).  The exact edge equation

\[
P(X_1)-P(X_2)-P(c_2)+P(d_2)=t_2
\]

therefore fixes

\[
\boxed{
P(X_2)
=
P(X_1)-P(c_2)+P(d_2)-t_2.
}
\tag{4}
\]

A cubic equation has at most three residue roots, so there are at most
three choices for \(X_2\).

Proceed inductively.  Once \(X_{i-1}\) is fixed, the already-decoded
companions \(c_i,d_i\) give

\[
\boxed{
P(X_i)
=
P(X_{i-1})-P(c_i)+P(d_i)-t_i
}
\tag{5}
\]

for every

\[
2\le i\le k-1.
\]

Thus

\[
X_2,\ldots,X_{k-1}
\]

have at most

\[
\boxed{3^{k-2}}
\tag{6}
\]

joint branches after \(X_1\) is fixed.

Adjacent-edge consistency only reduces this number.

---

## 3. Common boundaries decode the two missing outer companions

The first edge is

\[
e_1=(X_0,X_1,c_1,d_1).
\]

Here \(X_0,X_1,d_1,t_1\) are fixed.  Rearranging,

\[
\boxed{
P(c_1)
=
P(X_0)-P(X_1)+P(d_1)-t_1.
}
\tag{7}
\]

Hence \(c_1\) has at most three residue choices.

For the last edge,

\[
e_k=(X_{k-1},X_k,c_k,d_k),
\]

the values \(X_{k-1},X_k,c_k,t_k\) are fixed, and

\[
\boxed{
P(d_k)
=
t_k-P(X_{k-1})+P(X_k)+P(c_k).
}
\tag{8}
\]

Thus \(d_k\) has at most three residue choices.

Combining (3), (6), (7), and (8),

\[
\boxed{
\#\{\text{residue arms}\}
\le
2^{k-1}\,3^{k}.
}
\tag{9}
\]

This is a purely algebraic finite-branch theorem.  The stronger physical
integer statement from B03 checkpoint 04 remains \(M^{o(1)}\) after exact
lifting.

---

## 4. Every fixed-order return coefficient is algebraic over the long-arm code

Fix a branch of the finite decoder.

Every physical root appearing in the arm is obtained by solving only:

- the quadratics (1);
- the cubic equations (4)--(8).

Therefore each root is algebraic over

\[
\mathbf F_p
\bigl(
X_0,X_k,X_1,
D_1,Q_1,\ldots,D_{k-1},Q_{k-1}
\bigr)
\]

with degree bounded solely in terms of \(k\).

The B04 edge conic coefficients, tangent coefficients, finite return-map
jets, and any fixed-order composition of the \(k\) edge maps are rational
functions of these physical roots on the generic denominator chart.

Hence any fixed return coefficient

\[
\mathcal J(\mathcal P)
\]

is algebraic of uniformly bounded degree over the long-arm code.

For a prescribed value \(\lambda\), taking the bounded field norm/resultant
of

\[
\mathcal J-\lambda
\]

over all decoder branches produces a polynomial

\[
\boxed{
F_\lambda
\bigl(
X_1,D_1,Q_1,\ldots,D_{k-1},Q_{k-1}
\bigr)
}
\tag{10}
\]

of degree \(O_k(1)\).

Every physical arm with

\[
\mathcal J=\lambda
\]

lies on

\[
F_\lambda=0.
\]

The only remaining algebraic issue is whether \(F_\lambda\) is the zero
polynomial on the relevant physical code component.

---

## 5. Long-arm hypersurface avoidance

Let

\[
\mathscr F
=
\{F_1,\ldots,F_S\}
\]

be nonzero polynomials in

\[
X_1,D_1,Q_1,\ldots,D_{k-1},Q_{k-1}
\]

of degree at most \(d=O_k(1)\), with

\[
S\le n^{\gamma-\varepsilon}.
\tag{11}
\]

We extend the proof of B03 checkpoint 03 and C06's anchor augmentation.

### 5.1 Remove anchors on which a polynomial vanishes identically

Expand one \(F\) in all turn-code variables:

\[
F
=
\sum_\nu
f_\nu(X_1)
\prod_{i=1}^{k-1}
D_i^{\nu_{i,1}}Q_i^{\nu_{i,2}}.
\]

At least one coefficient \(f_{\nu_0}\) is nonzero.

If

\[
F(x,\cdot)\equiv0,
\]

then

\[
f_{\nu_0}(x)=0.
\]

Thus one degree-\(d\) polynomial has at most \(d\) completely exceptional
anchor values.

Across the whole menu,

\[
\boxed{
|\mathcal X_{\rm bad}|
\le dS
\le n^{\gamma-\varepsilon+o(1)}.
}
\tag{12}
\]

Deleting these graph anchors costs

\[
o(n^{1+\gamma})
\]

edges in the A05 simple graph, exactly as in C06's three-edge proof.

### 5.2 Sequentially choose the turns

Fix a surviving anchor \(X_1=x\).

Suppose the first \(j-1\) turn codes have already been chosen so that, for
every \(F\in\mathscr F\), the remaining slice in the unchosen turn variables
is nonzero.

Expand each remaining slice in the future variables.  At least one
coefficient is a nonzero polynomial

\[
H_F(D_j,Q_j)
\]

of degree at most \(d\).

The \(j\)-th physical turn is generated on one of B03's irreducible turn
cubics

\[
\mathcal C_u.
\]

A nonzero degree-\(d\) plane polynomial contains at most \(O(d)\) such
cubics as components; for every other fixed endpoint \(u\), its
intersection with \(\mathcal C_u\) has \(O(d)\) points.

Therefore, exactly as in B03 checkpoint 03:

- only \(O(d)\) fixed endpoint values are wholly exceptional for one \(F\);
- after removing them, only \(O(d)\) variable endpoint choices are bad.

Across the menu this costs

\[
O(Sd)n^{o(1)}
=
o(n^\gamma)
\]

choices at the \(j\)-th extension.

Because \(k\) is fixed, repeating this for

\[
j=1,\ldots,k-1
\]

costs only another constant factor.

Thus the original root-private arm exponent survives and every retained arm
obeys

\[
\boxed{
F_\ell
\bigl(
X_1,D_1,Q_1,\ldots,D_{k-1},Q_{k-1}
\bigr)\ne0
}
\tag{13}
\]

for all \(\ell\).

This proves long-arm hypersurface avoidance.

---

## 6. Consequence for return-germ dispersion

Suppose a fixed-order B04 return invariant \(\mathcal J\) is **not constant**
on the retained long-arm code component.

For each prescribed value \(\lambda\), equation

\[
\mathcal J=\lambda
\]

pulls back to a nonzero bounded-degree polynomial \(F_\lambda=0\).

Therefore no pre-supplied menu of

\[
n^{\gamma-\varepsilon}
\]

return values can cover the whole retained arm family.

Equivalently, the arms realize at least

\[
\boxed{
n^{\gamma-\varepsilon}
}
\tag{14}
\]

distinct values of \(\mathcal J\), up to the harmless fixed decoder branch
multiplicity.

This is the long-arm analogue of C06's three-edge avoidance theorem.

---

## 7. Exact remaining obstruction

The following possibilities are now eliminated as reasons the A05 theta
cannot feed the B04 return-germ route:

- moving middle anchor;
- arm length \(k>3\);
- free outer companion endpoints;
- finite decoder branching;
- a subcritical menu of bounded-degree return levels.

The remaining obstruction is exactly:

\[
\boxed{
\text{the chosen B04 return invariant may be algebraically constant
on the retained long-arm code component.}
}
\]

That is a nonconstancy/identity-locus question.

It should be attacked by:

1. computing one return coefficient on the generic long-arm code;
2. proving one partial derivative / specialized witness is nonzero; or
3. classifying the identity component and charging it to an already-paid
   multiplier/norm lane.

No new path-decoding theorem is needed.

---

## 8. Compatibility with C05 checkpoint 13

Checkpoint 13 produces, on the same C08-selected exact level \(t_*\), a
superlinear row-rainbow physical cycle seed.

The present theorem does not by itself prove that those cycles satisfy the
full B03 root-private extension hypotheses.  It says that **once** the
standard A05/B03 properized arm family has been reached, fixed long arm
length creates no further algebraic entropy loss.

Thus the remaining interface from checkpoint 13 is only the passage from
the shared-root-light row-rainbow seed to the existing root-private
properized arm family; long-arm algebra is no longer part of that gap.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
