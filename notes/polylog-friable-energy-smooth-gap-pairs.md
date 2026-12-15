# A fixed power saving for true gaps with polynomial smooth divisors

2026-12-15 UTC · **New unconditional pair bound at the original
cutoff.** This uses the existing
[fixed-power fourth moment](polylog-friable-energy-bourgain-fixed-power.md)
only as an input against near-cubic saturation. It does not prove
the \(3/4\)-type fourth moment and does not establish random
residue-pair density.

## Statement

Let \(y\le C(\log T)^{3/2}\), \(A\subseteq \mathcal S(T;y)\).
For every fixed \(c>0\) there exists \(\delta_c>0\) such that
uniformly for actual smooth divisor banks at
\(T^c\le Q\le 2T\),
\[
 \sum_{\substack{Q\le q\le yQ\\q\text{ smooth}}}
    \#\{(a,b)\in A^2:a\ne b,\ q\mid(a-b)\}
       \ll_c T^{2/3-\delta_c}.                                    \tag{1}
\]
The same bound holds on a selected subbank or with unit
conditions imposed. Nonunits were not silently omitted.
In particular actual nonzero differences with \(y\)-smooth
part at least \(T^c\) carry at most this many ordered
root pairs. All constants may depend on \(C\).

By greedy truncation it suffices to show (1) at \(Q_0=T^{1/m}\)
for each fixed integer \(m\ge2\). For any \(q\ge Q_0\)
choose a genuine smooth divisor in \([Q_0,yQ_0]\) by
the first prime-factor prefix. For a true nonzero gap
each resulting pair can be counted by at most \(T^{o(1)}\)
original \(q\)'s, bounded by its divisor count.
Choose \(m\) with \(1/m\le c\), absorbing that subpower
by reducing \(\delta_c\). It is enough to work at sufficiently
large \(T\) and a fixed cutoff multiple, just as in the
existing uniform fixed-power energy proof.

## Heavy actual residue classes and almost-coprime labels

Write \(B=T^{1/(3m)}\) and \(M=T^{(1-1/m)/3}\).
There are at most \(BT^{o(1)}\) genuine labels \(q\) at
height \(Q_0\), and each residue contains at most
\(MT^{o(1)}\) true roots by the uniform
[arithmetic-progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
Suppose the left side of (1) were at least \(T^{2/3-\epsilon}\).
For each \(q\), let \(S_q\) consist of the real roots at residues
with at least \(MT^{-3\epsilon}\) representatives.
The discarded ordered-pair cost is \(T^{2/3-3\epsilon+o(1)}\).
The root-label incidence count therefore is at least
\[
      \sum_q |S_q|\ge T^{1/3}B\,T^{-\epsilon-o(1)},\qquad
      |S_q\bmod q|\le B\,T^{3\epsilon+o(1)} .
\]
Put \(s=m+1\). Convexity on the incidence degrees of each
actual root gives
\[
 \sum_{q_1,\ldots,q_s}\big|\bigcap_i S_{q_i}\big|
       \ge T^{1/3} B^s T^{-s\epsilon-o(1)} .
\]
The tuples with some \((q_i,q_j)>T^\zeta\) have contribution
at most \(T^{1/3}B^s T^{-\zeta/3+o(1)}\). Indeed for one
fixed \(q_i\), enumerate its subpower-many large divisors
\(d\) and count the smooth multiples \(q_j=d k\), at most
\(B T^{-\zeta/3+o(1)}\) total. Choose \(\zeta=10s\epsilon\).
Thus a good tuple has at least \(T^{1/3-O_m(\epsilon)-o(1)}\)
common true roots.

Retain each prime power only in a lane where its exponent
is largest. The removed part of each \(q_i\) divides the
product of its pair gcds, so the new genuine \(q_i'\)
are pairwise coprime and
\(q_i'=T^{1/m+O_m(\epsilon)+o(1)}\).
Every small projection remains small after reduction modulo
its divisor \(q_i'\). No modular root is substituted back
for an actual integer in this step.

## Literal CRT grid and a common retained low-doubling subgraph

For the first \(m\) labels put \(D=\prod_{i\le m}q_i'\).
The CRT reconstruction of every actual root in the
intersection can be written
\[
      x=\sum_{i=1}^m(D/q_i')u_i-kD,\qquad 0\le u_i<q_i',
\]
where \(u_i\) permutes the residue \(x\bmod q_i'\) by a
unit. Freeze \(k\), and in each coordinate
\(\lfloor u_i/q_{m+1}'\rfloor\), by pigeonholing.
There are \(T^{O_m(\epsilon)+o(1)}\) such choices, so the
remaining set of true roots has \(T^{1/3-O_m(\epsilon)-o(1)}\)
elements. Their address vectors are distinct.
Every coordinate \(U_i\) has size \(B T^{O_m(\epsilon)+o(1)}\)
as an upper bound and now lies in one interval of length
\(q_{m+1}'\). Along the actual address hypergraph, the last
projection says that the restricted modular sum of all
\(m\) unit-scaled coefficients lies in at most
\(B T^{O_m(\epsilon)+o(1)}\) classes.

The coordinate restrictions can be made **with their same
actual graph**. For a given axis \(i\), prune vertices of
that axis below half its average degree, keeping half the
edges. Freeze all coordinates except \(i\) and one other
axis \(j\) in a fiber with at least
\(B^2 T^{-O_m(\epsilon)-o(1)}\) actual pairs, by averaging
over at most \(B^{m-2}T^{O_m(\epsilon)+o(1)}\) addresses.
Its restricted \(i,j\) sums have at most
\(B T^{O_m(\epsilon)+o(1)}\) residues.
The coordinate maps in this fiber are injective modulo
\(q_{m+1}'\) because of the frozen intervals. Cauchy on sums
gives mixed additive energy
\(\ge B^3T^{-O_m(\epsilon)-o(1)}\). Mixed energy is at most
the geometric mean of the two ordinary energies, and the
other axis has energy at most
\(B^3T^{O_m(\epsilon)+o(1)}\).
The active axis \(i\) therefore has near-cubic energy.
The polynomial
[Balog–Szemerédi–Gowers theorem](https://link.springer.com/article/10.1007/s00493-024-00092-5)
in the cyclic additive group gives a subset \(U_i'\) of
size \(B T^{-O_m(\epsilon)-o(1)}\) with sumset at most
\(B T^{O_m(\epsilon)+o(1)}\). One may use its difference-set
version and the ordinary sum-difference inequality.
Multiplying back by the unit does not change these bounds.
The chosen vertices were all active in the pruned graph,
so restricting to \(U_i'\) retains at least
\(B^m T^{-O_m(\epsilon)-o(1)}\) **genuine** edges, by their
minimum degree. Iterate over all axes, preserving earlier
sumset upper bounds as their vertex sets shrink.

Finally the integer sumset in each coordinate is at most
twice its modular size, because the coordinate stayed in
one interval of length \(q_{m+1}'\). Thus the real reconstructed
subset \(A_1\subseteq A\) satisfies
\[
 |A_1|\ge T^{1/3-O_m(\epsilon)-o(1)},\qquad
 |A_1+A_1|\le \prod_i |U_i'+U_i'|
              \le T^{1/3+O_m(\epsilon)+o(1)} .
\]
By Cauchy its genuine integer energy is
\(\ge T^{1-O_m(\epsilon)-o(1)}\), a contradiction to the
known \(T^{1-\eta}\) bound for sufficiently small fixed
\(\epsilon\) depending on \(m\) and \(\eta\).
This proves (1). The saved exponent is fixed, not the
\(Q^{-2/3}\) random-density estimate; the latter is not
inferred from this inverse argument.


## 4. Uniform nonzero difference and positive sum counts

The same pair inverse implies a fixed power saving uniformly
for **each** actual nonzero difference \(h\), and likewise for
each positive literal sum, not just on average over moduli.
Divide out the actual pair gcd \(g\mid |h|\) (or \(g\mid s\)
in the sum case), paying a subpower divisor count.
It suffices to treat primitive pairs at height \(T_0=T/g\)
with the cutoff frozen. For \(T_0\) below a sufficiently
small fixed power of \(T\), the crude smooth cardinal bound
already saves. Otherwise the fixed-cutoff inverse estimates
remain uniform at \(T_0\) and at its polynomially shorter
heights.

Put \(Q=T_0^\nu\) for fixed \(0<\nu<1/2\).
Use a genuine smooth divisor \(q\in[Q,yQ]\) of the larger
root when it is at least \(Q\); otherwise the whole short
root stock is already cheap. The other root is a unit
modulo \(q\) by primitivity, and its residue is the unit
\(\pm h\) (or the literal sum \(s\)).
Cover it by two genuine smooth factors of size at most
\(H=yT_0^{1/2}\), using the first prefix crossing \(\sqrt{T_0}\)
or the factor \(1\) on the short stock. Dropping the product
height restriction only increases the number. If \(B_r\)
counts this shorter stock at a unit residue, the product
residue count at any unit \(t\) is
\[
       \sum_{r\in U_q} B_r B_{t/r}\le \sum_{r\in U_q}B_r^2
\]
by the genuine residue permutation and Cauchy.
Thus summing over these actual marks costs at most the
shorter-stock physical diagonal
\(T_0^{(\nu+1/2)/3+o(1)}\) plus its nonzero pair bound
\(J(H,Q)\ll T_0^{1/3-\epsilon_1}\) from (1).
For each residue hit and old \(h\) the other original
root was determined, so this counts all required primitive
pairs. The two exponents both save. Restoring the gcd
sum proves \(\sup_{h\ne0}r(h)\ll T^{1/3-\epsilon_2}\),
and the identical bound for positive literal sums.
It does not bound the zero literal difference, and by itself
does not reach the fourth-moment target.


### Fixed affine readings with a genuinely shorter root

Let \(0<\kappa<1\), fix polynomial-height nonzero integer
coefficients \(c_1,c_2,h\), and let the first and second
smooth roots have respective upper heights \(A_0\ge B_0\ge
T^\kappa\), with \(A_0\ll T^C\) for fixed \(C\).
The same method gives \(\ll T^{o(1)}B_0^{1/3-\epsilon_\kappa}\)
solutions to \(c_1 a+c_2 b=h\), with the original cutoff
frozen at \(T\). The saving may depend on the fixed
height constants and \(\kappa\). This is a shorter
**height**, not a short interval of long roots.

Reduce the actual gcd \(g\mid h\). If \(g\) is at least
a sufficiently small fixed power of \(B_0\), count \(b/g\)
at its shorter height and use the equation to recover
\(a/g\). Otherwise write \(a/g=u\,a'\), where \(u\)
is its entire part supported on primes dividing \(c_2\).
There are only \(T^{o(1)}\) possibilities for \(u\): split
at \((\log T)^{1/2}\). The smaller primes and their exponents
cost \(\exp(O((\log T)^{1/2}\log\log T))\); both the number
of larger primes dividing \(c_2\) and the sum of their
exponents in \(u\) are \(O(\log T/\log\log T)\), so
stars-and-bars costs \(\exp(O(\log T/\log\log T))\).
If \(a'\) is smaller than the chosen mark scale
\((B_0/g)^\nu\), \(\nu<1/2\), count it directly. Otherwise
take a genuine divisor \(q\) near this scale. Both \(c_2\)
and \(b/g\) are units modulo \(q\), so the true congruence
is \(b/g\equiv c_2^{-1}(h/g)\pmod q\). Use the same
short two-factor Cauchy bound and (1) at height
\(y\sqrt{B_0/g}\) as above. Every actual \(b/g\) recovers
the other endpoint by the equation. The \(h=0\) equation
is instead an exact ratio: its only degrees of freedom are
the common scale, which is subpower-counted on actual
private-palette words with a subpower pair gcd.

In particular, on a fixed-owner line with fixed literal
shift, if the actual short cofactor varies then some
physical unit root varies as well. A polynomial-height
rational direction eliminates its parameter to the
displayed affine equation, injectively on those coordinates.
If the short coordinate is stationary, this argument
makes no claim at the shorter scale.


### Fixed-degree two-coordinate readings

There is also a genuinely nonlinear version on a fixed
irreducible curve \(P(x,z)=0\) of bounded degree and
polynomial coefficient height. Suppose that \(x\le Q\)
is a true smooth short cofactor, \(Q\ge T^\kappa\);
\(z\) is a true smooth positive root of polynomial
height; both \(P\) degrees are positive; and their
actual gcd is at most \(T^{o(1)}\). Then the number of
these integral points is \(\ll T^{o(1)}Q^{1/3-\epsilon}\).
Irreducibility ensures \(P(X,0)\ne0\); write it as
\(X^kR(X)\) with \(R(0)\ne0\). In the radical of \(z\),
discard the primes dividing \(R(0)\) or \(x\). The
common discarded prime product is subpower by the
real gcd, and its possible values can be counted at
subpower cost. For each fixed radical the extra
exponents of an integer of polynomial height cost
subpower by the same small/large-prime split.
Thus if the remaining radical is \(<Q^\nu\), the
values of \(z\) cost at most
\(T^{o(1)}\Psi(Q^\nu,y)\); a fixed \(z\) has bounded
fibers by irreducibility. Otherwise extract its true
squarefree prefix \(q\in[Q^\nu,yQ^\nu]\). The condition
\(R(x)=0\bmod q\) has at most
\((\deg R)^{\omega(q)}=T^{o(1)}\) unit residues, as
the constant term is a unit at every \(p\mid q\).
Count \(x\) by the same two-factor Cauchy bound and
shorter pair incidence, and use the bounded fiber
over \(x\). With \(P(0,0)\ne0\) there is no gcd
requirement: \(R(x)=0\) at the retained primes already
forces \(x\) to be a unit. Separate vertical and
horizontal components before using the receiver;
in particular it is not a statement about a large
union of unfrozen curves.


## 5. An affine pair bound at the genuine progression scale

The short-root bound can also save over a **given actual
progression's** occupancy, rather than merely over the
short root's absolute-height occupancy, for sufficiently
small fixed progression exponents. More precisely, take
fixed nonzero polynomial-height \(c_1,c_2,h\), true smooth
\(a\le A_0,\ b\le B_0\), \(A_0\ge B_0\ge T^\kappa\), and
\(b\equiv r\bmod m,\ (r,m)=1,\ m\le B_0^\mu\).
For sufficiently small fixed \(\mu>0\), one gets
\[
       \#\{c_1a+c_2b=h,\ b\equiv r\bmod m\}
                   \ll T^{o(1)}(B_0/m)^{1/3-\epsilon}.
       \tag{2}
\]
The progression step \(m\) need not be smooth. An initially
nonunit fixed residue causes no extra restriction:
put \(g_0=(r,m)\), discard if it is not smooth, and
write \(b=g_0 b_1\). The resulting height and progression
step divide by the same \(g_0\), and the cofactor residue is
a unit. The upper on \(m\) is preserved at the new height
as \(\mu<1\) (reduce the fixed lower height exponent if
necessary). No saving
is inferred from a short plain interval around a long
\(b\), or for an arbitrarily large step exponent.

First note that the CRT proof of (1) uses **only** the AP
cap and a fixed-power additive-energy bound of the
actual stock to which it is applied. Smoothness is
needed for the genuine modulus banks and their divisor
truncation, but not for the integer elements of that
stock once these two properties have been checked.
Let \(\mathcal B=\mathcal S(H;y)\), and for each residue
\(t\bmod m\) consider its actual index set
\[
                      I_t=\{(x-t)/m:x\in\mathcal B,\ x=t\bmod m\}.
\]
All these sets have length \(O(Z)\), \(Z=H/m\). Sets
of indices in one progression with modulus \(d\)
correspond to the true progression modulo \(md\);
hence the required cap at height \(Z\) holds. Their
literal additive energy equals the energy in the
unscaled physical stock slice, so it is bounded
by the proved \(H^{1-\eta}\). For a sufficiently
small fixed \(m\le H^{\mu'}\), this is \(\le Z^{1-\eta'}\)
for some \(\eta'>0\). We therefore have the uniform
abstract inverse bound \(J(I_t,Q)\ll
Z^{2/3-\delta}\) at every fixed polynomial
\(Q\) within the size range \(Z\).
If \(|I_t|\ge Z^{1/3-\delta/2}\), bound that by
\(|I_t|Z^{1/3-\delta/2}\). For smaller slices the
same inequality follows instead by bounding the
mark multiplicity of every actual nonzero integer
difference by its divisor count \(T^{o(1)}\).
Summing **with the actual masses** avoids an \(m\)
loss:
\[
 \sum_{Q\le q\le yQ,\ q\ {\rm smooth}}
 \sum_{\substack{x\ne x'\in\mathcal B\\mq\mid x-x'}}1
       \ll T^{o(1)} H^{1/3} (H/m)^{1/3-\delta/2}.
       \tag{3}
\]

To prove (2), divide the true gcd \(g\mid h\), coprime
to \(m\) by the unit gate. A \(g\) larger than a sufficiently
small fixed power of \(B_0\) already saves by the AP count
of \(b/g\). Otherwise write \(B=B_0/g\), and strip the
full part of \(a/g\) supported on primes dividing \(c_2m\),
paying \(T^{o(1)}\) choices as above. A remaining \(a'\)
below \(B^{1/4}\) already saves. Otherwise take a true
mark \(q\in[B^{1/4},y B^{1/4}]\) of \(a'\). It is coprime
to \(m,c_2,b/g\). The two genuine conditions on \(b/g\)
therefore fix one **unit** class modulo \(mq\).
Split \(b/g\) into two smooth factors \(\le H=y\sqrt B\).
In this combined unit group the product residue count is
at most the complete second moment of the shorter
factor stock, by its exact residue permutation and
Cauchy. Sum over \(q\): the true diagonal
cost is \(T^{o(1)} B^{1/12}H^{1/3}\), strictly
less than \((B/m)^{1/3}\) for small \(\mu\).
The genuine offdiagonal is exactly of the type (3),
which saves over \(H^{2/3}m^{-1/3}\) and hence the
desired baseline after absorbing the polylogarithmic
\(y\). For each counted \(b/g\) the other original
root is determined by the affine equation. Sum the
subpower gcd and fixed-support choices. The resulting
local improvement pays some earlier diagonal-scale
progressions, not the unrestricted high-energy cells.


A version on fixed nonvertical irreducible bivariate
curves follows by taking the true squarefree prefix of
the other positive coordinate as in section 4. Each unit
root of the corresponding boundary polynomial combines
with the fixed progression to give one unit of \(mq\).
There are only subpower many roots per \(q\), and the
same complete second-moment and actual factor argument
applies. The short-radical and degenerate-component
alternatives are separated exactly as in that proof.


### Averaging actual progression steps: much longer scales

For a genuine full smooth modulus bank \(m\in[M,yM]\)
one can allow \(M\) almost as large as the factor height
\(H=y\sqrt B\), keeping a fixed power margin below it,
and retain the bound on the summed progression scales.
At each \(m\) separately the target residue and the fixed
affine coefficients may be chosen differently: the upper
from complete unit residue Cauchy does not depend on them.
Fix the common short-height parameter \(B\) after gcd
normalization; the normalized cofactor progression must
be a unit class, and \(q\) is coprime to \(m\) as above.
Choose the genuine mark \(q\) at any fixed power of \(Z=H/M\) strictly between zero and one, for example \(Q=Z^{1/2}\).
For the true shorter factor stock, the summed physical
diagonal is \(\ll T^{o(1)} M^{1/3}Q^{1/3}H^{1/3}\),
which saves over \(H^{2/3}\).
Each nonzero difference in the combined-modulus
Cauchy sum is a multiple of the actual smooth product
\(m q\), with only subpower factorizations into the two
labels. Thus the true gap-pair bound (1) at scale \(M Q\)
also gives a fixed power below \(H^{2/3}\), independent
of the target residue at each \(m,q\). This is a saving
over the natural summed AP-affine budget
\(M^{1/3}(B/M)^{1/3}\). One can turn it by Markov into a
small exceptional subbank of progression moduli for the
normalized estimate. It does not show that the genuine
marks of the original high-energy words avoid this
exceptional subbank.

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49602667446/job/152749968932)
replayed 30 combined progression product/Cauchy banks and 4,876
literal unit positions. The abstract translated-stock inverse and
its normalization were checked separately; the finite ledger does
not prove the asymptotic bound.
