# B08 checkpoint 13 — B03 turn-code avoidance raises the middle-edge two-switch threshold to \(n^{\gamma/2-o(1)}\)

**Status: proved path-level transfer; no improved cycle-packing threshold is claimed yet.** The new input is B03 checkpoint 03. Instead of counting low-height affine lines one at a time, pull each fixed low-height value of either middle-edge switch ratio back to a bounded-degree hypersurface in the four-coordinate path code. There are only \(O(H^2)\) such values, so B03 can avoid all of them up to \(H=n^{\gamma/2-\varepsilon}\).

This gives \(n^{1+3\gamma-o(1)}\) root-private three-edge paths whose middle edge is high in **both** switches at the new threshold. The unresolved step is still converting this path family into a theta/common-boundary system or a superlinear high-high edge graph.

## 1. The carrier and the target

Work in A05's properized common exact cell
\[
(p,t,T,\eta),\qquad p\mid t,\quad t\ne0,
\]
on the two-unit sector for both switch pairings. Its physical bipartite graph has
\[
E\ge n^{1+\gamma-o(1)},\qquad \gamma=\delta_*/4>0,
\]
at most \(n\) graph vertices, and after the standard low-degree deletion every graph vertex used in the path extension has degree
\[
d(v)\ge E/(4n)\ge n^{\gamma-o(1)}.
\]
All original A05 palette labels and the rooted-record/companion multiplicity bounds remain in force.

For a middle edge in traversal orientation
\[
e_2=(X,X',c,d),
\]
use the two projective switches
\[
\alpha=\frac{X-X'}{c-d},\qquad
\beta=\frac{X-c}{X'-d}\quad(\bmod p).
\]
The two-unit conditions make all four gaps in these ratios nonzero modulo \(p\). Reversing a native edge preserves the height of \(\alpha\) and replaces \(\beta\) by its reciprocal, so the simultaneous height condition is orientation-independent.

Define
\[
\mathcal R_H=\{\lambda\in\mathbb F_p^\times:H_p(\lambda)\le H\}.
\]
A primitive numerator/denominator pair of height at most \(H\) gives
\[
|\mathcal R_H|\ll H^2.
\tag{1}
\]

## 2. A fixed low switch value is a bounded-degree condition on the middle edge

Depress and normalize the cubic over \(\mathbb F_p\) to
\[
P(u)=u^3+\kappa u.
\]
The affine change preserves every ratio of root differences. Since \(p\mid t\), the middle-edge equation reduces modulo \(p\) to
\[
P(X)-P(X')-P(c)+P(d)=0.
\tag{2}
\]

Fix \(\lambda\in\mathbb F_p^\times\).

If \(\alpha=\lambda\), then
\[
X'=X-\lambda(c-d).
\]
Substitution into (2) gives
\[
\boxed{
G_{\alpha,\lambda}(c,d)
=P(X-\lambda(c-d))-P(X)+P(c)-P(d)=0.
}
\tag{3}
\]

If \(\beta=\lambda\), then
\[
X'=d+(X-c)/\lambda,
\]
and (2) gives
\[
\boxed{
G_{\beta,\lambda}(c,d)
=P(d+(X-c)/\lambda)-P(X)+P(c)-P(d)=0.
}
\tag{4}
\]

Both are polynomials of degree at most three. Writing \(A=X-\lambda c\) and \(B=(X-c)/\lambda\), their exact expansions as polynomials in \(d\) are
\[
\begin{aligned}
G_{\alpha,\lambda}
={}&(\lambda^3-1)d^3+3\lambda^2A\,d^2\\
&+\{3\lambda A^2+\kappa(\lambda-1)\}d
+A^3+\kappa A-P(X)+P(c),
\\[1mm]
G_{\beta,\lambda}
={}&3B\,d^2+3B^2d+B^3+\kappa B-P(X)+P(c).
\end{aligned}
\tag{5}
\]

The second polynomial is nonzero on the two-unit chart because \(c\ne X\), so \(B\ne0\). For the first polynomial, if \(\lambda^3\ne1\) its cubic coefficient is nonzero; if \(\lambda^3=1\), its quadratic coefficient is nonzero unless \(c=X/\lambda\). At that one exceptional \(c\)-value the remaining coefficients are still nonzero except on the explicitly described \(\kappa(\lambda-1)=0\) exceptional slice. Thus \(G_{\alpha,\lambda}\) is a nonzero polynomial in the independent variables \((c,d)\); its possible identically-zero *vertical slice* occurs at at most one \(c\) for each \(\lambda\).

In particular, neither low-switch condition is an identity on the two-parameter family of middle-edge companion roots.

## 3. Pull back to B03's four-coordinate code

For a three-edge path
\[
e_1=(X_1,X_2,c_1,d_1),\quad
e_2=(X_2,X_3,c_2,d_2),\quad
e_3=(X_3,X_4,c_3,d_3),
\]
B03's code is
\[
(D_1,Q_1,D_2,Q_2),\qquad
D_1=P(d_1)-P(c_2),\quad Q_1=P[d_1,c_2],
\]
\[
D_2=P(d_2)-P(c_3),\quad Q_2=P[d_2,c_3].
\]

On the generic p-unit chart, the two turn codes recover \((d_1,c_2)\) and \((d_2,c_3)\) with at most two choices each. The middle-edge equation then recovers \(P(X_3)\), hence \(X_3\), with at most three choices. This is B03's twelve-branch bound.

Take the bounded-degree norm/resultant of \(G_{\alpha,\lambda}(c_2,d_2)\), respectively \(G_{\beta,\lambda}(c_2,d_2)\), over these at most twelve branches. After clearing the fixed p-unit denominators this gives nonzero polynomials
\[
F_{\alpha,\lambda}(D_1,Q_1,D_2,Q_2),\qquad
F_{\beta,\lambda}(D_1,Q_1,D_2,Q_2)
\tag{6}
\]
of degree bounded independently of \(p,n,\lambda\). They are nonzero because the turn-code map is generically finite-to-one and dominant in the independent companion variables \((c_2,d_2)\), while (3)–(5) are nonzero polynomials there. Every actual path whose middle edge has \(\alpha=\lambda\) or \(\beta=\lambda\) lies on the corresponding norm hypersurface.

The exceptional vertical slice \(c_2=X_2/\lambda\) in (5) is not a zero polynomial in the four code variables. It is one bounded-degree exceptional component, precisely the type of fixed-endpoint slice removed in B03's sequential curve argument. The \(\beta\)-exception \(c_2=X_2\) is already excluded by the second row-unit condition.

## 4. Avoid all low-height values simultaneously

For every \(\lambda\in\mathcal R_H\), put both polynomials from (6) into one menu. Its size is
\[
S\le 2|\mathcal R_H|\ll H^2.
\]
Choose
\[
H=n^{\gamma/2-\varepsilon},\qquad 0<\varepsilon<\gamma/2.
\]
Then
\[
S\ll n^{\gamma-2\varepsilon}
\le n^{\gamma-\varepsilon}
\]
for large \(n\), within B03 Theorem 2's admissible menu size.

Apply B03's sequential four-coordinate hypersurface avoidance separately at each fixed middle graph anchor \(X_2\). Its proof is uniform in the anchor: the first-turn exceptional endpoint set has bounded size per polynomial, and after the first code is fixed the second-turn exceptional endpoint set also has bounded size per polynomial. Since \(S=o(n^\gamma)\), these losses are negligible against the \(n^{\gamma-o(1)}\) extension degree.

Summing the surviving paths over the at most \(n\) middle anchors gives
\[
\boxed{\#\mathcal P_{\rm HH}\ge n^{1+3\gamma-o(1)}.}
\tag{7}
\]
Every retained path is root-private and retains the A05 rainbow labels, and its middle edge satisfies
\[
\boxed{
H_p(\alpha)>n^{\gamma/2-\varepsilon},
\qquad
H_p(\beta)>n^{\gamma/2-\varepsilon}.
}
\tag{8}
\]

This is a path-level result, not merely a count of possible modular ratios: every path is an actual three-edge path in the A05 physical graph, with its true integer roots, exact common selectors, and two exact turn increments.

## 5. Exact finite regression

The standard-library regression
\`low_height_switch_code_pullback_checks.py\` checks the coefficient expansions (5), the exact exceptional \(\alpha\)-slice, the excluded \(\beta\)-slice, and the implications (3)–(4) over four prime fields and several depressed cubics.

It is a finite algebraic regression. The asymptotic path count uses B03 checkpoint 03 and A05's already-proved root-private extension hypotheses.

## 6. What this does and does not close

**New:** the middle-edge two-switch threshold in a large root-private path family rises from the B08 cycle-transfer exponent \(\gamma/3-\theta\) to \(\gamma/2-\varepsilon\).

**Not yet proved:** the paths in (7) are not asserted edge-disjoint across the family, and the middle-edge map can have many path preimages. Thus (7) alone does not give \(n^{1+\gamma-o(1)}\) distinct high-high edges and does not yet permit Janzer cycle extraction at the stronger threshold.

The existing B08 checkpoint 09 remains the accepted cycle result: \(n^{1+\gamma-o(1)}\) fully A05-rainbow edge-disjoint even cycles with both switch heights \(>n^{\gamma/3-\theta}\).

### Next target — close the path-to-theta interface

Use the new high-high path family to build a theta / common-boundary system in which:
1. the three paths have the same graph boundary vertices;
2. the two outer path maps cancel or are fixed by common boundary records;
3. the middle-edge jet is the only varying local germ;
4. the B03 code avoidance makes the resulting three-path jet determinant nonzero.

A separate combinatorial multiplicity bound is still required before treating the path family as a cycle packing. Do not silently replace path count by distinct middle-edge count.

No primary A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.
