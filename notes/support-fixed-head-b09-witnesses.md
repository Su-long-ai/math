# A fixed actual B09 boundary has a live one-variable high-moment witness

This is a signed two-shore estimate for the real **one-port** operator with the target graph-boundary root \(a\) fixed. It closes the fixed-\(a\) exception left by large-plane completion in [the earlier higher-moment note](support-actual-b09-moment-witness-graph.md). It fits a single boundary row of the [globally recut \(XY\) operator](support-global-exact-code-port-recut.md) with its actual independent port weights. The useful regime is \(p\asymp n\) and a heavy true target boundary, not arbitrary first-prime \(p\asymp n^2\) records. No old signed lower is asserted.

## 1. Exact witnesses on a fixed first root

Work over \(\mathbf F_p,\ p>3\), \(f(z)=z^3+\kappa z\), with an injective physical root dictionary of size at most \(n\). Write \(R(x,y)=x^2+xy+y^2+\kappa\), source \(s=(x,y)\), \(j=x-y,\ G=f(x)-f(y)\ne0\), and \(c=G/j^2=R(x,y)/j\). Freeze the actual first target root \(a\), and now vary just the second target root \(b\). In the same two vertical gauges as before, the true quotient has numerator witness factor and actual denominator
\[
 N_c(b)=b^2+(a+c)b+a^2+\kappa-ca,\qquad
 B_s(b)=(a-x)R(b,y)-(b-y)R(a,x).
 \tag{1}
\]
The two vertical factors are \(f(a)-f(x)\) and \(f(b)-f(y)\), respectively. The nonzero factor \(j/G\) is source-only.

Discard the at most \(O(n)\) source pairs with \(x=a\) or \(f(x)=f(a)\). Every specified \(c\) has at most \(2n\) physical sources, by the monic quadratic \(R(x,y)=c(x-y)\) in either variable with the other fixed. The discriminant of \(N_c\) is \(c^2+6ac-3a^2-4\kappa\), so multiple roots discard at most two \(c\)'s.

* If \(3a^2+\kappa\ne0\), neither root of \(N_c\) is \(a\). If both roots were canceled by the same source denominator, comparison of the linear coefficients of the monic quadratics gives
  \[
    c=y-a-R(a,x)/(a-x).
  \]
  After inserting \(c=R(x,y)/(x-y)\), this is a nonzero quadratic in \(y\) for each \(x\) with leading coefficient \(2\) up to sign. Thus only \(O(n)\) source pairs are discarded, since at least one numerator root survives the denominator for all others.
* If \(3a^2+\kappa=0\), (1) splits as \(N_c=(b-a)(b+2a+c)\). Keep its moving root \(b=-2a-c\ne a\). For fixed \(x\ne a\), as \(y\) goes to infinity we have \(c=-y-2x+O(y^{-1})\), so \(b=y+2(x-a)+O(y^{-1})\). In \(B_s(b)\) the \(y^2\) leading coefficient is \(3(a-x)\ne0\). Clearing \((x-y)^2\) shows that only boundedly many \(y\)'s have the moving witness canceled at each \(x\). Thus the critical fixed head is covered too.

If the alternate vertical \(f(b)-f(y)\) is used, discard source pairs having a collision between a prospective root \(b\ne a\) of \(N_c\) and that vertical. Fixing the physical \(y\) allows at most three algebraic \(b\)'s; each with \(b\ne a\) fixes \(c=R(a,b)/(a-b)\) and hence at most two \(x\)'s. This costs \(O(n)\) pairs. Therefore each remaining nonprincipal Mellin row has a fixed chosen simple geometric witness \(b_s\ne a\) belonging to its full, physically defined \(\theta\).

For a purely additive row, use the true chord and/or graph voltage
\[
 Z_1=(a-b)(G-f(a)+f(b))/(j-a+b),\quad
 Z_2=(a-x)(G-f(a)+f(b))/(j-a+b).
\]
For fixed nontrivial \((\xi,\eta)\) its possible simple pole at \(b=a-j\) has numerator proportional to
\[
  [\xi j+\eta(a-x)]\,j(a-x)(a+y).
\]
Indeed \(f(a)-f(a-j)-G=3j(a-x)(a+y)\). The pole is genuine after discarding \(O(n)\) source pairs: \(x=a,\ y=-a\), and one nontrivial linear condition \(\xi j+\eta(a-x)=0\). Nonprincipal Mellin rows need not satisfy this extra additive requirement. With arbitrary row-dependent \((\xi_s,\eta_s)\) one must instead assume the pure-additive rows explicitly meet their displayed noncancellation condition; otherwise these exceptions could deliberately be all rows. Any exact fixed source boundary masks in the application must be the usual local bounded-degree cuts in \(b\), not arbitrary center/leaf incidences.

## 2. Bounded interaction relative to the physical root count

On the remaining true physical source inventory join two positions if they are equal, have the same gap, or either row has a multiplicative numerator/denominator/vertical zero at the other's witness. The maximum adjacency count \(d\) is \(O(n)\). For a fixed chosen \(b_s\), the competing \(N_{c'}\) requires one cofactor, the competing alternate vertical requires at most three \(y'\)'s, and the competing denominator is quadratic in \(y'\) with leading coefficient \(a-x'\ne0\) for each fixed \(x'\). For the reverse direction, a fixed competitor has only \(O(1)\) zeros of those factors in \(b\); each \(b\ne a\) fixes the desired witness's cofactor and costs at most \(2n\) source pairs. The primary vertical is independent of \(b\) and nonzero on retained rows. Equal gaps cost at most \(n\) rows.

Thus an isolated position in an ordered \(2k\)-row product gives a surviving tame Mellin witness or a surviving simple wild additive pole. Complete \(b\)-correlations there are \(O_k(\sqrt p)\) by the one-variable mixed Weil bound (e.g. [Cochrane–Pinner, §§1–2](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf)); only \(O_k(1)\) deleted chart points are lost per tuple. Non-isolated tuples can have at most \(k\) connected components. The same spanning-forest count as in the earlier high-moment theorem gives for arbitrary complex source coefficients \(u\)
\[
 \sum_b\left|\sum_s u_s K(s;a,b)\right|^{2k}
 \ll_k
 \sqrt p\,\|u\|_1^{2k}
 +p\sum_{\ell=1}^k d^{2k-\ell}\|u\|_2^{2\ell}\|u\|_\infty^{2k-2\ell}.
 \tag{2}
\]
This is for the good rows. A discarded genuine source row can always be paid by its absolute weight. Unlike the previous raw-plane estimate, the \(\sqrt p\) term suffers **no** first-root exceptional-slice contribution \(O(p)\). This first root is the actual boundary, not a chosen affine parameter.

For \(|u|,|v|\le1\) on true supports of sizes \(N,M\), applying Hölder on the real second-root target support gives
\[
 \frac{\left|\sum_{s,b} u_s v_b K(s;a,b)\right|}{NM}
 \ll_k \frac nN+\sqrt{d/N}\,(p/M)^{1/(2k)}+
                 (\sqrt p/M)^{1/(2k)}.
 \tag{3}
\]
Here the first term restores the \(O(n)\) source exceptions. Formula (2) with Hölder gives the sharper weighted form for actual reciprocal-row envelopes.

## 3. Genuine placement after global exact-code polarization

The two-port recut fixes each physical outer chord globally and separates outer records from center records by their **true** root and row masks. On that recut, for a fixed boundary \(a\), collect each actual \((a,b)\) neighbor's \(1/N_{g(s)}\) into \(v_b\), and each center chord's test vector times \(1/N_{g(r)}\) into \(u_s\). The exact original nonzero \(t\) gives subpower lifts of an oriented physical chord by fixing the complementary exact signed cubic score. Thus (2) controls this single actual unrefined signed port with its true weights and pure local chart flags. The old per-edge random port routing and old \((r,\sigma)\) refined columns need not be treated as independent coefficients: the recut removed them at the positive source, not by altering a signed coefficient after extraction.

There is a power saving on an actual comparable-weight slot if \(N/n\ge p^\epsilon\) and \(M\ge p^{1/2+\epsilon}\), using fixed \(k\) large enough. This can occur on the root-scale prime bank \(p\asymp n\) with a populated fixed boundary and a superlinear center inventory. The original \(p\asymp n^2\) bank only has \(M\le n\) at a raw boundary, so (3) alone does **not** give a saving there. Nor does a pointwise fixed-boundary bound sum the full two-port operator or force an original signed lower. The light-boundary branch and old nonprincipal lower still require distinct arguments.

[Regression](../experiments/check_support_fixed_head_b09_witnesses.js): 177,968 true fixed-head rows, 145,140 retained geometric witnesses including 5,172 critical-head witnesses, and 123,972 checked rational roots in the noncritical case. The proof also handles nonsplit geometric roots; the finite census is not its replacement.
