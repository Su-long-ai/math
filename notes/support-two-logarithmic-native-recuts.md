# Two real logarithmic characters on the four original recuts: a sharp whole-roster fourth average

This is a **different genuine signed weight on the same original words**, not a lower at the old finite-field conductor. It uses two real logarithmic Mellin parameters, no new integer label, no second root set, no prime model, and no reweighting of old outer records. At near-critical height it gives the full \(b^{-1}\) normalized fourth-moment bound on an original bin of \(b\) rows, including all repeated-reference cases. It also gives a simple exact one-rectangle decoder with no target root supplied. Unlike the [fourth-power-support packet](original-four-recut-private-divisor-packet.md), this note concerns the **exact rational word** and its real logarithm, not a squareclass or a prescribed auxiliary prime.

## 1. Physical matrix and statement

Work with the [four native recuts](original-four-native-recuts-and-denominator.md) at one genuine nonzero integer level \(t\), old \(p\mid t\), and actual eligible bin \(\mathcal B\) of \(b\) complete records. Each record has pairwise distinct actual roots in \(A\subset[1,M]\), \(|A|=n\), \(M\le n^C\). Use the original strict tail on which \(f(x)=x^3+\kappa x\) is positive and injective, with fixed integer \(\kappa\). The notation \(L=M^{o(1)}\) absorbs divisor bounds, bounded degree, and any existing subpower multiplicity of identical records. Factors \(M^\eta\) with arbitrary \(\eta>0\) in the determinant estimates are included in this notation. The complementary pair of same-sign scores at a fixed exact \(t\) is always a nonzero exact sum; it has \(L\) true lifts by \((x+y)(x^2-xy+y^2+\kappa)\). An opposite-signed nonzero target has the analogous difference factorization. A zero difference has no distinct true pair on this injective tail.

On a live original pair \((E,F)\) write \(\Gamma_h=V_h/V_h^-\), \(\Gamma_v=V_v/V_v^-\), with the **complete** original words and their genuine native reversals; set
\[
 B_+(E,F)=\Gamma_h\Gamma_v,\qquad B_-(E,F)=\Gamma_h/\Gamma_v.
\]
For arbitrary fixed complex weights \(|w(E,F)|\le1\), with zero entries on nonlive edges, use the actual matrix
\[
 K_{\lambda,\mu}(E,F)=w(E,F)
          \exp\big(i\lambda\log|B_+(E,F)|+i\mu\log|B_-(E,F)|\big).
 \tag{1}
\]
No restrictions beyond the live chart and the stated bound are needed for \(w\): it may include the original fixed old mixed mode, masks, and original dyad weights after dividing by their common dyad scale. For comparison to an original weighted count restore that same scale after (2); no assertion equates independently chosen scales. In (1) the four actual logarithmic exponents on \(V_h,V_h^-,V_v,V_v^-\) are \(\lambda+\mu,-\lambda-\mu,\lambda-\mu,-\lambda+\mu\), respectively. Thus this really uses just those four old complete words.

There is \(T=M^{O(1)}\), uniform in the true bin, such that independent \(\lambda,\mu\in[-T,T]\) satisfy
\[
 {\mathbb E}_{\lambda,\mu}\|K_{\lambda,\mu}\|_{S_4}^4
 \ll L\Big(b^3+b^2 H^2+h(b^2+b m_*^2)\Big),                         \tag{2}
\]
where one may take
\[
 \begin{array}{c|ccc}
 &H&h&m_*\\ \hline
 \kappa=0 &1&1&n\\
 \kappa\ne0&\min(n,M^{1/27})&\min(n,M^{1/9})&\min(n,M^{1/3}).
 \end{array}
\]
Hence for \(b\ge n\) the bound is \(Lb^3\) for the pure cubic at all polynomial heights, and for the nonpure cubic when \(M\le n^{18/7}\) (including the critical \(M\asymp n^2\)). In particular, at that height (2) is \(L/b\) for the normalized fourth moment of \(K/b\); it applies to the full \(S_4\), not just a colored crossed Gram.

## 2. Exact rational effect and one-rectangle receiver

On the exact rational chart put \(d_i=f(F_i)-f(E_i)\) in order \(x,y,u,v\). The two exact reversal identities give
\[
 B_+=u_+(E)u_+(F)(d_0/d_3)^2,\qquad
 B_-=u_-(E)u_-(F)(d_2/d_1)^2.                                      \tag{3}
\]
The two \(\Gamma\) factors each have known true unilateral ratios, and their products and quotients give (3). These rational unaries are **not** \(1\); they cancel on the actual rectangle. For references \(E_0,E_1\) and either diagonal, write the two actual reference score pairs \((p_0,q_0),(p_1,q_1)\) and the target pair \((P,Q)\). The gauge-free rational ratio of the four literal entries at targets \(F,F_0\) then equals \((R(F)/R(F_0))^2\), with
\[
 R(F)=\frac{(P-p_1)(Q-q_0)}{(P-p_0)(Q-q_1)}.                         \tag{4}
\]
Everything in the ratio is live and nonzero. Equation (4) needs no actual target root as auxiliary input.

When both reference coordinates differ, fix \(R=a/b_0\ne0,1\) with coprime integers \(a,b_0\). The equation is \(APQ+BP+CQ+D=0\), where
\[
 A=b_0-a,\quad B=aq_1-b_0q_0,\quad C=ap_0-b_0p_1,\quad
 D=b_0p_1q_0-ap_0q_1.
\]
The exact identity
\[
                  (AP+C)(AQ+B)=BC-AD=ab_0(p_1-p_0)(q_0-q_1)\ne0
 \tag{5}
\]
gives \(L\) true integer pairs, hence \(L\) complete targets. All heights are polynomial for any \(a/b_0\) actually exhibited by a live pair; nonexhibited predictions contribute none. The exceptional \(R=1\) is the ordinary affine line through the two literal score pairs, with both slope coordinates nonzero. This one line has at most \(Ln\) completions. In particular, **one fixed exact squared rectangle value already gives \(L\) targets**, outside one fixed exceptional value whose entire fibre is of size at most \(Ln\). Take the two possible square roots times the known factor \(R(F_0)\); the only exceptional root is \(+1\), not \(-1\). This is not a receiver from a fourth-power class. If exactly one reference coordinate agrees, (4) is instead a nonconstant Möbius function of the other target score, so a squared-ratio equality fixes at most two exact possibilities for that score.

## 3. Small actual point bounds for affine score charts

For a nonpure cubic, let \(m\) raw coordinates have scores \(f(z_i)=a_i s+b_i\), all \(a_i\ne0\). Assume this affine score chart contains an actual point with positive injective and mutually different slot scores. The maps over \(\mathbb C(s)\) have Galois group \(S_3\): a cubic polynomial map has degree 3, and its discriminant \(-4\kappa^3-27(a_i s+b_i)^2\) has two simple finite zeros. The unordered pairs of finite discriminant zeros are all distinct. Coincidence of such a pair forces \(a_i=\pm a_j,\ b_i=\pm b_j\) with the same sign (compare their center and separation). This would make \(f(z_i)=\pm f(z_j)\), impossible at the actual positive distinct point. This argument does not ask that different branch pairs be disjoint.

For clarity, the distinct branch pairs suffice for **simultaneous** degree \(3^m\). Over the common compositum \(K'\) of the quadratic resolvents, each splitting field supplies a cyclic \(C_3\) group: its intersection before compositing is exactly its quadratic resolvent since \([K':\mathbb C(s)]\) is a power of two. The group \(N\) of the full compositum over \(K'\) is a subspace of \(\mathbb F_3^m\) projecting onto every coordinate. The conjugation action of \(\mathrm{Gal}(K'/\mathbb C(s))\) acts on those coordinates by their quadratic signs. These characters are distinct, since the discriminant squareclasses (their two finite odd places) differ. As \(N\) is abelian the action is independent of lift. The usual character idempotent \( |\mathrm{Gal}(K'/\mathbb C(s))|^{-1}\sum_\gamma\epsilon_i(\gamma)\gamma\) over \(\mathbb F_3\) projects \(N\) onto each full coordinate, so \(N=\mathbb F_3^m\). Its independent 3-cycles are transitive on the \(3^m\) tuples of roots. This proves the required degree even if there are multiplicative relations among the quadratic squareclasses.

It follows that the actual affine chart, projected onto the first raw coordinate, has degree \(D_m=3^{m-1}\). Indeed eliminate \(s\) using the first score and use the remaining \(m-1\) monic cubics over \(\mathbb C[z_0]\). Their coordinate ring is free of rank \(D_m\) over that polynomial ring and its generic fibre is a field of this degree; it is a domain, so no missing vertical components. A bounded integer linear combination \(y=z_1+c z_2+\cdots+c^{m-2}z_{m-1}\) separates its \(D_m\) embeddings over the first raw coordinate: each pair forbids at most \(m-2\) choices of \(c\). The resulting integral plane section in \((z_0,y)\) is on an absolutely irreducible curve of degree exactly \(D_m\): its \(y\)-degree is \(D_m\) and its total degree is at most the original complete-intersection degree \(3^{m-1}\) by a general linear section. Each plane point has at most \(D_m\) preimages and both projected coordinates are \(O_m(M)\). The [Bombieri--Pila theorem, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) gives \(\ll_\eta M^{1/D_m+\eta}\) true tuples. Also fixing one actual raw coordinate always gives boundedly many choices for the others, so the bound can be intersected with \(O(n)\). The cases \(m=4,3,2\) give \(H,h,m_*\), respectively.

For the pure cubic, any two nonzero affine score coordinates with a nonzero relative intercept give
\(A_1 z_i^3+A_2 z_j^3=A_3\) with nonzero integers of polynomial height. If the binary cubic is irreducible use the uniform [Bombieri--Schmidt Thue bound](https://doi.org/10.1007/BF01405092) for primitive points after dividing any common raw gcd (whose cube divides \(A_3\)); its \(O(3^{1+\omega(A_3)})\) bound is \(L\). If the binomial splits, it has a rational linear factor and binary quadratic complementary factor. Fix the linear factor as a signed divisor of a known nonzero integer; the quadratic restriction to that line is genuinely quadratic (the two factors have no common direction), so again there are \(L\) points. Fixing the pair gives boundedly many raw completions on its affine score line. For four variable coordinates with the exact nonzero level \(t\), not all relative intercepts can be zero: proportional scores and a varying parameter would give \(t=0\). For the three-variable chart below with the fourth literal score \(Q\) fixed, all proportional would require the remaining three positive cubes \(P,U,V\) to satisfy \(P=U+V\), since a varying line of proportional scores forces \(t-Q=0\). There are no such positive cubes by Fermat for exponent three. This proves \(H=h=1\) up to \(L\). Always \(m_*\le n\) for a nonvertical nonhorizontal pair-score line.

## 4. Pay all the original fourth-trace terms

Expand \(S_4^4=\sum_{E_0,E_1}|\sum_F K(E_1,F)\overline{K(E_0,F)}|^2\). Integration in each variable multiplies each term by \(\sin(T\log Z)/(T\log Z)\) if \(Z\ne1\), where \(Z\) is the corresponding positive exact rectangle ratio in (3), and by 1 otherwise. These ratios have polynomial numerator/denominator height. For unequal positive rationals of that height one has \(|\log Z|\ge M^{-O(1)}\); taking \(T=M^{O(1)}\) sufficiently large bounds the total off-exact remainder by \(O(b^3)\). In fact \(b\le L n^2\) by choosing a true signed pair then using its known exact complementary pair. As \(|w|\le1\), only the number of simultaneous exact equalities \(R_\pm(F)^2=R_\pm(F_0)^2\) remains. All repeated physical slots are handled as follows; counts of any nonlive pair are zero.

* **No same-index score repetitions between references.** If at least one of \(R_\pm(F_0)\) is not \(\pm1\), (5) leaves at most \(L\) choices for \(F\). Within the remaining cases, partners with a value \(-1\) in one direction also cost \(L\). The potentially large reciprocal fibre is \(R_+=R_-=1\) at both targets. It places their two diagonal score pairs on the two actual lines determined by the references. If either line has constant sum, exact \(t\) fixes the other sum and there are \(L\) targets. Otherwise the two nonconstant sums and \(t\) relate the two line parameters affinely, leaving one actual affine line in the four scores, with each slope nonzero. By §3 at most \(LH\) targets lie on this combined line. Thus the total for these references is \(L(b+H^2)\) per pair of references. Repetitions of a source root in a *different* index do not affect this argument.
* **At least two same-index repetitions.** Once a first record and either two common slots are selected, the nonzero exact binary sum or difference reads the remaining pair in \(L\) ways. There are at most \(Lb\) such reference pairs. They cost \(Lb^3\) including the reference diagonal itself.
* **Exactly one same-index repetition.** Exchange the signs/slots if necessary so that the shared score is \(P\) on the plus diagonal and (4) in that direction is a nonconstant Möbius function of \(Q\). In the other direction (5) counts all comparisons in which either nonshared-diagonal value is not \(\pm1\); a \(-1\)-to-\(+1\) comparison contributes at most \(Lb\) per reference pair as well. It remains to have \(R_-(F)=R_-(F_0)=1\) on the nonshared diagonal line \(\ell\), write \(U=aV+c\). For each \(F_0\), the Möbius test gives at most two exact possible \(Q\)'s for the other target. With \(Q\) fixed, \(P=(a+1)V+c+t-Q\); if \(a=-1\) both exact pair sums are fixed, otherwise this is the three-variable chart in §3, with at most \(Lh\) targets. (Exchanging the signs may replace \(t\) by \(-t\); the pure-cubic zero-offset exceptional case still asks for one positive cube to equal the sum of two.)
  
  Let \(m_\ell\) be the number of distinct actual points of the nonshared diagonal score set on \(\ell\). Each such point has \(L\) lifts, so \(\ell\) accounts for at most \(L m_\ell^2\) possible reference pairs and \(L m_\ell\) first targets. Only nonvertical nonhorizontal lines through at least two distinct points occur. By [Szemerédi--Trotter](https://trotter.math.gatech.edu/papers/38.pdf), the numbers of \(k\)-rich lines are \(O(b^2/k^3+b/k)\); dyadic summation of \(m_\ell^3\) gives \(L(b^2+b m_*^2)\). Thus all simultaneously affine one-overlap terms are \(Lh(b^2+b m_*^2)\). Use both sign choices for the nonshared diagonal; this is a bounded sum, not a union over auxiliary score data.

These four-cycle budgets prove (2) on the unchanged rows and any indicated weights. The same \(\lambda,\mu\) can be chosen by averaging for a weighted sum of the nonnegative fourth traces over original bins, rather than choosing a different test on every edge. In the critical case an operator bound of size \(Lb^{3/4}\) holds for many such choices on any fixed bin by Markov. This does **not** select an old finite-field mode, supply a large comparable signed linear coefficient in that mode, or show the original scalar eighth bound. Positive Archimedean coherence of the original source at these measured words is likewise not proved. No implication for a specified narrow bank of primes, or odd valuation in that bank, is being used.

## 5. One real parameter gives any fixed finite angular pattern at a power resolution

Here is an explicit same-stock positive use of the real logarithmic ensemble; it still does not supply a nonprincipal mode at \(p\). Fix a harmonic cutoff \(2\le J\le M^A\), a fixed number \(r\) of angles, and a fixed simple graph with \(v\) vertices and \(e\) edges. Choose distinct powers \(\alpha_j=\vartheta^{j-1}\) of \(\vartheta=2^{1/r}\) for \(r\ge2\), and \(\alpha_1=1\) for \(r=1\). There are rational \(c_j\in[1,2]\), of polynomial denominator, **chosen using only the height bound and \(J,r\)**, such that the single real time \(\tau\) gives the \(r\) actual characters
\[
 X_j(E,F)=
 \exp\big(i\tau[\alpha_j\log|B_+(E,F)|+c_j\log|B_-(E,F)|]\big).
 \tag{6}
\]
No independent time per edge or bin is required. In fact for every nonzero integer vector \(\mathbf k\) with \(|k_j|\le J\), every old edge decoration \(w\) fixed before the choice of \(\tau\), and a common interval \([-T_1,T_1]\) of polynomial length, the fourth average for \(w\prod_j X_j^{k_j}\) is bounded by (2). To see this, write \(Z_\pm\) for exact rational holonomies. If \(Z_-=1,Z_+\ne1\), the log form is separated by a polynomial inverse: \(|\sum_j k_j\alpha_j|\gg_r J^{1-r}\) by the algebraic norm, and \(|\log Z_+|\) has polynomial inverse separation. If \(Z_-\ne1\), the bad set of \((c_j)\) where
\[
 \left|(\textstyle\sum_j k_j\alpha_j)\log Z_+
       +(\textstyle\sum_j k_jc_j)\log Z_-\right|\le M^{-B}
\]
is a strip of measure \(O(M^{-B}/|\log Z_-|)\), by varying any coordinate with \(k_j\ne0\). There are only polynomially many pairs of rational numbers of the permitted height and only polynomially many \(\mathbf k\). Choose \(B\) large, and take \((c_j)\) outside all these strips. A uniform rational grid of polynomially fine mesh also works: the conditional interval occupies at most its length plus two grid spacings on each coordinate fibre, so the same union bound applies. The only forced zero log form is \(Z_+=Z_-=1\). The one-dimensional average in \(\tau\) now gives exactly the same formula as §4, after increasing \(T_1=M^{O_{A,r}(1)}\).

For example, on a critical bin as in (2), place a fixed nonnegative live weight \(w_f\le1\) on each graph edge \(f\). Allow a further nonnegative weight \(a\le1\) that is an arbitrary function of the actual recorded vertex states, with at most \(D\) distinct states at each vertex. For an atom \(\mathbf E\in\mathcal B^v\), let \(W(\mathbf E)=a(\mathbf E)\prod_f w_f(\mathbf E)\). For a positive fraction of the choices of the **same** \(\tau\), uniformly in the arc endpoints \(I_{fj}\subset\mathbb R/\mathbb Z\) and in this state function \(a\), one has
\[
 \left|\sum_{\mathbf E}W(\mathbf E)\prod_{f,j}
               {\bf1}_{I_{fj}}\big(\arg X_j(\mathbf E_f)/(2\pi)\big)
       -\left(\prod_{f,j}|I_{fj}|\right)\sum_{\mathbf E}W(\mathbf E)\right|
 \ll_{e,r} b^v\left[J^{-1}
       + L D^{1/2} b^{-1/4}\big(\log(2J)\big)^{er}\right].             \tag{7}
\]
For other heights replace \(Lb^{-1/4}\) by \(b^{-1}\) times the fourth root of the right side of (2). For the proof let \(\omega(\mathbf k)=\prod_j (1+|k_j|)^{-1}\). By the just-proved average and Hölder, the expectation of
\(\sum_f\sum_{\mathbf k\ne0} \omega(\mathbf k)\|w_f\prod_j X_j^{k_j}\|_{\rm op}\)
is \(O_{e,r}(L b^{3/4}(\log(2J))^r)\). Choose a time with this bound by Markov. Comparison is to the original fixed edge weights, not to weights chosen after seeing those character values. In a nonconstant graph harmonic, hold all vertices except the two of one edge with a nonzero harmonic. Because the graph is simple, the other edge factors become unary at those two vertices. The actual state matrix on them has rank at most \(D\) and Frobenius norm at most \(b\). Its trace norm is at most \(D^{1/2}b\), so the sum is bounded using the operator norm of that nonconstant original edge. For the arc indicator use degree-\(J\) trigonometric upper and lower interval approximants with mean error \(O(J^{-1})\) and coefficient moduli \(O(1/(1+|k|))\) (the periodic Selberg bounds from [Vaaler](https://doi.org/10.1090/S0273-0979-1985-15349-2)). For lower bounds on a product use the telescoping estimate between the product of nonnegative majorants and the product of indicators, using each upper-minus-lower in the corresponding summand. The constant term is the stated arc product up to \(O(J^{-1})\); sum the remaining coefficients choosing one nonconstant edge. This gives (7). Weighted averaging of the nonnegative norm sum also chooses one time for the corresponding aggregate over multiple original bins.

Thus wherever the unsigned original stock has comparable mass on the graph and the proposed arc product exceeds this error, the original full words achieve the prescribed real angular pattern together. In particular this works for fixed arcs on a genuinely weighted old small-state stock with \(D^{1/2}\ll b^{1/4}/L\). It is a positive *Archimedean* pattern, not a large linear signed coefficient, not a preset odd prime valuation, and not a substitute for the old additive--Mellin transfer.

[Exact regression](../experiments/support-two-logarithmic-native-recuts.js): two actual old levels, including \(\kappa=-21\), \(p=83621\), \(t=1170694\), with genuinely live full native words and a same-index one-overlap reference pair \((16,47,86,124),(88,44,110,124)\). It forms all original numerators/denominators, verifies (3)--(5) on 1,184 supported ordered trace terms, and exercises 50 one-overlap terms. It is not a finite surrogate for the asymptotic point bound.
