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


## 6. A growing-rank inverse bound by simultaneous axis covers

20 December 2026 UTC. **A genuinely growing modulus rank for the
nonzero-gap first moment.** This uses the same fixed-power energy
input as above, not a new fourth-moment bound.

For fixed \(C>0\) and \(0<a<1/2\), put \(L=\log T\) and take
any integer \(2\le m\le(\log L)^a\). There is a fixed \(c>0\)
such that for all sufficiently large \(T\), uniformly in
\(y\le C(\log T)^{3/2}\) and \(A\subseteq\mathcal S(T;y)\),
\[
  \sum_{\substack{q\ge T^{1/m}\\ q\ \mathrm{smooth}}}
     \#\{(x,x')\in A^2:x\ne x',\ q\mid x-x'\}
        \ll T^{2/3}\exp(-cL/m^2).                              \tag{4}
\]
Only \(q\le T\) can occur. The bound is for actual divisor
multiplicity; it also bounds the same pair union with the
label forgotten.

Write \(Q=T^{1/m}\), \(B_1=Q^{1/3}\), \(M=(T/Q)^{1/3}\),
and \(R=C_0L/\log L\), with \(C_0\) large enough for the
fixed-cutoff Rankin, AP and divisor estimates used above.
In particular the latter divisor estimate is uniform up to
\(T^{O(1)}\). It suffices first to treat the true bank
\(Q\le q\le yQ\). Supposing its first moment is at least
\(T^{2/3}e^{-F}\), take \(F=c_0L/m^2\) with a sufficiently
small fixed \(c_0>0\).

Call a residue heavy at its actual \(q\) if it contains at
least \(M\exp(-C_1(F+R))\) elements of \(A\), and let \(S_q\)
be the actual roots in these residues. The bank has at most
\(B_1e^{O(R)}\) labels, each residue has at most \(Me^{O(R)}\)
roots, and \(|A|\le T^{1/3}e^{O(R)}\). Consequently the
light residue contribution is at most half the assumed
first moment for large fixed \(C_1\). The heavy incidences
then satisfy
\[
  \sum_q|S_q|\ge T^{1/3}B_1e^{-O(F+R)},\qquad
  |S_q\bmod q|\le B_1e^{O(F+R)} .
\]

**Control the total LCM loss.** For \(s=m+1\), convexity
on the actual root degrees gives
\[
 \sum_{q_1,\ldots,q_s}\left|\bigcap_i S_{q_i}\right|
     \ge T^{1/3}B_1^s e^{-O(s(F+R))}.
\]
Let \(g_i=\gcd(q_i,\operatorname{lcm}_{j<i}q_j)\), with
the empty LCM taken to be \(1\). For each fixed prefix,
its LCM is of size \(T^{O(1)}\). For a fixed
\(0<\theta\le1/3\), the true smooth quotient count gives
\[
 \sum_{Q\le q_i\le yQ,\ q_i\ {\rm smooth}}g_i^\theta
 \le B_1e^{O(R)}
      \sum_{d\mid\operatorname{lcm}_{j<i}q_j}d^{\theta-1/3}
 \le B_1e^{O(R)}.
\]
Only actual \(d\le yQ\) can contribute before enlargement.
Iterating bounds the tuple product moment. Markov, now
also bounding each tuple's true root multiplicity by
\(|A|\), pays the tuples with
\(\log\prod_i g_i>C_2s(F+R)\). Choose \(C_2\) large
enough, then choose a remaining tuple whose intersection
still has at least \(T^{1/3}e^{-O(m(F+R))}\) actual roots.

Prime by prime, \(\prod_i g_i=\prod_i q_i/\operatorname{lcm}_i q_i\).
Keep each full maximal prime power in one lane that has
it. This gives coprime \(q_i'\mid q_i\) with that exact
total loss and no further pairwise pruning. With the
choice of \(F\), all \(q_i'>1\), because
\(m(F+R)\ll L/m\) with arbitrarily small fixed constant
when \(c_0\) is sufficiently small.

**Use the largest surviving modulus as the last projection.**
Reorder the retained tuple so \(q_s'\) is largest, and set
\(D=\prod_{i\le m}q_i'\). Then
\(D\ge T\exp(-O(m(F+R)))\). An actual root has the exact CRT
address \(x=\sum_{i\le m}(D/q_i')u_i-kD\) with
\(0\le u_i<q_i'\). Fixing the one actual integer \(k\)
costs at most \(O(m+T/D+1)\) choices.
No quotient intervals in the individual axes are needed:
\(u_i<q_i'\le q_s'\), and \(D/q_i'\) is a unit modulo
\(q_s'\). The last projection therefore has at most
\(B_1e^{U}\) restricted sums, where \(U=O(F+R)\), with
each axis injective in that last modulus. Each original
axis menu also has size at most \(B_1e^U\).
The retained actual address graph \(\Gamma\) has at least
\(B_1^m e^{-J}\) edges for \(J=O(m(F+R)+\log m)\).
Distinct retained addresses reconstruct distinct actual
roots.

**Choose all low-doubling blocks from covers of the original graph.**
For axis \(i\) of menu size \(M_i\), call its vertices active
if their degree in this original \(\Gamma\) is at least
\(|\Gamma|/(2mM_i)\). Inactive vertices cost at most
\(|\Gamma|/(2m)\) edges on that axis. Until the uncovered
active menu on an axis has size at most
\(B_1e^{-J-(m-1)U}/(4m)\), the original edges hitting it
number at least \(B_1^m e^{-O(J+mU+\log m)}\).
Freeze all but this axis and any one other axis in a
true fiber with at least \(B_1^2e^{-O(J+mU+\log m)}\)
edges, by averaging over the actual other coordinates.
Its restricted sums lie in at most \(B_1 e^U\) residues
of \(q_s'\). Cauchy on sums, then Cauchy between the two
ordinary additive energies, gives near-cubic energy on
the active axis subset in this fiber. The other axis
costs at most \(B_1^3e^{3U}\). The same fixed polynomial
two-set BSG estimate as above gives a block of that
uncovered axis of size at least
\(B_1e^{-O(J+mU+\log m)}\) with sumset at most
\(B_1e^{O(J+mU+\log m)}\). The sumset is in true integer
coordinates at a factor at most \(2\) from the modular
bound, since the axis lies in \([0,q_s')\); unit
multiplication does not change the modular size.

Continue on the uncovered part of this axis, always reading
degrees and fibers in the **same original graph**, without
restricting later axes to previously chosen blocks. This
uses at most \(e^{O(J+mU+\log m)}\) blocks per axis.
Its final uncovered active vertices cost at most
\(|\Gamma|/(4m)\) edges by the maximum degree bound
\((B_1e^U)^{m-1}\). A union bound over axes leaves at least
\(|\Gamma|/4\) actual edges simultaneously covered. Now
pigeonhole one combination of actual blocks. Their
integer linear reconstruction has sumset at most the
product of the block sumset sizes, and yields a genuine
subset of \(A\) with both log-size and log-sumset deficits
bounded by \(O(mJ+m^2U+m\log m)\). This simultaneous
choice avoids the exponential loss from successively
running BSG on smaller and smaller graphs.

The resulting true additive energy is at least
\(T\exp(-O(m^2(F+R)))\). As \(m^2 R=o(L)\), this contradicts
the fixed-power upper \(O(T^{1-\eta_0})\) for sufficiently
small fixed \(c_0\). This proves the bank estimate. For an
arbitrary larger actual smooth \(q\mid(x-x')\), choose a
genuine smooth prefix divisor in \([Q,yQ]\); each fixed
nonzero gap has at most \(e^{O(R)}\) original divisor
labels. Since \(R=o(L/m^2)\), the transfer proves (4).

This is a growing-rank **absolute first-moment** estimate.
It does not pay the smaller \(e^{L^{.89}}\)-type divisor
scale or give a relative estimate for the same-gap square
in the strict cross-coprime receiver of S01.


### A quadratic subregion in the actual sparse clock

**A restricted second-moment payment, not a bound for general
thick rows.** Now freeze \(V\), \(L=\log V\),
\(y\asymp L^{3/2}\) and a macro lower scale \(V^{c_0}\)
for a fixed \(c_0>0\). Let \(B=B(t)\) be the actual
Bernoulli old palette, \(t=L^{-b}\), \(0\le b\le .10\);
use its squarefree stock. Use the true \(Q_B(H)\) of
strict nonzero-gap words, \(N_H=|A_B(H)|\), and the
same finite \(X_B=D_*+\int_1^V Q_B(H)\,d\nu(H)\)
as in the [strict clock](polylog-friable-energy-strict-singleton-band-feedback.md).
Let \(r_H(h)\) be the actual directed difference count.

Take \(m\) as in (4). On an actual \((B,H)\) with
\(V^{c_0}\le H\le V\), require both
\[
 \begin{gathered}
   h\ne0\ \text{has an actual divisor }q\ge H^{1/m}
      \text{ whose primes belong to } B,\\
   r_H(h)\le
       \big(1+Q_B(H)/N_H^2\big)\exp(c_1 L/m^2),
 \end{gathered}                                               \tag{5}
\]
with a sufficiently small fixed \(c_1>0\).
Then the actual Mellin integral of
\(\sum_{h\ {\rm satisfying}\ (5)}r_H(h)(r_H(h)-1)\),
divided by its own \(X_B\) and averaged in the true palette
law, is \(O(\exp(-c_2 L/m^2))\) for some \(c_2>0\).
Any positive restriction of these words, such as the
filtered cross-coprime subfamily in the actual own-center
window, satisfies the same payment.

**The same actual sparse inventory supplies the input.**
Put \(\alpha_b=(1-2b)/3\) and \(R=O(L/\log L)\).
With probability \(1-\exp(-\Omega(L))\), the top bank of
\(B\) contains \(\gg t y/\log y\) primes and
\(\log\zeta_B(\alpha_b)=O(R)\).
The former follows from the actual binomial count. For
the latter the mean Euler log is \(O(t y^{1-\alpha_b}/\log y)
=O(L/\log L)\). Primes \(\le L^{1/5}\) contribute
\(o(R)\) deterministically. On the remaining primes each
local log term is \(o(1/\log L)\), so the independent
exponential moment at parameter \(\log L\) has log
\(O(L)\). A sufficiently large fixed cutoff \(C R\)
gives the claimed tail. This also bounds the full-power
Euler product, so one may use Rankin and the true
divisor-prefix progression estimate for this very palette.
For all macro \(H\), products of
\(\lfloor\log H/\log y\rfloor\) distinct actual top primes
of \(B\) give \(N_H\ge H^{\alpha_b}e^{-O(R)}\).
Indeed the logarithm of the top stock divided by the number
selected is \((1/2-b)\log L+O(1)\) on these heights.

The [true annealed initial-clock bound (3)](polylog-friable-energy-annealed-initial-clock.md)
with \(\beta=1-\eta\) gives
\({\bf E}_t E(A_B(H))\le V^{o(1)}H^{\beta-8b/3+o(1)}\).
Here \(\beta-8b/3=3\alpha_b-\eta-2b/3\).
Markov on the actual macro height dyads, and monotonicity
between them with slack, therefore allow
\(E(A_B(H))\le H^{3\alpha_b-\eta/4}\) simultaneously,
with another \(\exp(-\Omega(L))\) probability loss.
The constants are uniform on the stated \(b\)-interval.

Now run (4)'s argument inside this actual \(B\), with
\(B_1=Q^{\alpha_b}\), \(M=(H/Q)^{\alpha_b}\), and a
fixed \(0<\theta\le\min_{b\in[0,.10]}\alpha_b\) in the
LCM product moment. The label-prefix truncation also
uses only primes of \(B\). The same explicit \(R\)
pays Rankin, AP and literal-divisor errors, and the
contradiction is now to \(H^{3\alpha_b-\eta/4}\).
As \(\log H\asymp L\), this proves first-pair mass at most
\(H^{2\alpha_b}e^{-c_3 L/m^2}
 \le N_H^2e^{-c_4 L/m^2}\) on the first condition in (5).
It is not yet a quadratic estimate.

Multiplying this count by the second, actual row cap
in (5), with \(c_1<c_4/3\), is the step that pays the
quadratic term:
\[
 \sum_{h\ {\rm satisfying}\ (5)}r_H(h)(r_H(h)-1)
        \ll (Q_B(H)+N_H^2)e^{-c_5 L/m^2}.
\]
In the finite integral, \(Q_B\) is in the actual \(X_B\)
and \(N_H^2\) is paid by its same diagonal floor.
On bad palettes the unexpanded strict subcount divided
by \(X_B\) is at most one, so their probability suffices.
There is no quotient of expectations.

This uses a large **old-supported** divisor, not the
missing-prime factorial measure of the earlier thin-row
payment. The permitted row excess \(\exp(c_1L/m^2)\)
is larger, but the divisor condition is substantial:
a divisor only of size \(\exp(L^{.89})\), or large mainly
through missing primes, does not meet it. There is no
claim that the remaining thick energy is forced into (5).

## 7. An explicit uniform row cap in the actual sparse clock

Use the same frozen \(V,y\), macro range \(V^a\le H\le V\) for
fixed \(a>0\), and real Bernoulli palette \(B=B(t)\) as above.
Write \(t=L^{-b}\), \(L=\log V\), and
\(\alpha=(1-2b)/3\). Uniformly for \(b\) in a sufficiently small
fixed interval about \(.067\), outside a set of palettes of
probability \(\exp(-\Omega_a(L))\), the counts at **each** actual
nonzero difference and positive sum satisfy
\[
 r^-_{B,H}(h)\le H^{\alpha-.0048}\quad (h\ne0),\qquad
 r^+_{B,H}(S)\le H^{\alpha-.0048}\quad (S>0)
\]
for all sufficiently large \(V\), simultaneously on the macro
height range. This includes the original squarefree stock by
positivity. It is a fixed-power improvement on the sparse
one-root cardinal bound, not the needed central row estimate.

**The same palette at all cofactor heights.** Use the actual
Rankin event in Section 6, which bounds the full-power
\(B\)-friable stock through \(U\le V\) by
\(U^\alpha\exp(O(L/\log L))\). The initial-clock annealed energy
estimate, also for the full-power stock, is
\[
 {\bf E}_t E(A^{\rm full}_B(U))
    \le V^{o(1)}U^{1-8b/3+o(1)},\qquad 1-8b/3=3\alpha-2b/3.
\]
Here one may weaken its unweighted initial exponent to \(1\).
Take \(\delta=.0435<2b/3\) with uniform slack on the indicated
interval. Markov on physical height dyads down to \(V^{a/4}\)
and monotonicity with slack give
\(E(A^{\rm full}_B(U))\le U^{3\alpha-\delta}\) throughout that
range, on the same good event up to another
\(\exp(-\Omega_a(L))\) probability. In what follows no further
conditioning or change of palette is made.

**The primitive row.** Divide the true gcd of the two endpoints,
which is a divisor of the actual nonzero difference or positive
sum. If that gcd exceeds \(H^{1/4}\), the shorter one-root count
already gives \(H^{3\alpha/4+o(1)}\); divisor-many choices are
absorbed in the ambient subpower. Otherwise the true divided
height \(T\) lies in \([H^{3/4},H]\). Take \(Q=T^\nu\) with
\(0<\nu<1/2\). If the larger primitive root is below \(Q\),
one root determines the other and the Rankin count is cheap.
Otherwise it has an actual \(B\)-supported prefix
\(Q\le q\le yQ\). The opposite root has the corresponding
literal unit residue modulo \(q\): the signed divided gap, or
the divided sum. Primitivity makes this residue a unit.

Split that opposite root into two real \(B\)-friable factors
at height \(U=y\sqrt T\), using the first crossing of \(\sqrt T\)
or the unit factor if no crossing is needed. Both factors are
units modulo \(q\); dropping the product-height condition is
only a positive upper bound. With \(B_r\) the actual short-stock
unit multiplicity in class \(r\bmod q\), the product count at
the specified residue \(s\) is bounded by
\(\sum_{r} B_r B_{s/r}\le\sum_r B_r^2\). Each opposite root
recovers its original mate from the fixed integer row. Thus
we may sum the shorter-stock second moments over the actual
\(B\)-supported \(q\)-menu.

Its physical diagonal costs \(T^{\alpha(\nu+1/2)+o(1)}\).
For the nonzero part let
\(d_Q(j)=\#\{q\in[Q,yQ]: q\mid j,\ q\text{ is }B\text{-supported}\}\)
for the real differences \(0<|j|\le U\). Discard the unit gate
only **after** the preceding Cauchy. The genuine divisor bound
gives \(d_Q(j)\le T^{o(1)}\), and counting actual nonzero
multiples gives
\[
 \sum_{0<|j|\le U}d_Q(j)^2
       \le T^{o(1)} U\,Q^{\alpha-1}.
\]
This does not use a divisor bound at \(j=0\). A second
Cauchy on the actual short-stock differences, with its true
energy at \(U\), now gives exponent
\[
                  (3\alpha-\delta+1)/4+(\alpha-1)\nu/2.
\]
The cofactor height \(U\) lies in \([V^{a/4},V]\) for large \(V\).
Balance the two exponents by
\(\nu=1/2-\delta/(2(1+\alpha))\). The gain is
\(\alpha\delta/(2(1+\alpha))=.004872\ldots\) at the sample, so
\(.0048\) absorbs the uniform subpower errors. Restoring the
gcd sum and both ordinary orderings proves the two stated caps.
No CRT inverse or small-doubling conclusion is needed for
this uniform row estimate.

**Scope in the original norm.** For the strict four-word mass,
the bad-palette contribution is bounded by its actual
probability after division by the same \(X_B\). On good palettes
rows of either physical difference axis of size at most
\(H^{\lambda-2\alpha-\epsilon}\), for fixed \(\epsilon>0\),
cost at most \(N_H^2H^{\lambda-2\alpha-\epsilon}\) by the true
pair first moment. This is negligible in the original macro
height integral. Use ordinary axis symmetry only in the
uncolored positive upper, not as a symmetry of a restricted
cross-coprime family. The resulting sample interval of ordinary
row exponents is about \([.170666-\epsilon,.283866]\);
the cubic-threshold truncation is still conditional on actual
\(Q_B(H)\). In particular a true \(.22\)-thick row is not paid
by this improvement.

## 8. Explicit large old-divisor payments in the actual clock

Freeze \(V,L,y\) and the original finite \(X_B\) as in §7.
Let \(B=B(L^{-b})\), \(\alpha=(1-2b)/3\), and take \(b\) in
a fixed compact subinterval of \((0,.10]\). Let \(0<\delta<
\inf_b 2b/3\) be fixed, and define
\[
 \rho=\frac{\delta}{1+\alpha-\delta},
 \qquad B_j=(1-1/j)\alpha\rho \quad (j\ge2\text{ fixed}).
\]
For any fixed \(a_0>0\), and \(0<\nu<\inf_b(1+\rho)^{-1}\),
the following holds simultaneously at all
\(V^{a_0}\le H\le V\) outside a palette event of probability
\(\exp(-\Omega_{a_0}(L))\) at the actual time. For each
\(D\asymp H^\nu\), the full complete pair moment on the
actual \(B\)-supported label bank satisfies
\[
 \sum_{\substack{D\le d<2D\\p\mid d\ \Rightarrow\ p\in B}}
       \#\{x,x'\in A^{\mathrm{full}}_B(H):x\equiv x'\pmod d\}
            \ \ll\ V^{o(1)}H^{2\alpha}D^{-B_j}.                \tag{6}
\]
We may use a polylogarithmically enlarged bank with the
same exponent. This estimate is on the same actual \(B\)
before and after taking the moment; the diagonal is included.

**Uniform same-clock inputs.** The actual sparse Rankin
event of §6 supplies \(U^\alpha V^{o(1)}\) for full
\(B\)-stocks and the corresponding genuine AP bound. For
nonunit classes divide by the common gcd with the modulus,
preserving the progression length; both statements use
the one Rankin event. These estimates hold up to any fixed
power of \(V\). The literal positive annealed expansion in
[initial-clock §1](polylog-friable-energy-annealed-initial-clock.md#1-positive-expansion-of-shared-and-repeated-valuations)
with unweighted exponent \(1\) yields
\[
 {\bf E}_t E(A_B^{\mathrm{full}}(U))
        \ll V^{o(1)} U^{1-8b/3}
        =V^{o(1)}U^{3\alpha-2b/3}.
\]
For use above \(V\), apply that very expansion at the
auxiliary height \(U\), still with \(L=\log V\), the
same \(t\) and the same \(y\). The unweighted input there
is just the cube of the full frozen Rankin cardinal bound.
The Euler exponent is unchanged, so the bound is uniform
through \(V^{j+3}\) for the fixed \(j\). Markov at ordinary
height dyad endpoints, with part of the fixed
\(2b/3-\delta\) slack, gives \(E(A_B^{\mathrm{full}}(U))\le
U^{3\alpha-\delta}\) simultaneously at the polynomial
cofactor heights below (including \(Zy^j\)). Monotonicity
fills the dyads, and the finitely many polynomial-scale
lower bounds depend on \(a_0,\nu,j\). No new palette is
drawn for an auxiliary height.

**Factorization in the complete moment.** In (6) first
fix the true \(g=(x,d)=(x',d)\), set \(q=d/g\),
\(Q=D/g\), \(T=H/g\), and divide both roots by \(g\).
Their genuine normalized residues are \(q\)-units.
If \(g>\sqrt D\), the AP cap gives at most
\(V^{o(1)}T^{2\alpha}Q^{-\alpha}\) solutions per \(q\),
including the diagonal. The number of actual \(q\)'s is
\(V^{o(1)}Q^\alpha\) (use a constant bound for \(Q=O(1)\)).
Summing over actual \(B\)-supported \(g\)'s costs at most
\(V^{o(1)}H^{2\alpha}D^{-\alpha/2}\).

For \(g\le\sqrt D\), let \(Z=Q^{1+\rho}\). Now \(T>Z\)
by a fixed power, since
\(T/Z=H D^{-1-\rho}g^\rho\).
Greedily factor every true divided root into \(j-1\)
short factors at height \(yZ^{1/j}\), and a last factor
at height \(T/Z^{(j-1)/j}\). Stop a short factor at the
first genuine prime crossing; if the integer is exhausted,
use units for all unused factors. The last bound is at
least 1. All factors are \(q\)-units. Enlarge positively
to the product inventory, with the same \(q\). For factor
\(i\), let \(L_i(q)\) count congruences between its two
\(j\)-fold products. Multiplicative character Parseval
and Hölder over \(U(q)\) bound the divided-root pair
moment by \(\prod_i L_i(q)^{1/j}\). Then use Hölder on
the **same** actual \(q\)-bank. Every \(j\)-fold product
has at most \(V^{o(1)}\) representations, and its literal
integer height is at most \(Zy^j\) for a short factor or
\(T^j/Z^{j-1}\) for the last.

For a short factor, the actual zero gap contributes at
most \(V^{o(1)}Z^\alpha Q^\alpha\) after summing over
\(q\). The ordered nonzero gaps have the form \(qk\);
their menu has size at most \(V^{o(1)}ZQ^{\alpha-1}\)
with divisor-many repetitions. Cauchy with the actual
\(E(A_B^{\mathrm{full}}(Zy^j))\) bounds them by
\[
 V^{o(1)} Z^{(1+3\alpha-\delta)/2}Q^{(\alpha-1)/2}.
\]
By the choice of \(\rho\), both costs are
\(V^{o(1)}Z^{2\alpha}Q^{-\alpha\rho}\).
The long product height \(T^j/Z^{j-1}\) exceeds \(Q\);
the direct AP and label count therefore cost at most
\(V^{o(1)}(T^j/Z^{j-1})^{2\alpha}\) there. Combining the
\(j\) norms gives \(V^{o(1)}T^{2\alpha}Q^{-B_j}\).
The true \(g\)-sum is bounded dyadically by its
\(-\alpha+B_j<0\) exponent. Since \(B_j<\alpha/2\)
at these clock parameters, this proves (6).

**Return to the original four roots.** In a strict word
\((x,x+h,x+k,x+h+k)\) select any of its three actual axes
\(h,k,S=2x+h+k\). Require that the selected positive
integer has a divisor \(\ge H^\nu\) supported on the
actual \(B\), and that the corresponding ordinary
difference or sum row has at most \(H^u\) books. A
genuine divisor prefix gives a label in \([H^\nu,yH^\nu]\).
For a difference the first book is counted by (6).
For the positive sum, use the true congruence
\(x+x'\equiv0\pmod d\): if \(f_d\) counts the actual
residue classes, \(\sum_v f_d(v)f_d(-v)\le\sum_v f_d(v)^2\).
Thus the same first-book upper applies. The first book
fixes the literal row, and the other book has at most
\(H^u\) choices in that row. This is positive overcounting
of the original word, not a transposition of its strict
cross-coprime gate. The bound, allowing any of the three
axes to qualify, is
\[
                       V^{o(1)} H^{2\alpha+u-\nu B_j}.          \tag{7}
\]

* At \(b\in[.0899,.0901]\), take \(\delta=.0585\), \(j=64\),
  \(\nu=.70\), \(u=.2101\). The exponent in (7) is at most
  \(.747828639\ldots<\lambda=.748\), **without a \(Q_B\) gate**.
* At \(b\in[.0669,.0671]\), take \(\delta=.0435\), \(j=64\),
  \(\nu=.32\), \(u=.2441\). It is at most
  \(.818389456\ldots<.81865\). On the actual lower gate
  \(Q_B(H)\ge H^{.81865}\), this gives a relative payment,
  without requiring an upper gate.

The absolute case uses \(X_B\ge1\) in the original
finite height measure. In the relative case use (7)
over the actual \(Q_B(H)\), and
\(\int Q_B\,d\nu(H)/X_B\le1\). On bad palettes apply
this latter pathwise inequality to the original
unexpanded source, not the auxiliary congruences.
The two explicit margins survive the frozen subpower
errors and fixed-height Fubini at the actual time.

The old actual-bank inverse in §6 supplies an
unspecified constant; in the first sample it would need
an explicit first-pair saving exceeding \(.0089\).
Ordinary thin-row counting at that end of the band
requires \(u<.2012\) for absolute payment. In the same
sample at \(b=.09\), an actual \(Q_B\)-bin of exponent
\(.7548\) and three row exponents \(.210\) is not paid by
the thin-axis estimate. Even allowing free returns,
zero gcd costs, and full-height roots in the [single-anchor
erasure ledger](polylog-friable-energy-sparse-fixed-shape-stars.md#19-an-exact-support-erasure-bound-at-an-earlier-clock-band)
in any of the three axes, its untrimmed \(m\)-leaf relative
exponent is at least
\(1/3-.210-.12+m(.7548-3(.210)-.12)>0\).
Here the first root of the erased star is counted in the
full inventory, as in that ledger; counting it in the sparse
inventory while still charging its entire fresh support
would pay for it twice. Merely counting the possible labels
by multiples of the divisor bank gives exponent
\(1-\nu(1-\alpha)\); it does not improve the true thick label
menu in this comparison.

At the high-\(Q_B\) sample \(b=.0669,e=.8187\), use
\((.2440,.2415,.2415)\) for the three axis exponents,
with the new divisor on the \(.2440\) axis.
The old thin-axis threshold is \(.2412333\ldots\); the
old two-thick test in the
[relative transport note](polylog-friable-energy-sparse-fixed-shape-stars.md)
has \(2u_3+u_2=.7295<.72960659\ldots\).
For any distinct anchor and variable axes, the idealized
§19 exponent is
\(1/3-u_{\rm anchor}-4b/3+
 m(e-2u_{\rm var}-u_{\rm anchor}-4b/3)\):
the constant is at least \(.0001333\ldots\) and the
slope is nonnegative. The high-bin comparison is thus
not a transfer of the thin-axis or old single-anchor
payment.

The new divisor need not be a root gcd, a powerful block,
or a common modulus on two axes. For finite arithmetic
checks use all primes at most the stated \(y\). At
\((H,y)=(262144,105)\), the ordered roots
\((20559,120377,68381,168199)\) have
\(h=99818=58\cdot1721\), with old part \(58>H^{.32}\).
At \((H,y)=(33554432,137)\) the roots
\((4885439,12008461,24515733,31638755)\) have
\(S=36524194=185402\cdot197\),
with old part \(185402=2\cdot7\cdot17\cdot19\cdot41>H^{.70}\).
All eight roots in the two respective words are squarefree,
pairwise coprime within each word, and all three pairwise
axis gcds equal 2 in each case. Both marked axes are
squarefree and include a prime outside \(B\). The examples
only distinguish the divisor gate from shared-root,
powerful and common-modulus mechanisms; they do not
test any asymptotic height, multiplicity or \(Q_B\) box.
No large old divisor is forced, and this does not pay
the general thick layer or prove S01.

## 9. A large old divisor on the complementary reading of one book

Use the same squarefree clock and \(\alpha,\delta,\rho,B_j\) of
§8. In a positive original word \((x,x+h,x+k,x+h+k)\), choose
one of the physical books belonging to an actual matching
axis \(m\). If the book is an adjacent pair, \(m=h\) or \(k\)
is its difference and its **complementary reading** \(\ell\)
is its own positive sum. If it is an opposite pair, \(m=S\)
is the common sum and \(\ell\) is its own absolute difference.
Require \(\ell>0\) and a real divisor of \(\ell\) of size
at least \(H^\nu\) supported on \(B\). Nothing is required
of the old divisors of \(h,k,S\) themselves.

Let \(M_m(H)\) count the marked books in this matching row,
where the mark is just the above existence test. Fix
\(0<\zeta<\nu\), and for now keep books with exact endpoint
gcd at most \(H^\zeta\). For every fixed \(\varepsilon>0\),
one good event in the same actual palette gives, uniformly
at the macro heights,
\[
 \sum_m M_m(H)^2
  \ll_\varepsilon H^{P+\varepsilon},\qquad
 P=2\alpha-\nu B_j+\alpha\nu
            +\max\{0,(1-\nu)/3-4b/3\}.                         \tag{8}
\]
No true row multiplicity or lower endpoint height is assumed.
For an original word, the matching row remains the one used
to count its partner; no interchange of the cross-coprime
orientation is needed.

**Two counts on exactly the same marked books.** The first
moment of \(M_m\) is on the physical reading \(\ell\).
A true prefix at \(H^\nu\) and (6) give
\(\sum_m M_m\ll V^{o(1)}H^{2\alpha-\nu B_j}\), also for sums
by the residue reflection used in §8. This counts the
original seed without listing all of its divisor labels.

For a maximum in the other reading \(m\), fix a true
\(g\mid m\) from the exact endpoint gcd. There are divisor-many
choices of \(g\). Divide the seed pair physically by \(g\);
the divided pair is primitive, remains in the squarefree
\(B\)-stock through \(H/g\), and \(\ell/g\) has an actual
\(B\)-supported divisor at least \(H^\nu/g\). Indeed the
original divisor loses at most its gcd with \(g\).
Take its actual prime prefix \(q\) at that reduced scale.
The divided endpoints are units modulo \(q\): a prime
dividing \(q\) and one root would also divide the other.
With the matching \(m/g\) fixed, the complementary gate
forces \(2u\equiv\pm m/g\pmod q\) on a chosen endpoint \(u\).
For each physical role this is at most one class with
step \(q_0=q/(2,q)\). Both physical forms, of slopes
\(+q_0,+q_0\) or \(+q_0,-q_0\), use the same integer index.

Here is the fixed-index moment in this progression,
also for small actual roots. Write \(g=H^\kappa\).
Dyadize the smaller of the two divided roots at \(U=H^a\).
Its interval leaves only \(O(1+U/q_0)\) actual indices.
If \(U\ll q_0\) the count in that dyad is bounded.
Otherwise, in a fixed ordinary moment let \(D\) be the
lcm of the two gcds with the product of all preceding
actual roots. These two overlaps are coprime to \(q_0\).
Recording the two genuine divisors costs \(H^{o(1)}\);
their congruences give one class of indices modulo \(D\),
or no indices. The full frozen smooth count in the
resulting progression is at most
\(H^{o(1)}(1+U/(q_0D))^{1/3}\). If its physical
residue is nonunit, divide the actual common gcd
with the step, leaving the index length unchanged.
Because the current pair is primitive and squarefree,
its fresh union product is at least \(U^2/D\).
Its one literal fresh-flag price therefore yields,
with \(\Gamma=\log_H D\), exponent at most
\[
 \frac{(a-\nu+\kappa-\Gamma)_+}{3}
                    -\frac{2b}{3}(2a-\Gamma)_+ .
\]
For \(\Gamma\ge a-\nu+\kappa\) this is at most zero.
Below that threshold it decreases with \(\Gamma\),
and its value at zero increases with \(a\). Use
\(a\le1-\kappa+o(1)\). This is the same sequential
support argument as the [true indexed cap in §9 of the
shape note](polylog-friable-energy-sparse-fixed-shape-stars.md#9-short-true-index-distances-between-long-primitive-books),
using the minimum-root dyad and the physical step
in both placements. A sufficiently large fixed moment
gives the bound with arbitrary fixed positive slack
uniformly over the polynomial menu of real moduli,
classes, matching readings, minimum-root intervals and
heights. The event is proved without forcing that \(q\)
belongs to the palette; the actual \(B\)-supported
label count is used only now.

That label count contributes \(H^{\alpha(\nu-\kappa)+o(1)}\).
Together with the fixed-index estimate the maximum row
exponent is at most
\[
 \alpha(\nu-\kappa)+
        \max\{0,(1-\nu)/3-(4b/3)(1-\kappa)\}.
\]
As a function of \(\kappa\) both branches decrease:
their slopes are \(-\alpha\) and \(2b-1/3\).
Thus use \(\kappa=0\) in this upper. The maximum
and first moment give (8); the genuine reduction of
\(q\) has not been charged twice.

**Return to the original normalization.** Write \(r(m)\)
for the ordinary matching-row count. The number of
original words in this branch is at most a constant
times \(\sum_m M_m r(m)\). Use Cauchy on this same
\(m\), and then in the original finite height measure
\(d\nu(H)/X_B\). The second squared arm satisfies
\(\int \sum_m r(m)^2\,d\nu(H)/X_B=O(1)\);
it is bounded by the original \(Q_B\) plus the original
\(N_B(H)^2\) diagonal budget. In the first squared arm an
absolute exponent \(P<\lambda\) suffices. On an
actual high-\(Q_B\) lower gate \(Q_B(H)\ge H^{e_-}\),
the weaker \(P<e_-\) suffices, using
\(\int Q_B\,d\nu(H)/X_B\le1\).
The arbitrary fixed local slack is chosen smaller than
these strict gaps. On failed good events pay only the
original positive word count after normalization.

The omitted large genuine gcds cost a fixed power in
this very measure, at every palette in use. For each
\(g\ge V^{a_0\zeta}\), Cauchy over the matching address
and height bounds the contribution by \(O(g^{-\lambda/2})\):
divide the two marked endpoints by \(g\) in their
squared arm, changing the height to \(H/g\) and scaling
the true matching address by \(g\). Its upper endpoint
decreases and the unchanged \(X_B\) bounds the resulting
complete norm. Sum over full frozen smooth \(g\), using
fixed Rankin exponent between \(1/3\) and \(\lambda/2\).
This justifies removing both the gcd restriction and
any macro lower bound on individual roots in the claim.

For \(\zeta=.01,\ j=64\), two explicit clock payments
follow, using the distinct \(\delta\)'s of §8:
\[
\begin{array}{c|c|c|c}
 b\ {\rm range}&\nu& {\rm upper\ on}\ P&
             {\rm budget\ without\ the\ saving\ in\ (6)}\\ \hline
 [.0899,.0901]&.17&.747874956&.750078\\
 [.0669,.0671]&.060&.818328274&.818924
\end{array}
\]
The first is absolute in the first squared arm at
\(\lambda=.748\), with no restriction on \(Q_B\).
The second uses the actual lower gate \(e_-=.81865\)
and no upper gate. There is **no** row-size gate in
either case. The entries in the last column use \(N^2\)
instead of (6) in the first moment, with the same
fixed-index bound. In particular a direct use of the
local cap and Rankin alone does not give these endpoints.

For comparison, at the left ends of these ranges choose
numerical boxes \((e,u)=(.7495,.2032)\) and
\((.8187,.24140)\), respectively, with all three actual
matching-axis exponents \(u\). These \(u\)'s exceed the
ordinary thin-axis threshold \(e-2\alpha\) but are below
the old maximum marked-row caps
\(.203278\) and \(.24145733\ldots\), respectively.
The idealized single-anchor budget of §19 is still
positive, even choosing any two axes and allowing free
returns and full-height roots:
\(1/3-u-4b/3+m(e-3u-4b/3)>0\) for any leaf count \(m\).
The old two-thick budget on these equal exponents also
does not pay the boxes. These compare the calculated
budgets, not a claim that either box has asymptotic
mass. A single complementary reading need not share
a large divisor with a matching axis; nor is a short
height or a short physical separation inferred. The earlier
[common crossed-sum divisor](polylog-friable-energy-sum-cross-sum-rough-divisibility.md)
requires one large modulus on both readings of its factorized
half, not just on the complementary reading here.

For an arithmetic separation use \(H=262144,\ y=105\)
and \(B\) the primes at most \(y\). The true roots
\((20995,145337,56357,180699)\) are squarefree and pairwise
coprime. Their matching readings
\((124342,35362,201694)=(h,k,S)\) each have old part
exactly 2. But the first \(h\)-book has sum \(166332=
996\cdot167\), with squarefree old divisor
\(498=2\cdot3\cdot83>H^{.17}\). This finite check
separates the new gate from a marked matching axis;
it does not verify a thick dyad, a typical palette or
an asymptotic geometric condition. If all complementary
readings lack such divisors as well, this argument
provides no payment. S01 remains open.

## 10. Two coprime old pieces on the same true book

Keep §9's actual matching address \(m\) and complementary
reading \(\ell>0\) on one physical book. Require actual
coprime \(B\)-supported divisors \(d_1\mid m,\ d_2\mid\ell\),
of size at least \(H^{v_1},H^{v_2}\), respectively, for
fixed positive \(v_1,v_2\). The two divisors are on the
**same** seed book. Put \(\theta=v_1+v_2\) and require
\(\theta<\inf_b(1+\rho)^{-1}\) for §8. Neither individual
divisor need reach the respective §8 or §9 sample threshold.

For each fixed \(\varepsilon>0\), the same-clock good-event
bound on the first squared arm of §9 now has exponent
\[
 P_{\rm joint}
      =2\alpha-\theta B_j+\alpha v_2
                  +\max\{0,(1-v_2)/3-4b/3\}
\]
up to \(\varepsilon\). In particular \(P_{\rm joint}<\lambda\)
pays this part with no \(Q_B\) gate, and
\(P_{\rm joint}<e_-\) pays it on the actual lower gate
\(Q_B(H)\ge H^{e_-}\). There is no actual row-size or
minimum-root gate. On the active local branch the criterion
for absolute payment is the single inequality
\[
          B_jv_1+(B_j+2b/3)v_2 > 1-8b/3-\lambda.
\]
Replace \(\lambda\) by \(e_-\) for the high-\(Q_B\) criterion.
Thus the total is not an intersection of two separately
payable estimates.

**One signed congruence for the original seed.** Independently
truncate each actual divisor by a prime prefix at its stated
scale. The retained parts remain coprime, and their product
\(q\) is \(B\)-supported in
\([H^\theta,y^2H^\theta]\). If \(u,v\) are the roots of the
book, the difference divisor says \(u\equiv v\) and the
sum divisor says \(u\equiv -v\), on their respective moduli.
The roles swap when the matching address is a sum.
The true CRT multiplier \(\sigma\) is a unit modulo \(q\)
with \(\sigma^2=1\). At a fixed actual \(q\) there are
at most \(2^{\omega(q)}\) sign allocations: its entire
prime power occurs in just one of the two coprime parts.
This bound is subpower, including when \(2\) occurs.
For each allocation the true residue counts satisfy
\(\sum_r f_q(r)f_q(\sigma r)\le\sum_r f_q(r)^2\).
Multiplication by the unit is a permutation of **all**
residue classes; neither root has to be a unit in this
first-moment upper.

Thus apply (6) once on the actual combined \(q\)-bank,
with no separate divisors' menu and no new flag conditioning.
The first moment of the marked books is
\(\ll V^{o(1)}H^{2\alpha-\theta B_j}\).
For the pointwise maximum in a fixed matching row, ignore
\(d_1\) and use the **same** local bound from §9 at \(v_2\).
In particular the small actual seed gcd is divided only in
that maximum, with its \(H^{v_2}/g\) prefix and \(H/g\)
height; large seed gcds are paid by the same original
integral tail there. Multiplying this maximum by the first
moment is an upper bound on the squared count of the same
marked books in the same palette. Cauchy against the true
matching row and the original finite \(d\nu(H)/X_B\)
proceed exactly as in §9. This preserves the original
physical \(C_\perp\) gate and does not multiply two independent
congruence probabilities.

One can also state the gate using full old parts of
the two readings. Their gcd divides \(2\gcd(u,v)\), since
both readings are \(u+v\) and \(|u-v|\).
Allocate each prime power to the reading with the
larger valuation, counting the entire power in just one.
Each reading loses at most that common gcd. Thus on
\(g\le H^\zeta\), a fixed extra margin above \(v_i+\zeta\)
for both old parts suffices for the coprime gate,
for large \(H\). This is an exact way to use two moderate
old parts, not an assumption that those parts are disjoint.

**Two strictly joint ranges.** Use \(j=64\) and the respective
\(\delta\)'s of §8. The last column retains the same maximum
but applies the §9 first-pair bound only on \(d_2\).
\[
\begin{array}{c|c|c|c}
 b\ {\rm range}&(v_1,v_2)&{\rm upper\ on}\ P_{\rm joint}&
                {\rm complementary\ mark\ only}\\ \hline
 [.0899,.0901]&(.12,.15)&.747777714&.749332804\\
 [.0669,.0671]&(.06,.047)&.818441421&.819037148
\end{array}
\]
The first is below \(\lambda=.748\); the second is below
the unchanged original lower gate \(e_-=.81865\).
These are first squared arm exponents, not pointwise
four-root-count exponents.

For a same-budget comparison set all three matching-axis
row exponents to \(u=.20440\) at \(b=.0899,e=.74915\),
and to \(u=.24190\) at \(b=.0669,e=.8187\), respectively.
Using an individual mark and this row upper in (7)
gives, respectively, \(.74964491/.74925614\) and
\(.81877094/.81890001\) for the matching/complementary mark.
The matching-only and complementary-only bounds both
exceed the reference in these boxes; the complementary
squared-arm budget above exceeds it as well. Neither the
ordinary thin-axis test nor the old two-thick or even
idealized single-anchor §19 calculation pays those numerical
boxes. This compares the stated estimates, not an assertion
of nonoverlap with every possible additional geometric cut.
In particular the earlier
[common crossed-sum modulus](polylog-friable-energy-sum-cross-sum-rough-divisibility.md)
is not this gate: the two large contributions here use
coprime pieces with opposite signs, not one large modulus
common to the two readings.

For a finite separation take \(H=262144\), \(y=105\), and
the actual palette
\(\{5,7,13,17,19,29,31,37,41,53,59,71,73,97\}\).
The distinct squarefree roots
\((14573,115333,38471,139231)\) are pairwise coprime.
The matching addresses \(h,k,S\) are
\((100760,23898,153804)\), with old parts \((5,7,7)\).
The four adjacent-book sums and two opposite-book gaps,
in that order, are
\((129906,177702,53044,254564,124658,76862)\);
their old parts are \((7,7,1,1,1,1)\).
All nine old parts are below \(H^{.17}\). The first \(h\)-book
has the true coprime \(5\mid100760,\ 7\mid129906\),
above \(H^{.12}\) and \(H^{.15}\), respectively. This checks
arithmetic noncontainment, not any typical-event,
height-asymptotic, row or \(Q_B\) claim.

Words lacking an adequate coprime pair of old pieces on
every book still need a new estimate. S01 remains open.

## 11. A radical versus squarefull split on the original word

In the same squarefree clock, put
\(D_B(u)=\prod_{p\in B}p^{v_p(u)}\) and
\(R_B(u)=\operatorname{rad}D_B(u)\) for a nonzero actual
reading \(u\). Read the three matching axes \(h,k,S\) and
the six complementary readings of §9. All readings here
are positive; zero differences are not marked. At each
fixed actual time the following union of original strict
words is paid by a fixed power in the original finite norm:
\[
\begin{array}{c|c|c|c|c}
 b\ {\rm range} &
 R_B(u)\ {\rm on\ any\ of\ the\ nine} &
 D_B(u)\ {\rm on\ a\ complementary\ reading} &
 D_B(u)\ {\rm on\ a\ matching\ reading} &
       {\rm actual}\ Q_B\ {\rm condition}\\ \hline
 [.0899,.0901]&\ge H^{.0396}&\ge H^{.0796}&\ge H^{.1046}&{\rm none}\\
 [.0669,.0671]&\ge H^{.0106}&\ge H^{.0206}&\ge H^{.0276}&\ge H^{.81865}.
\end{array}
\]
Any one of the three arithmetic columns suffices. No
individual lower root height or row-size gate is imposed.
The cuts are in the same actual palette \(B\) as the
original \(Q_B,X_B\).

Use \(\zeta=.0001\) and first pay any of the six actual
gcds above \(H^\zeta\). Use the deterministic integrated
gcd tail from §9, pairing the indicated two slots by
their true matching difference or sum and dividing both
roots by the actual gcd. This leaves the original
\(X_B\), and the discarded normalized expectation is
a fixed power at macro heights.

### The readout's old radical: free flags or occupied flags

Let \(\epsilon=.0005\). Fix a **literal four-root word**
and condition on its entire support being present in \(B\).
Primes dividing a chosen reading \(u\) but no root
have independent \(t\)-flags under this conditioning
before the reciprocal tilt. The event that their old
product exceeds \(H^\epsilon\) is increasing. The
conditional probability is at most
\[
        2^{\omega(u)}t^{\epsilon\log H/\log y}
                             =H^{-(2b/3)\epsilon+o(1)},
\]
by choosing a subset of actual free primes and using
\(p\le y\). The original reciprocal \(1/X_B\) is
decreasing, so Harris bounds the weighted occurrence by
this factor times the original conditional expectation
of \(1/X_B\). Restore the support probability and sum
only over the original true words. The pathwise
\(\int Q_B\,d\nu(H)/X_B\le1\) pays the normalized free
tail. No independence of the roots or substitution of
a ratio of expectations is used.

If \(u\) is a matching reading, any prime dividing it
and present in a root divides both endpoints of one of
its true books. Its occupied product is thus at most
\(H^{2\zeta}\). A matching radical in the table forces the
free branch. For a complementary reading \(\ell\), fix
its seed book \((u,v)\). Any prime of \(\ell\) occupied
in the seed divides both seed roots. Its product is at
most \(H^\zeta\). If the free branch does not apply,
the opposite book has an occupied radical at least
\(H^\nu\), with \(\nu=.039\) or \(.010\), respectively.
These are actual primes in the opposite roots; there is
no inference from congruences on a proxy word.

**Pay the occupied branch absolutely in expectation.**
Fix the two seed roots first. Enumerate a true squarefree
\(d\mid\ell\), \(d\ge H^\nu\), from the occupied product;
allocate every prime of \(d\) to one opposite endpoint
it really divides, only once if both are eligible. The
divisor and allocation menus cost \(V^{o(1)}\) per seed.
The opposite true matching reading fixes the second
endpoint once the first is chosen. The fixed allocation
gives one compatible physical class modulo \(d\),
with either parallel or opposite slopes. There is no
requirement that the class be a unit. The full frozen
smooth AP count follows after dividing the actual
residue-step gcd, leaving the index length unchanged.

For squarefree roots with the six gcds trimmed, the
literal Bernoulli membership probability is at most
\(V^{o(1)}H^{6s\zeta}(uvzw)^{-s}\), where \(s=2b/3\).
Indeed the union product of the prime supports is at
least the four-root product divided by the product of
the six pairwise gcds. This pays all flags **once**,
including the primes of \(d\). Weighted Rankin on the
unrestricted seed pair costs \(V^{o(1)}H^{2\alpha}\).
On the true dyad of the smaller opposite root of size
\(U\), the number of starts is at most
\(V^{o(1)}(1+U/d)^{1/3}\), and their pair weight is at
most \(U^{-2s}\). On \(U\le d\) this is bounded; on the
active branch the exponent \(1/3-2s>0\) makes \(U=H\)
the worst. Thus the occupied expected count has
exponent at most
\[
      2\alpha+6s\zeta+\max\{0,(1-\nu)/3-2s\}.
\]
The worst values are \(.747302627\) and \(.818293427\),
respectively, up to the frozen subpower error.
In the first case \(X_B\ge1\) suffices. In the second,
use the [original finite terminal bridge](polylog-friable-energy-sparse-fixed-shape-stars.md)
on the true \(Q_B\ge H^{.81865}\) gate: monotonicity gives
\(X_B\gg Q_B(H) H^{-\lambda}\min(1,\log(V/H))\).
Applying this inequality before the expectation, and
integrating up to \(V(1-V^{-4})\), costs only \(O(L)\).
The last remaining height interval is harmless by the
trivial \(O(V^3)\) word count and \(X_B\ge1\).
This bridge is not a bound on \({\bf E}X_B\).

### Small radical and large full old part of a complementary reading

If the first column's radical test fails but the full
old part of a complementary reading passes, the actual
squarefull product of its old prime powers of exponents
at least two is at least \(H^\nu\), with \(\nu=.040\)
or \(.010\), respectively. Indeed it is at least
\(D_B(\ell)/R_B(\ell)\). A genuine squarefull prefix
at \(H^\nu\) costs an overshoot of at most \(y^2\), starting
each new prime with \(p^2\) and then inserting single powers.

On the same good sparse Rankin event, the squarefull
\(B\)-supported moduli of size \(D\) have menu
\(V^{o(1)}D^{\alpha/2}\): Rankin at \(\alpha/2\) has
Euler logarithm \(O(\sum_{p\in B}p^{-\alpha})=o(L)\).
For fixed \(q\) in the bank, the true equal-residue
pair count is \(\ll V^{o(1)} H^{2\alpha}q^{-\alpha}\)
by the nonunit AP cap, and the sum case is bounded by it
by residue reflection. Thus the total marked-seed first
moment on the actual complementary reading costs
\(V^{o(1)}H^{2\alpha-\alpha\nu/2}\).

For the maximum in the matching reading use the
fixed-index argument of §9. Divide by the exact seed
gcd \(g\le H^\zeta\), recovered divisor-many from \(m\).
Dividing the complementary integer by \(g\) and then
discarding residual valuations one loses at most \(g^2\)
from the squarefull product, prime by prime.
Consequently the normalized primitive pair has a genuine
squarefull prefix at \(H^\nu/g^2\). Its two roots are
units at this modulus, and the real matching reading
again specifies the residue by the coefficient \(2\),
with only a constant loss at that prime. Write
\(\kappa=\log_H g\).
The true index length is now at most \(H^{1-\nu+\kappa}\),
while the two reduced roots are bounded by \(H^{1-\kappa}\).
Using the minimum-root dyad in the same true index
moment as in §9, the maximum row exponent is bounded by
\[
 \tfrac{\alpha}{2}(\nu-2\kappa)
      +\max\{0,(1-\nu+\kappa)/3-2s(1-\kappa)\}.
\]
The two affine slopes in \(\kappa\) are \(-\alpha\) and
\(2b\), respectively. The maximum times the first
moment therefore bounds the same squared marked-row
arm by exponent \(1-8b/3-\nu/3+2b\zeta\) here.
Its worst values are \(.746951314\) and \(.818280047\).
Both strict margins pay via the actual finite Cauchy
comparison in §9, without a row bound. The good event
is for the same \(B\); its complement is paid only on
the original word count.

### Small radical and large full old part of a matching reading

If the radical test fails but a matching full old part
passes, the same quotient by the radical supplies a true
squarefull prefix \(q\) at \(H^\nu\), with \(\nu=.065\)
or \(.017\), respectively. Here count the literal union
of the four root supports **and** the support of \(q\).
Any prime common to the roots and \(\operatorname{rad}(q)\)
divides both roots of a true matching book. The total
overlap is at most the product of the two matching gcds.
Thus the joint probability is bounded by
\[
 V^{o(1)} H^{8s\zeta}
       (uvzw)^{-s}\operatorname{rad}(q)^{-s}.
\]
The six root overlaps and the two possible matching
gcds are the only losses in this bound. We do not
condition on the prefix a second time.

For each \(q\), choose one actual endpoint from each
matching book; weighted Rankin costs \(V^{o(1)}H^{2\alpha}\).
The other two roots are affine functions of the **same**
matching reading \(m\), which runs through multiples of
\(q\). If \(m\) is a positive sum, use that orientation
directly; for a difference record the two roles. The
dyad of the smaller moving root of size \(U\) gives
the actual progression bound \(V^{o(1)}(1+U/q)^{1/3}\)
for that root, and both moving weights contribute at most
\(U^{-2s}\). This gives
\(\max(0,(1-\nu)/3-2s)\) as before, without a bound on
the actual row size.

The weighted full-frozen squarefull menu
\(\sum_{q\asymp H^\nu}\operatorname{rad}(q)^{-s}\) is
\(\ll V^{o(1)}H^{\alpha\nu/2}\): Rankin at \(\alpha/2\)
has local leading term \(p^{-s-\alpha}=p^{-1/3}\).
The prefix bank may include its genuine \(y^2\)
overshoot. The expected exponent is therefore at most
\[
       2\alpha+8s\zeta+\alpha\nu/2+
                   \max\{0,(1-\nu)/3-2s\}.
\]
The worst values are \(.747533447\) and \(.818423247\).
Use the absolute normalization or the actual high-bin
terminal bridge as in the radical branch. Unlike the
matching-gap upper that multiplies a first moment by
a maximum row, this count keeps the two moving roots in
one genuine progression and charges their joint flags.

### Scope and arithmetic checks

The preceding [opposite-diagonal content](polylog-friable-energy-opposite-diagonal-content.md)
calculation already uses an occupied factor in the
opposite roots and a literal weighted AP estimate for
its prescribed diagonal sector. The new conclusion
unifies the free and occupied sources of an entire
radical gate across all nine readings, including
adjacent-book sums, with no root-lower cut. The earlier
[power-full gap bound](polylog-friable-energy-power-full-gaps.md)
uses a marked actual common difference and a row upper;
here the complementary squarefull bound uses a matching
squared arm, and the matching squarefull bound uses two
literal moving roots. Neither needs a row upper. This
comparison does not assert disjointness from all older
local geometric conditions.

At \(H=262144,y=105\), take \(B\) to be the union of
the prime supports of the true roots
\((13243,69967,43165,99889)\). They are pairwise coprime
and squarefree. All matching and opposite-diagonal
old parts are 1; the first adjacent seed sum \(83210\)
has old part 5, occupied in the opposite root \(43165\).
This distinguishes the new occupied orientation from
the old opposite-diagonal gate.

At \(H=268435456,y=149\), take the primes of
\((14196209,124733431,74947589,185484811)\) and adjoin 2.
The roots are pairwise coprime and squarefree and all
nine old radicals equal 2, below \(H^{.0396}\).
The first adjacent seed sum \(138929640\) has full old
part 8, above \(H^{.0796}\), and all nine full old parts
are below \(H^{.17}\). It illustrates the squarefull
alternative even when the radical arm and the earlier
large complementary gate are absent. These are finite
arithmetic separations only, not clock or asymptotic
lower bounds. Nothing forces either alternative in a
general word; S01 remains open.

## 12. A frozen smooth divisor need not be an old flag

Keep the squarefree clock, \(H\in[V^{a_0},V]\) for fixed
\(a_0>0\), and the original \(Q_B,X_B,d\nu\) from §11. Let
\(s=2b/3\), \(\alpha=1/3-s\), and let \(b\) range over a fixed
compact subinterval of \((0,1/2)\). Fix \(0<\nu_0<1\). A marked
reading \(m\) is a **literal** positive difference or positive
sum of a pair of actual roots, with a divisor \(d\ge H^{\nu_0}\)
all of whose primes lie in the full frozen cutoff. The divisor
may have none of its primes in the current palette \(B\).

There is a fixed \(\eta>0\), uniform on these bands, for which
the expected first moment of these actual squarefree pairs is
\[
                 \ll V^{o(1)}H^{2\alpha-\eta}.                 \tag{12}
\]
This includes nonprimitive pairs. In an original strict
cross-coprime four-root word, use any one of the three actual
matching axes \(h,k,S\). If the selected axis is marked and its
ordinary row in the **same** \(B,H\) has at most \(H^u\) books,
the corresponding positive source \(Y_B(H)\) satisfies
\[
                     {\bf E}_tY_B(H)\ll V^{o(1)}H^{2\alpha+u-\eta}.
                                                                  \tag{13}
\]
Consequently this source is small by a fixed power in the
original normalized macro-height integral if
\(2\alpha+u-\eta<\lambda\) with fixed slack. On the original
gate \(Q_B(H)\ge H^e\) the corresponding relative condition is
\(2\alpha+u-\eta<e\) with fixed slack.

**Full-cutoff and squarefree weighted pairs.** For a temporary
macro height \(T\), the old nonzero difference theorem (1)
counts full-cutoff marked pairs with a fixed power saving over
\(T^{2/3}\). Use a genuine smooth prefix at \(T^\theta\), with
fixed \(0<\theta<\nu_0/2\) and \(\theta<1\), whenever the original
divisor is at least \(T^{\nu_0/2}\). The prefix lies in
\([T^\theta,yT^\theta]\) and still divides the reading. For a
positive sum and a fixed such modulus \(q\), let \(f_q(r)\)
count the full-cutoff stock in the actual residue \(r\). The
opposite-residue count \(\sum_r f_q(r)f_q(-r)\) is at most
\(\sum_r f_q(r)^2\). The nonzero physical differences in the
last sum are paid by (1) over the same prefix menu. Its actual
diagonal contributes at most \(V^{o(1)}T^{(1+\theta)/3}\),
also power-small. This proves the required full-cutoff
positive-sum pair bound, allowing nonunit classes, with a
common saving \(\delta>0\) for both signs.

For primitive squarefree pairs \((a',b')\) the literal
inclusion probability is at most
\(V^{o(1)}(a'b')^{-s}\), since their supports are disjoint and a
prime in the frozen cutoff contributes a factor \(t=L^{-b}\).
The weighted stock through any \(U\le V\) is
\(\ll V^{o(1)}U^\alpha\) by Rankin and dyadic summation.
If either root is below \(T^{1-\mu}\), this gives the pair
exponent \(2\alpha-\alpha\mu\). If both are above it, use the
full-cutoff marked-pair bound, with exponent
\(2\alpha-\delta+2s\mu\). Decrease the fixed \(\delta\) if needed
and put \(\mu=\delta/(\alpha+2s)\in(0,1)\). Both branches save
\(\alpha\delta/(\alpha+2s)\), uniformly positive on the
specified clock band.

Now fix \(g=\gcd(a,b)\) in the original squarefree pair. Write
\(a=ga'\), \(b=gb'\). The three squarefree supports of
\(g,a',b'\) are disjoint, so the price is
\(V^{o(1)}g^{-s}(a'b')^{-s}\), charging the shared support once.
For \(g\le H^{\nu_0/2}\), the true divisor \(d/(d,g)\) of the
reduced reading is at least \(H^{\nu_0/2}\ge (H/g)^{\nu_0/2}\).
Apply the primitive weighted count at the actual macro height
\(T=H/g\); its cutoff is still frozen and lies within a fixed
multiple of \((\log T)^{3/2}\). Choose the retained saving
\(\eta\) below the primitive saving and below
\(\alpha\) uniformly. The \(g\)-sum is subpower since
\(2\alpha+s-\eta=1/3+\alpha-\eta>1/3\).
For \(g>H^{\nu_0/2}\) drop the mark and use the two weighted
stocks at the shorter height. The total is at most
\[
 V^{o(1)}H^{2\alpha}
     \sum_{\substack{g>H^{\nu_0/2}\\g\ {\rm smooth}}}g^{-(1/3+\alpha)}
 \ll V^{o(1)}H^{2\alpha-\alpha\nu_0/4},
\]
using Rankin with the power \(\alpha/2\). This proves (12) on
taking \(\eta\) strictly below both savings. No flag of the
modulus was conditioned present in this argument.

**Return to the original norm.** Choosing the first marked
book fixes its real reading. The other complete book has
at most \(H^u\) choices in that row; differences and unordered
positive-sum books recover original positions with bounded
multiplicity. The three possible axis choices are a bounded
positive union. This only changes the order of counting:
an original \(C_\perp\) word is not assumed to satisfy a
transposed coprimality mask. The row cap is used pointwise
before taking the expectation of the first-book count, so
there is no product of the two books' membership probabilities.

For the absolute case integrate using \(X_B\ge1\). For the
relative case, apply the actual terminal lower bound
\[
 X_B\ge Q_B(H)H^{-\lambda}
           \frac{1-(H/V)^\lambda}{\lambda}\qquad(H<V)
\]
before expectation. Away from the final interval
\(V(1-V^{-6})<H\le V\) the terminal factor costs only
\(\int_{V^{a_0-1}}^{1-V^{-6}}dz/[z(1-z^\lambda)]\ll\log V\).
On that final interval the
original \(Y_B\ll V^3\) and \(X_B\ge1\) suffice. This is a
comparison to the same \(X_B\), not a ratio of expectations.

This extends the ordinary first-moment row threshold
\(u<e-2\alpha\) (or \(u<\lambda-2\alpha\) absolutely) by a
positive **symbolic** amount on the indicated marked sector.
Unlike §8, the divisor in this sector need not belong to the
old palette. No numerical saving at a particular clock or
claim of forced coverage is made. A finite arithmetic
separation is \(V=2^{48}\), \(H=2^{24}\),
\(y=\lfloor(\log V)^{3/2}\rfloor=191\), with four roots
\((675371,2828021,4577131,6729781)\). They are pairwise
coprime and squarefree, and \(h=2152650=150\cdot113\cdot127\).
Taking \(B\) to be just the union of their supports, the
divisor \(113\cdot127>H^{.57}\) is entirely absent, and the
nine readings in §11 have old part \(1\). This checks only
that the arithmetic predicates differ, not any \(Q_B\) or
row-thickness gate or asymptotic nonemptiness. In particular
the polynomial threshold is not a stretched tail bound for
the actual missing-prime count on a general \(h\). S01 remains
open.

## 13. A true endpoint divisor on a shifted reading

Keep the original squarefree stock \(A_B(H)\), frozen
\(y\ll L^{3/2}\), \(L=\log V\), \(t=L^{-b}\), and actual
\(b\in[.0669,.0671]\). Use the original \(X_B,d\nu(H)=H^{-\lambda}dH/H\)
with \(\lambda=.748\) on a fixed macro range \(V^{a_0}\le H\le V\).
Write \(s=2b/3,\ \alpha=1/3-s,\ c_2=1/3-2s\).

Select one original primitive cross-shore book \((x,y_1)\).
For the difference axis take \(x<y_1\) and
\(T=y_1-x=h>0\); for the sum axis take either order and
\(T=x+y_1=S>0\). Write \(T=\epsilon x+y_1\) with
\(\epsilon=-1\) or \(+1\) accordingly. Require actual divisors
\[
 q\mid x,\quad q<x,\qquad r\mid y_1,\quad r\ge H^\nu,\qquad
                    r\mid x/q-1 .                              \tag{13}
\]
The root \(y_1\) need not have any prescribed lower height.
The divisor \(r\) may be proper, but the proof also allows
\(r=y_1\) when feasible. The strict condition \(q<x\) prevents
the zero cofactor reading. With \(j=(x/q-1)/r\ge1\), one has
\(qrj\le H\), \((r,T)=1\) by primitivity, and
\(r\mid T-\epsilon q\). This last integer is \(h+q>0\) or
\(S-q>0\) in the stated orientations. In particular this is
not an old-divisor gate on the unshifted true address.

Work on the simultaneous Rankin and
[true affine shape good events](polylog-friable-energy-sparse-fixed-shape-stars.md#put-the-deterministic-saving-on-the-actual-fresh-cofactors)
for the same actual \(B\) at this time. For two nonproportional
positive affine forms in an integer interval the latter
gives the index exponent at most \(c_2\), after dividing exact
fixed contents, since
\((c_2-\varepsilon_0)/(1-3\varepsilon_0)\le c_2\).
The subpower notation below permits arbitrarily small fixed
slack in the good-event bounds, chosen before the limit.

Use actual dyads \(r\asymp H^\rho\), \(j\asymp H^\theta\);
thus \(\rho+\theta\le1+o(1)\). For one dyad let \(m_T\)
count marked true books at address \(T\), allowing the true
mark multiplicity for an upper bound. Fixing \(x\) gives
only divisor-many choices of \(q\mid x\) and \(r\mid x/q-1\).
The actual cofactor \(y_1/r\le H/r\) is in \(B\), and
determines \(y_1\) and \(T\). Hence
\[
                       \sum_T m_T\ll H^{\alpha(2-\rho)+o(1)} .
\]
For the maximum row, the same nonnegative count admits two
different orders:

* Fix \(q\le H^{1-\rho-\theta+o(1)}\), then
  \(r\mid T-\epsilon q\), with only a divisor menu for \(r\).
  The actual smooth roots \(x/q=1+rj\) and
  \(y_1/r=(T-\epsilon q)/r-\epsilon qj\) are two
  nonproportional affine forms in the same \(j\)-interval.
  Their determinant is \(T\), up to sign. This costs the row
  exponent \(L_1=\alpha(1-\rho)-s\theta\).
* Fix \(j\), then count the actual \(r,1+rj\) together in the
  \(r\)-dyad, costing \(H^{c_2\rho+o(1)}\). For each such
  \(r\), write \(q=q_0+ri\) in the actual class
  \(q\equiv\epsilon T\pmod r\). Now \(q\) and
  \(y_1/r=(T-\epsilon q(1+rj))/r\) are actual affine
  roots on the same integer indices, again with determinant
  \(\pm T\). Their index length is
  \(O(1+H^{1-2\rho-\theta+o(1)})\). This gives the row
  exponent \(L_2=\theta+c_2(\rho+(1-2\rho-\theta)_+)\).

In each use of the shape bound both roots are required in
the same palette. Fixed contents may be stripped for the
upper bound; they do not make the forms proportional. No
independence between the two orders or between the books is
asserted.

For \(\rho\le .3\), split at
\(\theta_*=s(1-\rho)/(1-c_2+s)\), which lies below
\(1-2\rho\). Use \(L_2\) below this split and \(L_1\) above.
With the first moment this bounds \(\sum_T m_T^2\) by
\[
 H^{\,\alpha(3-2\rho)-s^2(1-\rho)/(1-c_2+s)+o(1)} .
\]
For \(\rho>.3\) the crude \(\alpha(3-2\rho)\) suffices.
Sum the true dyads by Cauchy, at logarithmic cost. The worst
exponents for the total square mass are
\[
 \begin{array}{c|c}
 \nu & \text{square-mass exponent at }b=.0669\\ \hline
 .202 & .7475687031\\
 .079 & .8182914480 .
 \end{array}
\]
The expression decreases with \(\rho\) on the relevant
interval, and with \(b\) across the band.

A source word meeting (13) supplies its marked book and its
other actual book at that same \(T\), with only a bounded
choice of roles. Let \(Y\) be the original strict subcount.
Dropping the source mask only for a positive upper count, real
row Cauchy gives \(Y\ll(E(A_B)\sum_T m_T^2)^{1/2}\), up to
the bounded union over axes. Both the difference and ordered
sum row squares are bounded by the ordinary energy, including
its diagonals. For \(\nu=.202\) take height Cauchy in the
same measure \(d\nu/X_B\): the energy factor has bounded
integral by \(E=Q_B+O(|A_B|^2)\), and \(X_B\ge1\) pays the
square-mass factor since its exponent is below \(.748\).
There is **no \(Q_B\) gate** here. For \(\nu=.079\) use the
**actual** lower gate \(Q_B(H)\ge H^{.81865}\) instead:
\(Y/Q_B\) saves a fixed power pointwise on the good event,
then \(\int Q_B\,d\nu/X_B\le1\). On exceptional palettes
charge only the original normalized positive source. These
arguments preserve the original \(C_\perp\) orientation.

For a finite arithmetic check take \(V=2^{145}\),
\(y=\lfloor(\log V)^{3/2}\rfloor=1007\), \(H=1007^3\), and the
strict word \((518453291,583437083,662175341,727159133)\).
The four disjoint prime supports are
\((701,857,863),(659,929,953),(733,919,983),(809,907,991)\).
For its first difference book, \(q=857,r=659,j=918\), and the
actual \(h=64983792\). The old parts of the nine unshifted
readings of §11 are all \(1\) for the palette consisting of
these supports. This only separates the arithmetic predicates:
it does not verify any \(Q_B\) regime or asymptotic coverage.
In particular a signed congruence between two divisors of
\(x\) is not the positive condition \(r\mid x/q-1\), and this
mark is not known to be forced in general. S01 remains open.

## 14. A uniform rough-modulus cap for actual residue menus

Keep the squarefree stock \(A_B(H)\), the frozen cutoff
\(y=L^{3/2}\), and the actual Bernoulli time \(t=L^{-b}\).
Write \(s=2b/3\), \(\alpha=1/3-s\), and \(c_2=1/3-2s\).
In the numerical applications below \(b\in[.0669,.0671]\).
All heights lie in \(V^{a_0}\le H\le V\) with fixed \(a_0>0\),
and the finite measure and normalizer are the original
\(d\nu(H)=H^{-.748}dH/H\) and \(X_B\).

For every fixed \(C_0,\epsilon,A_0>0\), outside a palette event
of probability \(O(V^{-A_0})\) at each such time, one has
simultaneously for all these heights, all \(q\le H^{C_0}\)
whose prime divisors exceed \(y\), and all \(a\bmod q\),
\[
 \#\{n\in A_B(H):n\equiv a\bmod q\}
 \ll H^\epsilon(1+H^\alpha q^{-1/3}).                      \tag{14}
\]
Any nonunit class for \(q>1\) is empty. The modulus need not
be prime, squarefree, or chosen independently of the actual
palette. The scale bound on \(q\) is fixed before the moment
order is chosen.

**Literal fresh support in a true residue class.**
Take a fixed ordinary moment of the count for a predetermined
\(H,q,a\). At each step let \(P\) be the product of the preceding
actual roots, and fix the exact \(D=(n,P)\) from its divisor
menu. This costs \(V^{o(1)}\) choices at fixed order. All roots
are squarefree, so the still-unpaid support is exactly that of
\(u=n/D\). Since \(q\) contains no allowed prime, \(D\) is a
unit modulo \(q\) and \(u\equiv aD^{-1}\pmod q\), with
\(u\le H/D\). No progression for an unrestricted residue is
substituted.

On a dyad \(U\le u<2U\), the complete unweighted frozen
unit-progression count is \(V^{o(1)}(1+U/q)^{1/3}\) by the
true smooth-prefix argument in the
[primitive envelope](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
Its literal fresh price \(t^{\omega(u)}\) is at most \(U^{-s}\),
since \(u\) is squarefree and all its primes are at most \(y\).
Sum the actual dyads: those below \(q\) cost \(V^{o(1)}\), and
those above \(q\) cost \(V^{o(1)}(H/D)^\alpha q^{-1/3}\), since
\(\alpha>0\). The term \(1\) in (14) retains the short classes.
Multiplying these sequential bounds counts the literal union
of present flags once, including repeated roots in the
moment. Using \((H/D)^\alpha\le H^\alpha\) gives the fixed
moment upper with base \(1+H^\alpha q^{-1/3}\). The integer
cutoffs, moduli and residue classes have a polynomial menu in
\(V\). A sufficiently large fixed Markov order gives (14)
with the stated exceptional probability. No simultaneous
assertion across different time laws is needed.

Consequently an arbitrary set of at most \(q^\eta\) residue
classes costs at most \(H^\epsilon q^\eta(1+H^\alpha q^{-1/3})\),
even if the set is selected from the actual \(B,H\). For
\(q\asymp H^{1/16}\), \(\eta=.30\), this is
\(H^{\alpha-1/480+\epsilon}\). It extends the stock statement
in the
[short residue progression argument](polylog-friable-energy-sparse-fixed-shape-stars.md#short-residue-progressions-at-the-upper-end-of-the-sample-clock):
there is no progression requirement on the residue set, no
lower cutoff on the roots, and the saving is explicit. The
proof uses the existing fresh-support method but keeps the
physical modulus in the *unweighted* count before pricing
the fresh quotient. Substituting the ordinary index-length
cap \((H/q)^\alpha\) would lose this improvement.

**A menu on the actual difference, without a row gate.**
At each realized \(B,H\), choose one admissible
\(q\asymp H^\theta\) and one set \(C\) of at most \(q^\eta\)
residues. Restrict the ordinary nonzero difference word
count to \(h\bmod q\in C\); a further restriction
\(0<|h|\le J\) is allowed. These are restrictions on the
*original* \(h\), not on an alias or a transposed axis.
Fix one actual endpoint of a first book. For that endpoint
the other true endpoint has a translated residue menu of
the same size, so (14) and the actual stock bound give
\[
 I_C:=\sum_{\substack{h\ne0\\h\bmod q\in C}}r_B(h)
 \ll H^\epsilon H^\alpha q^\eta(1+H^\alpha q^{-1/3}),
\]
with rescaled arbitrary fixed slack. The ordinary
[two-form cap](polylog-friable-energy-sparse-fixed-shape-stars.md#20-a-fixed-shape-cap-without-pair-gcd-or-lower-root-cuts)
is \(r_B(h)\ll H^{c_2+\epsilon}\) uniformly for \(h\ne0\)
in the same palette: the forms \(x,x+h\) are distinct and
no pair-gcd or lower-root gate is imposed. Thus the restricted
ordinary nonzero second moment, and in particular the
corresponding original \(C_\perp\) subcount, are at most
\[
 H^\epsilon\big[
 H^{\alpha+c_2+\theta\eta}
 + H^{2\alpha+c_2-\theta(1/3-\eta)}
 \big].                                                     \tag{15}
\]
Only one actual menu at a given \(B,H\) is used; uniformity
does not add the bounds for freely many selected menus.

At \(b=.0669\) (the worst endpoint in this band), the two
examples are
\[
\begin{array}{c|c|c}
(\theta,\eta)&\text{upper exponent in (15)}&\text{original payment}\\ \hline
(.16,.30)&.816266667\ldots& Q_B(H)\ge H^{.81865}\\
(.54,.18)&.7388&\text{no \(Q_B\) gate}.
\end{array}
\]
The first exponent is also below \(.81715\) for the indicated
short-difference subcount if it is restricted to this actual
menu. It is not a bound for all short differences. For
comparison, retaining only \(q^{-\alpha}\) in place of
\(q^{-1/3}\) in this same first-book/mate budget gives no
saving over the unconstrained bound \(2\alpha+c_2\) in the
first example (the menu exponent exceeds \(\alpha\)), and
gives \(.762884\) in the second, above \(.748\).
The relative example uses \(Y/Q_B\) on the given actual
lower gate, not an assumed pointwise row gate. The absolute
example uses \(X_B\ge1\). On exceptional palettes only the
original \(Y/X_B\) is charged:
\(Y\ll Q_B\) and \(\int Q_B\,d\nu/X_B\le1\), and the good
event is simultaneous in the height. The estimates do not
show that a general thick family has a small residue menu.
S01 remains open.

### Arbitrary moduli and two physical axes on one modulus

The one-axis bound (15) in fact holds for any integer
\(1\le q\le H^{C_0}\), with the same exponents. For two
axes, let \(I,J\subseteq\mathbb Z/q\mathbb Z\) range over
residue menus for any two of the genuine \(h,k,S\), where
\[
 (a,a+h,c,c+h),\quad c=a+k,\quad S=a+c+h,\qquad h,k>0.
\]
Keep the original strict condition
\(\gcd(ac,(a+h)(c+h))=1\). On the same good-palette
basis, the two-axis subcount is at most
\[
 H^\epsilon |I||J| H^\alpha
        (1+H^\alpha q^{-1/3})(1+H^{c_2}q^{-1/3}).             \tag{16}
\]
One common \(q,I,J\) may be selected for each actual \(B,H\);
there is no sum over independently selected moduli or menus
for individual books.

**Unit classes and the exact nonunit parts.**
The proof of (14) works for a unit residue of **any** \(q\):
the current physical root and hence its overlap divisor with
the previous support are units, whether or not \(q\) contains
allowed primes. Run the moment at all integer cutoffs
\(1\le Z\le V\) and all \(q\le V^{C_0}\), with \(V^\epsilon\)
slack, to obtain the unit-class bound
\(V^\epsilon(1+Z^\alpha q^{-1/3})\) on a polynomial menu.
This also handles submacro cutoffs after division; at a
macro \(H\) the \(V^\epsilon\) losses are absorbed into
arbitrarily small fixed \(H\)-power slack.

In an arbitrary class \(a\bmod q\) put \(d=(a,q)\).
Every actual root is \(n=dv\), with \(v\) in the one unit
class \(a/d\bmod q/d\). In the nonempty case \(d\) is
squarefree and allowed. Count \(v\) in the same actual
stock up to \(H/d\), dropping the mandatory \(d\)-flags
only to upper bound the count. This is not a change of
law or a separate flag payment. The resulting bound is
\[
 V^\epsilon(1+H^\alpha q^{-1/3}d^s).
\]
For a true difference \(y_1-x\equiv i\bmod q\), split by
the exact \(d=(y_1,q)\mid q\). Then \(x\equiv-i\bmod d\);
the penalty from its gcd \((i,d)\le d\) gives the upper
\(V^\epsilon(1+H^\alpha d^{-\alpha})\) for \(x\).
Given \(x\), the \(y_1\) class has gcd exactly \(d\) whenever
it is compatible with this split. Multiply the two bounds:
\(d^{s-\alpha}\le1\) and \(q^{-1/3}d^s\le1\) remove all
extra factors. Sum divisor-many \(d\)'s and the one true
residue menu. This recovers \(I_C\) and (15) without
roughness. The identical first-pair bound for a sum uses
\(x\equiv i\bmod d\) instead; the ordinary positive-sum
two-form cap handles its row.

**The remaining true book after one actual anchor.**
If one axis is \(h\), use the two original \(h\)-books.
Both are primitive by the original cross-shore condition.
After the actual anchor is recovered, a \(k\)-residue fixes
the other lower root by adding or subtracting \(k\), and an
\(S\)-residue fixes it by subtracting the anchor upper root
from \(S\). For the pair \(k,S\), use the two books at the
true sum \(S\), namely \((a,c+h)\) and \((c,a+h)\). These
are also primitive by the original condition; a \(k\)-residue
fixes the other lower root from the anchor's actual lower
root. These are bounded role choices in the same original
word, not a transposition of its coprimality gate. If the
two \(h\)-books are exchanged for counting a \(k\)-menu,
use its negative in that orientation. No division by \(2\)
modulo \(q\) is required.

In the resulting hidden affine book \(n_1,n_2\), both
\(d_i=(n_i,q)\) are known in its actual lane. Drop the
mandatory \(d_i\)-flags as above. The two stripped roots
are units modulo the **whole** \(q\), by squarefreeness,
and are coprime to each other. In a fixed moment for this
deterministic lane, let \(e_i\) be their exact overlaps
with the preceding stripped roots. These divisor menus
are subpower. The \(e_i\) are coprime to each other and to
\(q\). With \(D=e_1e_2\), the starts lie in one class
modulo \(qD\). In a dyad \(U\) of the smaller **physical**
root, the true interval for starts has length \(O(U)\).
After dividing that root by \(d_i e_i\), the progression
still has \(O(1+U/(qD))\) indices. If \(U<qD\) the count
is \(O(1)\). Otherwise multiply its full frozen smooth
cap by the literal fresh price at most
\(V^{o(1)}(d_1d_2)^s D^s U^{-2s}\). Since \(s<1/3\) and
\(c_2>0\), the product is at most
\(V^{o(1)}(d_1d_2)^s H^{c_2}q^{-1/3}\).
Dyads and the fixed moment give the uniform hidden cap
\(V^\epsilon[1+(d_1d_2)^s H^{c_2}q^{-1/3}]\).
Only polynomially many physical labels, moduli, lanes and
cutoffs are tested. The original positive subcount, not
this enlarged comparison, pays the exceptional palettes.

Choose as anchor the book with larger product of endpoint
gcds with \(q\). Count its endpoint of larger gcd \(d_x\)
first, at cost \(V^\epsilon(H/d_x)^\alpha\), summing
divisor-many \(d_x\mid q\). Its partner residue is given by
the anchor-axis menu, with known gcd \(d_y\le d_x\).
After the two actual anchor roots are known, the other
menu fixes the hidden lane as above and
\(d_1d_2\le d_xd_y\). The product left to pay is
\[
 (H/d_x)^\alpha
 (1+H^\alpha q^{-1/3}d_y^s)
 (1+H^{c_2} q^{-1/3}(d_xd_y)^s).
\]
The largest possible divisor factor after expansion is
bounded by \(d_x^{3s-\alpha}\le1\), as
\(\alpha\ge3s\) for \(b\le1/8\). All terms obey this
payment, proving (16) on the stated time band.

At \(q\asymp H^{1/16}\) and \(|I|,|J|\le q^{.30}\)
the worst exponent is \(.817433333\ldots\), which pays
on the actual \(Q_B(H)\ge H^{.81865}\) gate. At
\(q\asymp H^{.54}\) and \(|I|,|J|\le q^{.25}\) it is
\(.7316<.748\), with no \(Q_B\) gate. Using either menu
alone in this section's single-axis bound would give,
respectively, \(.819516666\ldots\) and \(.7766\).
The same-\(X_B\) integrations are those of (15), with
no assumption on an actual row dyad. The two restrictions
are on physical axes, not on prescribed root-slot residue
sets or on anchored divisibilities of those axes. The
bound does not imply that a general family lies in either
kind of menu. S01 remains open.

## 15. The sum of two actual endpoint factors divides their difference

Keep the original strict word \((x,x+h,x+k,x+h+k)\), with \(h,k>0\),
and the clock and macro height range of §14. Mark an original \(h\)-book
\((a,a+h)\) if it has actual divisors \(q\mid a,\ r\mid a+h\) with
\[
 a=qu,\qquad a+h=rv,\qquad m=q+r\mid h,\qquad
 \max(q,r)\ge H^\tau .
\]
The two divisors can be at different scales and can be selected from the
actual book. No support condition is imposed on \(m\). Count each
marked book once in \(M_h\); the final source consists of original
strict words with at least one marked book.

The original cross-shore gate makes the book primitive, hence
\((q,r)=(u,v)=1\). Since \(rv-qu=h\equiv r(v+u)\pmod m\) and
\((r,m)=1\), one has \(m\mid u+v\). Thus both cofactors are units
modulo \(m\) (a prime of \(m\) dividing one would divide both), and
\[
 1\le n:=\frac{u+v}{m}\le
 \frac{H/q+H/r}{q+r}=\frac H{qr}.
\]
In particular \(qr\le H\), including the true case \(n=1\).

Use the same-palette Rankin, arbitrary-modulus unit-class bounds of
§14 (including submacro quotient heights), and the uniform
[two-affine-form bound](polylog-friable-energy-sparse-fixed-shape-stars.md#20-a-fixed-shape-cap-without-pair-gcd-or-lower-root-cuts)
at exponent \(c_2\). The polynomial menus of actual indices, heights
and slopes lie on the simultaneous good events. Work in genuine
divisor dyads of exponents \(A\le R\) for the smaller and larger
divisors, respectively, so \(m=H^{R+o(1)}\), \(R\ge\tau-o(1)\),
and \(A+R\le1+o(1)\). There are only polylogarithmically many dyads
and two possible orientations for the larger divisor.

* **Across all actual \(h\):** take the full root with the larger tag
  from the actual stock and recover its tag from its divisor menu.
  Choose the smaller tag from the actual stock through \(O(H^A)\).
  The other quotient, at height \(O(H^{1-A})\), is in the **one actual
  unit class** given by the negative of the exposed quotient modulo
  \(m\). The first moment costs, with frozen slack, exponent
  \(\max\{\alpha(1+A),2\alpha-R/3\}\).

* **At fixed actual \(h>0\):** \(m\) is a divisor of \(h\). Choose the
  smaller tag from the actual stock; the larger is recovered by
  subtraction. At \(j=h/m\) the two actual quotients are
  \(u=rn-j,\ v=qn+j\) on one integer interval in \(1\le n\le H/(qr)\).
  Their determinant has absolute value \(h\), so they are
  nonproportional. Each fixed content is one since \(q,r\) are
  coprime to \(h\) in the primitive book. The two-form cap gives row
  exponent \(\alpha A+c_2(1-A-R)\), up to frozen slack (including a
  bounded index interval). Selecting the smaller tag for the menu
  does not change the physical \(h\)-orientation.

These are two upper bounds on **the same dyadic marked-book count**,
not two independent probabilities. Their product bounds its square
mass. In the first-moment branch \(\alpha(1+A)\) the combined exponent
is at most \(2\alpha\), since \(A\le R\), \(A\le1/2+o(1)\), and
\(\alpha(1+2A)+c_2(1-A-R)\le\alpha+c_2+2sA\).
In the other branch it is at most
\(2\alpha+c_2-(2/3-3s)R\), using \(\alpha-c_2=s\) and \(A\le R\).
Cauchy over the dyads therefore gives
\[
 \sum_{h>0} M_h^2\ll H^{P(\tau)+o(1)},\qquad
 P(\tau)=\max\{2\alpha,\ 2\alpha+c_2-(2/3-3s)\tau\}.
\]
At the worst clock endpoint \(b=.0669\), this is
\(.747531534\) at \(\tau=.139\) and \(.8184028\) at \(\tau=.006\).

The actual unaltered source is bounded by
\(O(\sum_h M_h r_B(h))\), hence by Cauchy using the marked square
mass and the ordinary row squares \(O(Q_B+N_B^2)\). At \(\tau=.139\)
use Cauchy again in the **same** \(d\nu(H)/X_B\): the ordinary energy
arm has bounded integral on the good event, and \(X_B\ge1\) pays
the marked arm since \(P(.139)<.748\). There is no \(Q_B\) gate.
At \(\tau=.006\), on the actual lower gate \(Q_B(H)\ge H^{.81865}\),
use \(Y/Q_B\) pointwise at the same height; \(N_B^2=o(Q_B)\) there,
and \(P(.006)<.81865\). Exceptional palettes are charged only the
original positive \(Y/X_B\), using the deterministic \(Y\ll Q_B\)
and the simultaneous good events. Neither comparison assumes that
the partner book is marked.

The condition is not §14's choice of one modulus for the entire
source: \(m\) may change with the actual book, and the divisor menu
is available at fixed \(h\), not before counting all \(h\). Even
giving (15) one residue at no modulus cost yields the active exponents
\(.775266667\) at modulus exponent \(.139\) and \(.8196\) at \(.006\)
at the worst clock point. The
[two anchored contents](polylog-friable-energy-opposite-diagonal-content.md#two-anchored-contents-on-the-true-difference-and-sum)
instead use polynomials fixed on the whole lower shore before
counting and require a large combined modulus.

For an arithmetic separation take \(H=2^{18},V=2^{32}\) and the strict
word \((66263,130913,169153,233803)\), whose pairwise disjoint prime
supports are \((23,43,67),(31,41,103),(47,59,61),(37,71,89)\), all
below the frozen cutoff. The second book uses \(q=61,r=89\);
\(150\mid h=64650\) and \(u+v=2773+2627=36\cdot150\).
In the palette of just these primes all nine old parts of §11 are
one. None of the two \(h\)-books or the two \(S\)-books (either
order for \(S\)) has a nontrivial shifted mark of §13, as is checked
by the divisor lists of the four roots. This distinguishes the
arithmetic gates; it verifies no clock or row state and makes no
claim of asymptotic coverage. The proof does not force this mark in the general source. S01 remains open.

### A large partial divisor of the same factor sum

The full divisibility \(q+r\mid h\) is not needed on the following
quarter-height tag dyads. Keep the original primitive \(h\)-book
\((a,a+h)=(qu,rv)\) in the same strict word and actual squarefree
palette, with genuine endpoint divisors
\[
 H^{1/4}\le q,r\le 2H^{1/4},\qquad
 m=(q+r,h)\ge H^\mu,\qquad \mu=.145.
\]
In particular, \(m\) can vary with the book and need not be supported
on \(B\) or exhaust \(q+r\). Count a book only once in the marked count
\(M_h\). The true book is primitive, so \((q,r)=(u,v)=1\),
\((qr,h)=1\), and \(q,r\) are units modulo \(m\). Since \(r\equiv
-q\pmod m\), the true equality \(rv-qu=h\) gives \(v\equiv-u\pmod m\).
Both cofactors in this class are units, as any prime dividing one
and \(m\) would divide the other.

Use §14's simultaneous arbitrary-modulus unit-class bound
\(V^\epsilon(1+Z^\alpha m^{-1/3})\) for actual quotients up to \(Z\),
including the \(1\) term. Across all positive \(h\), first choose the
actual \(q,r\), then take \(m\) from the divisor menu of \(q+r\). One
cofactor is free up to \(O(H^{3/4})\); the other is in the one negative
unit class. The first-moment exponent of the very same \(M_h\) is at
most
\[
 I=\max\{5\alpha/4,\ 2\alpha-\mu/3\}.
\]
At fixed true \(h>0\), instead take \(m\) from the divisor menu of
\(h\), choose the actual \(q\), then count the actual \(r\) in the
unit class \(-q\bmod m\) up to \(2H^{1/4}\). For those fixed labels
the true cofactors are \(u=u_0+rj,\ v=v_0+qj\) on a single integer
interval of length \(O(1+H/(qr))\). If nonempty, its forms are
primitive since \((qr,h)=1\), and nonproportional since their
determinant is \(\pm h\). The uniform genuine-slope two-form bound
linked in §13 is no worse than the index exponent \(c_2\).
Thus the maximum-row exponent is at most
\[
 R=\max\{\alpha/4,\ \alpha/2-\mu/3\}+c_2/2.
\]
Both actual divisor menus are subpower. These are two upper bounds
on the same positive marked source, not a multiplication of two
independent events or a free choice of \(m\) for every word.

Consequently \(\sum_h M_h^2\ll H^{I+R+o(1)}\) on the simultaneous
good event. All displayed powers decrease with \(b\) in the stated
band, so the worst endpoint is \(b=.0669\), at which the maxima
give \(I+R=2.5\alpha+.5c_2-2\mu/3=.747233333\ldots<.748\).
This comparison includes the single-index and unit-class saturation
terms. Apply the preceding marked-book Cauchy bound to the original
words with at least one marked book. Cauchy in the same
\(d\nu(H)/X_B\) then pays the marked arm by \(X_B\ge1\), and the
ordinary arm by \(\int Q_B\,d\nu/X_B\le1\) and the same-stock
\(N_B(H)^2\ll H^{2\alpha+o(1)}\) bound. Exceptional palettes are
charged only the original positive words in that same ratio. This
uses no \(Q_B\) gate.

The partial divisor can be of size \(H^{.145}\); even for a single
common such modulus the old one-axis, one-class bound (15) gives
\(.773266666\ldots\) at the worst clock, not an absolute payment.
No second-axis menu is asserted. The lower-shore anchor in the older
two-polynomial bound is fixed before the hidden roots are chosen;
it need not recover a divisor of this factor sum, which uses a tag
from the upper root, or have large combined modulus.

For arithmetic separation, take \(H=2^{20},V=2^{40}\) and the strict
word \((271049,431531,775127,935609)\) in the order
\((a,a+h,c,c+h)\). Its respective prime supports are
\((47,73,79),(37,107,109),(61,97,131),(53,127,139)\), all disjoint
and below the frozen cutoff. Here \(h=160482\), and the first book
has \(q=47,r=37\), so \(m=42<84=q+r\). The only divisor pair on
either actual \(h\)-book with \(q'+r'\mid h\) is \((1,1)\). With
the union of these prime supports as the palette, all nine old parts
in §11 equal one; no true §13 reading passes its absolute threshold
\(.202\). The previously combined \(M_*\) is \(15\). This finite
check separates those specified arithmetic gates; it does not verify
a good clock state, preclude arbitrary other local bounds, or assert
asymptotic nonemptiness. No partial factor-sum mark is forced in a
general word, and S01 remains open.
