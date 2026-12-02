# B08 checkpoint 10 — a common-selector low-low affine matching is still linear

**Status: proved growing negative control; it is not a superlinear counterexample.** This refines the A08.17 sharpness example by pigeonholing to one exact primitive determinant \(T\) and one exact lifted shift \(\eta\). It shows that those selectors, even together with two nonzero injective first-prime row colors, do not by themselves force either switch height to grow.

The standard-library finite regression is \`a08_low_low_common_selector_control.py\`. The underlying exact affine family and its critical-height extraction are already proved in A08.17:
\`research/a08-counterexample-lab/notes/a08-critical-height-affine-taxicab-obstruction.md\`.

## 1. The exact affine fixed-level family

Let
\[
F(x,y,z,w)=x^3-y^3-z^3+w^3,
\]
\[
V=(289,78,2809,2808),\qquad
A_0=(5661696,10893168,54336,2808),
\]
and
\[
C_0=F(A_0)=-1111111014653925143040\ne0.
\]
The direction has
\[
289^3+2808^3=78^3+2809^3,
\]
and the two polar identities from A08.17 imply
\[
F(A_0+rV)=C_0
\]
for every integer \(r\). For any prime \(p\), put
\[
X_r=pA_0+rV.
\]
Homogeneity gives the exact nonzero level
\[
\boxed{F(X_r)=t=p^3C_0.}
\]

Outside the finite exceptional prime set from A08.17, all local first-prime units are nonzero. Choose \(p\equiv2\pmod3\), so the cube map on \(\mathbb F_p\) is bijective. The root-residue conflict graph on \(1\le r\le\lfloor\sqrt p\rfloor\) has degree at most 16; a greedy independent set supplies
\[
K\gg\sqrt p
\]
parameters with pairwise disjoint four-root residue sets. Hence all \(4K\) actual integer roots are distinct, and the records form a physical matching.

## 2. Both switch ratios are fixed low-height constants

For \(X_r=(x_r,y_r,z_r,w_r)\), the exact gap formulas are
\[
\begin{aligned}
x_r-y_r&=p(x_0-y_0)+211r,\\
z_r-w_r&=p(z_0-w_0)+r,\\
x_r-z_r&=p(x_0-z_0)-2520r,\\
y_r-w_r&=p(y_0-w_0)-2730r.
\end{aligned}
\]
Thus the two projective switches are
\[
\alpha_r=\frac{x_r-y_r}{z_r-w_r}\equiv211\pmod p,
\]
\[
\beta_r=\frac{x_r-z_r}{y_r-w_r}
\equiv\frac{2520}{2730}
=\frac{12}{13}\pmod p.
\]
For every sufficiently large admissible \(p\),
\[
H_p(\alpha_r)\le211,\qquad H_p(\beta_r)\le13.
\]
Both heights are bounded independently of \(p\). The two first-prime row colors are nevertheless nonzero and injective in \(r\):
\[
g_r\equiv r^3(289^3-78^3)\pmod p,
\]
\[
g'_r\equiv r^3(289^3-2809^3)\pmod p.
\]
The coefficients are nonzero outside a finite exceptional set, and \(r\mapsto r^3\) is injective because \(p\equiv2\pmod3\).

This is therefore a genuine two-switch low-low family with distinct physical roots and distinct rows, not a zero-gap or repeated-row degeneracy.

## 3. Pigeonhole to one exact \(T\) and one common lifted shift

For every record, let
\[
g_0=\gcd(x_r+w_r,y_r+z_r),\qquad
h_0=\gcd(x_r^2-x_rw_r+w_r^2,\ y_r^2-y_rz_r+z_r^2).
\]
A07's exact primitive determinant identity gives
\[
g_0h_0\mid t=p^3C_0.
\]
The entries are \(p\)-units, so \(p\nmid g_0h_0\), whence
\[
g_0h_0\mid C_0.
\]
There are only finitely many possible ordered pairs \((g_0,h_0)\), with a bound depending only on the fixed integer \(C_0\), not on \(p\).

The exact borrow \(\eta\) has only three possible values \(-1,0,1\). Pigeonholing the \(K\gg\sqrt p\) records therefore leaves
\[
K'\gg_{C_0}\sqrt p
\]
records with one common \((g_0,h_0,\eta)\). They have the same exact primitive determinant
\[
\boxed{T=\frac{t}{g_0h_0}=\frac{p^3C_0}{g_0h_0},\qquad p\mid T,}
\]
and the same exact lifted shift
\[
\boxed{(p\eta,K_t-\eta),\qquad K_t=t/p.}
\]
The two row colors remain injective on this subfamily.

With \(n=4K'\), the A08.17 height calculation gives
\[
M\asymp p\asymp n^2,\qquad R_p(t)\gg n.
\]
So the common-selector low-low branch has linear active-row support at the actual critical ambient scale.

## 4. Finite exact regression at \(p=10007\)

The committed script reproduces the greedy residue-disjoint extraction:
- \(p=10007\), \(p\equiv2\pmod3\);
- 88 parameters before the \((g_0,h_0,\eta)\) pigeonhole;
- 48 occupied selector buckets;
- the largest bucket has 14 records, with
  \[
  (g_0,h_0,\eta)=(1,37,0),
  \]
  and
  \[
  T=-30093134635108135273963259266560.
  \]
- all 14 records have four-root supports pairwise disjoint, so the common-selector subfamily has 56 distinct physical roots;
- both first-prime row colors are injective on the 14 records;
- the two projective heights are \(H_p(211/1)=90\) and \(H_p(12/13)=13\), both bounded independently of \(p\).

The finite sample is a regression only; the growing \(\gg\sqrt p\) common-selector subfamily follows from the fixed divisor-pair count and the three-valued borrow pigeonhole above.

## 5. What this rules out, and what it leaves

This family proves that none of the following alone can force power-high switches:
- one exact \((p,t)\);
- one exact primitive determinant \(T\);
- one common lifted-root shift \(\eta\);
- two nonzero, separately injective first-prime row colors;
- pairwise disjoint physical four-root supports;
- critical scale \(M\asymp p\asymp n^2\).

The family has only \(R_p(t)\asymp n\) rows and is a matching. It does **not** contradict A05's superlinear maximal-band alternative \(R_p(t)\ge n^{1+\gamma-o(1)}\). Instead it identifies the remaining distinction: the low-height theorem is sharp at \(O(n)\) for one affine direction, while the A05 bad cell has a superlinear number of rows. Any stronger low-height saving must exploit the number and arithmetic interaction of distinct low-height directions in a superlinear common-selector cell, not merely improve the per-line fibre bound.

This is the matching-side regression paired with:
- checkpoint 08's finite \(\sqrt p/4\) high-high \(C_{10}\);
- checkpoint 09's asymptotic power-high superlinear cycle packing.

### Next active subclaim

Classify the low-height affine-line components that can occur in one exact \((p,t,T,\eta)\) cell. A08.17 gives the necessary square-product and tangent-generator cube-class gates for a rational line; A08.19 classifies synchronous constant levels for its explicit direction. The remaining question is whether a superlinear number of distinct admissible line directions can coexist in one heavy exact cell, or whether the global rational-point/primitive-determinant constraints force their total contribution to be \(n^{1+o(1)}\).

No primary A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.
