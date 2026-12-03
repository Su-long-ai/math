# A true-root rather than prime-size bound for the original common-frequency fourth, even on the historical large prime

**The main improvement.** For every two ordinary true sources \(i,j\) on the same old nonzero exact level, apart from explicitly \(O(nM^{o(1)})\)-degree source conflicts, any prescribed common-frequency relative label \((H_i-H_j,Q_i/Q_j)\) has \(O(n)\) genuine target records, where \(n\) is the number of input roots, **not the size of the observing field**. This includes an injective historical first prime \(p\asymp n^2\), as well as \(p\asymp n\). No fictitious target \(D\) register or independent frequency per source is used. The reason is that after fixing the *actual* first target root \(A\) there is only one possible exceptional relative \(Q\), a nonconstant explicit quotient of two quadratic polynomials in \(A\). For a prescribed \(Q\) there are at most two exceptional heads. This is independent of the [all-prime quintic proof](support-all-prime-relative-quintic-receiver.md); it bounds physical rather than ambient residue population. A nonprincipal lower at the original weights is still required to close scalar eighth.

## 1. Original receiver and cheap conflicts

Use \(f(X)=X^3+\kappa X\) in characteristic zero or a good characteristic \(p>5\). In the latter case all reasoning on curves is geometric over an algebraic closure. The two source ports in row \(i\) are \((x_i,y_i),(x'_i,y'_i)\), gaps \(j_i,j'_i\) and scores \(G_i,G_i-T\), where \(T\) is the common level in the field. Row \(j\) has the analogous data. Write the actual target as \((A,b),(c,d)\), with scores \(D,D-T\). Take the usual live chart of the two actual directed transitions in both rows, including the nonzero individual source and target chord scores, nonzero active differences \(G_\alpha-D\), actual nonzero displacements and all literal word denominators/numerators. The native choice \(p\mid t\ne0\) is \(T=0\); the algebra also allows \(T\ne0\). Exact use means \(T=t\).

Put \(\Delta x=x_j-x_i,\ \Delta x'=x'_j-x'_i,\ \Delta y'=y'_j-y'_i\), and require
\[
 \Delta x\ne0,\quad j'_i\ne j'_j,\quad
 (\Delta x)^3\ne(\Delta x')^3,\quad(\Delta x)^3\ne(\Delta y')^3. \tag{1}
\]
These are genuine \(O(nD_0)\)-degree conflicts for each \(i\) in an injective old raw dictionary at one true \(t\), \(D_0=M^{o(1)}\) the usual complementary nonzero exact binary-score divisor bound. For either cubic equality, choosing \(x_j\) pins respectively \(x'_j\) or \(y'_j\) to at most three residues and hence actual roots. The remaining two slots have prescribed exact sum or difference of cubic values. The zero-difference/-sum complementary lanes are excluded here by the usual private signed-score flags; if a setting allows other zero-complement records their actual loads must be added. For a repeated first raw root or a prescribed primed gap use one further root and the same completion. Nothing about (1) assumes an inert prime.

Use \(Z_{\alpha}=(A-x_\alpha)/(j_\alpha-A+b)\) and \(Z'_\alpha=(c-x'_\alpha)/(j'_\alpha-c+d)\). Let \(\theta_\alpha,\theta'_\alpha\) be the original single-port quotients on these same directed root pairs. With \(B_f(v,u)=v^2+vu+u^2+\kappa\), their actual formulas and source/target reversal are [here](support-exact-full-word-rational-fibre.md#1-use-the-literal-second-score-not-its-residue). Thus for a prescribed \((h,q_*)\) the two equations are
\[
 \begin{split}
 h&=(G_i-D)Z_i-(G_j-D)Z_j-
      \bigl((G_i-D)Z'_i-(G_j-D)Z'_j\bigr),\\
 q_*&=\frac{G_i-T}{G_j-T}\frac{\theta_i}{\theta_j}
                              \frac{\theta'_i}{\theta'_j}\ne0.
 \end{split} \tag{2}
\]

## 2. At one target boundary only one relative quotient can support a curve

Fix \(A\) on the live chart. If \(b\) is also fixed, \(D\) is fixed and the second chord belongs to the irreducible curve \(f(c)-f(d)=D-T\ne0\). Its irreducibility follows from the gap/centre quadratic with a simple pole at zero. The primed relative additive function
\[
 B_D=(G_i-D) Z'_i-(G_j-D) Z'_j
\]
is nonconstant there: the line \(c-d=j'_i\) contains a finite point of the cubic (quadratic equation for the centre with nonzero leading coefficient), is different from the other polar gap line, and \(c-x'_i\) cannot vanish there since \(D\ne G_i\). It follows by bounded-degree Bézout that there are \(O(1)\) choices of \((c,d)\). This includes singular nonzero score curves on the indicated live chart.

Consequently any positive-dimensional live component on the boundary has a genuine pole of \(b\) of order \(k>0\) on the normalization of an irreducible curve in the component. In the comparisons below, limits are residues of ratios of uniformizer expansions at that pole, not asymptotic statistics about the set of input roots. Then \(D\sim-b^3\) and
\[
 [(G_i-D)Z_i-(G_j-D)Z_j]/b^2\ \longrightarrow\ \Delta x\ne0 .
\]
By the fixed \(h\) in (2) the same limit is forced for \(B_D/b^2\). For later comparisons the exact numerator of \(Z'_i-Z'_j\), over the product of its two denominators, is
\[
 \Delta x'(d-c)+(j'_j-j'_i)c+x'_j j'_i-x'_i j'_j. \tag{3}
\]

If the pole order of \(d\) strictly dominates that of \(c\) (bounded coordinates allowed), then \(d/b\to\mu,\ \mu^3=1\) from the common cubic scores. By (3) the limit of \(B_D/b^2\) is \(\Delta x'/\mu\). If \(c\) dominates instead, \(c/b\to\mu,\ \mu^3=-1\), and that limit is \(-\Delta y'/\mu\). Both alternatives contradict (1), including when the prospective leading numerator vanishes.

Suppose their pole orders are equal to \(L\). They cannot both have smaller order than \(k\). If \(L>k\), equality of the cubic scores forces \(d/c\to\lambda,\ \lambda^3=1\). For \(\lambda\ne1\), both denominators in (3) have pole order \(L\), and its numerator has pole order at most \(L\). Thus \(B_D=(G_i-D)(Z'_i-Z'_j)+(G_i-G_j)Z'_j\) has pole order at most \(\max(3k-L,0)<2k\), impossible. For \(\lambda=1\), the signed polar order of the gap \(c-d\) is \(g=3k-2L<k\), since \(c^2+cd+d^2+\kappa\sim3c^2\). The term \((j'_j-j'_i)c\) in (3) dominates. If \(g>0\), the first term of \(B_D\) has pole order \(3k+L-2g=5L-3k>2k\); the correction term has order at most \(L-g\), strictly smaller. If \(g\le0\), both denominators are bounded, possibly tending to zero, so the first term has pole order at least \(3k+L\); relative to \(Z'_j\) its ratio has pole order at least \(3k\), since the uncancelled numerator (3) grows like \(c\). This is again impossible.

Only \(L=k\) remains, with \(d/c\to\lambda\ne0,\ \lambda^3\ne1\) (otherwise the required cubic leading term disappears). The one-port formula now gives
\[
 \theta_\alpha(A,b)\longrightarrow
   \frac{j_\alpha}{G_\alpha}B_f(A,x_\alpha),\qquad
 \frac{\theta'_i(c,d)}{\theta'_j(c,d)}
 \longrightarrow\frac{j'_i/(G_i-T)}{j'_j/(G_j-T)}. \tag{4}
\]
For the second limit, each primed quotient has leading term
\((j'_\alpha/(G_\alpha-T))c^2(1+\lambda+\lambda^2)/[\lambda(\lambda-1)]\);
all factors here are nonzero. In the first port \(B_f(A,x_i),B_f(A,x_j)\ne0\) by physical liveness. Substitution into (2) proves that the **only** possible exceptional multiplicative value is
\[
 \boxed{\quad q_{ij}(A)=
 \frac{j_i j'_i G_j}{j_j j'_j G_i}\,
       \frac{B_f(A,x_i)}{B_f(A,x_j)}.\quad} \tag{5}
\]
It is independent of \(h\). Unless \(q_*=q_{ij}(A)\), the live fibre on this actual boundary is zero-dimensional. Uniformity follows by clearing (2) in the three unfixed variables: the degrees are bounded by 3 for score, 7 for additive, 16 for multiplicative (an absolute Bézout bound 336 suffices on isolated live points). One must not instead conclude an independent character on each of those points.

## 3. Paying the exceptional heads without a field-size loss

The two monic quadratics in (5) have different linear coefficients since \(x_i\ne x_j\), so their rational ratio is nonconstant. For every prescribed nonzero \(q_*\), there are at most **two** possible exceptional heads (even over the algebraic closure). For all other \(A\) the previous geometric constant bounds genuine targets once true-root injectivity is used. Each of the at most two exceptional \(A\)'s costs \(O(n)\) genuine targets: choose the actual \(b\) from the original \(n\) roots, then apply the fixed-\((A,b)\) nonconstant \(B_D\) argument from §2. Thus altogether, at every relative label,
\[
 \#\{s:(H_i-H_j,Q_i/Q_j)(s)=(h,q_*)\}\ll n.
\]
The field-size bound would only be \(O(p)\); here the same \(n\) bound remains for \(p\gg n\) because the cut uses an actual endpoint roster, **not** a pigeonhole over \(p\) target scores. Over a noninjective new prime one must retain the actual lift multiplicities (including for the other coordinates), not replace all of them by one. Over the rationals the same proof applies directly to equality of the two actual rational relative labels and the \(n\) integer endpoints.

In a rectangular weighted version the good relative fibre mass is at most \(O(n b_{*,T})\) for target vertex maximum weight \(b_{*,T}\); it may be tighter on local rosters. On a dyadic old cell with at most \(N\) records per shore and pad maximum \(b_*\), the original normalized **shared** Fourier fourth trace, at the true \(p\), therefore satisfies
\[
 \boxed{\displaystyle
 \frac1{p(p-1)}\sum_{\xi,\chi}
 \left\|\left(\sqrt{b_i b_s}m_{is} e_p(\xi H_i(s))\chi(Q_i(s))\right)_{is}
 \right\|_{S_4}^4\ll M^{o(1)}nN^3 b_*^4.}
\]
Here \(|m_{is}|\le1\) is any fixed old edge multiplier independent of the shared \((\xi,\chi)\). Orthogonality uses (2) at the two true columns; for the \(O(nD_0)\) conflicting other sources per source use the full two-target mass. There is **no** frequency-density change. For balanced comparable shores with \(N\ge n^{1+\alpha}\), this saves \(n^{\alpha-o(1)}\) against the full unsigned fourth scale even when \(p\asymp n^2\). This is conditional on such thick true populations and the specified live original chart; it is not a proof every old marked cell is thick/dense or that a polynomially light second-prime selector preserves the same relative saving. Nor does it promote a fixed small-order character, the different original three-record CP20 common-boundary square, or an arbitrary \(H,Q\) rational lift. No matching nonprincipal scalar lower has yet been proved.

The [closed-form regression](../experiments/check_support_relative_full_word_true_root_receiver.js) tests 284,116 live residue targets on 60 distinctly oriented source-pair charts (five fields including split/inert, two cubics, shifts 0 and 3), 27,867 independent leading-coefficient comparisons and 2,279 axis-conflict tests. In that finite scan at most two possible exceptional heads were observed, with at most six solutions per nonexceptional fixed-boundary cell. These numerical maxima are not the uniform geometric bound. The scalar eighth remains open.
