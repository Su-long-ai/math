# Row-adaptive score progressions are paid on the original scalar band

**Unrestricted cubic eighth moment OPEN.** This is a direct restriction on the original signed Fourier chord weights, not an assumed box for the whole alphabet and not a completed finite-field shadow. After seeing \(\Omega\) and one true raw source \(x\), one may predict *an arbitrary translate* of a short score progression for the target \(f(y)\). On a dominant true band with power excess this captures only a power-small part of the original spectral correlation, uniformly over all the adaptive offsets. No hereditary maximizer, squarefree step, common offset, or symmetrical pair mask is needed. The theorem does not infer such concentration from the small \(\Lambda\) condition by itself.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(f\) a fixed integral cubic, \(F=\sum_{x\in A}e(f(x)\theta)\), and \(T=\int_{\mathbb T}|F|^8\). Write \(L=M^{o(1)}\), with a fixed polynomial height bound on the steps in the assertion below. For one genuine band \(\Omega\) of measure \(\mu\) with \(V\le |F|<2V\), use \(\nu=\mathbf1_\Omega/\mu\), \(c_d=\widehat\nu(d)\), and \(T_B=\int_\Omega|F|^8\asymp\mu V^8\).

## 1. Uniform eighth-moment price for a true target score cell

For any integer \(u\) and \(b,K\ge1\), put
\[
 Y=\{y\in A:f(y)\in u+b[0,K)\},\qquad m=|Y|
\]
where the indices in the displayed progression are integers. Then
\[
 \|F_Y\|_8^8\ll_f L(1+K^{1/3})m^4.                                    \tag{1}
\]
Here is the uniform-height form of the proof, to avoid any hidden dependence on the perturbed cubic coefficients in the [Hughes–Wooley eighth moment, Theorem 4.1 and §4](https://arxiv.org/pdf/1911.12262).

Let \(a\ne0\) be the leading coefficient. For \(p^e\Vert b\), factor \(f(T)-u\) over \(\overline{\mathbb Q}_p\). Any integer solution \(y\) has \(v_p(y-\alpha)\ge(e-v_p(a))/3\) at some one of the three roots \(\alpha\). Each nonempty such ball gives one ordinary residue class at pitch \(p^{\max(0,\lceil(e-v_p(a))/3\rceil)}\) by ultrametricity. CRT covers the solutions by at most \(3^{\omega(b)}\) classes of common pitch \(g\ge (b/|a|)^{1/3}\). Over the reals \(|f(y)-u|\le bK\) likewise places \(y\) within \((bK/|a|)^{1/3}\) of a complex root and hence inside one of at most three real intervals of that length up to a fixed factor. Each joint real/local piece is an actual raw progression of pitch \(g\) and index length \(O_f(1+K^{1/3})\). Zero norms or multiple roots in either argument cause no problem.

On each piece write \(\phi(z)=f(y_0+gz)=Az^3+Bz^2+\cdots\), translating to start at an actual root of the piece. In the standard eighth-moment proof, summing over the partial raw sum difference on four slots costs at most the index span; every Fourier coefficient in that sum in modulus is bounded by the zero coefficient since its integrand is \(|F_\phi(\theta,\beta)|^4|F_\phi(\theta,0)|^4\ge0\). For the resulting equal-raw-sum system, with \(z_1+z_2=w_1+w_2=s\), the partial score difference factors as
\[
 \phi(z_1)+\phi(z_2)-\phi(w_1)-\phi(w_2)
       =(3As+2B)(z_1-w_1)(z_1-w_2).
\]
A nonzero level is one of the original polynomial-height score differences; its three integer factors give at most \(L\) balanced quadruples, because the linear first factor reads \(s\) and the other two read the slots. At level zero there are \(O(m_{\rm piece}^2)\) balanced quadruples (pairwise equality, or one fixed \(s\)). The other half of that zero score level has \(O(Lm_{\rm piece}^2)\) possibilities by the binary nonzero difference divisor bound and \(O_f(m_{\rm piece})\) zero differences. This proves the price \(L(1+K^{1/3})m_{\rm piece}^4\), with no new coefficient-height loss. Sum over the subpower number of pieces by Minkowski and Cauchy, using a disjoint refinement if the ball covers overlap. This gives (1). Steps \(b\) larger than the original score diameter have at most one distinct score per cell and are immediate.

## 2. The actual pair-mask bound with arbitrary early offsets

Fix one step \(b\). For every actual \(x\), allow up to \(D\ge1\) translates of \(b[0,K)\) for the possible target score; the translates can depend arbitrarily on \(x,A,\Omega\). Let \(\mathcal E\) be **any** subset of eligible ordered actual pairs, and
\[
 C_{\mathcal E}(\theta)=\sum_{(x,y)\in\mathcal E} e((f(x)-f(y))\theta).
\]
Then
\[
 \|C_{\mathcal E}\|_4^4\ll_f L D^2\,\sqrt T\,n^2(1+K^{1/3})^{1/2}.          \tag{2}
\]
Partition the target scores by their residue \(r\bmod b\) and into disjoint length-\(K\) blocks of the quotient \((f(y)-r)/b\), giving genuine root sets \(Y_j\). Each forecast progression meets at most two such blocks. Let \(X_j\) be the genuine sources whose forecasts meet block \(j\); each root occurs in at most \(2D\) of these sets. The rectangle polynomial \(B_0=\sum_j F_{X_j}\overline{F_{Y_j}}\) has nonnegative Fourier coefficients dominating those of \(C_{\mathcal E}\), so it also dominates the fourth moment, by expanding both copies and both conjugate copies. Pointwise Cauchy and then Hölder give
\[
 \|B_0\|_4^4
 \le \left\|\sum_j|F_{X_j}|^2\right\|_4^2
      \left\|\sum_j|F_{Y_j}|^2\right\|_4^2.
\]
Every coefficient in the first polynomial is bounded by \(2D\) times its coefficient in \(|F|^2\), via the **actual number of source-lists containing its two raw endpoints**. Its norm is at most \(2D T^{1/4}\). By (1) and \(\sum_j|Y_j|=n\), the second norm is at most \(Ln(1+K^{1/3})^{1/4}\). This proves (2), without needing any price on the \(X_j\)'s individually. In particular one target block can have degree \(n\); the argument is not an application of a bounded-degree graph on a previously paid partition.

The same proof permits a menu of \(J\) target steps, even differently chosen on each source, at additional factor \(J^2\) on the right of (2) if the total allowed translates per source is \(D\). Include the step name in \(j\); target multiplicity is now \(J\), while each source still belongs to at most \(2D\) lists. More generally for arbitrary disjoint or overlapping paid target sets, the right side is \((2D)^2\sqrt T(\sum_j\|F_{Y_j}\|_8^2)^2\) with the actual membership bound in place of \(2D\).

Consequently, if these forecasts cover a part of the **actual linear spectral correlation** satisfying
\[
   \left|\sum_{(x,y)\in\mathcal E} c_{f(x)-f(y)}\right|\ge \epsilon V^2,
\]
then Hölder on exactly \(\Omega\) gives
\[
 T_B\ll_f L\epsilon^{-4}D^2 J^2\,\sqrt T\,n^2(1+K^{1/3})^{1/2}.
\]
For a dominant band \(T_B\ge T/L\) this is
\[
             T\ll_f L\epsilon^{-8}D^4J^4\,n^4(1+K^{1/3}).                 \tag{3}
\]
The same consequence holds for the absolute coefficient mass, up to a constant, by choosing a fixed quadrant and its rotated real part. In the actual even amplitude band the coefficients are real, so simply split positive and negative. If the original spectral square mass of omitted pairs is \(o(V^4/n^2)\), Cauchy gives omitted linear correlation \(o(V^2)\); a complete forecast on the remaining pairs then has the required actual lower. No square-mass assumption was used in (2) or (3).

## 3. A forced conditional spreading statement, not just a forecast receiver

Give each ordered genuine pair the nonnegative weight \((\Re c_{f(x)-f(y)})_+\) and normalize by the total positive weight, at least \(V^2\). One may omit the \(O_f(n)\) zero-score pairs at these amplitudes. For **each** fixed \(b\), the optimal rule guessing one target residue-and-quotient-block label after reading the actual \(x\) has success probability at most
\[
       L\left(\frac{n^4(1+K^{1/3})}{T_B}\right)^{1/8}
           \left(\frac{T}{T_B}\right)^{1/8}.                           \tag{4}
\]
Indeed the best guesses in all rows simultaneously are allowable forecasts, and (2) applies to their positive physical occurrence masks; no separate union over all possible predictions is used. With \(D\) guessed blocks the upper bound is multiplied by \(D^{1/2}\). For a dominant excess \(T_B\ge n^{5+\delta-o(1)}\) and \(K\le n^3\), (4) is at most \(n^{-\delta/8+o(1)}\); in particular \(D\le n^{\delta/4-\varepsilon}\) still only captures a power-small share. In entropy language, the negative log of (4) bounds the **average conditional guessing entropy** for the actual weighted pairs, not merely the number of distinct cells. The choice of \(b\) may use the whole band and the original input. A different unbounded step chosen independently in every source row is not supplied.

There is a restricted same-band four-leg application. In the centered true chord expansion \(A_\nu=|F|^2*\nu-\int|F|^2\), let \(S=\sum_{d\ne0}r(d)|c_d|^2\). We have \(\|A_\nu\|_4\ge\mu^{1/4} S\) by averaging on the true band. If the right side of (2), taken to the fourth root, is \(o(\mu^{1/4}S)\), then the convolution \(C_{\mathcal E}*\nu\) is smaller in the same norm by Young. Thus the actual \(\int(A_\nu-C_{\mathcal E}*\nu)^4\) still gives \(\gg\mu S^4\) weighted quadruples of true chords **all outside** the row-forecast mask (use a symmetric mask, paying a factor two on its \(L^4\) norm, and exclude zero chords beforehand). This last condition can be stronger than (4); one must not discard four-leg mass merely from its linear correlation estimate.

Neither (2) nor this four-leg criterion identifies the actual small-\(\Lambda=\mu^2 S^3\) bands with a bounded menu of such windows. The ordinary interval endpoint already explains why small \(\Lambda\) alone cannot make the conditional guessing probability tend to zero: on the coherent arc of width comparable to \(n^{-3}\) for \(x^3, A=[1,n]\), dominance at amplitude comparable to \(n\) gives \(T_B=n^{5+o(1)}\), \(S\le n^2\), and thus \(\Lambda=n^{o(1)}\), while every actual target score is inside one interval of length \(n^3\). One true degree-one window is fully consistent with the endpoint; (4) is a genuinely excess-sensitive obstruction only when the positive original band exceeds that scale.
