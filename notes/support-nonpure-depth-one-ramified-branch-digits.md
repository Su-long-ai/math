# Two depth-one ramified branch digits pin the actual non-pure switch shape

This is a local arithmetic refinement of the [exact non-pure switch](support-nonpure-rooted-smooth-switch-branches.md), not a statement that the original closed walks must share branch digits. On a genuine clean depth-one native prime, the clustered branch roots near the two derivative-critical bases are never rational, and the first two ramified digits of either cluster determine the exact residue shape up to bounded ambiguity. A prescribed two-digit menu is payable at the original eighth scale.

Let \(f(X)=X^3+\kappa X,\ \kappa\ne0\) with normalized polynomial-height integer coefficients. Use the exact row \(t=f(A)-f(B)-f(Y)+f(X)\ne0\), \(h=Y-X\), and the unscaled physical moments \(H,C,D\) of the cited note. The exact characteristic-zero source model is
\[
                 G_b(r)=D r^3+3b C r^2+(3b^2+\kappa)H r=t .
\]
Take an actual native prime \(p\parallel t\), \(p\nmid6\kappa H C D\mathcal D\) where \(\mathcal D=9C^2-12HD\). Require literal root injection on the marked support. The fixed extra unit tests are allowable: \(H=h(\alpha-1),C=h^2A_1,D=h^3A_2,\mathcal D=h^4(9A_1^2-12A_2(\alpha-1))\), so their modulo-\(p\) failure is covered by the [native physical-polynomial cut](support-native-physical-polynomial-prime-cut.md). Here \(\alpha=(A-B)/h,L=(B-X)/h\). These units also imply geometric smoothness here: the exact affine singularity test \(16\kappa^3H^4-9t^2\mathcal D\) is a \(p\)-unit, and the three infinity points are distinct. No replacement of a higher-depth native prime by a depth-one prime is asserted.

## 1. The two ramified clusters and their actual digits

Modulo \(p\) the source discriminant (in \(r\)) is
\[
        H^2(3b^2+\kappa)^2\big(\mathcal D b^2-4\kappa D H\big).
\]
At either \(\beta\) satisfying \(3\beta^2+\kappa=0\), its final bracket is \(-3\kappa C^2\), a unit. Work over an unramified extension \(K_0/\mathbb Q_p\) containing this lifted \(\beta\) and the square root appearing below. Write \(\pi=\sqrt t\), so \(v_p(\pi)=1/2\); fix the choice of \(\pi\) once for the common exact level and orientation. Substitute \(b=\beta+\pi U,\ r=\pi V\) into \(G_b=t,\ G_b'=0\). After division by \(\pi^2,\pi\) respectively the system becomes
\[
\begin{aligned}
 3(\beta+\pi U)C V^2+(6\beta U+3\pi U^2)HV+\pi D V^3&=1,\\
 6(\beta+\pi U)CV+(6\beta U+3\pi U^2)H+3\pi D V^2&=0.
\end{aligned}
\]
At \(\pi=0\) it has the two solutions
\[
                U=\ell,\quad V=\rho=-H\ell/C,\qquad
                \ell^2=-C/(3\beta H^2).
\]
The Jacobian determinant is a unit since the first derivative in \(V\) is zero there, the first derivative in \(U\) is \(6\beta H\rho\), and the second derivative in \(V\) is \(6\beta C\). Thus formal Hensel gives the two branches, convergent after specializing the formal \(\pi\) to \(\sqrt t\). In
\[
                     b=\beta+\ell\pi+m\pi^2+O(\pi^3)
\]
the second digit is \(m=D/(18\beta^2 H C)\). To verify this, write \(r=\rho\pi+\sigma\pi^2+O(\pi^3)\). The coefficient of \(\pi^3\) in \(G_b-t\) loses its \(\sigma\) terms by the already established first critical equation; dividing by \(\rho\) leaves \(D\rho^2+6\beta Hm=0\), giving the formula. The two signs of \(\ell\) have the same \(m\).

Both branches have \(v_p(b-\beta)=1/2\), so neither lies in \(\mathbb Q_p\) (even after viewing the integer-valued valuations in the unramified extension containing \(\beta\)). There are two such branches near each of the two distinct bases. The remaining two branch values lift the two distinct roots of the quadratic bracket, which are nonzero and avoid the two bases. In particular there are at least four nonrational finite branch values; if \(4\kappa D H/\mathcal D\) is nonsquare modulo \(p\), there are no \(\mathbb Q_p\)-rational branch values at all. All six are simple under the displayed unit conditions. Independently, a triple interpolation root would require \(r=-bC/D\), \(tD^2=-b^3C^3\), and \((3b^2+\kappa)H=3b^2C^2/D\). The first valuation gives \(v_p(b)=1/3\), making the last equation unit versus strict positive valuation.

## 2. The two digits fix finitely many actual shape labels

Prescribing the two digit residues at a fixed \(\beta,\pi\) determines
\[
                      c=C/H^2,\qquad d=D/H^3 \pmod p
\]
by \(\ell^2=-c/(3\beta)\) and \(m=d/(18\beta^2 c)\). Equality of an exact common \(b\) in the same clustered branch implies equality of these two digits. For the second comparison, choose the **same** unramified first-digit lift of the common \(\ell\bmod p\) and subtract it times \(\pi\). Changing that lift by a multiple of \(p\) contributes only \(O(\pi^3)\), so it does not change the second digit modulo \(p\).

For \(s=\alpha-1\ne0\bmod p\), these fixed residues give \(A_1=cs^2,\ A_2=ds^3\). The true shape identity
\[
              4\alpha(A_2+1)=3(A_1+1)^2+\alpha^4
\]
reduces after removing \(s^2\) to
\[
                  (-3c^2+4d-1)s^2+(4d-4)s-6(c+1)=0.
\]
It is identically zero only at \(c=-1,d=1\). That case would give \(\mathcal D=9C^2-12HD\equiv-3H^4\bmod p\), hence \(K\equiv0\bmod p\) by the [native cross-gap product identity](support-b04-leading-discriminant-moment-bridge.md). This is impossible on four distinct root-injective actual residues. So there are at most two choices of \(s\), and \(A_1\) determines \(L\) for each since \(\alpha\ne0\).

If the incoming physical anchor \(X\) is fixed, the exact native level \(p\mid t\), together with \(h\ne0\), gives
\[
                A_2 h^2+3 A_1 X h+(\alpha-1)(3X^2+\kappa)=0\bmod p .
\]
Since \(A_2\) is a unit, at most two \(h\) residues are possible. The whole actual quadruple is fixed by \(X,h,\alpha,L\) modulo \(p\), and the marked support has at most one physical representative of each raw residue. This gives at most four true rooted edges per prescribed digit-pair label. There are \(O(n)\) possibilities if the new true physical anchor is not fixed. After exposing the previous full actual row and native mark, this is \(O(n)\) partners, with \(n^4\) preceding row choices and divisor-many \(p\mid t\). The same \(n^5M^{o(1)}\) budget handles a subpower menu of specified digit pairs. Reverse traversal uses the reversed native sign and its own fixed \(\sqrt t\) convention.

This is a local rooted capture of *two* branch digits, not an assumption that the recurrence of the entire cycle keeps those digits fixed. Neither a shared ordinary carry nor a shared primitive determinant alone is a comparison of these Puiseux digits.

[Exact regression](../experiments/check_support_nonpure_ramified_branch_digits.py) audits the Hensel leading equations, the shape inverse, and a genuine four-distinct \(p\parallel t\) fixture. No scalar closure is asserted.
