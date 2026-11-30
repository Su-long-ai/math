# One genuine signed prime can dominate many prescribed nearby primes

A pointwise propagation assertion is false for true cubic
banks, even with the same light input, the same actual own
\(p\)-rows, long exact-depth-one native contacts, and a phase
on the actual joint minor sets. This is **not** an integral
obstruction and does not supply a lower for an exact
eight-root zero coefficient. It complements the
[adaptive prime dominance inverse](large-q-signed-adaptive-prime-dominance.md).

Let \(M\asymp n^2,\ P=n^a,\ Q=n^b,\ b=1/2+\beta\),
with fixed \(a,\beta\ge0\) and
\(\lambda=1/2-a-3\beta>0\).
Fix distinct actual primes \(p\asymp P,\ q\asymp Q\),
with \(p>3\) and \(q\equiv2\bmod3\), and any finite
prescribed collection \(\mathcal Q'\) of other actual
inert primes \(q'\asymp Q\). No separation beyond
distinctness from \(p,q\) is needed; the members may
be as close to \(q\) as actually available.
Choose any measurable masks \(\Theta_r\) (one per
native prime under consideration) with mean
\(O(n^{-\xi})\), for a fixed \(\xi>0\).
In particular one can use the actual joint alias
major masks of the earlier note in its strict
denominator range.

There are a fixed \(c>0\), a single actual set \(A\) of
size \(\asymp n\) in an interval of height \(O(M)\),
and one actual real phase \(\alpha_0\), with these
properties:

* In two fixed distinct own \(p\)-rows the actual \(q\)
  bank has mass \(W\asymp n^2/(P^2Q)\). Its chords are
  long, with actual \(q\)-depth exactly one and unit
  native \(q\)-derivatives. At \(\alpha_0\) its projected
  phase sum has magnitude \(\asymp W\), and its real
  signed four-distinct alias integrand is \(\gg W^4\).
  Also \(\Theta_q(\alpha_0)=0\).
* For all but an \(O(n^{-c})\) fraction of the
  prescribed \(q'\)'s, one has \(\Theta_{q'}(\alpha_0)=0\)
  and in the same real \(p\)-rows a legal \(q'\)-light
  trim of comparable raw size with long, actual
  depth-one \(q'\)-chords, but the corresponding
  actual phase sum is only \(O(n^{-c}W)\).
  If the prescribed list has size at most a smaller
  fixed power \(n^{c'}\), the assertion can be made
  simultaneously for **every** member of that list.

In the second item the light trim is the permitted
\(q'\)-dependent removal of whole heavy endpoint
columns, followed by removal of the genuinely deeper
edges. We do not claim a pointwise signed
four-distinct upper for the other primes under
arbitrary masks.

## 1. Real phases provide both sign choices at the native pitch

Use two disjoint fixed high root slabs of lengths
\(\asymp M\), separated by \(\asymp M\), and the actual
\(p\)-rows \(i=1,j=2\) in the two roles \(e\in\{i,j\}\).
For each nonzero \(q\)-row \(r\), take the candidate
integer root pool \(T_{r,e}\) in that actual slab and
\(p,q\) cell. Write \(x=r+qz\), using \(1\le r<q\);
restrict \(z\bmod q\) to the first half of the digits
in role \(i\), and to the disjoint second half
in role \(j\). Thus any two actual roots in the
same \(q\)-row across the roles make an exact
depth-one \(q\)-chord. All such roots are \(q\)-units.

Write \(D_1=M/(P Q)\) and \(D_2=D_1/Q\).
Then \(|T_{r,e}|\asymp D_1\).
For \(q'\in\mathcal Q'\) and a residue \(s\bmod q'\),
write \(T_{r,e,s}=T_{r,e}\cap\{x\equiv s\bmod q'\}\).
Before the half-digit rule the physical progression
has about \(M/(pqq')\asymp D_2\) terms, and its
successive lift digits modulo \(q\) cycle through
all residues since \(p q'\) is a unit. Thus the
half-digit population differs from the exact
fraction of this progression by \(O(q)\).
In particular each \(T_{r,e,s}\) has \(O(D_2)\) elements
and
\[
 \left|\frac{|T_{r,e,s}|}{|T_{r,e}|}-\frac1{q'}\right|
                 \ll Q/D_1,\qquad Q/D_2\ll n^{-\lambda}.
                                                               \tag{1}
\]

Take a small fixed \(\gamma>0\) with
\(10\gamma<\min(\lambda,\xi,b)\), and
\(\varepsilon=n^{-b/2-\gamma}\).
For a sign \(\sigma=\pm1\), let \(S_{r,e}^{\sigma}(\alpha)\)
be the roots in \(T_{r,e}\) whose actual cubic phase
\(e(\alpha x^3)\) is in the circle arc of angle
radius \(\varepsilon\) about \(\sigma\).
The sign is not yet chosen. Each such membership
indicator has mean \(2\varepsilon\).
For distinct actual \(x,y\asymp M\), the covariance
of any two such arc tests is
\[
                         O\!\left(\frac{\gcd(x,y)^6}{x^3y^3}\right).
\]
To see this, expand the two circle indicators in
Fourier modes. After removing the zero means,
surviving modes are
\((m_1,m_2)=(k y^3/d^3,-k x^3/d^3)\),
\(d=\gcd(x,y),\ k\ne0\).
An interval has nonzero Fourier coefficients of
size \(O(1/|m|)\); summing \(1/k^2\) gives the bound,
uniformly in the angle centers. For fixed \(x\) the
sum of these bounds over \(y\asymp M\) is
\[
            \ll M^{-6}\sum_{d\mid x}d^6(M/d)
            \ll_\eta M^\eta .
\]
Thus the eligible population in **any fixed subset**
of \(D\) actual candidate roots has variance
\(O_\eta(M^\eta D)\). All of the following averaging
is over the actual real phase, not over independent
root phases.

Call \(r\) good at \(\alpha\) if both roles and both signs
have at least a fixed small multiple of \(\varepsilon D_1\)
eligible roots. The expected bad fraction is
\(O(M^\eta/(\varepsilon^2D_1))\).
For good \(r\) define probability vectors across each
\(q'\) grid by
\[
 \pi_{r,e}^{\sigma}(s)=
             \frac{|S_{r,e}^{\sigma}\cap T_{r,e,s}|}
                  {|S_{r,e}^{\sigma}|}.
\]
On such rows the denominator is \(\gg\varepsilon D_1\).
Applying the variance bound to the subcells and to the
whole pool, and using (1), gives
\[
 \mathbb E_\alpha\!\left[
  1_{\text{good }r}\sum_s
           |\pi_{r,e}^{\sigma}(s)-1/q'|^2\right]
  \ll_\eta
    \frac{M^\eta}{\varepsilon^2 D_1}
                          +\frac{Q^3}{D_1^2}.               \tag{2}
\]
For the first term, write eligible counts as
\(2\varepsilon |T_{r,e,s}|+\Delta_s\), and the total
as \(2\varepsilon|T_{r,e}|+\Delta\). The numerators after
subtracting the underlying occupancy are
\(\Delta_s-\Delta |T_{r,e,s}|/|T_{r,e}|\).
Summing expected squares costs \(O(M^\eta D_1)\);
divide by \(\gg\varepsilon^2D_1^2\). The second term
is the squared underlying occupancy error in (1)
summed over \(O(Q)\) columns.

Normalize (2) by multiplying by \(Q\). Its right side
is \(O(n^{-c_0})\) for a fixed \(c_0>0\), since
\[
  M^\eta/(\varepsilon^2 D_2)
       \ll n^{-\lambda+2\gamma+O(\eta)},\qquad
  (Q/D_2)^2\ll n^{-2\lambda}.
\]
Use Markov for the bad-row fraction, the normalized
discrepancy averaged over \(r,e,\sigma,q'\),
and the fraction of failed \(q'\)-masks. Their
expectations are all power-small. We can therefore
fix **one** \(\alpha_0\) outside \(\Theta_q\) where
all three averages are power-small. Retain its common
good \(q\)-rows, with number \(R\asymp Q\). Put
\[
 \Delta(q')=\frac{q'}R\sum_{r,e,\sigma}\sum_s
                           |\pi_{r,e}^{\sigma}(s)-1/q'|^2.
\]
Its average over \(q'\) is power-small.
There is no false union bound over all CRT cells
or all the auxiliary prime masks.

## 2. Choose one fixed input by sign and root sampling

Independently for each retained \(r\), choose one
uniform random sign \(\sigma_r\) and use it for **both**
roles. In each role sample
\(m=\lfloor c_1 n/(P Q)\rfloor\) distinct actual roots
uniformly from \(S_{r,e}^{\sigma_r}(\alpha_0)\), using
independent samples across rows and roles conditional
on the signs. Here \(c_1>0\) is a small constant, so
both selected row-pools have \(N=Rm\asymp n/P\) roots.
The eligible sizes allow the sampling because
\(\varepsilon D_1/m\gg\varepsilon n\) grows by a power.
Set \(W=Rm^2\), the actual full \(q\)-bank mass.
All selected roots in row \(r\) have actual phase
\(\sigma_r+O(\varepsilon)\), so
\[
                         g_q(\alpha_0)=W+O(\varepsilon W).
                                                               \tag{3}
\]

For an auxiliary \(q'\), role \(e\), and column \(s\),
let \(X_{r,s}\) be the sampled occupancy from \(r\),
\(U_s=\sum_r X_{r,s}\), and
\(Z_s=\sum_r\sigma_r X_{r,s}\).
Define \(F_e(s)\) as the actual complex phase sum
on that column. The hypergeometric sampling variance
sums to at most \(m\) over \(s\) for each \(r\):
explicitly, conditional on the sign, its coordinate
variance is \(m\pi_s(1-\pi_s)(|S|-m)/(|S|-1)\).
Independence across rows and the sign expectation
\(m(\pi_r^+-\pi_r^-)/2\) give
\[
 \begin{split}
 \mathbb E\sum_s |Z_s|^2&\ll
                          W(1/m+1/Q+\Delta(q')),\\
 \mathbb E\sum_s |U_s-N/q'|^2&\ll W(1/m+\Delta(q')) .
 \end{split}                                                \tag{4}
\]
Indeed the root-sampling contribution is \(O(Rm)\).
For \(Z\), the remaining centered sign variance is
at most \(m^2\sum_{r,\sigma}\|\pi_r^\sigma\|_2^2
\ll m^2(R/q')(1+\Delta)\).
The squared total signed mean is at most
\(R m^2\sum_{r,\sigma}\|\pi_r^\sigma-1/q'\|_2^2
\ll W\Delta\) by Cauchy.
For \(U\) the uniform part cancels from its centered
sign variance and its mean after subtracting
\(N/q'\); the same proof gives the second estimate.
This uses the sign-independent underlying occupancy
only through the measured discrepancy, not as a
randomness assumption. Finally
\(|F_e(s)-Z_s|\ll\varepsilon U_s\), and since
\(N^2/q'\asymp W\), (4) yields
\[
              \mathbb E\sum_s|F_e(s)|^2
                  \ll W(1/m+1/Q+\varepsilon^2+\Delta(q')).   \tag{5}
\]

True \(q'\)-depth at least two can be removed rather than
confused with ordinary matching. For any first-role
root \(x\), a second-role candidate in a specified
\(q\)-row and congruent to \(x\bmod(q')^2\)
lies in one actual \(p q(q')^2\) class.
There are \(O(D_1/Q^2+1)\) such candidates before
requiring eligibility, and \(D_1/Q^2\gg1\) by the
assumed \(\lambda>0\). Thus, conditional on the signs
and \(x\), the probability for any sampled second-role
root position from any fixed \(q\)-row is
\(O((\varepsilon Q^2)^{-1})\).
The expected total cross-role \(q'\)-deep pairs is
therefore \(O(N^2/(\varepsilon Q^2))
=O(W/(\varepsilon Q))\), a power-saving.
This argument does not require prescribing both
prime-square digits in any one physical root pool.

Average (4)–(5) and the deep mass over the prescribed
\(q'\)'s. There is one fixed sampled input for which
these normalized averages are power-small. It can
also be chosen on the high-probability sign event in
§3 below (use Markov with any fixed constant loss).
After decreasing the power margin, all but a
power-small fraction of \(q'\)'s satisfy each
desired small bound and are joint-minor at \(\alpha_0\).
If the prescribed list is itself smaller than a
sufficiently small fixed power, then the sum over
the list is power-small and every prescribed prime
satisfies these bounds; in particular no failed
\(q'\)-mask can occur on that list.

To see that the lawful \(q'\)-light banks have
comparable raw mass, (4) shows
\(\sum_s U_{i,s}U_{j,s}=N^2/q'+o(W)\).
Remove whole columns where either role occupancy
exceeds a fixed sufficiently large multiple of \(m\).
For those columns the square-occupancy sum in the
heavy role is bounded by a constant times its
squared deviation in (4); Cauchy with the other
role shows the removed product population is
power-small relative to \(W\).
Remove also the single zero column (its product is
\(O(W/Q)\) plus the same deviation losses).
Then remove the actual \(q'\)-deep edges.
The retained independent bank has weight
\(\asymp W\), actual long depth-one chords and
honest \(pq'\)-light endpoints.
For its phase sum, before removing deep edges
Cauchy across retained columns and (5) bound its
magnitude by a power-saving times \(W\);
the deep-edge removal changes it by at most the
actual removed population. Thus the same is true
of the genuine depth-one bank at \(\alpha_0\).

If the total input is required to have size
\(\asymp n\) for growing \(P\), fill the other
own \(p\)-rows from a disjoint interval of
\(O(n)\) consecutive integers at comparable height,
omitting the two selected rows. This provides
\(O(n/P)\) elements per \(p\)-row and
\(O(n/Q)\), \(O(n/(P Q))\) per native and mixed
cell (on the selected rows use the existing
lawful trims for \(q'\)). It has no effect on
any phased comparison in the chosen two rows.

## 3. The dominant bank has a genuine four-distinct peak

For each actual \(c\bmod q\) and either role, the source
root sum at \(\alpha_0+c/q\) is
\[
           m\sum_r \sigma_r e_q(c r^3)+O(\varepsilon Rm).
\]
Independent sign concentration gives, simultaneously
for these \(O(Q)\) finitely many coefficients,
\(O(\sqrt{Q\log M})\) for the absolute value of
the leading sign sum with probability \(1-o(1)\).
For example apply the elementary exponential
moment bound \(\prod_r\cosh(t a_r)\le
\exp(t^2\sum_r a_r^2/2)\) to its real and imaginary
parts, then a union bound. The phase error is no
larger because \(\varepsilon\sqrt Q\ll n^{-\gamma}\).
The chosen input can satisfy this event as well as
the positive average bounds in §2.

The projected score bank for inert \(q\) is precisely the
ordinary native one: \(x^3\equiv y^3\bmod q\) implies
\(x\equiv y\bmod q\); all these true chords have depth one
by the disjoint lift digits. There is no exact zero score
since the two actual slabs are disjoint and positive.
For the product \(h=F_i\overline{F_j}\), all native
source aliases therefore satisfy
\(\max_c|h(\alpha_0+c/q)|\ll W\log M\), while (3)
gives \(|g_q(\alpha_0)|\asymp W\).
The omitted repeated-index products among the \(q^4\)
four-alias terms number \(O(q^3)\). Their pointwise
normalized contribution in absolute value is
\(O(W^4\log^4 M/Q)=o(W^4)\).
Hence the **true signed** four-distinct expression at
the same real phase is \(\gg W^4\) at the dominant prime.

This establishes only a pointwise failure of direct
propagation to a fixed menu, even a small polynomial
one, or to a positive proportion of a larger nearby
prime family. The actual phases and input were selected
jointly for this construction. No mass bound in a
neighborhood, common-shift estimate, global
counterexample to the fourth benchmark, or affine
extremizer is asserted.

[Exact regression](../experiments/nearby_prime_true_phase_isolation_checks.py)
checks finite covariance, underlying digit occupancy,
and the sign/hypergeometric moment identities used
in the argument.
