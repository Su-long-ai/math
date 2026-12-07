# A fixed genuinely shared offset cannot have a rich bounded-rational triple graph

**Unrestricted cubic eighth moment OPEN.** This is an exact obstruction for the remaining all-active, pairwise-distinct signed projected normals in the [original hyperplane analysis](https://github.com/Su-long-ai/math/blob/0023bd72670c7b972abb160963372772251abeee/notes/support-zero-coefficient-hyperplane-two-name-price.md#4-an-all-active-high-ratio-rejection-with-the-same-two-name-mechanism). It does not assume high normal height or use a named prime. It prices a bounded-degree rational candidate for a **whole actual three-root graph** with shared offsets. It does **not** show that the original heavy profiles supply such a graph, nor that arbitrary distinct points in one elliptic profile are rationally related in this uniform sense.

Let \(F(x,y,z)=f(x)+f(y)+f(z)\), \(f(X)=X^3+\kappa X\). Fix the true rational projected direction \((a,b,c)\) with all three coefficients nonzero and pairwise distinct, and set \(s=ax+by+cz\). Fix any two rational shared offsets \(D,E\). Suppose that a rational map \(\Phi=(\phi_1,\phi_2,\phi_3)\) over \(\mathbb Q\) of bounded coordinate degrees \(D_0\) satisfies the identities
\[
         F(\Phi(x,y,z))=F(x,y,z)+D,\qquad
         (a,b,c)\cdot\Phi(x,y,z)=s+E.                              \tag{1}
\]
Then on its actual affine regular domain there are \(O_{D_0}(Ln^2)\) true graph pairs from the genuine \(n\)-element integer raw dictionary of height at most \(M\), unless \(\Phi\) is the identity and \(D=E=0\). The offsets, normal, and original rational graph need no supplied coefficient bounds. A point where the rational map is undefined is not a prescribed graph value.

## 1. A nonidentity shared-offset graph must have a true pole in the last raw variable

Assume temporarily that all three \(\phi_i\) are polynomials in \(z\) over \(\mathbb Q(x,y)\). Their maximum degree is at least one because \(c\ne0\). If it exceeded one, the vector of top \(z\)-coefficients would be a point of the binary intersection
\[
   X_1^3+X_2^3+X_3^3=0,\qquad aX_1+bX_2+cX_3=0
\]
over the rational function field \(\mathbb Q(x,y)\). This finite intersection has no rational point: the only rational Fermat infinity points have two opposite equal nonzero coordinates and the third zero, incompatible with pairwise distinct \(a,b,c\). Algebraic constants in \(\mathbb Q(x,y)\) are rational, so it has no point over that field either. Thus the maximum degree is one. Write
\[
       \Phi(x,y,z)=\lambda(x,y)z+\mu(x,y).
\]
The leading vector \(\lambda\) lies on the fixed affine curve
\[
       \sum_i\lambda_i^3=1,\qquad a\lambda_1+b\lambda_2+c\lambda_3=c.       \tag{2}
\]

Its projective plane cubic is smooth. At infinity the derivative of the homogenizing coordinate in the Fermat equation is zero, whereas the corresponding plane coefficient is \(-c\ne0\), so no point there is a singular section point. If there were an affine singular point, its gradient would be proportional to \((a,b,c)\). The nonzero ratios \(r=\lambda_1/\lambda_3\), \(q=\lambda_2/\lambda_3\) would then satisfy \(r^2=a/c,\ q^2=b/c\). Substitution in the two equations gives \((r^3+q^3+1)^2=1\). The first possibility \(r^3+q^3=0\) contradicts \(a\ne b\). The second \(r^3+q^3=-2\) makes \(r,q\) rational: their cubes have rational sum and rational squares, hence rational difference and are themselves rational; divide each cube by its rational nonzero square. The classical result that three distinct rational cubes do not form an arithmetic progression ([González-Jiménez, Corollary 3](https://matematicas.uam.es/~enrique.gonzalez.jimenez/research/papers/11_Gonzalez-Jimenez%20-%20Three%20cubes%20in%20arithmetic%20progression%20over%20quadratic%20fields.pdf#page=3)) then gives \(r=q=-1\), contradicting distinct coefficients. The middle cube is \(-1\), so the progression involving zero does not arise.

It follows that (2) is a genus-one curve and \(\lambda\) is constant rational: restrict any purported rational map from \(\mathbb A^2\) to its projective closure to the two independent general rational lines, on which it must be constant by Riemann–Hurwitz. Put \(s_0=ax+by\). Comparing coefficients in (1) gives
\[
 \sum_i\lambda_i^2\mu_i=0,\qquad v\cdot\mu=s_0+E,\qquad
 \sum_i\lambda_i\mu_i^2=\frac{\kappa}{3}\big(1-\sum_i\lambda_i\big).         \tag{3}
\]
The two linear forms in (3) are independent by smoothness of (2) at the constant \(\lambda\).

If \(\lambda\ne(0,0,1)\), it has at least two nonzero entries. The quadratic form \(\sum_i\lambda_i\mu_i^2\) is not identically zero on the plane \(\sum_i\lambda_i^2\mu_i=0\). With three nonzero entries this is the nondegenerate rank-three form, which has no two-dimensional totally isotropic subspace. With exactly two, say the first two, elimination gives a nonzero coefficient proportional to \(1+(\lambda_1/\lambda_2)^3\), since their cubes sum to one. Write the solutions of the two linear equations as \(\mu=(s_0+E)\mu_0+t d\) in a fixed rational basis. The remaining quadratic gives a nonzero polynomial in \(t\) over \(\mathbb Q(s_0)\): if it vanished identically, its quadratic, mixed and square-\(s_0\) coefficients would make the quadratic form vanish on the whole plane just excluded. Hence \(\mu\) lies in \(\mathbb Q(s_0)\), since that field is relatively algebraically closed in \(\mathbb Q(x,y)=\mathbb Q(s_0)(x)\). The degree-zero coefficient in (1) would now make \(f(x)+f(y)+D\) a function of \(s_0\), impossible since \(f(x)+f((s_0-ax)/b)\) has nonzero cubic coefficient \(1-(a/b)^3\) in \(x\).

When \(\lambda=(0,0,1)\), (3) gives \(\mu_3=0\). Set \(g_s(t)=f(t)+f((s-at)/b)\). Then
\[
                       g_{s_0+E}(\mu_1)=g_{s_0}(x)+D .
\]
As a rational function of \(x\) over \(\mathbb Q(s_0)\), \(\mu_1\) has no finite pole (a pole would persist in the cubic), hence is a polynomial of degree one. Its leading coefficient has cube one and is rational, so it is \(x\) plus a function of \(s_0\). Set \(\rho=a/b\ne1\). The coefficient of the depressed linear term of \(g_s\), after killing its quadratic term by translation in \(t\), is
\[
              \kappa(1-\rho)-\frac{3\rho\,s^2}{b^2(1-\rho^3)} .
\]
It is invariant under a translation in \(t\) and under adding a constant to the output. It must agree at \(s_0+E\) and \(s_0\), so \(E=0\). Comparing the quadratic coefficient then forces the translation in \(x\) to be zero, and the remaining constant gives \(D=0\). Thus \(\mu_1=x,\mu_2=y\). We have proved: the only graph of (1) having all three coordinates in \(\mathbb Q(x,y)[z]\) is the identity at zero offsets. This singles out a true pole without any generic-parameter exception on pairwise-distinct \(v\).

## 2. The exact integer pole budget

Choose a coordinate of any remaining graph that is not in \(\mathbb Q(x,y)[z]\). If there are already at most \(O_{D_0}(n^2)\) true graph points, there is nothing to prove. Otherwise recover a numerator and a nonzero denominator of polynomial height in the fixed degree \(D_0\) linear interpolation system on the raw graph points. The linear equations are \(p(P)-q(P)\phi_j(P)=0\) with actual bounded-height integer inputs and outputs; no initial coefficient height is assumed. Choosing an actual kernel vector with nonzero denominator uses fixed-size determinants. It represents the original rational coordinate: cross-multiplication gives a polynomial of degree at most \(2D_0\) zero on the actual input stock, and a nonzero polynomial of that degree would have at most \(O_{D_0}(n^2)\) points in the actual three-dimensional grid. The graph is a function on its prescribed domain, so each input is counted once in this argument.

Reduce the fraction over \(\mathbb Q(x,y)[z]\) by bounded-size subresultants, then clear its finitely many coefficient denominators. The resulting \(p,q\in\mathbb Z[x,y,z]\) have bounded degree and polynomial height, \(\deg_z q>0\), and nonzero resultant \(R(x,y)=\operatorname{Res}_z(p,q)\). The zeros of this resultant, of a needed leading coefficient, or of an intermediate normalization denominator in \((x,y)\) cost at most \(O_{D_0}(n)\) genuine pairs, hence \(O_{D_0}(n^2)\) true graph inputs. For every other fixed actual \((x,y)\), integrality gives \(q(x,y,z)\mid p(x,y,z)\) and the integral resultant identity therefore gives
\[
                              q(x,y,z)\mid R(x,y)\ne0.
\]
This divides a nonzero polynomial-height integer and reads at most \(O_{D_0}(L)\) true \(z\)'s (each divisor value has bounded polynomial degree). This proves the claimed uniform \(Ln^2\) budget on the actual stock.

### A canonical shared-profile example

For \(D=E=0\) a genuine nonidentity graph is the tangent mate on the smooth plane cubic \((s,F)=(s(P),F(P))\). In literal affine coordinates its tangent direction is \(d=v\times\nabla F(P)\). Its other intersection point is
\[
 P' = P-\frac{3\sum_j P_j d_j^2}{\sum_j d_j^3}\,d .
\]
At the generic point and on the usual nondegenerate chart this preserves (1) by the actual cubic expansion, and its graph is bounded degree. It can submit true distinct integer triples: the regression gives real examples for \(\kappa=0,1,-3,7\), with no repeated physical roots. Nevertheless these tangent graphs cost only \(Ln^2\) across every exact \((K,s)\) cohort of a fixed \(v\), as does any bounded-degree rational whole-graph prediction with the same real offsets. Isolated tangent mates do not supply a bound on the total pairs inside general heavy \((K,s)\) profiles.

[Exact regression](../experiments/check_projected_shared_offset_graph.py) verifies the tangent identity on genuine private examples and the binary depressed coefficient and translation equations symbolically.
