# Growing physical lift examples for paid small packets

**Unrestricted \(E_8\) remains open.** These are two different negative examples about deterministic receivers. At critical height the five **rooted-wedge** inputs of the [early resultant price](https://github.com/Su-long-ai/math/blob/6bac8e7531ee8622c6466b1e464b568d1eaa86cc/notes/support-complementary-early-resultant-wedge-price.md) can leave \(\asymp n/q\) real tails. At polynomial height \(n^3\), five fixed **original** inputs can leave \(\asymp n/q\) real rows even with the [two actual recuts](https://github.com/Su-long-ai/math/blob/c8f880e15b174d17ab558ee0b1c15c2d02ae8eb8/notes/support-same-paid-prime-two-native-raw-recuts.md). They have ordinary cold dictionaries and honest valuation-one packets. Neither is a scalar excess example or an upper on the number of such examples in a supercritical stock.

Use \(f(x)=x^3\), notation \((a,b;c,d)\) for \(s=a^3-b^3-c^3+d^3\), and \(N=kH-hK\) in the natural first recut. For any fixed \(0<\beta<1\) we construct growing dictionaries with \(q\asymp n^\beta\).

## 1. At critical height, five known wedge roots leave \(n/q\) actual tails

Set
\[
 F_y=(3,y;6,4),\qquad F'_y=(40,y;45,30),\qquad E_y=(8y,9y;5,6y).
\]
All have the same real score \(s=-125-y^3\), as follows from \(3^3-6^3+4^3=40^3-45^3+30^3=-125\) and \(8^3-9^3+6^3=-1\). For large \(y\) both original pairs \(E_y,F_y\) and \(E_y,F'_y\) are physically eight-private. The two right rows have the same actual tail \(y\); the five wedge inputs \((6,4,3,40,45)\) are constant and read the sixth triangle root 30. The rooted wedge polynomial and two abscissa numerators are
\[
 \begin{split}
  P(y)&=N(F'_y)-N(F_y)=13y^2+4793y-146790,\\
  N_F(y)&=2y^2+82y-210,\qquad
  N_E(y)=25y+1115y^2-1266y^3 .
 \end{split}
\]
The regression checks that \(P\) is coprime to \(s,N_E,N_F,N_E\pm s,N_F\pm s,N_E-N_F\), and to the branch calibrator tests at \(0,\pm1\). This makes the following growing construction unconditional rather than a search assumption.

Take a root \(\alpha\) of \(P\) in a bounded-degree number field and adjoin the two square roots of \(X^3-X\) for \(X=N_E(\alpha)/s(\alpha),N_F(\alpha)/s(\alpha)\). Infinitely many rational primes admit a degree-one place of this fixed field. An elementary way to get what is needed here is to choose a primitive integral generator and use Schur's argument for infinitely many prime divisors of its nonconstant minimal polynomial: if the prime list were finite, shift the polynomial to have nonzero constant \(c\), and evaluate at multiples of \(c\) times the product of the list; after division by \(c\) the values are \(1\) modulo every listed prime and are arbitrarily large. Outside the fixed denominators needed to express \(\alpha\), the radicals, and the nonvanishing tests, a root of that integer polynomial modulo \(q\) gives the required reduction. No uniform estimate in a moving field is needed.

At such \(q\), let \(r\) be the actual reduction of \(\alpha\). There are two distinct simple complementary native roots of \(K_t(E_r,F_r)\) in \(t\); they are also the roots for \(E_r,F'_r\). Choose two common integer calibrations \(t_1,t_2\) lifting these distinct residues. To require both exact valuations one, write \(y=r+qz,\ t_i=\bar t_i+q b_i\) modulo \(q^2\). Each digit \(K_{t_i}/q\) for the two pairs is an affine function of \(z,b_i\), with unit coefficient in \(b_i\). Choose \(b_i\) avoiding any constant-zero cases (at most two restrictions per \(i\)); then all \(z\) outside at most four residues give valuation one for both genuine pairs. Lifts of \(t_2\) by multiples of \(q^2\) keep all of these assertions, and can ensure the exact \(\operatorname{Res}_y(P,\Phi)\ne0\): for each of the two algebraic roots of \(P\), \(\Phi(s(y),N_F(y))\) is nonzero as a polynomial of degree at most two in \(t_2\) once \(t_1\notin\{0,\pm1\}\) is fixed (by symmetry it is the genuine nonzero quadratic or linear Kummer polynomial). A fixed extra finite choice suffices.

Now take \(n=\lfloor q^{1/\beta}\rfloor\), and \(100<y<n/10,\ y\equiv r\bmod q\). Discard \(O(n/q^2+1)\) values for the valuation conditions and boundedly many exact zeros; \(\Phi(s(y),N_I(y))\) for \(I=E,F,F'\) is nonzero as a polynomial in \(y\) since each ratio is nonconstant. All remaining \(y\) are actual wedge completions at the **same** \(q\), fixed five rooted inputs, and fixed global calibrations; the opposing true row \(E_y\) is physically present but depends on \(y\). Put their raw roots into \(A\) and fill to size \(n\) in a disjoint interval of length \(n^2\) above them. The inserted roots use only a fixed number of residue classes with \(O(n/q)\) roots each. One can fill uniformly so every class remains cold \(O(n/q)\) and \(|A-A|\gg n^2\): a random \(\asymp n\)-set in that interval gives the first by the hypergeometric Chernoff bound and \(O(n^2)\) ordinary additive energy with positive probability by its elementary quadruple expectation, hence the second by Cauchy. Thus the true raw \(J_q\) loss can be attained locally even at \(M\asymp n^2\) and with large ordinary difference set. The two-recut wedge need not hold in this first example.

## 2. General polynomial height: fixed original four roots and fixed fifth raw root

Take the original opposing quartet \(E=(3,25;50,52)\) and
\[
 F_t=(2,\,6t^3-1;\,6t^2,\,1+6t^3).
\]
Their true common score is 10, since \((1+6t^3)^3-(6t^3-1)^3-(6t^2)^3=2\). These are eight-private for \(t\ge3\). The fixed original five raw inputs are the four entries of \(E\) and the actual head 2. At base \(t=3\), the two actual \(N\)'s are \((3226710,4088060)\) for \(F_t\), and \((170270,145770)\) for \(E\). All nonzero and distinct-curvature gates of the two-recut receiver hold away from finitely many primes; for example \(q=293\) has native complementary first-cut roots \(30,246\) and second-cut root \(39\).

Choose \(q\to\infty\) among primes admitting the required ordinate reductions for these four fixed abscissae, by the same fixed-number-field argument. Use one global triple of calibrated integers at the base \(t\bmod q\). The same unit derivative argument on \(t=3+qz\), and independent lifts of the three calibrations modulo \(q^2\), gives exact valuation one in both first-cut roots and the second-cut test outside at most three top-digit residues. With \(n=\lfloor q^{1/\beta}\rfloor\), let \(t<n/10,\ t\equiv3\bmod q\). The real different \(t\)'s supply \(\asymp n/q\) completions of **one and the same** original five-root prefix, with the same actual two-recut calibrated \(q\). As before include all actual roots and pad to a cold \(n\)-set, now at height \(M\asymp n^3\). The changing three coordinates occur in fixed native classes and are all genuine positive integer roots. This is not a critical-height two-recut example, and the first construction does not fix a whole opposing quartet.

## 3. An optional truly distinct overheight ordinary label on those same completions

For the first family and the second family respectively, the actual ordinary difference \(d=\ell_E-\ell_F\) is \(6(y-1)\) and \(6(t^2-4)\), injective in the retained parameter. Take a disjoint polynomial prime window \([n^G,n^{G+\gamma}]\) above the whole physical height, with fixed \(G>3\) of ample slack and fixed \(\gamma>0\). Choose a power of two \(a\gg n^{4(G+\gamma)}\), and sample the one global \(0<j<a\) uniformly. For each true fixed \(d\), the number of actual primes \(p\) in this bank with \(v_p(a d+j)=1\) has expected value \(\asymp1\), by the reciprocal prime sum. Its second moment is \(O(1)\) by the full residue sample mod \(p^2p'^2\) for distinct primes. Thus a fixed positive probability supplies a prime to each genuine completion and Fubini fixes one \(j\) covering a fixed proportion. Each such p names **at most one** of these d's, since \(p\) exceeds their entire real diameter and is coprime to \(a\). This attaches genuinely different names to the completions without changing the already fixed q and calibration data.

This optional construction uses a deliberately much larger denominator \(a\) than the tuned ordinary Fejér supplier; it does **not** assert the same prime-window distribution in that source. The two small-packet examples work without it. Together they rule out an unconditional subpower *local lift menu* from just the displayed predicates; they do not refute a genuinely global pricing theorem restricted to hypothetical excess.

[Regression](../experiments/check_support_paid_packet_growing_raw_lifts.py) verifies the actual formulas, nonzero resultant, and finite repeated val-one lifts for both families. It also checks a single exact fractional shift with several truly distinct above-height ordinary labels on each family.
