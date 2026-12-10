# Real shifted rich levels: aggregate kernel collisions and rational-shape cones

This is a conditional **pricing theorem on the actual original stock** and an unconditional collision veto on any original power excess. It complements the shifted rich-level consequence in [main 7f20784c](https://github.com/Su-long-ai/math/blob/7f20784c/checkpoints/original-shared-pivot-private-affine-frame-obstruction.md); it does not establish a supplier of short kernel or curve menus. The unrestricted \(n^5\) theorem remains open.

Use an actual integer alphabet \(A\) of size \(n\) and polynomial raw height \(M\), with fixed cubic \(f\). Put \(L=M^{o(1)}\), and let \(r_j(s)\) be the number of ordered \(j\)-root sums of \(f\) equal to \(s\). Keep \(T=\sum_q r_4(q)^2\); these are the original eight roots, and the common total \(q\) is **not** a new modulus. The elementary binary cubic divisor argument, with the one cancelling binary score paid separately, gives \(r_3(s)\le Ln\) for every \(s\), \(T_4\le Ln^2\), and \(T_6\le Ln\sqrt T\) by Hölder. A nonzero physical pivot shift \(c=f(a)-f(b)\) has at most \(L\) original ordered pivot lifts. The one exceptional binary score for a fixed fixed cubic follows by centering: up to constants, the binary sum factors as \((x+y)(x^2-xy+y^2+\kappa)\); at zero the whole factor branch costs \(O(n)\), while fixed nonzero values give signed divisor choices and a quadratic remainder.

## 1. Kernel collisions are rare on the original whole octets

Represent each nonzero integer \(s\) uniquely as \(e u^k\), with \(e\) its **signed** \(k\)-free kernel and \(u\ge1\). Start with fixed \(k\). At each exact original total \(q\) consider all actual completing heads \(b\in A\) with \(r_3(q-f(b))>0\). Assign their triple levels \(s=q-f(b)\) the kernel label \(e\). If \(f\) has duplicate raw lifts, use distinct score heads in the count below; there are at most three actual lifts of any given score. The conclusion for actual roots is then uniqueness up to this intrinsic, bounded ambiguity, and exactly unique for the pure cubic.

For fixed \(b,b'\) with different scores, an equality of their two labels at a common \(q\) gives
\[
             e(u^k-v^k)=f(b')-f(b)\ne0.
\]
Thus \(e\) belongs to the divisor list of this **earlier known actual chord score**. For fixed \(e\), factor the nonzero difference of powers by \(u-v\); after giving its signed divisor, the remaining nonconstant one-variable equation costs \(O_k(1)\). There are \(O(L)\) pairs \((q,e)\) common to these two actual heads, without furnishing any kernel names. The zero triple levels can be paid directly: there are at most \(n\) totals \(q=f(b)\) with that label and \(O(Ln)\) such raw quartets at each. If a future normalizer asks to ignore primes dividing the common total, remove \(q=0\) too. Its original self-stock is \(r_4(0)^2\le T_4^2\ll Ln^4\), since \(r_4(0)\) is a coefficient of \(F^4\).

Write \(d_{q,e}\) for the number of distinct eligible score heads in that class, and call \(d\ge2\) a collision. Double counting fixed distinct actual heads gives
\[
             \sum_{q,e:\ d_{q,e}\ge2}d_{q,e}^2\ll Ln^2.                    \tag{1}
\]
This is not a bound on all degrees squared: singleton labels are kept separate. If \(B_q\) counts raw quartets at total \(q\) whose chosen physical head is in a collision class, then
\[
 B_q\le Ln\sum_{e:\ d_{q,e}\ge2}d_{q,e},\qquad
             \sum_qB_q\ll Ln^3,\qquad \sum_qB_q^2\ll Ln^5.               \tag{2}
\]
The last uses Cauchy and at most \(n\) eligible labels at a given \(q\). Consequently the bad **original octets** on either shore cost
\[
                         \sum_q r_4(q)B_q\ll L n^{5/2}\sqrt T.           \tag{3}
\]
For every fixed power excess \(T\ge n^{5+\delta}\), this is a power-small fraction. We may impose the veto in all originally possible pivot slots, since there are only eight. No independence of their kernels, nor a supply on an auxiliary prime bank, is claimed. In particular, after deleting these octets the kernel of the other three roots identifies the specified completing head score on the entire actual \(q\)-roster, not only among other heads of the same already opened quadruple.

### Robust forgetting of early primes, and multiple exponents

For a target head \(b\), independently prescribe any nonzero early integer \(R_b\) of polynomial height (allowed to depend on that head). One can forget in its \(k\)-kernel all primes of \(R_b\), and even all primes of its still unknown common nonzero total \(q\). Indeed a prime removed because it divides both \(q\) and \(q-f(b)\) divides the earlier known \(f(b)\). Exclude the bounded set of \(f(b)=0\) heads when asking for the latter variant: they cost \(O(T_6^{1/2}T^{1/2})\) on the original octets. Now a collision yields
\[
 e(d_1u^k-d_2v^k)=f(b')-f(b),
\]
where \(e\) is the remaining signed label and each positive \(d_i\) is supported on the primes of its known \(R_b f(b)\) or \(R_{b'} f(b')\). These unknown \(d_i\)'s range over only \(L\) possibilities: for a fixed polynomial-height nonzero integer \(R\), the number of integers \(\le M^{O(1)}\) supported on its prime factors is \(M^{o(1)}\). Apply the Rankin bound with each fixed \(\epsilon>0\) and use \(\omega(R)=o(\log M)\) in its product. Once \(d_1,d_2\) are named, this is a fixed-degree binary norm equation with nonzero right side; the following elementary uniform argument also handles nonsquare and split cases.

For a binary homogeneous integer form of bounded degree and polynomial coefficients with a factor of degree at least two irreducible over \(\mathbb Q\), fix (by a signed divisor) the nonzero value of this factor. Write its norm as that of \(a u-\theta v\) with \(\theta\) an algebraic integer, multiplying the right side only by a polynomial-height constant. The resulting principal ideal belongs to a divisor list of size \(L\). For each ideal the possible generators in the bounded height box differ by units whose logarithmic embeddings are \(O(\log M)\). In bounded degree non-torsion units have height bounded below by a positive degree-dependent constant (Northcott and Kronecker); packing and boundedly many roots of unity give \(O_D((\log M)^D)\) units. Nonlinear \(\theta\) identifies \(u,v\). If there are two nonproportional rational linear factors, their signed divisor values identify \(u,v\) directly. The form \(d_1X^k-d_2Y^k\) in characteristic zero is square-free and always falls into one of those cases for \(k\ge2\). Changing the sign of the common residual \(e\) is immaterial. This proves (1) unchanged with all those forgotten primes.

An exponent \(k\) may also be chosen separately per record among arbitrary multiples of one fixed \(k_0\ge2\). For two colliding labels, replace \(u,v\) by \(u^{k/k_0},v^{k'/k_0}\) and use the same uniform degree-\(k_0\) bound. There are at most \(O(\log M)\) distinct possible stripped labels from a fixed actual level as \(k\) varies without limit, since once \(k>\log_2|s|\) it has the same unremoved factorization. Thus the count of labels per total is still \(Ln\); the *same* bounds (1)–(3) follow. This does not assert uniformity when the two selected exponents are coprime.

## 2. Actual source-adaptive menu bounds on all shifted rich levels

For any actual source triple \(\mathbf x\) with level \(s\), before the two pivot roots are exposed give it an arbitrary menu of at most \(J\) possible signed kernels of \(s+c\). Let \(u_s=r_3(s)\) and \(\nu_{s,e}\) be the number of actual source triples at \(s\) whose menu contains \(e\). Then
\(\sum_e\nu_{s,e}\le J u_s\), \(\nu_{s,e}\le u_s\), and \(\sum_{s,e}\nu_{s,e}^2\le J T_6\).
Join each distinct actual nonzero shift \(c\) to \((s,e)\) whenever \(r_3(s+c)>0\) and that target level has label \(e\). Distinct true shifts \(c,c'\) have codegree \(O(L)\) by exactly the known integer difference \(c-c'\) and the binary norm as above. They do so even if the target kernel ignores the prime factors of the actual shift or the primes of the common source \(s\): any forgotten prime in the latter case divides \(c\). More generally allow polynomial-height early \(R_c\) rooted in the shift. At most \(n^2\) real shifts exist and every nonzero shift has at most \(L\) original pivot lifts.

Singletons of this genuine graph cost at most \(Ln^4J\) in original octets: sum the source weights and use \(r_3\le Ln\) for the actual opposite triples. For nonsingletons use (1) with \(n^2\) shift vertices and Cauchy against \(\sum\nu^2\). The complete original hit count is bounded by
\[
                         L(n^4 J+n^{7/2}T^{1/4}\sqrt J).                  \tag{4}
\]
If one restricts to only \(C_*\) original distinct shifts, the second term can be sharpened to \(L n C_* \sqrt{JT_6}\). At \(T\ge n^{5+\delta}\), any such menu of size \(J\le n^{(1+3\delta)/2-\epsilon}\) costs \(o(T)\) for \(0<\delta\le1\). This prices the entire paired stock at once, with no guessed target kernel, and is not the per-pivot estimate for a prescribed pair of kernels.

There is a different useful early readout. Open the whole four actual source roots, and have that specific source prescribe \(J\) kernels of the target level after the target head at the same total \(q\) is removed. Allow completely different menus even for equal totals. Use the graph of §1 and weight its label by the number of actual source quadruples offering it. The squared weight is at most \(JT\), while the total weight is at most \(Jn^4\). The hit count is then
\[
                              L(n^5J+n^2\sqrt{JT}),                      \tag{5}
\]
and the \(n^5J\) term is only for singletons. This is a distinct four-prefix forecast scope; equation (3) is stronger on all collisions and needs no offered menu.

## 3. Aggregate over all rational parameters and scales of one genuine pure-cubic shape

A different way of trying to cover the rich levels is by ordinary Mahler-type curves with genuinely many variable integer points. The following prices much more than one fixed level or one integer parameterization.

Take an explicit, nonconstant projective rational curve template given by same-degree integral binary forms \(R_0,R_1,R_2,R_3\), of fixed degree \(D\) and polynomial-height coefficients, with no common factor and
\[
                     R_1^3+R_2^3+R_3^3=\kappa R_0^3,\quad
                      \kappa\in\mathbb Q^\times,\quad R_0\not\equiv0.     \tag{6}
\]
Exclude templates with a pair of coordinates cancelling identically. Allow **arbitrary rational parameters** \([u:v]\in\mathbb P^1(\mathbb Q)\) and **arbitrary rational scales** \(\lambda\ne0\) with
\(x_i=\lambda R_i(u,v)\in A\). The actual level \(\sum x_i^3\) is not supplied and may vary among all scales. One may also add fixed polynomial-height rational shifts in each raw coordinate, clearing the common denominator before the proof below. This last variant counts the actual raw shapes even though its cubic level need not be the literal homogeneous level of (6).

**A coordinate that really counts.** At least one nonzero \(R_i\), \(i=1,2,3\), is not a power of one rational linear form up to scalar. Otherwise, with three distinct linear directions, make a projective change and write the binary form on the left side of (6) as
\[
                 F(t)=A t^{3D}+B+C(t+\alpha)^{3D},\quad ABC\alpha\ne0.
\]
Away from \(0,-\alpha\), if \(F',F''\) both vanish, divide the two equalities to obtain \(t=t+\alpha\); at those two points the other derivative term is nonzero. A zero at infinity, if the leading terms cancel, has multiplicity exactly one by inspecting the \(t^{3D-1}\) coefficient. Therefore this nonzero form has no root of multiplicity at least three, so is not a cube. With only two directions, after grouping equal directions the surviving genuine binary binomial is square-free, hence not a cube. If one group cancels, this is an excluded cancelling pair (real rational scalar cubes cannot cancel otherwise with only two coordinates), or all ratios are constant. The remaining one-direction case, or zero forms among the coordinates, likewise gives a constant shape or cancelling pair. This proves the assertion without any classification of degree-one or higher rational lines from outside.

**The scale is an actual finite divisor menu.** For a primitive integer representative \((u,v)\), the integer \(g=\gcd(R_1(u,v),R_2(u,v),R_3(u,v))\) divides a fixed nonzero template resultant of polynomial height. There is no common projective zero of \(R_1,R_2,R_3\), since (6) would make it a common zero of \(R_0\) too. Take two fixed linear combinations with no common root, by avoiding finitely many proper linear conditions (small integer coefficients depending only on \(D\) suffice). For their nonzero homogeneous resultant \(G\), \(g\mid G\): complete the primitive \((u,v)\) to a unimodular change of variables, and use the leading coefficients at \((1,0)\) in the Sylvester determinant. Hence the denominator of any actual \(\lambda\) divides \(G\). For the selected nonzero coordinate \(R_i\), give one actual nonzero \(x_i\). Then
\[
                         G x_i=d R_i(u,v),\qquad d\in\mathbb Z\setminus0 .
\]
The possible \(d\) are only the signed divisors of the given \(G x_i\). For each, the specified nonzero value of \(R_i\) gives at most \(L\) pairs \((u,v)\) by the binary factor/norm argument in §1. The necessary polynomial height of the primitive parameters follows from the rational root theorem for any nonconstant raw coordinate ratio \(R_j/R_\ell=x_j/x_\ell\): after clearing denominators its coefficients are polynomially bounded. Such a ratio exists by (6) and nonconstancy; if a denominator vanishes then the parameter is among the finitely many roots of a fixed binary form, with the same bounded height. At a parameter with \(R_i=0\), one of the other true coordinates is nonzero and gives at most \(O(n)\) scales on that fixed ray. There are at most \(D\) such rational parameters.

Thus **one entire fixed template sees at most \(Ln\) actual raw triples**, over all legitimate parameters, scales, and levels. This is valid uniformly for explicit bounded-degree polynomial-height parametrizations, not a claim of an effective parametrization for arbitrary carriers whose equations alone were supplied. After each original **true pivot pair** one may offer \(J\) such templates for one shore. Each has at most \(Ln\) true triples at every given actual alphabet, across its whole level menu, and each completes against at most \(Ln\) opposite triples at the original shifted total. Summing actual pivots gives \(Ln^4J\), therefore \(J\le n^{1+\delta-\epsilon}\) per pivot cannot account for an excess. This includes all fixed bounded families of Mahler forms, even with unrelated varying rational parameters and scales. It excludes neither a huge number of varying curve templates nor arithmetic concentration on no such templates.

## 4. Scope of primary input

[Maynard, *Sums of three positive cubes*, §§1–2](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.70554) explicitly discusses the Mahler obstruction, but its density/mean estimates use full ranges or specially chosen smooth roots, not arbitrary \(A\) and genuine shifts in \(f(A)-f(A)\). [Booker–Sutherland, *On a question of Mordell*](https://arxiv.org/abs/2007.01209) use an excellent fixed-level transformation to elliptic curves indexed by a single raw pair gap; it neither bounds the number of different genuine shifted levels nor supplies a short curve menu on the same sparse alphabet. These inputs cannot be substituted for the missing many-level aggregate. The collision and shape prices above are independent of any conjecture on the remaining unrestricted rich levels.
