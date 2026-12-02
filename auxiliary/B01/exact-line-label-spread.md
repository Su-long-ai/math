# B01 — exact line-label spread and high-height depth-one stress test

**Status.** The existing exact-line estimate gives a proved necessary spread in the three labels \((k,m,U)\). Two A08 constructions now test both ways that this spread can occur: one low-height direction with a fixed first lift and a varying second lift, and one genuinely high-height direction family with both lifts fixed. The unrestricted scalar eighth remains **OPEN**.

## 1. Live target and source reconciliation

The current maximal-band target is still one genuine \((p,t)\) cell with a fixed primitive determinant, a common lifted-root shift, and a superlinear family of fully rainbow physical cycles. A05's latest branch has also proved target-scale local fibres for every fixed affine-center bucket; the unresolved part is aggregation over the many centers with A02's exact-shift energy, not another local curve bound.

B01 remains narrower: understand the primitive gap lattice and exact lifts on actual roots. The low-height union bound and fixed-line curve cut are existing inputs from the shared two-switch note. The contribution below is their sharp label-spread consequence plus an exact high-height regression.

## 2. Two exact lift coordinates

For a genuine first-prime record, write
\[
 j=x-y,\qquad j'=z-w,
\]
\[
 q=P[x,y],\qquad q'=P[z,w],\qquad t=jq-j'q',
\]
where for a cubic \(P(X)=aX^3+bX^2+cX+d\),
\[
 P[u,v]=a(u^2+uv+v^2)+b(u+v)+c.
\]
On the cleaned cell, \(p\mid t\), \(p\nmid jj'\), and \(jq\equiv j'q'\not\equiv0\pmod p\). Put
\[
 \alpha\equiv j(j')^{-1}\pmod p.
\]
Choose a primitive lattice vector \((k,m)\) with
\[
 k\alpha\equiv m\pmod p.
\]
Then both exact lifts are integers:
\[
 kj-mj'=pU,\qquad kq'-mq=pV.
\]
They obey the exact identity
\[
\boxed{\quad kt=p(Uq-j'V).\quad} \tag{1}
\]
Indeed, substitute \(kj=mj'+pU\) and \(kq'=mq+pV\) into \(k(jq-j'q')\).

The three line labels for B01 are \((k,m,U)\); \(V\) is the second cofactor lift coupled to them by (1). This distinction matters: the two A08 tests below show that either lift can remain fixed while the other labels vary.

## 3. Exact-line fibre bound implies necessary three-label spread

The shared fixed-level curve cut gives, uniformly for polynomial-height primitive \((k,m)\) with \(p\nmid km\),
\[
\boxed{
\#\{(x,y,z,w):t\text{ fixed},\ kj-mj'=pU\}
       \ll_{P,\varepsilon} M^\varepsilon n.} \tag{2}
\]
This is a bound for one **exact line**, with \(U\) fixed, not for all lifts of a direction.

For completeness, the divisor mechanism is as follows. From the line equation,
\[
 y=x-\frac{mj'+pU}{k}.
\]
The exact scalar equation says
\[
 P(x)-P(y)-t=P(z)-P(w)=j' q',
\]
so, after clearing the fixed denominator, \(j'\) divides the constant term in \(j'\) of
\[
 k^3\left(P(x)-P\left(x-\frac{mj'+pU}{k}\right)-t\right),
\]
namely
\[
 k^3\left(P(x)-P\left(x-\frac{pU}{k}\right)-t\right).
\]
For \(U=0\) this is the nonzero constant \(-k^3t\); for \(U\ne0\) it is a nonconstant quadratic polynomial in \(x\), with at most two exceptional roots. For every nonexceptional actual anchor \(x\), divisor completion gives \(M^{o(1)}\) possibilities, and the nonzero complementary score completes the remaining pair. The at most two exceptional anchors cost \(M^{o(1)}n\) in total. This is the existing shared line lemma, not a new arbitrary-height incidence theorem.

Now assign every record in a selected sector to one chosen primitive vector and its exact lift. If \(\mathcal L\) is the set of distinct triples \((k,m,U)\), (2) gives
\[
 |\mathcal R|\ll M^\varepsilon n|\mathcal L|.
\]
At critical height \(M=n^{2+o(1)}\), a sector with
\[
 |\mathcal R|\ge n^{1+\sigma-o(1)}
\]
therefore requires
\[
\boxed{|\mathcal L|\ge n^{\sigma-o(1)}.} \tag{3}
\]
If there are \(D\) distinct directions \((k,m)\) and \(U_0\) distinct integer first-lift values, then \(D U_0\ge |\mathcal L|\), so at least one of these two projections has size \(\ge n^{\sigma/2-o(1)}\). If the cofactor phase \(\lambda=\Omega/g\) is fixed, the Jacobi identity leaves at most two gap ratios \(\alpha\), hence at most two chosen directions; in that phase class (3) forces at least \(n^{\sigma-o(1)}\) distinct first lifts \(U\).

There is a useful global dichotomy. Let D_phase be the number of distinct cofactor phases among the selected directions. Since lambda = alpha - alpha^(-1) has fibres of size at most two, D_phase >= D/2. Hence
    max(D_phase, U_count) >= n^(sigma/2-o(1)).
Either the phase set is large enough to feed A01's cofactor-chirp/cycle-trace route, or the exact first-lift set is large enough that its integer Fourier variable must be retained. This is a route-selection dichotomy, not yet an estimate for either open endpoint.

This is the precise necessary spread available from the current per-line input. It does not yet exploit cycle overlaps and is not a saving by itself.

### Fixed-alpha true-root list formulation

The shared two-switch conic theorem supplies the prescribed true-root fallback at arbitrary height. Fix \(\alpha\ne0,1\), anchor the actual root \(w\), and put \(r=z-w\). For each record with first lift \(u\),
\[
 x-y=\alpha r+pu,
 \qquad y-w=(x-w-pu)-\alpha r.
\]
Thus every actual pair \((x,u)\) gives one affine rational forecast for \(y-w\) as a function of the true radius \(r\). Define the anchor list
\[
 \mathcal L_w(\alpha)=\{x-w-pu:\ (x,y,z,w)\text{ is an actual record in the fixed-}\alpha\text{ slice}\}.
\]
The proved arbitrary-moving-forecast estimate gives
\[
 |\mathcal R_\alpha|\ll M^\varepsilon B
 \left(n+\sum_{w:D_\alpha(w)\ne0}|\mathcal L_w(\alpha)|\right),
 \qquad B=1+M/p=n^{o(1)}.
\]
The at most two anchors with \(D_\alpha(w)=0\) are paid separately; the identically split cube-root case already has a whole-slope \(O(M^\varepsilon nB)\) bound. Consequently a fixed-\(\alpha\) superlinear slice requires total actual anchor-list size at least \(n^{1+\sigma-o(1)}\). This is exactly where a charged true-root cover must act: prove that the lists have subcritical total cost, or show that their repeated intercepts can be charged across a second physical anchor. Merely counting ambient residue classes is not enough.

This list estimate is an existing input from the shared two-switch note, not a new theorem of this checkpoint. The new line-label statement (3) is complementary: it also applies when \(\alpha\) varies and records are partitioned by their exact primitive line labels.

## 4. Two complementary A08 boundary families

### 4.1 Affine low-height family: one exact line, many records

For the A08.17 taxicab line, the physical gaps are
\[
 j_r=p(x_0-y_0)+211r,\qquad
 j'_r=p(z_0-w_0)+r.
\]
Thus the primitive vector \((k,m)=(1,211)\) has the same exact first lift
\[
 U=\frac{j_r-211j'_r}{p}=-16103880
\]
for every parameter. The second lift varies:
\[
 V_r=\frac{q'_r-211q_r}{p}
=-48810860280(918120p+37r).
\]
After the common-gcd and borrow selections, the published family retains \(n^{1-o(1)}\) records on this one exact line. This shows that the \(M^{o(1)}n\) per-line exponent in (2) cannot be improved to a sublinear bound. Its direction has fixed height 211, so it is **not** a high-height asymptotic counterexample.

The finite regression at \(p=10007\) independently enumerates all exact-level four-root records on the selected root set: 352 records on 88 disjoint four-root packets. The common \((g_0,h_0,\eta)=(1,1,0)\), \(\alpha=211\) subfamily has 16 records, all with the same \((k,m,U)=(1,211,-16103880)\), but 16 distinct second lifts, row colors, and integer \(\Omega\). The anchored dyadic gap cover has 16 occupied windows and overlap one; it does not compress the linear mass.

### 4.2 Quadratic depth-one family: high direction, both lifts fixed

Use the A08.20 non-affine family with \(b=400\),
\[
 p=3b^2-3b+1=478801,
\]
which is prime, and
\[
\begin{aligned}
 x_b(u)&=2u^2+4bu+4u+7b+1,\\
 y_b(u)&=2u^2+4bu+3u+5b,\\
 z_b(u)&=2u^2+4bu+5u+7b+2,\\
 w_b(u)&=2u^2+4bu+4u+5b+2.
\end{aligned}
\]
The exact level is
\[
 x_b(u)^3-y_b(u)^3-z_b(u)^3+w_b(u)^3=p.
\]
Remove the unique exceptional parameter \(u=398\), where
\(1+3(2u+3)^2\equiv0\pmod p\), and greedily thin collisions of all four cube-score residues and the designated row residue. The deterministic minimum-current-degree selection retains 392 parameters. The resulting set has
\[
 n=1568,\qquad M=955205,\qquad M/n^2=0.38851202949\ldots.
\]
All physical cube-score residues and designated row residues are injective. The full A08 audit gives 1560 four-distinct witnesses on the exact level \(t=p\), row sizes at most 17, and \(g=h=1\), primitive determinant \(D=p\), with all four primitive entries \(p\)-units.

For the designated orientation, put \(\rho=u+2b\). Then
\[
 j=x-y=\rho+1,\qquad j'=z-w=\rho.
\]
Consequently
\[
 \alpha\equiv(\rho+1)\rho^{-1}\pmod p,
 \qquad (k,m)=(\rho,\rho+1)
\]
is a primitive lattice vector with
\[
\boxed{U=\frac{\rho j-(\rho+1)j'}p=0.}
\]
The second lift is fixed as well:
\[
\boxed{V=\frac{\rho q'-(\rho+1)q}{p}=-1.}
\]
This follows immediately from (1), since \(t=p\) and \(j'=\rho\). Thus 392 distinct high-height directions coexist with the **same** lift pair \((U,V)=(0,-1)\).

These directions really are high. If another primitive vector \((k',m')\) satisfies \(k'\alpha\equiv m'\pmod p\), then
\[
 p\mid k'(\rho+1)-m'\rho.
\]
Writing \(H=\max(|k'|,|m'|)\), if \(H<p/(2\rho+1)\), then
\[
 |k'(\rho+1)-m'\rho|\le H(2\rho+1)<p,
\]
so the integer must be zero. Since \((\rho,\rho+1)=1\), primitivity then forces
\((k',m')=\pm(\rho,\rho+1)\), whose height is \(\rho+1>p/(2\rho+1)\), a contradiction. Hence
\[
 \boxed{\frac{p}{2\rho+1}\le H_{\min}(\alpha)\le\rho+1.}
\]
For \(2b+1\le\rho\le3b\) and \(p=3b^2-3b+1\), both bounds are constant multiples of \(b\asymp\sqrt p\). This is a genuine critical-height high-projective-height test, not merely a large unreduced representative.

The 392 designated anchors \(x_b(u)\) are distinct. A charged cover by the anchor and the two signed-gap windows therefore has 392 occupied windows and maximum overlap one. It has no subcritical total cost. The family is still only linear, not superlinear, so it does not refute the target theorem.

## 5. What the two tests establish

The two constructions are complementary:

- A08.17: one fixed low-height direction and one fixed first lift can carry \(n^{1-o(1)}\) records, while the second lift varies.
- A08.20: at genuinely high projective height, both exact lifts can be fixed while the direction varies through \(\asymp n\) values.

Therefore neither lift coordinate alone is forced to spread at the linear scale. The strongest unconditional consequence of the existing line estimate is the **joint** spread (3) in \((k,m,U)\), with the phase-or-lift dichotomy above. A superlinear family must use at least \(n^{\sigma-o(1)}\) exact-line labels, but it may realize this through direction/phase spread, lift spread, or both. The A08.20 family also shows why an argument that only counts possible lift pairs \((U,V)\) cannot close the high-height branch.

## 6. Next active subclaim

The remaining question is not whether one line or one lift pair can carry linear mass; both behaviors are now tested. It is whether the **superlinear fully-rainbow physical-cycle family** forces a subcritical charged cover when the line labels vary from edge to edge.

Next attack: split the cycle-rich family at the phase-or-lift dichotomy. On the phase-rich side, feed the exact direction classes into A01's cofactor-chirp estimate; on the lift-rich side, retain the integer first-lift Fourier variable rather than evaluating at zero frequency. In either side, pin a physical anchor shared by two consecutive cycle records, retain both exact lift pairs \((U,V)\), and bound the joint list of true endpoint windows before summing over anchors. The overlap charge must count actual records, not ambient intervals. The A08.17 matching and A08.20 high-height family are mandatory regressions: neither may acquire a false saving. No high-height theorem or scalar-eighth closure is claimed here.

## Sources pinned

- B01 task packet: auxiliary/2026-12-02/B01.md, SHA 79b572244769f80cd62b83c307cbf09888d1a11e.
- Shared two-switch/conic input: notes/support-two-switch-conic.md, SHA 9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776.
- Main integrator synthesis: main SHA e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d.
- A01 current branch head: 7f497bbaddd890b7a6c35c2dc976d37006a74b2f; cofactor-chirp note SHA 356db83011e0ade2b4a2887c519f10521805b4a8.
- A02 current branch head: 675a4f60d95084f82d360a38c62d157661621e5c; hybrid exact-shift checkpoint SHA f396d0d46a1bce9dc5fc73e346b6f361d786cbdc.
- A05 current branch head: 1bd2c3dd46d22f9faf03736f6622535a50b45d83.
- A08 affine line note SHA e1af866c34f62a61d1d8f0ab2079d6847c467f06.
- A08 depth-one quadratic conic note SHA 5eb99a39f063e0b0da21e57f98bf4ba5711376a4.
- Exact regression: auxiliary/B01/b01_exact_line_label_spread_checks.py.