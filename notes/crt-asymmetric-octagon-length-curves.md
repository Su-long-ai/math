# A one-curve arithmetic cut on asymmetric CRT octagons

This works with the actual multivalued root tensor of [the weighted PSD inverse](crt-weighted-psd-simple-octagons.md). In particular it does not assume injectivity modulo \(pq\). Let \(A\subset[1,M]\) have cardinality \(n\asymp\sqrt M\), with actual row and column degree caps \(D_p\le D_q\) at fixed primes \(p,q\). Count the four-row, four-column simple cubic-zero residue octagons, so all eight roots are distinct. Split one into two paths \((a,b,c,d)\), \((a',b',c',d')\) with signs \(+,-,+,-\), from one \(p\)-row to the opposite \(p\)-row. Their exact cubic scores agree. Thus \(a'\equiv a\), \(d'\equiv d\), \(b'\equiv c'\pmod p\), and each adjacent within-path outer pair agrees modulo \(q\).

After fixing the four actual roots \(a,b,c,a'\), prescribe any list of at most \(J\) nonzero real polynomials of fixed bounded degree \(D\) in the two unknown signed lengths
\[
 v=d'-d,\qquad k=c'-b'.
\]
They may depend on \(A,p,q\) and all four anchors. The number of octagons satisfying some listed equation \(F(v,k)=0\) is
\[
 \boxed{O_{D,\eta}\!\left(M^\eta J nD_p^2D_q^2\right).}
 \tag{1}
\]
Only the finite set of actual octagon configurations is counted.

In particular (1) removes **every fixed actual ordinary defect** of the whole octagon, including zero. Indeed the signed difference of the two path ordinary scores is
\[
 H=(a'-a)+k-(c-b)-v,
\]
so prescribing \(H\) using only the four anchors gives one nonzero affine \(F(v,k)\). In the weighted regime \(p\asymp n^a,q\asymp n^b\), \(0<b<a\), \(a+b<1\), (1) costs \(O_{D,\eta}(M^\eta J n^{5-2a-2b+16\delta})\), against the inverse lower scale \(n^{6-3(a+b)-14\delta}\). Thus this cut has margin \(1-a-b\) for fixed \(J\), and is negligible for any \(J\le n^{1-a-b-\rho}\), with fixed \(\rho>30\delta+2\eta\). This is dispersion of actual whole ordinary defects among the surviving octagons; there is no short list of defects deduced for the generic ones.

## 1. Resultant and completion

There are at most \(O(nD_p^2D_q)\) first four anchors: start with \(a\), choose \(b\) in its \(q\)-column, then \(c\) in the \(p\)-row of \(b\), and \(a'\) in the \(p\)-row of \(a\). Write
\[
 C=a'^3-a^3-(c^3-b^3).
\]
Exact score equality gives
\[
 d'^3-d^3=c'^3-b'^3+C.
 \tag{2}
\]
Treat \(C=0\) separately regardless of the list. The first three anchors then determine at most one \(a'\) by its cube. Choose \(b'\) in the \(q\)-column of \(a'\) and \(c'\) in the \(p\)-row of \(b'\); the remaining pair \(d,d'\) has a prescribed nonzero binary cube difference because \(c'\ne b'\). There are divisor-many possibilities: for a fixed nonzero difference of two cubes, the actual signed root difference is a divisor, after which the equation is quadratic. This costs \(O_\eta(M^\eta nD_p^2D_q^2)\).

Fix a four-anchor choice with \(C\ne0\) and one listed curve. We may replace \(F\) by a nonzero integer polynomial of the same degree bound and coefficient heights \(M^{O_D(1)}\). In fact the integer matrix evaluating all monomials of degree at most \(D\) on the actual length pairs of this cut has a nontrivial kernel, since it has the given real relation. Select maximal independent rows and columns; fix a non-pivot coordinate and solve the resulting system by minors to produce a nonzero integer kernel vector. All entries of the matrix have size \(O_D(M^D)\) and there are \(O_D(1)\) columns. Thus this replacement retains every originally selected length pair. It is done separately for each set of anchors and each listed curve.

Strip all factors \(v\) from this polynomial (all \(v\ne0\)) and keep the notation \(F\); then \(H_0(k)=F(0,k)\) is a nonzero integer polynomial. Choose \(\beta=b'\) in the \(q\)-column of \(a'\), with at most \(D_q\) possibilities. The integer \(v\) divides both \(H_0(k)\) and
\[
 L_\beta(k)=(\beta+k)^3-\beta^3+C
\]
by (2). Hence \(v\mid \mathcal R(\beta):=\operatorname{Res}_k(L_\beta(k),H_0(k))\), using the integer polynomial Bézout identity for the resultant. This is not the zero polynomial in \(\beta\): at any nonzero root \(k_0\) of \(H_0\), \(L_\beta(k_0)\) is a quadratic with leading coefficient \(3k_0\ne0\); for \(k_0=0\), its value is \(C\); and if \(H_0\) is constant nonzero the resultant is a nonzero constant.

At a nonexceptional \(\beta\), enumerate the divisor-many \(v\) from the nonzero polynomial-height integer \(\mathcal R(\beta)\). Unless \(F(v,k)\equiv0\) as a polynomial in \(k\), each such \(v\) allows at most \(D\) values of \(k\). Then \(c'=\beta+k\), and (2) is quadratic for \(d\), with leading coefficient \(3v\ne0\); finally \(d'=d+v\). Thus the total here is \(O_{D,\eta}(M^\eta D_q)\).

There are two separate exceptions, both uniform even though the curves vary with the anchors:

* There are \(O_D(1)\) integer \(\beta\) with \(\mathcal R(\beta)=0\) because the resultant for the given anchors and curve is a nonzero bounded-degree polynomial. At each such \(\beta\), choose \(c'\) on its \(p\)-row in at most \(D_p\) ways, then complete the nonzero difference in \(d,d'\) by divisors. A zero prescribed difference has no valid completion. This costs \(O_{D,\eta}(M^\eta D_p)\le O_{D,\eta}(M^\eta D_q)\).
* There are only \(O_D(1)\) values \(v_0\) with \(F(v_0,k)\equiv0\), as they are roots of any one nonzero coefficient polynomial of \(F\) in \(k\). Count these **before choosing \(\beta\)**. For each such nonzero \(v_0\), choose \(d\) in the \(q\)-column of \(c\) (at most \(D_q\) ways), set \(d'=d+v_0\), then let (2) prescribe the nonzero \(c'^3-b'^3\). This binary difference has divisor-many lifts. Again the cost is \(O_{D,\eta}(M^\eta D_q)\), not \(D_q^2\).

Multiplying by the first four anchors and \(J\) proves (1). Every stage either imposes actual memberships or discards them for an upper bound; no unrestricted residue family is substituted for the \(D_p,D_q\) bounds.

## 2. One arbitrary additional actual polynomial moment

The same estimate (1) holds for a list of \(J\) additional polynomial defect tests instead of length-plane curves. A test prescribes the signed whole-octagon defect in a polynomial \(P(X)\) of bounded degree and integer coefficients of polynomial height, not a constant plus a multiple of \(X^3\). Both \(P\) and the defect target may depend on the four anchors, but not on further roots. This includes a fixed actual quadratic defect irrespective of the ordinary defect. A rational polynomial of polynomial height is allowed by clearing denominators (and omitting incompatible non-integral target values). For a test of degree three, subtract its cubic coefficient times \(X^3\) without changing its defect; then \(\deg P\ne3\) and \(\deg P\ge1\).

Handle \(C=0\) as above. For \(C\ne0\), write \(L=P(a')-P(a)-P(c)+P(b)\) minus the prescribed defect. For \(\beta=b'\), \(x=c'\) and \(v=d'-d\), the two exact equations are
\[
 (d+v)^3-d^3=x^3-\beta^3+C,\qquad
 P(d+v)-P(d)=P(x)-P(\beta)+L.
 \tag{3}
\]
Thus \(v\) divides the resultant in \(x\) of \(g=x^3-\beta^3+C\) and \(h=P(x)-P(\beta)+L\), wherever it is nonzero. This resultant is a nonzero polynomial in \(\beta\). To see this, \(g=0\) is absolutely irreducible: \(\beta^3-C\) is not a cube in \(\mathbb C(\beta)\) since \(C\ne0\) makes its three roots simple. If \(g\) divided \(h\), the automorphism \(x\mapsto \zeta x\) for a primitive cube root of unity \(\zeta\) would give \(P(\zeta x)=P(x)\) identically since \(x\) is nonconstant on the curve. This requires \(P(X)=Q(X^3)\). Then \(Q(\beta^3-C)-Q(\beta^3)+L\) would be the zero polynomial, requiring \(Q\) to be at most linear by taking a nonzero finite difference, which was excluded.

Apart from \(O_D(1)\) exceptional \(\beta\), enumerate divisor-many \(v\). For a fixed nonzero \(v\), the first equation (3) is absolutely irreducible in \((x,d)\): as a quadratic in \(d\) it has discriminant of degree three in \(x\), which is not a square in \(\mathbb C(x)\). The second equation does not vanish identically on this curve. Indeed as \(x\) tends to infinity on either complex branch one has \(d\sim c_0 x^{3/2}\) with \(c_0\ne0\). The leading order of \(P(d+v)-P(d)\) is \(x^{3(\deg P-1)/2}\), while that of \(P(x)\) is \(x^{\deg P}\); these differ since \(\deg P\ne3\). Bézout gives \(O_D(1)\) solutions. At exceptional \(\beta\), choose \(c'\) in its \(p\)-row and recover the other pair by the nonzero prescribed binary cube difference as in Section 1. This proves (1) for the additional defect tests. No mechanism forcing any such exact auxiliary defect is asserted.
