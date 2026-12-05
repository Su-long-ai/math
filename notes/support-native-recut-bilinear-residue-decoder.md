# Recut pole elimination reads the opposite raw residue roster without an exposed head

Support only, on the literal tests of the [three-recut five-root prime name](https://github.com/Su-long-ai/math/blob/a5abdfabb84d38de81ccea8ac12035bbad4d7245/notes/original-five-root-three-recut-forecast-prime.md) and [four-recut bilateral unary name](https://github.com/Su-long-ai/math/blob/4900dffa23c71cca4e95def700369836a2b94d26/notes/original-bilateral-four-root-prime-gcd.md). These are **field-residue** completions after the measured prime is given. They do not claim that a small prime crosses physical height, or that the earlier three-recut prime name can itself be read without its fifth root.

## Three recuts give at most four live target gap–gap–score triples

Write \(E=(x,y;u,v)\), its four actual recuts as in the bilateral note, and each recut's gap data \(j_i,k_i,g_i,p_i=j_i k_i\). Then
\[
 (j_3,k_3)=(-k_1,-j_1),\quad(j_4,k_4)=(-k_2,-j_2),\quad
 p_3=p_1,\quad p_4=p_2,\quad g_1+g_3=g_2+g_4=t .
\]
Use \(r,s,g\) for the actual target gaps and upper score. For each source index let \(U_i=(r-j_i)(s-k_i)\) and \(C_i=rs-p_i\); for \(i=1,2\) also use \(V_i=U_{i+2}=(r+k_i)(s+j_i)\) and \(d_i=g_{i+2}-g_i\). The actual observation is
\[
                   h_i=(g-g_i) C_i/U_i .
\]
On the original unit chart the \(U_i,C_i\) and the observed \(h_i\) are nonzero. Work over a field of characteristic greater than two, and write \(j=j_1,k=k_1\), \(\Delta=j-k=j_2-k_2\), \(S_i=j_i+k_i\). Assume \(jk\,\Delta S_1(p_1-p_2)\ne0\).

The three tests \(1,2,3\) imply two equations in \(r,s\):
\[
 B_1=h_1 U_1-h_3 V_1-d_1 C_1=0,\qquad
 D_{12}=(g_1-g_2)C_1C_2+h_1U_1 C_2-h_2U_2 C_1=0 .
\]
Their bidegrees are at most \((1,1)\) and \((2,2)\). They have **no common component meeting \(rs\ne0\)**. On \(C_1=0\) we have \(s=jk/r\), and the equation \(r B_1=0\) there reduces up to sign to
\[
                    k h_1(r-j)^2+j h_3(r+k)^2=0 .
\]
The polynomial has a finite nonzero root over the algebraic closure because it is not a monomial. Its coefficients, in descending order, are \(kh_1+jh_3,\ 2jk(h_3-h_1),\ jk(jh_1+kh_3)\). Being purely quadratic or constant would force \(h_1=h_3\) and \(j+k=0\); being linear with no constant or quadratic parts would force \(j^2-k^2=0\) or \(h_1=h_3=0\). None is allowed. Moreover no finite nonzero root is \(j\) or \(-k\), since at each of those the other square term is nonzero. Thus \(U_1\ne0\) and \(D_{12}=h_1 U_1(p_1-p_2)\ne0\) at every such point. If \(B_1\) is irreducible this excludes coincidence. Otherwise its nonconstant factors are vertical or horizontal lines, and each such line meeting \(rs\ne0\) separately meets \(C_1=0\) at such a point. This excludes common live components also in that case.

Bézout on \(\mathbf P^1\times\mathbf P^1\) (after removal of any shared dead boundary components) gives at most four live pairs \((r,s)\), and \(g=g_1+h_1U_1/C_1\). Each has at most four physical quadruple lifts **as residues** by the two genuine midpoint squares, since characteristic two is excluded and both modular gaps are units (exclude 3 as well for this final step). Thus the earlier three forecasts alone yield at most sixteen raw four-residue candidates once the true \(q\) is given. A finite-field example in the regression has four literal live score triples, so the four-candidate estimate need not be replaced by a generic-inversion assumption.

## Four recuts improve the count to two after a globally paid exact deletion

Both \(B_i=h_i U_i-h_{i+2}V_i-d_i C_i\) now vanish for \(i=1,2\). We show that all but \(Ln^5\) **original exact pairs** have nonproportional coefficient rows and at least one nonzero bilinear determinant over the rationals. For any such pair, excluding divisor-many bank primes from its polynomial-height nonzero certificates retains these properties modulo every remaining fresh prime at which the four forecasts hit. In particular the two \((1,1)\) equations intersect properly on the unit chart, giving at most two residue triples and eight raw residue lists. The deletion is from the original exact physical records, before selecting forecasts, and it does not exclude the singly marked critical-height obstruction below.

Pay first the complete sources with \(\Delta S_1S_2 d_1d_2(p_1-p_2)=0\), or with a zero/bad gap already excluded by the live chart. Each displayed factor is a nonzero fixed-degree polynomial of the four actual source roots. This costs \(O(n^3)\) actual sources, each with at most \(L n^2\) exact-level partners (choose one true chord then use the binary nonzero-score divisor bound). Here \(L=M^{o(1)}\).

For each good fixed source use \(\mu_i=h_i-h_{i+2}\). In the monomial order \(rs,r,s,1\), the first coefficient of \(B_i\) is \(\mu_i-d_i\), the last is \(p_i(\mu_i+d_i)\), and the middle difference is \(\Delta\mu_i\). The determinant (the \(rs\) coefficient times the constant minus the product of the two middle coefficients) is
\[
                             -p_i d_i^2-S_i^2 h_i h_{i+2}.
\]
In diagnosing exact bad pairs the \(h_i\) here are the literal rational observations, with the actual inputs \(r,s,g\), not the independent test integers selected later. If both determinants vanish, substitution and \(C_i U_i V_i\ne0\) give
\[
 g^2-tg=-g_i g_{i+2}-\frac{p_i d_i^2}{S_i^2}\frac{U_iV_i}{(rs-p_i)^2},
 \quad i=1,2.
\]
The two right sides are distinct rational functions in \(r,s\) because their genuine pole divisors \(rs=p_i\) are distinct and \(U_iV_i\) is generically nonzero on its own such divisor. Therefore the allowed \(r,s\) lie on a proper plane curve, with at most two \(g\)'s above each.

If the two coefficient rows are proportional, say \(B_1=\lambda B_2\), the middle difference gives \(\mu_1=\lambda\mu_2\), the first yields \(d_1=\lambda d_2\), and the last gives \(\mu_i=-d_i\) using \(p_1\ne p_2\). For \(r+s\ne0\), substituting the actual \(h_i\)'s and using \(V_i-U_i=S_i(r+s)\) yields
\[
 g-t/2=-\frac{d_i}{S_i(r+s)}
       \left(\frac{U_i+V_i}{2}+\frac{U_iV_i}{rs-p_i}\right),\quad i=1,2 .
\]
The right sides again differ by their distinct actual pole divisors (neither \(r+s\) is identically zero on the pole curve). This gives a proper \(r,s\) curve and at most one \(g\) per pair. If \(s=-r\), then \(U_i=V_i\) and \(\mu_i=-d_i\) gives \(C_i+U_i=-2r^2+\Delta r=0\), only finitely many \(r,s\) with unrestricted \(g\). Thus in all these exact discarded cases the live target score triples occupy a bounded-degree algebraic set of dimension at most one for each fixed physical source. The lift to the actual four roots is finite on the live chart by the two midpoint squares, and its closure there has bounded degree. On each irreducible curve component a nonconstant physical coordinate ranges over the \(n\) actual roots and has bounded intersection degree, giving \(O(n)\) true targets. Summing over at most \(n^4\) sources proves the \(Ln^5\) payment, with old divisor multiplicities if needed.

The one necessary nonzero determinant and one nonzero coefficient-row minor are rational of polynomial height. Their exact numerator primes are genuine extra exclusions, \(O(1)\) in the polynomial measuring bank. On the remaining actual stock the bounded-nullspace test forecasts may be chosen by the same conditional independent-integer averaging in the four-recut theorem; their positive mass order \(B/(Q^3\log Q)\) is unchanged at fixed power excess. All statements concern pre-read source \(E\) and old \(t\); no target head is needed for the modular receiver.

The [exact BigInt regression](../experiments/check_support_native_recut_bilinear_residue_decoder.js) checks both receivers on the original bilateral fixture and on a genuine member of the [critical-height old-isolated many-lift example](support-single-fresh-prime-critical-obstruction.md). At its \(p=100003,q=23\) the latter in fact has **one** fully consistent target residue triple but still many distinct integer completions, so even upgrading residue uniqueness is not the missing arithmetic.