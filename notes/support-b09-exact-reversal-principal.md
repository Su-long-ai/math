# The exact same-transition two-orientation principal graph has degree \(M^{o(1)}n\)

**Scope.** The two factors are the genuine literal principal holonomy and its **simultaneous reversal of every actual chord**, on the same exact-\(T\) transition roster. They are not the two different matchings called \(H_1,H_2\) in a short physical C4. This is a positive exact graph upper and a same-roster prime-bank average, not a finite-character operator bound or an original-source assertion of both labels.

Use \(f(x)=x^3+\kappa x\), \(Q(x,y)=x^2+xy+y^2+\kappa\), fixed integral \(\kappa\), and actual roots in a one-sign score-injective \(A\subset[-M,M]\) of size \(n\). Let \(E=(a,b)\) and \(F=(c,e)\) be true transitions
\[
 d(b)-d(a)=d(e)-d(c)=T\ne0,\qquad d((u,v))=f(u)-f(v).
\]
All true individual scores, gaps, phase numerators and denominators, and all the head/tail score differences in the two actual phases are nonzero (the clean chart). Denote the literal antisymmetric kernel by
\[
 \phi((u,v),(z,w))=
 \frac{[(u-v)Q(z,w)-(z-w)Q(u,v)](f(z)-f(u))}
 {(z-u)Q(w,v)-(w-v)Q(z,u)} .
\]
Write \(H=\phi(a,b)\phi(c,e)/(\phi(a,c)\phi(b,e))\), and \(H^{\rm rev}\) for the same formula after reversing **both endpoints of every chord**. For any two nonzero rational presets \(\lambda,\lambda'\), even chosen separately for each exposed \(E\), there are at most \(Ln\), \(L=M^{o(1)}\), true \(F\) for which
\[
                          H=\lambda,\qquad H^{\rm rev}=\lambda'.       \tag{1}
\]
More precisely, at every fixed actual first head \(x\) of \(F\), outside a bounded exceptional list depending on the exposed \(E,\lambda,\lambda'\), there are at most \(L\) completions. All heights are polynomial in \(M\); the values of the two presets automatically have polynomial height if the prescribed fibre is nonempty. Coefficient degree bounds are absolute. No circle-method estimate is assumed.

## 1. A prime dividing the actual lower gap gives two fixed algebraic tests

Let \(c=(x,y), e=(X,Y), k=X-Y\), \(P=f(x)\), \(s=f(X)\). Write \(A_0,B_0,C_0,D_0\) for the fixed four scores of the roots of \(a,b\) in order, \(G_0=A_0-B_0\), \(I_0=C_0-D_0=G_0+T\). The literal quotient of reversed and ordinary kernels on two chords \(u=(u_1,u_2),v=(v_1,v_2)\) is
\[
                  R(u,v)=\frac{f(v_2)-f(u_2)}{f(v_1)-f(u_1)} .
\]
Indeed simultaneous reversal negates both the ordinary determinant and the switch denominator. Set \(K=(\lambda'/\lambda)/R(a,b)\ne0\). Then
\[
                     R(c,e)=K R(a,c)R(b,e).                         \tag{2}
\]
This is an exact rational identity on the *same* four directed kernels.

At any prime \(q\mid k\) we have \(f(Y)=s\) and \(f(y)=P+T\bmod q\). Clearing the exact score ratios of (2) shows
\[
 \mathcal R(P,s)=(P-A_0)(s-P-T)(s-C_0)
                    -K(P+T-B_0)(s-P)(s-D_0)=0\bmod q.               \tag{3}
\]
Only denominators of fixed rational coefficients need be removed beforehand to justify this cleared equation. If additionally \(f'(X)\not\equiv0\), use the first identity in (1). For any chord \(u=(u_1,u_2)\) with nonzero gap, the diagonal specialization of the switch polynomial is
\[
 \operatorname{sw}(u;(z,z))
     =-(u_1-u_2)\,[2z^2+(u_1+u_2)z-u_1u_2+\kappa].
\]
Write the bracket as \(\mathcal D_u(z)\). The corresponding numerator is \((u_1-u_2)f'(z)(f(z)-f(u_1))\). Cancelling the common \(f'(X)\) in the **cleared** equation is legal at the present noncritical prime; the gap of \(c\) cannot vanish since \(q\nmid T\), and the gap of \(b\) is among fixed nonzero exclusions. We obtain the cleared version of
\[
 \frac{(s-P)\mathcal D_b(X)}{(s-C_0)\mathcal D_c(X)}
                 =\lambda\,\frac{\phi(a,(x,y))}{\phi(a,b)}.          \tag{4}
\]
No inverse of either specialized switch quadratic is being used modulo \(q\); (4) is used as a polynomial cross multiplication there. The critical \(f'(X)=0\bmod q\) primes get (3) without (4).

## 2. The lower-gap prime support is fixed after revealing the true head

The cubic \(f(y)-f(x)=T\) is geometrically irreducible (a line component must be \(y=\zeta x+\beta\), then \(\zeta^3=1,\beta=0,T=0\)). At its parallel place over \(x=\infty\) we have \(y=x+O(x^{-2})\). The literal \(\phi(a,(x,y))\) has leading term \(-3x^3/2\) there, by the direct diagonal switch expansion (the nonzero fixed gap of \(a\) cancels). We show (3) and cleared (4) have no common algebraic \(X\) over the generic point of that cubic. Given any candidate common root, extend the parallel place to its function field.

If \(K\ne1\), put \(s/P=r\) in (3); the leading polynomial is \((1-K)r(r-1)\). Both roots simple, so \(s=O(1)\) or \(s=P+O(1)\). In the bounded case, its limit cannot be \(C_0\) (or \(D_0\)), since the limiting equality is \(s-C_0=K(s-D_0)\) and \(C_0\ne D_0\). Hence \(X=O(1)\), \(\mathcal D_c(X)\sim-x^2\) and the left of (4) is \(O(x)\). In the other case \(X\sim\zeta x\), \(\zeta^3=1\), and the leading coefficient of \(\mathcal D_c(X)\) is \(2\zeta^2+2\zeta-1\in\{3,-3\}\). Thus the left side is \(O(x^{-3})\). Neither matches the cubic pole on the right.

If \(K=1\), (3) has leading normalized equation
\[
                     I_0 r^2+Tr-I_0=0 .
\]
The limits \(r\) are neither \(0\) nor \(1\), and \(X\sim\theta x\), \(\theta^3=r\). The leading coefficient \(2\theta^2+2\theta-1\) of \(\mathcal D_c(X)\) cannot vanish: its two possible roots are quadratic conjugates, their cubes are irrational conjugates since \(\theta^3=(3\theta-1)/2\), and the cubes' product is \(-1/8\). They cannot both be roots of the rational quadratic for \(r\), whose root product is \(-1\). Consequently the left side of (4) is \(O(1)\), again impossible. The denominators used at the generic algebraic place are nonzero there: \(\phi(a,(x,y))\) has the displayed leading coefficient, \(s-C_0\) is live by these expansions and \(\mathcal D_c(X)\) has nonzero leading term. A zero of \(\mathcal D_b(X)\) only reduces the left side's pole order. Hence this reasoning excludes common roots of the cleared version too, not just common roots chosen off a possibly coincident branch.

After clearing fixed rational denominators, take the resultant in \(X\) of (3) with \(s=f(X)\) and the polynomial (4), then its resultant in \(y\) with \(f(y)-f(x)-T\). This is a nonzero polynomial in \(x\); its vanishing modulo \(q\) is necessary for every noncritical gap prime. Identically lower degrees or small primes present no problem for this implication (a common residue root forces the Sylvester determinant to vanish). For the critical gap primes, use
\[
                         \operatorname{Res}_X(f'(X),\mathcal R(f(x),f(X))).
\]
This too is nonzero. In fact for each fixed critical \(X=r_0\), \(s=f(r_0)\) is a constant. If \(\mathcal R(P,s)\) were identically zero in \(P\), leading terms would force \(s-C_0=K(s-D_0)\ne0\). Cancel this factor; what remains is \(G_0P-I_0s+T A_0\), not identically zero because \(G_0\ne0\). Multiple critical roots are harmless.

Thus, outside the bounded list of \(x\)'s annihilating one of the evaluated resultants, every prime dividing \(k\) is supported on one nonzero polynomial-height integer depending on \(E,x,\lambda,\lambda'\). Include the finitely described denominator, derivative-characteristic, source-gap and fixed \(T\) exclusions as factors of that integer. Their primes might have arbitrary valuation, so count signed integers \(|k|\ll M\) with this support, not just its divisors. A Rankin bound \(M^\epsilon\prod_{p\mid N_x}(1-p^{-\epsilon})^{-1}=M^{\epsilon+o(1)}\) gives \(L\) possibilities uniformly. This is the same elementary smooth-support ledger used in the [one-word jet receiver](support-b09-cartesian-pole-jet.md).

## 3. Reading the entire unknown transition from a fixed gap

For each nonzero exact \(k\), \(Y=X-k\). On any positive-dimensional component of the tail-score equation and (2) with this fixed gap, \(X\) must be nonconstant (with fixed \(X\), \(y\) is a root of a fixed cubic). At a pole of \(X\) the exact \(T\) equation gives \(f(y)=f(x)+T-[f(X)-f(X-k)]\sim-3kX^2\). Thus \(R(a,c)\) has pole order two relative to \(X\). In contrast, \(R(c,e)=1-T/(f(X)-f(x))\) and \(R(b,e)=[f(X-k)-D_0]/[f(X)-C_0]\) both tend to one. This contradicts (2) with \(K\ne0\). Bounded degree therefore gives \(O(1)\) geometric and physical completions for each \(k\) on the live exact chart. For the \(O(1)\) exceptional heads in §2, choose the actual \(y\), then use the nonzero exact \(d(e)=d(c)+T\): a signed divisor \(X-Y\) and the quadratic cofactor give \(L\) physical lifts. Summing proves (1) at \(Ln\) per exposed source.

## 4. Positive weights and composite prime banks

For any fixed actual transition rosters of size at most \(N\) per side, the exact graph just proved has at most \(LnN\) edges. If positive weights are products \(b_Eb_F\) its mass is at most \(L n\,(\max_F b_F)\sum_E b_E\). With arbitrary pair masks the positive count can only decrease. Source-dependent presets and short source-dependent menus cost their actual menu size; no symmetry or common fixed carrier is imputed to such a decorated graph.

For a single root-scale prime bank \(\mathcal P\), require both modular labels at the same prime, the literal live chart, and one unchanged actual \(T\) roster. Every edge outside (1) has a nonzero polynomial-height rational difference in at least one orientation and hence has only \(L\) eligible names in that bank. The sum of marked edges is at most \(L(N^2+|\mathcal P|nN)\).

For separate prime banks \(\mathcal P,\mathcal Q\), require \(\lambda\) at the actual \(p\in\mathcal P\) and \(\lambda'\) of the true reversed word at the actual \(q\in\mathcal Q\), with the same physical candidates. For edges exact in one orientation but not the other, the nonexact side still charges at most \(L\) prime names, while the exact side may use its whole bank. An edge nonexact on both sides has at most \(L\) pairs of labels. Therefore
\[
 \sum_{p,q} e_{p,q}\ll L\bigl((|\mathcal P|+|\mathcal Q|)N^2+
                              |\mathcal P||\mathcal Q|\,nN\bigr).
\]
For both bank sizes at least \(n^{1-o(1)}\), \(N\le Ln^2\), the normalized average is \(LnN\). This is not a uniform single-prime upper, and cannot be applied to a bank built by choosing a new \(T\), a new roster, or a new preset per prime without accounting for that selection. It supplies no independent source for having both true orientation labels. In particular the unrestricted scalar eighth remains **OPEN**.

The [exact BigInt regression](../experiments/support-b09-exact-reversal-principal.js) keeps eight distinct actual integer roots and one exact increment. It verifies both oriented kernels, their exact composite, the ordinary and genuine moving-critical specialized congruences, and the two asymptotic quadratic coefficient identities. Its chosen rational labels are read from these finite rows; it is not an asymptotic rich graph fixture.
