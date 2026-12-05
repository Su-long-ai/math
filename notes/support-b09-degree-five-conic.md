# Exact one-word B09 full degree five is also paid

This continues the [full degree-four trace cut](support-b09-degree-four-conic.md), with its exact fixed exposed \(E=(a,b)\), \(a=(u,v), b=(U,V)\), the nonzero exact increment \(T\), and one fixed exact rational \(\lambda\). The actual \(F=((x,y),(X,Y))\) satisfies the same literal unreversed equation
\[
 d(X,Y)-d(x,y)=T,\qquad
 \phi((x,y),(X,Y))/\phi(b,(X,Y))=\lambda\phi(a,(x,y))/\phi(a,b).
\]
All physical roots, the original score identities and the live chart remain unchanged. There is no native-prime lifting and no assumed scalar supply of degree-five components.

**Result.** The full degree-five components over the actual upper-tail line \(y\) contribute only \(M^{o(1)}n\) opposite transitions per fixed exposed \(E,T,\lambda\), just as degrees one through four. The proof uses the zero trace on the actual lower elliptic curve, its five-point divisor, and expansions of one exact rational phase on the branches of its limiting conic. It imposes actual pole/branch compatibility, not a combinatorial interpolation over arbitrary scalar values.

Use the established notation
\[
 C=\lambda j_a Q(x,u)/\phi(a,b),\quad J=j_b C,\quad
 C_a=x-v+Q_a/j_a+Q(x,u)/(x-u),\quad \beta_t=-V-J .
\]
We work outside the previous divisor-sized exceptional \(x\) list for the exact elliptic pencil and the bounded head lists introduced below. Every new "finite menu" of heads is the zero set of a bounded-degree nonidentity in \(x\): rational functions have denominators cleared, and when options are algebraic roots take the product over their possible bounded lists. The leading comparisons at \(x=\infty\) below show that the relevant products are not identically zero. The true exceptional heads are collectively paid by choosing \(y\) and lifting the remaining exact nonzero lower score at divisor cost.

## 1. Trace conic and the local branch limits

Trace zero gives a divisor linearly equivalent to \(5O\). A basis of \(L(5O)\) is \(1,1/k,(X+Y)/k,1/k^2,(X+Y)/k^2\), by its successive pole orders \(0,2,3,4,5\) at the parallel infinity. Multiplying by \(k^2\) and scaling at \(y=\infty\) gives the rational conic
\[
                        D(t,s)w=P(t,s),
 \qquad t=1/y,\quad s=(X-Y)/y,\quad w=(X+Y)/y,
\]
where \(D=d(t)+e(t)s\), \(P\) quadratic in \(s\), with rational functions of \(t\), normalized together at zero. Its divisor consists of the orbit plus **one** fixed \(O\). The same allowed Fermat limits and even local ramification above \(O\) apply as in degrees three and four. A line at projective infinity is not a permissible factor, because it includes the two forbidden primitive infinities.

We record the local solution bounds used in the conic argument. On a rational finite-tail branch \(X\sim-y,Y\to-\beta\), the leading cleared word equation in the bounded parameter \(\beta\) is a nonzero multiple of
\[
                         (\beta-x)(\beta+V+J).
\]
This follows from the leading actual switched ratio \(-(\beta+V)/j_b\) and the common leading candidate determinant/switch factor \(\beta-x\). The two roots are simple outside \(\beta_t=x\), so each has at most one local branch. The singular root \(\beta=x\) requires the gapped cancellation \(-Y-x=(T/6)t^2+\cdots\), as in the degree-four proof. At the rational finite-head point \(Y\sim y,X\to\beta\), the leading cleared equation is instead proportional to
\[
  (\beta-x)(\beta-U)\Pi_x(\beta),
      \qquad \Pi_x(Z)=f(Z)-f(x)+(3/2)J Q(Z,U).
\]
Its five roots are simple outside bounded \(x\)'s: at \(x\)-infinity they are \(x,U\), one of order two asymptotic to \(-3J/2\), and two of order \(1/2\) with opposite leading terms. Hence at most one branch per option. In particular at the singular head \(\beta=x\), \(X-x=O(t^4)\), as before. Both bounds use the smooth implicit score branch in the bounded coordinate before dividing the first nonzero power of \(t\), so a simple local root gives one lift, not an assumed smoothness of the entire principal curve.

At a primitive finite-tail point \(X\sim-\rho y,Y\to-\beta\), \(\rho^3=1,\rho\ne1\), the intercept \(\beta=\beta_t\) is again simple (the leading ratio is \(-(\beta+V)/j_b\)). If \(Y=-\beta_t+\gamma(\rho)t+\cdots\), the normalized coefficient of the literal word, retaining this moving tail, gives
\[
 \gamma(\rho)/(\beta_t+V)
       =\rho(x+\beta_t)-\rho^{-1} C_b-C_a,\qquad
 C_b=\beta_t+Q_b/j_b+U+Q(-\beta_t,V)/(\beta_t+V).            \tag{2}
\]
For the regular rational branch (\(\rho=1\)) this becomes \(x+\beta_t-C_b-C_a\).

At a primitive finite-head point \(Y\sim\rho y,X\to\beta\), the only heads are \(x,U\), or the two roots of \(Q(x,\beta)\). There is at most one local branch per such root after the following actual tuning. For \(\beta=x\), \(X=x+\delta_2 t^2+\cdots,\ \delta_2=J Q(x,U)\rho^2\); the limit equation is linear with nonzero coefficient in \(\delta_2\). For \(\beta=U\) with \(f'(U)\ne0\), reference switch cancellations fix the \(t,t^2\) coefficients of \(X-U\) and its nonzero order-two pole comparison is linear with nonzero coefficient in the next one (the switch coefficient of \(t\) contains \(\rho^2\) times that coefficient); if \(f'(U)=0\) there is no such compensating branch. Finally \(\beta\ne x\), \(f(\beta)=f(x)\) requires \(X-\beta=\delta_4t^4+\cdots\), with \(\delta_4\) similarly forced by a nonzero linear equation. Bounded critical and collision heads are removed. These assertions follow from the literal primitive switches and residues already derived in the degree-three and integral-bisection notes, and simple roots after the indicated rescalings yield uniqueness. A finite limit outside this list has a candidate pole of order two uncompensated by its reference.

## 2. Nondegenerate limiting conic

Suppose \(D_0=d_0+e_0s\) has \(d_0\ne0\) and is coprime to \(P_0\). There is only the single fixed \(O\) at infinity. No \(s=1\) point can occur (its \(w\) is irrational conjugate at a rational \(s\)), and the curve chooses at most one sign at each \(s=-\rho\). A chosen flex has contact at most three: the expansion of \(w\) in \(s\) has zero quadratic term but exact cubic deviation from the tangent, which a quadratic \(P\) and nonvanishing linear \(D\) cannot cancel beyond order three. Therefore the two primitive flexes have equal multiplicity \(m\) and the rational one multiplicity \(m_0\), with \(2m+m_0=5\).

Write the primitive sign as \(\epsilon\), so \(P_0=\epsilon sD_0+K(s^2-s+1)\). At the rational flex use sign \(\epsilon_0\). Its value gives \(3K=(\epsilon-\epsilon_0)D_0(-1)\). If the rational flex has multiplicity three, its two tangent conditions force \(K=-(\epsilon+\epsilon_0)e_0\) and \(P_0'(-1)=-\epsilon_0 d_0\). The signs unequal give the forbidden common factor there; equal signs give \(K=e_0=0\) and an infinity-line factor. Thus \(m=2,m_0=1\). The two primitive derivative equations force \(e_0=-2d_0,K=2\epsilon d_0\), and the rational sign is \(-\epsilon\). Normalize
\[
                          D_0=1-2s,\qquad P_0=\epsilon(2-s).
\]
If \(\epsilon=+1\) the two primitive points are finite-tail, but each has only one actual branch instead of two.

For \(\epsilon=-1\) they are finite-head; normalize the entire \(D=1+e(t)s\). At each primitive flex the two distinct intercepts have sum from the local quadratic trace, as follows. Write \(P_1=-sD_1+K_1(s^2-s+1)\) (\(D_1=e_1s\)) by the two first-order primitive equations. At \(s=-\rho\), the \(t^2\) local equation in the finite head has quadratic coefficient \(-2\), linear coefficient \(2D_1-K_1(2s-1)\). Thus the sum of the two heads is the value there of \(D_1-K_1(2s-1)/2\). At the rational simple tail the first coefficient gives its intercept as minus the extrapolation of that affine function at \(s=-1\). Since the tail options are \(x,\beta_t\), this forces the rational-tail intercept \(x\): for a nonpure cubic the primitive pair can only be the two roots of \(Q(x,\beta)\) or the pair \(\{x,U\}\) (one nonrational root mixed with a rational one would put it in \(\mathbb Q(\omega)\), ruled out outside bounded heads). Their sums are respectively \(-x,x+U\). For the pure case among distinct pairs in \(\{x,U,\rho x,\rho^2x\}\) only the two roots of \(Q\) or \(\{x,\rho^2x\}\) have the required extrapolated sum \(-x\). All other cases only give bounded exceptional \(x\). Thus we have the tuned real tail \(Y=-x-(T/6)t^2+\cdots\).

For clarity the remaining coefficient elimination is explicit. Put \(q(s)=s^2-s+1\) and \(e=e_0+e_1t+e_2t^2+e_3t^3+\cdots\).
- **Primitive pair the two \(Q\)-roots.** Each \(X=\beta+O(t^4)\), with \(Y=\rho y+\tau/y+\nu/y^2+\cdots\), \(\tau=\kappa(1-\rho)/(3\rho^2)\), \(\nu=-T/(3\rho^2)\). The \(t^2,t^3\) primitive equations must each be divisible as polynomials in \(\beta\) by \(Q(x,\beta)\). Together with the rational-tail order-two equation these give \(e_1=-2x,\ P_1=2x(s-1),\ e_2=-2x^2,\ P_2=2x^2s\), and
\[
 P_3=-e_3s^2+(T/3)(2s-4s^2)+2x^3+K_3q(s).
\]
At \(t^4\) its linear coefficient in \(\beta\) is \(-P_3'(-\rho)\) and quadratic coefficient \(-2x^2\), so \(P_3'(-\rho)=2x^3\). This gives \(K_3=2T/3-2x^3,\ e_3=-2T/3-2x^3\). At the real tuned tail the \(t^3\) equation is \(3T+2e_3-2x^3-3K_3=0\), now \(-T/3=0\), impossible.
- **Pure pair \(\{x,\rho^2 x\}\).** The \(X=x\) branch has the \(y^{-2}\) correction \(L_0\rho^2\), \(L_0=JQ(x,U)\), and the other branch has no such correction. The preceding coefficient comparison now gives \(e_1=x,\ P_1=-xs^2,\ e_2=x^2,\ P_2=x^2s^2\), and
\[
 P_3=-(e_3+2x^3)s^2+(T/3)(2s-4s^2)+K_3q(s).
\]
At order four the difference of the equations at the two roots, retaining the actual \(L_0\rho^2\) shift times the derivative of the order-two quadratic, requires \(P_3'(-\rho)=-2L_0\rho^2\). Thus \(K_3=2T/3-2L_0,\ e_3=-2x^3-2T/3-L_0\). The tuned real-tail order-three equation \(3T+4x^3+2e_3-3K_3=0\) becomes \(L_0=T/12\), a nontrivial quartic head condition.

Both identities can be verified by substitution in \(D w-P\), using \(s=(X-Y)t,w=(X+Y)t\). For the \(Q\)-pair the \(t^4\) quadratic/linear comparison is unaffected by unknown \(X\) corrections since they begin at \(y^{-4}\); for the pure mixed pair the \(y^{-2}\) term is essential. This closes the nondegenerate limiting conic.

## 3. Vanishing limiting constant coefficient of \(D\)

If \(d_0=e_0=0\), the limiting conic is two constant-gap lines, possibly repeated. Each has intersection multiplicity one at \(O\) for nonzero gap and three for zero gap. The total minus the one fixed \(O\) is odd, forbidden. If \(d_0=0,e_0\ne0\), normalize \(D=s+d(t)\). A nonzero \(P_0(0)\) would make that conic intersect with multiplicity two at \(O\), leaving an odd orbit multiplicity. Hence \(P_0=sL(s)\) where the residual finite line is \(w=L(s)\) with \(L=s,-s,s+2,-s-2\) by the rational Fermat-line list. There are exactly two orbit points at \(O\).

At that pair set \(k_*=2j_b(C-1)\ne0\), \(X\sim h y^{3/2}\), \(3k_*h^2=-1\). The unchanged phase equation gives \(k=k_*+\mu y^{-1/2}+\cdots\), \(\mu=J/h\). Comparing the \(t^{1/2}\) and first \(t\) coefficients of the conic forces \(d_1=-k_*\) and
\(P_1(0)=2J-P_0'(0)k_*\).
Thus away from \(s=0\) the first deformation of \(w=L(s)\) is
\[
        E_1(s)=(P_1+k_*L)/s=A s+B+R/s,\qquad R=2J.
\]
- At \(L=s\), primitive tail intercept \(\beta_t\) gives \(A=R,B=2V\) by evaluating \(w-s=-2\beta_t t+\cdots\). The rational intercept becomes \(-V+2J\), neither \(\beta_t\) nor \(x\) identically.
- At \(L=-s\), primitive head intercepts read \(2\beta=E_1(-\rho)\). Their affine-in-\(\rho\) extrapolation to one differs from the actual rational intercept by \(3R/2=3J\). Thus the rational intercept has order-two leading \(-3J\), not the sole available \(-3J/2\).
- At \(L=-s-2\), the rational tail tangent needs three local branches where there are only two simple options.
- At \(L=s+2\), all three bounded heads approach the rational head flex; write \(s=-1+\beta t+\ldots\). Since \(w-s-2\) begins at order \(t^3\), three branches force \(E_1(-1)=E_1'(-1)=0\); otherwise one of the first two orders gives a nonzero constant or a linear condition (simple root). Thus \(E_1=R(s+1)^2/s\). The next local cubic has \(\beta^3\) coefficient \(2/3\) from the score and quadratic coefficient \(R\) from \(-E_1\); its three bounded roots sum to \(-3R/2=-3J\). Only one of the five distinct available actual head roots is large, of leading coefficient \(-3J/2\); impossible.

## 4. Limiting split conic with a finite common root

The final case is \(D_0=s-\alpha,\ P_0=(s-\alpha)L(s)\), \(\alpha=1\) or \(-1\) (rational nonzero gap giving only allowed points), and \(L=s,-s,s+2,-s-2\) as above. Normalize the whole leading \(s\) coefficient of \(D\) to one. Write the effective first deformation away from \(\alpha\) as \(E_1=A s+B+R/(s-\alpha)\).

### Constant gap \(+1\)

At the two finite nonflex points \(w_\pm\), the intercept equation is
\((\beta_\pm+D_1(1))(w_\pm-L(1))=R\). Their actual difference \(3J(w_+-w_-)/4\) therefore forces
\(R=-(3/4)(L(1)^2+5/3)J\).
- \(L=s\): \(R=-2J\). Evaluating the two primitive tail intercepts gives \(A=R,B=-2\beta_t\); the rational tail intercept is \(\beta_t+3R/4=-V-5J/2\), not allowed generically.
- \(L=-s\): \(R=-2J\). The rational head intercept is the extrapolated primitive one minus \(3R/4\), hence leading \(+3J/2\), not allowed.
- \(L=-s-2\): rational tail tangent has at most two actual branches.
- \(L=s+2\): \(R=-8J\). Its three actual tangent branches force \(E_1(-1)=E_1'(-1)=0\), now \(E_1=R(s+1)^2/[4(s-1)]\). The order-three local head cubic has quadratic coefficient \(R/8\) and cubic \(2/3\), so trace \( -3R/16=3J/2\), impossible for the distinct available roots with sole large \(-3J/2\).

### Constant gap \(-1\)

At the overlapped flex \(w=L(-1)\) the first coefficient forces \(R=0\). Thus \(E_1=A s+B\). The other finite flex on the constant-gap line has intercept \(\beta_\ell=-D_1(-1)\). At a nontangent overlap, its two intercepts sum to \(\beta_\ell+E_1(-1)/(w'-L')\): expand \(D(w-L)=P-DL\) to order two at \(s=-1+\beta t\), using \(w-L=(w'-L')\beta t+\cdots\).

**\(L=s\)** (tail overlap): its two simple intercepts are \(x,\beta_t\). The primitive tail intercepts give \(E_1=-2\beta_t\), so the overlap trace forces \(\beta_\ell=x\). Write the exact conic as
\[
                 2t(Y+\beta_t)D=t^2 R_2(s)+t^3 R_3(s)+\cdots .
\]
Primitive expansion gives \(R_2(-\rho)=2(1-\rho)\gamma(\rho)\) with (2). The regular real tail at \(\beta_t\) gives \(R_2(-1)=0\). At the lone real head \(x\), \(Y\sim y\), so \(D=O(t^3)\). On the singular real tail \(x\), the intercept is the same through order \(t\) in \(\beta\), hence also \(D=O(t^3)\); its left side is \(O(t^4)\). Thus \(R_3(-1)+xR_2'(-1)=0\). Comparing the regular real tail at order three gives \(R_2'(-1)=2\gamma(1)\). On the other hand, interpolation of the two primitive values and \(R_2(-1)=0\), using (2), gives \(R_2'(-1)=2(\beta_t+V)[x+\beta_t+2C_b-C_a]\). The real value from (2) instead gives \(2(\beta_t+V)[x+\beta_t-C_b-C_a]\). So \(C_b=0\), a nonidentity as \(C_b\sim2\beta_t\).

**\(L=-s\)** (head overlap): equality of the overlap trace with \(\beta_\ell\) plus the extrapolated primitive intercept first rules out \(\beta_\ell=\beta_t\), by its order-two coefficient \(-J\), unavailable as a head sum. Thus \(\beta_\ell=x\). The primitive intercept options \(x,U,\rho x,\rho^2 x\) extrapolate to \(x,U,x,-2x\). The distinct real head options can sum to \(x+U\) only using \(\{x,U\}\), or have order \(x\) coefficient zero only if neither is \(x\). In particular sums \(2x,-x\) required by the other extrapolations are impossible identically (two copies of \(x\) are not allowed). Hence the primitive intercept is \(U\), and its actual first correction is \(f'(U)/\rho\). Write
\[
                   2t(X-U)D=t^2 R_2(s)+t^3 R_3(s)+\cdots .
\]
The primitive values \(R_2(-\rho)=2(1-\rho)f'(U)/\rho\) and the real head \(U\) value \(R_2(-1)=0\) give \(R_2(s)=2f'(U)(s+1)(s-1)\). At the lone real tail \(x\), \(X\sim-y\), so \(D=O(t^3)\); its intercept equals the head \(x\) branch through first order, giving \(D=O(t^3)\) there too, and \(R_3(-1)+xR_2'(-1)=0\). The real head \(U\) comparison then makes its \(1/y\) coefficient \(\delta_1=R_2'(-1)/2=-2f'(U)\). The true phase ratio on that branch is consequently \([f(x)-f(U)]/(j_bf'(U))\), cubic rather than the quadratic \(C(x)\). The exact derivative-critical \(U\) case was already impossible on the primitive head branch.

**\(L=-s-2\)** would need four real-tail branches, impossible.

**\(L=s+2\)** needs four real-head branches, each with a distinct limit. The same actual relation \(D(w-L)=P-DL\) has \(D=O(t)\) and \(w-L\) starting at \(t^3\). The order-two and order-three local equations on the right have degree at most one and two in the bounded head; for four limits both equations must vanish identically (hence \(E_1=0\)). The order-four result is a quartic with cubic/quartic coefficient ratio \(-\beta_\ell\), from its actual leading left term
\[
                  (\beta-\beta_\ell)\,2[f(\beta)-f(x)-T]/3 .
\]
Its four distinct limiting head roots must sum to \(\beta_\ell\). If \(\beta_\ell=\beta_t\), the order-two coefficient \(-J\) is incompatible with either zero or the one available \(-3J/2\). If \(\beta_\ell=x\), the four must be \(x,U\) and the two small roots of \(\Pi_x\). Their sum would force the sole large root to be \(U-\tfrac32J\), but substitution in \(\Pi_x\) gives \(f(U)-f(x)\ne0\). This is the last limiting conic.

The [exact coefficient regression](../experiments/support-b09-degree-five-conic.js) checks the most delicate nondegenerate pure and nonpure primitive reductions (including the mixed true \(X\) correction) and the real tuned-tail coefficients. This is a supplied exact low-degree receiver; the unrestricted scalar eighth remains **OPEN**.
