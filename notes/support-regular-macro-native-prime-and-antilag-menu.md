# A regular macroscopic pure-cube prefix still has linearly many native primes and anti-lags

**Unrestricted eighth moment OPEN.** This strengthens the [first fixed-five prime-name countermodel](support-fixed-five-original-native-prime-menu.md): its short-gap/short-root features are no longer present. On one actual pure-cube palette, a complete fixed opposite quartet and one fixed true target head have \((1-o(1))m\) physical competitors, with different **sole** native \(p\)'s in the prescribed dyadic bank and different anti-lags \(d=|t|/p\). All eight roots and every raw gap on each octet are macroscopic; the pairwise raw/critical gcds can be made \(n^\epsilon\)-small, and **all sixteen** actual cross cofactors have mutually private full prime-power packets much larger than the raw height. The displayed fixed-head orientation of the anti-lag receiver is good as well. This is still a local projection counterexample, not hypothetical global excess, a same-\(p\) thick bank, or a counterexample to an argument permitted to select some *other* early prefix.

## 1. Two exact scale families with the same scalar

The homogenized [Werebrusov identity, recorded in Beck–Pine–Tarrant–Yarbrough Jensen §2](https://www.ams.org/mcom/2007-76-259/S0025-5718-07-01947-3/S0025-5718-07-01947-3.pdf#page=2), in the positive-root mixed-sign convention, is
\[
 (6u^3+s^3)^3-(6u^3-s^3)^3-(6su^2)^3=2s^9 .
\tag{1}
\]
The homogenization in (1), rather than multiplying the three integers by a common growing raw factor, is what permits simultaneous raw separation and small gcds.

For an integer base \(B\) set \(P_1=23B+1,\ P_2=20B+1\) and
\[
 y_1=P_1^3 P_2^3+P_1^6-P_2^6,\qquad
 y_2=P_1^3 P_2^3-P_1^6+P_2^6.
\]
Then \(y_1^3+2P_2^{18}=y_2^3+2P_1^{18}\): expand the cubic difference, or use the Pythagorean triple with half-sum and half-difference of \(P_1^3,P_2^3\). The common value is \(C>0\). Define the source \((x,y;X,Y)\) and variable target \((z,w;Z,W)\) by
\[
\begin{split}
  &x=y_2,\quad y=6v^3-P_1^6,\quad X=6P_1^2v^2,\quad Y=6v^3+P_1^6,\qquad v=2P_1^2+1,\\
  &z=y_1,\quad w=6u^3-P_2^6,\quad Z=6P_2^2u^2,\quad W=6u^3+P_2^6,\qquad
                        4P_2^2\le u\le (41/10)P_2^2 .
\end{split}
\tag{2}
\]
Using \(s=P_i^2\) in (1), both directed levels \(x^3-y^3-X^3+Y^3\) and \(z^3-w^3-Z^3+W^3\) are exactly \(C\). The same complete physical source and the same true target head \(z\) serve every \(u\).

Every root in any constructed octet, and every difference between two different roots of that octet, has absolute size \(\asymp P_2^6\). This is pointwise within the actual record, not a global claim that the full palette is sparse in every small interval. To verify it, divide by \(P_2^6\), use \(P_1/P_2\to 23/20\), and order the constant-scale coordinates: \(y_2,y_1,X,y,Y\) approach separated positive values in intervals \((0.20,0.22),(2.8,2.9),(55,56),(108,110),(113,114)\); \(Z/P_2^6=6(u/P_2^2)^2\in[96,101]\), and \(w,W\) exceed \(383P_2^6\) up to endpoints with their exact gap \(2P_2^6\). Thus there is no short-root or relative small-gap issue, including between the two largest moving coordinates.

## 2. Common old calibration and unique real late primes

Write \(G=x^3-y^3,\ D=X^3-Y^3\), so \(C=G-D\). The physical lag is
\[
             t(u)=G-z^3+(6u^3-P_2^6)^3.
\tag{3}
\]
It is positive and strictly increasing in the \(u\)-range for large \(B\). At an inert \(p>3\), \(p\mid t(u)\) specifies exactly one \(u\bmod p\), by two uses of the permutation \(v\mapsto v^3\) on the residue field. This applies equally to a prescribed inert old prime.

The following are checked by the exact Euclidean computations in [the experiment](../experiments/check_regular_macro_native_prime_and_antilag_menu.py).

* There are 15 fixed coprimalities in \(\mathbb Q[B]\): each pair among the five fixed roots, and each of those roots against \(P_2\).
* In \(\mathbb Q(B)[u]\), (3) is coprime to 78 guard polynomials. These include all raw coordinates and their signed pairwise comparisons, the genuine \(C,G,D\), \(u,P_2\), and all factors of the original unreversed \(H',I\) and the four two-shore radial flags. The notation is literally \((j,r,k,s)=(x-y,X-Y,z-w,Z-W)\), \(I=C(j-r)ks(k-s)(jk-rs)\), and
\[
 H'=(x^3-X^3-z^3+Z^3)\,
       \frac{(x-z)(y-w)-(X-Z)(Y-W)}
       {(x-z-X+Z)(y-w-Y+W)} .
\]
In particular \(t'(u)=54u^2(6u^3-P_2^6)^2\) is a unit at the good ordinary root.
* For each of all sixteen physical cross edges \((i,j)\) of the combined octet, its true cofactor \(Q_{ij}=l_i^2+l_il_j+l_j^2\) is coprime to the competing score gaps, its own raw gap, and the raw endpoint factors in the appropriate one-variable field. For the six entirely fixed edges these are computations in \(B\) against the other fixed competitors and additionally \(P_2\). For every moving edge they are computations in \(u\) over \(\mathbb Q(B)\) against **all 27** other actual score gaps. There are 378 cofactor gcd checks. The physical positive slots are \(x,Y,w,Z\); the negative slots are \(y,X,z,W\).

For the generic \(u\)-computations it suffices to use the exact specialization \(B=1\). The divided lag has unit leading coefficient at that point, and each moving cofactor has a leading coefficient nonzero there: its highest moving slots enter the positive definite quadratic form with one or two nonzero real leading coefficients. A nonconstant common factor can be made monic over the fraction field; because the first tested polynomial is monic after a unit division in the local integrally closed ring at \(B=1\), its monic factors have coefficients in that ring. Monic division of the second polynomial then preserves the common factor on specialization. This justifies the certificate even if a competitor's leading coefficient changes at specialization.

Let \(P_{\rm bank}\asymp m^{1+\beta}\), \(0<\beta<1\), and optionally choose a squarefree \(Q_0\le m^{a_0}\) supported on good inert primes of the \(B=1\) specialization, not in the large bank. Choose one \(B\asymp m^{b_0}\) with \(b_0>a_0+4\), \(B\equiv1\bmod Q_0\) and the extra small-prime congruences in §3. Exclude finitely many \(B\)'s making an evaluated resultant zero. The product of the true evaluated resultants and small bad constants has polynomial height. Hence there are only \(O(1)\) bad prime names in the chosen large dyad. The prime number theorem in the fixed progression \(2\bmod3\) supplies \(m\) such good distinct \(p_i\in[P_{\rm bank},2P_{\rm bank}]\), chosen **before** the target integers.

Choose \(u_i\) independently and uniformly among the actual \(u\)'s in the interval (2) in its prescribed class modulo \(Q_0p_i\), found by the cubic inversions. These progressions have lengths \(N_i\gg m^2+P_{\rm bank}\) in the progression index. At a prime in the dyad other than \(p_i\), each residue of \(u_i\) has probability \(O(1/p)\); basic interval rounding suffices. Thus the expected fraction of \(i\)'s with any extra prime from the dyad dividing the nonzero (3) is \(O(1/\log P_{\rm bank})\), by the degree-nine root bound. The expected fraction with \(p_i^2\mid t(u_i)\) is \(O(1/P_{\rm bank})\) by the simple derivative and the same interval rounding. Every surviving old \(p_i\) is therefore its row's **sole actual bank divisor**, with depth one.

The same conditional single-residue bound at \(p_i\) shows that its eight true roots are signed-isolated against the full tentative palette except on \(O(m^2/P_{\rm bank})=o(m)\) expected indices. Indeed for each extra moving coordinate in another row the chance of matching one of the eight fixed \(i\)-residues up to sign is \(O(1/P_{\rm bank})\), by bounded degree and excluding \(p_i\mid P_2\). Comparisons with the fixed roots are already among the true unit guards. Since the good primes are inert, signed-raw isolation is also signed-score isolation. These bounds compare actual equal integers as well as nontrivial aliases. All surviving moving coordinates are distinct across the retained rows.

Finally the same positive quotients \(d_i=|t(u_i)|/p_i\) can be required to be pairwise different: conditional on the integer \(d_i\) and on \(p_j\), \(d_j=d_i\) imposes \(t(u_j)=p_jd_i\), which has at most one exact \(u_j\) in the interval. The expected number of spoiled pairs is \(O(m^2/\min N_i)=o(m)\). This argument prices the actual antillag, not just the known part of a CRT label. Modulo the common \(Q_0\), all coordinates of each of the two literal rows are fixed. Therefore any one old mixed phase \(e_{Q_0}(\xi H')\chi_{Q_0}(I)\), including one fully nonprincipal on both axes, is constant on these true edges. No extra phase lower at an individual \(p_i\) is inferred.

## 3. Full private packets and regular integer gcds on that same sample

For each of the sixteen edges retain only primes of \(Q_{ij}\) outside the support of \(6l_i l_j(l_i-l_j)\) and the other 27 actual score gaps. Keep their **entire** valuations. The retained conductors are pairwise coprime, all own derivatives are units, and an inert assigned divisor from §2 cannot contaminate one of the cofactors or score gaps, by the signed-root and nonzero gates and the cube permutation.

We give the uniform valuation averaging for simultaneous retention. For the six fixed cofactors, any contamination from fixed competitor polynomials or \(P_2\) is supported on a fixed finite resultant set. Protect these primes, and all primes \(\ell\le S_m\) for a slowly growing \(S_m\) (e.g. \((\log m)^{1/4}\)), by taking \(B\equiv1\) to precision exceeding the maximum valuation of each fixed \(Q_{ij}(1)\) there. This costs modulus \(m^{o(1)}\): the extra high exponents beyond one are supported on a fixed product of positive constants. It is compatible with \(B\equiv1\bmod Q_0\). On these primes the total lost log mass is bounded. Outside them and the primes of \(P_2\), every moving competing score gap is a nonzero bounded-degree polynomial modulo \(\ell\) (leading term a unit, degree nine or six). A prime in the fixed cofactor is therefore contaminated with probability \(O(1/\ell+1/N_i)\), weighted by its full fixed valuation. Expected loss is \(o(\log m)\).

For each moving cofactor, any potentially forbidden prime belongs to a known set supported on a nonzero evaluated resultant of polynomial height, and fixed nonzero values of the same height. For primes dividing the sampling step \(Q_0p_i\), no physical score gap vanishes already, and no cofactor is divisible there under the verified inert/raw gates. For any other prime \(\ell\) use the \(\ell\)-adic content \(b_\ell=\min_j v_\ell(\operatorname{coeff}_j Q_{ij})\). These contents are absolutely bounded and zero outside a fixed finite set. For a moving degree-six cofactor the leading coefficient is a fixed nonzero integer. The sole other form is \(R^2+6P_2^2R u^2+36P_2^4u^4\) with a fixed raw root \(R\) on its opposite endpoint; here \(\gcd(R,P_2)\) is absolutely bounded by the fixed resultant just checked. Thus this cofactor too has the claimed content bound, without requiring its variable leading coefficient be a unit at all primes.

Factor over the \(\ell\)-adic algebraic closure. For integer \(u\), nonintegral roots contribute a constant valuation, and its sum with the leading valuation is \(b_\ell\) by the Gauss norm. A value divisible by \(\ell^{a}\) for \(a>b_\ell\) therefore falls in one of at most degree-many classes of pitch \(\ell^{\lceil(a-b_\ell)/\deg\rceil}\), using the proximity to an integral algebraic root. The interval count in the sampling progression is \(O(\ell^{-\lceil(a-b_\ell)/\deg\rceil}+1/N_i)\). Summing valuations up to polynomial height over the resultant-prime support gives expected total log loss \(o(\log m)\): the large primes gain a denominator \(S_m^{1/\deg}-1\) times the logarithmic height bound, the small primes cost \(O(S_m)\) plus bounded content, and the rounding costs \(O(\log^2m/N_i)\). This prices **full** prime powers; it is not a squarefree argument.

The fixed pairwise raw gcds are bounded. For any fixed-versus-moving raw gcd, apply the same valuation count to the polynomials \(6u^3\pm P_2^6\) and \(u^2\) against the fixed integer root; the fact that \(\gcd(R,P_2)\) is uniformly bounded handles the extra factor in \(6P_2^2u^2\). Two moving roots can share primes only in \(6P_2\): this is direct for \(6u^3\pm P_2^6\), and a prime dividing \(u\) in the third root cannot hit either of the first two unless it divides \(P_2\) or a fixed small constant. The same averaging on \(P_2\)-supported prime powers therefore controls them. On pure cubes this also bounds the pairwise critical gcds using \(F'(x)=3x^2\). Moreover
\[
     \gcd(w,d_i)\mid \gcd(w,G-z^3);
\]
the constant \(G-z^3\) is nonzero on the present macro boxes, so averaging the polynomial \(w\) on its fixed prime support pays this gcd too. Hence the early fixed-head orientation is a good anti-lag direction, not a bad-valuation exception to that receiver.

By Markov and the finitely many simultaneous tests, for every fixed \(\epsilon>0\) all the required gcd and supported-part losses are at most \(m^\epsilon\) (adjust the exponent by a constant for the critical powers) on \(m-o(m)\) rows, while preserving all the native gates and distinct names of §2. Since all cofactors are \(\asymp P_2^{12}\), their sixteen surviving absolute packets are \(\gg P_2^{12}m^{-\epsilon}\), far beyond the raw range \(M\asymp P_2^6\). The same physical palette has \(n=3m+5-o(m)\), \(M=n^{O(1)}\), not the critical \(M\asymp n^2\).

For this one genuine early five-root prefix, even with any old \(Q_0\) data and fixed mixed phase, a menu of \(J\) exact old primes or exact \(d\)'s catches at most \(J\) of these comparable-weight octets. However a different choice of five roots could see one of the moving entries and immediately read the parameter; no obstruction to an adaptive change of prefix or a global counting method is asserted.

**Finite exact regression.** 15 fixed raw gcd checks, 78 native-lag gcd checks, 378 cofactor gcd checks; 20 regular actual rows with 20 different sole bank primes and 20 distinct anti-lags from 24 attempted names. \(Q_0=239\), old \((H',I)=(167,85)\), maximum \(\gcd(w,d)\) on those rows 27, and the smallest of all their \(16\)-packet values is \(>10^{90}\), against maximum raw height \(<10^{53}\). The tests verify actual polynomial and integer data; the asymptotic assertion uses the prior averaging and actual prime count.
