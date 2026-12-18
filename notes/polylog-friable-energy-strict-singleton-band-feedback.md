# A strict four-word receiver for the entire singleton prime band

18 December 2026 UTC. **A sufficient estimate on the same actual
old library, not a proof of that estimate or of S01.** This
is a positive alternative to the cubic projection in the
[random-order increment](polylog-friable-energy-private-mellin-random-order.md).
Its remaining divisor weight counts only an excess supported
on actual nontrivial four-root words, with the prime-label
diagonal removed separately.

## 1. Remove the two genuine additive diagonals

Freeze \(y\le C(\log V)^{3/2}\) and \(2/3<\lambda<3/4\);
write \(L=\log V\). Fix an actual old squarefree palette
\({\cal B}\), and let \(A=A_{\cal B}(H)\) be its stock at
the true height \(H\). Put \(N=|A|\), \(r(h)=r_{A-A}(h)\),
and
\[
 Q(A)=E(A)-(2N^2-N)
      =\sum_{h\ne0}r(h)(r(h)-1).                              \tag{1}
\]
This is the standard ordered **strict** four-word count:
remove the zero \(h\) term \(N^2\), then the identical
witnesses at nonzero \(h\), numbering \(N^2-N\).
It is nonnegative and monotone under inclusion. Consequently,
for \(e_A(h)=(r(h)-1)_+\) at \(h\ne0\),
\[
 \sum_{h\ne0}e_A(h)^2\le Q(A),\qquad
 \sum_s(r_{A+A}(s)-2)_+^2\le Q(A).
\]
For the second assertion work at an actual \(s\). The
trivial word count is \(2r_{A+A}(s)-1_{\{s/2\in A\}}\),
so the local nontrivial count is nonnegative and dominates
the square of the indicated positive excess. In particular
a sum row of size one is an actual repeated-root pair,
not a negative term.

Let \(J'\subset [P,2P]\) be the actual missing primes in
the current receiving band, with \(m=|J'|\).
For the one occupied slot of the exact increment, collect
all marked values \(pa\), with \(a\in A_{\cal B}(H/p)\).
Positively enlarge this set at this **same** old palette to
\[
 A_0=A_{\cal B}(H/P),\quad N_0=|A_0|,\qquad
 U=\bigcup_{p\in J'}pA_0,\quad N_U=mN_0.
\]
The union is disjoint because distinct marked primes are absent
from \({\cal B}\). An enlarged value can exceed \(H\);
this is only a positive upper bound on the original increment,
not a change of its inventory or of its conditional arrival law.
For one specified occupied slot, the pointwise count \(S\)
summed over the band is therefore bounded by
\[
 \begin{split}
 S&\le 2NN_U+\{Q(A)E(U,A)\}^{1/2}\\
  &\le 2NN_U+
     \{Q(A)(NN_U+N_U^2)\}^{1/2}
       +Q(A)^{3/4}E(U)^{1/4}.                               \tag{2}
 \end{split}
\]
Here \(E(U,A)=\sum_h r_{U-U}(h)r_{A-A}(h)\) is also the
square norm of the actual sum coefficients for \(U+A\).
The first inequality uses the **same physical sum**, subtracting
the baseline two there before Cauchy. For the second, the
literal zero difference is \(NN_U\); off zero use \(r(h)\le
1+e_A(h)\) and \(\sum_{h\ne0}r_{U-U}(h)\le N_U^2\).

## 2. The strictly nontrivial missing-prime ledger

For each actual \(h\ne0\) put
\(d_{J'}(h)=\#\{p\in J':p\mid h\}\), and set
\[
 B_P(A_0;J')=\sum_{h\ne0}d_{J'}(h)e_{A_0}(h)^2.
\]
The **pointwise** marked energy in (2) satisfies
\[
 E(U)\ll m^4 N_0^2 + m^3 Q(A_0) + m^3 B_P(A_0;J').          \tag{3}
\]
To see this, Cauchy on the sum of the actual \(m\) Fourier
polynomials \(F_{A_0}(p\theta)\) bounds \(E(U)\) by \(m^2\)
times the sum over \(p,q\in J'\) of their mixed energies.
The zero difference costs \(m^2N_0^2\) **before** this factor
\(m^2\). For \(p=q\) the nonzero differences give
\(m\sum_{h\ne0}r_{A_0-A_0}(h)^2\), not a native
\(p\)-divisor condition; this pays \(m^3Q(A_0)\) and a
trivial term. For \(p\ne q\) orthogonality of the real
dilations gives the genuine common quotient \(j\ne0\)
with the two differences \(qj,pj\). Thus
\[
 \sum_{p\ne q}\sum_{j\ne0}r_0(qj)r_0(pj)
  \le m\sum_{h\ne0}d_{J'}(h)r_0(h)^2,\qquad r_0=r_{A_0-A_0}.
\]
Use \(r_0^2\le2\mathbf1_{\{r_0>0\}}+2e_{A_0}^2\),
and \(d_{J'}\le m\) on the first term. There are at most
\(N_0^2\) nonzero occupied differences. This proves (3).
In particular the literal weight \(d_{J'}\), without a
synthetic \(+1\), belongs only to the **distinct** prime branch.
Also \(e_{A_0}(h)^2\le r_0(h)(r_0(h)-1)\) word by word
in the row variable: an isolated difference is not charged.

Write \({\cal Q}_{\cal B}\) and \({\cal D}_{\cal B}\) for
the integrals of \(Q(A)\) and \(N(H)^2\) respectively,
against \(H^{-\lambda}dH/H\) on \([1,V]\), and define
\[
 {\cal T}_{P,{\cal B},J'}=
      \int_1^{V/P}B_P(A_{\cal B}(z);J')z^{-\lambda}\frac{dz}{z}.
\]
An empty interval contributes zero. Substituting (3) into (2)
and using Hölder in the original height gives the final
band upper bound, up to constant factors,
\[
 \begin{split}
 \int_1^V S H^{-\lambda}\frac{dH}{H}\ll{}&
    mP^{-\lambda/2}{\cal D}_{\cal B}
   +(mP^{-\lambda/2}+m^2P^{-\lambda})^{1/2}
                       ({\cal Q}_{\cal B}{\cal D}_{\cal B})^{1/2}\\
 &+mP^{-\lambda/4}{\cal Q}_{\cal B}^{3/4}{\cal D}_{\cal B}^{1/4}
   +m^{3/4}P^{-\lambda/4}{\cal Q}_{\cal B}\\
 &+m^{3/4}P^{-\lambda/4}
             {\cal Q}_{\cal B}^{3/4}{\cal T}_{P,{\cal B},J'}^{1/4}.
                                                               \tag{4}
 \end{split}
\]
In particular \(z=H/P\) supplies the exact \(P^{-\lambda}\)
with upper endpoint \(V/P\) for the shortened \(Q\), \(N^2\)
and \(B_P\) integrals before taking their fourth or square roots.
The physical prime cutoff and both old inventories are unchanged
by the height substitution.

## 3. What would close the cutoff recurrence

The diagonal terms of (4) are payably **additive**, even when
the old strict count vanishes. Choose fixed
\(\tfrac32(1-\lambda/2)<\kappa_d<1\) and a positive
deterministic \(D_*=e^{L^{\kappa_d}}\), enlarging it by a
constant if needed. Rankin at any sufficiently close
\(\sigma<\lambda/2\) with \(\sigma>1/3\) gives
\({\cal D}_{\cal B}/D_*\ll L^{-A}\) for any fixed \(A\),
uniformly in the actual palette, for large \(L\).
Indeed \(2\sigma<\lambda\) makes the height integral finite
and the frozen Euler log is \(O(L^{\frac32(1-\sigma)})\),
with exponent strictly below \(\kappa_d\).
Normalize by the actual \(X_{\cal B}={\cal Q}_{\cal B}+D_*\).
After division by \(X_{\cal B}\), all explicit diagonal terms
in (4) become arbitrarily small inverse powers of \(L\)
times the indicated powers of \(m\) and \(P^{-\lambda/4}\).
They are summable over the actual bands. In particular the
\(m^4N_0^2\) term in (3) has no unpaid relative contribution,
despite its larger prime power. The equal-mark strict term
in (4) pays by itself: its top \(L\)-exponent is
\((9-3\lambda)/8<1\). The old multi-slot increments still
cost \(O(p^{-\lambda/2})\) in the normalized ledger
(every actual such increment is bounded by the old total
Mellin norm times this factor, up to a constant).
Their total is \(o(L)\).

For definiteness, a sufficient remaining assertion, uniform
in the true receiving palettes of the high bands, is
\[
 {\cal T}_{P,{\cal B},J'}\ \ll\
       L^{(3\lambda-1)/2-\varepsilon}\,X_{\cal B}             \tag{5}
\]
for a fixed \(\varepsilon>0\). To check the random denominator,
condition on each **actual** palette at time \(t\).
Divide (4) by its own \(X_{\cal B}\) first; only then take
the random-order expectation. Equivalently sum
\(\log(X_{{\cal B}\cup\{p\}}/X_{\cal B})\) using
\(\log(1+x)\le x\) for these true positive strict increments.
The terminal palette, hence its log, is deterministic.
The hazard for a still-missing receiving prime is
\(dt/(1-t)\). If \(N_P\) is the full count of receiving
primes in the band, the expectation of the actual
\(m^a\) for \(a=1/2,3/4,1\) is at most
\(((1-t)N_P)^a\), so these integrals converge.
No ratio of expectations replaces this relative log ledger.

With (5), the hard term contributes per band at most
\[
 P^{-\lambda/4}N_P^{3/4}
       L^{((3\lambda-1)/2-\varepsilon)/4}.
\]
At \(P\asymp L^{3/2}\) this has exponent
\(1-\varepsilon/4\) in \(L\) before the prime-count logarithm.
At lower \(P\le L^{b_0}\), where \(b_0<3/(3-\lambda)\)
is fixed, the literal bound \(d_{J'}(h)\ll L/\log P\)
already pays by the old band exponent. Summing the bands
would then give \(X_{\rm final}=e^{o(L)}\) and, by the
positive \(H\)-integral with \(V=2T\) and the same frozen
\(y\), the desired fixed exponent below \(3/4\).

The near-\(3/4\) threshold in (5) is \(L^{5/8-\varepsilon}\),
but it is now needed only on the genuine strict four-word
excess at the actual shorter height. A bound for the total
first pair mass with a rich smooth divisor of \(h\), as in
an application of the [HMS unit progression bound](https://arxiv.org/html/2612.05935v1#S2.SS3),
does not bound this weighted thick-row moment. The required
correlation with strict row multiplicity and the full frozen
old palette is still unproved.
