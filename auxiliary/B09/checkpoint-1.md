# B09 checkpoint 1 — modular conic theorem audit and a sharp uncolored obstruction

Date: 2026-12-02  
Owner: B09 / anchored conic incidence  
Target branch: research/aux-b09-anchored-conic-incidence  
Status: two primary theorem families audited; Cartesian lift and two-anchor pairing tested; a sharp modular obstruction constructed. The first-prime/exact-row restriction remains open.

## 1. Scope and source pins

This checkpoint follows the current main conic normal form in `notes/support-two-switch-conic.md` (main commit `792af678b1bfa5c2c870be0521b5771879d0af8f`). It does not replace the A09 weighted cross-code work or the A01/A03 energy work.

Primary external sources:

1. Ali Mohammadi, Thang Pham, Audie Warren, *A Point-Conic Incidence Bound and Applications over F_p*, arXiv:2111.04072; final publication in European Journal of Combinatorics, DOI: https://doi.org/10.1016/j.ejc.2022.103596. Relevant statements: Theorems 1.1–1.5, especially 1.1, 1.2, 1.3, 1.4 and 1.5.
2. Misha Rudnev and James Wheeler, *On incidence bounds with Möbius hyperbolae in positive characteristic*, arXiv:2104.10534. Relevant statements: Theorems 1.1, 1.3 and 3.2, plus the explicit discussion of the 45-degree rotation obstruction in the introduction.
3. Stevens–de Zeeuw Cartesian-product point-line incidence is used only as a comparison for the two-anchor line family; it is not asserted to close the current count.

The source PDFs/pages were checked against theorem statements, not merely abstracts.

## 2. Exact modular conic normal form

Let
\[
P(T)=aT^3+bT^2+cT+d,\qquad a\ne0,\qquad p>3.
\]
Depress the cubic by
\[
X=T+\frac{b}{3a},\qquad K=\frac{3ac-b^2}{3a^2}.
\]
Up to an additive constant and the nonzero scalar \(a\), the score is \(X^3+KX\).

For a physical quadruple \((x,y,z,w)\), write the depressed residues as \((X,Y,Z,W)\), put
\[
r=Z-W,\qquad \alpha=\frac{X-Y}{Z-W},
\]
and assume the nonzero-gap conditions \(r\ne0\), \(X-Y\ne0\). The modular score equality is equivalent to
\[
3\alpha\left(Y+\frac{\alpha r}{2}\right)^2
=\left(1-\frac{\alpha^3}{4}\right)r^2+3Wr+3W^2+(1-\alpha)K.
\]
Equivalently, the point \((Z,Y)\) lies on the conic \(C_{W,\alpha}\) given by
\[
G_{Z,Y}(W,\alpha):=
\alpha^3(Z-W)^2+3\alpha^2Y(Z-W)
+\alpha(3Y^2+K)-(Z^2+W^2+ZW+K)=0.
\]
Expanded in the physical point coordinates:
\[
\begin{aligned}
G_{Z,Y}(W,\alpha)
={}&(\alpha^3-1)Z^2+3\alpha^2ZY+3\alpha Y^2\\
&-(2\alpha^3+1)WZ-3\alpha^2WY\\
&+(\alpha^3-1)W^2+(\alpha-1)K.
\end{aligned}
\]

The map \((W,\alpha)\mapsto C_{W,\alpha}\) is injective on \(\alpha\ne0\): the \(Y^2\) coefficient recovers \(\alpha\), and the \(WY\) coefficient then recovers \(W\).

The quadratic homogeneous part in \((Z,Y)\) is
\[
Q_\alpha(Z,Y)=(\alpha^3-1)Z^2+3\alpha^2ZY+3\alpha Y^2.
\]
Its binary discriminant is
\[
\Delta_\alpha=3\alpha(4-\alpha^3).
\]
Thus the asymptotic directions vary with \(\alpha\); there is no single coordinate change that turns the full varying-\(\alpha\) family into one fixed Möbius-hyperbola family.

The projective conic matrix has determinant
\[
\det M_{W,\alpha}
=\frac{3\alpha(\alpha-1)}4
\left[K(\alpha^3-4)-3W^2(\alpha^2+\alpha+1)\right].
\]
After the already-excluded \(\alpha=0,1\) fibres, write
\[
D_\alpha(W)=K(\alpha^3-4)-3W^2(\alpha^2+\alpha+1).
\]
The conic is nonsingular, hence geometrically irreducible, exactly when \(D_\alpha(W)\ne0\). The identically singular case is \(K=0\) and \(\alpha^2+\alpha+1=0\), which is the known split branch.

### Interface with the shared support-ratio note §3

The shared note already proves a stronger *fixed-slope rational-chart* statement: when its \(D_\alpha(w)\ne0\), the conic has no rational branch over the physical radius \(r=z-w\); any independently supplied bounded-degree rational prediction list of size \(J_w\) meets it in \(O_{d_0}(J_w)\) radii, and the identically split fibre \(K=0,\ \alpha^2+\alpha+1=0\) is paid separately by \(O(M^\epsilon nB)\). This is the existing formula (4), not a B09 claim.

The determinant factor above is consistent with that note: its \(D_\alpha(w)\) is \((\alpha-1)\) times the negative of the bracket \(D_\alpha(W)\) used here. B09 is testing whether an external incidence theorem controls the remaining arbitrary sparse points on the nonsplit/irrational branch without assuming a rational tracker. The sharp construction below shows that no *uncolored* theorem can give a power saving at the full \(n^3\) modular scale.

A09's external theorem work is not repeated: checkpoint 1 already audits the sparse-moduli large-sieve attachment, and checkpoint 2 already applies the weighted finite-field dot-product theorem to the resultant rectangle kernel. The present obstruction is specifically the anchored conic family and its first-prime/exact-row information.

## 3. Mohammadi–Pham–Warren exponent ledger

Set \(n=|A|\), \(p\asymp n^2\), and take the natural physical point set
\[
\mathcal P=A_p\times A_p,\qquad |\mathcal P|=n^2.
\]
The full anchored family has at most
\[
|\mathcal C|\le |A_p|\,p\ll n^3
\]
conics. This is the relevant scale; do not silently replace it by a larger generic family.

### Theorem 1.1: arbitrary point set versus arbitrary irreducible conics

Theorem 1.1 assumes \(|\mathcal P|\ll p^{15/13}\), which is satisfied at \(|\mathcal P|\asymp p\). Its bound is
\[
I(\mathcal P,\mathcal C)\ll
|\mathcal P|^{23/27}|\mathcal C|^{23/27}
+|\mathcal P|^{13/9}|\mathcal C|^{4/9}
+|\mathcal C|.
\]
At \((|\mathcal P|,|\mathcal C|)=(n^2,n^3)\), the two main exponents are
\[
n^{115/27}\quad\text{and}\quad n^{38/9}.
\]
The generic Kővári–Sós–Turán comparison is already \(O(n^4)\), and the actual family has the stronger point-degree bound \(O(n^3)\): for each fixed \((W,Z,Y)\) with \(Z\ne W\), the equation \(G_{Z,Y}(W,\alpha)=0\) is a cubic in \(\alpha\) with leading coefficient \((Z-W)^2\), hence has at most three roots. There are \(n^3\) triples \((W,Z,Y)\).

The theorem's stated nontrivial range begins at
\[
|\mathcal C|\gtrsim |\mathcal P|^{19/8}=n^{19/4},
\]
whereas the actual family has at most \(n^3\) members. It does not improve the natural bound here.

### Theorem 1.2: Cartesian-product point set

Theorem 1.2 applies to \(A_p\times A_p\), with its stated condition \(|A_p||\mathcal C|\ll p^2\). At the endpoint,
\[
|A_p||\mathcal C|\le n\cdot n^3=n^4\asymp p^2.
\]
Its bound gives
\[
n^{3/4+5/8+21/8}+n^{1/2+3/4+3/4}+n^3
=O(n^4).
\]
This matches the generic KST scale and is weaker than the direct \(O(n^3)\) point-degree bound. For \(|\mathcal C|\le n^3\), its first term cannot beat the KST term \(n|\mathcal C|\): the ratio is \(n^{3/8}|\mathcal C|^{-1/8}\ge1\).

### Theorems 1.3 and 1.4: special conic families

For a fixed \(\alpha\), all \(C_{W,\alpha}\) have the same quadratic part. If the discriminant splits, one fixed linear change puts the family into bilinear/Möbius-hyperbola form; if \(\alpha^3=4\), it is a parabolic family. But the fixed-\(\alpha\) family has only \(O(n)\) anchors, while \(|\mathcal P|=n^2\). Theorem 1.3's nontrivial range begins at \(|\mathcal C|\gtrsim |\mathcal P|^{11/8}=n^{11/4}\). Even the formal substitution of (n^2,n) into the right-hand side gives O(n^{50/19}), worse than the elementary O(n^2) bound for that one slope; the useful range starts at |C| >= |P|^{11/8}=n^{11/4}, far above the actual n curves. Varying \(\alpha\) to enlarge the curve family changes the quadratic directions and loses the single special-family hypothesis.

Theorem 1.4's Cartesian-product hypothesis is not preserved by the linear change that diagonalizes \(Q_\alpha\). The mixed term \(3\alpha^2 ZY\) is nonzero for every admissible \(\alpha\), so this is a genuine rotated-grid issue, not a missing normalization.

### Theorem 1.5: large-field bound

At \(q=p\asymp n^2\), \(|\mathcal P|=n^2\), \(|\mathcal C|=n^3\), its error term scales as
\[
p^{1/5}|\mathcal P|^{4/5}|\mathcal C|^{4/5}
=n^{22/5},
\]
which is weaker than the direct \(O(n^3)\) bound.

**Conclusion:** the MPW paper is the correct general point-conic source, but none of its stated regimes beats the exact degree bound for this anchored family at \(M\asymp p\asymp n^2\).

## 4. Rudnev–Wheeler Möbius-hyperbola audit

Rudnev–Wheeler Theorem 3.2 treats a Cartesian grid \(A\times A\) and a family of Möbius hyperbolae. Its incidence and rich-curve bounds are stronger in their intended regime. Theorem 1.3 treats translates of a fixed hyperbola, requiring \(|H|>|A|\) and \(|A|<\sqrt p\). The introduction explicitly notes that the Cartesian-product method does not cover even a 45-degree rotation of the hyperbola family.

For fixed \(\alpha\), our conics share two points at infinity and can be made Möbius hyperbolae by one linear change of coordinates. Theorem 3.2's incidence estimate is \(\sigma(A,H)\ll |H||A|^2/p+|A|^{1/2}|H|+\min(|A|^{7/5}|H|^{4/5},p^{1/3}|A|^{4/3}|H|^{2/3})\), with its rich-curve bound \(|H_k|\ll |A|^7/k^5\) for \(k>\sqrt{|A|}\). However that change mixes \(Z\) and \(Y\), so
\[
A_p\times A_p\longmapsto
\{(L_1(Z,Y),L_2(Z,Y)):Z,Y\in A_p\}
\]
is a rotated image, not a Cartesian product in the new coordinates. Replacing it by the product of its two coordinate projections loses the shared \((Z,Y)\) incidence; the projections can each have size \(n^2\), so the enlarged product has size \(n^4\asymp p^2\), and the resulting bound is weaker than the direct degree count.

There is a second, independent scale obstruction: for fixed \(\alpha\), the anchor family has at most \(n=|A|\) curves, not \(>|A|\). Allowing \(\alpha\) to vary can enlarge the family to \(n^3\), but destroys the common pair of points at infinity. A single projective chart cannot fix this: if a direction \([Z:Y]\) were common to all \(Q_\alpha\), then
\[
(\alpha^3-1)Z^2+3\alpha^2ZY+3\alpha Y^2\equiv0
\]
as a polynomial in \(\alpha\), forcing \(Z=Y=0\), impossible.

**No valid application of Theorem 3.2 or Theorem 1.3 has been found for the full varying-\(\alpha\) family.** This is the same rotated-grid obstruction identified in the source, not a failure to check a constant.

## 5. Hybrid lift and two-anchor pairing

### Hybrid lift

Diagonalizing \(Q_\alpha\) produces two mixed linear forms in \(Z,Y\). The actual transformed point set is the image of the same pair \((Z,Y)\in A_p^2\); it is not the Cartesian product of the two projection sets. Enlarging to that product discards precisely the matching incidence. In the worst case each projection has \(n^2\) elements, and the enlarged product has \(n^4\) points. The special Cartesian theorem then loses more than the original \(O(n^2)\)-per-slope bound. No gain survives.

### Two-anchor pairing

For the same \(\alpha\), subtracting the equations for two distinct anchors \(W,W'\) gives
\[
(2\alpha^3+1)Z+3\alpha^2Y
=(\alpha^3-1)(W+W').
\]
Thus a point shared by \(C_{W,\alpha}\) and \(C_{W',\alpha}\) lies on a line indexed by \((\alpha,W+W')\). If the two corresponding physical records share \((Z,Y)\), their retained third-root condition also gives
\[
X-X'=\alpha(W'-W).
\]
This second relation is the missing physical incidence; it cannot be dropped.

The line family has at most \(|\Sigma|\,|A+A|\le |\Sigma|n^2\) members. At full slope support \(|\Sigma|\le p\asymp n^2\), this can be \(n^4\), outside the useful Cartesian point-line range \(n|L|\ll p^2\asymp n^4\). Restricting to \(|\Sigma|\le n\) brings it to the endpoint \(n^3\), but the resulting theorem controls paired common-point incidences, not the original one-record count. No valid second-moment closure was found. This route is recorded as a mismatch, not a proof.

## 6. New restricted conclusion: a sharp uncolored modular obstruction

The generic modular incidence scale \(O(n^3)\) is genuinely sharp even for one arbitrary sparse physical root set, nonzero exact multiples of \(p\), and nonsingular conics. Consequently, no theorem depending only on \((n,p,M)\), the common root set, and conic irreducibility can force \(o(n^3)\) incidences in this regime.

### Construction

Fix any nonconstant cubic \(P:\mathbb F_p\to\mathbb F_p\), \(p>3\). Every value has at most three preimages, so
\[
|P(\mathbb F_p)|\ge p/3.
\]
Let \(n=\lfloor\sqrt p\rfloor\). Partition the residues into intervals of length \(L=6n\). One interval contains \(\gg n\) values of \(P(\mathbb F_p)\); choose \(B\) of exactly \(n\) such values in that interval.

Since \(|B+B|\le 2L+1=O(n)\), Cauchy–Schwarz gives
\[
E^+(B)=\sum_s r_{B+B}(s)^2
\ge \frac{|B|^4}{|B+B|}
\gg n^3.
\]
Removing all quadruples with a repeated entry costs only \(O(n^2)\), so there are still \(\gg n^3\) ordered, four-distinct solutions
\[
b_1+b_2=b_3+b_4\pmod p.
\]

For each \(b\in B\), choose one residue \(r_b\) with \(P(r_b)=b\). Independently choose a lift parameter \(k_b\in\{1,\ldots,6\}\) and set
\[
x_b=r_b+k_bp,\qquad A=\{x_b:b\in B\}.
\]
Then \(|A|=n\), \(M\le7p\), and the residues of A are distinct; in particular \(M\asymp p\asymp n^2\).

Each four-distinct additive-energy solution gives
\[
p\mid t:=P(x_{b_1})-P(x_{b_3})-P(x_{b_4})+P(x_{b_2}).
\]
For any fixed quadruple, after fixing the other three lift parameters, \(t\) is a cubic polynomial in the remaining \(k_{b_1}\), with nonzero leading coefficient \(a p^3\). Hence at most three of the six choices make \(t=0\). Averaging over independent lifts, the expected number of exact-zero records is at most half the modular record count. Hence some lift assignment leaves at least half of the \(\gg n^3\) modular records with **nonzero exact** \(t\).

For each such record, \(z-w\) and \(x-y\) are nonzero modulo \(p\), so
\[
\alpha=(x-y)/(z-w)\in\mathbb F_p^\times
\]
is defined, and the record is exactly an incidence of \((Z,Y)\in A_p^2\) with \(C_{W,\alpha}\).

### Removing the known exceptional fibres

- The \(\alpha=1\) nontrivial fibre contributes only \(O(n^2)\): writing \(h=x-y=z-w\), the cubic difference identity is
  \[
  P(y+h)-P(y)-P(w+h)+P(w)
  =h(y-w)\bigl(3a(y+w+h)+2b\bigr).
  \]
  For four distinct roots \(y\ne w\), the equation determines \(h\) from \((y,w)\), giving at most \(n^2\) records.
- There are at most two roots of \(\alpha^2+\alpha+1=0\). Each fixed slope has at most \(2n\) points on each anchored conic, hence these finitely many slopes contribute \(O(n^2)\) total. This removes the identically split \(K=0\) branch as well.
- Singular conics also contribute only \(O(n^2)\) after those slopes are removed. For \(K\ne0\), put \(D_0=\alpha^2+\alpha+1\). If \(D_\alpha(W)=0\), then \(D_0\ne0\) and
  \[
  W^2=S(\alpha):=\frac{K(\alpha^3-4)}{3D_0}.
  \]
  Write \(G=A_0W^2+B_0W+C_0\), where
  \[
  A_0=\alpha^3-1,\quad
  B_0=-(2\alpha^3+1)Z-3\alpha^2Y,
  \]
  \[
  C_0=(\alpha^3-1)Z^2+3\alpha^2YZ+3\alpha Y^2+(\alpha-1)K.
  \]
  Eliminating \(W\) gives
  \[
  H_{Z,Y,K}(\alpha):=
  9D_0\bigl[(A_0S+C_0)^2-B_0^2S\bigr]=0.
  \]
  Direct expansion shows this is a polynomial of degree 10 with leading coefficient \(K^2\ne0\). Thus for each point \((Z,Y)\), at most 10 slopes and at most two anchors per slope are singular: at most 20 singular conics pass through that point.
  For \(K=0\) and \(D_0\ne0\), singularity forces \(W=0\); then \(G_{Z,Y}(0,\alpha)\) is a nonzero cubic for every admissible point with \(Z\ne W\), giving at most three singular incidences per point. The case \(D_0=0\) is precisely the split fibre already removed.

Therefore only \(O(n^2)\) records are lost to \(\alpha=1\), split slopes, or singular conics. The construction leaves
\[
\boxed{\gg n^3}
\]
nonzero exact-\(t\) incidences on nonsingular conics, with all four roots drawn from the same sparse physical set A.

This shows that the generic uncolored modular conic problem is sharp at the critical scale. It does **not** assert that p is the first prime divisor of every t, nor that the records lie in one fixed exact-t row. Those are precisely the additional labels a useful theorem must retain.

## 7. Deterministic smoke test

The accompanying script uses \(p=101\), \(P(X)=X^3+2X+1\), \(n=10\), and a deterministic lift assignment. It checks the conic identity, nonzero exact multiples of p, the determinant condition, and small-prime two-anchor concurrency. The sample has 598 additive-energy quadruples counted with multiplicity, 336 four-distinct modular records, and all 336 are nonzero exact-t records on nonsingular conics. This is a regression, not the asymptotic proof.

## 8. Current decision and next research target

**Rejected as a standalone route:** unweighted finite-field point-conic incidence, generic Cartesian conic incidence, and the existing Möbius-hyperbola theorem cannot close the first-prime high branch at \(M\asymp p\asymp n^2\).

**Useful new output:** exact conic determinant; sharp \(n^3\) modular obstruction for one sparse physical root set; explicit separation between modular incidence and the first-prime/exact-row information.

**Next target:** search for a *colored/weighted* conic incidence primitive in which the incidence carries, without discarding them, (i) the exact quotient \(t/p\), (ii) the first-prime row label, and (iii) the physical third-root condition \(X=Y+\alpha(Z-W)\in A\). Any proposed theorem must beat the \(n^3\) construction above or explicitly assume a hypothesis that the main branch actually supplies. Do not re-run generic Vinh/spectral or weighted cross-code searches already audited by A09.
