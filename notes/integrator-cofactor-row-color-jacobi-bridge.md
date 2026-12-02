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

## 4. Why this is relevant to the live maximal-band cell

A05's current maximal-band reduction supplies, after its stated subpower thinnings:

- one exact nonzero \((p,t)\) cell;
- a fixed primitive determinant \(T=t/(g_0h_0)\), with \(p\mid T\) and all four primitive entries \(p\)-units;
- at least \(n^{1+\delta_*/4-o(1)}\) distinct row colors sharing one lifted-root shift;
- a packing of \(\gg n^{1+\delta_*/4-o(1)}\) pairwise edge-disjoint fully rainbow physical cycles;
- a further subpower thinning making the packed edge family injective in the **integer** \(\Omega\).

The carry on a closed cycle is a coboundary and cannot be used as a new phase. By contrast, A05's mixed finite difference proves that \(\Omega\) is not a sum of one-root potentials. Equation (5) now ties this non-cocyclic coordinate to the row color by a two-to-one gap-ratio map.

The next falsifiable subgoals are:

1. bound or structurally classify large fibres of \(\lambda=\Omega/g\) on the common-\((p,t,T)\) physical family;
2. test whether such a large fibre forces a bounded-degree tracker in A03's two pinned-resultant coordinates;
3. otherwise insert the phase \(\chi(\Omega)\overline{\chi(g)}\) into A01's row-normalized cofactor-chirp / cycle-trace problem, retaining \(1/N_g\) and the actual endpoint coefficients.

The existing A03 bounded-degree tracker theorem and A01 cofactor-chirp orthogonality are candidate inputs, not automatic consequences of (5).

## 5. Scope

Equations (1)--(6) are exact algebraic identities and require no distribution hypothesis. The two-to-one ratio statement is finite-field algebra. No cancellation estimate, high-fibre bound, near-linear core, or closure of the scalar eighth is claimed.

References:
- [A05 maximal-band primitive determinant and cycle packing](https://github.com/Su-long-ai/math/blob/research/a05-deterministic-core/notes/a05-maximal-band-primitive-determinant-and-cycle-packing.md)
- [A01 light-cone factorization](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-light-cone-factorization.md)
- [A03 bounded-degree resultant trackers](https://github.com/Su-long-ai/math/blob/research/a03-resultant-energy/notes/a03-bounded-degree-resultant-trackers.md)
- [Integrator mutual translation rigidity](https://github.com/Su-long-ai/math/blob/main/notes/integrator-mutual-row-potential-translation-rigidity.md)
