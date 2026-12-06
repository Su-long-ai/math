# An integral crossed score–direction quadric and an actual same-prime alternative

**Unrestricted scalar eighth moment OPEN.** The physical crossed partition and old \(Hks\) are those of the [literal Jacobi note](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md). This note removes a previously missing same-prime folded input **unless an explicitly small positive-genus family carries real mass**. It supplies no nonprincipal signed lower.

## 1. Exact arithmetic model and fibres

Fix the exact nonzero crossed lag \(C\). One crossed row consists of two actual directed cubic chords with gaps \(j,r\ne0\) and scores \(G,G-C\ne0\), respectively, with four distinct actual physical roots. The actual cubic cofactor of a gap \(x-y\) is \(Q(x,y)=x^2+xy+y^2+\kappa\). Thus writing \(R=r/j\), the three genuine quantities
\[
                G,\qquad U=RG=rQ(x,y),\qquad
                V=(G-C)/R=jQ(X,Y)
\]
are **integers** of size \(O_\kappa(M^3)\). They lie on
\[
              UV=G(G-C)                                                        \tag{1}
\]
and recover \((G,R)\) on the physical open. The projectivization \(UV=G(G-CW)\) is a smooth split quadric for \(C\ne0\); equivalently it is the Segre surface of rank-one matrices \(\left(\begin{smallmatrix}G&U\\V&G-CW\end{smallmatrix}\right)\). Each such integral point has at most \(L=M^{o(1)}\) physical rows by the two exact binary score divisor bounds. The adjacent original ratio theorem also pays the global zero-norm exceptional stock and ensures exact nonzero-\(C\) ratio fibres are at most \(L\) after that cut; the three-coordinate result here does not require that latter extra deletion.

For a nonzero polynomial \(F(G,R)\) of degree at most \(D\) with rational coefficients, its physical exact zero points map to a union of curves on (1) of total projective degree \(O(D)\), with possible bounded or polynomially many isolated points also harmless. Indeed substitute \(R=U/G\) and clear \(G^D\); the resulting equation of degree \(O(D)\) is not identically zero on the quadric (this is a birational chart). Remove extraneous boundary components when discussing actual points. The following estimates are uniform in the coefficients of the supplied \(F\).

* A \(\mathbb Q\)-integral affine component of projective degree \(e\) contains at most
  \[
                  O\bigl(e^3(M^3)^{1/e}(\log M+e)\bigr)
  \]
  integral points, by [Paredes–Sasyk Theorem 1.9](https://arxiv.org/pdf/2101.12174#page=3), with \(K=\mathbb Q\) and ambient dimension three. Multiplying by the genuine \(L\) fibre cost gives \(L\,\mathrm{poly}(e) M^{3/e}\) physical rows. Non-rational conjugate components can instead be covered by their finite pairwise intersections if necessary; the uniform integral-curve theorem can also be applied to the \(\mathbb Q\)-integral union of a conjugacy orbit.
* A **geometrically rational bounded-degree component** costs \(Ln\) physical rows without a supplied parametrization or coefficient-height hypothesis; see §2.

In particular at critical height \(M\ll n^2\), every \(e\ge6\) costs \(L\,\mathrm{poly}(e)n\). On the split quadric, an irreducible curve of bidegree \((a,b)\) has degree \(a+b\) and arithmetic genus \((a-1)(b-1)\). Thus the only possible positive-genus shapes below degree six are \((2,2),(2,3),(3,2)\), of geometric genus at most 1,2,2 respectively. For any such supplied polynomial \(F\), removing just those **positive-geometric-genus** components from its exact zeros leaves at most \(L D^4n\) actual rows (absorbing the absolute small-degree constants and isolated intersections). This is a statement about the image on (1), not ordinary plane degree in \(G,R\).

### A simple exact subcase: a rational graph

If the ratio is an actual rational function \(R=A(G)/B(G)\), with coprime integer polynomials and fixed bounded degree, there are \(Ln\) actual rows, and only \(L\) after clearing the signed-tail zero-norm branch. Coefficients can first be recovered at polynomial height from sufficiently many actual points by bounded-degree interpolation and Bézout; finitely many others cost \(L\). The equality \(\gcd(j,r)\mid C\) and the integer resultant bound for the common divisor of \(A(G),B(G)\) show \(B(G)\mid N G,\ A(G)\mid N(G-C)\) with fixed \(N=M^{O(1)}\). If \(B\) has a nonconstant factor not a power of \(G\), that factor's values divide a fixed multiple of its value at zero; this gives \(L\) possible \(G\)'s. The same holds for \(A\) away from \(G=C\). Thus the only nontrivial case is \(R=d_0(G-C)^f/G^e\), with \(e,f\in\{0,1\}\), since larger exponents again make \(G\) or \(G-C\) divide \(N\) to a positive power. Constant \(R\) is the known ratio receiver with \(C\) fixed (the possible zero norm at that one ratio can instead be handled by the criterion below). If \(R=d_0/G\), the true quantity \(rQ(x,y)=d_0\) has divisor-many factors and the fixed cofactor is an Eisenstein norm plus \(\kappa\); the analogous statement for \(R=d_0(G-C)\) uses \(jQ(X,Y)=1/d_0\). If \(e=f=1\), the two actual cofactors are proportional, \(Q(x,y)=d_0 Q(X,Y)\), so the nonzero lag \(C\) makes each cofactor a divisor of a fixed rational rescaling of \(C\), again paid by the two norms.

For the constant-ratio zero-norm exception one should retain the bound \(Ln\), not claim \(L\) without excluding that exceptional stock; even a fixed nonzero \(C\) and fixed ratio can leave a one-dimensional centered line. All graph cases are therefore \(Ln\) unconditionally, and \(L\) on the open nonzero quadratic-norm branch.

## 2. Geometric genus zero: use integral parameters only when they survive the boundary

Work with a bounded-degree rational component and its birational plane image in \((G,R)\); vertical constant \(G\) is already paid. If few actual points occur there is nothing to prove. Otherwise polynomial-height defining equations and a polynomial-height rational normalization are obtained from actual smooth points by interpolation and isolated-projective-point arithmetic Bézout, exactly as in [§2 of the rational product/score argument](https://github.com/Su-long-ai/math/blob/eb3701f64b117f85957eaebb453fec8eb7e24c03/notes/original-rational-product-score-receiver.md#2-polynomial-height-normalization). Conjugate components not defined over \(\mathbb Q\) and singular points contribute only boundedly many relevant rational points, by intersection with a distinct conjugate in the former case. Compose back to \((G,U,V)\) and cancel common factors, so these three coordinates are \(P_1/D_0,P_2/D_0,P_3/D_0\) in a primitive binary parameter with same-degree integral forms and no joint projective zero. These are all polynomial-height forms of bounded degree.

The actual three coordinates are integral. A bounded integer combination of the numerators nonzero at each root of \(D_0\) has nonzero homogeneous resultant with \(D_0\). The homogeneous Bézout identities give \(D_0(a,b)\mid N_0\) at each true primitive \((a,b)\), with one polynomial-height \(N_0\); they also bound the parameter height polynomially in \(M\). If the denominator has two distinct geometric roots, the quotient of two distinct evaluated factors has fixed small prime support and polynomial height. The [bounded-degree ideal/unit count](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md#2-multiple-boundary-places-cost-l-points-even-when-not-rational) in its bounded-degree splitting field makes \(L\) parameters, since this quotient is an injective Möbius map. All points are paid in this case.

Otherwise its sole geometric root is rational; move it to infinity by a polynomial-height unimodular change, so \(D_0\) is proportional to \(b^d\). Then \(m=N_0a/b\) is an actual integer parameter, and \(G=P(m)\), \(R=A(m)/B(m)\) are bounded-degree rational polynomials/quotients with polynomial-height coefficients. Clear denominators so that \(A,B\) are coprime integral polynomials. Their evaluated gcd \(h\) divides a fixed nonzero polynomial-height resultant (if both constants choose primitive coefficients); the signed true \(g=\pm\gcd(j,r)\) divides \(C\). There are only \(L\) joint labels \(g,h\), and at any one label the **actual** gaps are
\[
                         j=g B(m)/h,\qquad r=g A(m)/h .
\]
With these now explicit polynomial functions, the two midpoint equations
\[
       3 S_1^2=4P(m)/j-j^2-4\kappa,\qquad
       3 S_2^2=4(P(m)-C)/r-r^2-4\kappa
\]
cut a curve of bounded degree on the open \(jr\ne0\) (finite over the parameter line). The four physical roots are half-sums/differences of the corresponding midpoint and gap. On each one-dimensional component at least one of these four coordinates is nonconstant: otherwise \(G,R,U,V\) would all be constant on a nonconstant normalization parameter. Choose such an actual coordinate among the four, enumerate its \(n\) actual values, and use the bounded intersection degree for each, not an ambient integer interval. This gives \(Ln\) true rows after all real labels. No genus assumption about the new midpoint curve is needed.

## 3. A genuine low-degree torsionless component through a true row

Take \(C=126\), the actual two pure-cube chords \((29,51),(21,49)\), and their point \((G,U,V)=(-108262,-137788,-85162)\). Intersect (1) with the quadric with symmetric coefficient matrix in the order \((G,U,V,W)\)
\[
          \begin{pmatrix}
            1&1&2&3\\1&2&1&3\\2&1&3&1\\
            3&3&1&-161630024640
          \end{pmatrix}.
\]
It contains the actual point. The matrix for twice the Sagitta equation is defined by \(Q_{GG}=-2,\ Q_{GW}=Q_{WG}=126,\ Q_{UV}=Q_{VU}=1\) and zeros elsewhere. The pencil determinant of the displayed matrix plus \(\lambda Q\) has ascending coefficients \((323260049273,1293040194880,-484890153555,-323260016772,15876)\). Modulo 5 and 11 they are respectively \((3,0,0,3,1)\) and \((7,5,6,0,3)\), both squarefree. Distinct discriminant roots of a pencil of two quadrics in characteristic not two give smooth complete-intersection reductions. This smooth \((2,2)\) is a genus-one curve with an actual rational point, hence an elliptic curve upon choosing that point. Direct Segre enumeration gives \(5,16\) points at the two good primes. Prime-to-residual torsion reduction at both primes shows that it has no nontrivial rational torsion. Thus the rational-torsion subpower theorem cannot simply be applied to all such low-degree components. This finite example neither has nor claims a rich low-degree component.

## 4. What a typical **same native prime** must either supply or evade

Assume critical height \(M\ll n^2\) and hypothetical original scalar mass \(T\ge n^{5+\delta}\). Use the actual crossed \(C\)-rows of the Jacobi note, with the independently paid degenerate and internal-repeat contributions removed. Lose a negligible \(Ln^5\) absolute difference if comparing the proper population to the ambient factorized one. Discard \(m_C<n^{1+\delta/2}\); its square mass is at most \(n^{5+\delta/2}\). Keep the genuine outer weight \(m_C^2\). Fix \(P=n^\beta\) with \(\beta>0\) sufficiently small in terms of \(\delta\), and a fixed \(0<\eta<1/4\).

For each thick \(C\), sample \(O(P^{2-\eta/2})\) genuine crossed rows independently from its normalized absolute counting measure. At each dyadic bank prime \(p\asymp P\), each joint cell of
\[
                              (G\bmod p,\ R\bmod p)
\]
of mass \(>P^{-2+\eta}\) is hit with positive probability simultaneously over all bank cells: the failure probability of a particular such cell is \(\exp(-cP^{\eta/2})\), and the union bound is only polynomial. Unit-denominator cells alone are considered. Choose one such actual sample per \(C\). A coefficient-box pigeonhole (more than twice the sample size in monomials, so standard integer Siegel bound) gives a nonzero integer polynomial \(F_C(G,R)\) of degree \(D=O(P^{1-\eta/4})\) vanishing on the sample, with log height \(O(D\log M)\), after evaluating in homogeneous ratio coordinates to clear denominators. Thus every heavy actual cell consists of modular zeros of \(F_C\). For each true **nonzero** exact evaluation, the integer numerator of polynomial height exponent \(O(D)\) can vanish modulo only \(O(D\log M/\log P)\) primes of the bank. Averaging the mass over the bank costs \(P^{-\eta/4+o(1)}\). This argument never gives independence between two coordinates measured at the same prime.

Let \(B_C\) be the original rows on the residual positive-geometric-genus components of \(F_C=0\) in (1). Their number of components is \(O(D)\). All other exact zeros cost \(LD^4n=o(m_C)\) at the chosen \(\beta\). Therefore:
* If \(\sum_C m_C |B_C|\) is at least a fixed small constant proportion of \(T\), some genuine thick exact \(C\) has one of the \((2,2),(2,3),(3,2)\) positive-genus curves with at least \(\gg m_C/D\ge n^{1+\delta/2-\beta-o(1)}\) original crossed rows. The low-degree curve is itself real arithmetic data; no generic elliptic torsion assumption is made.
* Otherwise discard those original \(B_C\) rows unilaterally, and on each prime discard its heavy joint cells. The T-weighted average remaining row mass is bounded below by a fixed positive proportion of \(T\) before squaring, from the preceding numerator bound; choose one common prime with this property. The true unit gaps and \(j-r\) can also be kept: each nonzero integer has only \(O(1)\) bank divisors, exact \(j=r\) had \(L\) possibilities per \(C\) after its norm cut. Likewise remove \(p\mid C\) by the average true divisor bound on that exact outer label. Now co-bin the two **symmetric true shores** by \(a=G\bmod p=h\bmod p\). Cauchy in \(a\) gives original mass \(\gg T/p\); it is exactly a genuine \(p\mid t\) mark. With the above cap the old \(AB=1\) axis costs at most \(TP^{-2+\eta}\), by fixing the one inverse ratio within each co-bin; the \(t=0\) and repeated-root ambient contributions cost \(Ln^5\) and are negligible. Thus there is actual same-prime unit positive mass on the true original stock. The complete Jacobi norm multiplies the actual two-coordinate folded collision mass, now at most \(TP^{-2+\eta}\). Therefore *at this very same \(p\)* the literal mixed nonprincipal port \(e_p(\xi H)\chi_p(Hks)\) is bounded in the actual symmetric co-bin by \(O(TP^{-3/2+\eta})\), uniformly in crossed-unilateral weights of modulus at most one and in \(\xi,\chi_p\ne1\). Optional removal of exact repeated-root edges costs \(Ln^5\), smaller than the displayed scale for \(\beta\) sufficiently small. Benchmark positivity is the absolute true co-bin; no positive correlation of a nonprincipal mode is asserted.

For \(\delta>1/2\) one may omit the geometric alternative by choosing a thick threshold \(m_C\ge n^{1+\delta'}\) with \(1/2<\delta'<\delta\): the degree-four and degree-five uniform integral bounds are at most \(L n^{3/2}\) per component. For small \(\delta\), the exact low-genus alternative is **not** free. Conversely obtaining an \(L D^{O(1)}n\) bound on those few true low-degree arithmetic images would close this particular same-prime folded gap for every \(\delta>0\), not the independent signed-positive transfer.

[Regression](../experiments/check_support_crossed_score_ratio_quadric.js) checks both integral coordinates, the actual low-degree example, its two smooth-reduction pencil tests and the point counts in the real Segre model.
