# Index-one D9 pure polar resonances and two further excluded partitions

Supplement to the [native sextic and first polar partition cut](https://github.com/Su-long-ai/math/blob/a0e8977c747bf02eb6528e0beb244692e03f5f5b/notes/support-nonpure-d9-r6-index1-sextic-norm-polar-partitions.md). We work at a hypothetical **pure** polar exit of the actual birational degree-six-sum chart. This does not assert that all index-one shapes have a pure exit, and neither the index-one carrier nor the main theorem is closed.

## 1. Common setup and local scaling

Keep the pure identity \(4(l-Z^3)=3r(W+\epsilon r)(W-\epsilon r)\) with \(\epsilon^2=-\Lambda^{-6}/3\), \(e=\nu\epsilon>0\), let \(\beta=\nu l/3>0\), and work geometrically over a finite extension for local comparisons. We assume residue characteristic 11 or 17. The actual index-one sextic at \(r=0\) is \((X^3-l)^2\); in particular each of the three actual \(Z\)-values above \(r=0\) occurs exactly twice, counting multiplicity. All local factorizations below count actual roots with multiplicity.

At any residue disc with \(m=\operatorname{ord}\bar r,\ n=\operatorname{ord}\bar Z\) and \(k=(3n-m)/2\), \(Z\) has \(n\) actual zeroes there; centre at their mean. Until the first splitting of these zeroes they all have the same leading location, and at a scale of valuation \(\lambda\) before or at that first split, the Gauss order of \(Z\) is \(n\lambda\), with degree \(n\) in the polynomial reduction. Let the score-visible threshold be \(\lambda=\beta/n\). Until the earlier of this threshold and the first zero split, every actual root of each \(Z-\zeta_i\) in the disc, and therefore of \(r,W\pm\epsilon r\), is inside the radius in use. Their reductions after factoring the respective monic local root polynomials then have degrees \(m,k,k\). The exact difference between the latter factors is \(2\epsilon r\); its relative leading order is \(e+(m-k)\lambda\). When positive, their normalized leading root polynomials coincide. The same form of the equation holds with a nonzero scalar unit and the adjusted \(l,\epsilon\) on any subsequent residue disc. All centres and fractional radii in these geometric comparisons can be passed to a finite extension.

Two elementary consequences repeatedly used below:

* At an **invisible** split (score not yet visible), with positive \(e+(m-k)\lambda\), a child of \(Z\)-multiplicity one has \(r\)-multiplicity three: parity makes it odd, and \((1,1)\) is impossible by the actual root-distance lemma. A child of multiplicity two cannot have \(r\)-multiplicity two by the same note. If such a child has no \(r\)-roots, and all \(r\)-roots of the parent are in one other residue child, the \(r\)-derivative is unit at this child in our degrees \(m\le5\). The outside-root Mason test then excludes it.
* If the score is visible and the \(W\pm\) leading polynomials coincide, the reduced \(Z\)-polynomial of degree \(n\) has three distinct target fibres, hence at least \(n+2\) odd roots in total (at most \(n-1\) finite ramification loss doubled). All these must lie in the leading \(r\)-factor. When \(n=3\), at least one target fibre must be entirely simple, since there are only two finite critical points. All three of those simple points would lie in the \(r\)-factor; the actual special-fibre statement allows at most two \(r\)-roots at that label, which also excludes this situation. This last stronger bound uses actual liftable simple roots in a distinct score fibre, not merely formal parity.

## 2. The two small high-gap clusters force different resonances

For \((m,n)=(1,3),(2,4)\) one has \(k=m+3\). We claim
\[
                         \beta=ne/3.                            \tag{1}
\]
The resonance radius is \(\lambda=e/3\). If score visibility came first, the preceding odd-root bound \(m\ge n+2\) would fail. If an invisible zero split came first, \((1,3)\) necessarily has a multiplicity-one child, already requiring three \(r\)-roots. For \((2,4)\), any multiplicity-one child is already impossible, and the only split without one is \(2+2\); distributing the two \(r\)-roots forces a forbidden \((2,2)\).

If the resonance came strictly before either event, all roots of both leading \(W\)-factors would be in the single monomial zero, but their difference is now the nonzero degree-\(m\) leading \(r\)-factor. That is impossible because both root polynomials have degree \(k>m\) with identical top coefficient. At a resonance that is also an **invisible** split, the normalized leading equations have the form \(A^3=u R P_+P_-\), \(P_+-P_-=cR\) with units \(u,c\), \(\deg A=n,\deg R=m,\deg P_\pm=k\) and equal leading coefficients of \(P_\pm\). Put \(D=\gcd(P_+,P_-,R)\), of degree \(g\le m\). After dividing all three terms of the difference equation by \(D\) they are pairwise coprime, with all roots in the at most \(n\) roots of \(A\). Polynomial abc gives \(k-g\le n-1\) (the relevant nonconstant degree is \(<11\)). If \((m,n)=(1,3)\) this is impossible. For \((2,4)\) it forces \(g=2\) and \(A\) with four simple roots. Then \(R\) divides both \(P_\pm\), is squarefree, and after dividing by \(R\) each quotient is a shifted monic cubic at one of the remaining two distinct roots of \(A\), up to their common leading coefficient. They cannot differ by a nonzero constant. This excludes that tie as well. Thus visibility and the \(\epsilon\)-resonance must occur together, proving (1). At that scale the three leading polynomials do have actual degrees \(m,n,k\) with nonzero constant \(l\); there is no dropped-degree surrogate.

In particular the global pure polar partition \((3,2,1)\) cannot occur: the degree-eight \(\bar Z\) is forced to have respective multiplicities \(1,4,3\), and (1) would require both \(\beta=4e/3\) and \(\beta=e\).

## 3. Excluding the partition \((5,1)\), and narrowing the remaining ones

A local \((5,3)\) is impossible. Its \(k=2\), so the relative difference remains strictly small up to the first event. At score visibility use the forbidden three simple roots in one actual score fibre of the reduced cubic. At an earlier split, \(1+1+1\) requires nine \(r\)-roots and \(2+1\) forces the impossible \((2,2)\) next to \((3,1)\). A local \((3,3)\) is also impossible: \(k=3\), the same score-visible comparison applies, and a split \(2+1\) gives the entire \(r\)-mass three to the multiplicity-one child, leaving a double exterior root with unit \(r'\). The split \(1+1+1\) is again impossible. These exclusions concern local multiplicity pairs, not the separate global partition labelled \((3,3)\).

In the global partition \((5,1)\), therefore, the \(Z\)-multiplicities must be \(5,3\) and there can be no exterior \(Z\)-root. The small disc with \((1,3)\) forces \(\beta=e\). In the other disc the local pair \((5,5)\) has \(k=5\); score visibility before any split would require at least seven \(r\)-roots. It must split first invisibly, with relative difference still small. The only splits not already excluded are \(4+1\) and \(3+2\): using the multiplicity-one rule, the forbidden \((2,2),(3,3),(5,3)\), and the exterior-root test when all of \(r\) is in one child, these splits give respectively a child \((2,4)\), or children \((1,3),(4,2)\). At the earlier split of valuation \(\lambda>0\), the parent local degrees of \(r,Z,W\) are all five, so \(\epsilon\) retains its valuation \(e\), while the new \(\beta\) is \(\beta-5\lambda<e\). Either indicated child contradicts (1). Thus the entire partition \((5,1)\) is excluded.

For later use a local \((4,4)\) must have an invisible \(3+1\) split, giving \((1,3),(3,1)\) and \(\beta=e+4\lambda_{\rm split}>e\). Indeed visibility would require six odd roots, and other possible splits have either two multiplicity-one children, two forbidden \((2,2)\)'s, or \(2+2\) with all the \(r\)-mass in one child and an excluded exterior unit-\(r'\) double root. A local \((4,2)\) at score visibility has its quadratic critical value equal one \(\zeta_i\) in the reduced comparison; its four \(r\)-roots go two to each of the other two labels. (An earlier \(1+1\) split requires six \(r\)-roots and is impossible.)

The global \((3,3)\) partition now requires \(Z\)-multiplicities \((1,5)\) and one exterior double root, or \((1,7)\) and no exterior root, up to swap. In either case the \((3,1)\) disc uses one \(r\)-root of each score label. For the global \((4,1,1)\) partition, the multiplicities remain \((2,3,3)\) and \(\beta=e\); the two simple \(r\)-discs must belong to the same critical label in the heavy quadratic disc. None of these statements rules out the remaining resonance.

## 4. The \((2,4)\) local check over the actual 17-adic base

Here restrict to a global \((4,2)\) partition at 17 and its distinguished \(r\)-multiplicity-two disc, when the \(Z\)-multiplicity there is four. The two distinct \(r\)-discs (multiplicities four and two) are defined over the residue field \(\mathbb F_{17}\). The initial largest scale \(\Lambda\) can be taken to be a power of a totally ramified root of 17, with residue field unchanged. The mean of the four local \(Z=0\) roots is fixed over that field because its disc is distinguished. At the local resonance (1) use the exact scale \(\tau=\Lambda^{-1}\) (\(\nu\tau=e/3\)). Divide \(r,Z,W\) in that disc by \(\tau^2,\tau^4,\tau^5\), respectively. Their reductions over \(\mathbb F_{17}\) have exact degrees \(2,4,5\), the local \(l\) is a unit, and the coefficient of \(r^3\) is now **exactly** \(1\) because it was \(\Lambda^{-6}\). Depress \(r\), divide the raw coordinates by its leading coefficient, then use a rational source scaling and common raw dilation to give leading coefficients \(1,-3,6\), using \(4z^3+3w^2=0\) as usual. This common dilation leaves the coefficient of \(r^3\) equal to \(1\). This is a finite calculation over the actual base residue field, not a claim of absence over \(\overline{\mathbb F}_{17}\).

The full finite residue equations are
\[
 r=t^2+a,\quad Z=(-3t^2+bt+c)r+Ht+E,\qquad
 4(l-Z^3)-r^3=108\,r\,Q_5^2,\quad Q_5\text{ monic}.
\]
They require \(H(3E^2-aH^2)=0\), \(l=E^3-3aEH^2\ne0\) by reducing \(Z^3-l\) modulo \(r\). The companion exhaustive finite check takes every such tuple and tests all coefficients of the actual square: over \(\mathbb F_{17}\) there are no solutions; over \(\mathbb F_{11}\) there are four, all in the two-distinct-score class, so the residue obstruction is genuinely prime-specific. Consequently in a global \((4,2)\) pure polar exit at **17** the multiplicity-two \(r\)-disc is not \((2,4)\). The only remaining \(Z\)-allocation of total degree eight there is \((2,6)\) (with no exterior \(Z\)-root), since the unique exterior critical point can carry at most one double root. Thus the global partition itself has not been fully priced.

## 5. The actual section excludes the remaining \((4,2)\) pattern

There is an essential extra constraint from the original degree-three section, not available to an arbitrary cubic identity. In the global raw scaling \(r,Z,W\) have weights \(6,8,9\). The coefficients of the section other than the fixed \(W^2-36r^3\) are integral after their respective induced weights. Otherwise divide by their largest pole: the residue would be a nonzero **quadratic** relation among \(\bar r,\bar Z,\bar W\), whereas the ten monomials of degree at most two have pairwise distinct actual source degrees \(18,17,16,15,14,12,9,8,6,0\). Hence the full section survives in the form
\[
 \bar W^2=36\bar r^3+(\alpha\bar Z+\beta_0\bar r+\gamma)\bar W+
 B\bar Z^2+C\bar r\bar Z+D\bar r^2+E\bar Z+F\bar r+G.
\]
For the remaining \((4,2)\) pattern at 17 the residue polynomials are, with distinct \(a,b\) and fixed leading coefficients,
\[
 \bar r=(t-a)^4(t-b)^2,\quad
 \bar Z=-3(t-a)^2(t-b)^6,\quad
 \bar W=6(t-a)(t-b)^8.
\]
At \(b\), successive orders \(0,2,4\) force \(G=F=D=0\), and at order six the terms \(36\bar r^3+E\bar Z\) give \(E=12(b-a)^{10}\). At \(a\), order one gives \(\gamma=0\), and order two compares \(\bar W^2=E\bar Z+\cdots\), giving \(E=-12(a-b)^{10}\). This is impossible in characteristic 17. So \((4,2)\) is excluded **on the true section at 17**. At 11 the finite degree-five alternative in the previous section is not discarded.

## 6. The \((1,5)\) allocation in global \((3,3)\) is also excluded at 17

Here the heavy local pair is \((m,n)=(3,5)\), with \(k=6\) and \(\epsilon\)-resonance at \(e/3\). Score visibility before resonance is impossible by the odd-root bound. At an earlier invisible split, any multiplicity-one child takes all three \(r\)-roots, leaving an outside root of \(Z\) with \(r'\) unit. Without such a child the only split is \(3+2\); allocation gives either \((3,3)\) or \((2,2)\), both forbidden. At a resonance also an invisible split, write \(A^3=u R P_+P_-\), \(P_+-P_-=cR\) as above. Polynomial abc with \(k=6,n=5\) forces their common gcd degree \(g\) to be at least two. If \(g=3\), divide by \(R\): \(A/R\) is integral as a polynomial, and the two coprime quotients of degree three are cubes of linear polynomials differing by nonzero constant, impossible. If \(g=2\), polynomial abc is equality and \(A\) has five distinct roots. After dividing out the common cube \(D^3\), the remaining degree-one \(R/D\) root cannot meet either quotient \(P_\pm/D\) since their difference is \(cR/D\) and they are coprime. It gives a simple root of a cube, impossible. Strictly earlier resonance alone is impossible by the monomial argument. Thus the heavy disc attains exactly the simultaneous score visibility and \(e/3\) resonance.

The other \(Z\)-root outside \(r\) is at the simple stationary midpoint. Normalizing the two depressed residue \(r\)-roots to \(1,-1\), the residue polynomials are
\[
 \bar r=(t-1)^3(t+1)^3,\quad
 \bar Z=-3(t-1)(t+1)^5t^2,\quad
 \bar W=6(t+1)^6t^3 .
\]
Their actual section has \(D=36,\ \gamma=384,\ E=F=G=0\), as can be read at the two support roots and midpoint, or checked by substituting the full section coefficient vector in order
\[
 (\alpha,B,\beta_0,C,D,\gamma,E,F,G)
     =(-24,-180,312,36,36,384,0,0,0).
\]
Scaling the two depressed \(r\)-roots to \(\pm1\) only changes these coefficients by powers of a unit, so \(D,\gamma\) are units at 17. At the heavy local scale \(r,Z,W\) have weights \(3,5,6\), respectively; the section leading terms \(\gamma W+D r^2\) are at the same order six. All other quadratic terms have larger order; any potentially lower term among \(E Z,F r,G\) must have coefficient large enough to reach at least order six, since the candidate lower-degree monomials have distinct actual local degrees. The leading section therefore gives an **actual linear formula** for the local \(W\),
\[
                  W=6r^2+aZ+br+c,
\]
after the monic normalization (the displayed leading coefficient follows from the true cubic identity). As before the scale is \(\tau=\Lambda^{-1}\) because the resonance is \(e/3\); after dividing \(r,Z,W\) by \(\tau^3,\tau^5,\tau^6\), the coefficient of \(r^3\) is \(1\). These transformations take place in a field with residue \(\mathbb F_{17}\) because the two \(r\)-discs are distinguished by their unequal \(Z\)-multiplicities. Leading \(r,Z,W\) coefficients normalize to \(1,-3,6\) by rational scaling in that residue field; \(\deg Z-\deg r=2\) and \(\deg W-\deg r=3\).

Set \(r=t^3+pt+q\). Since \(Z\) has degree five, it is primitive over the cubic \(r\)-line; the actual equation after substitution of \(W\) is a monic cubic in \(Z\), whose trace is \(-3a^2r/4\). Its degree bounds and trace-free basis give
\[
 Z=(-3r+B)(t^2+2p/3)+(C r+D)t-a^2r/4 .
\]
The top \(t^{14},t^{12},t^{11},t^9\) coefficients of the true equation read \(C=a\) and \(B,D,c\) linearly with constant unit pivots (certificate). The finite field search exhausts all \(17^4\) choices of \((a,b,p,q)\), checks the true norm \(k=0,l\ne0\) at \(r=0\), and tests the full identity. There are no solutions at 17. The same enumeration happens to give none at 11 and two at 23. This disc is therefore excluded at 17, with the same scope as the degree-five check.

## 7. The \((1,7)\) allocation is also excluded at 17

The heavy disc now has \((m,n,k)=(3,7,9)\), so the first possible resonance is \(e/6\). Score visibility earlier than resonance again fails. At an earlier invisible split, a multiplicity-one child takes all three \(r\)-roots and creates an excluded outside root with unit \(r'\). The remaining degree-seven splits are \(5+2\), \(3+2+2\), and \(4+3\). In the first two, the degree-two children contain no \(r\)-roots (their otherwise possible multiplicity two is forbidden); then all \(r\)-roots are in a different child and \(r'\) is unit at them. In \(4+3\), either all \(r\)-roots are in the multiplicity-three child, likewise impossible, or the child pairs are \((2,4),(1,3)\). These would require unequal \(\beta'\) from (1) with the same still-positive \(e'\), impossible. At an invisible split simultaneous with resonance, polynomial abc in \(P_+-P_-=cR\), with \(k=9,n=7\), forces common gcd degree three. Then \(R\) divides both, \(A/R\) is a polynomial, and the two coprime quotients of degree six are cubes of quadratics differing by a nonzero constant. They cannot do so: factor the difference of cubes into three linear combinations over a geometric field. Strictly earlier resonance alone is also impossible by the monomial argument. Hence visibility and resonance occur together at \(\lambda=e/6\).

At residue locations normalized to \(1,-1\), the polynomials now are \(r=(t-1)^3(t+1)^3,\ Z=-3(t-1)(t+1)^7,\ W=6(t+1)^9\). The genuine section has coefficient vector
\[
 (\alpha,B,\beta_0,C,D,\gamma,E,F,G)=(-36,-432,1440,1728,0,3072,0,0,0).
\]
For example \(D=0\) follows at the heavy root from order six, while the coefficient of \(W\) is a unit by order zero at the light root. Under the local order scaling \(3,7,9\), the terms \(\gamma W,36r^3\) occur together at order nine, every other quadratic term except \(D r^2\) is later, and lower-degree terms \(D r^2,E Z,F r,G\) cannot occur strictly earlier because their degrees are different. Thus the local \(W\) is a cubic in \(r\) plus a constant times \(Z\). The use of \(\tau=\sqrt{\Lambda^{-1}}\), a power of the same uniformizer in a larger totally ramified extension, gives the coefficient of \(r^3\) in the actual cubic equal to \(1\) (\(\Lambda^{-6}\tau^{-12}=1\)). The unequal \(Z\)-multiplicities again distinguish both discs over \(\mathbb F_{17}\).

Make \(r\) monic and depressed. Its companion degrees are seven and nine, so their leading coefficients are \(-3u^2,6u^3\) for some \(u\ne0\). A rational source and common raw rescaling maintaining monicity changes \(u\) by a square, so at 17 only the two gauges \(u=1,3\) are needed. We have
\[
 W=6u^3r^3+aZ+br^2+cr+d,
 \qquad
 Z=(-3u^2r^2+B r+C)t+(D r+E)(t^2+2p/3)-a^2r/4 .
\]
The second formula follows from \(\operatorname{Tr}_{\mathbb F_{17}(t)/\mathbb F_{17}(r)}Z=-3a^2r/4\) as before (seven and three are coprime). Direct \(t^{19},t^{18},t^{16},t^{15}\) comparisons fix \(D,B,E,C\), \(t^{13}\) is affine in \(c\) (the zero coefficient is kept), and \(t^{12}\) fixes \(d\). The certificate enumerates all genuine remaining samples \((a,b,p,q,c)\) using those pivots, tests the true norm \(k=0,l\ne0\), and tests the full pure identity. Each of the two gauges at 17 has 88,145 candidates after the \(c\)-pivot, 8,544 after the norm check, and zero solutions. Thus this last \((3,3)\) allocation is excluded at 17.

## 8. Remaining scope

At 17 only \((4,1,1)\) with \(Z\)-multiplicities \((2,3,3)\) remains in this pure polar test. It is further constrained by the residue section: the two simple roots' scalar coefficients give \(E=12(b-a)^{10}=12(c-a)^{10}\) and the heavy disc gives \(E=-12(a-b)^5(a-c)^5\). Thus \(((b-a)/(c-a))^5=-1\). Since the two simple roots are in \(\mathbb F_{17^2}\) and that field has no nontrivial fifth root of unity, the heavy root is their midpoint and is zero in the depressed normalization. The residue \(r,Z\) are even and \(W\) odd, and the odd section coefficients vanish **in the residue**, not necessarily on a genuine index-one lift.

Separately, if a rational squared-level component of the index-one locus has a finite regular pure pole whose projection specializes to the quadratic subfield, that pure map is already immersive by the [previous 11-adic closure](https://github.com/Su-long-ai/math/blob/1c1e2c042bff5e460fa265d4d46cae4c35cb6e13/notes/support-nonpure-d9-r6-index2-padic-pure-immersion-closure.md). The same logarithmic tangent injection applies to all nearby raw polynomial deformations, not just even ones: fixing leading \(r,Z,W\) kills scaling because their degrees differ, and depressing \(r\) kills translation by its missing \(t^5\) coefficient. Thus \(k\) is simple at such a pole, incompatible with a geometric square. This does not show every index-one component reaches such a pole, or classify the birational pure limits.

No finite field null calculation here is promoted to unrestricted characteristic-zero nonexistence.
