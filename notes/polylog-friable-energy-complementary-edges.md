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


## Strict extension using the averaged true affine receiver

There exists an absolute \(\eta_0>0\) such that even the
larger sector \(g^2G\ge X^{3/4-\eta_0}\) costs
\(X^{3/4-\eta_0+o(1)}\). This uses the already-proved
[true gap-pair inverse and the averaged progression receiver](polylog-friable-energy-smooth-gap-pairs.md#5-an-affine-pair-bound-at-the-genuine-progression-scale).
Here the affine receiver is embedded without assuming that
the genuine marker distribution avoids an exceptional subbank.

Only \(s=2\lambda+\mu\le .76\) needs the extension; above
that the elementary bound suffices. Then \(h\ge .62\) and
\(\mu\le .76h\). There are slots \(k,l\) with \(q_k\ge q_l\)
such that
\[
     2q_l+q_k-2e_{kl}\le 7\mu/6.
\]
Indeed average \(2\min(q_k,q_l)+\max(q_k,q_l)-2e_{kl}\)
over the six unordered pairs, using
\(2\min+\max\le(3/2)(q_k+q_l)\).
Switch orders only a bounded number of times across
dyadic boxes. Let \(i,j\) be the remaining two slots.
Keep \(g\) and the four labels other than \(d_{il},d_{jl}\)
fixed. Vary these two by their smooth product
\(M=d_{il}d_{jl}\) in one dyadic band \(M\asymp M_0\),
with divisor-many splits for each value. The height
\(B=X/(gQ_k)\) is now fixed, and the pair inequality
gives \(\sqrt B/M_0\ge X^c,\ B\ge X^c\) for absolute \(c>0\).

For each actual \(M\), there are at most
\(X^{(h-q_i+h-q_j-e_{kl})/3+o(1)}\) choices of \(b_i,b_j\)
by the first complementary congruence. Here neither
exponent is saturated because \(\mu<h\).
With each such choice fixed, the remaining actual words
lie on
\[
      \epsilon_k Q_k b_k+\epsilon_l Q_l b_l=t,\qquad
      b_k\equiv r_M\bmod M,\quad (r_M,M)=1,
      \quad (b_k,b_l)=1 .
\]
The last gcd assertion follows because the exact \(d_{kl}\)
was removed from both slots. A zero \(t\) forces an ordinary
diagonal with at most \(X^{2/3+o(1)}\) words globally.
The coefficients and the target residue may vary with
\(M\) and with the first two actual roots.

For clarity, put \(H=y\sqrt B,\ Q=(H/M_0)^{1/2}\).
Strip from \(b_l\) its full part supported on the fixed
polynomial-height integer \(Q_k M\). The number of
possible stripped parts is \(X^{o(1)}\) uniformly, by
splitting at \((\log X)^{1/2}\) and stars-and-bars for
larger primes. If the cofactor is \(<Q\), that case
costs \(\Psi(Q,y)X^{o(1)}\). Otherwise choose its true
smooth divisor \(u\in[Q,yQ]\). The progression of \(b_k\)
has one unit class modulo \(M u\): \(u\) is coprime
to \(M,Q_k,b_k\) and the affine equation fixes the
residue. Each \(b_k\) splits into two true smooth factors
of height at most \(H\). For every unit target class
Cauchy bounds the product-residue count by the **same**
full residue second moment of this \(H\)-stock. It is
therefore a positive uniform majorant even for the varying
\(i,j\) and affine parameters. Sum it over actual smooth
\(M\)'s; the short cofactor choice costs
\((M_0Q)^{1/3}X^{o(1)}\), the shorter physical diagonal
\((M_0QH)^{1/3}X^{o(1)}\), and the offdiagonal costs
\(X^{o(1)}H^{2/3-\delta}\) by (1) of the linked note at
the true polynomial scale \(M_0Q\).
The possible factorizations of an actual modulus \(M u\)
are divisor-many. All three bounds are
\(B^{1/3}X^{-\xi}\) for some absolute \(\xi>0\)
after reducing \(\xi\) to absorb subpowers.

The four frozen labels cost
\(X^{(\mu-e_{il}-e_{jl})/3+o(1)}\) and genuine \(g\)'s
cost \(X^{\lambda/3+o(1)}\). Including the first two roots
and the proved summed affine bound gives exponent
\[
 \tfrac13[\lambda+\mu-e_{il}-e_{jl}
          +(h-q_i)+(h-q_j-e_{kl})+(h-q_k)]-\xi
      = 1-s/3-\xi .
\]
Take \(\eta_0>0\) small enough (for instance below
\(\min(.003,\xi/3)\)). This gives the strict extension,
not a global bound. Low sharing is genuine: at \(X=5566\)
the even roots \((4374,4802;3610,5566)\) are distinct,
lie in the true dyadic interval, and their primitive
halves are \((3^7,7^4;5\cdot19^2,11^2\cdot23)\).
After dividing \(g=2\), all six \(d_{ij}\) are 1.
This finite word is not an asymptotic obstruction.

[Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49633957678/job/152862398394)
checked over 1.6 million true equality words, the saturated
box identities, and prime-square projected kernels.
The uniform AP input and elementary box estimate were
independently reviewed; the strict extension uses the
separately proved positive signed-free averaged receiver.

The extended branch replay checked the genuine G=1 fixture and the pair-average margin explicitly: [CI 49634537936](https://github.com/Su-long-ai/math/actions/runs/49634537936/job/152864448455).
