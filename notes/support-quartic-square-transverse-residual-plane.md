# A transverse square residual plane is paid on the actual double-loss quartic

**Unrestricted scalar eighth moment OPEN.** Take an actual supplied geometrically integral raw type \((3,4)\) concentrated carrier with selected physical losses \((\mu_i,\mu_j,\mu_k)=(2,0,0)\) and genuine \(k_j=k_k=2\). The genuine boundary is \(H=2D_i+2E\), where \(E=(L=0)\) is a plane section of the fixed smooth Fermat surface and \(L\) is a nonzero rational linear form. If the two sections \(E\cap D_j,E\cap D_k\) have three distinct points each, all outside \(D_i\), and their two triad lines in \(L=0\) are distinct, the original unary cost is \(Ln\). They may share a point with each other. There is no global normality assumption and no fourth selected head. Exceptional plane contacts not meeting these conditions are not asserted. The nonsquare residual was paid [separately](https://github.com/Su-long-ai/math/blob/e3eef27986f2c022fd23168a4a590533f67d815e/notes/support-quartic-nonnormal-nonsquare-residual-conic.md).

Use the same physical raw \(x_h=X_h/W\) on the true signed smooth \(V_C\) and the same causal weight/exception ledger as in [the asymmetric double-axis price](https://github.com/Su-long-ai/math/blob/a2f1ccea8fdd767c9c1bba2acf1d649f796eb309/notes/support-quartic-asymmetric-double-axis-divisor.md). In particular \(D_h=(X_h=0)|_{V_\infty}\), and all local fields are evaluated on true generic physical-head normalized graphs. Put \(\mathcal L=L(x_1,\dots,x_4)\) on \(W=1\).

## 1. Exact square completion across the true plane contacts

Normalize the quartic top to \(X_i^2 L^2\) and subtract genuine multiples of \(V_C\) as needed. The physical fixed loss two at \(D_i\) forces \(Q_W|_{D_i}=0\) (a nonzero transverse \(W\) derivative would make the actual fixed loss one). Thus the equation is
\[
                           Q_4=X_i^2 L^2+W X_i B_2+W^2 Q_2
\]
for literal quadratic forms \(B_2,Q_2\). At the two triads \(E\cap D_j,E\cap D_k\), \(X_i\ne0\) and the true normalized head graphs have rank two. As before, \(B_2(P)\ne0\) would make the graph Eisenstein with residue degree one; hence \(B_2\) vanishes at all six marked incidences. Its restriction to \(L=0\) therefore vanishes on the two distinct literal triad lines (each has three distinct zeros and the degree is two). We can write \(B_2=L L_1+a X_jX_k\), with \(L_1\) an ambient linear form and \(a\in\mathbf Q\), absorbing \(W\)-terms in \(Q_2\). With \(\Delta=L_1^2-4Q_2\) we obtain the exact identity
\[
                 (2X_i L+W L_1)^2=W^2\Delta-4a W X_i X_jX_k .
\]
This is an identity for the actual quartic equation, not an algebraic substitution for its rows.

## 2. The nonsilent mixed coefficient gives a fixed true divisor

First let \(a\ne0\). At a contact \(P\in E\cap D_j\) the true graph \(X_j=tW\) has \(L=WV\) on its branches, by the same dominance of the square for any valuation of \(L\) smaller than one. Transversality of the contact on the smooth Fermat curve makes \(L,W\) a valid local chart after taking the generic slice. The quadratic residue equation is
\[
                Z^2=\Delta(P)-4a X_i(P)X_k(P)t,\qquad Z=2X_i(P)V+L_1(P).
\]
There is a contact with \(X_k(P)\ne0\), since the two triad lines are distinct, and at any such point the finite branch value of the **actual** degree-two field is \(r_j=\Delta(P)/(4a X_i(P)X_k(P))\). It is the same at every contact with nonzero \(X_k\) and is rational: the actual quadratic head field over \(\mathbf Q(t)\) has one finite geometric branch place and conjugacy fixes it. At a shared point with \(X_k(P)=0\), the residue would split unless \(\Delta(P)=0\), so the same quadratic equality \(\Delta(P)=4a r_j X_i(P)X_k(P)\) holds there as well. Three distinct points now give the literal equality on the line \(L=X_j=W=0\); analogous reasoning gives it with \(k\) in place of \(j\). On the plane \(L=W=0\) we obtain
\[
                  \Delta=4a X_i(r_k X_j+r_j X_k)+dX_jX_k .
\]

At a contact \(P\in D_i\cap D_j\) use the actual graph \(X_j=tW\), \(X_i=WV\). It has rank two and \(L(P),X_k(P)\ne0\). The true \(Z\)-equation is \(Z^2=\Delta-4aV X_jX_k\), where \(Z=2 V L+L_1\). Thus \(\Delta(P)=0\) to avoid two constant leading roots, likewise on the other \(D_i\cap D_k\) triad. Their lines force \(\Delta|_{X_i=W=0}\) to be proportional to \(X_jX_k\), with the same coefficient \(d\) by comparison on \(X_i=L=W=0\) (that line is contained in neither \(X_j=0\) nor \(X_k=0\) by the off-\(D_i\) hypothesis). Consequently the exact global form is
\[
 \Delta=4a X_i(r_k X_j+r_j X_k)+dX_jX_k+e X_iL+W\beta+\gamma W^2,
\]
where \(\beta\) is a literal raw linear form.

At \(D_i\cap D_j\), the \(W\)-first jet of the true equation, after square completion at the double root, is unchanged by critical displacement and equals
\[
         (d-4aV_0)X_k(P)t+4a r_j V_0 X_k(P)+eV_0 L(P)+\beta(P),
                    \qquad V_0=-L_1(P)/(2L(P)).
\]
To check that no moving-coordinate derivative is omitted, the genuine cubic has zero first derivative in the two vanishing slots \(X_i,X_j\) and in \(W\) at the centre: the other normalized coordinates move by \(O(W^2)\). A nonzero first jet would give ramification and residue degree one. So \(L_1=\ell_i X_i+\ell_E L,\ d=-2a\ell_E\) from the two \(D_i\)-triads, and the constant jets on both yield the actual linear form
\[
                  \beta=2a\ell_E(r_k X_j+r_j X_k)+
                                      (e\ell_E/2)L+\beta_i X_i .
\]
With \(U=x_i+\ell_E/2,\ A=\ell_i\ell_E/2\), the original equation is precisely
\[
 U^2(2\mathcal L+\ell_i)^2 =
 U\left[-4a(x_j-r_j)(x_k-r_k)+(e+4A)\mathcal L+\beta_i+4a r_jr_k+2A\ell_i\right]
                       +\gamma-\beta_i\ell_E/2-A^2 .
\]
This is the same **literal polynomial calculation** as in the cited asymmetric axis, with the actual affine form \(\mathcal L\) replacing the raw coordinate \(x_j\) of that note. If the constant on the right is zero, the genuine quartic factors by the actual linear \(U\), impossible on a geometrically integral genuine type \((3,4)\) carrier. Otherwise clear bounded-height denominators: a fixed scaled integer \(U\) divides a fixed nonzero polynomial-height integer. Hence there are \(L\) possible actual \(x_i\)'s, giving \(Ln\) by the same fixed-head raw grid curve count.

## 3. The silent mixed coefficient gives a literal factorization

Now \(a=0\). At all the true \(D_i\)-triads the genuine graph from the preceding paragraph still has rank two. Its leading \(\Delta(P)\) must be zero and its \(Wt\) coefficient must also vanish (a first nonzero \(W\) term has residue degree one). At \(D_i\cap D_j\) that coefficient is the literal \(\Delta_{X_j}(P)\); the other ambient raw coordinates have no first movement as just noted. Vanishing of \(\Delta(P)\) at all six incidences forces \(\Delta|_{X_i=W=0}=d X_jX_k\), and the \(Wt\) test forces \(d=0\). Thus \(\Delta|_{W=0}=X_i L'\) for some linear \(L'\).

At either \(E\)-triad, \(\Delta(P)=0\) to prevent a splitting of the leading quadratic. Since \(X_i(P)\ne0\), \(L'\) vanishes on both literal triad lines, so \(L'\) is proportional to \(L\). Write \(\Delta=c X_iL+W\beta+\gamma W^2\). At \(D_i\)-triads the \(W\)-constant jet is \(cV_0L(P)+\beta(P)=-cL_1(P)/2+\beta(P)\), hence \(\beta=c L_1/2+\lambda X_i\). Therefore
\[
                 \Delta=(c/2)(2X_iL+W L_1)+W(\lambda X_i+\gamma W).
\]
At an actual \(E\)-contact, use \(L=WV\) and \(Z=2X_iV+L_1\). After exact division its equation becomes \(Z^2=W[(c/2)Z+\lambda X_i+\gamma W]\). The \(W\)-first term at \(Z=0\) is \(\lambda X_i(P)\), so rank-two residue forces \(\lambda=0\). The entire equation is now a literal product of two geometric quadrics in \(2 X_iL+W L_1\) and \(W^2\), again incompatible with this carrier's irreducibility.

These exhaust the stated transverse square-plane class, and the \(Ln\) count uses only the original opposite true level weights. Neither the degenerate tangent/intersecting physical contacts outside the hypotheses, nor every quartic surface, are covered here.

[Exact regression](https://github.com/Su-long-ai/math/blob/90dfe8221f06d17d07dfa13d0c9196161c50e1a7/experiments/check_support_quartic_square_transverse_plane.py) verifies 1489 actual split-plane contact ranks, including 675 shared-triad examples. The shifted affine polynomial identity is the symbolic regression of the linked asymmetric-axis argument.
