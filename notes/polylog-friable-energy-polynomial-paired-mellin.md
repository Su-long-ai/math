# A polynomial-drift bound for true paired Mellin phases

2026-12-15 UTC. **Proved weighted cancellation for a small
fixed polynomial range of genuine real drifts.** This does
not supply the \(3/4\) energy estimate, nor extrapolate to
the scale that exactly reads the original equality mass.

Freeze \(y=(\log T)^{3/2}\), put \(L=\log T\), and retain
actual smooth numbers in every stock. For two fixed compact
smooth logarithmic weights, two genuinely retained fixed
prime palettes, comparable positive normalized coefficients
\(A_1,A_2\asymp1\), and actual heights \(V_i\ge T^\kappa\)
of fixed polynomial size, consider
\[
 S_{\chi_1,\chi_2}(\tau)=
 \sum_{n_1,n_2} \prod_{i=1}^2
   \bigl[w_i(\log(n_i/V_i))\chi_i(n_i)\bigr]
   (A_1 n_1/V_1+A_2 n_2/V_2)^{i\tau}.
\]
The characters may be arbitrary Dirichlet characters,
including principal ones, with unit filtering built into
their values. They need not have polylogarithmic conductor.
For a fixed sufficiently small \(\omega>0\),
\(W=T^\omega\), there is a fixed \(\epsilon_*>0\) such that
\[
  \left(W^{-1}\int_W^{2W}|S_{\chi_1,\chi_2}(\tau)|^2\,d\tau\right)^{1/2}
                \ll (V_1V_2)^{1/3}T^{-\epsilon_*}.
\]
This reads \(\log(A_1 n_1/V_1+A_2 n_2/V_2)\) on the same
two true smooth roots. It is not a separately rounded
multiplicative or additive phase.

## 1. True prime-product near-collisions beat the bad-time barrier

Use the already proved [uniform nonzero smooth gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts):
\(r_{Z,y}(h)\ll Z^{1/3-\eta}\) for \(h\ne0\), at any
fixed polynomial \(Z\). One can fix a single sufficiently
small \(\eta>0\) as the fixed multiplicative constant in
\(y\asymp(\log Z)^{3/2}\) changes. In that argument this
constant enters Rankin's subpower factor and the size
threshold, not the margins in Bourgain's theorem, the
exponents in the CRT inverse or the chosen fixed root
scales. This observation is useful when \(\omega\) is
chosen after \(\eta\).

For a top-prime dyad \(\ell\asymp z=L^b\) where \(b\)
is sufficiently close to \(3/2\), take a normalized
prime polynomial \(P_\chi(t)\) whose weights have
absolute value at most a constant times
\(1/\#\{\ell\asymp z\}\), supported on a chosen genuine
palette. The weights for the Euler application can be
taken nonnegative and of total at most one by normalizing
using the full dyad. They include the fixed test factors
\((\ell/z)^{-\sigma}\), after changing a fixed constant.
For a tiny fixed \(\rho>0\), choose \(k\) with
\((2z)^k=W^{1+\rho+o(1)}=:Z\).
Unique factorization makes each coefficient of
\(P_\chi(t)^k=\sum_n a_n\chi(n)n^{-it}\) at most
\(k! (O(1)/\#\{\ell\asymp z\})^k=Z^{-(1-1/b)+o(1)}\).
Repeated primes are allowed here; an ordered product
with a given integer value has at most \(k!\) histories.
All coefficient values come from genuine prime products.

Integrate the square of this polynomial against a fixed
Schwartz majorant of any interval of length \(W\), then
take absolute values of the Fourier kernel for nonzero
differences. The diagonal costs at most
\(Z^{-(1-1/b)+o(1)}\). Since
\(|\log(n/m)|\ge |n-m|/Z\), the off-diagonal bound using
\(r_{Z,y}\) is
\[
  T^{o(1)} Z^{-2(1-1/b)+1/3-\eta}
               \sum_{h\ne0}(1+W|h|/Z)^{-A}
   \ll T^{o(1)}\,Z^{\,4/3-2(1-1/b)-\eta}/W .
\]
The center of the real interval contributes only
a unit phase. Both terms are \(O(W^{-1/3-c_0})\) for
some \(c_0>0\) by choosing \(\rho\) small compared with
\(\eta\), and taking the \(b\)-range sufficiently close
to \(3/2\). Merely applying a smooth AP cap in place
of the uniform nonzero-gap theorem loses the strict
saving at this choice.

Choose \(\delta>0\) very small compared with these
margins. In the Euler products at
\(\sigma_0=1/3-\delta\), primes below \(L^{3/2-C\delta}\)
for a fixed sufficiently large absolute \(C\) can
be bounded absolutely by \(o(L)\) in the logarithm.
The repeated-prime terms cost \(o(L)\) as well.
In each higher dyad declare the time bad when the
normalized prime coefficient is larger than \(L^{-4\delta}\).
The preceding moment and Markov give relative size
at most \(W^{-1/3-c}\), \(c>0\): the threshold contributes
only \(L^{8\delta k}=W^{O(\delta)}\). There are only
polylogarithmically many dyads. Grid the compact
\(\sigma\) strip and enlarge the bad sets by a
sufficiently small inverse-polylogarithmic distance:
derivatives of the normalized sum in \(t\) and \(\sigma\)
are \(O(\log L)\). The enlarged set still has relative
size \(b_*=W^{-1/3-c'}\) for a fixed \(c'>0\).
Outside it, uniformly on the strip,
\(|Z_y(\sigma+it,\chi)|\le\exp(o(L))\).
On the line \(\sigma=1/3\), the same bound holds for
every \(t\) by the absolute Euler product.

## 2. True paired slopes and a sparse contour detour

Mellin-invert in the two real logarithms. Use a contour
equal to \(\sigma_0+it\) on the good segments and
returning to \(1/3+it\) on the bad segments. For an
explicit interpolation, place all bad grid boxes inside
a widened union of intervals, hold the original line
on them, and make the transitions on an adjacent
inverse-polylogarithmic layer contained in the
threshold-enlarged good/bad union. At every point
with \(\sigma<1/3\) the required prime estimate holds
by choosing the original threshold with slack and
moving out of the unsafe grid cells before
transitioning. The widened transition-time cost is
still \(W b_*\) up to polylogarithmic factors, and
derivatives of the contour cost at most
polylogarithmic factors. Use the original line
outside a fixed multiple of the relevant frequency box,
with the same kind of interpolation just outside that
box. There are no poles for \(\sigma>0\) in a finite
Euler product. Both absolute convergence of the
pair inverse integral and the contour deformation
follow from smooth compact weights and repeated
integration by parts outside the stationary box.

For the paired real phase, set \(r=z_1-z_2\),
\(s=z_2\). Its phase in the inverse transform is
\[
    \tau\log(A_1e^r+A_2)-t_1r+(\tau-t_1-t_2)s .
\]
The second derivative in \(r\) has magnitude comparable
to \(W\) on the fixed compact support for
\(W\le\tau\le2W\). Thus the true transform is
\(O_A(W^{-1/2}(1+|\tau-t_1-t_2|)^{-A})\): first
integrate by parts in \(s\), then use the second derivative
bound in \(r\). If either \(|t_i|\) exceeds a sufficiently
large fixed multiple of \(W\), nonstationary integration
by parts gives arbitrarily strong additional decay.
The same bounds hold on the bounded Mellin strip.
This is a one-dimensional stationary cost **per pair**,
not two independent square-root costs.

After factoring out \((V_1V_2)^{1/3}T^{o(1)}\), the
one-slot time function is bounded by
\(T^{-\kappa\delta}{\bf1}_{[-C W,C W]}+{\bf1}_{B_i}\),
\(|B_i|\le W b_*\); contour factors and tails have been
absorbed into subpower losses. Apply Young's convolution
inequality in the **same** shared parameter
\(\tau=t_1+t_2+O(1)\). In normalized \(L^2\) on
\([W,2W]\) the four contributions are bounded by a
fixed multiple of
\[
 T^{-2\kappa\delta}W^{1/2}
 +T^{-\kappa\delta}W^{1/2}b_*
 +W^{1/2}b_*^{3/2}.
\]
Both mixed terms are included. The last exponent is
strictly negative in \(W\), unlike the exact
\(b_*=W^{-1/3}\) balance from the AP-only moment.
Now take \(\omega\) small against \(\kappa\delta\).

## 3. A positive actual short-interval consequence

There is no stationary square-root cost for a **short
cutoff**, as opposed to an oscillatory archimedean phase.
Let \(V=T^{c_V+o(1)}\) at fixed \(c_V>0\),
\(W=T^\omega\) with \(\omega>0\) sufficiently small,
\(H=V/W\), and let \(v_0\asymp V\). For a fixed nonnegative
compact smooth function \(\psi\) majorizing the unit
interval, set \(g(z)=\psi((Ve^z-v_0)/H)\).
Its support in the actual log coordinate \(z=\log(n/V)\)
has length \(O(1/W)\). On the bounded Mellin strip, the
transform satisfies
\[
       |\widehat g(\sigma+it)|\ll_A
                    W^{-1}(1+|t|/W)^{-A}.
\]
Indeed the real \(\sigma\)-weighted support has bounded
amplitude and \(j\)-th derivative \(O_j(W^j)\), so both
direct \(L^1\) and integration by parts give the estimate.

The same adaptive contour argument now yields, at the
same good–bad threshold,
\[
 \left|\sum_{n\ {\rm genuinely\ smooth}}
         \chi(n)\psi((n-v_0)/H)\right|
     \le V^{1/3+o(1)}
                  \left(V^{-\delta}+W^{-1/3-c'}\right).          \tag{*}
\]
To see the decay at large Fourier heights, cover the
original frequency axis by translates of intervals of length
\(W\). The true product estimate in §1 is uniform in
every translate, also when the central time is large,
because it enters the product moment as a unit phase.
Its threshold cover therefore supplies bad measure
\(O(W^{2/3-c'})\) on each such interval, and the transform
decay sums their contributions. Beyond a sufficiently
large fixed polynomial height in \(T\) one can instead
keep the original line, using fixed-order \(L^1\) tail
decay and the absolute Euler bound. All intermediate
horizontal contour pieces are charged to the same
threshold-enlarged bad measure. Principal characters,
whose low frequency neighborhood can be bad, do not
introduce a pole in the finite Euler product.

If \(\omega/3<c_V\delta\), the right hand side of (*) is
strictly below \(H^{1/3}\) by a fixed power of \(T\).
In particular, with \(\chi=1\) and positive smoothing,
this proves a **uniform positive power improvement over
the progression cap for actual long smooth roots in
near-full polynomial short intervals**. A fixed palette
can be chosen beforehand, and the signed smoothed
version in (*) even holds for any completely multiplicative
function of modulus at most one. It is not a positive
majorization bound for arbitrary signed subinventories.
No novelty relative to every known smooth-interval bound
is asserted. Nor does this give an upper for arbitrary
much shorter intervals or for the full energy.

### A genuine short AP, with the arch centre free

There is a stronger fixed-modulus consequence. For an
actual positive integer modulus \(m\), average the
prime-product moment over **all** characters mod \(m\).
Exact character orthogonality now leaves only actual
differences \(h\equiv0\bmod m\) of the unit products.
Thus the bound for the nonzero differences in the
discipline of §1 gains \(m^{-1}\): summing the same
decaying kernel over nonzero multiples of \(m\) costs
\(O(Z/(Wm))\), with the choice
\(Z=(Wm)^{1+\rho+o(1)}\). The literal product diagonal
is unchanged. For fixed positive sufficiently small
exponent of \(Wm\), the bad proportion averaged over
characters is \((Wm)^{-1/3-c}\). The grid and contour
correction are made for each character separately,
then their bad measures are averaged. This uses no
equidistribution assumption between an ordinary
prime and the actual roots.

Apply unit-residue inversion and the uniform short
transform above. For any prescribed unit \(a\bmod m\),
uniformly at the same interval centre,
\[
 \left|\sum_{\substack{n\ {\rm genuinely\ smooth}\\ n\equiv a\bmod m}}
       \psi((n-v_0)/H)\right|
   \ll V^{1/3+o(1)}
           \left(V^{-\delta}+(Wm)^{-1/3-c'}\right).              \tag{**}
\]
When the fixed exponent of \(Wm\) is less than
\(3c_V\delta\), this strictly improves the progression
cap at its actual index scale \(V/(Wm)\).
For a nonunit residue divide the true
\(d=(a,m)\), which must be smooth if any root is
present, and use \(V/d,m/d\) with the same \(W\).
An improvement then depends on the **remaining**
modulus and shortness: for instance there is no
general long-range improvement for the zero
residue modulo a smooth \(m\), where the stock
may just be an honest dilation of the full alphabet.

A smooth real phase on this same short log box
can be inserted in (*) and (**). Write it as its
log-linear tangent plus a residual. If the \(j\)-th
derivatives for \(j\ge2\) are \(O_j(W^j)\) on the
short box, the scaled residual bump has uniform
derivative bounds, and the transform is
\(W^{-1}(1+|t-t_0|/W)^{-A}\), where the actual
first derivative \(t_0\) is unrestricted.
The moment proof is uniform in the centre of the
time window, so it pays the same error. This
handles a fixed-variable polynomial real phase
of normalized drift up to \(W^2\) on the box, or
an arbitrary pure logarithmic slope. Covering the
whole long box by these small windows reintroduces
a real coverage cost. The short AP estimate is an
individual-face bound, not a bound on the necessary
same-gap weighted long-face covariance.

## 4. Why this does not give a whole-angle reference

For conjugate pairing of two actual equal sums, the
natural real parameter is shared between the two shores.
Independent slopes multiply a genuine equality by a
separate Mellin coefficient of its common true sum.
Localizing that sum to a short prescribed window can
restore positivity, but no compatible large real source
in the same window has been proved.

For very large real windows the failure to extrapolate
is exact: if \(R_\chi(s)\) is the true twisted pair-sum
coefficient, then the normalized square at
\(W\ge T^{1+c}\) with fixed \(c>0\) reads asymptotically
\(\sum_s |R_\chi(s)|^2\), by the actual
\(\log s\) separation. This is a fixed positive
energy, not a quantity going to zero with \(W\).
Already the true ordinary diagonal imposes a floor
in any positive whole-angle bound. A larger
near-collision decay only in the bad Mellin times
cannot eliminate that contribution on the good contours.
The small polynomial drift range obtained here and the
unconditional [local p-square high-digit bound](polylog-friable-energy-local-smooth-high-digits.md)
are separate audited components; neither supplies the
missing exact real-window transfer.
