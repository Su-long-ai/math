# B03 checkpoint 01 — moving genus-two exception and reciprocal-switch rigidity

**Status.** The moving exceptional curve and its rational branches are classified exactly for \(K\ne0\). A root-set bound is proved for any prescribed short reciprocal-switch lists. The unrestricted count after allowing all reciprocal ratios is still OPEN; this checkpoint does not claim the scalar eighth or the full B03 target is closed.

## 1. Live inputs and scope

- Issue: [#13](https://github.com/Su-long-ai/math/issues/13), still OPEN.
- Owned branch: \`research/aux-b03-moving-exceptions\`.
- Starter pinned at commit \`792af678b1bfa5c2c870be0521b5771879d0af8f\).
- Shared conic input: \`notes/support-two-switch-conic.md\`, blob \`9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776\`.
- Current A03 tracker theorem: \`notes/a03-bounded-degree-resultant-trackers.md\`, blob \`03f2c217e28569ba64c928eb92161280ffdf95e4\`.
- Current A08 counterexample frontier: branch log blob \`a64bbffabca4e1bb9e6e4ebdb7c721d07ece0e2e\`.
- Current main integration synthesis: blob \`0161eab201cb8911f7365708e095e6f4141bb5d4\`.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad p>3,\quad p\nmid a,
\]
and use the depressed translation
\[
\delta=\frac b{3a},\quad
x_0=x+\delta,\ y_0=y+\delta,\ z_0=z+\delta,\ w_0=w+\delta,
\quad K=\frac ca-\frac{b^2}{3a^2}.
\]
Write
\[
W=w_0,\quad Y=y_0,\quad r=z_0-w_0,\quad
\alpha=\frac{x_0-y_0}{z_0-w_0}\in\mathbf F_p.
\]
We work on the generic switch chart \(\alpha\ne0,1\). The \(K=0\) branch is kept separate: its discriminant locus is the union \(W=0\) and \(S(\alpha)=0\), precisely the one-anchor and identically split cases already isolated in the shared input.

Put \(S(\alpha)=\alpha^2+\alpha+1\). The moving exceptional condition is
\[
\boxed{3S(\alpha)W^2=K(\alpha^3-4).}\tag{B03.1}
\]

## 2. The moving exceptional locus is geometrically genus two

Assume \(K\ne0\). The smooth projective model of (B03.1) is the double cover
\[
W^2=\frac{K(\alpha^3-4)}{3S(\alpha)}
\]
of \(\mathbf P^1_\alpha\).

Its branch points are:
- the three simple roots of \(\alpha^3-4\);
- the two simple roots of \(S(\alpha)\);
- the point at infinity, where the rational function has a simple pole.

For \(p>3\), the two finite root sets are disjoint: \(S(\alpha)=0\) implies \(\alpha^3=1\), not \(4\). Both polynomials are separable. Thus there are six distinct simple branch points, so the curve is geometrically irreducible of genus two.

For every fixed anchor \(W\), equation (B03.1) is a cubic in \(\alpha\) with leading coefficient \(K\ne0\). Hence
\[
\boxed{\#E_W\le3,\qquad
E_W=\{\alpha\ne0,1:3S(\alpha)W^2=K(\alpha^3-4)\}.}\tag{B03.2}
\]
For an actual root set \(A_0\) of size \(n\), there are at most \(3n\) anchor-slope pairs. In particular, there is no rational component on which one fixed \(\alpha\) persists through a positive proportion of moving anchors.

This is a sparsity statement about the anchor-slope locus, not yet a bound for all four-root records: each anchor-slope pair can still carry a line-sized family.

## 3. Exact line parameterization of every rational branch

The switched conic from the shared input is
\[
3\alpha\left(Y+\frac{\alpha r}{2}\right)^2
=\left(1-\frac{\alpha^3}{4}\right)r^2
+3Wr+3W^2+(1-\alpha)K.\tag{B03.3}
\]
The discriminant of its right-hand quadratic in \(r\) is
\[
(\alpha-1)\left(3S(\alpha)W^2-(\alpha^3-4)K\right).
\]
On (B03.1) it vanishes.

All rational line branches can be written using
\[
u^2=\frac{4-\alpha^3}{12\alpha},\qquad
v^2=-\frac{K}{\alpha S(\alpha)},\qquad
W=2\alpha uv.\tag{B03.4}
\]
For each rational choice of \((u,v)\), the two branches are
\[
\boxed{
\begin{aligned}
x_0&=(\varepsilon u+\alpha/2)r+\varepsilon v,\\
y_0&=(\varepsilon u-\alpha/2)r+\varepsilon v,\\
z_0&=W+r,\qquad w_0=W,
\end{aligned}
\qquad \varepsilon\in\{\pm1\}.}\tag{B03.5}
\]

For one branch set
\[
\mu=\varepsilon u+\alpha/2,\quad
\nu=\varepsilon u-\alpha/2,\quad c=\varepsilon v.
\]
The four translated endpoints are
\[
x_0=c+\mu r,\quad y_0=c+\nu r,\quad
z_0=W+r,\quad w_0=W.
\]
Writing \(F(X)=X^3+KX\), the exceptional line is exactly the polynomial identity
\[
\boxed{F(c+\mu r)-F(c+\nu r)=F(W+r)-F(W)\quad\text{for every }r\in\mathbf F_p.}
\tag{B03.5a}
\]
Its coefficient equations are
\[
\mu^3-\nu^3=1,\qquad
c(\mu^2-\nu^2)=W,\qquad
\alpha(3c^2+K)=3W^2+K.
\tag{B03.5b}
\]
Thus B03 is a genuine four-endpoint affine pattern with a common intercept, not merely a conic congruence.

Details at the chart boundary:
- If \(W\ne0\), then \(\alpha^3\ne4\). If \(u^2\) is a nonsquare, (B03.3) has only the single rational point \(r=6W/(\alpha^3-4)\), \(Y=-\alpha r/2\). If \(u^2\) is a square, choose \(u\), put \(v=W/(2\alpha u)\), and (B03.4) follows.
- If \(W=0\), (B03.1) forces \(\alpha^3=4\), hence \(u=0\). Equation (B03.3) becomes \((Y+\alpha r/2)^2=(1-\alpha)K/(3\alpha)\), which is exactly \(v^2=-K/(\alpha S)\). There are two parallel lines if this is a square and no rational points otherwise. Thus (B03.5) also covers this case.

So the exceptional locus is not a mysterious family of conics: on its rational part it is a family of explicitly parameterized affine lines, with at most two lines for each anchor-slope pair.

## 4. Reciprocal-switch rigidity

Use the second switch ratio from the shared input:
\[
\beta=[x_0-z_0:y_0-w_0]\in\mathbf P^1(\mathbf F_p).
\]
Along (B03.5),
\[
Put \(\mu=\varepsilon u+\alpha/2\), \(\nu=\varepsilon u-\alpha/2\), and \(c=\varepsilon v\). Then
\[
\beta(r)=
\left[
(\mu-1)r+c-W:\nu r+c-W
\right].
\]
The determinant of this projective linear map is
\[
(\varepsilon v-W)(\alpha-1).\tag{B03.6}
\]

If this determinant is nonzero, \(r\mapsto\beta(r)\) is injective on the admissible nonzero radii. Therefore a prescribed second-switch value can hit a given branch at most once.

The zero-determinant case is completely classified. Since \(K\ne0\), \(v\ne0\); if \(W=0\), then \(\varepsilon v-W\ne0\). Thus zero determinant forces \(W\ne0\) and \(\varepsilon v=W\). From \(W=2\alpha uv\),
\[
u=\frac{\varepsilon}{2\alpha}.
\]
Comparing its square with (B03.4) gives
\[
\alpha^4-4\alpha+3
=(\alpha-1)^2(\alpha^2+2\alpha+3)=0.
\]
Since \(\alpha\ne1\),
\[
\boxed{\alpha^2+2\alpha+3=0,\qquad W^2=-K/3.}\tag{B03.7}
\]
Conversely, (B03.7) gives exactly one constant-\(\beta\) branch for each such pair \((\alpha,W)\). There are at most two \(\alpha\)'s and two \(W\)'s, hence at most four constant-\(\beta\) branches globally. The other branch for each such pair remains injective.

This is the reciprocal-switch classification: all but \(O(1)\) rational branches have a one-to-one second-switch coordinate; the only constant-switch branches sit over the finite set (B03.7).


### A03 transition-sum is nonconstant on every moving branch

A03's exact transition coordinate is
\[
U=P(z)-P(x),\quad V=P(w)-P(y),\quad \Sigma=U+V,\quad t=V-U.
\]
On the B03 cell \(p\mid t\), hence \(\Sigma\equiv2U\pmod p\). On (B03.5), put
\[
\mu=\varepsilon u+\alpha/2,\qquad
\nu=\varepsilon u-\alpha/2,\qquad c=\varepsilon v.
\]
After the depressed translation,
\[
\Sigma(r)\equiv
2a\left((W+r)^3+K(W+r)-(\mu r+c)^3-K(\mu r+c)\right)\pmod p.
\tag{B03.8}
\]
This is a polynomial of degree at most three in \(r\).

The actual branch slopes satisfy the exact identity
\[
\boxed{
\mu^3-\nu^3
=(\mu-\nu)\left(3u^2+\frac{\alpha^2}{4}\right)
=\alpha\left(3u^2+\frac{\alpha^2}{4}\right)=1
\quad\text{in }\mathbf F_p.
\tag{B03.9}
\]
The slope-pair locus \(\mu^3-\nu^3=1\) is the affine part of the smooth plane cubic \(M^3-N^3=Z^3\), hence has genus one for \(p>3\). Also \(\nu\ne0\): otherwise \(\mu=\alpha\), \(\alpha^3=1\), and \(\alpha\ne1\) forces \(S=0\), contradicting (B03.1).

The leading coefficient of \(\Sigma(r)\) in (B03.8) is
\[
2a(1-\mu^3)=-2a\nu^3\ne0.
\]
Thus \(\Sigma(r)\) is always a genuine cubic. Every prescribed residue \(\Sigma_0\) meets each rational branch in at most three radii.

The slope-pair locus is the projective Fermat cubic
\[
\mathcal E:\quad M^3-N^3=Q^3.
\]
By Fermat's theorem for exponent three (Euler's classical descent), its only rational points are
\[
[1:0:1],\quad [0:-1:1],\quad [1:1:0].
\]
The two affine rational points both have \(\mu-\nu=1\), hence lie on the excluded \(\alpha=1\) chart.

Define the simultaneous projective height of the finite-field direction \((\mu,\nu)\) by
\[
H_{\mathcal E}(\mu,\nu)=
\min\max(|M|,|N|,|Q|),
\]
where \(Q\not\equiv0\pmod p\), \((M,N,Q)\) is primitive, and
\(\mu\equiv M/Q,\ \nu\equiv N/Q\pmod p\). If a representative has height \(H\) with \(3H^3<p\), then
\[
M^3-N^3-Q^3\equiv0\pmod p
\]
is an exact integer equality. Fermat's exponent-three theorem forces \(M=0\) or \(N=0\), and either case gives \(\alpha=\mu-\nu=1\). Therefore every generic B03 branch has the genuine projective height barrier
\[
\boxed{H_{\mathcal E}(\mu,\nu)\gg p^{1/3}.}\tag{B03.10}
\]
The centered-lift bound is the special case \(Q=1\). This is a projective height obstruction for the two line slopes, stronger than a bound on the least residues separately; it is not yet B01's projective-height theorem for the original gap ratio.

### Center-slope coordinate and branch multiplicity

Put
\[
\theta=\mu+\nu=2\varepsilon u.
\]
Then
\[
\boxed{
\alpha=\mu-\nu,\qquad
\alpha^3+3\alpha\theta^2=4,\qquad
c^2=-\frac K{\alpha S},\qquad W=\alpha\theta c.
}\tag{B03.11}
\]
The joint projective height of \((\alpha,\theta)\) is also \(\gg p^{1/3}\), since
\[
(\mu,\nu)=((\theta+\alpha)/2,(\theta-\alpha)/2)
\]
is an invertible rational linear change of projective coordinates. Explicitly, if
\(\alpha\equiv A/Q,\ \theta\equiv T/Q\pmod p\) with
\(H=\max(|A|,|T|,|Q|)\), then
\[
A^3+3AT^2-4Q^3\equiv0\pmod p.
\]
If \(8H^3<p\), this is an integer equality. Set
\(M=A+T,\ N=T-A\); then
\[
M^3-N^3=(2Q)^3.
\]
Fermat's exponent-three theorem forces \(M=0\) or \(N=0\), which gives
\(T=\pm A\) and then \(\alpha=1\). Hence a generic branch has
\(H\ge(p/8)^{1/3}\).

For a fixed \(\theta\), the cubic \(\alpha^3+3\theta^2\alpha-4=0\) has at most three \(\alpha\)'s; for each \((\alpha,\theta)\), the equation for \(c^2\) gives at most two \(c\)'s and then \(W\) is fixed. Thus at most six rational branches have a given \(\theta\). Similarly, for fixed \(\alpha\), there are at most two \(\theta\)'s and at most two \(c\)'s, so at most four rational branches have a given \(\alpha\).

Each branch contributes at most \(n\) actual records because \(z_0=W+r\in A_0\) determines \(r\). The nonsplit conic points contribute at most \(3n\) in total. Hence for any root-supported exceptional family, with \(\Theta\) its set of center slopes and \(\mathcal A\) its set of gap ratios,
\[
\boxed{
|\mathcal R_{\rm exc}|\le6n|\Theta|+3n,\qquad
|\mathcal R_{\rm exc}|\le4n|\mathcal A|+3n.
}\tag{B03.12}
\]
In particular, a family of size \(n^{1+\delta}\) must use
\[
|\Theta|\gg n^\delta,\qquad |\mathcal A|\gg n^\delta.
\]
This supplies B01 with a second direction coordinate: even if the gap ratio \(\alpha\) is low-height, the center slope \(\theta\) cannot be suppressed or reused across many branches. Transferring the joint \((\alpha,\theta)\) height and its charged windows into B01 remains OPEN.

### A two-lift pair cannot freeze inside one physical carry window

Fix a split B03 branch, a primitive B01 direction \((k,m)\) with \(k\alpha\equiv m\pmod p\), and the actual anchor \(w\). On any physical carry window where the integer endpoint lifts are affine in \(r=z-w\), write
\[
x_0(r)=Xr+X_0,\qquad y_0(r)=Yr+Y_0,\qquad
z_0(r)=w_0+r,\qquad w_0=\text{constant},
\]
with \(X,Y\in\mathbf Z\) lifting the two branch slopes. Let
\[
U(r)=\frac{k(x-y)-m(z-w)}p,\qquad
V(r)=\frac{kq'-mq}p,
\]
where \(q=P[x,y]\) and \(q'=P[z,w]\) are the exact cubic divided differences. On this window \(U(r)\) is affine and \(V(r)\) is quadratic; their relevant coefficients are
\[
[r]U=\frac{k(X-Y)-m}{p},\qquad
[r^2]V=\frac{a\bigl(k-m(X^2+XY+Y^2)\bigr)}p.
\]
If one exact pair \((U,V)\) occurred at three distinct radii in the same window, both polynomials would be constant. Hence
\[
k(X-Y)=m,\qquad k=m(X^2+XY+Y^2).
\]
Since \(m\ne0\), these imply
\[
X^3-Y^3=(X-Y)(X^2+XY+Y^2)=1.
\]
Fermat's exponent-three theorem leaves only \((X,Y)=(1,0)\) or \((0,-1)\), both with \(X-Y=1\), so \(\alpha=m/k=1\), contrary to the generic B03 chart.

Therefore
\[
\boxed{\text{each fixed exact lift pair }(U,V)\text{ occurs at most twice per B03 carry window}.}
\tag{B03.14}
\]
This is a local charged-window input, not a bound on the number of windows. It is compatible with A08.17 (where \(U\) is fixed but \(V\) varies) and isolates why a B03 moving branch cannot imitate a two-lift-frozen line on one window. The remaining cost is to sum the windows with B01's actual-record overlap charge. Combining at most \(3n\) anchor-slope pairs, at most two lines per pair, and at most one rational point on each nonsplit pair yields the unconditional fixed-transition-sum slice bound
\[
\boxed{
\#\{\text{B03 records}:\Sigma=\Sigma_0\pmod p\}\le21n.
}
\tag{B03.15}
\]
This uses no restriction on the reciprocal list and does not need \(t\) to be fixed beyond \(p\mid t\). It is a slice bound, not a sum over all possible \(\Sigma\). Do not replace A03's exact \(\Sigma\) by its residue in the main signed cancellation; the residue bound is only a local incidence cut.

With a reciprocal list as well, each line contributes at most
\(\min(|\mathcal B_{W,\alpha}|,3)\), so the sharper combined form is
\[
N_{\rm exc}(\mathcal B,\Sigma_0)
\le
2\sum_{W\in A_0}\sum_{\alpha\in E_W}
\min(|\mathcal B_{W,\alpha}|,3)+3n.
\]

### Global exact-lift-pair fibre bound on one fixed \(t\)-cell

This strengthens (B03.14): no carry-window partition is needed once the exact \(t\) and B01's two lift coordinates are retained. Fix a split branch and a primitive direction \((k,m)\) with \(k\alpha\equiv m\pmod p\). Set
\[
U=\frac{kj-mr}{p},\qquad
V=\frac{kq'-mq}{p},\qquad r=j'=z-w.
\]
B01's exact identity is
\[
\boxed{Uq-rV=\frac{kt}{p}.}\tag{B03.16}
\]
On the B03 branch,
\[
q(r)=a(\mu^2+\mu\nu+\nu^2)r^2+O(r),
\qquad
\alpha(\mu^2+\mu\nu+\nu^2)=\mu^3-\nu^3=1.
\]
Thus \(q(r)\pmod p\) is a genuine quadratic with leading coefficient \(a/\alpha\ne0\).

Let \(e=\min(v_p(U),v_p(V))\), with \(v_p(0)=+\infty\). Since \(t\ne0\), \(U,V\) are not both zero. The exact identity forces \(p^{e+1}\mid kt\), and \(p\nmid k\), so divide by \(p^e\) and reduce modulo \(p\):
\[
U_0q(r)-rV_0\equiv \frac{kt}{p^{e+1}}\pmod p,
\qquad
(U_0,V_0)=(U,V)/p^e,
\]
where at least one of \(U_0,V_0\) is a unit. If \(U_0\) is a unit this is a nonzero quadratic in \(r\), with at most two roots; if \(U_0\equiv0\), then \(V_0\) is a unit and it is linear. Therefore
\[
\boxed{\text{for fixed branch, exact }t,U,V,\text{ there are at most two }r\bmod p.}
\tag{B03.17}
\]

Combining this with the branch multiplicities above gives bounded codes on the moving exceptional locus. For a fixed \(\theta\), there are at most six rational branches, hence at most twelve modular records with fixed \((t,U,V,\theta)\). For a fixed \(\alpha\), there are at most four split branches (eight records) and at most two nonsplit conic points, hence at most ten modular records with fixed \((t,U,V,\alpha)\). Fix one B01 primitive vector \((k_\alpha,m_\alpha)\) for each \(\alpha\) when comparing the numerical lift labels. If \(B=1+M/p\) is the number of physical representatives per residue, the corresponding actual-root bounds are at most \(12B^4\) and \(10B^4\), respectively.

In particular, the moving-anchor locus cannot hide multiplicity inside B01's second cofactor lift \(V\): on a fixed exact \(t\)-cell, \((k,m,U,V)\) is at most ten-to-one on B03, up to the subpower physical-lift factor. This is the strongest current interface to B01's three-label spread; the remaining issue is to bound the support/overlap cost of these labels globally.

## 5. Root-supported list bound

Let \(A_0\subset\mathbf F_p\), \(|A_0|=n\), be the translated actual root set. For every \((W,\alpha)\) with \(W\in A_0\), \(\alpha\in E_W\), let \(\mathcal B_{W,\alpha}\subset\mathbf P^1(\mathbf F_p)\) be a prescribed list of allowed second-switch values.

Count actual ordered tuples \((x_0,y_0,z_0,W)\in A_0^4\) satisfying (B03.1), (B03.3), \(r=z_0-W\ne0\), and \(\beta\in\mathcal B_{W,\alpha}\). Then
\[
\boxed{
N_{\rm exc}(\mathcal B)
\le
2\sum_{W\in A_0}\sum_{\alpha\in E_W}
|\mathcal B_{W,\alpha}|+7n.
}\tag{B03.8}
\]
Indeed:
- each of at most two nonconstant branches contributes at most \(|\mathcal B_{W,\alpha}|\), by (B03.6);
- each nonsplit anchor-slope pair contributes at most one rational point, and there are at most \(3n\) such pairs;
- the at most four constant-\(\beta\) branches each contribute at most \(n\) actual radii.

If the list depends only on \(W\), with \(|\mathcal B_W|\le J_W\), then
\[
\boxed{N_{\rm exc}\le6\sum_{W\in A_0}J_W+7n.}\tag{B03.9}
\]
In particular, one prescribed reciprocal direction per anchor gives \(O(n)\) genuine root tuples; \(J_W=n^{o(1)}\) gives \(n^{1+o(1)}\).

For physical integers in \([1,M]\), a crude lift transfer costs at most \(B^4\), \(B=1+M/p\); at the critical scale \(B=n^{o(1)}\). On the cleaned unique-lift core, no extra factor is needed.

**Important limitation.** Taking every possible \(\beta\) gives \(J_W\) as large as \(n\), so (B03.9) alone does not prove an unconditional \(n^{1+o(1)}\) bound for the entire exceptional locus. The missing theorem is to show that the maximal-band physical family has short reciprocal lists after fixing its exact carry/transition data, or else to construct a large exact-carry family that defeats this.

## 6. Interface to current A03/A08 work

A03 now proves that a fixed degree-\(d\) tracker in two pinned-resultant coordinates can contain at most \(d\) complete score rows, with at most \(9d\) intersections on every other row; the natural row-image curves have degree at most nine and are shared by at most nine row colors. Along each B03 line, the reciprocal coordinate \(\beta\) is a projective parameter, while each pinned resultant is cubic in \(r\). This gives a concrete route to test whether a long reciprocal list forces a common low-degree pinned-resultant tracker. The extraction of such a common tracker from the physical fan is still OPEN.

A08's linear affine families remain the sharp warning: a fixed-ratio fibre can be linear, and no sublinear fixed-ratio theorem should be claimed. B03's new result is different: it classifies the moving discriminant-zero locus and shows that its second-switch coordinate cannot stay constant except on at most four branches.

## 7. Exact regression and exponent ledger

Experiment: \`auxiliary/B03/b03_moving_exceptional_curve.py\` (standard library only).

- Exhaustive finite-field algebra over \(p=101,103,107,109,127,131,137,139,149,151\), with \(K=29\): 1,153 exceptional anchor-slope pairs; 139,896 rational line points checked; at most three exceptional slopes per anchor; reciprocal quadratic condition had at most two radii per branch; all split-line and constant-\(\beta\) identities passed. The constant-\(\beta\) branch appeared in the expected four-branch total at \(p=131,137,139\). The added A03 transition-sum regression checked 140,988 branch/radius values: every branch was nonconstant and every residue fibre had multiplicity at most three. All 1,092 split branches also passed \(\mu^3-\nu^3=1\) and \(\nu\ne0\); the integer slope-height scan on \([-100,100]^2\) found only the two excluded \(\alpha=1\) solutions. The measured branch multiplicities were at most six per \(\theta\) and four per \(\alpha\), matching (B03.12). The projective-height cut checked 294 small triples at each of the same ten primes; every modular solution had \(\alpha=1\), as predicted by the Fermat-cubic argument. A separate full-field residue-root lift-code stress test on those ten primes retained 1,092 split branches and 582 nonsplit records; with exact nonzero \(t\) and exact \((U,V)\), the observed maximum fibres were 1 per branch, 2 per \((t,U,V,\theta)\), and 2 per \((t,U,V,\alpha)\), within the proved 2/12/10 bounds. This full-field run tests the algebraic code, not a sparse-root asymptotic.
- Exact integer-root tests use \(P(X)=X^3+KX\), \(n=\lfloor\sqrt p\rfloor\), and interval, geometric, quadratic-residue-prefix, and deterministic random root sets for \(p=1009,2003,4001,10007,20011\), with nine nonzero \(K\)'s per case. The exact nonzero carry \(t=P(x)-P(y)-P(z)+P(w)\) was retained, with \(p\mid t\), nonzero score row, and four-distinct witnesses separately checked; this standard grid had maximum fixed-\(t\) multiplicity one.
- A targeted genuine two-record cell prevents any false uniqueness claim: \(p=1009\), \(K=929\), \(A=\{1,\ldots,31\}\), \(t=36324=36p\), with records \((21,6,1,13)\) and \((29,19,5,13)\). Both are four-distinct and have the same moving anchor \(W=13\), slope \(\alpha=251\), and nonzero carry; their reciprocal values are \(862\) and \(4\), and their exact transition sums are \(-19356\) and \(-56796\). With the primitive direction \((k,m)=(1,251)\), their exact lift pairs are \((U,V)=(3,-380)\) and \((2,-666)\), and each satisfies \(Uq-j'V=t/p=36\). They share only endpoint 13, so this is a two-edge star, not an endpoint-disjoint cycle or a scale counterexample. The script checks this exact cell.
- These finite tests validate the identities and search small structured models; they are not an asymptotic root-count theorem.

## 8. Next active subclaim

1. Integrate the global exact-lift code (B03.16)--(B03.17) with B01's three-label spread. Quantify how many distinct \((k,m,U,V)\) labels are forced by a superlinear B03 family, and compare this directly with A08.20's fixed-lift high-height obstruction.
2. Use B01's actual-record overlap charge to control recurrence of the same numerical \((U,V)\) across different anchors and branches. The per-branch p-adic quadratic bound is already global in the radius; the unresolved multiplicity is across branches.
3. Transfer the joint center/gap height \(H_p(\alpha,\theta)\gg p^{1/3}\) and the mandatory spread
   \[
   |\mathcal R_{\rm exc}|\le6n|\Theta|+3n,\qquad
   |\mathcal R_{\rm exc}|\le4n|\mathcal A|+3n
   \]
   into B01's phase-or-lift dichotomy. Test whether \(\theta\) supplies the missing second direction when \(\alpha\) is low-height.
4. Use the exact \((p,t,\Sigma)\) transition code and reciprocal Möbius parameter to determine whether the A05 rainbow family forces short \(\mathcal B_{W,\alpha}\) lists. Keep exact \(\Sigma\) in signed cancellation; the mod-\(p\) slice bound is only a local incidence cut.
5. If the label-support or height transfer fails, search for a true four-distinct root set with \(\gg n^{1+\delta}\) records in one exact nonzero carry cell, retaining all endpoints and primitive \(p\)-unit conditions. The current interval/geometric/subgroup tests are not a counterexample. In parallel, test whether the two pinned resultants along (B03.5) force a common A03 degree-\(d\) tracker; use the at-most-nine-row theorem only after common-tracker extraction is proved.
Do not claim B03 complete. Continue from this list-bound/reciprocal-switch reduction, not from the fixed-\(\alpha\) case already treated in the shared note.
