# Integrator bridge — cofactor determinant, first-prime row color, and gap ratio

**Status: PROVED exact algebraic identity; its incidence/cancellation application remains OPEN.**

This bridge combines A01's light-cone factorization with A05's maximal-band cofactor determinant. It supplies a concrete non-cocyclic phase coordinate tied directly to the genuine first-prime row color.

## 1. Setup

Let
\[
P(X)=aX^3+bX^2+cX+d
\]
and define the cubic cofactor
\[
q(u,v)=a(u^2+uv+v^2)+b(u+v)+c.
\]
For a physical record with two ordered chords \((x,y)\) and \((z,w)\), put
\[
j=x-y,\qquad j'=z-w,\qquad q=q(x,y),\qquad q'=q(z,w).
\]
Then
\[
P(x)-P(y)=jq,\qquad P(z)-P(w)=j'q'.
\]
Write
\[
t=jq-j'q',\qquad \Omega=jq'-j'q.
\]
On the genuine first-prime cell, \(p\mid t\), and the row color is
\[
g\equiv jq\equiv j'q'\pmod p.
\]
The generic secant cleanup gives \(g\ne0\) and \(\Omega\ne0\pmod p\).

## 2. Exact light-cone and Jacobi identities

Direct expansion gives
\[
\boxed{t+\Omega=(j-j')(q+q')}
\]
and
\[
\boxed{t-\Omega=(j+j')(q-q').}
\]
Consequently
\[
\boxed{t^2-\Omega^2=(j^2-j'^2)(q^2-q'^2).}
\tag{1}
\]

There is also the exact integer identity
\[
\boxed{jq(j^2-j'^2)-jj'\Omega=j^2t,}
\tag{2}
\]
and its symmetric counterpart
\[
\boxed{j'q'(j^2-j'^2)-jj'\Omega=j'^2t.}
\tag{3}
\]

Reducing (2) modulo \(p\), using \(p\mid t\) and \(g\equiv jq\), yields
\[
\boxed{g(j^2-j'^2)\equiv jj'\Omega\pmod p.}
\tag{4}
\]
Because \(g\ne0\), both \(j,j'\) are units modulo \(p\). Equation (1), together with \(p\mid t\) and \(\Omega\ne0\), also gives \(p\nmid j^2-j'^2\). Thus
\[
\boxed{
\frac{\Omega}{g}
\equiv
\frac{j}{j'}-\frac{j'}{j}
\pmod p.
}
\tag{5}
\]

For every multiplicative character \(\chi\) of \(\mathbf F_p^\times\),
\[
\boxed{
\chi(\Omega)\overline{\chi(g)}
=
\chi(j^2-j'^2)\overline{\chi(jj')}.
}
\tag{6}
\]
This is the useful Jacobi-type phase form: it retains the cofactor determinant and the actual score-row color, rather than a carry cocycle.

## 3. Immediate geometric consequence

The map
\[
\psi(r)=r-r^{-1},\qquad r\in\mathbf F_p^\times,
\]
has fibres of size at most two, since \(\psi(r)=\lambda\) is equivalent to
\[
r^2-\lambda r-1=0.
\]
Therefore, for any fixed \(\lambda\in\mathbf F_p\), records satisfying
\[
\Omega/g=\lambda
\]
have at most two possible chord-gap ratios \(j/j'\) modulo \(p\).

This does **not** yet bound the number of physical records in such a class: the common ratio still permits many absolute gap choices. It is a direction reduction, not a fibre theorem.

### Fixed-ratio correspondence and the exact lift

Choose one of the at most two roots \(\alpha\in\mathbf F_p^\times\) of \(\alpha-\alpha^{-1}=\lambda\). Every record in this phase class then satisfies
\[
j\equiv \alpha j',\qquad q'\equiv \alpha q\pmod p.
\]
Equivalently, its four roots lie on the degree-two correspondence
\[
x-y-\alpha(z-w)=0,\qquad q(z,w)-\alpha q(x,y)=0
\quad\text{over }\mathbf F_p.
\]
For fixed \((x,y)\), substitute \(z=w+(x-y)/\alpha\); the second equation is quadratic in \(w\), with leading coefficient \(3a\ne0\). Thus there are at most two companion chord pairs modulo \(p\) for each first chord. Since \(p\asymp M\), the physical interval contributes only \(O(1)\) lifts per residue, but this correspondence alone still gives only the trivial \(O(n^2)\) record bound.

The missing information is the exact integer lift. With a chosen integer representative of \(\alpha\), write
\[
j-\alpha j'=pu,\qquad q'-\alpha q=pv.
\]
Then the exact carry is equivalent to
\[
\boxed{t/p=uq-j'v.}
\tag{7}
\]
This is a concrete bilinear Diophantine constraint on the lift variables \((u,v)\), not just a finite-field incidence. The A08 affine family is an exact one-parameter solution to this lift equation; the maximal-band problem asks whether a superlinear, cycle-rich family can satisfy it without an additional algebraic structure.

## 4. A08 shows the fixed-ratio fibre can be linear

The affine critical-height family in
[A08's taxicab obstruction](https://github.com/Su-long-ai/math/blob/research/a08-counterexample-lab/notes/a08-critical-height-affine-taxicab-obstruction.md)
is a sharp boundary for this bridge.

Its root-velocity direction is
\[
v=(v_x,v_y,v_z,v_w)=(289,78,2809,2808),
\]
so the two chord gaps satisfy
\[
j_r\equiv211r,\qquad j'_r\equiv r\pmod p.
\]
Consequently every selected parameter has the **same**
\[
\boxed{
\lambda_r=\Omega_r/g_r
\equiv211-211^{-1}\pmod p.
}
\]
At the same time, for \(p\equiv2\pmod3\), the row colors
\[
g_r\equiv r^3(289^3-78^3)\pmod p
\]
are distinct for distinct nonzero \(r\). Since \(\lambda_r\ne0\), the residues \(\Omega_r\) are distinct as well. For the displayed base point, the exact integer determinant is
\[
\Omega_r=-363720\left(
30133900119168p^3+
8720461512p^2r+
340110954pr^2-
13727r^3
\right).
\]
Its bracket is strictly increasing on \(1\le r\le\sqrt p\) for sufficiently large \(p\), so these integer \(\Omega_r\) are distinct too.

For this family, the fixed ratio root is \(\alpha=211\). The exact lift variables are
\[
u=(j_r-211j'_r)/p=-16103880,\qquad
v_r=(q'_r-211q_r)/p=-48810860280(918120p+37r),
\]
and they satisfy \(u q_r-j'_r v_r=t_0/p\) identically in the parameter. So this is a one-parameter affine orbit on one fixed-ratio correspondence, not merely a modular coincidence.

A08's conflict-graph selection retains \(K\gg\sqrt p\) parameters and has \(n=4K\asymp\sqrt p\). Thus a single \(\lambda\)-fibre can contain \(\gg n\) records while preserving distinct row colors and distinct cofactor determinants. This is consistent with the sharp linear active-row obstruction.

More strongly, this affine family survives A05's common-gcd and borrow selections at linear scale up to a divisor-function loss. For the depressed-cubic pair coordinates
\[
s=x+w,\quad r=y+z,\quad
a=x^2+xw+w^2,\quad b=y^2+yz+z^2,
\]
one has \(sa-rb=t_0\). The two gcds \(g_0=\gcd(s,r)\) and \(h_0=\gcd(a,b)\) divide \(t_0\), so there are at most \(\tau(|t_0|)^2=p^{o(1)}\) possible gcd pairs. Pigeonholing one pair and then one of the three borrow values leaves \(K/p^{o(1)}=n^{1-o(1)}\) records with common \(T=t_0/(g_0h_0)\), \(p\mid T\), and a common lifted-root shift. The A08 root-conflict thinning preserves root-disjointness.

The finite regression at \(p=10007\) finds 17 of the first 100 parameters with \((g_0,h_0,\eta)=(1,1,0)\); all four primitive entries are \(p\)-units, all roots across the selected records are distinct, and both \(g\) and integer \(\Omega\) remain distinct. The corresponding physical-root graph is a matching, so it has no cycle.

**Integration consequence:** fixed \(T\), a common lift, and a fixed \(\Omega/g\) can all coexist at the sharp linear scale. The fixed-\(T\) incidence route must distinguish linear extremizers from superlinear families; A05's superlinear cycle packing is genuinely additional structure and must be used, not discarded.

**Consequence:** a sublinear or subpower bound for a fixed \(\Omega/g\) fibre is false. The meaningful target is to control superlinear reuse or the aggregate signed contribution across many \(\lambda\)-classes. A03's bounded-degree tracker theorem alone does not rule out one point per row on the line \(\Omega=\lambda g\).

## 5. Why this is relevant to the live maximal-band cell

A05's current maximal-band reduction supplies, after its stated subpower thinnings:

- one exact nonzero \((p,t)\) cell;
- a fixed primitive determinant \(T=t/(g_0h_0)\), with \(p\mid T\) and all four primitive entries \(p\)-units;
- at least \(n^{1+\delta_*/4-o(1)}\) distinct row colors sharing one lifted-root shift;
- a packing of \(\gg n^{1+\delta_*/4-o(1)}\) pairwise edge-disjoint fully rainbow physical cycles;
- a further subpower thinning making the packed edge family injective in the **integer** \(\Omega\).

The carry on a closed cycle is a coboundary and cannot be used as a new phase. By contrast, A05's mixed finite difference proves that \(\Omega\) is not a sum of one-root potentials. Equation (5) now ties this non-cocyclic coordinate to the row color by a two-to-one gap-ratio map.

The next falsifiable subgoals are:

1. classify the A08-like linear extremizers and rule out superlinear fibres of \(\lambda=\Omega/g\) on the common-\((p,t,T)\) physical family;
2. test whether such a large fibre forces a bounded-degree tracker in A03's two pinned-resultant coordinates;
3. otherwise insert the phase \(\chi(\Omega)\overline{\chi(g)}\) into A01's row-normalized cofactor-chirp / cycle-trace problem, retaining \(1/N_g\) and the actual endpoint coefficients.

The existing A03 bounded-degree tracker theorem and A01 cofactor-chirp orthogonality are candidate inputs, not automatic consequences of (5).

## 6. Scope

Equations (1)--(6) are exact algebraic identities and require no distribution hypothesis. The two-to-one ratio statement is finite-field algebra. No cancellation estimate, high-fibre bound, near-linear core, or closure of the scalar eighth is claimed.

References:
- [A05 maximal-band primitive determinant and cycle packing](https://github.com/Su-long-ai/math/blob/research/a05-deterministic-core/notes/a05-maximal-band-primitive-determinant-and-cycle-packing.md)
- [A01 light-cone factorization](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-light-cone-factorization.md)
- [A03 bounded-degree resultant trackers](https://github.com/Su-long-ai/math/blob/research/a03-resultant-energy/notes/a03-bounded-degree-resultant-trackers.md)
- [Integrator mutual translation rigidity](https://github.com/Su-long-ai/math/blob/main/notes/integrator-mutual-row-potential-translation-rigidity.md)


## 7. B09 paired phase aligned with A01 cross-row carries

For a four-root record in B09's orientation, the original A01 cross chords occupy rows \(g\) and \(-\rho\) with exact carry \(t\); the reversed pair occupies row \(\rho\) with carry \(-t\). This is the precise four-root switch geometry, not the full eight-root A04 covariance.

The paired cofactor phases are
\[
\lambda=\Omega/g,\qquad \mu=\Omega^\times/\rho,
\]
with
\[
\lambda=\alpha-\alpha^{-1},\quad
\mu=\beta-\beta^{-1},\quad
\Omega+\Omega^\times=a_3(x-w)(y-z)(x+w-y-z).
\]
On every fixed nonzero \((g,\rho,S)\) slice, B09's bounded-fibre colouring and monomial-unitary Jacobi kernel yield
\[
|K_{g,\rho,S}|\le\sqrt{A_{g,\rho,S}B_{g,\rho,S}},
\]
where
\[
A_{g,\rho,S}=\sum_{r\in\mathcal R_{g,\rho,S}}|c_x|^2|c_w|^2,\qquad
B_{g,\rho,S}=\sum_{r\in\mathcal R_{g,\rho,S}}|c_y|^2|c_z|^2.
\]
There is no factor 24 and the estimate remains valid for the incomplete physical support with rank-one endpoint coefficients. The \(S=0\) resonance is excluded on the current generic cell by the \(h\)-unit cleanup.

Thus the remaining aggregate to prove is
\[
\sum_{g,\rho,S}\frac{\sqrt{A_{g,\rho,S}B_{g,\rho,S}}}{N_gN_{-\rho}}
\ll n^{-1+o(1)}.
\]
This four-root result does not yet bound the full eight-root A04 covariance. The current B09 test script should skip \(\delta=0\) before invoking its nonzero-level helper; after that domain filter, the remaining regression passes.


## 8. A04 tensor Bessel and A02 eight-root dictionary (B09 checkpoints 7–9)

For an A04 covariance atom, write the two four-root transitions as \(R_+,R_-\), with exact defects
\[
t_+=\delta+pK,\qquad t_-=-\delta-pK.
\]
The B09 nonzero-level phase coordinates satisfy
\[
\lambda_\pm=\alpha_\pm(1-\delta_\pm/g_\pm)-\alpha_\pm^{-1},\qquad
\mu_\pm=\beta_\pm(1+\delta_\pm/\rho_\pm)-\beta_\pm^{-1},
\]
with modular levels \(\delta,-\delta\). Each phase line is an affine permutation of \(\mathbb F_p\), and the lift map \(K\mapsto-K\) is a permutation. The bounded-fibre graph decomposition and tensor-product monomial-unitary kernel yield
\[
\left|
\sum_{\mathcal P}\zeta_+\zeta_-\,
\Phi_+(\lambda_+)\overline{\Psi_+(\mu_+)}
\Phi_-(\lambda_-)\overline{\Psi_-(\mu_-)}
\right|
\le
\left(\sum_{\mathcal P}|\zeta_+|^2\right)^{1/2}
\left(\sum_{\mathcal P}|\zeta_-|^2\right)^{1/2}.
\]
There is no \(L\) or \(L^2\) loss. The original \(1/(N_gN_h)\) normalization remains fixed on the original rows.

The same eight roots form an A02 rectangle with outer pairs \(U_0,U_1\) and inner pairs \(V_0,V_1\). A02's generic fixed-outer code \((\beta,b,\Delta_\square R,W_\square)\) has absolute fibre at most 8 for \((V_0,V_1)\); the two phase sums are bounded-multiplicity on that code fibre, with a sharper square formula giving at most two values per fixed-outer branch.

The remaining global task is to sum the endpoint transition energies over all original row pairs, exact lifts, and A02 code values. The A01 target is
\[
\frac1{n^4}\sum_{g\ne h}\sum_{t\ne0}\frac{C_g(t)C_h(t)}{N_gN_h}
\ll n^{-1+o(1)}.
\]
Thus any endpoint-energy majorant must retain the outer \(n^{-4}\) and the original \(1/(N_gN_h)\). Compare this positive sum with A04's quotient-LCM dispersion and A09's weighted surface energy before A01 takes absolute values. B09's local theorem does not itself give this global sum.
