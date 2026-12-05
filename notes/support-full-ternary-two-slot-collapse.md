# Full actual ternary levels need not have two-dimensional native residue dispersion

**Status.** Critical-height actual integer obstruction to a *per-level* two-slot folded collision bound on the true \(3+5\) split. It does not construct a fixed-power scalar excess and does not test a three-root roster with supercritical weight from many genuine five-root prefixes.

The [common-bank three-slot supplier](https://github.com/Su-long-ai/math/blob/a373492b9f8a70d73b8b76f77c65088e3c92dc70/notes/original-common-bank-primes-three-slot-rosters.md) genuinely supplies many common \(q\)'s and fixes an over-height bank, but does not price the successful reference indices. One would like to improve the unary roughly \(q^{-1}\) raw-residue fold to \(q^{-2+o(1)}\) for two true slots of the missing triple. The latter is false for an arbitrary actual **full** ternary level, even at \(M\asymp n^2\), with a fixed positive five-root prefix and exact nonzero original \(t\). Thus any such improvement requires global positive \(R_SU_S\) information or a justified exclusion of the low-dimensional chart; it cannot be assumed solely from \(R_S\) being large enough, or derived solely from the target’s exact cubic subtotal.

## 1. Actual positive signed triples and one genuine old prefix

Take \(6\mid m\), \(m\equiv1\bmod101\), \(h=m^4\), and select the integer \(w\)'s in \([.51m,.53m]\) congruent to \(1\bmod101\). Use the reflected part of the [Mahler parametrization, equation (2′)](https://carmamaths.org/resources/mahler/docs/040.pdf):
\[
 X_w=9w^4,\qquad C_w=9mw^3-h,\qquad Z_w=3m^3w-9w^4,\qquad
 X_w^3-C_w^3+Z_w^3=h^3=:S .
\]
All three moving roots are positive and strictly monotone on the chosen interval (the third decreases). Divided by \(h\), their ranges are contained respectively in \((.608,.711),(.193,.341),(.879,.922)\), so they do not overlap. There are \(\Theta(m)\) physical triples, all mutually private at exact roots.

For \(w_0=m/2\), the analogous three values are \(9h/16,h/8,15h/16\). Put \(L_0=h/72\), and use \(1^3+12^3=9^3+10^3\). Take the genuine fixed known record and tail
\[
 E=(9h/16,L_0,12L_0,15h/16),\qquad b=10L_0,
\]
and the sampled record \(F(w)=(X_w,b,C_w,Z_w)\). The true pure-cubic score difference in both records is \(t=S-b^3\ne0\), with the original \(+,-,-,+\) convention. All five fixed roots are disjoint from the three moving ranges and from each other, so this is a single actual private prefix at fixed \(t\), not an auxiliary sign graph. The three missing roots are \(+,-,+\), just as in the tail-known physical split.

## 2. Critical-height padding without adding a single padded root to the full exact level

Form \(A\) from all these moving roots, the five fixed roots and \(m^2\) further distinct positive integers congruent to \(0\bmod101\), for instance the first \(m^2\) such integers above \(3h\). This gives \(n\asymp m^2,\ M\asymp h\asymp n^2\). No padding number contributes to the exact \(+,-,+\) triple level \(S\). Indeed, modulo 101 the eight active root types have cube values
\[
                  22,\ 7,\ 87,\ 4,\ 61,\ 65,\ 26,\ 97 ,
\]
by \(m,w\equiv1\bmod101\). None is \(\pm1\), no ordered difference of two is \(1\), and no pair sum is \(1\) (even allowing repeated values). Since \(S\equiv1\bmod101\), inserting at least one zero-type padded root leaves a contradiction in this finite list of sign tests.

Consequently the **whole actual distinct-root triple roster at this exact \(S\)** is on just \(O(m)\) available roots, not on all \(m^2\) padded roots. Its size is \(O(Lm)\), \(L=M^{o(1)}\), by choosing one coordinate and applying the usual nonzero binary cubic sum/difference divisor theorem. The fixed private Mahler subroster has \(\Theta(m)\) members of this full roster and hence has at least subpower fraction of its physical weight. No artificial repeated-root tuples are included.

## 3. Exact folded collision at small primes

Take any prime \(q\nmid 3\cdot101\cdot m\) small enough that the selected \(w\) interval contains at least \(2q\) terms. The two genuine residues \(X_w\bmod q,C_w\bmod q\) give both \(w^4\bmod q,w^3\bmod q\), hence \(w\bmod q\) (zero separate, otherwise take the ratio). Every one of the \(q\) residue parameters occurs, since the selected integer \(w\)'s run over a progression of step 101. The entire triple image of the Mahler subroster has exactly \(q\) cells. Its genuine uniform native collision probability is \(1/q+O(q/\#\{w\}^2)\); any other two-slot cut still has at most \(q\) cells and collision probability at least \(1/q\). Each separate raw residue marginal is \(\ll1/q\) here by the fixed degree of the relevant one-variable polynomial.

On the full \(S\) roster, restricting both samples to the true Mahler subroster gives two-slot and three-slot native collisions at least \(q^{-1}M^{-o(1)}\), by the fraction estimate of §2. Thus any uniform full-level bound \(Lq^{-2+\epsilon}\) with \(\epsilon<1\) fails in the power-scale range \(q=n^\beta\), \(0<\beta<1/2\). This does not conflict with the order-uniform CP \(3+5\) theorem: this example provides no supercritical true five-root width \(U_S\), and it is an explicit bounded-degree parametric chart. It identifies a mandatory global/shape-weight issue, not a new terminal case of the main proof.

[Exact checks](../experiments/support-full-ternary-two-slot-collapse.py) verify the genuine sign/score orientation, finite padding exclusion, and actual per-cell folded weights for several small prime fields.
