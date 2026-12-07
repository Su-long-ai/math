# A two-source bounded-fibre theorem for the literal rational H-prime port

**Main scalar cubic eighth moment OPEN.** On the same large-prime score box, with the large bank rerun in \(p\equiv2\bmod3\), the **actual rational** alternate port, not its numerical numerator, cannot be predicted by an arbitrarily fitted short source-only menu on much of the true graph. At each true source only \(O(1)\) other sources can fail the two-offset bounded-fibre test; the exceptions do not depend on the supplied offset values. This is a receiver/anti-concentration theorem, not proof that the old positive excess supplies a short menu or that its sparse-root RMS is beaten.

Work in the eligible [numerator and raw-plane charts](https://github.com/Su-long-ai/math/blob/1f5abd60a18c496d0bcb36627ff9f2ece193110d/notes/original-native-two-plane-and-separated-numerator-rigidity.md) at a true superlinear \(p>3\), \(p\equiv2\bmod3\). The source and target raw spaces are the same product of smooth chord cubics \(C_a:f(x)-f(y)=a,\ C_d:f(X)-f(Y)=d\), for \(f(z)=z^3+\kappa z\), \(C=a-d\), \(ad\ne0,\ d\ne\pm a\); retain the already paid pure-homothety and signed-root alias culls. For a source \(E=(x,y;X,Y)\) let
\[
 j=x-y,\quad r=X-Y,\quad d_1=x-X,\quad d_2=y-Y,\quad S_E=f(x)-f(X).
\]
We use the extra unary open conditions \(d_1d_2(j-r)(j+r)(d_1+d_2)S_E(S_E-C)\ne0\), and the unit conditions below for the alternate midpoint chart. On a target \(F=(u,v;U,V)\), with \(S_F=f(u)-f(U)\), the port is exactly
\[
 H'_E(F)=(S_E-S_F)\,B_E(F),\qquad
 B_E(F)=\frac{x-u}{U-u+d_1}+\frac{y-v}{V-v+d_2}-1.              \tag{1}
\]
Here the lowercase \(v\) is the second raw target coordinate; newly introduced local Laurent parameters will be named separately. We count only the true live denominator chart and **nonzero** output values of \(H'\). The old numerical \(N_E\) is not substituted for (1).

**Claim.** For each actual admitted \(E\), there are only \(O(1)\) other actual admitted sources \(E'\) such that some ordered pair of prescribed nonzero values \(H'_E(F),H'_{E'}(F)\in\mathbb F_p^\times\) may have more than \(O(1)\) actual common targets. All constants are degree-bounded. In the quantitative use one takes the union of the finitely many explicit bad-partner sets in the proof, independent of the offsets.

## 1. The two geometry facts used by the proof

Any affine two-plane in the raw four-space with **both** pair projections of rank at least one has \(O(1)\) eligible source points. For a rank-one projection, that pair lies on a line and has at most three points of its chord cubic; the fibres of that projection in the two-plane are lines, so the other pair has at most three. If both ranks are two, the plane is an affine graph, giving at most nine by Bézout except if it identifies the two cubics. The pure-homothety culls and the conditions on \(a,d,\kappa\) rule out precisely this exceptional graph, by the linked raw-plane classification. Thus the potentially larger \(L\) bound for a rank-zero projection is never needed in the planes we explicitly construct. Linear constraints over \(\mathbb F_{p^2}\) are expanded into their actual \(\mathbb F_p\) coordinate constraints before applying this fact.

At a fixed \(S_E=S\), the chart \(A=d_1,\ B=d_2\) determines the raw source rationally on our unary open set. Write \(m=x+X,\ n=y+Y\); their squares are determined by \(A,S\) and \(B,S-C\), respectively, using \(4S=A(3m^2+A^2+4\kappa)\). With
\[
 \ell=(m^2+3A^2+4\kappa)/4,\quad \nu=(n^2+3B^2+4\kappa)/4 ,
\]
we have \(\ell m-\nu n=a+d\ne0\). The known squares and the last difference read \(\ell m,\nu n\) rationally, hence \(m,n\), on the unary \(\ell\nu\ne0\) chart. Consequently if a condition at a fixed \(S\) cuts \((A,B)\) to a union of bounded-degree rational curves, its actual source locus is finite of bounded degree. A moving lift of such a curve would give a nonconstant rational map from \(\mathbb P^1\) to the product of the two smooth genus-one projective chord curves, impossible even in characteristic \(p\) (Lüroth on either nonconstant projection).

## 2. Compactification of a hypothetical many-target fibre

Fix distinct \(E,E'\), and fix any two nonzero outputs. Each single output equation is nonconstant on the product and gives a curve of degree \(O(1)\) on the live chart (there is a genuine single-infinity pole in (1)). Isolated components cost \(O(1)\) by bounded-degree elimination. In fact we rule out **every geometric** common curve after removing \(O(1)\) choices of \(E'\): the base-field restrictions concern the two sources and outputs, so the target curve need not be defined over the base field.

Such a curve, normalized in the product of the two true projective elliptic curves, has both projections nonconstant. If just one were nonconstant it sees a single-infinity chart, where the score has a cubic pole and \(B_E\) tends to \(1\) or \(-1\), impossible for a finite output. In particular it sees a place above the \(\lambda=1\) infinity direction in the first pair and a place above the \(\mu=1\) infinity direction in the second pair. We need examine only directions with **at least one of \(\lambda,\mu\) equal to \(1\)**. At such places
\[
 v=\lambda u+O(u^{-1}),\quad V=\mu U+O(U^{-1}),\quad
 \lambda^3=\mu^3=1,\quad \tau=1/u .
\]
Let \(k=\lim U/u\), if finite and nonzero, and put \(\eta=\lambda/\mu\). If the relative rate instead tends to zero or infinity, \(B_E\to1\) or \(-1\) and the dominating cubic score is again a pole. For \(k\notin\{1,\eta\}\), the leading backward product in (1) has coefficient, at order \(\tau^{-3}\),
\[
 -(k^3-1)\frac{\mu k^2-\lambda}{(k-1)(\mu k-\lambda)} .            \tag{2}
\]
The leading bracket by itself is \(B_0(k)=-(\mu k^2-\lambda)/[(k-1)(\mu k-\lambda)]\). The coefficient of \(\tau\) in the bracket at a fixed such \(k\) is
\[
 B_{1,E}(k)=\frac{kx-X}{(k-1)^2}
               +\frac{\mu k y-\lambda Y}{(\mu k-\lambda)^2},    \tag{3}
\]
a raw linear function. These statements follow by expanding the two actual denominators; cubic tails have no constant shift. For a possibly ramified curve branch, the next limits of pole coefficients used below are forced by the constancy conditions in the valuation ring. In particular no unproved integer-order Taylor assumption on a target fibre is needed.

### A. The literal denominator sites \(k=1,\eta\)

Suppose first \(k=1\), \(\lambda\ne\mu\). Put \(s=U-u=o(u)\). If \(s\) diverges or tends to a nonzero constant, the first quotient in (1) dominates at the indicated pole, and the score has corresponding \(u^2s\) leading term. Their product diverges (a denominator tending to zero only increases the pole). Thus \(s\to0\), where \(B_E=-u/d_1+O(1)\), forcing \(S_F\to S_E\). In fact \(s=O(u^{-2})\) because \(S_F\) is finite and \(f(U)-f(u)\) is a cubic difference. Now
\[
 B_E=-\frac1{d_1\tau}+\frac{x}{d_1}-\frac{\mu}{\mu-\lambda}+O(\tau).
\]
For all finite nonzero output sources \(S_E\) is the same \(S\), and \(S-S_F=c_1\tau+c_2\tau^2+\cdots\) with \(c_1\ne0\). The first nonconstant coefficient of (1) requires \(x-\mu d_1/(\mu-\lambda)\) to be common to the sources. Given \(E\), this is a line on the true \(S\)-chord \((x,X)\), which is absolutely irreducible because \(S\ne0\) (the centered gap equation has a simple pole in the gap at zero). There are \(O(1)\) lifts in \(y,Y\) by their two original score cubics. Thus this branch makes only \(O(1)\) other \(E'\) possible. At \(k=\eta\ne1\), exactly the second leg is active; use \(V-v\) as its small variable, with \(f(v)-f(V)=S_F-C\). The same expansion gives common \(S\) and \(y-\eta d_2/(\eta-1)\), again \(O(1)\) alternatives. In particular this step is not assuming \(U-\eta u=O(u^{-2})\) for the deformed cubic.

If \(k=\lambda=\mu=1\), both legs are active. Here \(v=u-a/(3u^2)+O(u^{-3})\) and \(V=U-d/(3U^2)+O(U^{-3})\). If \(s=U-u=o(u)\) diverges, the bracket has leading \(-2u/s\) and the output poles. If \(s\to s_0\ne0\), a true finite output requires \(B_E=O(\tau^2)\). Individual denominator poles cannot cancel because \(d_1\ne d_2\). The leading coefficient forces \(2s_0=-(d_1+d_2)\). Let \(e=(d_1-d_2)/2=(j-r)/2\ne0\), and write \(s=s_0+s_1\tau+s_2\tau^2+\cdots\) to the forced orders. The next coefficients must satisfy
\[
    0=2s_1/e^2+j/e-1,\qquad
    0=[2s_2+C/3-(x+y)s_1]/e^2 .
\]
Since \(s_1=-(j^2-r^2)/8\ne0\), two independent actual sums \(x+y,X+Y\) are fixed by the first source. This gives \(O(1)\) bad partners.

If \(s\to0\), the bracket's leading coefficient is \(-a_E/\tau\) with \(a_E=1/d_1+1/d_2\ne0\). All \(S_E=S\) coincide, \(s=O(\tau^2)\), and
\[
 B_E=-a_E/\tau+b_E+c_E\tau+O(\tau^2),\quad
 b_E=x/d_1+y/d_2-1,\quad
 c_E=-S/(3d_1^2)-(S-C)/(3d_2^2).
\]
Constancy and the nonzero offsets force \(S-S_F=c_1^*\tau+c_2^*\tau^2+\cdots\) with \(c_1^*\ne0\), then common \(b_E/a_E\) and common \(c_E/a_E\). The latter fixes \(T\) in the actual \(A=d_1,B=d_2,S\) chart:
\[
               S B^2+(S-C)A^2=T AB(A+B).
\]
Every component of this plane curve is rational: in degree three it is singular at the origin, and lower-degree components are rational already. The chart in §1 gives only \(O(1)\) such sources, and hence only \(O(1)\) \(E'\) at fixed \(E\).

### B. Simple negative branches and the equal primitive branches

For \(\lambda\ne\mu\), (2) is \(-(k-\eta^2)^2(k+\eta^2)\) after cancelling the two recognizable factors. At its simple negative root \(k=-\eta^2\), \(k^3=-1\), so finite outputs require \(B_E=O(\tau^3)\). The leading Taylor term first forces \(k_{\rm actual}-k=O(\tau)\); the coefficient (3) then must agree for \(E,E'\). At this \(k\), \(\mu k-\lambda=-\mu k(k-1)\), hence
\[
             (k-1)^2 B_{1,E}=kx-X+y/(\mu k)-Y/\mu.             \tag{4}
\]
For \(\lambda=1,\mu=\zeta_3\) it is \((Y-X)+\zeta_3(Y-x-y)\); for \(\mu=1,\lambda=\zeta_3\) it is \((x-X-Y)+\zeta_3(x-y)\). The conjugate choices give the same two real constraints. Since the prime is inert the two coefficient rows in each case are independent over \(\mathbb F_p\), and each pair projection has rank at least one. Thus fixing \(E\) gives an affine two-plane with \(O(1)\) possible \(E'\).

For \(\lambda=\mu=1,k=-1\), let \(U=-u+s\), so \(s=o(u)\). Finite output forces \(B_E=O(\tau^3)\). The bracket at fixed ratio has a simple zero, so \(s=s_0+s_1\tau+\cdots\) to the forced orders. Expand the two denominators \(-2u+s+d_1\), \(-2u+s+d_2+O(u^{-2})\). Its \(\tau\) and \(\tau^2\) coefficients show
\[
           x+y+X+Y=2s_0,\qquad j^2-r^2=8s_1 .
\]
At fixed \(E\) these give a fixed total \(\ell_0\) and fixed \(D_0\ne0\). Parametrize the gap hyperbola by \(q=j-r\), so \(j+r=D_0/q\). The two chord score formulas read the squares of the two actual chord sums \(m=x+y,n=X+Y\) rationally in \(q\). If \(\ell_0\ne0\), \(m+n=\ell_0\) reads \(m,n\) rationally as well; there can be no moving such curve on the product. If \(\ell_0=0\), \(m^2=n^2\) implies \(4a/j-4d/r-D_0=0\), a nonzero rational equation since \(j,r\) grow linearly at \(q=\infty\). In either case the count is \(O(1)\).

The remaining roots of (2) for \(\lambda=\mu=1\) are \(k=\zeta_3,\zeta_3^2\). There \(B_0=-(k+1)/(k-1)\) is a nonzero pure anti-invariant under Frobenius. A finite output has \(S_F\to s\) finite, hence \(H'_E-H'_{E'}=B_0(S_E-S_{E'})\). Since the offsets and the source scores are in \(\mathbb F_p\), this forces \(S_E=S_{E'}\) and the offsets equal. They are nonzero, so the first correction then forces \(B_{1,E}=B_{1,E'}\). For example one may expand \(S_F=s+c_1\tau+\dots\); the coefficient of \(\tau\) is \((S_E-s)B_{1,E}-B_0c_1\). Here \(B_1=[k(x+y)-(X+Y)]/(k-1)^2\), so the two actual raw sums are fixed by the first source, giving \(O(1)\) partners.

### C. The remaining double branches, taken together

For \(\lambda\ne\mu,\ k=\eta^2\), write \(U=ku+s\), \(s=o(u)\). The ratio bracket \(B_0(k)\) has a simple zero, and \(k^3=1\). If \(s\) diverges with \(s=o(u)\), then \(B_E\) is of order \(s/u\) and \(S_F\) of order \(s u^2\); the product poles. If \(s\) tends to a finite nonzero limit, \(S_F\) has order \(u^2\); simultaneous finite outputs require both first bracket coefficients to vanish, hence \(B_{1,E}=B_{1,E'}\). Formula (4), now with the positive double-root \(k\), shows this equality already puts \(E'\) on an affine two-plane with both projections of rank at least one (see the two spans just below). Thus it is an \(O(1)\) bad partner case. Otherwise \(s\to0\); at least one nonzero \(B_1\) makes \(V_0=\lim S_F/u\) finite. Since each output is nonzero, \(V_0\ne0\), both \(B_1\)'s are nonzero, and
\[
                      H'_E=-V_0 B_{1,E},\quad
                      B_{1,E'}/B_{1,E}\in\mathbb F_p .
\]
The second equality gives one \(\mathbb F_p\)-linear constraint on \(E'\), knowing the first source and the branch.

A surviving common curve must see a first-projection infinity with \(\lambda=1\) and a second-projection infinity with \(\mu=1\). All other branches have already been paid as bounded bad-partner sets, so both places are of this last double-root type. In (4), for \(\lambda=1,\mu=\zeta_3,k=\zeta_3\) the two base-field coefficient forms are
\[
                        Y-X,\quad x+y+Y ;
\]
for \(\mu=1,\lambda=\zeta_3,k=\zeta_3^2\) they are
\[
                         -x-X-Y,\quad y-x .
\]
Conjugating \(\zeta_3\) leaves each real span unchanged. The two dual two-dimensional spans meet only in zero: equate coefficients of \(x,y,X,Y\) and the only possible remaining equation is \(3c=0\). Thus the two ratio constraints on \(E'\) are independent. Neither raw pair projection of their affine two-plane can have rank zero: the first ratio constraint always has a nonzero lower coefficient, the second always has a nonzero upper coefficient. By §1 this leaves \(O(1)\) actual \(E'\)'s. This completes the proof of the two-source bounded-fibre claim. All bad partner sets are determined before reading the nonzero target offsets.

## 3. Consequence on the genuine sparse box and the unary ledger

For \(s,t\le LR\) actual sources/targets in a genuine fixed box of the original supplier, prescribe any \(h_E\ne0\) at each source. The number of edges with (1) equal to \(h_E\) is \(\ll(s+t)^{3/2}\): the sum of squared target degrees costs \(O(s^2+st)\) by the bounded good-pair common fibres and the at most \(O(s)\) bad ordered source pairs. Use Cauchy over targets. Therefore on the original dyad and the same physical two-scale graph, a menu of \(J\) nonzero outputs per source costs \(L J W/\sqrt R\) actual mass, extending the [numerator price](https://github.com/Su-long-ai/math/blob/d9dba71fdd33910ffb88f17c7b8a96b5bab72154/checkpoints/original-native-two-source-numerator-and-sixteen-screen.md) to the rational port. The existing coupled \(N=0\) cut and the cheap \(S_E-S_F=0\) equality complement are separate; we did not prove a two-source theorem for those zeros.

The prime restriction is made **before** choosing the common large prime: the fixed progression \(p\equiv2\bmod3\) still has \(\gg P/\log P\) candidate primes, and the original unary culls, nonzero-lag divisor sums, and honest co-bin Cauchy argument are prime-average statements on this subbank too. No restriction is placed on an already chosen winning prime. The extra unary cuts above have the following prices on that rerun. Exact \(j+r=0\) is one of the divisor-paid rational gap directions on the original good norm branch; \(j-r=0\) was already removed. Exact \(d_1+d_2=0\) means \(x+y=X+Y=s\), and
\[
                    4C=(j-r)(j^2+jr+r^2+3s^2+4\kappa).
\]
Choose the true \(x\) in \(n\) ways, \(j-r\mid4C\), then solve a nonzero quadratic for \(j\) with \(s=2x-j\). This gives \(Ln\) at fixed \(C\), and \(Ln^5\) in the original outer square. Exact zero \(S_E\) or \(S_E-C\) is a true zero crossed chord on the signed score-injective fixed tail; the finite-tail exceptions are the ordinary paid ones. The quadratic factors \(\ell,\nu\) of §1 are positive-definite quadratic forms plus the fixed \(\kappa\); their exact zeros require one of finitely many raw pairs, again \(Ln\) at fixed \(C\). Every remaining nonzero unary integer has polynomial height and only \(O(1)\) bank divisors; the standard unary prime-average selection preserves the earlier chart after these removals. The \(Ln^5\) exact bad mass is summed **with its actual bank divisors** before choosing the sparse prime, not subtracted naïvely from one \(R\)-box.

This gives a new obstruction to short **literal** forecasts on the sparse graph, not a supply of such forecasts on its excess. In particular a six-walk condition on one *relative* difference of \(H'\) does not give two separate prescribed outputs, and the exact bulk phase retains its natural sparse RMS. Both distinctions remain necessary.

Regression: `node experiments/native_literal_hprime_bad_partner.cjs`.
