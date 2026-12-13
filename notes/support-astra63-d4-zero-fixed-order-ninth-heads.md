# Class-four ninth footprints with a zero fixed order

**Supplied class-four cuts only.** Work at the same critical height and genuine signed four-score transfer as the [connected ninth-fibre note](https://github.com/Su-long-ai/math/blob/adb204d8/checkpoints/original-connected-ninth-fibre-cubic-colours.md). Assume at least one connected geometric ninth head, and not all four fixed orders are one. In this class a ninth head cannot be doubled; a zero-order head is a doubled sextic or a quadruple plane. We use the existing quadratic-base arithmetic for a genus-zero doubled-sextic base; the remaining clean bases have positive genus. We assume every raw coordinate pair is algebraically independent, as in the bounded-divisor reduction. The case with no ninth head and the all-order-one case are separate. No scalar bound or supplied-cut existence assertion follows.

Let \(v_i\) be the fixed multiplicity along the plane Fermat curve \(E_i=\{X_i=t=0\}\) at infinity of the true cubic score threefold. Then \(\sum_i v_i\le4\). A ninth head has \(v=1\); thus not-all-one gives at least one zero order. On such a zero head \(i\), the stationary boundary \(P_4|_{E_i}\) is a \(b_i\)-th power divisor: the generic boundary is fixed, and the conjugate movable curves have equal boundary divisors by the finite-support monodromy argument. Here \(b_i=2\) or \(4\). We use that the three coordinate-zero triples on each \(E_i\) are disjoint and reduced.

## 1. A pair of unramified zero heads cannot have these boundaries

For a zero doubled-sextic head with positive-genus base unramified over infinity, normalize its two conjugate true quadric factors by their identical constant boundary. The stationary finite-place norm argument of [the eighth-stratum note](https://github.com/Su-long-ai/math/blob/2601402fd704951f49b116479114f0a7c02ba013/checkpoints/original-d8-invariant-elliptic-two-clean-heads.md) gives a constant scalar \(\lambda_i\) and
\[
                \lambda_i P=G_i^2-\Delta_i L_i^2
\]
with polynomial coefficient vectors: both primitive nonzero boundary vectors have minimum finite valuation at most zero, their product has no finite pole, and the constant norm scalar has no zero. No cube gauge issue arises in the degree-two factors. The growth of each factor at an infinity is exactly two, since its boundary supplies degree two, their product has degree four, and minimum valuation is multiplicative on the integral scaled Fermat model. Therefore \(\deg G_i\le2\), \(\deg L_i+\deg\Delta_i/2\le2\), and \(L_i\ne0\). Unramified positive genus gives \(\deg\Delta_i\ge4\) even, so equality forces degree four and a nonzero constant \(L_i\).

Normalize the leading means by the constant squares over \(\mathbb C\). For two such heads \(i,j\), subtracting their leading identities gives
\[
       (\bar G_i-\bar G_j)(\bar G_i+\bar G_j)
                        =c_iX_i^4-c_jX_j^4,\qquad c_ic_j\ne0 .
\]
There are four distinct hyperplane factors on the right. At most one of their sections on the Fermat surface can be reducible: a section \(X_i=\zeta X_j\) is a smooth plane Fermat cubic unless \(1+\zeta^3=0\), while the four ratios differ by fourth roots of unity. At least three irreducible hyperplane sections must be assigned to the two quadratic factors. One factor therefore contains two and equals their product up to constant, by matching divisor class. Cancelling gives the same conclusion for the other. Hence both \(\bar G_i,\bar G_j\) are quadratics in \(X_i,X_j\). Their restrictions to \(E_i,E_j\) respectively are the actual normalized quadratic boundaries up to constant; in particular a boundary at \(i\) involving two other coordinate directions cannot occur in this comparison. If three zero heads are unramified, comparing an \(i\) against each of the other two shows \(\bar G_i\) is a multiple of \(X_i^2\), giving zero boundary, always impossible. The intersection of these two quadratic subspaces in the Fermat ring is the ordinary one (no cubic relation changes a degree-two identity).

## 2. Footprints with one or two zero heads

If \(\sum v_i=4\), the leading section is a coordinate monomial, with an odd \(v=1\) at a ninth head. On any zero-headed \(E_i\) this gives an odd coordinate-zero triple and violates the stationary even divisor. The possibility \((0,1,1,1)\) has a residual linear factor, which cannot repair all nine odd zeros on the zero-headed Fermat curve. The remaining two-zero patterns containing a ninth are \((0,0,1,2)\) and \((0,0,1,1)\).

For \((0,0,1,2)\), oddness of the ninth coordinate on each zero-headed plane forces the residual linear factor to be a multiple of that coordinate on each plane, and hence globally. The top is therefore a product of squares of the two nonzero-order coordinates. For \((0,0,1,1)\), let \(i,j\) denote the zero heads and \(n,m\) the other two. The residual quadratic in \(P_4=X_nX_m R_2\) must vanish on each of the \(X_n=0\) and \(X_m=0\) reduced triples of both \(E_i\) and \(E_j\). On either plane this forces divisibility by the two distinct coordinate line equations (degree two, three points on each). Thus
\[
 R_2=\gamma X_nX_m+\beta X_iX_j,\qquad \gamma\ne0.
\]
In both cases each zero head has boundary divisor exactly twice the sum of the two reduced coordinate triples in the nonzero-order variables. Hence neither zero head is four planes. Their common quadratic boundary is the product of those two coordinate forms. Each normalized sextic meets infinity transversely at the six reduced points. The other zero head's raw coordinate has a simple pole there; it factors through that other quadratic base by the independent head pencils. Thus both zero bases are unramified. Their quadratic boundaries involve the other two variables, contradicting §1.

## 3. Three zero heads

The only footprint is \((0,0,0,1)\), with the ninth at \(n\). Write \(P_4=X_n R_3\). The evenness at every zero-head \(E_i\) forces \(R_3\) to vanish on its three \(X_n=0\) points. The union of these three disjoint triples lies on \(E_n\) and exhausts the degree-nine divisor of a cubic restriction there. Thus
\[
               P_4=X_n^2R_2+\gamma\Pi,\qquad \Pi=\prod X_j .
\]
On each zero head a four-plane boundary would have to come from the line \(X_n=0\): it must meet all its three coordinate-zero points. Its true connected plane component would then have full raw pole degree three at every other zero head, because those raw numerators are nonzero at all three infinity points. That cannot factor nontrivially through the other degree-two or degree-four Stein base. All three zero heads are consequently doubled sextics, with common boundaries \(X_n\ell_i\), where \(R_2|_{E_i}\) is a nonzero scalar times \(\ell_i^2\).

If at least two \(\ell_i\) are proportional to \(X_n\), the two corresponding restrictions show \(R_2=aX_n^2+bX_iX_j\). On the third zero-headed plane, this must again be a square. With \(a\ne0\) (both fixed boundaries nonzero), this forces \(b=0\); these are polynomial identities on the planes, because their Fermat relation has degree three.

Suppose first \(R_2\) is not proportional to \(X_n^2\). At most one \(\ell_i\) is \(X_n\). Given any target zero head \(j\), use another \(i\) whose boundary is \(X_n\ell_i\) with \(\ell_i\not\propto X_n\). At least two of the three \(X_n=0\) points avoid that linear factor, hence are reduced transverse infinity intersections on the sextic, and the target raw numerator is nonzero there. This gives simple poles of \(x_j\), proving the \(j\)-th quadratic base is unramified. All three are now unramified positive genus, contradicting the three-head comparison in §1.

If \(R_2\propto X_n^2\), each zero boundary is \(X_n^2\). At most one of the three quadratic bases can ramify above infinity: on the **connected ninth** at \(n\), at least one of any two proposed ramified raw numerators is nonzero at every infinity point of the normalization (on the Fermat plane at most one coordinate vanishes). Thus each infinity multiplicity would be even, contrary to degree nine. There are at least two unramified positive-genus zero heads; their boundary \(X_n^2\) contradicts the two-head comparison in §1. This removes the last footprint.

**Validation.** Purely mathematical proof on the original stationary divisors; no finite computation or new source of cuts is asserted.