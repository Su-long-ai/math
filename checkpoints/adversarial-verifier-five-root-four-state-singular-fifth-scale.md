# Adversarial verifier — every singular branch of the anchored four-state code is fifth-scale

**Audited main:** \`five-root-anchored-four-state-generic-rank.md\` through main \`db6a11bf2d15a63c1866d25e3b60fa5454320375\`.

**Status:** PROVED absolute \(M^{o(1)}n^5\) deletion of the entire Jacobian-singular locus.  Therefore every unpayable anchored five-root family lies on the genuinely two-dimensional \((\tau,z)\) chart.  This strengthens the generic-rank obstruction by removing its exceptional branches.

---

## 1. Setup

Work in depressed coordinates
\[
f(X)=X^3+\kappa X.
\]

Fix one complete source quartet.  Its exact nonzero scalar
\[
t\ne0
\]
and source state
\[
(C_0,A_0,B_0)
\]
are fixed.

Write the target as
\[
(a,w;\,b,c),
\]
with
\[
f(a)+f(w)-f(b)-f(c)=t.
\tag{1}
\]

Put
\[
s=b+c,
\qquad
S(w)=f(a)+f(w)-t.
\]

On \(s\ne0\), the lower product is
\[
bc
=
{s^3+\kappa s-S(w)\over3s}.
\tag{2}
\]

The anchored four-state Jacobian is
\[
\det{\partial(\tau,z)\over\partial(w,s)}
=
-2f'(w)\alpha(w){s^3-S(w)\over s^2},
\tag{3}
\]
where
\[
\alpha(w)=3(a^2+w^2)-A_0.
\]

Thus the singular set is the union of

1. \(s=0\);
2. \(f'(w)=0\);
3. \(\alpha(w)=0\);
4. \(s^3=S(w)\).

We count each branch absolutely.

We use only the standard exact binary cubic-score fact:

> for every fixed nonzero integer \(T\),
> \[
> \#\{(x,y)\in A^2:f(x)+f(y)=T\}\le M^{o(1)}.
> \tag{4}
> \]

For score \(0\), the depressed cubic is odd, so
\[
f(x)+f(y)=0
\]
contains the explicit reflection family \(y=-x\); we keep that \(O(n)\) cost rather than falsely applying (4).

---

## 2. Branch \(s=0\)

If
\[
b+c=0,
\]
then
\[
f(b)+f(c)=0.
\]

Equation (1) becomes
\[
f(a)+f(w)=t.
\]

Since \(t\ne0\), (4) gives only
\[
M^{o(1)}
\]
ordered upper pairs \((a,w)\).

The lower reflected pair \((b,-b)\) has at most \(n\) actual choices.

Hence one fixed source quartet has at most
\[
M^{o(1)}n
\]
targets on \(s=0\).

---

## 3. Branch \(f'(w)=0\)

The fixed quadratic
\[
f'(X)=3X^2+\kappa
\]
has only \(O_P(1)\) integer roots.

Fix such a \(w\).

For each anchor \(a\in A\), the exact lower binary score is
\[
T_{\rm low}
=
f(a)+f(w)-t.
\]

### Nonzero lower score

If
\[
T_{\rm low}\ne0,
\]
equation (4) gives only \(M^{o(1)}\) lower pairs.

Summing the \(n\) anchors gives
\[
M^{o(1)}n.
\]

### Zero lower score

If
\[
T_{\rm low}=0,
\]
then
\[
f(a)=t-f(w).
\]
For fixed \(t,w\), the cubic gives only \(O_P(1)\) possible anchors \(a\).

The lower score-zero pair has at most \(n\) reflected choices.

So this subbranch also costs
\[
O_P(n).
\]

Thus
\[
\boxed{
N_{f'(w)=0}(\text{targets per source})
\le
M^{o(1)}n.
}
\tag{5}
\]

---

## 4. Branch \(\alpha(w)=0\)

Here
\[
3(a^2+w^2)=A_0.
\tag{6}
\]

For each actual anchor \(a\), equation (6) gives at most two algebraic/integer values of \(w\).

So there are only \(O(n)\) candidate upper pairs before using the lower score.

If
\[
f(a)+f(w)-t\ne0,
\]
the lower pair is divisor-thin by (4), giving \(M^{o(1)}n\) targets.

If
\[
f(a)+f(w)-t=0,
\]
then the upper pair itself satisfies the fixed nonzero score equation
\[
f(a)+f(w)=t.
\]
By (4) there are only \(M^{o(1)}\) such upper pairs, while the lower zero-score reflected pair costs at most \(n\).

Therefore
\[
\boxed{
N_{\alpha=0}(\text{targets per source})
\le
M^{o(1)}n.
}
\tag{7}
\]

No genericity of the intersection of (6) with the score equation is needed.

---

## 5. Branch \(s^3=S(w)\)

Substitute
\[
s^3=S(w)
\]
into (2):
\[
bc={\kappa\over3}.
\tag{8}
\]

### Nonzero \(\kappa\)

For fixed integral \(\kappa\), equation
\[
3bc=\kappa
\]
has only \(M^{o(1)}\) integer factor pairs \((b,c)\) (indeed \(O_P(1)\) for a fixed cubic).

For each such lower pair, (1) fixes the upper binary score
\[
f(a)+f(w)
=
t+f(b)+f(c).
\tag{9}
\]

If the right side is nonzero, (4) gives \(M^{o(1)}\) upper pairs.

If it is zero, the upper reflected pair contributes at most \(n\).

There are only \(M^{o(1)}\) lower pairs, so the whole branch is at most
\[
M^{o(1)}n
\]
per source.

### Pure cube \(\kappa=0\)

Equation (8) becomes
\[
bc=0.
\]

Thus one lower root is the fixed value \(0\).  Write the other as \(s\); there are at most \(O(n)\) ordered lower pairs.

For each \(s\), equation (1) fixes
\[
f(a)+f(w)
=
t+s^3.
\tag{10}
\]

For all \(s\) with
\[
t+s^3\ne0,
\]
the upper pair is \(M^{o(1)}\)-thin by (4).  Summing \(s\) costs
\[
M^{o(1)}n.
\]

The exceptional equation
\[
s^3=-t
\]
has only \(O(1)\) integer solutions.  For those, the upper score is zero and contributes at most \(n\) reflected pairs.

Hence the pure-cube branch is again
\[
M^{o(1)}n
\]
per source.

Therefore
\[
\boxed{
N_{s^3=S}(\text{targets per source})
\le
M^{o(1)}n.
}
\tag{11}
\]

---

## 6. Global fifth-scale bound

There are at most
\[
n^4
\]
ordered source quartets in total.

Sections 2--5 show that, for **each** fixed source quartet, the union of all singular target branches has at most
\[
M^{o(1)}n
\]
actual target quartets.

Therefore
\[
\boxed{
\#\{
\text{eight-root scalar collisions whose anchored four-state chart is singular}
\}
\le
M^{o(1)}n^5.
}
\tag{12}
\]

Repeated-root / endpoint-conflict restrictions only decrease this count.

So the entire singular locus is already at the desired fifth scale.

---

## 7. Consequence for the supplier frontier

After deleting (12), every unpayable anchored target lies on
\[
s\ne0,\qquad
f'(w)\ne0,\qquad
\alpha(w)\ne0,\qquad
s^3\ne S(w),
\]
and the map
\[
(w,s)\longmapsto(\tau,z)
\]
has full rank two with \(O_P(1)\) generic fibre.

Thus the occupied \((\tau,z)\)-support loss in the fixed-carry \(\ell^2\) theorem is not an artifact of a singular sector.

The remaining supplier problem is genuinely:

- positive concentration on a small two-dimensional code set;
- or a weighted \(\ell^1\)-to-\(\ell^2\) transfer that avoids paying its full support;
- or a new independent prefix-known measurement.

Formal algebraic compression of the five-root same-level target is exhausted.

**Main scalar theorem remains OPEN.**
