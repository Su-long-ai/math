# A square sieve for a virtual chord pinned to an actual endpoint

**Proved two-bank cut; not an upper on the generic energy.** Work at an
actual common nonzero level \(d\) of the depressed, odd integral polynomial
\(f(X)=X^3+kX\). Original cubics \(aX^3+bX^2+cX+e\) may be put in the
integer coordinates \(X_*=3aX+b\), \(k=9ac-3b^2\);
multiply the original signed level by \(27a^2\) and omit primes dividing
the fixed scale. All heights below are polynomial in \(M\); \(d,H,z\)
always refer to the *same* normalized coordinates.

Choose two genuine fully locked banks at that level, possibly different
colours or repeated copies. From \(B\) in the first take its true signed
ordinary sum \(h=H_B\). From \(C\) in the second take one specified
actual endpoint \(z=z_C\). Form the directed integer
\[
 G(h,z)=d-f(z)+f(z-h)=d-h(3z^2-3hz+h^2+k).
\]
Write \(K_i,K_j\) for the bank sizes, and \(E_h,E_z\) for the ordinary
equality energies of these *one-coordinate* projections. In the rich
colours retained by the [full predictor cut](fully-locked-horizontal-polynomial-predictors.md),
\(E_h/K_i^2\) is power-small. The true
[score-cell transport](forced-both-open-supercritical-crossed-product.md)
gives \(O_\eta(M^\eta)\) blocks per exact root of a fixed role in a
full colour at exact \(d\), hence \(E_z\ll_\eta M^\eta K_j\).
After deleting a bounded fraction the same relative saving holds.
For actual subbanks without these estimates the inequality below still
uses their *actual* projected energies.

## 1. Complete operator and sparse integer estimate

Put \(S=\min(K_i/\sqrt{E_h},K_j/\sqrt{E_z})\). For each fixed \(b\ge2\),
each nonzero polynomial-height rational scalar and separate nonzero
polynomial-height rational twists of the two actual blocks, the proportion
of pairs for which \(G\ne0\) lies in that prescribed rational \(b\)-th
power class is
\[
                    \ll_{b,\eta} M^\eta S^{-1/2}.                       \tag{1}
\]
The zero case separately costs \(O_\eta(M^\eta/K_j)\) in an actual full
colour: for a fixed \(h\ne0\) the integral equation is quadratic in \(z\)
and has at most two roots; for \(h=0\) it equals \(d\ne0\).

Take primes \(l\equiv1\bmod 2b\), \(l\nmid6d\) and away from the fixed
scale, with a character \(\chi_l\) of exact order \(b\), zero at 0. The
matrix \(T_l(h,z)=\chi_l(G(h,z))\) on \(\mathbb F_l^2\) has
\(\|T_l\|_{2\to2}\ll_b l^{3/4}\).
In fact all rows except \(h=0\) and the roots of
\(4d-h^3-4kh=0\) correspond to quadratics in \(z\) with two simple
algebraic roots and sum of roots \(h\). Distinct regular rows have
different root sets. Their ratio thus has a simple zero or pole, even
when the quadratics share one root. The complete multiplicative
[Weil bound](https://doi.org/10.1073/pnas.34.5.204) gives \(O_b(\sqrt l)\)
for their inner product, the finitely many deleted/pole points costing
\(O(1)\). The diagonals are \(\le l\); the maximum absolute row sum of
the regular \(TT^*\) is \(O_b(l^{3/2})\). The at most four exceptional
rows have Frobenius norm \(O(\sqrt l)\).

Square the sum of the power tests over the \(L\gg_b Q/\log Q\) primes
in \([Q,2Q]\), taking \(Q\asymp_b S\log^3(2M)\). On a genuine nonzero
pass all but \(O(\log(2M)/\log Q)\) tests equal 1. A denominator or twist
zero may be dropped separately on its own side, as in the
[integer/rational two-bank sieve](true-length-area-power-classes.md#2-rational-labels-moduli-and-separate-twists).
The equal-prime contribution is \(O(1/L)\) after normalization by
\(L^2K_iK_j\). For two distinct primes the tensor-product operator has
norm \(O_b(Q^{3/2})\). The average projected residue energy on the first
side is \(\ll E_h+K_i^2\log^2(2M)/Q^2\): unequal integer labels can
coincide modulo both primes only if both divide their bounded nonzero
difference. Likewise for \(z\); in either bucket the twisted mass is
bounded by the untwisted mass. Cauchy over the pairs of primes gives
a relative off-diagonal contribution \(\ll_b Q^{3/2}
(S^{-2}+\log^2(2M)/Q^2)\), proving (1).
The exponent is weaker than the translation/convolution case but is
still a genuine power saving in any two retained rich colours.

## 2. Private actual local roots, including four roles of one direction

For square order consider a directed graph on any *fixed* bounded number
of independently sampled positions in the rich banks (conditional on all
their true colours), with at most one orientation per unordered pair.
For each arrow \(i\to j\) and each desired actual role \(z_j\), the
squarefree part of \(G(H_i,z_j)\) may be required to have a divisor
\(m_{i\to j,z}\ge n^\tau\) with primes avoiding the supplied nonzero
bounded-height tags of all vertices (e.g. \(3d,H,N\), true scores,
resultants, lengths) and all marks on other unordered pairs of this
graph. Indeed condition on vertices other than \(i,j\): the other-edge
forbidden factors now separate into an \(i\)-only and a \(j\)-only
product and a common scalar. If the fresh part were \(\le n^\tau\),
then \(G\ne0\) would be in one of \(O_\eta(M^\eta n^\tau)\) squareclass
tests in (1): enumerate the small remaining squarefree integer, sign,
and the divisor indices of the separate forbidden products, each of
bounded height for fixed graph size. First exclude exact zeros as above.
Choose \(\tau>0\) smaller than the saving in (1) with slack, and a much
smaller exponent for a union bound over the fixed-arity patterns on the
power-size selected sample, as in the [area cut](true-length-area-power-classes.md#3-private-squarefree-direction-moduli-on-every-fixed-small-graph).
This does not assert private marks for all edges of one growing graph.
Other types of nonzero polynomial-height factors on *other unordered*
edges may be added to the forbidden lists. No joint independence with
a general tag depending on **both** \(i,j\) is implied.

Within the *same orientation*, the four distinct actual endpoint roles
of \(j\) **can** be required to have mutually coprime such divisors.
For two distinct endpoints \(z,z'\) of \(j\),
\[
 G(h,z)-G(h,z')=-3h(z-z')(z+z'-h).
\]
Outside \(3h(z-z')\), a common prime therefore forces
\(h=z+z'\) and \(d=f(z)+f(z')\) modulo the prime (oddness).
The two new exclusions \(z-z'\) and \(d-f(z)-f(z')\) are *\(j\)-only*
tags. Blocks with the latter tag zero cost \(O_\eta(M^\eta)\) per
fully locked colour and role pair: \(z+z'\mid d\ne0\), and for each
nonzero sum \(t\) the exact equation
\(d=t(3z^2-3tz+t^2+k)\) allows at most two \(z\)'s; one exact root
pins the block up to \(M^\eta\) as above. Remove these exceptions for
the six pairs at the start. This special same-direction gcd proof does
**not** justify simultaneously extracting reverse-arrow marks, or
marks from a different area polynomial on the very same unordered pair.

At every resulting squarefree modulus \(m=m_{i\to j,z}\) one has
\[
 f(z)-f(z-H_i)=d,\qquad
 N_i=H_i(4d-H_i^3-4kH_i)/3=H_i^2(2z-H_i)^2\pmod m .
\]
Indeed \(4(f(z)-f(z-h))=h(3(2z-h)^2+h^2+4k)\).
For an actual block \(d\equiv(1+k)H_i\bmod3\), so the numerator
defining \(N_i\) is divisible by 3. Excluding \(3H_iN_i\) makes the
display a specified **unit** square modulo each prime of \(m\).
This is a virtual chord based at an actual \(A\)-root, not a claim
that its mate \(z-H_i\) lies in \(A\) or has the prescribed level over
the integers.

For the positive top endpoint \(x\) of any actual block
\((x,y';y,x')\), write \(v=y'-y\) and \(H=x-x'+v\). There is an exact
self-evaluation
\[
 G(H,x)=3v(y'-x')(y+x').
\]
It is nonzero on the distinct-root, common-sign sector. For top-role
marks on \(i\to j\), excluding the two self-values as vertex tags
thus forces \(H_i-H_j\), \(x_j-x_i\) and
\(x_j+x_i-H_i\) to be units at every prime of \(m\):
equality of the labels \(H\) would give the self-value at \(j\);
either root coincidence or quadratic reflection would give the
self-value at \(i\). In addition, whenever \(d-f(z)+f(w)\) is a
nonzero \(j\)-only tag for a specified candidate mate \(w\) from \(j\)
(e.g. a signed actual endpoint), excluding it prevents \(z-H_i=w\)
modulo every prime of \(m\). These exclusions do not force the
virtual mate to be actual or contradict the generic paired count.
