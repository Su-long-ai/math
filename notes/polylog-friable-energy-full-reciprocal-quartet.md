# Full reciprocal quartet: a below-target off-equality variance

2026-12-15 UTC · **A verified separation of true equality
mass from an auxiliary oscillatory error, not an energy upper.**

Work with four independent actual stocks of squarefree
\(y\)-smooth roots on four fixed disjoint prime palettes,
\(y=(\log T)^{3/2}\). The signed physical roots lie in a
common dyadic height \((T/2,T]\). For clarity write them
\(a,d,b,c\) and start with no fixed scalar labels.
Put
\[
      H=a+d-b-c,\qquad P=abcd,\qquad \Omega=H/P .
\]
Keep all independent tuples, including the true
equalities, with actual weights at most one. This is
not the earlier two-color crossed stock or a signal
conditioned on already having \(H=0\).

## 1. Exact rational collision bound

On a nonzero word write \(\Omega=A/L\) reduced and
\(g=P/L=(P,H)\). In particular \(g\ll T\).
The fixed disjoint prime palettes determine from \(L\)
its four actual factors \(L_i\) in the respective roots;
write the true root \(L_i x_i\).
Their short residual product is \(\prod_i x_i=g\).
Freeze the two smallest \(x_i\)'s; their product is at
most \(g^{1/2}\). The number of choices of these two actual
smooth values is \(T^{o(1)}g^{1/6}\), by counting their
smooth product and its divisor split. For \(g\) of
subpolynomial height the same statement is a subpower
upper. This uses the uniform Rankin cutoff exponent
on polynomial heights.

After relabeling for those two choices,
put \(U=A x_1x_2\) and let \(S_0\) be their actual
signed contribution to \(H\). Write \(l_3,l_4\)
for the signed \(L_3,L_4\). The other two satisfy
\[
           (U x_3-l_4)(U x_4-l_3)
                          =U S_0+l_3l_4.                       \tag{1}
\]
The right side is nonzero on actual solutions: if
\(U x_3=l_4\) for example, then
\(H=U x_3x_4=l_4x_4\) and the other three actual signed
dyadic roots sum to zero, impossible on \((T/2,T]\).
The other case is identical. The polynomial-height
divisor bound on (1) therefore gives \(T^{o(1)}\)
last completions. In any \(g\)-height bin, a given
actual nonzero \(\Omega\) has multiplicity
\(\ll T^{o(1)}g^{1/6}\).

There is a useful arithmetic tail in the same real
variable \(g\). Since the four roots are pairwise
coprime, a word with \(g\ge G\) has at least one
genuine \(g_i=(a_i,H)\ge G^{1/4}\), \(g_i\mid a_i\).
Fix the other three actual roots. Then \(g_i\) divides
their nonzero true signed sum, so there are only
\(T^{o(1)}\) possible actual divisor labels. The
remaining root, a smooth multiple of that label,
has at most \(T^{1/3+o(1)}G^{-1/12}\) choices.
Consequently the \(g\asymp G\) inventory is
\(\ll T^{4/3+o(1)}G^{-1/12}\).
Multiply it by the exact multiplicity upper, sum the
subpower bins using Cauchy to include cross-bin
collisions, and obtain
\[
  \sum_{\omega\ne0}
       \left(\sum_{\substack{\text{true words}\\\Omega=\omega}}
                    w\right)^2
                        \ll T^{17/12+o(1)}.                     \tag{2}
\]
The exponent is \(4/3+1/12\), not a generic sum-product
estimate on synthesized residues.

Subpower fixed scalar labels can be included by writing
physical roots \(c_i a_i\) with the \(a_i\) still on
disjoint palettes, using \(P=\prod_i a_i\) and the
actual signed dyadic \(H=\sum\epsilon_i c_i a_i\).
In (1) replace the linear coefficients by
\(\epsilon_i c_i L_i\); the three-root nonzero
condition still refers to the original physical
dyadic roots. Heights in all numerator and denominator
bounds change by subpowers. This does not assume
a general shared-palette factorization.

## 2. A density-one trace estimator with the exact main mass

For an ordinary prime \(p>y\) define
\[
              K_p(t)=\sum_w w\,e_p(t\Omega_w).
\]
If \(p>T^{1+o(1)}\) exceeds the actual shift height, its
complete \(t\)-mean is **exactly** the original true
equalities \(E_{\rm priv}\): there is no zero congruence
of a literal nonzero \(H\). The complete variance of
\(K_p-E_{\rm priv}\) counts collisions of the actual
nonzero rational addresses modulo \(p\).
For different rational addresses, the difference
has a nonzero numerator of polynomial height. It
can be divisible by only \(O(1)\) primes of any
fixed polynomial bank. Hence for a typical prime
\(p\asymp P>T^{1+o(1)}\),
\[
       \mathbb E_t|K_p(t)-E_{\rm priv}|^2
          \ll T^{17/12+o(1)}+T^{8/3+o(1)}/P.                  \tag{3}
\]
For \(P>T^{7/6+\epsilon}\) the RMS is strictly
below \(T^{3/4}\); for \(P>T^{5/4+\epsilon}\) it is
\(T^{17/24+o(1)}\). Markov's inequality yields
the corresponding density-one actual \(t\)-estimate
with a small extra exponent. This supplies an
original-energy signed carrier without a word-adaptive
numerator or a made-up diagonal.

There is a fixed numerator version at a larger ordinary
scale. Assume squarefree residual roots on the four
palettes as before, and hold \(t=1\).
For two unequal actual \(\Omega,\Omega'\) their difference
is \(O(T^{-3+o(1)})\), so its reduced denominator is
\(\ge T^{3-o(1)}\), and its squarefree support has
height at most \(T^{8+o(1)}\).
On integer denominators \(n\asymp R\) with units as
usual, reciprocity changes the difference phase
to a smooth reciprocal phase in \(n\), up to a
negligible real factor. Complete intervals mod its
reduced denominator by additive Fourier and Weil
(Kloosterman), removing the extra smooth coprimality
conditions by a subpower number of divisors. The mean
term is bounded by the inverse totient of the reduced
denominator, and the incomplete error is
\(O(T^{4+o(1)}/R)\). Thus at \(R>T^{21/4+\epsilon}\)
the contribution of all unequal real phases to the
variance is at most the scale in (2).
One may then restrict this **nonnegative squared
error** to ordinary primes using their density;
all unit guards there hold. No exponential sum
over primes was invoked for this step.
At each such prime the physical zero terms are
exactly \(E_{\rm priv}\), so fixed literal \(t=1\)
recovers it up to \(T^{17/24+\epsilon}\) on a
density-one prime bank.

## 3. Exact transform and the unresolved independent upper

The phase has a genuine four-slot involutive-chart
description. If \(p\equiv2\bmod3\) the multiplicative
map \(y_i=a_i/\prod_j a_j\) is a bijection on all unit
four-tuples: its product is \((\prod_j a_j)^{-3}\).
In these variables \(\Omega=\sum_i\epsilon_i y_i\).
The exact complete unit kernel has value 1 for
every \(t\ne0\) in the unsigned uniform stock over
all units (each one-dimensional complete unit
sum is \(-1\)). This is transparent only after
the same global shear; it does not predict the
signed smooth restricted stock. For a partial example
put \(x=1/a,y=1/b,z=1/c,w=1/d\). The phase is
\((xy)(z-w)+(y-x)zw\). Fully summing only \(w\)
gives
\[
  e_p(t xyz)\,[p\,{\bf1}_{(y-x)z=xy}-1].
\]
On the actual true dyadic first three roots at a
sufficiently large \(p\), the Schur coincidence
would be \(c=a-b\), impossible by the common
dyadic interval. The remaining nonprincipal
completion does not reduce to an independent
uniform fourth slot.

So far the complete pair-pair operator costs
\(p\) times the true pair \(\ell^2\) capacities;
this is too expensive at the ordinary scales in
(3). The original target would follow from a
genuinely independent \(<T^{3/4-\delta}\) upper
for \(K_p(t)\) on a preselected frequency bank
denser than the exceptional set in (3). The
[ordinary absolute reciprocal receiver](polylog-friable-energy-ordinary-absolute-reciprocal.md)
acts on a different rank-two smooth-denominator
carrier: its hypotheses do not cover the true
equality term \(\Omega=0\) here. Applying it after
dropping that term merely reproduces an error
estimate, not an upper on \(E_{\rm priv}\).

## 4. All fixed moments below the critical noise exponent

The rational noise in (2) has more than a second
moment. Let \(m\) be any fixed even integer (the
following signed relation count works for any fixed
\(m\)). Each summand is a nonzero real address
\(A_i/L_i\) from a genuine independent word. Bin its
removed gcd \(g_i\) at \(T^{\gamma_i}\) and put
\(\Gamma=\sum_i\gamma_i\).
A fixed denominator \(L_i\) costs only
\(T^{\gamma_i/4+o(1)}\) actual lifts, without fixing
its numerator: choose the three smallest missing
smooth factors \(x_j\), whose product is at most
\(g_i^{3/4}\). The largest \(x_j\) divides \(H_i\)
but also divides its own fixed-coefficient root.
It must therefore divide the nonzero three-root
signed sum of the other actual slots. A divisor
choice completes the largest. If both \(A_i,L_i\)
are fixed, §1 gives the stronger \(g_i^{1/6}\)
multiplicity.

In a true signed zero relation of these addresses
every union prime of the squarefree denominators
occurs in at least two summands. Their union
product therefore has height at most
\(T^{2m-\Gamma/2+o(1)}\).
Enumerate the genuine smooth union and allocate
each prime to its actual subset of the fixed \(m\)
denominators; only a subpower allocation factor
is paid. Counting the lifts per denominator gives
exponent \(2m/3+\Gamma/12\).
Alternatively enumerate all reduced numerators at
cost \(T^{m-\Gamma+o(1)}\), and use the rational
lift bound \(T^{\Gamma/6+o(1)}\). This gives
\(5m/3-\Gamma\). Their maximum of the minimum is
attained at \(\Gamma=12m/13\), yielding
\[
 \#\{\text{actual signed zero relations of }m
       \text{ nonzero addresses}\}\ll T^{29m/39+o(1)}.           \tag{5}
\]
It includes degenerate relations and keeps the
original weights (bounded by one).
The exponent per term is \(29/39=3/4-1/156\).
Ordinary prime averaging adds only the usual
\(T^{4m/3+o(1)}/P\) nonzero alias cost to a typical
prime's \(t\)-moment. Choose the fixed prime exponent
large enough once \(m\) has been fixed.

The **fixed numerator \(t=1\)** version also has
all these moments, after enlarging the ordinary
scale. For a nonzero combined rational sum let
\(D\asymp T^\delta\) be its reduced squarefree
denominator. It divides the union; every prime
outside \(D\) in that union occurs in at least
two summands. The missing union product is
at most \(T^{2m-\Gamma/2}D^{-1/2}\).
Counting the smooth \(D\) itself and the genuine
missing union costs only the extra exponent
\(\delta/6\) in each of the two counts above.
On a full reciprocal period the normalized
ordinary mean at that denominator costs
\(D^{-1+o(1)}\). Thus all such tuples contribute
at most \(T^{29m/39-5\delta/6+o(1)}\),
and in fact \(\delta\ge3-o(1)\) for a nonzero real
sum of this fixed number of dyadic addresses.
The incompletion error after Kloosterman
completion is at most \(T^{2m+4m/3+o(1)}/R\):
the combined denominator is at most \(T^{4m+o(1)}\).
The extra coprimality guards are handled by the
subpower divisor expansion on the original
actual denominator product. Taking a fixed
ordinary exponent large enough for \(m\)
and then restricting the nonnegative even
error moment to actual primes proves (5)
as an upper on the fixed-\(t=1\) error
\(m\)-th moment as well.

In particular a genuinely prespecified ordinary
prime bank of any fixed polynomial density can
be met by the accurate estimator: choose \(m\)
large compared with the density exponent and then
choose the required fixed ordinary scale. The
missing ingredient is still an independent low
carrier estimate *on that very bank*, not a
stronger off-equality error moment.
