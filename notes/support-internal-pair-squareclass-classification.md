# Thirteen of fifteen squareclass words on one missing pair are paid with five roots visible

This concerns the original positive scalar eighth, not an independent character experiment. Fix any five actual visible raw positions. On either selected pair of the three still unknown raw roots, there are four literal pair ports \(x-y,x+y,f(x)-f(y),f(x)+f(y)\). Thirteen of their fifteen nonempty parity words have uniformly paid original known-five squareclass forecasts, for any fixed \(f(x)=x^3+\kappa x\). The only two not covered are the single raw difference and single raw sum. Both have a genuine local counterfamily to per-level arbitrary-stock mixing. Multiple-pair internal words and the main unrestricted theorem are not proved here.

The [aggregate raw-port successor](https://github.com/Su-long-ai/math/blob/8fca77c1bcebfe5f15b4a925cde4d92a4b4ff146/notes/support-all-fifteen-internal-pair-squareclasses.md) pays those two global forecasts as well, without claiming the false local per-level statements.

## 1. A true weighted Gram for any thin squareclass graph

Keep fixed original signs of the actual missing triple and write
\[
      s=g+\epsilon_3 f(z),\qquad
      g=\epsilon_1 f(x)+\epsilon_2 f(y).
\]
The visible five signed score sum is the opposite of this exact integer \(s\). The score \(g\) is the actual aligned pair contribution and need not have any relation to the forecast word \(W(x,y)\) except using the same two real roots. Work on the designated fixed injective one-sign cubic chart, internally distinct original roots. The nonzero exact binary score \(g\) costs \(L=M^{o(1)}\) by divisor factorization, for both signs: the real opposite-sign zero implies a repeated root, while the same-sign sum is nonzero on the chart. Cubic chord differences \(f(z)-f(z')\ne0\) have the same bound.

Suppose for each signed class \(d\) there are at most \(Ln\) true ordered pairs \((x,y)\) with \([W(x,y)]=d\) and \(W\ne0\). Let \(B_d\) be that pair multiset (counting the physical choices) of size \(N_d\) and \(b_d(g)\) its genuine \(g\)-histogram. Thus \(\sum_d N_d\le n^2\) and \(b_d(g)\le L\). For the unknown triples \(m_s(d)\) with exact \(s\) and class \(d\),
\[
  \sum_s m_s(d)^2
    \ll n\sum_g b_d(g)^2+L N_d^2
    \ll L(nN_d+N_d^2).
\tag{1}
\]
The first term counts the literal equal \(z\) pairs. For distinct \(z,z'\), choosing the two actual pair records fixes the exact nonzero score difference of \(z,z'\), whose integer binary lifts cost \(L\). This is the source of the second term, not a characteristic-zero completion between independently gated rosters. Therefore \(\sum_{s,d}m_s(d)^2\ll Ln^3\).

At each actual visible five-tuple at \(s\), Cauchy bounds the true triple mass hitting a menu of at most \(J\) classes by \(\sqrt{J}(\sum_d m_s(d)^2)^{1/2}\). The genuine visible weights \(V_s\) satisfy \(\sum_s V_s^2\le E_{10}\le n^2 T\) for the same scalar Fourier sum, \(T=E_8\). The total accepted original mass is at most
\[
                        L\sqrt{J}\, n^{5/2}\sqrt{T}.
\tag{2}
\]
This is power-small at \(T\ge n^{5+\delta}\) and \(J\le n^{\delta-\eta}\) for fixed \(\eta>0\), after absorbing \(L\). All masks may only decrease this positive numerator. For a single aligned cubic-score port one also has the sharper [different-third-root difference-of-squares count](https://github.com/Su-long-ai/math/blob/eecd6f109df11d65cb66222c3d357f522064dfc2/notes/support-five-prefix-internal-squareclass.md); reference (2) is genuinely more general because \(W\) is not required to be \(g\).

## 2. Four generators, exceptional anchors, and the complete classification

Set
\[
 R_-=x-y,\ R_+=x+y,\quad
 Q_-=x^2+xy+y^2+\kappa,\quad Q_+=x^2-xy+y^2+\kappa .
\]
The cubic ports are \(C_\pm=R_\pm Q_\pm\). The map from parity exponents on \((R_-,R_+,C_-,C_+)\) to those on \((R_-,R_+,Q_-,Q_+)\) is an invertible binary change of basis. After removing known square factors, each of the 15 nonempty parity words is exactly a product of a nonempty subset of these four generators. Require the relevant literal ports to be nonzero; the squareclass of their product is unchanged by this reduction.

Fix the actual anchor \(x\). The finite exceptional set is contained in the zero set of
\[
                x(3x^2+4\kappa)(x^2+\kappa)(3x^2+\kappa).
\tag{3}
\]
Indeed the two linears only merge at \(x=0\); both quadratics have the same discriminant \(-3x^2-4\kappa\); they share a root only if \(x=0\) or \(x^2+\kappa=0\); and evaluation at either linear root gives \(x^2+\kappa\) or \(3x^2+\kappa\). All these finite \(x\)'s account for \(O_\kappa(n)\) true pairs in any fixed class, sufficient in (1). We can therefore use squarefree polynomial curves outside (3). For a signed squarefree representative \(d\), every physical \(y\) in that class gives a point \(u^2=d W(x,y)\) with integral \(u\) on the indicated curve. The representatives \(|d|\) for actual words and all model coefficients are of polynomial height in \(M\).

* **Degree two, three words.** Each \(Q_-\), \(Q_+\), or \(R_-R_+\) leads to a binary quadratic norm after completing the square in \(y\). Its nonzero fixed norm is the actual quadratic discriminant after an elementary scaling. A square norm field is an integer factorization; a nonsquare case is a quadratic field. In that field the bounded-height algebraic elements of specified nonzero norm have only \(L\) ideal choices; the ratios of two generators of a fixed ideal are units whose archimedean logs are \(O(\log M)\), including a lower bound on conjugates from the nonzero norm. The unit rank is at most one and the nontrivial log separation is uniform in degree two. Thus only \(L\) physical \(y\)'s occur.
* **Degree three, four words.** Any \(R_\pm Q_\pm\) or \(R_\pm Q_\mp\) is a simple cubic with a rational root. The scaled quadratic twist is elliptic with a rational 2-torsion point at that root. Its short integral Weierstrass model and actual transformed coordinates have polynomial height, so [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) gives \(L\) physical \(y\)'s uniformly after choosing its height parameter as a sufficiently large fixed power of \(M\).
* **Degree four, three words.** For \(R_-R_+Q_\pm\), use the rational simple root \(a\) in the substitution \(X=1/(y-a)\), \(U=u/(y-a)^2\). The polynomial becomes cubic with a rational root from the distinct linear root \(b\ne a\), so the same rational 2-torsion bound applies. Clearing denominators and normalizing to a monic Weierstrass cubic costs only polynomial height. With \(U^2=d(A X^3+B X^2+C X+D)\), use \(X'=d A X,\ Y'=d A U\). The physical zero \(y=a\) was not in the nonzero class. For \(Q_-Q_+\), put \(v=y^2\); the product is \(v^2+(x^2+2\kappa)v+(x^2+\kappa)^2\) with discriminant \(-x^2(3x^2+4\kappa)\ne0\), a quadratic norm again, and at most two \(y\)'s per \(v\).
* **Degree five, two words.** These are \(R_-Q_-Q_+\) and \(R_+Q_-Q_+\); the genus-two proof is in §3.
* **Degree six, one word.** The product of all four generators equals \(C_-C_+=f(x)^2-f(y)^2\). Its class condition is a quadratic norm on the value \(f(y)\), with nonzero fixed norm \(f(x)^2\). A value lifts to at most three raw integers.

Only \(R_-\) and \(R_+\) have degree one. Each of the thirteen listed words therefore has \(N_d\le Ln\), including the finitely many exceptional anchors, and (2) applies with whatever alignment the true scalar uses.

## 3. The degree-five lane: variable quadratic field, but only a 2-class-rank bound

For fixed generic \(x\), either degree-five polynomial \(P(y)\) has all its roots in
\[
                        K_x=\mathbb Q(\sqrt{-3x^2-4\kappa}),\qquad [K_x:\mathbb Q]\le2.
\]
The smooth projective model \(C\) of \(u^2=d P(y)\) has genus 2; the odd-degree point at infinity is rational. All six branch points over the \(y\)-line (including infinity) are \(K_x\)-rational. Consequently the Jacobian has full \(J[2]\cong(\mathbb Z/2)^4\) over \(K_x\), including on the twist. This is a varying quadratic field, not a silently fixed field.

Here is the uniform rank input. Let \(S\) be primes of \(K_x\) over primes dividing \(2d\,\operatorname{disc}P\) and, harmlessly, the rational discriminant of \(K_x\). The smooth hyperelliptic model has good reduction away from these primes (the leading coefficient before twist is a unit and the branch roots remain simple at the odd primes in question). The Kummer map of \(J(K_x)/2J(K_x)\) lands in four copies of \(K_x^\times/K_x^{\times2}\). A Kummer torsor is unramified outside \(S\): at good reduction and odd residue characteristic, the section extends to the abelian scheme and its preimage under \([2]\) is finite étale. Thus each character corresponds to a class with even valuation outside \(S\).

Taking valuation ideals in the ring of \(S\)-integers bounds the dimension of these squareclasses by the \(S\)-unit rank plus roots of unity modulo squares and the 2-rank of the \(S\)-class group. The latter 2-rank cannot exceed the 2-rank of the ordinary class group (use its quotient modulo 2). Quadratic genus theory bounds it by the number of rational prime divisors of the quadratic discriminant, up to an absolute constant. Crucially this is only **2**-rank over a varying quadratic field, not a bound for odd torsion or the full class number. Each of the finitely many discriminants and twist parameters has polynomial height in \(M\), so the total rank bound is
\[
                    \operatorname{rank} J(K_x)\ll \log M/\log\log(3M).
\]
Here the size of \(S\) is at most twice the number of its underlying rational primes, plus a fixed constant. The elementary divisor bound supplies the displayed logarithmic order.

Apply [Dimitrov–Gao–Habegger, Theorem 1.1](https://arxiv.org/pdf/2001.10276): for genus 2 over any degree-at-most-two number field, the number of rational points is at most a fixed constant to the power \(1+\operatorname{rank}J(K_x)\). Thus \(\#C(K_x)=M^{o(1)}\) uniformly in \(x,d\). This pays both degree-five words, with no genus-two Chabauty hypothesis, no estimate for rational points on an arbitrary variable elliptic curve, and no need to transfer a fixed-field statement to an uncontrolled extension.

For a related **fixed number of already visible distinct raw anchors** \(a_j\), any raw product \(\prod_j(y-a_j)\) with at least two surviving factors after parity reduction likewise has \(L\) solutions per signed squareclass. Degrees 2, 3 and 4 use the same norm/rational 2-torsion proofs, and degree at least 5 uses rational Weierstrass points and the preceding 2-descent over \(\mathbb Q\) at fixed genus. This is a given-class decoder, not a supplier that every such product has a bounded forecast menu.

## 4. Both remaining single raw ports on real \(3+5\) levels

The [existing Mahler raw-minus fixture](https://github.com/Su-long-ai/math/blob/eecd6f109df11d65cb66222c3d357f522064dfc2/notes/support-five-prefix-internal-squareclass.md#3-limits-and-exact-witnesses) gives an arbitrarily large true missing-three roster at \(s=1\) on which \(x-y\) is a square. Raw-plus has an analogous true fixture. Use the documented cubic identity [Rowland, equation (3)](https://cs.uwaterloo.ca/~erowland/papers/Known_families_of_integer_solutions_of_x%5E3%2By%5E3%2Bz%5E3%3Dn.pdf#page=3)
\[
       X=6t^3+1,\quad Y=6t^3-1,\quad Z=6t^2,\qquad X^3-Y^3-Z^3=2.
\]
Put \(t=3v^2,\ v\equiv1\bmod37\); \(X+Y=(18v^3)^2\) and all three positive missing roots are nonzero modulo 37. Take an independently chosen reversed-sign scale-37 copy on the visible shore, and add the distinct actual roots \(52,34\) with signs \(+,-\). Since \(52^3-34^3=2(37^3-1)\), the visible sum is \(-2\), and the eight physical roots are distinct. The smallest missing \(Z\) is 54, and the other visible three are distinct multiples of 37 larger than 52. Both constructions have polynomial height. They rule out an unconditional per-level character law on arbitrary physical missing-three rosters for the two single raw ports. They do not exhibit a fixed-power excess of the unrestricted scalar eighth.

[Exact regression](https://github.com/Su-long-ai/math/blob/ccaa2f5efb6ecb3041c09703594379f05a068862/experiments/support-internal-pair-squareclass-classification.js) checks all fifteen parity reductions, 112 live tests of the quadratic splitting and simple branch locus, the true Gram inequality in (1) on all fifteen physical signed histograms for three cubics, and both actual private \(3+5\) raw-only families. On the real pure-cubic \(s=792\) sample from the preceding note its two genus-two polynomial values at the missing pair \((4,12)\) are \(372736\) and \(-186368\). Numerical tests check the arithmetic interface and not the cited uniform Mordell–Lang theorem.