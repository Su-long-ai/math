# Five genuine raw entries decode either side of the rational-root denominator

**Scope.** This is an integer count for a *simple or multiple rational root* of the genuine quartic difference, without a discriminant-zero assumption. It does not bound irreducible cubic differences. Put the original fixed cubic into the integral depressed model \(F(x)=x^3+\lambda x\) by \(x\mapsto 3A x+B\) for an original cubic \(A x^3+B x^2+C x+D\); \(\lambda=9AC-3B^2\). Multiplying the score by a constant and dropping a constant per slot preserves the equality. Heights remain \(O_f(M)\). Rational roots, after applying this same affine change, correspond bijectively; any denominators below refer to these **specified** coordinates. Let \(L=M^{o(1)}\) in divisor bounds.

Fix the actual source quartet \(X\) and *one* named target root \(y\). Write \(A_1=\sum X\), \(s=\sum_{x\in X}F(x)\), \(\Delta=\sum Y-A_1\). Let \(r=t/u\) be a finite rational root of \(P_X-P_Y\), reduced, \(u>0\). When \(\Delta\ne0\), the rational-root theorem gives \(u\mid\Delta\); put \(k=\Delta/u\). Apart from an exceptional population of size \(O(Ln^5)\), **either** specifying \(u\) **or** specifying the signed complementary quotient \(k\) after these five physical entries leaves at most \(L\) possible original completions. Both specifications can be chosen from menus depending arbitrarily on the five actual entries. In particular if \(J\ge1\), the union of two such menus of at most \(J\) entries each costs \(O(Ln^5 J)\), whatever the diameter, multiplicities and locations of those menu entries. Even with no prescribed denominators,
\[
 \#\{\text{rationally reducible or zero true differences with }|\Delta|\le H\}
       \ll L n^5(1+\sqrt H).
\]
Indeed \(u|k|=|\Delta|\) ensures at least one side is at most \(\sqrt H\). This estimates sharpened subfamilies, not the unrestricted eighth moment. In particular an excess at height \(M\asymp n^2\) does not guarantee a small denominator or small complementary quotient.

## Divisor mechanism, including the potentially identically divisible stratum

Remove raw overlaps and repeated entries at cost \(Ln^5\) by fixing the repeated coordinate and enough of the remaining coordinates to use a nonzero binary cubic divisor. Explicitly an opposite-shore cancellation leaves a six-entry equality of cost \(Ln^4\) times \(n\); a same-shore repetition has seven free entries, and one may leave two opposite singleton slots for the last divisor, with zero-score cancellations priced by the same six-entry bound. The elementary binary bound used here is: a nonzero difference of two scores has \(L\) representations by the factor \(x-y\), and \(F(x)+F(z)\) has the same property by oddness. At zero a chosen root has \(O(1)\) mates. A six-entry signed equality with coefficients of magnitude one costs \(Ln^4\) by peeling off two slots and treating a zero pair recursively. For the same-shore repetition the identical argument gives \(Ln^5\), with the exceptional zero last pair reducing to a five-variable equation with a repeated coefficient, of cost \(O(Ln^3)\) by another binary divisor or by fixing three variables and handling a zero pair. We can also discard opposite normalized roots within one shore (their two scores cancel) at \(Ln^5\). Now assume all eight raw roots are distinct. Put \(m=t-u y\). For a nondegenerate rational root \(P_X(r)=P_Y(r)\ne0\), and \(m\ne0\) divides \(P_X(y)\): the integer product \(\prod_{x\in X}(t-u x)\) is divisible by \(m\) and reduces modulo \(m\) to \(u^4P_X(y)\), with \((m,u)=1\). Thus there are only \(L\) possible nonzero signed \(m\)'s on this prefix. If \(u\) is given, then \(t=m+u y\) is known, and each of the three remaining \(t-u y_j\) is a divisor of the known nonzero product; this gives \(L\) completions.

For the converse fix \(m\ne0\) and \(k\ne0\). Define the prefix polynomial
\[
 G_y(z)=3P_X(z)-(z-y)\{z^3+\lambda z+F(y)-s\}.
\]
Let \(S=A_1-y+ku\) be the sum of the remaining three actual roots, and \(E\) their second elementary symmetric function. Their cubic polynomial, the true score equality, and \(P_X(r)=P_Y(r)\) give the **exact** identity
\[
 G_y(r)=(r-y)(r-S)(2r^2-Sr+3E-S^2-\lambda).
\]
Thus for an indeterminate \(U\),
\[
 D(U)=m+(2y-A_1)U-kU^2,\qquad H(U)=U^4 G_y(y+m/U)
\]
are integer polynomials and \(D(u)\mid H(u)\) whenever \(D(u)\ne0\), by multiplication of the identity by \(u^4\). If \(D(u)=0\), then \(r=S\) is an integer, so \(u=1\).

It is essential not to assume their resultant is nonzero. Under \(z=y+m/U\), the assertion \(D\mid H\) in \(\mathbb Q[U]\) is equivalent to
\[
 z^2-A_1z+\beta \mid G_y(z),\qquad
                  \beta=y(A_1-y)-mk.
\]
This change preserves multiplicities since \(m,k\ne0\), \(D(0)\ne0\), and \(z=y\) is not a root of the displayed quadratic. Write \(P_X(z)=z^4-A_1z^3+e_2z^2-e_3z+e_4\). In dividing \(G_y\) by that quadratic, compare the cubic and quadratic coefficients to obtain the prospective quotient
\(2z^2+(y-A_1)z+3e_2-\lambda+A_1(y-A_1)-2\beta\).
Comparing the linear coefficient and using \(s=A_1^3-3A_1e_2+3e_3+\lambda A_1\) forces
\[
              (y+A_1)\beta=(y+A_1)y(A_1-y).
\]
Unless \(y=-A_1\), this contradicts \(mk\ne0\). The single possible exceptional value \(y=-A_1\) for a fixed \(X\) contributes only \(Ln^5\) in total: the remaining three roots have a known score and at most \(Ln\) representations (fix one and use the binary divisor, charging its at most \(O(1)\) zero exceptions separately).

Consequently \(D/\gcd(D,H)\) has positive degree, even if only one factor of \(D\) survives cancellation. Clear denominators and use primitive integer representatives, including any contents as polynomial-height integer factors. The nonzero resultant of the two coprime quotients has polynomial height (degrees at most four). At any solution outside the finitely many zeros of the common factor, the integer value of the remaining nonconstant denominator divides a nonzero integer of polynomial height, by Bézout after clearing the contents. There are \(L\) divisors and at most two possible \(u\) per such value. Roots of the common factor are already covered by \(D(u)=0\). This proves the complementary-quotient statement; it does **not** silently apply a divisor bound to a zero resultant.

Finally \(\Delta=0\) includes the projective infinity root and the zero form. For each \(X,y\), the remaining three target roots \(a,b,c\) then have a fixed sum \(S=A_1-y\) and score. Their product \((a+b)(b+c)(c+a)=(S^3-F(a)-F(b)-F(c)+\lambda S)/3\) is fixed. When it is nonzero the signed divisors recover the three pair sums and hence the three roots with \(L\) choices. When zero there is an opposite pair already counted at \(Ln^5\). No step requires field discriminant zero, nor two real roots, nor a preselected rational site.


## Primitive leading height, and the fully split branch

Write a nonzero genuine difference as its signed content \(c\) times a primitive polynomial, and use \(|c|\) for divisibility. On the fixed five-entry prefix, \(c\mid d(y)=P_X(y)\ne0\); its value therefore has only \(L\) possibilities. The preceding argument works with the complementary **primitive** quotient \(k'=\Delta/(cu)\): once \(c,k'\) are specified the required \(k=ck'\) is fixed. Consequently the same upper \(Ln^5(1+\sqrt H)\) holds when it is only \(|\Delta/c|\), not \(|\Delta|\), that is at most \(H\).

There is an unconditional extra saving for the true **fully split** subfamily, including repeated rational factors. The three primitive linear integer factors \(u_j z-t_j\) of its primitive cubic have positive denominators obeying \(u_1u_2u_3=|\Delta/c|\) by Gauss's lemma. Hence some actual root has \(u_j\le|\Delta/c|^{1/3}\). The first half of the five-entry decoder counts this without choosing a distinguished root in advance. Thus its total genuine size at primitive leading height \(\le H\) is \(O(Ln^5(1+H^{1/3}))\), or \(O(Ln^5 M^{1/3})\) for unrestricted \(\Delta\). At critical height \(M\asymp n^2\) this is the absolute \(Ln^{17/3}\) bound for fully rational-split differences (also counting the degree-drop/zero stratum by \(Ln^5\)). Irreducible quadratic factors need not supply a second small rational denominator; this cube-root bound is not asserted for those.


[Exact GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48824316556/job/150121275589) evaluated the complementary-polynomial identity and its nonzero linear remainder at all four target roots of 20 true equal-score examples. At pure score 2331, the disjoint quartets \((1,2,5,13)\), \((3,4,8,12)\) have rational root \(14/3\) and complementary quotient \(2\). For \(F(x)=x^3+x\), at score 41560 the disjoint quartets \((5,13,23,30)\), \((7,18,25,27)\) have root \(67/3\) and the same nonunit quotient \(2\). The finite run checks arithmetic and signs, not the asymptotic argument.


## A priced event on *generic* \(S_3\) words: a source-predicted curve at any late rational site

Fix each true source \(X\). It may prescribe a nonzero polynomial \(H_X(z,w)\in\mathbb Z[z,w]\) of uniformly bounded degree and polynomial height (rational coefficients of bounded height can be cleared). Remove factors supported on vertical lines and factors \(w\); the former must genuinely be excluded, as a vertical factor would accept every quartet. For the remaining equation we count finite rational sites \(r=t/u\) in lowest terms with \(u\ge1\), at which \(H_X(r,P_Y(r))=0\) and \(P_Y(r)\ne0\). The site is **not** specified before seeing the original octet. With the denominator in any set of \(J\) positive integers prescribed by the source (or on the good prefix by \(X,y\)), at most \(O(L n^5(1+J))\) original octets qualify. In particular every integer site at once costs \(Ln^5\), not a number of possible numerators. The original \(P_X-P_Y\) may be genuinely irreducible \(S_3\).

Indeed \(H_X(y,0)\) is a nonzero polynomial in the marked target head \(y\), so its zeros give only \(O(1)\) exceptional \(y\) per \(X\), with at most \(Ln\) remaining genuine completions each. Since \(P_Y(y)=0\), the rational-root theorem on the integral polynomial \(H_X(y+z,P_Y(y+z))\) gives
\[
                  t-u y\mid H_X(y,0)
\]
for every actual nonzero \(t-uy\). If the composition is identically zero, then the graph polynomial \(w-P_Y(z)\) divides \(H_X\); for any fixed \(X\) there are only boundedly many such monic quartics. Otherwise the site has polynomial height from the ordinary polynomial root bound (all coefficients have polynomial height); its numerator is decoded from the named denominator and the signed divisor. At the decoded site, vertical components were removed, so there are boundedly many possible values \(P_Y(r)\); the actual nonzero product \(u^4P_Y(r)=\prod_{j}(t-u y_j)\) gives \(L\) possible targets by factorization. If a separately permitted graph has finitely many sites where \(w=0\) and \(H_X(r,0)=0\), one target root \(r\) is in a bounded source-dependent menu, which also costs \(Ln^5\). The universal component \(w=0\) itself is never a nontrivial receiver.

There is a two-sided upgrade for a **monic integral quartic forecast** \(Q_X(z)\) of polynomial height. Its non-leading coefficients may be any functions of the entire source \(X\); it need not split or even have the same Newton score as \(X\). If \(Q_X-P_Y\) has a rational root, then on all but \(Ln^5\) total exceptions, either its denominator \(u\) or the complementary quotient \((\sum Y-A_Q)/u\), where the cubic coefficient of \(Q_X\) is \(-A_Q\), suffices after \(X,y\). To verify the exceptional step in the proof above, replace \(P_X\) there by \(Q_X\), let \(s_Q=A_Q^3-3A_Qe_2(Q_X)+3e_3(Q_X)+\lambda A_Q\), and keep \(s\) equal to the actual scalar score of \(Y\). The linear-remainder test becomes
\[
 (y+A_Q)[\beta-y(A_Q-y)]=s-s_Q,\qquad
       \beta=y(A_Q-y)-mk.
\]
If \(s=s_Q\), only \(y=-A_Q\) can be exceptional as before. If \(s\ne s_Q\), an exceptional \(y+A_Q\) must divide the fixed nonzero integer \(s-s_Q\), so for each source this again costs \(L\) values of \(y\) and \(Ln^5\) words globally. Values where \(Q_X(y)=0\), including all overlaps between the forecast's rational roots and the target, have bounded \(y\) choices per source. The zero-leading case fixes \(\sum Y\) and is paid exactly as above. The primitive-content and fully split improvements likewise transfer, with \(c\mid Q_X(y)\). Choosing \(Q_X=P_X-\ell_X\) prices true generic differences that attain any source-chosen integer value \(\ell_X\) at a hidden rational site on these denominator budgets. Choosing a menu of \(J\) forecast polynomials costs the sum of their individual bounds; no unconditional short forecast covering the eighth moment is known.

The boundary is concrete: for an arbitrary actual marked target root \(y\) and the sum \(S\) of the other three roots, every quartet automatically satisfies \(3P_Y(S)=(S-y)(F(S)+F(y)-s)\). Using that equality as a universal source-predicted curve would illegally use \(y\) in the forecast and make its anchor value \(H(y,0)\) identically zero. It does not close the scalar moment.


**Pointwise interpretation for rich scalar levels.** For any *one* specified score \(s\), choose a chart (or a monic forecast) after seeing the whole population at that score. The proof of the single-chart bound before summing over \(X\) gives at most \(L n(1+J)\) actual target quartets at that score, independent of the level's total size \(r(s)\). This includes the exceptional marked heads: there are \(L\) such head values for the forecast case, and each leaves at most \(Ln\) actual triples. Consequently a level of size \(n^{1+\gamma}\) cannot be exhausted by fewer than \(n^{\gamma-o(1)}\) arbitrary bounded-degree, polynomial-height charts at freely chosen nonzero integer sites. This is stronger than merely forbidding containment on a raw bounded-degree curve: the accepted targets can have different evaluation sites and do not a priori lie on one curve in raw four-space. There is no proof that every high level must admit the excluded short cover.
