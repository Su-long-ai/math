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
