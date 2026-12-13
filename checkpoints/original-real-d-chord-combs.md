# One true score chord at the original marked prime and real displacement

**Proved signed supply and fine-grid transport; no central upper.**
In the [bottom-amplitude setting](original-two-genuine-chord-directions.md),
a true one-chord projection survives at the **old** prime \(p\asymp n\)
on a transverse reading, with the original real phase. We need
only *one* endpoint of a winning pair to be at the bottom. There
are two useful placements of the same central contribution on a
second grid: move a bright endpoint, or move the difference between
two bright pairs. The latter reaches much smaller denominators.

This is not the assertion that actual chords themselves have a
prime factor of size \(n\), or that the two different axes of the
previous result both have that factor. No estimate replaces
\(H(d)\ge T/n^{o(1)}\) by \(H(d)=(1-o(1))T\).

## 1. Notation and the actual subcohort

Let \(S=f(A)\) be on a monotone shell \(x\asymp M,\ M\le n^C\), with
\(n\) distinct integer scores of a fixed integral cubic; \(L=n^{o(1)}\)
may increase. Use
\[
 F(t)=\sum_{s\in S}e(st),\quad
 r(v)=\#\{(s,s')\in S^2:s-s'=v\},\quad
 G=|F|^4,\ C_4=r*r,\ T=\int G^2,\quad T_j=\int |F|^j.
\]
Here \(*\) is convolution on the applicable group. We have
\(r(0)=n,\ r(v)\le L\) off zero, \(C_4(v)\le T_4\le Ln^2\).
For a real displacement \(d\) write
\[
 B_d(t)=|F(t)|^2|F(t+d)|^2,\quad H(d)=\int B_d^2,\quad
 b_d(v)=\widehat B_d(v)=\sum_u r(u)r(v-u)e(du).
\]
Then \(|b_d|\le C_4,\ 0\le H(d)\le T\).

Suppose that on an actual set \(E\) of measure \(\mu\)
\[
 |F(t)|\ge V,\quad |F(t+d)|\ge U,\quad V\ge U,\qquad
 T_*=\mu V^4U^4\ge n^{5+\delta},\quad \delta>0\ \text{fixed}.
\]
The endpoints can be exchanged by changing the sign of \(d\) and
translating \(E\). Put \(\rho=\mu V^4/n^2\le L\). Define
\[
  \mathcal M(d)=\sum_{v\ne0} r(v)|b_d(v)|^2,\qquad
  \mathcal M_p(d)=\frac1p\sum_{i\bmod p}\mathcal M(d+i/p).
\]
For **every** positive integer \(p\),
\[
        \boxed{\quad \mathcal M_p(d)\ge\mathcal M(d)/p
                         \ge T_*\rho/(4p).\quad}                      \tag{1}
\]
Indeed \(\sum_v r(v)b_d(v)=\int B_d|F|^2\ge T_*/U^2\).
The zero term is at most \(nT_4\le Ln^3=o(T_*/U^2)\).
Cauchy with \(\sum_{v\ne0}r(v)\le n^2\) now proves the second
inequality. Importantly, a **linear** chord sum was centered before
squaring and the diagonal was removed before inserting the prime.
The first inequality follows by nonnegativity of every summand.
In particular \(T_*\ge T/L,\ U^4\le LT/n^2\) suffice for
\(\mathcal M_p(d)\ge T/(Lp)\). There is no upper restriction on
the brighter endpoint other than the ordinary amplitude bound.

For clarity the exact central formula is
\[
 \mathcal M_p(d)=\sum_{\substack{v\ne0,\ u,u'\\p\mid u-u'}}
 r(v)\,r(u)r(v-u)r(u')r(v-u')\, e(d(u-u')).                            \tag{2}
\]
The octet is \((a-b)+(c-e)=(a'-b')+(c'-e')=v\) with
\(u=a-b,\ u'=a'-b'\). The old reading \(k=u-u'\) is an ordinary
two-plus/two-minus reading, with its complementary pair reading
\(-k\). Thus (2) is a signed subcohort on the same original octets,
with the **additional** weight that the transverse \(v\ne0\) is
witnessed by a true score difference, counted with its multiplicity
\(\le L\). The prime mark is on \(k\), not on that transverse
difference. The given \(d\) multiplies the original integer \(k\).
A shift by \(i/p\) in the proof is just the character expansion of
this single mark.

For the rest of §§1–3 use the winning-pair assumptions
\[
              T_*\ge T/L,\qquad \rho\ge1/L,\qquad p\asymp P=n.          \tag{3}
\]
At a typical such prime one may require \(k\ne0\) and **all ten**
original and witnessing roots distinct, while preserving a real
part \(\ge T/(Lp)\) in (2). Indeed \(k=0\) costs at most
\(L(\sum r^2)^2\le Ln^4\), negligible even after marking. Off this
diagonal any repeated root in the original octet costs \(O(L n T_6)\)
before marking, using cancellation for opposite slots and the
bound \(|F(2t)|\le n\) for equal signs. If a witness repeats a root
in one representation of \(v\), fix the ordered witness pair.
In that representation there are at most \(Ln\) completions:
fix one more slot and use the binary sum or difference bound,
paying \(n\) once for a possible zero difference. The other
representation has \(C_4(v)\) choices, so this also costs
\(Ln\sum_v r(v) C_4(v)=LnT_6\). The witnesses are different
since \(v\ne0\). Each remaining nonzero \(k\) has at most \(L\)
prime factors. Divisor averaging and Markov therefore charge these
bad terms at most \(LnT_6/P\) for a typical prime, power-smaller
than \(T/P\) since \(T_6\le L n\sqrt T\). This includes arbitrary
signs on the discarded terms; the lower bound on the retained
mass uses the specified sign in (2).

## 2. Difference placement, including total variation on individuals

For functions \(B\) put \(h_B(t)=\int B(z)B(z+t)\,dz\), using real
\(B\). On the difference variable use
\[
 \Psi_{p,d}(t)=(|F(t)|^2-n)\,\frac1p\sum_{i\bmod p} h_{B_{d+i/p}}(t).
\]
Its integral is exactly \(\mathcal M_p(d)\). Expanding each
\(h\) gives \(|b_{d+i/p}(v)|^2\) at \(v\), so in (2) the outer
witness now has its own nonzero reading \(w\), and the new phase
is \(e((v-w)t)\); the old \(e(dk)\) and \(p\mid k\) remain.
For this expansion we initially allow \(v=0\); \(w\ne0\)
excludes it from the centre.

Use the [positive comb notation](original-physical-combs.md):
\[
 \mathcal C(\Phi)=q^{-1}\sum_{j\notin J}
                 (\nu_R*\Phi)(\beta+j/q).
\]
The nonnegative kernel has mass one and Fourier support
\(|l|\le C_1 R\), \(R\asymp M^2\); in the **exact** variant omit
the smoothing. For typical \(p\), then typical \(q\asymp Q\),
uniformly over \(\beta,d,J\), we have
\[
  \left|\mathcal C(\Psi_{p,d})-\mathcal M_p(d)\right|
       \le \frac{LT}{P Q}(1+|J|)
                \begin{cases} n&\text{smoothed},\\
                               n^2&\text{exact}.\end{cases}              \tag{4}
\]
The corresponding transport holds in total variation on the
displayed **marked** records: give any tuple any complex weight
of modulus at most one, fixed across the grid, and compare with
its correspondingly weighted central sum. This includes the
ten-distinct, nonzero-\(k\) restriction above. The assertion is
not that arbitrary weighting preserves the lower bound (1).

In fact the total unphased number of marked inner octets is
at most \(L(T/P+n^4)\le LT/P\) by the same divisor argument on
\(k\) and the \(k=0\) cost. For each \(v\), at most \(O(n)\)
ordered witness pairs have \(|w-v|\le C_1 R\), by fixing one
actual root and using the derivative on the shell. Without that
condition there are at most \(n^2\). Average over \(q\) dividing
the remaining nonzero \(v-w\), then use the entire count divided by
\(q\) for each deleted tooth. This proves (4); the proof does not
depend on the phases. In particular \(Q=n^{1+\eta}\) in the
smoothed case or \(Q=n^{2+\eta}\) in the exact case pays the
transport with a fixed power to spare for any \(\eta>0\).

## 3. Endpoint placement and actual high values

There is another placement with the *same* marked centre:
\[
 J_d=B_d*(|F|^2-n),\qquad
 \Phi_{p,d}=\frac1p\sum_{i\bmod p} B_{d+i/p} J_{d+i/p}.
\]
Here hats of \(J_d\) are \(r(v)b_d(v)\) off zero, zero at zero.
Thus the centre is (2). The two quartets may now have different
readings \(v,v'\), with the nonzero witness at \(v'\); the new
frequency is \(v-v'\). For the same typical banks as above,
\[
 \left|\mathcal C(\Phi_{p,d})-\mathcal M_p(d)\right|
       \le \frac{L\sqrt T}{P Q}(1+|J|)
                \begin{cases} n^4&\text{smoothed},\\
                               n^5&\text{exact}.\end{cases}              \tag{5}
\]
Again the estimate holds in total variation. To check it, before
marking, the quartet with a witness costs at most
\(\sum_{v'\ne0}r(v') C_4(v')\le T_6\le L n\sqrt T\).
The other quartet contributes at most \(O(n^3)\) inside the
window and \(n^4\) without it. To average over \(p\mid k\) we must
also pay \(k=0\), where the two \(u\)'s coincide. This costs
at most \(L n^5\) (exact: \(Ln^6\)): the common \(u\) costs
\(\sum r(u)^2\le Ln^2\), the second chord of the witnessed quartet
costs \(n^2\) with witness multiplicity at most \(L\) off zero,
and the remaining chord has \(O(n)\) choices (exact: \(n^2\)).
These bounds fit inside the corresponding pre-mark counts divided
by \(P\). Finish as in (4).

For **actual** endpoint high points now use (5) *without* the mark,
i.e. \(p=P=1\); the proof is identical, omitting the first divisor
average. No replacement of the real displacement is made. Put
\[
    Q=n^\eta n^4/\sqrt T\quad\text{or, exactly,}\quad
    Q=n^\eta n^5/\sqrt T
\]
for fixed \(\eta>0\). For every typical \(q\) and every \(\beta\),
there are at least \(n^{\eta-o(1)}\) nonzero teeth with a true
\(\theta\) within \(n^\zeta/M^2\) of \(\beta+j/q\) (equal to this
angle in the exact case), such that
\[
 \min(|F(\theta)|,|F(\theta+d)|)\ge (T/n^2)^{1/4}/L,\qquad
 J_d(\theta)\ge T/(L n^2).                                            \tag{6}
\]
Here \(\zeta>0\) is any small fixed constant, with separation if
\(n^\zeta/M^2=o(Q^{-2})\). For the count of different numerators
we take parameters with \(Q\ge n^{\eta-o(1)}\), automatic here.

Indeed the full positive comb (with no exclusions) of \(G\), at
any shift, is at most \(Ln^2\): use the constant coefficient
and the divisor bound \(Ln^3/Q\) (exact \(Ln^4/Q\)) on the
others. The full comb of \(J_d^2\) is at most \(LT\):
its integral is at most \(LT\) by Parseval, and its unsigned
frequency majorants are bounded by those of the unmarked
argument of (5) with another factor \(L\), since
\(r(v)\le L\) off zero. Thus the part where either endpoint is
too small costs little in \(B_d J_d\) by Cauchy, bounding \(B_d^2\)
there by the fourth power of the amplitude threshold times
\(G(\theta)+G(\theta+d)\). The part where \(J_d\) is below the
positive threshold also contributes too little, since
\(2 B_d\le G(\theta)+G(\theta+d)\). Increase the threshold
denominators to dominate fixed subpower losses from (3). Use
a sufficiently high fixed power of a Fejér kernel as in
[§2 there](original-physical-combs.md#2-a-fan-on-each-fine-grid-with-the-same-unshifted-real-displacement)
to pay the aperture tail against the polynomial pointwise bounds.
Deleting all successful teeth plus the zero numerator in (5)
would contradict (1) if there were fewer than \(n^\eta/L\).

In particular there is also some real \(z\) with
\(\min(|F(z)|,|F(z+d)|,|F(\theta-z)|)\ge\sqrt T/(Ln^2)\).
Indeed the integral of
\(|F(z)|^2 |F(z+d)|^2 |F(\theta-z)|^2\) is at least \(J_d(\theta)\);
where any one factor is small use \(T_4\) for the integral of
the other two by Cauchy. These are genuine points, not an assertion
that a grid point at this same location works for several choices
of the displacement.

## 4. True popular differences of a prescribed bright set, all amplitudes

Return to the **actual set** \(E\) from §1 without (3), and put
\(h_E(t)=|E\cap(E-t)|\). Thus paired endpoints, if requested, will
both use the fixed real \(d\). This is a separate statement about
sets of angles; after imposing an arbitrary mask the following
coefficients need not be supported on original octets. Define
\[
                W_E(t)=|F(t)|^2 h_E(t).
\]
All its Fourier coefficients are nonnegative, with
\[
 \int W_E=\sum_v r(v)|\widehat{1_E}(v)|^2
    \ge \frac1{n^2}\left(\int_E |F|^2\right)^2
    \ge \mu\rho .                                                    \tag{7}
\]
This is the [true level-chord bound](original-true-level-chord-return-cascade.md)
by ordinary Cauchy. The new point is its placement on fine grids
for the **chosen set**, without an amplitude approximation.

Take \(Q=n^{1+\eta}/\rho\), or \(Q=n^{2+\eta}/\rho\) for the exact
version, \(\eta>0\) fixed. For typical \(q\asymp Q\), every real
\(\beta\) has at least \(n^\eta/L\) nonzero numerators with a
\(t\) within \(n^\zeta/M^2\) of \(\beta+j/q\) (exact in the
second version) satisfying
\[
 \boxed{\qquad |F(t)|\ge V^2/(Ln),\qquad
       \frac{|E\cap(E-t)|}{|E|}\ge
           \frac{\rho}{L}\frac{|F(t)|^2}{n^2}
           \ \ge\ n^{-1+\delta}/L .\qquad}                            \tag{8}
\]
In particular each successful shift gives actual simultaneous
pairs at \(\theta,\theta+d\) and \(\theta+t,\theta+t+d\)
at the originally specified levels. The choice of typical
denominators here may depend on \(E\); for \(M=n^{2+o(1)}\) and
\(\eta+\zeta<\delta\) the smoothed teeth from distinct primes
are separated, since \(\rho\ge n^{-1+\delta}\).

Here are the estimates for the full positive comb. First, the
noncentral terms for \(W_E\) cost at most \(Ln\mu/Q\) (exact:
\(Ln^2\mu/Q\)) by averaging divisors of the **nonzero** difference
between a Fourier label of the mask and an actual witness chord.
Use \(\sum_k|\widehat{1_E}(k)|^2=\mu\) and the \(O(n)\) witness
choices in any length-\(O(M^2)\) window. **In the exact version**
truncate that argument to \(|k|\le n^{C'}\) only if the mask has
controlled Fourier tails. For a general measurable mask we instead
use the following finite-complexity convention for the exact claim:
\(E\) is a union of at most \(n^{C_2}\) intervals for some fixed
\(C_2\), as is the case for ordinary level bands and finite
intersections of translates. Then
\(|\widehat{1_E}(k)|\ll n^{C_2}/|k|\), and \(C'\) can be a
sufficiently large fixed constant to make the tail negligible
even after paying \(n^2\). The **smoothed** assertion works for
arbitrary measurable masks, since \(|k-v|\lesssim M^2\) and
every true chord \(v\) has polynomial height. In either setting
each tooth costs at most the corresponding entire unaveraged
bound divided by \(q\), without a divisor loss.

Second, for \(h_E\) we have a bound \(L\mu^2\) on the full comb.
Indeed at Fourier width \(O(M^2)\),
\[
    \sum_{|k|\lesssim M^2}|\widehat{1_E}(k)|^2
       \ll \mu\, n^3/V^4 .
\]
Use a positive Fejér kernel with sufficiently large width to
majorize the left, write the result as the pairing of \(1_E\)
with its smoothing, and dominate the smoothed copy by
\(V^{-4}\) times the smoothing of \(G\); the latter is
\(O(n^3)\) by the three-fixed-root count. Thus the nonzero alias
cost is at most \(L\mu n^3/(Q V^4)\), as needed. In the exact
case use \(L\mu/Q\) plus the negligible tail; indeed
\(n^2/\rho=n^4/(\mu V^4)\ge1/\mu\).
Third, as in §3 the full comb of \(G\) is at most \(L n^2\).
These bounds hold simultaneously in \(\beta\) since they use
absolute majorants.

The first threshold in (8) now follows by comparing the full
comb of \(h_E\) to (7). Where the second fails, bound \(W_E\)
by \(\mu\rho G/(Ln^2)\), choosing a sufficiently larger subpower
loss here. The final inequality in (8) follows by
\(\mu V^8\ge T_*\). Pay the aperture tail and delete successful
teeth as before. For the smoothed statement, \(E\) need not have
any smooth boundary.

## 5. At the original denominator in the actual near-sixth model

There is one uniform version that reaches the old denominator
**without** the extra \(n^\eta\), and is reusable after adaptive
intersections. Require
\[
 |jS|\le n^{2+o(1)}\quad\text{for every fixed }j,\qquad
 V\ge n^{1-o(1)},\qquad \mu\ge n^{-2-o(1)} .
\]
Then \(\mu=n^{-2+o(1)}\) by \(T_4\). We use only the zero comb
centre \(\beta=0\) in this version. For one typical \(p\asymp n\),
simultaneously for **all** such bright sets \(E\), there are at
least \(n^{c-o(1)}\) different nonzero \(a\bmod p\) with true
shifts satisfying
\[
     \|t-a/p\|\le n^\zeta/M^2,\quad
     |F(t)|\ge n^{1-o(1)},\quad
     |E\cap(E-t)|\ge n^{-2-o(1)} .                                    \tag{9}
\]
Here \(c>0\) is fixed along the low-fold sequence, \(\zeta>0\)
can be any small fixed constant, and subpower input losses are
understood as fixed envelopes for a simultaneous statement.
No estimate says \(t=a/p\) exactly.

To see this, take the positive kernel above with **nonnegative**
Fourier coefficients. By (7) even the full \(p\)-comb of \(W_E\)
is at least \(\mu\rho=n^{-2-o(1)}\): the aliases only help.
The full \(p\)-comb of \(G\) at any shift is at most \(Ln^2\)
by the same prime averaging as before. That typical-prime
condition is independent of \(E\), and gives an \(L n^{-4}\)
upper for the full comb of \(h_E\), by integrating \(1_E\)
against the comb of \(1_E\le G/V^4\) at its variable translate.
These two bounds permit the same threshold argument with
\(n^{1-o(1)}\) and \(n^{-2-o(1)}\).

For the nonzero numerator count we now need an actual gain at
each tooth. By the [low-fold physical block improvement, §3](../notes/support-astra63-absolute-frequency-blocks-and-broad-rational-cells.md)
from the [inverse-cubic window theorem](original-inverse-cubic-window-entropy-transport.md),
there exists \(c>0\) with
\(\sup_\gamma(\nu_R*G)(\gamma)\le n^{3-c}\) (decrease \(c\)
to absorb constants). Thus
\[
 \sup_\gamma(\nu_R*h_E)(\gamma)
          \le \mu n^{3-c}/V^4,\qquad
 \sup_\gamma(\nu_R*W_E)(\gamma)
          \le \left(\frac{\mu^2 n^{3-c}}{V^4} n^{3-c}\right)^{1/2}
          \le \mu n^{1-c+o(1)}
\]
by \(0\le h_E\le\mu\) and Cauchy. Dividing by \(p\) proves (9)
after discarding the zero numerator and the kernel tails.

In particular, at this **same** prime and for any fixed depth,
iterate (9) on \(E\gets E\cap(E-t)\). One obtains a genuine
translated Boolean cube inside \(E\) with every chosen direction
bright and close to a fraction at this same denominator. The
subset sums of the chosen numerators can be required distinct
modulo \(p\) by excluding the bounded number of previous
subset-sum differences at each step. This works also when
\(E\) already records a paired displacement \(d\). It is an
angular cube, **not** a cube in the original integer roots, and
there is no claim for growing depth or a fixed-width near-unit
threshold. In particular none of these conclusions supplies an
early secant label.

[Actions controls](../experiments/original_real_d_chord_combs.py)
compare the signed prime projection, the two different waves'
zero terms, aperture deletions and the positive return identity
on finite examples. The next test is to use the many nearly
rational directions at one old prime *with* their real errors,
rather than evaluating the wave at the rational centres. The
unrestricted eighth moment is still open.