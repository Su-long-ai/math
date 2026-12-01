# Sharp mixed sixth for two fixed score residues and a complementary actual root row

Let \(P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\) be fixed, \(a\ne0\), and use arbitrary finitely supported complex weights on three real root sets \(B_1,B_2,C\subset[1,M]\cap\mathbb Z\). Write \(F_{B_i}(\alpha)=\sum_{x\in B_i}u_{i,x}e(\alpha P(x))\) and \(F_C\) similarly. Assume each \(P(B_i)\) lies in **one specified scalar residue class** modulo \(p\ge1\); the two specified classes may differ. Put
\[
 M_{C,p}=\sum_{r\bmod p}
       \left(\sum_{\substack{x\in C\\P(x)\equiv r\bmod p}}|u_{C,x}|\right)^2 .
\]
Then for every \(\eta>0\),
\[
 \boxed{\displaystyle
 \int_{\mathbb T}|F_{B_1}F_{B_2}F_C|^2
       \ll_{P,\eta} M^\eta\|u_1\|_2^2\|u_2\|_2^2 M_{C,p}.}       \tag{1}
\]
There is no assumption that either root class has \(\Theta(n)\) elements, that they lie in the same root class, or that they have the same actual input. Both are also allowed to coincide, with possibly different weights. If the largest actual \(P(C)\bmod p\) fibre has \(L\) roots, \(M_{C,p}\le L\|u_C\|_2^2\).

If \(p\) is prime with \(p\nmid a\), and \(C\) lies in one actual root residue class modulo a positive integer \(q\) with \((p,q)=1\), \(p q>M\), then \(L\le3\). Indeed each fixed score mod \(p\) supplies at most three root residues mod \(p\); its intersection with the true \(q\)-row is at most one actual integer per residue by CRT and height. Thus (1) is a **sharp mixed sixth**, uniformly even for \(p<\sqrt M\) if \(q\) compensates. No such minimum size is required for \(p\) alone.

## Binary exceptional score for different or identical roles

For the two fixed roles, \(H=F_{B_1}F_{B_2}\) has
\[
                \|H\|_2^2 \ll_{P,\eta} M^\eta\|u_1\|_2^2\|u_2\|_2^2. \tag{2}
\]
To see it with all signs and repeated-root issues explicit, let \(X=3a x+b,\ Y=3a y+b,\ K=9ac-3b^2,\ C_0=27a^2d-b^3-Kb\). Then
\[
 27a^2(P(x)+P(y))-2C_0
     =(X+Y)(X^2-XY+Y^2+K).
\]
At any nonzero left side, choose the integer factor \(X+Y\) from its signed divisors; fixing the second factor then determines \(XY\) and at most two ordered roots. Uniformly this gives \(O(M^\eta)\) ordered binary lifts, even for different \(B_1,B_2\), and Cauchy per score bounds the sum of the squared weighted coefficients by \(M^\eta\|u_1\|_2^2\|u_2\|_2^2\).

The left side can vanish at **one scalar pair score** (or none if that score is not integral), not at an arbitrary family of moving scores. Its bipartite graph \(P(x)+P(y)=s_0\) on \(B_1,B_2\) has every row and column degree at most three, because fixing either root leaves a cubic equation in the other. Thus the coefficient of this entire genuine exceptional fibre has modulus at most \(3\|u_1\|_2\|u_2\|_2\), by Cauchy on its actual edges and the two degree caps. This includes diagonal coincidences when the role sets overlap; no artificial disjointness or positivity of the complex weights is assumed. This proves (2).

## Exact residue projection and actual sumset form

The support of \(H\) is in one scalar residue class modulo \(p\), so \(|H|^2\) has spectrum in \(p\mathbb Z\). Decompose \(F_C=\sum_r F_{C,r}\) by actual score residues. Exact orthogonality in the torus gives
\[
  \int |H F_C|^2=\sum_r\int |H F_{C,r}|^2
                 \le M_{C,p}\|H\|_2^2 .
\]
This and (2) prove (1). All orientation/conjugation patterns in the norm give the same integral, because the product modulus is unchanged; there is no assumption of pointwise Fourier coefficient positivity in the weighted estimate.

For unweighted nonempty banks, choosing one actual root representative of each distinct \(P(C)\bmod p\) and applying Parseval/Cauchy to the genuine triple representation function gives
\[
 \big|\,\pm P(B_1)\pm P(B_2)\pm P(C)\,\big|
       \gg_{P,\eta} M^{-\eta}|B_1||B_2|\,|P(C)\bmod p| .       \tag{3}
\]
Here each sign is fixed, independently. Distinct residues of the last role can equivalently be attached as disjoint translates of the true binary score sum of the first two. This is a mixed true-root transfer when a prior additive inverse supplies the indicated two fixed score classes and complementary scatter. It does not claim that such fibres or sufficient population follow for every Borenstein–Croot score core.
