# Restriction of high missing-prime differences to actual rational arcs

18 December 2026 UTC. **A local restriction on a genuine marked
difference polynomial, not an upper bound for its total norm or
the remaining signed receiver.** Rational centers may be an arbitrary
preassigned set subject to the stated denominator and missing-prime
support conditions.

## 1. The simultaneous arc bound

Let \(J\subset[P,2P]\) be the actual distinct missing primes in a
band, \(m=|J|\), and put
\[
 d_J(h)=\#\{p\in J:p\mid h\},\qquad
 {\cal D}=\{h\in\mathbb Z\setminus\{0\}:d_J(h)\ge D_0\}.
\]
An actual supported difference layer can be any subset of \({\cal D}\).
Take integers \(1\le j\le D_0/2\) and \(D_0\le m\) (otherwise
\({\cal D}\) is empty), and write \(Q_j=(2P)^j\).
Let \(\mathscr C\subset\mathbb Q/\mathbb Z\) be a finite set of
**distinct** rational centers. If \(e\) is the actual reduced
denominator of one of them, require \(e\le M\) and
\(\omega_J(e)=|\{p\in J:p\mid e\}|\le\ell\).
For \(U\ge C Q_j M^2\), put
\[
 {\cal M}=\bigcup_{\theta_0\in\mathscr C}
        \{\theta:\|\theta-\theta_0\|\le 1/U\}.
\]
For every finitely supported complex \(f\) supported on the real
integer set \({\cal D}\) one has
\[
 \int_{\cal M}\left|\sum_h f(h)e(h\theta)\right|^2d\theta
 \ \ll\ \epsilon_j\sum_h|f(h)|^2,\qquad
 \epsilon_j=\left(\frac{Cm}{P D_0}\right)^j
                 (1+CjP/m)^\ell .                              \tag{1}
\]
Here \(C\) can be enlarged by an absolute constant at each occurrence.
In particular \(\ell\le j\) gives \(\epsilon_j\le(Cj/D_0)^j\).
There is no factor for the number of rational arcs or their overlap.

## 2. Duality and the weighted prime-coordinate matrix

Let \(\mathcal Q_j\) consist of the actual squarefree products of
\(j\) distinct primes of \(J\), not a completion to all moduli.
The pointwise inequality on integer \(h\) is
\[
 \mathbf1_{\cal D}(h)\le
       \binom{D_0}{j}^{-1}\sum_{q\in\mathcal Q_j}\mathbf1_{q\mid h}.
\]
For an integer interval \(I\) of length \(\asymp U\), and coefficients
\(c_\theta\) on the actual distinct centers, apply this to
\(\sum_{h\in I\cap\mathcal D}|\sum_\theta c_\theta e(h\theta)|^2\).
On \(h=q n\), combine centers with the same class of \(q\theta\).
The remaining distinct reduced centers still have denominator at
most \(M\), hence circle spacing at least \(M^{-2}\). The additive
large sieve on the actual translated progression bounds its sum by
\[
 C(U/q+1+M^2)\sum_{\xi\in\mathbb Q/\mathbb Z}
                \left|\sum_{\theta:q\theta=\xi}c_\theta\right|^2.
\]
Since each actual \(q\le Q_j\) and \(U\ge C Q_j M^2\), the front
factor is \(O(U/q)\). For one modulus, every folded center of
reduced denominator \(e'\) has at most \(M\tau(q)\) preimages:
their denominator is \(e'e_1\), \(e_1=(e,q)\mid q\), and one
congruence modulo \(e'\) permits at most \(e_1\) lifts. Replacing
this worst-case cost by the following averaged matrix is important.

Put \(Z_j=\sum_{q\in\mathcal Q_j}q^{-1}\) and give \(q\) probability
\(q^{-1}/Z_j\). The folded sum averaged over \(q\) is the quadratic
form of the **nonnegative symmetric** matrix
\[
 {\mathsf A}_{\theta,\theta'}=
    {\mathbb P}\{q(\theta-\theta')=0\text{ in }\mathbb Q/\mathbb Z\}.
\]
If the reduced denominator of \(\theta-\theta'\) is not a squarefree
product of primes from \(J\) with at most \(j\) factors, this
entry vanishes. Otherwise call that product \(d\), with \(k\)
factors. The weighted probability that all these specified primes
occur in \(q\) is at most \((Cj/m)^k\): extend each \((j-k)\)-subset
outside \(d\) by \(k\) elements of the remaining \(m-j+k\), each
extension contributing weight at least \((2P)^{-k}\).
Each resulting \(j\)-set was counted at most \(\binom jk\) times,
whereas the product of the specified \(k\) reciprocal primes is
at most \(P^{-k}\). This gives the ratio bound
\(2^k\binom jk/\binom{m-j+k}{k}\le(Cj/m)^k\) with \(j\le m/2\).
There is no assumption that the band weights are equal.

For Schur use the positive center weight
\(v^{\omega_J(e)}\) with \(v=(2P)^{-1}\). Put \(\tau=Cj/m\).
Decompose \(\mathbb Q/\mathbb Z\) into its primary coordinates.
A potentially nonzero entry can shift the \(p\)-primary coordinate
only by a multiple of \(1/p\), and cannot shift any coordinate
outside \(J\). To bound a row one can extend the actual set of
columns to this full finite product of possible shifts.
If the current \(p\)-coordinate is zero, the weighted row factor
is at most \(1+(p-1)\tau v\le1+\tau\).
If its order is exactly \(p\), only one possible shift can
bring it to zero (weight ratio \(v^{-1}\)); all the other
nonzero shifts have ratio one. If its order is \(p^a\) with
\(a>1\), no such shift brings it to zero, and all have ratio
one. Both active cases cost at most \(1+C\tau P\).
Schur therefore bounds the matrix norm by
\[
 e^{Cj}(1+CjP/m)^\ell .
\]
This only uses the actual active support in each reduced denominator.
It does not sum any non-\(J\) denominator menu. Finally
\(Z_j/\binom{D_0}{j}\le(2m/(P D_0))^j\).
Combining the estimates proves the dual block bound
\(C U\epsilon_j\sum_\theta|c_\theta|^2\). When \(\ell\le j\)
the elementary inequality
\((m/P)^j(1+CjP/m)^\ell\le(m/P+Cj)^j\) and \(m\le2P\)
give the stated simplified \(\epsilon_j\).

## 3. Positive angular localization and no overlap charge

By duality the block bound holds for the point evaluations of
the Fourier sum with coefficients restricted to \(I\cap\mathcal D\).
It is uniform after shifting **every** center by the same real
\(\beta\) (multiply each input coefficient by \(e(h\beta)\)).
Choose a nonnegative periodic weight \(K(\beta)\), the periodization
of \({\rm sinc}^2(cU\beta)\) with small fixed \(c>0\), normalized
by a fixed constant so that it majorizes \(\mathbf1_{|\beta|\le1/U}\).
It has mass \(O(U^{-1})\) and its Fourier coefficients vanish
for \(|n|>cU\). Indeed \({\rm sinc}(x)=\sin(\pi x)/(\pi x)\)
has a box transform, so the square has triangular transform.
Partition integer \(h\) into consecutive blocks of size
\(\lceil U\rceil\), and split their indices into even and odd blocks.
In the \(K\)-weighted integral at a fixed center, blocks of
the same parity are orthogonal, by the support of \(\widehat K\).
First bound the sum of the two parity contributions by the
two squared norms, then use the uniform block dual bound and
\(\int K=O(U^{-1})\). Summing over the distinct original centers
now proves (1), since integrating over a union of arcs is bounded
by summing the nonnegative individual arc integrals. There is
no additional factor for repeated folded centers.

The support condition on \(\mathscr C\) is substantive.
For example, on the enlarged integer set \({\cal D}\) choose
a squarefree \(q_0\) with \(D_0\) primes from \(J\).
If the center set includes **all** fractions \(a/q_0\), assigning
coefficient \(1\) to them gives the dual function
\(q_0\mathbf1_{q_0\mid h}\). Its normalized block norm tends to
\(1\) for \(U\gg q_0\), since those multiples all lie in \({\cal D}\).
Thus one cannot assert a decaying bound for unrestricted
denominator support by this universal enlargement.

## 4. A paid piece of the true marked receiver

Use the [strict missing-prime receiver](polylog-friable-energy-strict-singleton-band-feedback.md)
at the same old stock and height \(H\): \(r(h)\) its actual
difference count, \(e_A(h)=(r(h)-1)_+\), and
\[
 T_D=\sum_{h\in\mathcal D}d_J(h)e_A(h)^2,\qquad
 X(\theta)=|F_A(\theta)|^2,\quad E=\int X^2.
\]
The polynomial with coefficients
\(f(h)=\mathbf1_{\mathcal D}(h)\sqrt{d_J(h)}e_A(h)\)
has full-circle square norm \(T_D\), so (1) pays its actual
part on the specified arc family. There is also an exact
pairing against the **same** original \(X\): take
\[
 g(h)=\mathbf1_{\mathcal D}(h)\frac{d_J(h)e_A(h)^2}{r(h)}
\]
with zero at \(r(h)=0\). Then
\(\int \sum_h g(h)e(h\theta)\overline{X(\theta)}\,d\theta=T_D\)
and \(\sum|g|^2\le mT_D\). The integral restricted to the arc
family is at most \(C(\epsilon_j m T_D E)^{1/2}\) in absolute
value. This removal requires no concentration hypothesis.

For a macro height \(H\) and \(L=\log V\), take the actual
\(P\ll L^{3/2}\), \(D_0=L^{.60}\) (rounded), and
\(j=\lfloor cD_0\rfloor\) for a sufficiently small fixed \(c>0\).
Then \(Q_j=H^{o(1)}\) and the saving on the accepted centers
is \(\exp(-c' L^{.60})\). On a dyad \(e\asymp M\), the
[earlier real boxes](polylog-friable-energy-fourth-arc-boxes.md)
use arc radii \(B/(eH)\), not \(B/H\). Those radii are covered
when \(BM Q_j\) is at most a sufficiently small constant times
\(H\), and \(\omega_J(e)\le j\). For example the balanced
dyad \(M=B=H^{.47}\) satisfies the width condition with fixed
slack, and rough denominators have \(\ell=0\). This local
bound is on the **marked** polynomial, not on the unmarked
fourth moment in that note. The usual limiting survivor scale
\(e\approx H^{7/12}\), \(B\approx H^{5/12}\) does not satisfy
the width test, and high-support denominators are not covered.

For fixed rational rotations, image windows obey the same
estimate with the enlarged genuine denominator menu: rotating
by \(a/p+b/q\) with \(p,q\in J\) multiplies the denominator
bound by at most \(4P^2\) and increases \(\omega_J(e)\) by at most
two. Use the narrower width for this enlarged \(M\) and start
with \(\ell\le j-2\). Jensen and change of variable then give
the local upper bound also for each normalized rotation average
of this **marked** input. The actual whole-circle rotation
receivers do not impose such a real-offset localization, and
the earlier long-rich transfer by itself does not replace its
input by the high-\(d_J\) field. Neither the complementary
angle domain nor unrestricted source-adaptive signed pairing
is estimated here.
