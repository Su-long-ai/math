# Higher source-diagonal exact sections, with a bank transfer for a fixed top

**Exact receivers, not unconditional supply.** The [single-secant source-weight graph](../checkpoints/original-single-secant-source-weighted-surfaces.md) gives a fifth-scale receiver when a true source determines the quadratic top on its targets, and the lower affine terms may be arbitrary. The infinity argument in fact extends to all fixed diagonal top degrees, with arbitrary lower terms of strictly smaller degree. A separate truth-preserving bank lemma applies to any fixed top, whether or not it comes from this geometry.

Fix \(f\), use the positive strictly increasing depressed-coordinate tail \(g(u)=u^3+\kappa u\), and let \(P,Q\) be the true ordered shores of an octet with exact common score \(z=\sum_i g(P_i)=\sum_i g(Q_i)\). Remove repeated raw roots and the finitely many tail exceptions; their whole stock costs \(M^\epsilon n^5\) by the ordinary cubic fourth and sixth moment estimates as in the single-secant receiver. Let \(k\ge2\) be a fixed integer, and \(w(u)>0\) a fixed strictly increasing real function on the actual positive tail. An additional test, assigned after seeing the entire true source, is
\[
                  \sum_{i=1}^4 w(P_i) Q_i^k+L_P(Q)=0,\qquad \deg L_P<k.                  \tag{1}
\]
The lower polynomial is otherwise arbitrary, including mixed monomials, coefficient size, and dependence on \(P\). It need not be symmetric. The number of passing genuine octets is
\[
                               \ll_{f,k,\epsilon} M^\epsilon n^{5/2}\sqrt T,             \tag{2}
\]
where \(T\) is the **original scalar** eighth moment. A list of \(J\) such tests per source costs a factor \(J\). Permuting the four source weights can be allowed at a fixed factorial cost by splitting by that permutation.

## 1. Infinity classification

At infinity consider the Fermat cubic \(F_\infty=\sum Y_i^3\) and \(H=\sum a_iY_i^k,\ H'=\sum a_i'Y_i^k\), where \(a_i=w(P_i)>0\) and \(a'_i=w(P_i')>0\). The proper within-source distinctness makes the four \(a_i\) pairwise different. For nonproportional weights let \(r_i=a_i'/a_i\).

* If all ratios are different, \(H=H'=0\) is a smooth, connected geometric complete intersection in \(\mathbf P^3\). Its two gradients could depend only if all nonzero coordinates were in one ratio class, here a single slot, impossible by \(H=0\). Connectedness follows from the complete-intersection Koszul sequence, whose untwisted calculation gives \(H^0(\mathcal O)=\overline{\mathbb Q}\) for rational coefficients (or \(\mathbb C\) over \(\mathbb C\)); smooth and connected gives geometrically integral. Its saturated ideal has generators in degree \(k\). For \(k\ge4\), no degree-three element vanishes on the curve. For \(k=3\), Fermat can vanish only in the constant linear span of \(H,H'\), so the three coefficient vectors \(a,a',\mathbf 1\) are linearly dependent. For \(k=2\), comparison of the monomials \(Y_i^2Y_j\) in a possible \(F_\infty=L_1 H+L_2 H'\) gives a zero coefficient pair for each \(j\) because at least two ratios among \(i\ne j\) differ. Hence it cannot vanish in that case either.
* If the ratio pattern is \(2+1+1\), subtract the repeated ratio times \(H\) from \(H'\). This gives \(k\) planes \(Y_3=tY_4\) with \(t\ne0\), one per root of \(t^k=-a_4(r_4-r)/(a_3(r_3-r))\). Their intersections with \(H\) are smooth diagonal degree-\(k\) curves on which the coefficient of \(Y_4^k\) equals \(a_4(r_3-r_4)/(r_3-r)\ne0\). For \(k\ge4\) none can lie in the restricted Fermat cubic. For \(k=3\), equality up to scale would require \(a_1=a_2\), since the coefficients of \(Y_1^3,Y_2^3\) in the restricted Fermat form are both 1. For \(k=2\), the restricted Fermat form either gives an irreducible smooth plane cubic or three lines, neither containing the smooth conic.
* If the pattern is \(3+1\), the reduced support of \(H'-rH=0\) is one coordinate plane, with the remaining three nonzero diagonal coefficients. Again degree \(k>3\) is impossible, \(k=3\) would force two distinct weights equal, and \(k=2\) gives a conic not contained in the smooth Fermat plane cubic.
* If the pattern is \(2+2\), the common support is a union of lines \(Y_1=tY_2,\ Y_3=sY_4\) with \(t^k=-a_2/a_1<0,\ s^k=-a_4/a_3<0\). A whole such line lies on Fermat only if \(t^3=s^3=-1\). But then \(|t|=|s|=1\), forcing \(a_2=a_1\) and \(a_4=a_3\), impossible.

So apart from proportional weights and the exceptional affine dependence for \(k=3\), the infinity intersection has dimension at most zero. The projective closure of every two-dimensional affine component of the common targets would meet infinity in a curve lying in that intersection. This forbids such a component. Bézout and one nonconstant coordinate per curve component give \(O_k(n)\) original targets for every nonexceptional pair of sources, irrespective of the lower terms.

## 2. Count the exceptional source pairs and apply the true graph

For a proportional positive source \(a'=t a\), positivity implies \(t>0\). As \(t\) grows, all four true source coordinates increase strictly whenever the real inversion is possible, and their common exact score strictly increases. Hence there is at most one such source at this exact score.

In the \(k=3\) case it is enough to price all \(a'=\alpha a+\beta\mathbf1\). Fix the slot \(j\) at which \(a_j\) is smallest and specify the actual root \(x=P'_j\), \(n\) choices. Then
\[
                         a'_i=w(x)+\alpha(a_i-a_j).
\]
All three remaining weights increase strictly in \(\alpha\), so there is at most one compatible \(\alpha\) at this true exact score. Thus only \(O(n)\) exceptional partners per source, comparable to the obvious cut supplied by one target coordinate.

Write \(r_z\) for the original four-score multiplicity, \(W_z\) for the number of passing original octets. Cauchy on target degrees, the \(O_k(n)\) codegree outside the \(O(nr_z)\) bad ordered source pairs, and the trivial \(r_z\) codegree on these pairs give
\[
 W_z^2\ll_k r_z(W_z+nr_z^2),\qquad
 \sum_zW_z\ll_k n^4+\sqrt n \sum_z r_z^{3/2}\ll_k n^4+n^{5/2}\sqrt T .
\]
Add the separately priced repeated and tail cases if \(T\ge n^5\), or use the trivial \(W\le T\) otherwise. The test and all conditioning are on genuine integers, with no field-counting proxy. For a menu choose an optimal test at each source and multiply by \(J\).

## 3. Bank transfer for any fixed top and arbitrary lower modular terms

For a fixed owner, let \(x(W)\in\mathbb Z^D\) be the lower evaluation vector and \(y(W)\in\mathbb Z\) the fixed top feature of a true target. Include the constant in \(x\) if an affine test is desired. All coordinates are polynomially bounded. Let \(\mu_o=\sup_{\ell\in\mathbb Q^D}\Pr_o(y=\ell\cdot x)\). At modulus \(q\) allow an arbitrary menu of \(J\) tests \(y=\ell_{o,q}\cdot x\bmod q\); the coefficient of \(y\) is normalized to 1. The owner and the directions can be arbitrary as long as the same set of true targets with the same probabilities is used at every \(q\). With \(m=D+1\) and \(\Delta=\sup_{0<|d|\le M^{O(D)}}\Pr(q\mid d)\), the weighted captured fraction across this bank satisfies
\[
                       \eta\le 2mJ\,\bar\mu +(2\Delta)^{1/m}J^{1-1/m}.                   \tag{3}
\]
Here \(\bar\mu\) uses the original weights. Both the coefficients and accepted target subsets may change with the modulus; the result does not require overlap of these subsets.

Proof: for each owner and modulus make the accepted groups disjoint and focus on any group of full-law mass \(\alpha\). Draw \(m\) independently from its normalized law. There is a first linear dependence among their \(x\)-rows. Before that step those rows are independent, and there is a rational linear fit to every earlier \(y\)-value. On the event of first dependence, a consistent next \(y\) must lie on any rational fit selected after those earlier draws. For each of the at most \(m\) possible steps its conditional probability is at most \(\mu_o/\alpha\). It follows that for groups with \(\alpha>2m\mu_o\), at least half of their \(m\)-tuples do not admit an exact fit. On an inconsistent tuple, take \(r\) independent \(x\)-rows and one further row whose \(y\)-value does not agree with their linear dependence, where \(r\) is the full \(x\)-rank. Integer cofactors from any nonsingular \(r\)-column minor give a nonzero integer \(d\) formed by the same linear combination of the \(y\)-values, while annihilating **all** lower columns. For \(r=0\) use any nonzero \(y\)-value. Choose this certificate from the tuple itself, independently of \(q\) and its test. If a modular graph accepted all entries, \(q\mid d\), including for a composite modulus or where the chosen rank minor is not a unit. Since disjoint groups cannot both contain one tuple, \(\mathbb E_q\sum_{\rm high}\alpha^m\le2\Delta\). Hölder and the \(2m\mu_o\) cap on each other group prove (3) after averaging over owners.

For (1) with fixed polynomially bounded integral \(w\), let \(x\) consist of lower monomials and \(y=\sum w(P_i)Q_i^k\). Equation (2) gives \(\bar\mu\ll M^\epsilon n^{5/2}/\sqrt T\). In particular \(D=5\) for the original source-weighted quadratic with arbitrary affine lower terms, giving a sixth-root error for the bank in place of the distinct-prime greedy seventh-root error. This bank extension allows arbitrary moduli with small divisibility probability, while it says nothing at a single prescribed native prime. For the literal projective secant row, the separate two-by-two direction argument remains substantially stronger than this general graph transfer.

On \(F(Q)=z\), monic reduction in the fourth target coordinate permits retaining only lower monomials with exponent at most two there; total degree does not increase. This gives \(D={k+3\choose 4}-{k\choose 4}\) when all lower terms are allowed (the second term is zero for \(k<4\)). The same reduction is valid at every modulus because the original score equality holds integrally.

The supply of a useful top, lower polynomial, or an early parameter from a genuine super-fifth scalar moment is **not** asserted. In particular the enlarged class of affordable tests does not supply a bound for the untested stock.

## 4. Finite regression

[Fixture](../experiments/astra63_higher_source_diagonal_sections.py) [GitHub Actions #49000123007 / job #150714582817](https://github.com/Su-long-ai/math/actions/runs/49000123007/job/150714582817), tested commit `9931efe32a925f70c01955594e9743cc6a73e8f6`. Over the finite test field of 29 elements it exercised all four ratio patterns for degrees 2–8; all nonexceptional tested fibres had between 0 and 4 points, while the explicit affine-dependent cubic exception had 30. These point counts do not establish the geometric infinity result. The independent nonunit fixture verified 715 nonzero cofactor certificates at each of the composite moduli 8, 12, and 24, and the true Mahler stock supplied six actual equal-score shores and 168 high-degree exact-to-modular checks. No finite experiment is being reported as a main theorem.
