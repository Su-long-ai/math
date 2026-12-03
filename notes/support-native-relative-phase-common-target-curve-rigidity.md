# Relative-phase target-curve rigidity for a family of matched physical center pairs

This is a native arithmetic cut, not a modular-to-integer lift. It concerns the **same selected target chord** in each comparison of two genuine physical source ports, and the original absolute quotient \(\nu\) on each leg. It applies if a synchronized physical supplier localizes many genuine partner pairs to proportional quotient functions on one target curve; it does not assume CP86/CP94 already supply this for their entire positive corpus.

Use the notation and old masks of [the three-center quotient theorem](support-native-three-center-word-quotient-saving.md), in particular \(q\equiv2\bmod3\) large, \(P=X^3+\kappa X\), different native source heads and head scores, all live root/score/denominator units. Write \(T(a,v)=Q(a,v)/(a-v)\), \(A_c=G_c/j_c^2\), and \(K_c=j_c/G_c\). Thus
\[
 \nu_c(a,v)=K_c(P(a)-P(x_c))\,\frac{Q(a,v)-A_c(a-v)}{C_c(a,v)}.
\]
Sources here are single actual legs on one port. A partner consists of two original source legs \(c,c'\) with distinct native head scores. We test
\[
 \left.\nu_{c'}/\nu_c\right|_{\mathcal C}
 = \text{a nonzero constant depending on the partner},
 \tag{1}
\]
where \(\mathcal C\) is one fixed bounded-degree geometrically integral target chord curve. In any use with actual \(q\)-points, a component not defined over \(\mathbf F_q\) contributes \(O(1)\) different target chords by Frobenius–Bézout, so take \(\mathcal C/\mathbf F_q\). Heavy finite physical tests of (1) imply the displayed function identity once the number of distinct tested chords exceeds the bounded intersection degree. Cross-role raw residues are kept on their original live masks.

## 1. Two native boundary tests for (1)

Assume both \(a,v\) are nonconstant on the target curve. At a generic preimage of \(a=x_c\), the source row \(\nu_c\) has a zero unless \(v=y_c\), since \(C_c(x_c,v)=-(v-y_c)P'(x_c)\). Then (1) forces \(\nu_{c'}\) to have a zero as well; the different source scores \(P(x_c),P(x_{c'})\) mean the zero must come from the quadratic \(Q(a,v)-A_{c'}(a-v)\). Each generic fibre has distinct \(v\) coordinates on the normalized target curve (its degree is bounded and \(q\) large). Thus
\[
 \deg(\mathcal C\to\mathbf P^1_a)>3
 \quad\Longrightarrow\quad
 x_c\text{ lies in a bounded exceptional menu}.                 \tag{2}
\]
The exceptions are the finitely many non-generic target projection values, including projections of a pole of \(v\) or a ramification point, and the fixed unary critical flags. In particular (2) pays a bounded number of old pairs when the source-head dictionary and partner matching have bounded multiplicity.

More generally, at a target place where \(v\) has a pole but \(a\) tends to a finite \(a_0\), the two rows at generic heads obey
\[
 \nu_c = K_c Q(a,x_c)+O(1/v).
\]
Here the valuation notation means the error vanishes at least to the pole order of \(v\); use the leading square \(v^2\) in the numerator cofactor and the leading \((a-x_c)v^2\) in \(C_c\). Consequently a **single** nonzero polynomial in \(a\) of degree at most two, a linear combination of \(Q(a,x_c)\) and \(Q(a,x_{c'})\), must vanish at all these finite pole values to order at least
\[
 \max_{\text{places over }a_0}\left\lceil
 \frac{\operatorname{pole}(v)}
      {\operatorname{ord}(a-a_0)}\right\rceil .
\]
The summation of this footprint over the distinct \(a_0\)'s is therefore at most two. Only the bounded set \(x_c,x_{c'}=a_0\) must be removed; those are genuine heads, not new output labels. At an infinite place with \(\operatorname{pole}(v)\ge2\,\operatorname{pole}(a)>0\), the same expansion gives
\[
 \nu_c/K_c=Q(a,x_c)(1+2a/v+O(a^{-2})).
\]
The common \(2a/v\) term cancels in a row comparison; the normalized \(1/a\) coefficient difference \(x_c-x_{c'}\) is nonzero. Such an infinity place also excludes (1).

## 2. Every rational graph is eliminated on the live signed source bank

Suppose \(\mathcal C:v=V(a)\) with \(V\in\mathbf F_q(a)\) nonconstant. If \(V\) has finite poles with total degree at least three, or growth degree at infinity at least two, §1 already pays it. Otherwise the numerator has degree at most three and the denominator degree at most two. Exclude \(V=a\), which is the old zero target-gap lane.

Outside the differential exception treated below, at any generic head \(x=x_c\), \(\nu_c(a,V(a))\) has a true zero at \(a=x\). If \(y_c\ne V(x)\) this follows directly from the vertical zero. If \(y_c=V(x)\), \(C_c\) has a simple zero there unless \(P'(V(x))-V'(x)P'(x)=0\), while both numerator factors vanish. Except for the separate differential-Möbius case below, its failures lie in a bounded head menu (for \(V=a+\beta\) with \(\beta\ne0\), the choice \(y_c=V(x)\) is already the old lane \(j_c=r\)). For on-graph sources passing that test, and for all generic off-graph sources, the partner row must vanish at the same \(a=x\), so
\[
 A_{c'}=T_V(x),\qquad T_V(a)=\frac{Q(a,V(a))}{a-V(a)}.
 \tag{3}
\]

Suppose first that \(T_V\notin\mathbf F_q(P(a))\). The two other roots \(w_1,w_2\) of \(P(w)=P(x)\) generically satisfy \(T_V(w_i)\ne T_V(x)\). Indeed equality on any whole off-diagonal cubic fibre correspondence implies descent: the degree-three cover has a transitive Galois group on its three roots, containing a three-cycle; over the base field the two directed off-branches are conjugate or their equality is propagated by that cycle. Equalities exceptional to such an identity give only boundedly many \(x\)'s by elimination. The source scores of \(c,c'\) differ, so at \(a=w_i\) neither numerator factor of the partner row vanishes, after the bounded projection-pole/junction exclusions. The factor \(P(a)-P(x)\) in the original row must therefore cancel in its own denominator. Since \(Q(w_i,x)=0\), this means
\[
 Q(V(w_i),y_c)=0\qquad(i=1,2).
 \tag{4}
\]

### Affine graphs

For \(V(a)=\lambda a+\beta\), the ratio \(T_V\) is not a function of \(P(a)\): its infinity pole order is one if \(\lambda\ne1\), or two if \(\lambda=1,\ \beta\ne0\); the primitive-cube slopes are unavailable at the inert \(q\). From (4), the two monic quadratics in \(a\) are proportional:
\[
 Q(\lambda a+\beta,y_c)=\lambda^2 Q(a,x).
\]
Coefficient comparison gives
\[
 y_c=\lambda x-2\beta,\qquad
 3\beta(\beta-\lambda x)+(1-\lambda^2)\kappa=0 .
\]
If \(\beta\ne0\) the head is in a bounded menu. If \(\beta=0\) and \(\kappa\ne0\), the only nontrivial slope is \(\lambda=-1\), so \(y_c=-x\), the old signed-raw contact. Without that mask the resulting phase rows are scalar multiples of \((a-x)(a-\kappa/x)\), an actual reciprocal-head symmetry. If \(\beta=\kappa=0\), then \(y_c=\lambda x\), and the exact \(C_c\) cancels \(P(a)-P(x)\), leaving the row a nonzero scalar multiple of \(a(a-x)\). Different heads cannot be proportional.

### Non-affine graphs with a finite pole and \(T_V\notin\mathbf F_q(P(a))\)

Equation (4) forces \(P(V(w_1))=P(V(w_2))\). If this happens at more than a bounded number of distinct \(x\)'s, it must be an identity by the bounded degree. In the splitting cover a three-cycle propagates the identity, so \(P\circ V=R\circ P\) for rational \(R\in\mathbf F_q(a)\). This uses equality of **scores**, not equality of the roots \(V(w_i)\).

Any pole of \(V\) at a finite \(a\) gives a finite pole of \(R\) at \(P(a)\). All preimages of that value are poles of \(V\), and pole orders of \(P\circ V\) are multiples of three. For a regular fibre (three simple roots) the finite pole degree of \(V\) is therefore at least three. For a critical fibre of a **nonpure** cubic (multiplicities \(2,1\)), the pole order of \(R\) must still be a positive multiple of three and the finite pole degree of \(V\) is at least three. This contradicts §1. The only possibility is pure cubes with \(V\)'s only finite pole at \(0\), of order at most two.

In that pure case \(V(\omega a)^3=V(a)^3\) for a primitive cube root \(\omega\); hence \(V\) is a Laurent polynomial with exponents all in one class modulo three. Finite pole degree at most two and infinity growth at most one leave only
\[
 V(a)=K/a,\quad K/a^2,\quad\lambda a+K/a^2,\qquad K\ne0.
\]
With a double pole at zero, the original rows are \(\nu_c/K_c=x^2+xa+O(a^2)\) there; their normalized linear terms \(1/x\) distinguish different live heads. With \(V=K/a\), (4) and native pure cube injectivity force \(y_c=K/x\). Row comparison between \(a=0\) and \(a=\infty\) then gives the head-dependent factor \(1/(x^2y_c)=1/(Kx)\). Again different live heads cannot satisfy (1).

### \(T_V\in\mathbf F_q(P(a))\) cannot occur on the remaining graphs

If \(V\) is bounded at infinity, or has a nonparallel linear leading slope, \(T_V\) has pole order one at infinity. If \(V=a+\beta+O(a^{-1})\) with \(\beta\ne0\), the pole order is two. A rational function of \(P(a)\) has pole order divisible by three, so neither case occurs. With the finite pole bound at most two, the only remaining case would be \(V=a+N/D\) where \(D\) is monic, \(1\le\deg D\le2,\ \deg N=\deg D-1\), with nonzero coprime \(D,N\). Indeed the decay order of \(V-a\) must give a pole order \(2+\operatorname{ord}_\infty(V-a)=3\). Exactly
\[
 T_V=-(3a^2+\kappa)D/N-3a-N/D.
\]
The zeros of \(D\) supply all its poles of total degree \(\deg D\) without cancellation; there is at most one additional pole from \(N\). The total finite pole degree of a rational function of \(P\) is a multiple of three. Thus \(\deg D=2\), \(N=c(a-b)\), \(P'(b)\ne0\), and the denominator of \(T_V\) is precisely the single cubic \(P(a)-P(b)\), up to scalar: there is one simple finite pole in the parent \(P\)-variable, with its full pulled-back fibre. So \(D=Q(a,b)\). Multiplying by \(P(a)-P(b)\) would yield a quadratic polynomial in \(P(a)\), while the exact polynomial is
\[
 -(3a^2+\kappa)Q(a,b)^2/c-3a(a-b)Q(a,b)-c(a-b)^2.
\]
The \(a^5\) coefficient forces \(b=0\). If \(\kappa=0\) this contradicts the coprimality of \(D,N\). Otherwise comparing \(a^4\) to the leading \(a^6\) coefficient forces \(c=-\kappa/3\), and the \(a^2\) coefficient then differs from the required one by \(10\kappa/3\), nonzero. This excludes the last possible descent case.

### Differential-Möbius exception to the zero test

If \(P'(V)=V'P'(a)\) identically, bounded degree and large characteristic force \(V\) to be Möbius. For \(\kappa\ne0\), let \(\alpha^2=-\kappa/3\) and \(L(a)=(a-\alpha)/(a+\alpha)\). The identity says \((L(V(a))/L(a))'=0\); a rational function of bounded degree with zero derivative is constant in this characteristic. For \(\kappa=0\) use \((1/V(a)-1/a)'=0\). The only affine differential solution is the forbidden diagonal, so write \(V(a)=\beta+K/(a-a_0)\), \(K\ne0\). If either source is off this graph, apply (3) from that source, and all the preceding finite-pole tests still apply because they used that one zero and its opposite row only. In particular \(T_V\) has pole order one at infinity, so it cannot descend through \(P\).

If both sources lie on the differential graph, compare the normalized value \(Q(a_0,x)\) at its finite pole to the leading \(a^3\) coefficient \(1/(y-\beta)\) at infinity. Since \(y-\beta=K/(x-a_0)\), proportionality forces either equal heads or the explicit involution
\[
 (x-a_0)(x'-a_0)=P'(a_0).
\]
The derivative identity also gives \(P'(a_0)=P'(\beta)=-3K\ne0\). At infinity the relative \(1/a\) coefficient of the normalized row is
\[
 \beta-A_c-x-\frac{Q(\beta,y)-K}{y-\beta}
 =3x-y-A_c-\beta-4a_0.
\]
The first expression follows by expanding \(V=\beta+K/a+O(a^{-2})\) in (1); the second uses \(P'(\beta)=-3K\). Along the moving graph \(y=V(x)\) this coefficient is \(2x+O(1)\) as \(x\to\infty\). Under the nonidentity involution the other head approaches \(a_0\), its mate tends to infinity, and \(A_{c'}=-y'-2x'+O(1/y')\), so the other coefficient is bounded. Consequently the two first corrections are not identically equal; only boundedly many heads satisfy the equality. This excludes all differential cases.

## 3. The remaining two- and three-sheet target covers are also eliminated

Suppose a positive-dimensional family of source pairs with moving native heads satisfies (1), and the target has degree \(m=2\) or \(3\) over \(a\). In this proof “moving” is taken on one geometric component of the proportionality locus: the locus in the four source variables has bounded complexity by the same two-test-point coefficient argument as in the three-center theorem. An infinite algebraic family with varying heads has, on its normalization, a place where one head has a pole. Thus all pole tests below show finiteness up to bounded fixed-head menus, rather than taking limits of unrelated finite-field point sequences.

At a generic \(a=x\) the distinct target branches may only be the one mate \(y\) of the source, and at most two other mates that all have \(T(a,v)=A_{c'}\), by §1. If \(m=3\), two of the three conjugate \(T\)-values therefore agree identically. A function in a separable prime-degree-three field extension either lies in the base field or has all three conjugates distinct. Thus \(T\in\mathbf F_q(a)\), but then \(Q(a,v)-T(a)(a-v)=0\) makes the extension degree at most two. Contradiction.

For \(m=2\), if \(T\) is not rational in \(a\), its two conjugate values are generically distinct. Hence one target mate at \(a=x\) must equal the actual \(y\). There the numerator of \(\nu_c\) vanishes twice (both factors), so unless \(C_c\) also has a zero of order at least two the phase vanishes at **both** mates. The opposite source row would have to vanish at both and force equal \(T\)'s. The double bracket zero is precisely the differential equation \(P'(v)=v'(a)P'(a)\) from §2, now on the normalized target curve at the source-contact point. Moving actual contacts impose that equation identically. As before it makes \(M(v)/M(a)\) constant for the critical Möbius coordinate \(M\) when \(\kappa\ne0\), or \(1/v-1/a\) constant when pure. Here zero derivative in the function field means a \(q\)-th power, and the pole degrees of these bounded-degree functions are smaller than \(q\); hence they really are constant. Again \(v\) would be rational in \(a\), contradiction.

It remains to treat the exact quadratic cofactor cover
\[
 v^2+(a+t(a))v+a^2+\kappa-a\,t(a)=0,\qquad t(a)\in\mathbf F_q(a).
 \tag{5}
\]
The function \(t\) cannot be constant: at a generic \(a=x\) at least one target mate has \(\nu_c=0\); the opposite source would have \(A_{c'}=t(x)=t\), making its phase identically zero on (5). So discard the bounded critical values of \(t'(x)=0\). If a source itself is on (5), then \(A_c=t(x)\). At \(a=x\) the other mate \(v\ne y\) makes \(C_c\) a unit there, and both numerator factors vanish, giving a double zero. Since \(P(x)\ne P(x')\), the opposite row must use \(t(x)=A_{c'}\), but \(t'(x)\ne0\) prevents a double zero. Thus both sources are off the target curve and
\[
 A_{c'}=t(x),\qquad A_c=t(x').
 \tag{6}
\]
Generic zero target gaps at these projection points are excluded (target gap is nonzero on the curve; only boundedly many intersections with \(v=a\)).

With \(\mathfrak c(a,x)=Q(a,x)/(a-x)\), substitute (5) into \(C_c\) to obtain
\[
 C_c/(a-x)=L_c v+M_c,\quad
 L_c=y-\mathfrak c(a,x)-a-t,\quad
 M_c=y^2+y\mathfrak c(a,x)-a^2+a t.
 \tag{7}
\]
All quotient factors other than \(C_c/C_{c'}\) in (1) are rational in \(a\). Since the two target mates are linearly independent over \(\mathbf F_q(a)\) in the basis \(1,v\), a necessary condition is
\[
 \mathcal D(a,t):=(a-x)(a-x')(L_cM_{c'}-L_{c'}M_c)=0 .
 \tag{8}
\]
Before substituting \(t=t(a)\), this is polynomial in \(a\) and linear in \(t\). With \(\Delta x=x'-x,\ \Delta y=y'-y\), its \(a^4\) coefficient is \(-2\Delta x-\Delta y\), and its \(t\,a^3\) coefficient is \(2(\Delta x-\Delta y)\).

### Bounded \(t\) at infinity

If \(t\to t_\infty\), the first coefficient in (8) gives \(\Delta y=-2\Delta x\). Write \(S=2x+y=2x'+y'\). The next coefficient is \(3(x-x')(x+x'-2S-2t_\infty)\), so
\[
 y=(x'-3x)/2-t_\infty,\qquad
 y'=(x-3x')/2-t_\infty .
\]
Take a pole of the moving source head \(x\). If \(x'\) stays bounded, \(y'\) has a pole and \(A_{c'}=\mathfrak c(x',y')\sim-y'\) is unbounded, unlike \(t(x)\). If \(x'\) also has a pole but of unequal order, the lower head's mate is dominated by the other head, giving the same contradiction to at least one bounded \(A\) in (6). Thus they have equal pole order and leading ratio \(\ell=x'/x\ne0\). Keeping both \(A\)'s bounded forces the leading primitive cube-root ratios \(y/x=\omega_1\), \(y'/x'=\omega_2\) of their leading coefficients. Consequently \(\ell=3+2\omega_1,\ \ell^{-1}=3+2\omega_2\). The product is \(7\) for opposite primitive rotations, or \(5+8\omega_1\) for the same one, never \(1\) in sufficiently large characteristic. Contradiction.

### Growing \(t\) at infinity: with a finite pole

If \(t\) grows faster than linearly, one target mate \(v\sim-t(a)\) violates the infinity boundary test of §1. Thus \(t\sim\lambda a,\ \lambda\ne0\). At \(a=\infty\) there is a branch \(v/a=w\ne0,1\), a root of \(w^2+(1+\lambda)w+1-\lambda=0\). There the leading ratio in (1) is exactly \(K_{c'}/K_c\), as seen from \(Q-A_c(a-v)=(t-A_c)(a-v)\). At any finite pole of \(t\), one mate is \(v\sim-t(a)\) and its pole order is exactly that of \(t\) in the unramified \(a\)-coordinate (the two quadratic roots separate to infinity and to the finite head value). By §1, but now using the known leading ratio, the polynomial transmitting the vertical pole is
\[
 Q(a,x')-Q(a,x)=\Delta x(a+x+x').
\]
Thus there can be only one finite simple pole \(d\), and \(x+x'=-d\).

The top coefficients of (8) give
\[
 (2\lambda-2)\Delta x-(1+2\lambda)\Delta y=0.
\]
The case \(1+2\lambda=0\) is impossible, so set \(s=2(\lambda-1)/(1+2\lambda)\), and \(\Delta y=s\Delta x\). At a pole of the moving head \(x\), \(x'\sim-x\). Keeping \(A_c=t(x')\) of the same order implies \(m=\lim y/x\) finite and not \(1\); if \(y\) dominated \(x\), \(\mathfrak c(x,y)\sim-y\), and if \(y/x\to1\) the denominator \(x-y\) would give too high a pole. Likewise \(m'=\lim y'/x'=2s-m\). Both satisfy
\[
 m^2+(1-\lambda)m+1+\lambda=0.
\]
At a fixed generic target parameter \(a\), the leading \(x^3\)-term in \(L_cM_{c'}-L_{c'}M_c\) must be zero, giving
\[
 (m+1)m'(m'-1)+(m'+1)m(m-1)=0 .
\]
If \(m=m'=s\), this forces \(s\in\{0,\pm1\}\), all incompatible with their displayed defining equations. If \(m\ne m'\), their sum \(2s=\lambda-1\) forces \(\lambda=1\) or \(3/2\); in terms of sum and product the last expression is \(2\lambda^2-7\lambda-3\), equal to \(-8\) or \(-9\), respectively. Contradiction.

### Growing \(t\) at infinity: without a finite pole

Now \(t=\lambda a+\beta,\ \lambda\ne0\). The leading ratio at infinity is the same, and (6) exactly cancels the two linear \(t-A\) factors against the corresponding \(P(a)-P(x)\) factors. Thus
\[
 C_{c'}/Q(a,x')=C_c/Q(a,x).
\]
At \(a=x\) this forces \(Q(v,y')+\mathfrak c(x,x')\Delta y=0\) for both true target mates at that head. Comparing their monic quadratic with (5) gives \(y'=x+t(x)\), and comparing constants gives
\[
 t(x)(3x+t(x))+(1+\lambda)Q(x,x')=0.
\]
The same statements with the source labels swapped give \(y=x'+t(x')\) and the identical equation with \(x'\) in place of \(x\). Their subtraction forces \(\lambda(\lambda+3)(x+x')+(2\lambda+3)\beta=0\). On the other hand \(\Delta y=-(1+\lambda)\Delta x\) and the leading coefficients of (8) give \(2\lambda^2+5\lambda-1=0\), excluding \(\lambda=-3\). Thus \(x+x'\) is fixed. At a moving source pole, \(x'\sim-x,\ y'\sim(1+\lambda)x\), and \(A_{c'}=t(x)\) forces
\[
 2\lambda^2+3\lambda+1=0 .
\]
(The leading-denominator cancellation at \(\lambda=-2\) would give too high a pole, so does not evade this identity.) The two equations force \(\lambda=1\), which satisfies neither in sufficiently large characteristic. This closes the last quadratic case.

**Conclusion.** On any one fixed live bounded-degree native target curve with both raw coordinates nonconstant, genuine source pairs with different native head scores and constant true quotient ratio on that curve are covered by boundedly many fixed-head slices, each fixing a head in one of the two source roles. On a root-private fixed-translation matching this means only boundedly many such original partner pairs. It does not rule out comparisons on different moving target curves, nor an original CP86 translate-overlap for which the quotient has not been shown constant on one and the same target curve.

## 4. The actual relative phase pencil is generically primitive

For two fixed distinct physical source chords with different head scores and \(P'(x_i),P'(y_i)\ne0\), their relative phase
\[
 R(a,v)=\nu_{c_1}(a,v)/\nu_{c_0}(a,v)
\]
is a primitive rational function over the algebraic closure. To see this, each \(C_{c_i}\) is an irreducible plane cubic: it is the fibre product of the two degree-two covers \(u\mapsto\mathfrak c(u,x_i)\) and \(w\mapsto\mathfrak c(w,y_i)\). Their two branch values are \(3x_i\pm2\sqrt{P'(x_i)}\) and \(3y_i\pm2\sqrt{P'(y_i)}\); the two branch sets differ (their sums differ). Thus the quadratic function field extensions are distinct and their fibre product is integral. There is no extra factor from either denominator line, by the nonzero unary derivatives. The two \(C\)'s are different because their leading cubics agree and quadratic difference is \((a+v)((y_1-y_0)a-(x_1-x_0)v)\).

The conics \(N_i=Q(a,v)-A_{c_i}(a-v)\) cannot have a common factor if \(A_{c_0}\ne A_{c_1}\): their difference is a nonzero multiple of \(a-v\), but neither vanishes identically there. They cancel exactly if the two \(A_{c_i}\)'s agree. No extra vertical, cubic-vs-conic, or head-score cancellations occur: \(C_{c_i}\) are irreducible and distinct, the \(N_i\) have no vertical factor, and the two vertical head-score polynomials are coprime. Thus the generic horizontal and vertical line restrictions of \(R\) have degrees respectively \(7\) and \(4\) when the \(A\)'s are distinct, or \(5\) and \(2\) when they agree. If \(R=f(g)\) with \(\deg f>1\), both restriction degrees would be divisible by \(\deg f\). They are coprime. Equivalently the relative algebraic closure of the \(R\)-line in the rational plane function field is trivial (any larger curve field is rational, since it is dominated by a rational surface). The generic fibre is geometrically integral; bounded-degree reducibility equations give only \(O(1)\) geometric exceptional fibres. For example the reducible bidegree locus is a bounded union of proper closed images of coefficient multiplication maps in projective coefficient spaces, so its inverse image in this primitive pencil is a finite set of bounded degree. Bad degree drops are also a bounded menu.

In particular, when the two normalized source scores differ, outside a bounded phase-value menu the genuine target pencil curve has degree four over the \(a\)-line. It cannot support a power-rich matching of partner centers satisfying (1), by (2); the exceptional levels, or the equal-normalized-source row, remain separate. This is conditional on the original supplier retaining (1) on the **same** physical target curve and is not a new signed lower.

[Exact symbolic zero-order, pole and determinant regression](https://github.com/Su-long-ai/math/blob/ab23ccd49bd1635bf33ff31df93c877ee25c06f8/experiments/check_native_relative_phase_partner_curve_rigidity.py).
