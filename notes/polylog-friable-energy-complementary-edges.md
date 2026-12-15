# Complementary gcd edges in the true dyadic inventory

2026-12-15 UTC. **Unconditional bounded sector, not the global estimate.**

Let the four genuine \(y=(\log X)^{3/2}\)-smooth integers
\(x_i\in(X/2,X]\) satisfy \(x_1+x_2=x_3+x_4\). Set
\[
 g=(x_1,x_2,x_3,x_4),\quad a_i=x_i/g,\quad
 d_{ij}=(a_i,a_j),\quad G=\prod_{i<j}d_{ij}.
\]
For fixed \(0<\eta<1/4\), the sector \(g^2G\ge X^{3/4+\eta}\)
contains at most \(X^{3/4-\eta/3+o(1)}\) ordered words.
The six-edge product may be large even when no individual
edge is large. Restricting to even roots is allowed.

## Actual smooth AP input

For \(1\le U,m\le X\) and \((r,m)=1\), the number of
\(y\)-smooth \(b\le U\) in \(r\bmod m\) is at most
\(X^{o(1)}\max(1,(U/m)^{1/3})\).
If \(m>U\) or \(U<y\), the trivial counts suffice.
Otherwise use [Harper–Matthiesen–Shparlinski, Lemma 2.4](https://arxiv.org/pdf/2612.05935),
from [Granville, Theorem 4](https://projecteuclid.org/journals/acta-mathematica/volume-170/issue-2/Integers-without-large-prime-factors-in-arithmetic-progressions-I/10.1007/BF02392787.pdf).
The prime count guard holds since \(\omega(m)\le
\log X/\log 2=o(y/\log y)\); their prefactor is
\(X^{o(1)}m^{-1/3}\) times \(\Psi(U,y)\), because
\(\log(2\log m)/\log y\le2/3+o(1)\).
Rankin at exponent \(1/3\) gives \(\Psi(U,y)\le
U^{1/3}X^{o(1)}\), uniformly even for \(U\le X^2\),
by the truncated Euler logarithm
\(O(y^{2/3}/\log y)=o(\log X)\).

## Complementary-edge rule

In the primitive word no prime can divide three slots
without dividing the fourth. Thus the six \(d_{ij}\)
are pairwise coprime. Let \(Q_i=\prod_{j\ne i}d_{ij}\)
and \(a_i=Q_i b_i\). The marker tuple can be encoded by
its genuine smooth product \(G\) and divisor allocations,
so a dyadic box costs \(G^{1/3}X^{o(1)}\) choices, with
no squarefreeness restriction.

Fix the markers, signs \(\epsilon=(+,+,-,-)\), and
any order \(i,j,k,l\). Choose \(b_i\) freely at height
\(X/(gQ_i)\). The terms \(k,l\) vanish modulo \(d_{kl}\);
the known \(b_i\) determines \(b_j\) in one unit class.
Modulo \(d_{il}\) and \(d_{jl}\) the known \(b_j\) and
\(b_i\), respectively, prescribe \(b_k\). Their coprime
product gives one unit class. The equality then fixes
\(b_l\) literally. All units follow from primitivity,
and modulus \(1\) adds no constraint.

## Saturated cells and dilation

Write \(g=X^\lambda\), \(h=1-\lambda\),
\(e_{ij}=\log_Xd_{ij}\), \(q_i=\sum_{j\ne i}e_{ij}\),
\(\mu=\sum_{i<j}e_{ij}\). Dyadic endpoint changes are
\(O(1/\log X)\) in these exponents. We have \(q_i\le h\)
and \(\mu\le2h\). The exponent for fixed \(g\), including
the six labels, is
\[
 \frac{\mu+h-q_i+[h-q_j-e_{kl}]_+
                 +[h-q_k-e_{il}-e_{jl}]_+}{3}
 = h-\frac{\mu}{3}+
 \frac{[\mu-h-e_{ik}-e_{il}]_+
                 +[\mu-h-e_{ij}]_+}{3}.
\]
If \(\mu\le h\), the extra terms vanish. Otherwise start
at a maximum weighted-degree vertex, for which
\(q_i\ge\mu/2\ge\mu-h\). The nonnegative amounts
subtracted inside the two extra terms sum to \(q_i\),
so their sum is at most \(\mu-h\).
The exponent is at most \(2h/3\) in that case.
Counting up to \(X^{\lambda/3+o(1)}\) truly smooth
dilations in each dyadic box yields exponents
\(1-(2\lambda+\mu)/3\) for \(\mu\le h\), or
\(2/3-\lambda/3\) otherwise. There are \(X^{o(1)}\)
boxes, and \(2\lambda+\mu\ge3/4+\eta\) proves the claim.

The complementary low-\(g^2G\) sector remains open.
Under just the AP cap, marking a private divisor \(D\)
on the last slot spends \(D^{1/3}\) labels to save the
same factor \(D^{1/3}\) in a later choice; that is not
a net saving. Another genuine smooth input is needed.
