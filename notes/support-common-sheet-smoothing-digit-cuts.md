# Original-scale common-sheet and smoothing-digit cuts

The [canonical conic families](support-marked-modular-two-sheet-conics.md) are ubiquitous on good marked true rows. What is rare is a **specified common quadratic sheet**, or a specified first smoothing digit together with the genuine Jacobi ratio. This note makes that distinction on exact same-scalar pairs. No conclusion is drawn that an arbitrary inverse supplies any of these equalities.

Take the actual native row in chord order
\[
 u=f(x)-f(y)-f(z_0)+f(w)\ne0,\qquad f(T)=T^3+\kappa T,\quad\kappa\ne0.
\]
Sign-recut its first triple as \((X,Y,Z')=(x,-y,-z_0)\); then its score is \(k=f(x)-f(y)-f(z_0)=u-f(w)\). For \(p\mid u\), \(\gamma=w\bmod p\) is exactly the root of \(h(z)=f(z)+k\) furnished by the true fourth slot. Set \(s=x-y\), \(\tau_0=z_0-w\), and \(\lambda=s/\tau_0\) when defined. This \(\lambda\) is the **same** ratio \(j/j'\) in the [actual Jacobi identity](integrator-cofactor-row-color-jacobi-bridge.md), not a second color: \(\Omega/g=\lambda-\lambda^{-1}\bmod p\). The canonical conic in \(v=X-Y=x+y\), over the physical variable \(z\), has branch polynomial
\[
 \mathcal Q_\gamma(z)=A(z^2+\gamma^2)+2(2+\lambda^3)\gamma z+4\kappa(1-\lambda),
 \qquad A=4-\lambda^3 .
\]
Use a root-injective marked support as in the preceding notes. The original physical plane labels are retained throughout.

## 1. A shared modular sheet in three native coordinates pays \(n^5\)

Fix the first actual full row and a native mark \(p\mid u\), and prescribe any quadratic function field over the stated shared coordinate function field. Its description may depend on the first actual row, exact \(u\), and \(p\). Comparing sheets means equality after algebraic extension of the constant field and with the particular coordinate kept fixed.

* With raw \(z\), the [pair-capacity lemma](support-canonical-conic-common-branch-fields.md#1-bounded-capacity-of-one-geometric-residue-sheet) gives at most fifteen \((\gamma,\lambda)\) labels.
* With \(\tau=z-\gamma\), its branch polynomial is
  \[
      A\tau^2+12\gamma\tau+12\gamma^2+4\kappa(1-\lambda).
  \]
  If \(A\ne0\), prescribed normalized coefficients \(U,V\) give \(\gamma=UA/12\) and
  \[
         12 A V-U^2 A^2-48\kappa(1-\lambda)=0.
  \]
  The coefficient of \(\lambda\) is \(48\kappa\ne0\) (good characteristic \(>3\)), so there are at most six labels. If \(A=0\), there are at most three \(\lambda\)'s from \(\lambda^3=4\). The prescribed finite branch point \(r\) besides infinity gives \(\gamma^2+r\gamma+\kappa(1-\lambda)/3=0\), at most two \(\gamma\)'s each.
* With \(\tau/\gamma=(z-\gamma)/\gamma\) and \(\gamma\ne0\), dividing by \(\gamma^2\) gives branch polynomial \(A(\tau/\gamma)^2+12(\tau/\gamma)+12+4\kappa(1-\lambda)/\gamma^2\). When \(A\ne0\), the normalized linear coefficient \(12/A\) fixes \(\lambda^3\) and then the constant fixes \(\gamma^2\), as \(\lambda=1\) is not a smooth conic. The \(A=0\) case uses the finite branch point to fix \(\gamma^2\) for each root of \(4\). Again at most six labels.

In each case the prescribed sheet gives only \(O(1)\) **actual** fourth roots \(w\), by root injectivity. At the fixed exact scalar \(u\), this pins the exact \(k\) of the second row. Choose one of its negative-role slots, for example \(y\), in \(n\) ways and complete the two opposite-sign endpoints \(x,z_0\) by the original binary divisor/Eisenstein bound. Thus each first full row/mark has \(O(M^\eta n)\) second rows with the prescribed sheet. The first row has \(n^4\) choices and divisor-many possible marks since its nonzero \(u\) is fixed, so the full count is \(O_\eta(M^\eta n^5)\). A subpower menu of prescribed sheets incurs only its size. In particular one can prescribe the first row's own sheet: a level-one common canonical sheet (not merely the existence of two possibly different charts) is fully payable.

There is a useful endpoint-normalized variant. With \(\xi=(z-\gamma)/(z_0-\gamma)\), first expose the second row's genuine \(z_0=q\ne0\bmod p\) (cost \(n\)). Let \(t=q-\gamma\), so the normalized quadratic coefficients satisfy
\[
 U=12\gamma/(At),\qquad V=[12\gamma^2+4\kappa(1-\lambda)]/(At^2),\qquad
 t=q/(1+UA/12).
\]
For \(A\ne0\), the prescribed coefficients give the nonzero polynomial
\[
     36q^2 AV-3q^2U^2A^2-\kappa(1-\lambda)(12+UA)^2=0,
\]
of degree at most seven in \(\lambda\). It is nonzero because the last term contributes powers of \(\lambda\) of residue \(1\bmod3\), while the first two have only powers of \(\lambda^3\), and \(12+UA\not\equiv0\). Then \(t,\gamma\) are determined. For \(A=0\), the prescribed finite branch root \(r\) gives \(r\gamma(q-\gamma)+\gamma^2+\kappa(1-\lambda)/3=0\), a nonzero quadratic or linear condition for each of at most three \(\lambda\)'s. Thus after choosing the single true endpoint \(q\), only boundedly many actual \(w\)'s remain. The two remaining physical slots \(x,y\) form an opposite-sign binary completion at exact score \(u+f(q)-f(w)\), hence divisor-thin even at off-diagonal zero. This is still \(n^5M^\eta\). The bad \(q=0\bmod p\) case is payable by the simple true-triple divisor/grid count with polynomial \(q\). These variants do not support arbitrary row-dependent Möbius identification.

## 2. Exact carry deformation and its missing branch point

Over \(\mathbb Q\), now let \(\gamma=w\) be the **actual integer**, not a root of the characteristic-zero \(h\). Keep the exact rational \(\lambda=(x-y)/(z_0-w)\). The actual point lies on the exact double-cover chart
\[
   3\lambda v^2=\mathcal Q_\gamma(z)+\frac{4u}{z-\gamma}.
\]
This follows by writing \(h(z)=(z-\gamma)(z^2+\gamma z+\gamma^2+\kappa)+u\) and applying the same affine plane substitution. The formula is a curve chosen from true data; it is not asserted that the entire actual fan lies on this one curve. Its square class over the physical \(z\) has a simple pole at \(z=\gamma\) because \(u\ne0\), so \(\gamma\) is always a geometric branch place. There are at most four branch places overall, counting infinity as needed. Therefore a prescribed common exact double-cover field over \(\overline{\mathbb Q}(z)\) among these deformations gives at most four possible actual \(\gamma\)'s, hence the same original \(M^\eta n^5\) count with no prime hypothesis. At \(p\mid u\) the pole disappears: this is exactly why the residual genus-zero conics are ubiquitous modulo a native prime. The exact carry cannot be discarded and then used again as if it still marked the vanished branch.

Write \(z=\gamma+\tau\) in the exact formula. The numerator of its square class is
\[
            A\tau^3+12\gamma\tau^2+C_*\tau+4u,\qquad
            C_*=12\gamma^2+4\kappa(1-\lambda).
\]
For \(p\parallel u\) with all displayed denominators units and \(C_*\in\mathbb Z_p^\times\), the pole at \(\tau=0\) and its nearby numerator root are the two branches that coalesce on reduction. By simple-root Hensel, the nearby root satisfies
\[
                   \frac{\tau_*}{p}\equiv-\frac{4(u/p)}{C_*}\pmod p.
\]
This is an exact first smoothing digit from the physical root, not the bare carry \(u/p\). At fixed \(p,u\), equality with a prescribed smoothing digit forces \(C_*\) fixed. If the Jacobi phase \(\Omega/g\) (hence one of at most two ratios \(\lambda\)) is also prescribed, it forces \(\gamma^2\) fixed for each such \(\lambda\). This is at most four modular actual-root labels; the same \(n\)-partner count then pays \(n^5M^\eta\). Nothing here says that same primitive determinant or same carry alone imposes equality of the first smoothing digit.

The excluded \(C_*=0\bmod p\) is itself uniformly payable if needed. In balanced sign notation of the preceding notes, where \(\gamma=-d\), \(s=a+b\), \(t_*=c+d\), its cleared expression is
\[
 (3d^2+\kappa)t_*-\kappa s .
\]
Eliminate \(d\) against \(f(d)-k\); the resulting bounded-degree polynomial in the first true triple is nonzero. For the witness \(a=b=r,c=0,\ d/r\to\mu\) with \(\mu^3=2\) as \(r\to\infty\), the leading cleared term is \(3d^3\) nonzero. The usual true-triple divisor/grid count then gives the original \(n^5\) budget.

## 3. Fixed Jacobi ratio supplies independent sheets, not an automatic common sheet

For a fixed good \(\lambda\) with \(A\ne0\), \(\mathcal Q_\gamma(z)\) is symmetric in \(z,\gamma\). Any single geometric branch place \(z\) can occur for at most two \(\gamma\) labels, because the quadratic in \(\gamma\) has leading coefficient \(A\). The graph of **distinct** branch pairs therefore has maximum degree two. Its Kummer square classes over \(\overline{\mathbb F}_p(z)\) are their endpoint incidence vectors over \(\mathbb F_2\), and have rank at least \(2m/3\) for \(m\) distinct edges: every nontrivial loss is one per cycle, and each simple cycle has at least three edges. This is compatible with a linear-scale fixed-phase family because its sheet parameters can keep changing.

For comparison if one really pins \(r\) independent chart classes and tests a common physical \(z\) over \(\mathbb F_p\), the character expansion of their square indicators and [Weil's character-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) give at most
\[
                        p/2^r+O(r\sqrt p)
\]
residues \(z\) satisfying all \(r\) lifts. Every nonempty product of the quadratic polynomials is nonsquare geometrically by independence; its squarefree part has degree at most twice the number of factors, and the zero places cost \(O(r)\). This estimate is only useful with actual **pinned** charts, and not a saving at the critical \(p\simeq n^2\) scale. There is no assertion that the original rainbow cycles or two-colour phase slices force any of the common-sheet assumptions.

[Exact regression](../experiments/check_support_common_sheet_smoothing.py) checks both coordinate reparametrizations, the exact carry identity and the first smoothing coefficient on a real marked fixture. The scalar main theorem remains open.
