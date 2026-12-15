# Microscopic covariance trims lower prime mass

2026-12-15 UTC · **Proved extra primitive reduction, not the
full smooth-energy goal.**

Keep the fixed-cutoff extremal height and notation of the
[primitive envelope](polylog-friable-energy-primitive-envelope.md),
renaming the macroscopic height by \(X\). Thus
\[
 E^+(\mathcal S(H;y))\le E(H/X)^\beta,\qquad
 E=E^+(\mathcal S(X;y)),\qquad
 \beta\in(2/3,3/4),
\]
with the original fixed \(y\asymp(\log X)^{3/2}\) on this height.
We are analyzing a fixed-power excess, so \(E\ge X^\beta\) and
\(\beta\) can be chosen arbitrarily near \(3/4\).
Write \(L=\log X\).

For every fixed \(b_0<3/(3-\beta)\) and \(b_0>6/5\)
there is a fixed \(\rho<1\) such that an \(o(E)\) part alone can
contain a root with
\[
 \sum_{p\le L^{b_0}}\nu_p(n)\log p\ge L^\rho .
\]
In particular, the bulk cannot hide its logarithmic prime mass
below \(L^{4/3-\epsilon}\) when \(\beta\) is close enough to \(3/4\).
The previously proved reduction had already paid the small-prime
part at cutoff \(L^{6/5}\) at a weaker subpower threshold.
The new claim concerns actual prime mass on high-energy
roots and is not a pointwise smooth-number asymptotic.

## Coefficient envelope for the initial deletions

Choose \(\rho'<\rho<1\) with
\[
 \rho'>\max\{(3/2)(1-\beta/2),\, (6/5)(1-\beta/4)\},
 \qquad 8\rho>5+b_0(3-\beta).
\]
Such choices exist by the restriction on \(b_0\) (and
\(\beta>2/3\)). The Rankin/Euler product bound
\(\log\zeta(s,L^c)\ll_s L^{c(1-s)}/\log L\), together
with the same envelope Minkowski inequalities, pays any
root with square contribution or \(L^{6/5}\)-smooth contribution
of logarithm above a sufficiently small fixed multiple of
\(L^{\rho'}\), or above \(O(L^{\rho'})\).
For the square contribution use a divisor \(u^2\mid n\):
the full part of exponents at least two divides \(u^3\)
for the maximal square-root divisor \(u\).
Use a fixed Rankin exponent slightly below \(\beta/2\)
for the reciprocal sum in \(u\); for the small-prime part use
one slightly below \(\beta/4\). The corresponding Euler
exponents are less than \(\rho'\), so the tails and the
bad \(L^4\) norms are exponentially small in \(L^{\rho'}\)
relative to the envelope. The same applies to size
\(n<X\exp(-L^{\rho'})\).

Every remaining root with the displayed lower-band mass has
\(\gg L^\rho/\log L\) distinct prime factors in
\((L^{6/5},L^{b_0}]\) because the removed prime-power parts
are \(o(L^\rho)\). Select one dyadic band \([P,2P]\) with
at least \(L^{\rho-o(1)}\) such primes for that root;
there are \(O(\log L)\) bands. Put the root into one chosen
band's alphabet. To control the union it suffices to control
each alphabet by the exact \(L^4\) triangle inequality, with
\(O((\log L)^4)=L^{o(1)}\) cost.

## Two microscopic roles in one selected band

Independently color its primes into two banks. A root with
at least \(L^{\rho-o(1)}\) distinct selected prime factors
has \(\ge K=L^{\rho-o(1)}\) in both colors with probability
\(1-o(1)\), choosing a smaller deterministic \(K\) by the
elementary Bernoulli concentration. Thus there is a coloring
covering a fixed fraction of the actual equality words of the
selected alphabet. Attach both genuine bank factors, enlarge
to the independent smooth residual height \(X/P^2\), and
normalize the resulting common product polynomial by \(K^2\),
as in the [two-role receiver](polylog-friable-energy-positive-covariance.md).
The maximal weight of each normalized cofactor \(F_i\) is at
most \(O(L/(K\log P))=L^{1-\rho+o(1)}\), uniformly:
it is counting true band primes dividing that cofactor.

Now use the **crude** bound on the number of different bank
primes dividing each actual nonzero cofactor gap
(\(O(L/\log P)\)). The filtered square sum satisfies
\[
 J_i\ll L^{1+4(1-\rho)+o(1)} E P^{-\beta}.
\]
Indeed a nonzero difference has that many possible prime
marks, and the fourth moment of the cofactor weighted by
its largest coefficient costs at most the envelope at
height \(O(X/P)\). The covariance factor before \(J_i\) in
the symmetric-band situation is \(\ll P^3/K^4\):
it is \((B_1B_2)^{3/2}/K^4\) and \(B_i\le O(P)\).
Writing \(P=L^{b+o(1)}\), the resulting coefficient relative
to \(E\) is at most
\[
 L^{5+b(3-\beta)-8\rho+o(1)}=L^{-c+o(1)}
\]
for a fixed \(c>0\), uniformly across all bands \(b\le b_0\).
The diagonal part is \(X^{2/3+o(1)}=o(E)\) with a fixed
power gap. Hence the fourth moment of the selected band
alphabet is \(E L^{-c+o(1)}+X^{2/3+o(1)}\).
Summing over dyadic bands, and using Hölder for words with
at least one deleted root, gives the stated \(o(E)\) trim.

The same coloring/band argument with the nearly full prime
mass \( \gg L \) rather than \(L^\rho\) supplies
\(K=L^{1-o(1)}\) in at least one band for an \(E L^{-o(1)}\)
portion of the remaining words. It is no longer necessary
to conjecture such coverage on one predetermined top
interval. In that surviving band, the unknown primitive
high-multiplicity filtered-gap gain remains the only
missing ingredient of the microscopic covariance route.
