# A bounded reverse residue decoder for the original four recuts

**Receiver, not a physical-lift or scalar bound.** The [forward three/four-recut receiver](https://github.com/Su-long-ai/math/blob/b3cdaa6783f193bb0c5cedcd06c0eaf52621df75/notes/support-native-recut-bilinear-residue-decoder.md) fixes the first physical shore. This note bounds the field-valued fibre in the **other** direction: fix the complete target shore, the measured prime and the same four forecasts, leaving all first-shore roots unknown. After a globally paid \(M^{o(1)}n^5\) exact deletion and bounded accidental prime deletions per surviving pair, the literal four-forecast native graph has bounded degree **in both directions**. This strengthens the same genuine bilateral unary masks. It does not lift a small prime through physical height and does not give the fifth-power global price of its names.

## 1. Reverse elimination and an infinity test

Work in characteristic \(>3\), with \(f(X)=X^3+\kappa X\) fixed. The source variables \(x,y,u,v\) have real signs \(+,-,-,+\), respectively. Its two primary recuts have
\[
 j_1=x-y,\ k_1=u-v,\quad j_2=x-u,\ k_2=y-v,\quad
                     d=j_1-k_1=j_2-k_2.
\]
The upper scores \(g_i\) in those recuts are \(f(x)-f(x-j_i)\), and the upper scores in their reflections are \(t-g_i\), where \(t\) is the prescribed same exact level. Write the fixed target moment triple \((r,s,g)\), \(Z=rs\), and set for each type
\[
       U_i=(r-j_i)(s-k_i),\qquad V_i=(r+k_i)(s+j_i),\qquad
       C_i=Z-j_i k_i.
\]
The actual native observations \(h_i,h_{i+2}\) obey
\[
 h_i U_i=(g-g_i) C_i,\quad
 h_{i+2} V_i=(g-t+g_i) C_i.                                    \tag{1}
\]
All four \(h_i\) and each relevant \(U_i,V_i,C_i\) are units. Use also the original physical live source conditions \(j_1j_2(j_1-j_2)\ne0\) and target \(rs(r+s)(r-s)\ne0\). Sum (1) within a type and put \(k_i=j_i-d\). The equation for \(j_i\) is
\[
 -A_i j_i^2+\big(A_i d+\mu_i(r+s)\big)j_i+
        (2g-t-h_i-h_{i+2})Z+(h_{i+2}s-h_i r)d=0,               \tag{2}
\]
where
\[
            A_i=2g-t+h_i+h_{i+2},\qquad \mu_i=h_i-h_{i+2}.
\]
If \(A_i=\mu_i=0\) the pair is on the exceptional chart listed below; otherwise (2) is quadratic, or is linear with a nonzero coefficient of \(j_i\). For any fixed \(d\) there are then at most four \((j_1,j_2)\) candidates. Knowing these gives \(k_1,k_2\), and (1) reads \(g_i\). Finally the exact **raw** upper cubics give
\[
   x=\frac{(j_1^2-j_2^2)-g_1/j_1+g_2/j_2}{3(j_1-j_2)},         \tag{3}
\]
then \(y,u,v\) follow. This identity does not independently vary the two upper-score shifts.

If the live native source fibre has a positive-dimensional component, \(d\) is nonconstant by (2)–(3). On a dominating curve in it, take a place where \(d\) has a pole. For a quadratic type \(A_i\ne0\), the two possible leading branches at \(d=\infty\) are \(j_i\sim d\) with \(k_i\) bounded, or \(j_i\) bounded with \(k_i\sim-d\). This follows directly from (2); its asymptotic roots are simple after dividing by \(d^2\). Their bounded gap limits are, respectively,
\[
                   \frac{h_i s-h_{i+2}r}{A_i},
             \qquad \frac{h_i r-h_{i+2}s}{A_i}.                 \tag{4}
\]
For a linear type \(A_i=0,\mu_i\ne0\), \(j_i\) is affine in \(d\); it either has one bounded gap or both gaps unbounded.

A type with one nonzero limiting bounded gap and one unbounded gap has bounded source scores. In fact in the corresponding observation in (1) the ratio \(C_i/U_i\) or \(C_i/V_i\) has a finite nonzero limit or a pole, never a zero: its numerator grows like the unbounded gap times the nonzero bounded limit, and one of the denominator factors has that same growth while the other remains bounded. The prescribed nonzero \(h_i\) is finite. The score of the bounded gap is consequently bounded. Its two actual raw roots are then bounded, since a nonzero limiting bounded gap between unbounded roots would have cubic difference with leading term three times that gap times the square of the common leading root, a pole. Separately, a type with *both* gaps unbounded has both scores bounded, because both its quotient factors tend to \(-1\).

This gives an explicit finite list of necessary alternatives for a pole of \(d\):
* If both types are quadratic, their two bounded edges share one actual root by the recut matchings. Thus they make a three-root bounded-difference cluster. If either bounded gap had nonzero limit, that pair and then all three roots of the cluster would actually be bounded. The fourth root cannot be the sole unbounded one at fixed scalar \(t\). Therefore both bounded gaps tend to zero, and (4) forces \(h_{i+2}/h_i\in\{r/s,s/r\}\) for both \(i\).
* If precisely one type is linear, the bounded gap of the quadratic type must tend to zero. If the linear type also has a bounded edge, the same cluster argument applies. If both linear-type gaps are unbounded, their scores are bounded. A nonzero quadratic-type bounded gap would bound its two roots, one in each of the linear-type pairs. Bounded score against a bounded endpoint then bounds the remaining endpoint in each such pair, contradiction. Thus \(A_i=0\) on one type and \(h_{j+2}/h_j\in\{r/s,s/r\}\) on the other.
* Two linear types give \(A_1=A_2=0\).

This is a valuation argument on the actual raw-root curve, not merely on formal independent \(g_i\)'s.

## 2. All the exceptional equations cost \(M^{o(1)}n^5\) on the originals

In paying a removal, fix the actual first shore \(E\) and use its four **real rational observations** \(H_i=H(E_i,F)\), before choosing random forecast integers. Require actual source \(p_1,p_2\ne0,\ p_1\ne p_2,\ j_i+k_i\ne0\) and all four source scores \(g_1,g_2,t-g_1,t-g_2\) distinct. Their zero/equality loci are explicit nonzero polynomials in four input roots, hence \(O(n^3)\) sources and \(O(Ln^5)\) pairs, using the genuine \(Ln^2\) complementary level bound. The signed difference \(j_1-j_2=u-y\) and target raw gates are handled in the same way. Each surviving exact factor has polynomial height and eliminates only \(O(1)\) primes of a polynomial bank.

Put \(R_i=C_i/U_i,\ R_i'=C_i/V_i\) as rational functions of the two true target gaps. On the exact chart,
\[
       H_i=(g-g_i)R_i,\qquad H_{i+2}=(g-(t-g_i))R_i'.
\]
For fixed \(E\), a ratio test \(H_{i+2}/H_i=r/s\) or \(s/r\) solves for a rational function of \(r,s\) for \(g\). There is no free \(g\) when the corresponding coefficient vanishes on the live chart, because \(g_i\ne t-g_i\) and the denominator/numerator factors \(R_i,R_i'\) are nonzero. As \(r\to\infty\) with \(s\) generic fixed, the two choices give the **respective distinct limits** \(g_i,\ t-g_i\). This follows since \(R_i,R_i'\) have finite nonzero limits \(s/(s-k_i),s/(s+j_i)\), while \(r/s\) diverges and \(s/r\to0\).

The test \(A_i=2g-t+H_i+H_{i+2}=0\) gives
\[
      g=\frac{t+g_i R_i+(t-g_i)R_i'}{2+R_i+R_i'}.              \tag{5}
\]
If its coefficient of \(g\) and its constant term both vanish, then \(R_i=R_i'=-1\) by distinctness of \(g_i,t-g_i\), forcing \(U_i=V_i\). Their difference is a nonzero scalar multiple of \(r+s\) (the scalar is \(j_i+k_i\)), excluded. Thus (5) also leaves no whole \(g\)-fibre. In the \(r\to\infty\) limit its exact formula is
\[
       g-t/2=\frac{(g_i-t/2)(j_i+k_i)s}{4s^2+3ds-2p_i}.        \tag{6}
\]
In particular this tends to \(0\) as \(s\to\infty\), unlike the two distinct score limits of the opposite ratio formula. For the two \(A_i=0\) tests, (6) gives unequal rational functions: both numerators are nonzero constants times \(s\), both denominators have the same leading and linear coefficients, and their nonzero constants differ by \(p_1\ne p_2\).

It follows that each of the necessary pairs of equations in §1 restricts \((r,s)\) to a proper algebraic curve and then fixes \(g\) on the live chart. Two ratio tests use the four distinct score limits, one ratio and one \(A_i\) use the \(t/2\) second limit, and both \(A_i\) use the distinct denominators in (6). The omitted degeneracy \(A_i=\mu_i=0\) separately forces \(d(s-r)=4rs\) by (2), a proper target gap curve, and (5) again reads \(g\).

Thus these loci for **every fixed actual source** have uniformly bounded degree, dimension at most one, in the actual target triples. The original target lift has bounded degree and bounded fibres there by the true two midpoint squares (or use the exact nonzero scored-chord divisor receiver at a fixed exposed raw coordinate). A nonconstant physical root on each irreducible lift ranges over the \(n\) true roots with bounded Bézout intersections, hence \(O(Ln)\) actual partners per source. This is \(O(Ln^5)\) original pairs. On every surviving exact pair, accidental modular satisfaction of each forbidden joint test requires a prime divisor of a nonzero polynomial-height numerator. Exclude these \(O(1)\) bank primes per pair whenever making the fresh mark. This does not insert a pair-dependent sign into earlier Fourier sums.

For the actual **reverse unary mask** at measured \(q\), its fixed \(F,h\) can check the target-only conditions of §1 and the nondegenerate (2) chart, and ask for a live native source witness with \(j_1-j_2\) a unit. This is still a mask on the fixed single shore, prime and forecast, not on the unseen real partner. The actual marked pairs survive at all remaining usable primes. The pole proof then leaves no positive-dimensional live source fibre, so a bounded-degree Bézout estimate gives \(O(1)\) native source tuples for **every** such forecast. The already proved forward finiteness gives the stated two-direction graph receiver. A prime of size \(n^\sigma\), \(\sigma\) small, does not generally distinguish actual integers or pay their old weights.

## 3. Optional sharper generic degree-one certificate

The reverse degree is actually one generically; this sharper statement is **not** used to pay any exact bad set in §§1–2. The [exact fixture regression](../experiments/support-reverse-four-recut-decoder.js) gives a reproducible certificate. For clarity, write
\[
  F_i=g C_i-h_iU_i,\quad L_i=j_i C_i,\quad
  D=3(j_1-j_2)L_1L_2,\quad
  N=(j_1^2-j_2^2)L_1L_2-F_1L_2+F_2L_1 .
\]
Then \(x=N/D\). In the finite free degree-four algebra over the defect parameter \(d\) cut out by the two monic quadratic equations (2), let \(P_1,P_t\) be the cleared equations for \(f(x)-f(x-j_1)=g_1\) and
\(g_1-f(x-j_2)+f(x-j_2-k_1)=t\). Take the five exact norm polynomials \(N_\ell(d)=\operatorname{Norm}(P_1+\ell P_t)\), \(\ell=0,1,2,3,4\). Any true source gives a common zero.

At generic \(d=\infty\), the two branches per type are the \(+\) branch \(j_i=d+O(1)\) and the \(-\) branch \(j_i=O(1)\). On the four joint branches \(++,+-,-+,--\), \(D\) has pole degree at most \(4,4,4,2\) and \(N\) at most \(5,5,5,2\). This is by the displayed formulas: \(C_i,F_i\) grow at most \(d\), \(L_i\) at most \(d^2\) on \(+\) and \(d\) on \(-\), and \(j_1^2-j_2^2\) grows at most \(d\) in \(++\) (leading squares cancel), \(d^2\) in a mixed branch, and is bounded in \(--\). Substitution into the two cleared polynomial equations bounds the branch degrees of \(P_1+\ell P_t\) by \(12,12,12,8\). Consequently each norm has degree at most \(44\), and the norm of \(P_1\) itself at most \(40\) (the \(--,-+\) bounds sharpen to \(5,11\)). The reduction \(p=1009\) of the real fixture
\[
 E=(19,21;6,14),\quad F=(97,45;99,53),\quad t=126,\quad\kappa=0
\]
has \(h=(718,816,839,487)\). The leading coefficient of \(N_1\) in degree 44 is 63, and the polynomial gcd of all five norms has degree five. This gives the generic upper bound five on the gcd degree: keep the degree-44 leading coefficient nonzero, use the quotient by its monic form, and use the nonzero multiplication-matrix rank minor from the specialization. No passage from a small specialized *saturated* degree to a generic one is presumed here.

There is a universal degree-four artifact in this unsaturated gcd: on \(C_1=0\), \(D=0\), and both cleared equations vanish at each of the two \(j_2\) roots. The equation for \(j_1\) there is \(-h_1s(j_1-r)^2+h_3r(j_1+s)^2=0\), giving two nonzero \(j_1\) and generically distinct values \(d=j_1-Z/j_1\). The roots of each type are simple there generically (or use the explicit noncollision gates in the fixture); thus each resulting \(d\) is a norm zero of multiplicity at least two. At the fixture these two artifact values are \(205,477\), distinct from the actual \(d=6\). The generic **remaining** common factor has degree at most one and contains the actual defect, so the latter is rational in the four observations and fixed target. At \(d=6\bmod1009\) the four quadratic branch combinations leave only the genuine raw source; the three other choices give nonzero discrepancies to \(P_1,P_t\) (the regression lists these). The alternatives are rational expressions in the actual source branch and the known sums of the two roots of each quadratic, and their nonzero conditions persist generically. This establishes generic birationality on the live chart. For pure cubes any generic nonzero level follows by homogeneity over the algebraic closure. For a fixed other \(\kappa\), scaling the given real fixture by a common parameter preserves the equality of the two levels (their ordinary defects are both \(6\)); after normalization its effective coefficient is \(\kappa\) divided by the parameter squared. The pure certificate is its leading specialization, giving a generic certificate for that fixed cubic as well. Neither the degree-one upgrade nor its polynomial exceptions are needed for the all-good-pair \(O(1)\) receiver.