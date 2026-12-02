# Two switched gaps at the maximal first-prime cell

**Proved restricted counting statements; unrestricted scalar eighth OPEN.** Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\), \(P(X)=aX^3+bX^2+cX+d\) fixed and \(a\ne0\). Fix \(t\ne0\) of polynomial height and a prime \(p>3\), \(p\nmid a,\ p\mid t\). Count ordered actual records
\[
     P(x)-P(y)-P(z)+P(w)=t,\quad j=x-y,\quad j'=z-w,\quad
     g=P(x)-P(y)\bmod p\ne0,\quad jj'\not\equiv0\bmod p.
\]
Set \(B=1+M/p\). Assertions containing \(M^\epsilon\) hold for every fixed \(\epsilon>0\); constants depend on \(P,\epsilon\) (and fixed tracker degree if present). A nonzero prescribed integer cubic difference has \(M^{o(1)}\) integral lifts: its signed gap divides the difference and then the base root satisfies a genuine quadratic. A fixed nonzero **depressed** cubic pair sum has the same property, by factoring out the sum of the two depressed roots. At the critical scale \(M/p=n^{o(1)}\). No assumption of independent rows or random incidence.

## 1. Low projective heights already cost linear scale

Put \(\alpha=j/j'\pmod p\). If \(k\alpha=m\pmod p\) with primitive signed integers \(k,m\), \(p\nmid km\), \(\max(|k|,|m|)\le H\), then \(kj-mj'=p u\) for at most \(O(1+HM/p)\) integer \(u\). Each such *affine line in the true two gaps* costs \(O(M^\epsilon n)\) by the established [fixed-level curve cut, §6](long-affine-cubic-projection-witnesses.md#6-a-fixed-level-joint-ordinarycurved-curve-cut); its proof uses arbitrary integer cubics after the fixed depressed-coordinate change and reversing the second chord. Explicitly, with \(u\) fixed,
\[
 j' \mid k^3\{P(x)-P(x-pu/k)-t\}.
\]
The integer on the right is either a nonzero constant (\(u=0\)) or a nonconstant polynomial in \(x\). Outside at most two exceptional \(x\), a signed divisor gives \(j'\), then \(j\), then a quadratic fixes the remaining endpoint. At each exceptional \(x\) choose \(y\in A\) and finish using the prescribed nonzero complementary score (it is also \(g\bmod p\)). Thus any single low-height slope costs \(O(M^\epsilon n(1+HM/p))\); **all** slopes of height at most \(H\le M^{O(1)}\) cost \(O(M^\epsilon n[H^2+H^3 M/p])\). If \(j,j'\) have supplied common divisor \(h\) coprime to \(p\), or run in fixed shorter windows, the lift-count factor is \(1+(|k|\operatorname{width}(j)+|m|\operatorname{width}(j'))/(hp)\). The per-line exponent is sharp on the published A08 affine family (\(\alpha=211\)); this is an application of the older curve theorem, not a new general resultant bound. For a cell with \(n^{1+\sigma-o(1)}\) physical records at critical scale, every \(H=n^{\sigma/3-\epsilon_0}\) with \(\epsilon_0>0\) leaves that exponent of records outside the low-height union (when the threshold is at least one).

## 2. An arbitrary-height pair of switch ratios has a linear fibre

Discard \(\alpha=1\), paid by §1; the generic Jacobi branch already excludes it. With \(r=z-w\ne0\bmod p\) put \(L=(y-w)/r\). Normalize the crossing ratio projectively:
\[
 \beta=[x-z:y-w]=[L+\alpha-1:L]\in\mathbb P^1(\mathbb F_p).
\]
For each \(\alpha\ne1\) this determines \(L\), including \(\beta=\infty\) (then \(L=0\)); \(\beta=1\) is impossible. At anchor \(w\), the other residues are \(w+(L+\alpha)r,w+Lr,w+r\). The scalar equality mod \(p\), after division by \(r\), reads
\[
 (\alpha-1)P'(w)+(3aw+b)((L+\alpha)^2-L^2-1)r
       +a((L+\alpha)^3-L^3-1)r^2=0.                 \tag{1}
\]
If \(P'(w)\ne0\bmod p\), a *given* joint shape \((\alpha,\beta)\) permits at most two radii \(r\), regardless of the heights of either ratio. Each \(r\) admits \(O(B)\) actual \(z\); the exact integer \(t\) fixes \(P(x)-P(y)=t+P(z)-P(w)\ne0\), with divisor-many choices. There are at most \(O(B)\) critical actual anchors; for them choose \(z\) freely, with the same completion. Consequently for **arbitrary evolving lists depending on the actual anchor**,
\[
 \#\{\text{hits on shape lists }\mathcal L_w\}
 \ll M^\epsilon B\left(n+\sum_{w:\,P'(w)\ne0\bmod p}|\mathcal L_w|\right).       \tag{2}
\]
There is no requirement that the lists be global across rows. A fixed pair has \(O(M^\epsilon nB)\) records. On the sector where both first-prime row colors are units, the corresponding two Jacobi quantities \(\Omega/g\) and its signed crossing analogue determine at most four joint shapes, because \(v\mapsto v-v^{-1}\) is at most two-to-one. The projective gap formulation remains valid even without the second row-color unit. The near-quadratic-height family thus cannot concentrate in a subpower number of these *joint* directions even if the list is chosen separately at each anchor. This is not a one-shot bound for all \(\beta\) at one high-height \(\alpha\).

## 3. Moving rational predictions in the other switch at fixed alpha

Fix any single \(\alpha\ne0,1\), with no height restriction. Set in \(\mathbb F_p\)
\[
 w_0=w+b/(3a),\ y_0=y+b/(3a),\quad K=c/a-b^2/(3a^2).
\]
Equality of the two raw scores mod \(p\), with \(x-y=\alpha r\) and \(z-w=r\), is the conic
\[
  3\alpha(y_0+\alpha r/2)^2
    =(1-\alpha^3/4)r^2+3w_0r+3w_0^2+(1-\alpha)K.     \tag{3}
\]
Its right side has discriminant
\[
 D_\alpha(w)=(\alpha-1)\{3(\alpha^2+\alpha+1)w_0^2-(\alpha^3-4)K\}.
\]
If \(D_\alpha(w)\ne0\) this right side is not a square even up to constants in \(\overline{\mathbb F_p}(r)\): either it is linear or it has two simple roots. The conic is geometrically irreducible and has **no rational branch over the scale \(r\)**. An arbitrary list of \(J_w\) independently chosen rational predictions for \(y-w\) as functions of \(r\), of degree at most \(d_0\), therefore meets it in \(O_{d_0}(J_w)\) radii where the predictions are defined (clear denominators; the resulting polynomial of degree at most \(2d_0+2\) is nonzero). This includes moving predictions for the crossed ratio \(\beta=\psi(r)\): solve \(y-w=(\alpha-1)r/(\psi(r)-1)\); \(\infty\) gives zero, \(\beta=1\) never contributes, and poles can be handled separately at the same bounded cost. Equally, any bounded-degree implicit plane tracker not containing (3) has its Bézout budget. With \(O(B)\) actual \(z\)'s per radius, finish by the exact difference as in §2.

Unless \(D_\alpha\) vanishes identically in the anchor, there are at most two exceptional anchor residues, paid altogether by \(O(M^\epsilon nB)\) even without any predictions. The only identically exceptional case at these primes is \(K=0,\ \alpha^2+\alpha+1=0\) in \(\mathbb F_p\). Here (3) splits explicitly since \(\alpha^3=1\):
\[
 y_0+\alpha r/2=\pm\alpha(w_0+r/2).
\]
The plus sign gives \(y_0=\alpha w_0,\ x_0=\alpha z_0\); the minus sign gives \(x_0=-\alpha w_0,\ y_0=-\alpha z_0\), where \(x_0,z_0\) are translated likewise. In the plus case pin \(z\), giving \(O(B)\) choices of \(x\); in the minus case pin \(w\), giving \(O(B)\) choices of \(x\). Complete the other pair by the exact difference in the plus case and by the exact sum in the minus case. For the latter use the global integer normalization \(X=3ax+b,\ f(X)=X^3+(9ac-3b^2)X\), in which \(27a^2P(x)=f(X)+C_P\). A specified nonzero value of \(f(Y)+f(Z)\) has divisor-many lifts. If a specified complementary score in either case vanishes, fix the *opposite* nonzero score first (the total \(t\ne0\)), with divisor-many lifts, and then the vanishing pair costs \(O(n)\). These arguments still work when \(K\) vanishes only mod \(p\), not over the integers.

It follows that for a fixed arbitrary-height \(\alpha\) the count of hits on these moving rational forecasts is
\[
       \ll_{d_0,P,\epsilon} M^\epsilon B
       \left(n+\sum_{w:\,D_\alpha(w)\ne0}J_w\right).       \tag{4}
\]
In the identically split case the **whole slope fibre** is \(O(M^\epsilon nB)\) with no tracker at all. Formula (4) is stronger than listing constant second shapes: the prediction can vary with the radius. The nonconstant quadratic branches are not rational functions of the chosen scale even though the conic is rational after a change of parameter. Substituting an unrestricted conic parametrization as if its parameter were the physical gap \(z-w\) would be invalid.

## 4. What is still missing

A fixed common \((p,t,T)\) in main contains \(n^{1+\delta/4-o(1)}\) distinct rows with a genuinely superlinear rainbow physical graph. The above bounds restrict affordable charts and forecasts; they do not prove that the unsupplied, varying slopes in that graph lie on them, that the equally admissible irrational quadratic branch is rare over the integers, or that the signed cofactor trace cancels. The finite [regression](../experiments/support_two_switch_checks.js) tests the identities and exceptional split over genuine modular roots, not the asymptotic theorem. See [main's Jacobi bridge](integrator-cofactor-row-color-jacobi-bridge.md) and the [existing exact coordinate hypersurface bound](adaptive-gap-cofactor-hypersurface.md).
