# A dominant-prime signed mean for two actual ordinary-gap profiles

This proves a signed prime-averaged extraction, not the scalar eighth-moment bound. Its inner label is an **actual re-paired ordinary gap**, not the cofactor difference of the synchronized tag in [the earlier signed bank](cofactor-score-psd-and-signed-banks.md). The two labels must not be identified.

Use integral depression \(f(X)=X^3+kX\) of any fixed integral cubic and actual \(X\) from the resulting affine copy of \(A\subset[1,M]\), \(|A|=n\). An actual oriented chord \(e\) has \(h_e=X-Y\), \(C_e=X^2+XY+Y^2+k\), \(V_e=h_eC_e\). Write \(r_V(v)=\#\{e:V_e=v\}\), \(T=\int |F|^8\). Thus \(r_V(0)=O_P(n)\), \(r_V(v)\ll_{P,\eta}M^\eta\) for \(v\ne0\), and \(\sum_v r_V(v)^2\ll_{P,\eta}M^\eta n^2\).

Count true scalar collisions \(V_1-V_2+V_s-V_4=0\); this ordering is just a fixed pairing of the eight endpoints. Put \(d=V_1-V_2=V_4-V_s\), \(L=h_1\), \(H=h_s\). Work with \(d,L,H\ne0\), omitting zero or repeated endpoint cases when needed. One can also require that each of the two inner chords \(1,2\) is contained in an actual endpoint residue class modulo a fixed integer \(q\). This means \(q\mid d,L\), not \(q\mid H\). The primes \(p\) below are coprime to \(q\).

## 1. Exact fourth-scale squared norm

Let
\[
                     B_d(H)=\sum_{e:\ h_e=H} r_V(d+V_e),
                     \qquad H\ne0 .
\]
Then
\[
                      \sum_{d,H\ne0}B_d(H)^2
                           \ll_{P,\eta}M^\eta n^4.        \tag{1}
\]
To see this expand the square, exposing the two actual outer chords, which give a prescribed difference \(v\) of scores for the two inner chords with the same signed length \(H\). When \(v\ne0\), write the two lower endpoints \(Y,Y+w\). The same-length difference is
\[
                         v=\pm 3H w(2Y+w+H),
\]
so both nonzero \(H,w\) divide \(v\); then \(Y\) is determined. Thus the number of lifts, *over all* \(H\), is divisor-sized. There were at most \(n^4\) choices of outer chords. For \(v=0\), each nonzero-length inner chord has at most two same-length equal-score mates (the cofactor is quadratic in the lower endpoint), and there are \(\sum r_V^2\ll M^\eta n^2\) choices of the equal-score outer chords. This proves (1). Sign reversal of \(d\) is irrelevant.

Define \(U_d(L)\) as the number of actual inner \((1,2)\) with \(h_1=L\), \(V_1-V_2=d\), both \(q\)-matched; define \(B_d(H)\) as above, without a \(q\)-mark. Both have (1), in the first case by domination by \(B_{-d}\); their integer label support is \(O_P(M)\). The ordinary loop does not require a hypothetical \(M^\eta n^4\) estimate for the joint inner cofactor–score collision energy.

## 2. Uniform modular comparisons, even for adaptive permutations

For a profile \(b_d(h)\) on the ordinary gap, reduce its label modulo \(p\). Let \(b_{d,p}\) denote the residue masses. Parseval gives
\[
 \sum_{a\bmod p}|b_{d,p}(a)-b_{d,\mathrm{tot}}/p|^2
   =p^{-1}\sum_{j=1}^{p-1}\left|\sum_h b_d(h)e(jh/p)\right|^2.
\]
For distinct primes \(p\in[P_0,2P_0]\), the nonzero reduced fractions have separation \(\gg P_0^{-2}\). The [Montgomery–Vaughan large sieve, Theorem 1](https://doi.org/10.1112/S0025579300004708), followed by summation over exact integer \(d\), bounds the sum of these variances by
\[
                 \ll_P \frac{M+P_0^2}{P_0}
                         \sum_{d,h}|b_d(h)|^2.             \tag{2}
\]
This has **no additional \(T\) term**. Restricting residues to units and subtracting their own mean can only decrease the variance: their mean is the least-squares minimizer. Likewise extra specified deletions of entire exact \(d\)'s only reduce the sum.

Now let \(J=\sum_{d\ne0,L,H\ne0} U_d(L)B_d(H)\). On each \((p,d)\) with \(p\nmid d\), choose **any** bijection of the units from the outer label to the inner label; these bijections can vary freely and depend on the entire actual profiles. Count only the pairs of units matched by that bijection. The sum \(N\) of these counts over \(p\) and \(d\) satisfies
\[
 N=J\sum_{p\in[P_0,2P_0]}\frac1{p-1}
    +O_P\left(
      \frac{\log(2M)}{P_0\log(2P_0)}J+
      \frac{M+P_0^2}{P_0}
        \sqrt{\sum_{d\ne0,L}U_d(L)^2\,
              \sum_{d\ne0,H:q\mid d} B_d(H)^2}
          \right).                                      \tag{3}
\]
Restrict the prime sum to any specified subset if desired; all comparisons use the same subset. For proof, after centering the unit profiles, the matching matrix is a permutation and has norm one. Cauchy–Schwarz and (2) give the second error. For the principal term the only removals are \(p\mid dLH\). Each true tuple has polynomial-height nonzero \(dLH\), so can lose \(O_P(\log(2M)/\log(2P_0))\) prime labels, each weighted by \(O(1/P_0)\). Also \(U_d\) is zero unless \(q\mid d\), so the outer profile only needs those \(d\)'s. No positivity of a nontrivial angular mode has been assumed.

## 3. A nonzero synchronized tag with a real dominant prime

Choose the permutation \(a\mapsto d/a\bmod p\) on the units. The selected tuples then satisfy
\[
                      pq\mid t=d-h_s h_1.                \tag{4}
\]
For every *fixed exact integer* \(t\), the number of genuine tuples with \(h_s h_1\ne0\) on this mark is \(O_{P,\eta}(M^\eta n^4)\). Fix \(s\) and chord 1. The prescribed integer \(d=t+h_s h_1\) fixes \(V_2,V_4\), hence divisor-many completions when both scores are nonzero. If \(V_2=0\), then \(h_1(C_1-h_s)=t\). For \(t\ne0\) the gap \(h_1\) divides \(t\), and \(C_1\) is fixed thereafter; for \(t=0\) the definite binary norm row \(C_1=h_s\) is divisor-sized. Thus for each \(s\) there are divisor-many such first chords, and in the worst case both zero-score completions cost \(O(n^2)\). Finally if \(V_4=0\) but \(V_2\ne0\), \(h_s(h_1+C_s)=-t\) fixes \(h_1\) from \(s\), giving at most \(n\) first chords, \(O(n)\) zero-score fourth chords, and divisor-many second chords. This includes the exact-zero coefficient needed for the signed mean.

For \(q=1\), \(J=T-O_{P,\eta}(M^\eta n^5)\). Indeed \(d=0\) costs \(O(M^\eta n^4)\), while zero \(L\) or \(H\) has a repeated endpoint and costs \(O(M^\eta n^5)\) by exposing the repeated actual value and applying the trivial shifted sixth moment \(\int|F|^6\ll M^\eta n^4\). Every repeat (not just a matched repeat) has the same fifth-scale cost: expose their common actual value in at most \(n\) ways. The remaining signed six-root equation, balanced or unbalanced, has prescribed scalar score; by Fourier orthogonality its count is at most \(\int|F|^6\ll M^\eta n^4\), since the product of the six factor moduli is \(|F|^6\). Thus (3), the fourth-scale exact-zero removal per prime, and bounded prime labels for each true \(t\ne0\) give
\[
 \sum_{p\sim P_0}\#\{\text{all eight distinct, (4) holds, }t\ne0\}
                  \gg_P T/\log(2P_0)                     \tag{5}
\]
whenever \(M\asymp n^2,\ T\ge n^{5+\delta}\), and \(P_0\asymp n^{1+\kappa}\) with any fixed \(0<\kappa<\delta\). The proof also permits a fixed positive-density subset of the primes in the band.

There is a useful simultaneous inner \(q\)-test for \(q\) in a prime band \(Q_0\asymp n^b,\ b>0\). Fix small \(\eta>0\) relative to the strict margins. For a positive fraction of its primes one has, up to the indicated \(M^\eta\) losses, all of the following:
* The number of nonzero-length \(q\)-matched chords is \(\ll M^\eta n^2/q\).
* The outer sum in (3) is \(\ll M^\eta n^4/q\), since for each exact \(d\ne0\), the prime \(q\) must divide \(d\) and has bounded multiplicity across the band.
* The inner sum in (3) is \(\ll M^\eta n^4/q\). Repeat the proof of (1): for \(v\ne0\) the two companion chords are each \(q\)-matched, including their \(O(n)\) possible zero scores, yielding \(O(M^\eta n^4/q^2)\) when \(q\le n\). For \(v=0\), the shared nonzero-gap chords are \(q\)-matched themselves, giving \(O(M^\eta n^2/q)\) rather than \(n^2\), while the equal-score other two still cost \(O(M^\eta n^2)\).
* The all-repeat mass with at least one of the inner \(q\)-matched gaps nonzero is \(\ll M^\eta n^5/q\). The exact \(t=0\) mass with \(h_1 h_s\ne0\) on the \(q\)-mark is \(\ll M^\eta n^4/q\). These two statements follow by summing over \(q\) and charging only to divisors of one of the true nonzero inner gaps. All typical statements hold simultaneously by Markov with sufficiently large fixed constants. When both inner gaps vanish, the genuine contribution to the untrimmed count is at most \(O(M^\eta n^4)\).

The untrimmed \(q\)-matched mass is
\(\int |F|^4(\sum_{a\bmod q}|F_{A_a}|^2)^2\ge T/q^2\) by Cauchy. The preceding repeat bound controls the initial \(L,H=0\) removal, and \(d=0\) still costs at most \(M^\eta n^4\). It follows that (5) in this case has lower bound \(\gg T/(q^2\log(2P_0))\), as long as \(\kappa+b<\delta\) (and \(0<\delta<1\)). This stricter modular marking does not assume independence between \(p,q\) and the true endpoint set. In particular one really can force (4) with \(pq\) a power larger than \(n\).

## 4. Bounded-degree relation graphs instead of permutations

Write \(S_{\mathcal P}=\sum_{p\sim P_0}1/(p-1)\).
Instead of a permutation, for each \((p,d)\) with \(p\nmid d\)
supply a bipartite graph on the two unit label sets, with maximum
row and column degree at most a fixed \(D_0\). The graph can vary
arbitrarily with \((p,d)\) and with the true data. Let \(e_{p,d}\)
be its edge count. At \(q=1\), the total genuine weighted match
equals the explicitly weighted principal term
\[
 \sum_{p,d:p\nmid d}\frac{e_{p,d}}{(p-1)^2}
             U_{d,p}^{\rm tot}B_{d,p}^{\rm tot}
  +O_{P,D_0,\eta}\left(E+\sqrt{E\,T S_{\mathcal P}}\right),
 \qquad E=M^\eta n^4(M+P_0^2)/P_0 .                    \tag{6}
\]
Here \(U_{d,p}^{\rm tot},B_{d,p}^{\rm tot}\) are *unit* masses.
Indeed the adjacency matrix has norm at most \(D_0\) by the row
and column sum test, so the product of the two centered parts has
bound \(O_{D_0}(E)\) by (1)–(2). A centered–constant cross term
has absolute bound \(O_{D_0}(\|u^\circ\|_2\, b_{\rm tot}/\sqrt p)\)
on an individual \((p,d)\), or with the profiles exchanged,
because the vector of degrees has norm \(O_{D_0}(\sqrt p)\).
Cauchy–Schwarz over \(p,d\) bounds this by
\(O_{D_0}(\sqrt{E\,T S_{\mathcal P}})\): both sums of squared exact total
profiles are at most \(T\) by dropping the gap marks.
In a regular graph both cross terms are zero. For typical
inner \(q\)-matches in §3, one may use \(E/q\) and \(T/q\)
in this error, up to \(M^\eta\) losses, by also restricting the
squared total profiles to exact \(d\ne0,q\mid d\) and using
the same prime-divisor average for their squared totals.
The principal mass is then still of scale \(T S_{\mathcal P}/q^2\) if
\(e_{p,d}\gg p\); a sufficient margin for nonregular graphs
is \(\kappa+2b<\delta\), whereas regular graphs retain
\(\kappa+b<\delta\).

This permits any bounded-degree modular curve with bounded
fibres in both actual labels and \(\gg p\) unit points on every
relevant \((p,d)\). For example on a fixed positive-density band
of primes \(p\equiv2\bmod3\), the unit locus
\[
                     L^3+H^3\equiv d^3\pmod p
\]
is a partial bijection with exactly \(p-2\) edges whenever
\(p\nmid d\); cubing is a bijection over this field. The exact
integer equality with \(L,H,d\ne0\) is impossible by Fermat
for exponent three (also for signed nonzero integers, by moving
any negative term). Thus these genuine modular survivors have
a *nonzero* integer Fermat tag. Repeated endpoints still cost
\(O(M^\eta n^5)\) after prime averaging, charging divisors of that
actual nonzero integer tag (at most polynomial height).
This is an illustration of stronger admissible phase geometry,
not a statement that the Fermat congruence itself is globally rare.

## 5. A dominant ordinary prime after two genuine cofactor phases

Here the residue condition of §3 on individual **endpoints** is
replaced, not inherited. Independently choose primes
\(q_1\asymp n^b\), \(q_2\asymp n^c\), and \(p\asymp n^{1+\kappa}\),
with fixed positive exponents and disjoint prime bands (use
separated comparable intervals if exponents coincide). Define
\[
 R_1=C_1-C_2,\qquad R_2=C_4-C_s,\qquad t=d-h_1h_s.
\]
When \(M\asymp n^2\), \(T\ge n^{5+\delta}\), \(0<\delta<1\), the
condition
\[
                          \kappa+(b+c)/2<\delta             \tag{7}
\]
suffices for the lower bound
\[
 \sum_{q_1,q_2,p}
   \#\{\text{eight distinct};\ d\ne0,\ R_1 R_2 t\ne0;\
                 q_1\mid R_1,\ q_2\mid R_2,\ p\mid t\}
               \gg_{P,b,c,\kappa,\delta}
                      \frac{T}{(\log(2n))^3}.              \tag{8}
\]
The three distinct integer tags in (8) are kept with their true
four chords. In particular one can make the *product of the three
independent prime labels* approach \(n^{1+2\delta}\) from below.
It is **not** a divisor of one common integer tag, and it need not
give any one chord a residue pitch of that size.

To prove this, use the two [positive cofactor grid phases](inert-joint-cofactor-score-rank.md)
on the actual \(G(\alpha,\theta)=\sum_e e(\alpha V_e+\theta C_e)\).
The exact integrated product of \(|G(\alpha,\theta_1)|^2\) and
\(|G(\alpha,\theta_2)|^2\), summed on the \(q_1\)- and \(q_2\)-grids
and divided by \(q_1q_2\), counts \(V_1-V_2=V_4-V_s\) and the
cofactor marks, with the factors signed as indicated. Pointwise
nonnegativity and the grid point \((0,0)\) give \(T/(q_1q_2)\).
The exact \(d=0\) branch costs at most \(M^\eta n^4\).
If \(R_1=0\) and \(d\ne0\), their common cofactor \(C\) divides
\(d\) and each exact \(C\) has divisor-many actual lifts by its
definite norm row. Expose the other two true chords at cost
\(n^4\); this handles the branch globally at \(M^\eta n^4\).
The same argument handles \(R_2=0\).

Now fix \(q_1\), restricting the exact inner profile \(U_d(L)\)
only to \(q_1\mid R_1\ne0\) and \(h_1=L\ne0\). In the expansion
of its squared norm, every contribution consists of two true
inner pairs-of-chords with the same \(d,L\). Such a contribution
has \(O(1)\) choices of \(q_1\) in its polynomial-sized prime
band because it must divide the first genuine nonzero \(R_1\).
Thus the sum of the exact L² squared norms over \(q_1\)'s is
\(\ll M^\eta n^4\) by (1), and a positive fraction has the
bound \(M^\eta n^4/q_1\), after absorbing logs.
Apply exactly the same argument to the exact outer gap \(H\)
profile at \(q_2\mid R_2\ne0\); it gains \(1/q_2\).
These are separate ordinary profiles with label support \(O(M)\).
Their product still counts the desired two-mark exact table.

The repeated-root count before the \(p\)-test is \(O(M^\eta n^5)\)
globally before either cofactor mark. With both marked cofactor
differences nonzero, any true tuple from this repeated part has
only \(O(1)\) choices of \((q_1,q_2)\). Accordingly the repeated
part at a typical pair costs \(O(M^\eta n^5/(q_1q_2))\).
This also handles \(h_1=0\) or \(h_s=0\) in the initial positive
mass. By §3 the unrestricted true exact \(t=0\) part with
\(h_1h_s\ne0\) costs \(O(M^\eta n^4)\); the identical prime-label
argument makes its cost \(O(M^\eta n^4/(q_1q_2))\) at a typical
pair. Markov, with large fixed constants, makes both statements
hold for a fixed positive proportion of pairs in the Cartesian
product of the good L² bands. This pruning neither assumes
independence of actual residues nor makes a new moment hypothesis.

For one such fixed pair use the centered-permutation argument of
§2 at \(p\), with these two restricted actual profiles instead.
Its L² error is \(O(M^\eta P_0 n^4/\sqrt{q_1q_2})\)
at \(P_0\asymp n^{1+\kappa}\). The principal term is at least a
constant times \(T/(q_1q_2\log(2P_0))\) by the positive starting
mass, as \(b+c<2\delta<1+\delta\) and exact-zero-cofactor cases
were only fourth scale. Unit deletion is still \(O(J/P_0)\) by
the bound on the labels of \(dLH\).
The L² error is negligible precisely with the strict margin (7)
and sufficiently small \(M^\eta\). The exact \(t=0\) subtraction
over the \(p\) band and the repeated-root subtraction with \(t\ne0\)
now cost at most
\(O(M^\eta P_0 n^4/(q_1q_2)+M^\eta n^5/(q_1q_2))\), respectively,
so they are negligible as well. This proves the per-good-pair
bound \(T/(q_1q_2\log(2P_0))\) up to constants. Summing a positive
proportion of pairs in the two prime bands proves (8).
All inequalities remain valid with the full [public predicate](exact-cubic-cut-and-complement.md)
in (8). After summing the three prime labels, each tuple with
all three exact tags nonzero carries only boundedly many such
triples of primes, and all other predicate-excluded exact
tuples cost \(O(M^\eta n^5)\) globally. That is negligible at
the summed extraction scale. No unweighted bound on the surviving
generic three-label configurations is claimed.

## 6. What remains

[Exact finite regression](../experiments/actual_gap_profile_checks.py) compares the genuine four-chord counts with both centered modular decompositions, including noninjective depressed cubics. It is an identity check, not evidence for an asymptotic bound.

The statistic \(d-h_s h_1\) couples two short ordinary profiles, unlike the synchronized cofactor statistic \(d-h_s(C_1-C_2)\). The latter already has the outer bound (1)–(2), but using a cofactor profile for the inner part only yields a known exact squared norm of order \(M^\eta n^5\). An exact joint inner bound at the fourth scale would suffice for that signed lower at \(q=1\), because modular off-diagonal in its residue variance can be charged to at most boundedly many prime divisors of the difference of two exact cofactors, with total score mass at most \(T\). It would not by itself bound the extracted survivor count.

The ordinary-gap signed result above has no such internal variance deficit, but (4) is a congruence and not an exact vanishing statement; a nonzero tag can have height \(M^3\). The per-exact-tag fourth-scale upper does not control all true survivors. A uniform bound for those survivors, or a proof that the surviving tags lie in a sufficiently short adaptive list, is still needed. The independent three-prime extraction of §5 retains more true arithmetic but needs an upper using the compatibility between all three nonzero tags, not the product of their heights. This note proves neither the unrestricted scalar eighth moment nor the pointwise fixed cubic-level bound.
