# C04 checkpoint 69 — same-gap two-source relative physical labels have constant fibres; only signed reflection can be thick

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED same-gap part of the synchronized CRT two-port relative-label theorem. Scalar eighth remains OPEN at the unequal-gap source-pair case.

The new CRT bridge supplies a polynomial root-private synchronized book and
\[
\Omega(K^4)
\]
clean common-boundary four-edge words.  After refining a fixed outer record / boundary bucket by the finite companion-role choice, the two centers may be compared on the **same physical target chord** in each port.

For one port the required map is therefore the genuine two-source relative physical label
\[
d\longmapsto
\left(
\Delta\zeta(d),
\frac{\theta(c_2,d)}{\theta(c_1,d)}
\right),
\tag{1}
\]
where \(\zeta\) is the actual B04 edge voltage already present in C08's joint \((H,\nu)\) collision and
\(\theta=\lambda/\mu\) is the actual B09 quotient phase.

This checkpoint proves (1) has absolute bounded residue fibres whenever the two source chords have the same oriented gap, on the canonical doubly signed-root-injective \(q\)-support.

The only positive-dimensional obstruction is
\[
c_2=(-y_1,-x_1),
\]
the signed reflection of the first source chord.  That obstruction is excluded by the existing global signed-root injectivity of the \(q\)-support used by the CRT heavy strip.

No new projector, character or score coordinate is introduced.

---

## 1. Midpoint-gap coordinates

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
over a good odd prime field.

Write two source chords with the **same nonzero oriented gap**
\[
c_i=
\left(
m_i+\frac j2,\,
m_i-\frac j2
\right),
\qquad
i=1,2,
\qquad
j\ne0.
\tag{2}
\]

Their cubic scores are
\[
\boxed{
G_i
=
P(c_i^+)-P(c_i^-)
=
j\left(
3m_i^2+\frac{j^2}{4}+\kappa
\right).
}
\tag{3}
\]

Write the target chord
\[
d=
\left(
u+\frac r2,\,
u-\frac r2
\right),
\qquad
r\ne0.
\tag{4}
\]

The live B04 chart also has
\[
r\ne j.
\tag{5}
\]

For one source the first B04 voltage is
\[
\zeta_i(d)
=
\frac{(G_i-G(d))\,r}{j-r}.
\tag{6}
\]

Subtract the two sources:
\[
\boxed{
\Delta\zeta(d)
=
\zeta_1(d)-\zeta_2(d)
=
\frac{r(G_1-G_2)}{j-r}.
}
\tag{7}
\]

Crucially, the target midpoint \(u\) disappears.

---

## 2. Equal source score is exactly the signed-reflection lane

From (3),
\[
\boxed{
G_1-G_2
=
3j(m_1-m_2)(m_1+m_2).
}
\tag{8}
\]

Assume the source chords are distinct.  Since their gaps agree, this means
\[
m_1\ne m_2.
\]

Therefore
\[
G_1=G_2
\quad\Longleftrightarrow\quad
m_2=-m_1.
\tag{9}
\]

But then
\[
\begin{aligned}
c_2
&=
\left(
-m_1+\frac j2,\,
-m_1-\frac j2
\right)\\
&=
\left(
-\left(m_1-\frac j2\right),\,
-\left(m_1+\frac j2\right)
\right)\\
&=
\boxed{(-y_1,-x_1)}.
\end{aligned}
\tag{10}
\]

So the only distinct same-gap equal-score pair is the exact signed reflection.

On this lane (7) is identically zero, and numerical stress tests correctly show that a fixed phase-ratio fibre can be root-scale.  Thus the reflection is a real obstruction in the ambient finite field; it must be excluded by physical provenance, not by a false algebraic fibre claim.

---

## 3. The canonical CRT support excludes signed reflection

The synchronized heavy strip is built on the doubly clean \(q\)-support from
\[
\texttt{support-bank-equalized-global-root-injective-two-prime-supply.md}.
\]

For that support the **signed raw root is globally injective**:
no two distinct selected physical roots have residue classes equal up to sign.

The reflected chord (10) would require the second center to contain the two selected roots
\[
-y_1,\qquad -x_1
\]
while the first center contains
\[
x_1,\qquad y_1.
\]

Since the two center records in the root-private CRT book are distinct and physically disjoint, these cannot be the same physical root slots.  Signed-root injectivity therefore forbids (10).

Hence on the actual canonical heavy book,
\[
\boxed{G_1\ne G_2}
\tag{11}
\]
for every distinct same-gap source pair.

---

## 4. Prescribed relative voltage fixes the target gap

Let
\[
H=\Delta\zeta(d).
\]

By (7),
\[
H(j-r)=r(G_1-G_2).
\]

Thus
\[
\boxed{
r=
\frac{Hj}{H+G_1-G_2}.
}
\tag{12}
\]

If the denominator in (12) vanished, the original equation would force
\[
Hj=0.
\]
Since \(j\ne0\), this gives \(H=0\), and then also \(G_1-G_2=0\), contradicting (11).

Therefore every live prescribed \(H\) determines **one** target gap \(r\).

A live target has \(r\ne0,j\), so after fixing \(H\) the only remaining target variable is the midpoint \(u\).

---

## 5. Exact quotient-phase formula

On the clean B09 chart, in midpoint-gap coordinates the physical quotient phase may be written
\[
\theta(m,j;u,r)=\frac{N_m(u)}{D_m(u)},
\tag{13}
\]
where
\[
\begin{aligned}
N_m(u)
={}&
(-j-2m+r+2u)\\
&\times
(-j^2r+4j\kappa+jr^2+12ju^2-4\kappa r-12m^2r)\\
&\times
(j^2+4jm+jr+2ju+4\kappa+4m^2+2mr+4mu+r^2+4ru+4u^2),
\end{aligned}
\tag{14}
\]
and
\[
\begin{aligned}
D_m(u)
={}&
2j(j^2+4\kappa+12m^2)\\
&\times
(-j^3-4j\kappa+4jm^2-8jmu-8ju^2
+4\kappa r+8m^2r+8mru+r^3-4ru^2).
\end{aligned}
\tag{15}
\]

Thus
\[
\deg_u N_m=5,
\qquad
\deg_u D_m\le2.
\tag{16}
\]

For a prescribed nonzero phase ratio
\[
R=
\frac{\theta(m_2,j;u,r)}
     {\theta(m_1,j;u,r)},
\tag{17}
\]
after clearing denominators the target midpoint satisfies one polynomial equation of degree at most \(7\), **unless** the rational function in (17) is constant.

So it remains only to rule out constant ratio.

---

## 6. Generic target gap: the first Laurent coefficient separates the sources

Assume
\[
r\ne -2j.
\tag{18}
\]

At \(u=\infty\), factor out the leading term of \(\theta\):
\[
\theta(m,j;u,r)
=
L_m u^3
\left(
1+\frac{c_1(m)}u+O(u^{-2})
\right),
\tag{19}
\]
where exact division of (14)--(15) gives
\[
\boxed{
c_1(m)
=
\frac{
-4jm+6jr+4mr+3r^2
}{
2(2j+r)
}.
}
\tag{20}
\]

Hence
\[
\boxed{
c_1(m_2)-c_1(m_1)
=
\frac{
2(r-j)(m_2-m_1)
}{
2j+r
}.
}
\tag{21}
\]

Every factor on the right is nonzero:

- \(m_2\ne m_1\) because the sources are distinct;
- \(r\ne j\) is the live B04 denominator condition;
- \(2j+r\ne0\) by (18).

Therefore the quotient (17) has a nonzero \(u^{-1}\) term and cannot be constant.

So for
\[
r\ne -2j
\]
every prescribed \(R\) leaves only
\[
O_P(1)
\]
target midpoints.

---

## 7. Exceptional target gap \(r=-2j\)

Now put
\[
r=-2j.
\tag{22}
\]

The quadratic coefficient of \(D_m\) vanishes.

### 7.1 One source midpoint zero

If
\[
m=0,
\]
then the linear coefficient of \(D_m\) also vanishes, while \(N_m\) still has degree five on the live chart.

Thus a source with \(m=0\) has a different pole order at \(u=\infty\) from a source with \(m\ne0\).  Their phase ratio cannot be constant.

If both midpoints vanish, the two same-gap source chords are identical, excluded.

So only
\[
m_1m_2\ne0
\tag{23}
\]
needs analysis.

### 7.2 First two Laurent coefficients

For \(m\ne0\),
\[
\theta(m,j;u,-2j)
=
\widetilde L_m u^4
\left(
1+\frac{\widetilde c_1(m)}u
+\frac{\widetilde c_2(m)}{u^2}
+O(u^{-3})
\right).
\tag{24}
\]

Exact polynomial division gives
\[
\boxed{
\widetilde c_1(m)
=
-\frac{
3j^2+24jm+4\kappa+4m^2
}{
8m
}.
}
\tag{25}
\]

For distinct \(m_1,m_2\),
\[
\boxed{
\widetilde c_1(m_2)-\widetilde c_1(m_1)
=
-\frac{
(m_1-m_2)
(3j^2+4\kappa-4m_1m_2)
}{
8m_1m_2
}.
}
\tag{26}
\]

Therefore a constant quotient would force
\[
\boxed{
4m_1m_2=3j^2+4\kappa.
}
\tag{27}
\]

The second coefficient is
\[
\widetilde c_2(m)
=
\frac{
\begin{aligned}
&9j^4+72j^3m+24j^2\kappa+248j^2m^2\\
&\quad+96j\kappa m+96jm^3+16\kappa^2
+160\kappa m^2+144m^4
\end{aligned}
}{
64m^2
}.
\tag{28}
\]

Substituting (27), its difference factors exactly as
\[
\boxed{
\widetilde c_2(m_2)-\widetilde c_2(m_1)
=
-2(m_1-m_2)(m_1+m_2).
}
\tag{29}
\]

Since \(m_1\ne m_2\), a constant quotient forces
\[
m_2=-m_1.
\tag{30}
\]

But (30) is precisely the signed-reflection lane (10), already excluded on the canonical CRT support.

Hence the quotient phase is nonconstant also at the exceptional target gap.

---

## 8. Same-gap relative fibre theorem

Combine Sections 3--7.

Let \(c_1,c_2\) be two distinct physical source chords occurring in the canonical root-private CRT heavy book, with the same oriented gap.

For every prescribed live pair
\[
(H,R)
\in
\mathbf F_q\times\mathbf F_q^\times,
\]
the system
\[
\Delta\zeta(d)=H,
\qquad
\frac{\theta(c_2,d)}{\theta(c_1,d)}=R
\tag{31}
\]
has only
\[
\boxed{O_P(1)}
\]
target chord residues.

Restoring exact physical provenance costs only
\[
M^{o(1)}.
\]

So
\[
\boxed{
\text{same source gap}
+
\text{canonical signed-root clean support}
\Longrightarrow
M^{o(1)}
\text{ two-source relative-label fibre}.
}
\tag{32}
\]

---

## 9. Relation to the complete CRT reservoir

Fix two centers \(r,r'\) in the synchronized book and one outer record \(s\).

For one port, after refining by the finite target-companion role, both centers use the same target chord selected from \(s\).  Their contribution to the word's relative label is exactly of the form (31).

Therefore every port whose two center source chords have equal gap is now paid at constant fibre.

The remaining unresolved C04 source-pair geometry is strictly
\[
\boxed{j_1\ne j_2.}
\]

If the unequal-gap version of (32) also holds (outside a paid bounded-degree source locus), then for one fixed center pair and prescribed total word label:

1. choose the first outer record \(s\) in \(K\) ways;
2. its first-port relative label determines the required second-port relative label;
3. the second-port theorem leaves only \(M^{o(1)}\) choices for the second outer record \(u\).

This gives
\[
K^{1+o(1)}
\]
outer pairs per center pair, hence
\[
K^{3+o(1)}
\]
words in one \((H,\nu)\) cell versus total
\[
\Omega(K^4).
\]

That is the desired \(K^{-1+o(1)}\) spectral delocalization on the heavy strip.

No scalar closure is claimed until the unequal-gap source pair is resolved and the finite companion-role refinement is inserted into the weighted reservoir ledger.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
