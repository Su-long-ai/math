# C01 checkpoint 06 — reverse-load direction-height / phase-spread dichotomy

**Status: PROVED structural reduction. Scalar eighth remains OPEN.**

Continue from checkpoint 05.  Fix one compressed alternate inner endpoint
\[
V=(V_0,V_1),\qquad V_0=(y,x'),\quad V_1=(v',u),
\]
one good first prime \(p\), and one dyadic row block
\[
N_g\asymp G,\qquad N_h\asymp H,\qquad GH<n^{1+o(1)}.
\]

Checkpoint 05 leaves the pointwise bound
\[
D_{G,H}(V)\ll M^{o(1)}\,\frac n{GH}.
\]
This note shows that the part of this load carried by low-projective-height
B03 directions is much smaller.  Except for the explicit split directions
of the depressed-cube degeneracy, a direction of height at most \(L\)
contributes only
\[
M^{o(1)}\frac{L^2}{GH}.
\]
Taking \(L^2=GH\) pays the entire low-height sector.  Therefore any
remaining pointwise obstruction in the small-row box must be genuinely
high-direction / phase-rich, exactly the branch B01 was built to treat.

---

## 1. One fixed projective slope gives a quadratic equation

Consider the first original \(p\)-divisible four-root transition
\[
P(x)-P(y)-P(x')+P(y')=t,\qquad p\mid t\ne0.
\tag{1}
\]
The compressed inner pair \(V_0=(y,x')\) is fixed.

Put
\[
r=x'-y'\pmod p,\qquad
\alpha=\frac{x-y}{x'-y'}\pmod p,
\tag{2}
\]
on the retained nonzero-gap chart.  Then
\[
x=y+\alpha r,\qquad y'=x'-r.
\tag{3}
\]

Reducing (1) modulo \(p\) gives
\[
F_{\alpha;y,x'}(r)
:=
P(y+\alpha r)-P(y)+P(x'-r)-P(x')
=0.
\tag{4}
\]
Since \(r\ne0\), divide by \(r\).  For
\[
P(X)=aX^3+bX^2+cX+d
\]
one obtains the exact quadratic
\[
\boxed{
\frac{F_{\alpha;y,x'}(r)}r
=
a(\alpha^3-1)r^2
+
\left[\alpha^2(3ay+b)+(3ax'+b)\right]r
+
\alpha P'(y)-P'(x').
}
\tag{5}
\]

Hence if the polynomial in (5) is not identically zero, a fixed
\((V_0,\alpha)\) has at most two residue solutions \(r\), and therefore
only \(M^{o(1)}\) physical outer pairs \(U_0=(x,y')\) on the critical
\(M/p=n^{o(1)}\) scale.

Once \(U_0\) is fixed, the exact integer
\[
t=T(U_0)-T(V_0)
\tag{6}
\]
is fixed, and then
\[
T(U_1)=T(V_1)-t
\]
has only \(M^{o(1)}\) physical pair solutions by the positive cubic
two-sum fibre theorem.  Therefore

\[
\boxed{
\#\{\text{live atoms at fixed }(V,\alpha)\}
\le M^{o(1)}
}
\tag{7}
\]
outside the identically-zero cases of (5).

---

## 2. Exact exceptional slopes

Translate to depressed coordinates, so modulo every retained good prime
the cubic is
\[
\widetilde P(X)=aX^3+c_0X+\text{constant}.
\]
The condition that (5) vanish identically forces
\[
\alpha^3=1.
\tag{8}
\]

For \(\alpha\ne1\), the linear coefficient then gives
\[
x'=-\alpha^2y
\]
in depressed coordinates, and the constant coefficient reduces to
\[
(\alpha-1)c_0.
\]
Thus a nontrivial cube-root direction can be identically split only on the
depressed pure-cube branch \(c_0=0\).

For \(\alpha=1\), the symmetric depressed-anchor relation
\[
x'=-y
\]
makes (4) identically zero because the depressed cubic is odd up to its
constant term.

Consequently the only fixed-slope failures of (7) lie in the explicit
finite menu
\[
\boxed{\alpha^3=1,}
\tag{9}
\]
with the nontrivial roots requiring the depressed pure-cube component.
The standard generic B01/B03 switch cell already removes
\(\alpha=0,1\); if a proof keeps \(\alpha=1\), it must charge the symmetric
split branch separately.  The nontrivial pure-cube roots remain a genuine
matching-compatible exceptional lane and are not declared paid here.

There are at most three projective slopes in (9).

---

## 3. Canonical projective height

For every nonzero slope \(\alpha\in\mathbf F_p^\times\), define its
canonical height
\[
H(\alpha)
=
\min
\left\{
\max(|k|,|m|):
\gcd(k,m)=1,\quad k\alpha\equiv m\pmod p
\right\},
\tag{10}
\]
with a deterministic sign/lexicographic tie-break.

The number of slopes with
\[
H(\alpha)\le L
\]
is at most the number of primitive integer pairs in the box
\([-L,L]^2\):
\[
\boxed{
\#\{\alpha:H(\alpha)\le L\}
\ll L^2.
}
\tag{11}
\]
No lattice asymptotic is needed for this upper bound.

Combining (7) and (11), the number of nonexceptional live atoms incident
to the fixed compressed endpoint \(V\) whose first transition has
canonical height at most \(L\) is
\[
\boxed{
\ll M^{o(1)}L^2.
}
\tag{12}
\]

The same argument applies to the second original \(p\)-divisible
transition after reversing its orientation.

---

## 4. Insert the row weights

On the dyadic block every atom has weight
\[
\frac1{N_gN_h}\asymp\frac1{GH}.
\]
Therefore the nonexceptional low-direction contribution to the reverse
degree is
\[
\boxed{
D^{\rm low}_{G,H}(V;L)
\ll
M^{o(1)}\frac{L^2}{GH}.
}
\tag{13}
\]

Choose
\[
L=(GH)^{1/2}
\]
up to a subpower slack.  Then
\[
\boxed{
D^{\rm low}_{G,H}(V;L)\le M^{o(1)}.
}
\tag{14}
\]

Applying the same cut to both original transitions shows that any
unpaid atom may be assumed to have **both** canonical projective heights
\[
\boxed{
H(\alpha_0),H(\alpha_1)>(GH)^{1/2-o(1)},
}
\tag{15}
\]
unless it lies in the finite split-slope menu (9).

Thus the small-row pointwise obstruction cannot be supported by a large
collection of ordinary low-height determinant directions.

---

## 5. High-direction load forces phase spread

B01's cofactor phase on a \(p\)-divisible transition is
\[
\lambda=\alpha-\alpha^{-1}.
\tag{16}
\]
For fixed \(\lambda\), the slope satisfies
\[
\alpha^2-\lambda\alpha-1=0,
\]
so the map \(\alpha\mapsto\lambda\) has fibres of size at most two.

Equation (7) therefore gives, on the nonexceptional branch,
\[
\boxed{
\#\{\lambda\text{ values in a fixed-}V\text{ family of }R\text{ atoms}\}
\ge R\,M^{-o(1)}.
}
\tag{17}
\]
(up to the harmless factor two).

So a pointwise reverse load that remains polynomially above the Schur
threshold after (14) is automatically **phase-rich**.  It cannot hide in
one fixed high direction or one bounded cofactor-phase menu.

This is exactly the phase side of B01's phase-or-lift dichotomy.  The
A08.20 high-height matching remains compatible: it has linearly many
directions/phases but is only a matching, so (17) does not falsely claim a
saving from phase cardinality alone.

---

## 6. What is now left

For the generic small-row box
\[
GH<n^{1+o(1)},
\]
the reverse-load obstruction splits into:

1. **low canonical direction:** paid by (13)--(14);
2. **high canonical direction:** necessarily phase-rich by (17);
3. **finite split slopes \(\alpha^3=1\):** explicit exceptional lane,
   with nontrivial roots only on the depressed pure-cube component.

The next analytic step must use the phase-richness **before absolute
values**, through A01's cofactor-chirp/cycle-trace machinery or an
equivalent Hilbert-valued phase square function.  Merely counting the
large phase menu gives no saving, as the A01 rank-one chirp obstruction
shows.

For the split-slope lane, a separate exact-cycle or fixed-carry argument
is required; it must not be discarded by genericity unless the relevant
cleanup is already explicitly paid.

No global STATUS.md or HANDOFF.md edit is made.
