# One genuine ordinary Hadamard coordinate removes the nonpure scale

**Unrestricted scalar \(E_8\) OPEN.** This is a narrower, stronger one-name receiver than [the two-anchor result](https://github.com/Su-long-ai/math/blob/02f5fb35868f9f7e874cd42f89886ca6f14d399f/notes/support-nonpure-cm-anchor-sextic.md). One actual raw root does not generally give a split genus-two curve there. In contrast an exact single *ordinary* Hadamard coordinate, among other explicit true ordinary quadratic labels below, does. The required actual label is not supplied by this theorem.

Use the same signed physical row, \(s\ne0\), Hadamard coordinates \((l,u,v,w)\), two true rational CM abscissae \(\alpha,\beta\), \(C=\alpha-\beta\), \(a=4-3\alpha+\beta,\ b=-4-\alpha+3\beta\). Put
\[
r=u/v,\quad W=\beta r^2-\alpha,\quad
R=W^2+3C^2r^2,\quad E=a r^2+b,\quad
\theta=W/(3Cr).
\]
On the live chart, \(l,u,v,w,\alpha,\beta,C,E\) are nonzero and \(r^2\ne1\): the latter is also forced by privacy of the signed slots. The exact relation, in the real raw integers, is
\[
              w=\theta l,\qquad Rl^2=3Cr^2(E v^2-16\kappa C).
\tag{1}
\]
It is valid for every fixed cubic, not just the pure limit.

## A single exact actual Hadamard coordinate

Conditional on the two actual \(\alpha,\beta\), giving one actual integer in the left column yields the actual curve shown, by (1):
\[
\begin{array}{c|l}
 l& (3CrE v)^2=3CE\big(l^2 R+48\kappa C^2r^2\big)\\
 v& (l R/r)^2=3C(E v^2-16\kappa C)R\\
 u& (l R)^2=3C(E u^2-16\kappa C r^2)R\\
 w& (W E v)^2=E(3Cw^2R+16\kappa C W^2).
\end{array}
\tag{2}
\]
Each right side is the product of a linear and a quadratic polynomial in \(r^2\), up to a nonzero constant. Its splitting field is a normal finite 2-extension (split the quadratics in \(r^2\), then adjoin all needed square roots). Its generic squarefree degree is six. To check properness of all excluded degree/discriminant equations on the actual row, scale a live pure fixture with \(ER\) squarefree, for example signed row \((1,5,-2,-7)\); the \(\kappa\) perturbations are just \(O(\lambda^{-2})\) relative to the terms with its fixed exposed absolute coordinate squared, and the actual labels tend to the pure labels. Thus for every fixed \(\kappa\) the gates are honest proper bounded-degree conditions after clearing the true denominators. On a true nonzero-score octet those conditions altogether cost \(Ln^5\): there are \(O(n^3)\) real first rows in a proper bounded-degree raw zero set, and a real nonzero score layer has at most \(Ln^2\) opposite rows.

On the remaining row apply the [normal-2-branch uniform Mordell theorem](https://github.com/Su-long-ai/math/blob/119fc694cbfe47e3d5e9e86247700a5fc6d6ae31/notes/support-uniform-2-branch-ramification-split.md), §1, to (2). Clearing rational square denominators produces a polynomial-height integral model; there are \(L=M^{o(1)}\) possible rational \(r\). The prescribed coordinate and (1) then restore \(l^2,v^2\) or one of them plus the actual remaining value, at bounded sign ambiguities. Read \(u=r v,w=\theta l\). This pays actual absolute roots; it does not merely read projective shapes.

One further admissible scalar is the real \(K=4s/l\), without knowing \(s\) or \(l\) separately. Since \(v^2=CK/(r^2-1)\), the exact equation becomes
\[
  \big(l R(r^2-1)/r\big)^2 =
     3 C^2(r^2-1)R\big[KE-16\kappa(r^2-1)\big].
\tag{3}
\]
This is an even octic whose \(r^2\) factors have degrees at most two, with generic squarefree degree eight, so the same count applies. In the pure fixture \(R(1)=4C^2\), \(E(1)=-4C\); the extra \((r^2-1)\) introduces no overlapping roots, and scaling checks the same proper gate for each fixed \(\kappa\ne0\).

## One exact homogeneous quadratic observable, in either matching block

Let the chosen nonzero rational form in either of the following blocks be fixed, of fixed polynomial coefficient height, or from a fixed finite palette. The conditional counts on the explicitly indicated branches also hold for supplied moving coefficients; the global deletion of an exceptional raw hypersurface is not automatically uniform on an arbitrary growing list of early source-dependent coefficients.

**The \((u,v)\) block.** Write the form as \(v^2 P(r)\) with \(P\) of degree at most two and read its exact actual value \(q_0\). If \(q_0=0\), then \(P(r)=0\) and only boundedly many \(r\) occur; use the fixed-\(r\) price below. Otherwise substitution into (1) gives
\[
               (l R P/r)^2=3CRP(r)\big[q_0E-16\kappa C P(r)\big].
\tag{4}
\]
Here \(R\) splits over a 2-extension, and \(P,q_0E-16\kappa C P\) each have degree at most two directly in \(r\). After removing rational square polynomial factors, the remaining branch field is still a normal 2-extension. Generically its squarefree degree is at least six: choose pure labels with \(ER\) squarefree and \(P\) coprime to both (possible for fixed nonzero \(P\) by dominance of the pure label pair and variation of all roots), and choose an actual pure geometric row with \(q_0\ne0\). Scaling makes \(q_0E-16\kappa C P\) asymptotically proportional to \(E\), so it retains simple roots away from \(RP\). Any already repeated factors of \(P\) do not destroy the six roots of those two factors. This is a proper algebraic gate, via resultants and discriminants, for each fixed form and cubic. Away from that exceptional gate the uniform point count gives \(L\) choices of \(r\), then read \(v^2=q_0/P(r)\) and use (1).

**The \((l,w)\) block.** Write the form as \(l^2 P(\theta)\), \(\deg P\le2\), and read its actual \(q_0\). Again \(q_0=0\) gives a finite ratio list, since \(\theta\) is nonconstant rational in \(r\). Set
\[
         \Phi=9C^2r^2P(W/(3Cr)).
\]
Then
\[
                  (E\Phi v)^2= CE\Phi[3q_0R+16\kappa\Phi].
\tag{5}
\]
Both \(\Phi\) and the bracket are quadratic forms in \(W,r\); split each binary quadratic over a field of degree at most two, then solve each factor, of degree at most two in \(r\). Thus the total branch field, including the even quadratic \(E\), is again a normal 2-extension. Generically \(R\) and \(\Phi\) are coprime: the two \(R\)-values of \(\theta\) are the conjugate \(\pm i/\sqrt 3\), so a rational \(P\) can share a root only if proportional to \(3\theta^2+1\). In the other cases, also choose pure generic labels with \(ER\) squarefree and \(E,\Phi\) coprime. The latter is a proper gate since the squared value \(\theta^2\) at \(r^2=-b/a\) is nonconstant as a function of the two free labels (e.g. \(-25/27\) at \((\alpha,\beta)=(2,1)\), and \(-4/9\) at \((3,1)\)). With \(q_0\ne0\) the scaled pure test makes the bracket tend to a nonzero multiple of \(R\), so the squarefree branch contains at least its four simple roots and the two simple roots of \(E\). Apply the same theorem and read \(l^2=q_0/P(\theta)\); (1) restores the actual remaining variables.

The persistent exceptional form here is exactly proportional to \(l^2+3w^2\). If \(q_0\) is its known value with the proportionality already removed, (1) directly gives the quadratic norm
\[
                       a u^2+b v^2=C(q_0+16\kappa).
\tag{6}
\]
On the live \(E v^2\ne0\) chart its right-hand side cannot be zero. Remove \(a b=0\) as the same kind of proper raw gate. The degree-two norm ideal/unit estimate pays \(L\) points \((u,v)\) of polynomial height, and their ratio reads \(\theta\); \(l^2(1+3\theta^2)=q_0\) then gives the last two raw coordinates. In all cases a finite known ratio list (including any \(q_0=0\) shortcut above) immediately pays nonpure absolute scales by the nonzero quadratic norm (1), with \(E\ne0,R>0\). For the pure case fixed ratios only fix projective shapes unless the supplied actual ordinary value fixes scale; here strict homogeneous degree and a nonzero supplied value give that scale. If the pure form is zero and the ratio fixed, do not claim this last scale.

The physical meaning is limited: two Abel traces alone read the two \(\alpha,\beta\)'s but not one of these further values. An actual projected ordinary difference, an actual quadratic form in one of the two displayed Hadamard blocks, or the real ratio \(4s/l\), would be enough **if** the existing same-row weighted source supplies it. An independent prime, a modular version, or the first physical root is not a substitute.

The [exact regression](../experiments/check_support_cm_ordinary_single_tag.js) verifies the five scale identities (including \(K\)), the two general quadratic-block identities and the direct split case on over 23,000 actual raw rows in five pure/nonpure cubics. These are receipt tests, not a signed or scalar excess instance.
