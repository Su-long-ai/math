# A fixed cofactor conductor: asymmetric quadratic cells and the original eighth moment

**Unrestricted scalar eighth moment OPEN.** On the genuine ordered physical row \((a,b;c,d)\) write \(G=f(a)-f(c)\), \(t=f(a)+f(b)-f(c)-f(d)\), and
\[
 K=12(a-c)(a-d)(b-c)(b-d),\quad
 Q(x,y)=x^2+xy+y^2+\kappa,\quad f(x)=x^3+\kappa x.
\]
The critical shape \(K=G(G-t)B(G)\) gives the exact identity
\[
          B(G)\,Q(a,c)Q(b,d)=-12(a-d)(b-c).                         \tag{1}
\]
This note gives an actual original-weight fixed-conductor price, including singular prime powers, and a separate integer menu bound allowing the polynomial coefficients to depend on the whole opposite quartet. The two scopes are different.

## 1. Any true fixed \(D\): bounded graphs with unequal physical residue pitches

Fix a positive integer \(D\) of polynomial height. For each \(p^e\Vert D\), split its actual congruence \(Q(x,y)\equiv0\pmod{p^e}\) by
\[
 h_x=\min(v_p(2x+y),\lfloor e/2\rfloor),\qquad
 h_y=\min(v_p(x+2y),\lfloor e/2\rfloor).
\]
There are at most \(\prod_{p^e\Vert D}(e+1)^2=L\) joint derivative types. At each type use separately for \(x,y\) their literal residue pitches
\[
              D_x=\prod p^{e-h_x},\qquad D_y=\prod p^{e-h_y}.
\]
Both are \(\ge\sqrt D\). For a type hit, shifting either variable by its pitch preserves the congruence and the type. Indeed the first Taylor difference is divisible by the derivative times the shift and the second by the square of the shift, with valuations at least \(e\); the shifts also have valuations above the truncated derivative thresholds, or preserve the terminal cap.

For each \(x\)-cell of this type at \(p^e\), there are at most two \(y\)-cells (and vice versa), even at \(p=2\) and singular primes. To see it, fix an actual reference \(y_0\) for the chosen capped derivative \(h_y\). Between two roots \(y_0,y\),
\[
                         (y-y_0)(y-y_0+2y_0+x)\equiv0\pmod{p^e}.
\]
At uncapped derivative valuation \(h<e/2\), if the first factor has valuation \(<h\), the total is too small. If its valuation is \(>h\), that factor must be zero modulo \(p^{e-h}\); if its valuation is \(h\), the other factor must be zero modulo \(p^{e-h}\). This gives at most the two displayed residue classes. When the actual valuation exceeds the cap, the same calculation forces one class modulo \(p^{e-h}\); when \(e\) is even and the cap equals \(e/2\), every root agrees modulo \(p^{e/2}\). The argument is about the genuine modular equation and does not assume no singular roots. Taking products gives a bipartite graph of both degrees at most \(2^{\omega(D)}=L\) on the two residue sets, independently for each of the \(L\) types. For each linked pair of cells every actual physical pair in their product is a hit of that type, by the invariance already proved.

## 2. Original positive price when the modulus is globally prelisted

Write \(F=\sum_{x\in A}e(\alpha f(x))\), \(T=\int|F|^8\). If \(D\gg (M/n)^2\), each of the two physical residue alphabets has rescaled interval length \(O(n)\) on its own pitch. The [Hughes–Wooley polynomial moment estimate](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) in its fixed cubic/divisor form gives \(\|F_r\|_8^2\ll L n^{1/4}|A_r|\) for each genuine class \(A_r\), after substituting its integer progression. Its fixed-degree polynomial-height assumptions still hold after this substitution; every nonzero higher coefficient used in the divisor proof has polynomial height. The two pitches may differ and the sign of a physical slot just conjugates its transform.

For a type the actual restricted chord transform is
\[
                    S_D=\sum_{\text{linked }(r,s)}F_r\overline{F_s}.
\]
Hölder and the two bounded residue degrees give
\[
 \|S_D\|_4
     \le \sum_{r,s}\|F_r\|_8\|F_s\|_8
     \ll L n^{1/4}\sum_{r,s}\sqrt{|A_r||A_s|}
     \ll L n^{5/4}.
\]
Absorb the number of types. An original true eight-root stock having this congruence on either of its indicated physical chords has cardinality at most
\[
                            L n^{5/4}T^{3/4}.                     \tag{2}
\]
Indeed integrate the restricted representation of that chord with the six unrestricted physical root sums; the exact scalar signs are unchanged, and take absolute values to get \(\int |S_D||F|^6\). Nonnegative original weights at most one are permitted. A globally fixed list of \(J\) moduli incurs only \(J\) in (2). It does **not** hold as a combined bound with that cost if the list can vary separately for each true \(t\) or source row.

For a fixed nonzero global rational coefficient \(B(G)=F_0/H_0\) in (1), reduced, the one-sign macro chart \(|a|,|b|,|c|,|d|\asymp X\) with \(X\asymp M\asymp n^2\) gives \(|Q(a,c)|,|Q(b,d)|\asymp X^2\), and \(|(a-d)(b-c)|\ll X^2\). Thus \(H_0\gg X^2\). Moreover \(H_0\mid Q(a,c)Q(b,d)\) by coprimality, so one assignment \(D_aD_b=H_0,\ D_a\mid Q(a,c),D_b\mid Q(b,d)\) has \(\max(D_a,D_b)\gg X\). Its menu of all candidate \(D\)'s is prelisted among the divisors of the fixed \(H_0\), hence \(L\). Apply (2). This pays even a fully squarefull denominator and either true singular derivative orientation, whenever the common constant slopes themselves have a globally subpower menu. It is not a small-menu supplier.

## 3. A different, early adaptive polynomial menu

Now allow a nonconstant polynomial \(B(G)=F_0(G)/H_0\) of bounded degree and polynomial-height rational coefficients chosen after the complete actual opposite quartet, at each exact \(t\) separately, still on the same macro chart. Each \(F_0(G)\ne0\) by private \(K\ne0\), and \(|F_0(G)|\ll H_0/X^2\) by (1). For every true target assign
\[
 H_0=D_aD_bD_F,\quad D_a\mid Q(a,c),\quad D_b\mid Q(b,d),\quad D_F\mid F_0(G).
\]
There are only \(L\) such assignments given the exact forecast, since (1) supplies the product divisibility. For a fixed assignment put \(U=\operatorname{lcm}(D_a,D_b)\), \(g=\gcd(D_a,D_b)\), \(d=\max(D_a,D_b)\). The genuine possible target rows are at most
\[
         L \min\bigl(1+X^3/U,\ 1+Ug/X^2,\ 1+X^2/d\bigr).           \tag{3}
\]
For the first term \(D_a\mid G,\ D_b\mid G-t\) and \(G=O(X^3)\), giving one CRT class if any, and each exact \(G\) is followed by the true binary divisor decoder. For the second term \(F_0(G)/D_F\) is an actual integer of absolute size \(O(Ug/X^2)\), and each value gives at most a fixed degree number of \(G\)'s, followed by the same decoder. For the third term, actual values of one of the two positive definite quadratic norms are multiples of \(d\) in an interval of size \(O(X^2)\). Each fixed value gives only \(L\) integer pairs by the quadratic norm divisor bound (identify \(Q(x,y)-\kappa=x^2+xy+y^2\) with the Eisenstein norm), and the exact remaining score reads the other physical chord.

Thus on the part with \(g\le L\), or \(\min(D_a,D_b)\ll X\), this one early polynomial forecast is already \(L\sqrt X\) per exact source, hence \(Ln^5\) on the original octets at \(X\asymp n^2\). For general assignments, balancing \(d^2/X^2\) and \(X^2/d\) only gives \(L X^{2/3}\) per source, not the target. The specific unpaid part involves two large assigned cofactors with a possibly large **shared actual divisor of \(t\)** and no global short modulus menu. Treating their coprimality or nonsingularity as automatic would be incorrect.

The [executable regression](https://github.com/Su-long-ai/math/blob/64ace303bd20244a3dd6d8e632400231b6d66f21/experiments/check_support_fixed_cofactor_asymmetric_pitches.py) checks the exact typed two-sided residue graphs at small mixed and squarefull composite moduli, including the equality between their product cells and actual quadratic hits. A true fixed nonzero eight-root layer checks (1), the denominator assignment and the live degree-one polynomial interpolation. These finite tests do not supply the global or adaptive critical forecasts.
