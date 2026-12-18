# The short three-difference leg at two genuine mark scales

18 December 2026 UTC. **A full short-leg payment for a new
small-mark instance, and a conditional marked payment at the old
scale.** Neither is a bound for the remaining long legs or for
the signed masked receiver.

Use the frozen true smooth stock \(A(H)\), its cardinal \(N\),
difference count \(r\), and \(E=E(H)\le\mathcal E_H=K H^\beta\)
from the [two-bank CRT reduction](polylog-friable-energy-double-bank-crt.md).
Here \(K=\sup_{U\le V}U^{-\beta}E(U)\); the same prime cutoff
is used at every actual shorter height \(U\). Take \(H\) at
a fixed polynomial height in \(V\). The positive high--high
enlargement in [(2) of the three-high-angle note](polylog-friable-energy-three-high-angle-native-projections.md#2-original-low-amplitudes-and-genuine-zero-rotations)
is the sum of
\[
 \Lambda^{-2}\int X\,P_qX\,P_pX
 =\Lambda^{-2}\!\!\sum_{\substack{h_0+h_1+h_2=0\\q\mid h_1,\ p\mid h_2}}
                    r(h_0)r(h_1)r(h_2),                         \tag{1}
\]
where \(X=|F_{A(H)}|^2\), \(P_d\) is the full \(d\)-rotation
average, and the coprime \(p,q\) range over the actual marks.
In all short-leg arguments at least one **original nonzero**
\(h_j\) is at most \(T=H^{.24}\) in absolute value.

## 1. Rerun the true setup with smaller marks: the entire short sector

Take
\[
 a=.0025,\qquad P=Q=H^a,\qquad \beta=.7498,\qquad
 \Lambda=H^\tau,\qquad
 \tau=\frac{\beta}{2}-\frac16-\frac a2-.0001 .
\]
This is a new choice of actual factors, not a relabelling of
the old \(P=Q=H^{.01}\) calculation. Before choosing marks,
a genuine root below \(H^{1-\xi}\) for any fixed
\(0<\xi<1-a\) costs \(H^{-\beta\xi/4}\mathcal E_H\) by
the actual fourfold Hölder estimate with that shorter stock.
On each remaining genuine cross-coprime word, a greedy product
of the actual prime factors of \(x\) first crossing \(Q\)
gives \(q\mid x\) with \(q\in[Q,yQ]\); do the same for
\(p\mid z\) across the shores. The factors are coprime by
the original cross-shore coprimality and both exceed one.
The genuine menus are at most \(H^{a/3+o(1)}\) each, so the
overlapping positive cover costs no additional factor beyond
the sums that explicitly use these menus. The quotients have
the real ceilings \(H/q,H/p\); the corresponding complete
marked Fourier norms use these very stocks.

For clarity, all the preliminary steps needed to reach (1)
are valid at these parameters.

* On the actual small short-block ratio mask
  \(\sqrt{U_AU_B}\le H^{-.001}U_C\) of the true orbit CRT,
  the summed cost is
  \(H^{-.001}(PQ)^{1/6}\mathcal E_H H^{o(1)}
    =\mathcal E_H H^{-1/6000+o(1)}\).
  Indeed \(\sum_{p,q}\int U_C^2\ll H^{o(1)}
  (E+(PQ)^{1/3}N^2)\) by recovering both original marks
  at a literal nonzero difference. The \(N^2\) term is the
  separate full menu. Also
  \(\sum_{p,q}\int\|R_{\rm orb}\|_2^2\le (PQ)^{1/3}E H^{o(1)}\)
  by the unmasked identity in the original orbit calculation.
* The right low-amplitude region \(|F|\le H^{.203}\) costs
  \(H^{.406}\sqrt{N_{H/p}N_{H/q}}\) per pair; its summed
  exponent is \(.406+1/3+a/3=.740166\ldots<\beta\).
  Split the left factors at the displayed \(\Lambda\).
  Each single-low contribution uses the **other unsplit**
  factor, bounded for instance by
  \(\Lambda\sqrt{N_{H/p}E}\). To account for the true menus,
  this has exponent at most
  \(\tau+1/6+a/2+\beta/2=\beta-.0001\) when evaluated at
  \(E=H^\beta\); its relative bound improves if the
  envelope is larger. The double-low cost uses \(\Lambda^2N\)
  and has exponent \(2\tau+1/3+2a/3=\beta-a/3-.0002\).
  No truncated high factor is identified with an original
  short quotient stock.
* Genuine zero **rotations** are separate. Their double
  term sums to \(H^{o(1)}E(PQ)^{-2/3}\).
  One zero term is bounded by the unchanged orbit Cauchy
  estimate with
  \(\sum_p\int X P_pX\ll H^{o(1)}(E+P^{1/3}N^2)\)
  and \(\sum_q q^{-1}\ll H^{o(1)}Q^{-2/3}\). Its relative
  cost is \(H^{o(1)}P^{1/6}Q^{-2/3}=H^{-a/2+o(1)}\).
  These estimates use \(|F_{\rm hi}|\le|F|\) and hence
  do not deteriorate when \(\Lambda\) is raised.
* For the high--high absolute bound one uses the actual
  pointwise inequality \(|F_{\rm hi}|\le\Lambda^{-1}X\)
  under the positive rotation operators, then enlarges the
  positive integrand to the whole circle. This gives (1);
  it is not an equality with the masked signed integrand.
  The literal **physical gap zero** in (1) is a separate
  issue: all zero pays \(\Lambda^{-2}N^3(PQ)^{1/3} H^{o(1)}\).
  Exactly one zero costs at most \(H^{o(1)}\Lambda^{-2}N E
  \max(P,Q)^{1/3}\): keep its genuine \(r(0)=N\) and recover
  every label still on a nonzero leg, allowing the remaining
  menu only when that leg is zero.

For the strict part fix which original leg is \(t\). Each actual
\(p,q\) is a divisor of its original **nonzero** labelled gap.
Recover the two labels at subpower cost before taking a
positive enlargement. At any actual \(t\), Cauchy on the same
long gap gives \(\sum_h r(h)r(h+t)\le E\).
Fixing the first true short endpoint and using the real
translated window for the other gives
\[
      \sum_{0<|t|\le T}r(t)\ll H^{(1+.24)/3+o(1)}.
\]
Here \(2\tau=.4137666\ldots>(1+.24)/3=.4133333\ldots\),
so **all** such short legs in (1), marked or unmarked, contribute
at most \(\mathcal E_H H^{-.0004333\ldots+o(1)}\) (allowing
the three original short-leg choices). No assumption on
the joint residues of the long roots was needed. Neither the
specific numerical cutoffs of old §§3--4 nor any estimate
of the remaining long legs is inherited by this change.

## 2. Keep the old .01 marks: a genuine two-label short subregion

Here separately take \(P=Q=H^a\) with \(a=.01\).
Use \(\tau=\beta/2-1/6-a/2-\epsilon\), where
\(\Delta=.75-\beta>0\) and \(\epsilon>0\) will be small.
The same ledger just given uses the menus of this instance
and gives the single-low saving \(\epsilon\), double-low
saving \(a/3+2\epsilon\), and one-zero-rotation saving \(a/2\).
The diagonal exponents follow from the same displayed \(N^3\)
and \(NE\) terms, the right low exponent \(.742666\ldots\)
is below \(\beta\) for small \(\Delta\), and the old short
ratio cutoff \(H^{-.0034}\) still pays at these marks.

Suppose the short \(t\) is the **unmarked** \(h_0\), so the
other two original legs are \(h,h+t\) up to signs. With
\(m=pq\) fixed, \(q\mid h,\ p\mid h+t\) puts \(h\) in one
actual CRT class modulo \(m\). For \(S_m(a_0)=
\sum_{k\equiv a_0\bmod m}r(k)^2\), Cauchy between the two
actual shifts bounds their sum by the square root of two
class energies, each at most \(S_m(0)\). Indeed the Fourier
polynomial of \(r(k)^2\) is \(X*X\ge0\); the twisted finite
average for class \(a_0\) is bounded by the untwisted one.
Thus the two shifted-class bound is **independent of \(t\)**
for these fixed original labels.

Retain \(d=(t,m)\), a real divisor of \(m\), and suppose
\(d\ge H^{2a-\delta}\). For fixed \(m\), count the true short
legs divisible by each such \(d\) before summing the labels;
there are at most divisor-many choices of \(d\).
The [genuine mixed-cell theorem](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
gives a fixed \(\eta>0\) and the bound, for \(d\ge H^\kappa\),
\(0\le\kappa\le .02+o(1)\),
\[
 \sum_{\substack{0<|t|\le T\\d\mid t}}r(t)
 \ll H^{(1+.24-\kappa)/3-\eta(1+\kappa-.24)/3+o(1)}.          \tag{2}
\]
Indeed on comparable macro dyads \(U\ge H^{.30}\) the
actual pairs are in the same residue modulo \(d\) and
neighboring real cells of width \(T\). The resolution is
\(Ud/T\), in fixed exponent margins around \([.20,.781]\)
relative to \(U\). Cauchy over neighboring cells and the
mixed-cell square sum give the bound maximized at \(U\asymp H\)
(take \(\eta<1\)). Pairs with a smaller root have both roots
\(O(H^{.30})\) and cost only \(H^{.20+o(1)}\) in this first
moment. The result allows nonunit cells. Crucially, its
nonzero-gap input is the fixed-power **unconditional**
frozen-cutoff gap bound, not an assumption on \(\beta\).
Choose \(\eta\) on these fixed margins **before** choosing
\(\Delta,\delta,\epsilon\).

Now sum the uniform zero-class bound \(S_m(0)\) over the
actual \(p,q\). Every \(k\ne0\) there recovers \(p,q\) from
\(pq\mid k\); the \(k=0\) term really costs the complete
menu \(H^{2a/3+o(1)}N^2\ll\mathcal E_H\).
The displayed short-sector relative surplus after
\(\Lambda^{-2}\), at \(\kappa=.02-\delta\), is
\[
             \frac{\eta(.78-\delta)}3
                          -\frac{\delta}3-\Delta-2\epsilon>0
\]
by taking the last three sufficiently small.
This closes the indicated **near-full short divisibility**
subregion at the old mark size. For an originally marked
short \(t\), one may recover its own mark from \(t\), but
generally only **one** original congruence remains on the
long pair. The two-modulus argument does not extend to that
case unless the other divisibility is independently real
(for example all three original gaps are multiples of \(pq\)).

## 3. Genuine shorter long roots and true gcds in the same CRT

One can combine (2) with true long-root height and gcd
conditions without detaching the original tags. Still take
\(t=h_0\) unmarked. Give the four actual long roots ceilings
\(Z_i=H^{a_i}\), \(1\le i\le4\); let \(g\asymp G\) and
\(g'\asymp G'\) be the two actual pair gcds and put
\(\gamma=\log_H(GG')\). For this formula suppose all the
relevant \(Z_i/g\) or \(Z_i/g'\) are at least \(H^{.10}\).
In a fixed gcd bin the rescaled difference is \(k=h/g\);
a solvable physical CRT class on \(h\) becomes exactly
one class on \(k\) modulo \(m/(m,g)\). The roots really
lie at \(Z_1/g,Z_2/g\), or on the other arm \(Z_3/g',Z_4/g'\).

For unequal-height difference coefficients \(r_{U,W}(k)\),
the same shifted-class argument is valid in mixed form:
\[
 \sum_{k\equiv a_0\bmod n}r_{U,W}(k)^2
       \le\sqrt{S_{n,U}(0) S_{n,W}(0)}.                         \tag{3}
\]
In fact the Fourier polynomial of \(r_{U,W}^2\) is
\((F_U\overline{F_W})*(F_U\overline{F_W})\). Pointwise Cauchy
inside this convolution bounds its modulus by the geometric
mean of \(X_U*X_U\) and \(X_W*X_W\); a second Cauchy in the
finite mod-\(n\) average proves (3). This does not assert
positive definiteness of a mixed cross-correlation.

For the two actual gcd dyads, perform Cauchy in the physical
\(h\), charging the overlap of gcd bins by divisors of the
actual nonzero gaps. Use (3) and only then sum over genuine
\((p,q)\) at each fixed \(g\): the nonzero zero-class term
satisfies \(m/(m,g)\mid k\), so the original \(m\mid gk\)
and both marks are recovered from the literal nonzero
physical \(gk\). The \(k=0\) term is a true reference diagonal
and costs the full \(H^{2a/3+o(1)}N_U^2\), which is absorbed
by the frozen envelope at each \(U\ge H^{.10}\).
Cauchy for the two heights and the actual smooth \(g\)-menu
at \(G^{1/3+o(1)}\) then give
\(\mathcal E_H H^{-\beta(2-a_1-a_2)/2+o(1)}G^{1/3-\beta}\)
for that squared arm, and likewise for the other.
In applying (2) before summing labels, use the uniform-in-\(t\)
zero-class bounds at fixed \(p,q,g,g'\), so no independent
menu for \(d\) is introduced. The combined saving relative
to the elementary \(\mathcal E_H H^{(1+.24)/3}\) is
\[
 \frac{\kappa}{3}
 +\frac{\eta(1+\kappa-.24)}3
 +\frac{\beta}{4}\sum_{i=1}^{4}(1-a_i)
 +\frac{\beta-1/3}{2}\gamma .                                 \tag{4}
\]
This pays whenever it exceeds
\(.006666\ldots+\Delta+2\epsilon\) with fixed slack.
For example even omitting \(\eta\), with
\(\beta=.7498,\epsilon=.0001\), a true
\(GG'\ge H^{.04}\) suffices, as does
\(\kappa\ge .01\) together with total true height deficit
\(\sum_i(1-a_i)\ge .025\). The bounds do not force
either condition. The principal all-high, small-gcd and
small-\(\kappa\) cases at the old scale are not closed by
the CRT: the ordinary short progression saving can be
cancelled entirely by the genuine label menu, and its
modulation can only reuse, not independently repay, those
same two congruences.

All conclusions in this note concern positive (1) in the
indicated regimes. They neither extend the arbitrary
angle-masked signed expression by positivity nor close S01.
