# Genuine paired Mellin cancellation at large physical drifts

2026-12-16 UTC. **Proved normalized paired \(L^2\)
cancellation with the smaller-stock frequency parameter
up to any fixed margin below exponent \(2/3\).**
This uses the genuine logarithm of the actual sum or
difference, not an unrelated rounded additive phase.
No whole-angle fourth moment is claimed.

Let \(X^\kappa\le V_S\le V_L\le X^C\), with frozen
\(y\le(\log X)^{3/2}\), and let \(z_i=\log(n_i/V_i)\).
The weights are fixed compact smooth weights in the
two \(z_i\) coordinates. Multiply each actual smooth
root by a completely multiplicative coefficient of
modulus at most one (e.g. any Dirichlet character;
the two need not coincide).
Consider the paired phase
\[
            \exp\big(i\tau\log(A_1e^{z_1}
                                     \mathbin\pm \varepsilon A_2e^{z_2})\big),
\]
where \(A_1,A_2\asymp1,\ 0<\varepsilon\le1\).
For the minus sign require the expression in the logarithm
to stay bounded positively away from zero on the weight
support. For a literal sum or such a difference one can
take \(\varepsilon=V_S/V_L\) after normalizing by \(V_L\).
Let \(S(\tau)\) be this actual double sum and \(U=W\varepsilon\).
For any fixed \(\omega_-,\omega_+>0\) with
\(\omega_- \le\omega_+<2/3\), if
\[
                         V_S^{\omega_-}\le U\le V_S^{\omega_+},
\]
then for some fixed \(c>0\),
\[
 \left(\frac1W\int_W^{2W}|S(\tau)|^2d\tau\right)^{1/2}
               \ll (V_L V_S)^{1/3} V_S^{-c} X^{o(1)}.         \tag{1}
\]
In particular at comparable heights \(U\asymp W\) this
reaches a large polynomial range beyond the earlier
[one-cutoff paired argument](polylog-friable-energy-polynomial-paired-mellin.md).
For strongly split heights \(U\), not the raw \(W\),
is the actual small-root frequency scale.

## 1. The same paired transform at the actual curvature scale

Set \(s=z_1,r=z_2-z_1\). The real phase in the
two-variable Mellin transform is
\[
 \tau\log(A_1\mathbin\pm\varepsilon A_2e^r)
                  -t_2 r+(\tau-t_1-t_2)s .
\]
On its true compact support the first derivative of
the logarithm has size \(O(\varepsilon)\), and its
second derivative has absolute value comparable to
\(\varepsilon\). First integrate by parts in \(s\).
The second derivative bound in \(r\) then gives the
kernel upper
\[
  \ll_A U^{-1/2}(1+|\tau-t_1-t_2|)^{-A}
\]
in the actual stationary band \(|t_2|\ll U\).
Outside a larger such band integrate in \(r\)
to get arbitrary extra decay in \(|t_2|/U\),
retaining the displayed factor \(U^{-1/2}\).
All these bounds are uniform in the bounded real
Mellin strip. Partition \([W,2W]\) into intervals of
length \(U\). For each such output interval the
two time stocks are a located \(U\)-window on the
second coordinate and the corresponding **translated**
\(U\)-window on the first. The exact same estimates
and their decays sum over all other time windows.
This is precisely why bounds that are uniform in
the time center can be used at large imbalance.

## 2. Young on the actual layers

Use the [layered prime moments](polylog-friable-energy-layered-mellin-short-ap.md)
at time width \(U\), with modulus 1; the fixed
character can be absorbed in the individual
multiplicative coefficient. No average over new
characters is required here. Relative to \(V_i^{1/3}\),
a nonbottom level with decrement \(a_i=1/3-\sigma_i\)
has amplitude at most \(V_i^{-a_i}X^{o(1)}\) and time
fraction at most \(U^{-\lambda_i}\), with
\(\lambda_i=1/3-2a_i+c_1\) for one fixed \(c_1>0\).
The mesh can be chosen fine enough that the next
lower bad-set charge and all grid losses are
absorbed by shrinking \(c_1\).
The deepest good layer has time fraction one and
decrement \(a_0=1/3-\sigma_*\) arbitrarily close
to \(1/6\) from below, with \(\sigma_*>1/6\) fixed
before choosing the other margins.

A horizontal join on this shared kernel is treated
as a measure, not silently as a bounded time
function. Split each join into its vertical real-level
bands and charge to an adjacent next-lower bad cell.
Spread its weight uniformly across that actual
inverse-polylogarithmic time cell. There are at most
two touching boundaries per cell and real layer,
and the envelope \((1+|\tau-t_1-t_2|)^{-A}\) changes
by a bounded factor under this tiny shift. This
dominates joins pointwise by the same kind of time
function at a subpower cost. Original safe top
contours outside sufficiently large physical time
windows are paid by nonstationary decay. Thus the
contour argument does not introduce an atom into Young.

For two layers the normalized \(L^2\) on one output
\(U\)-cell, by Young on this same shared kernel, is
at most a fixed multiple of
\[
 V_L^{-a_1}V_S^{-a_2}\,
 U^{1/2-\max(\lambda_1+\lambda_2/2,\lambda_1/2+\lambda_2)}
              X^{o(1)}.                                     \tag{2}
\]
The same bound holds when the heights are swapped,
since both decrements may be priced at \(V_S\).
Write \(w=\log_{V_S}U\). For \(a_1\le a_2\), two
nonbottom levels give
\[
 (2w-1)a_1+(w-1)a_2-\tfrac32 c_1 w
 \ \le\ (3w-2)a_1-\tfrac32 c_1w .
\]
The two-bottom power is \(-2a_0+w/2\).
With one bottom and a nonbottom decrement \(a\),
the power is \((2w-1)a-a_0+w/6-c_1w\).
For \(w\le1/2\) its maximum over \(a\) uses \(a=0\);
for \(w\ge1/2\) use \(a=a_0\).
All three cases are strictly negative for
\(\omega_-\le w\le\omega_+<2/3\) if \(a_0\)
is sufficiently close to \(1/6\).
This controls all mixed layers with one genuine
time parameter, not a product of two independent
pointwise assertions. Sum the squared bounds over
the output cells to prove (1).

## 3. Genuine near-cancellation bands

There is a related same-stock estimate when both
heights are comparable to \(V\), but one keeps an
actual positive difference \(n_1-n_2\asymp H\le V\)
using a fixed smooth cutoff of \((n_1-n_2)/H\).
Write \(\eta=H/V\), keep
\(\tau\log((n_1-n_2)/H)\) and set
\(U=W/\eta\). Assume \(W\ge1\) and place \(U\) in the
same above range relative to \(V\).
In the true transform use \(r=\eta u\) with \(u\)
in a fixed compact negative range when \(\eta\)
is small (comparably large \(\eta\) is the ordinary
separated case). The log phase in \(u\) is
\(\tau\log((1-e^{\eta u})/\eta)-t_2\eta u\)
and has second derivative of size \(W\).
The actual smooth cutoff
\(\psi(e^s(1-e^{\eta u})/\eta)\) has uniformly
bounded derivatives in \(s,u\).
The kernel bound is now
\(\eta W^{-1/2}(1+|\tau-t_1-t_2|)^{-A}\) with
\(t_2=O(U)\) and rapidly decaying other windows.
One may bound the \(L^2\) of the convolution over
a full \(U\)-cell containing the actual output
\([W,2W]\). The larger normalization loss is
\(\sqrt{U/W}\), which cancels exactly against
\(\eta W^{-1/2}/U^{-1/2}=\sqrt{\eta}\).
Thus the same calculation (2) applies.
In particular a small literal gap changes the
relevant dual width to \(WV/H\); one cannot keep
using the lower width \(W\) on the two contours.

These are strong local drift estimates. In the
literal equality limit the relevant resolution is
of order the true stock height (or the true gap
scale in a near-cancellation window), still outside
the corresponding range above. A pointwise or
whole-circle implication for the target would
require a genuine source-to-receiver comparison
giving control over the remaining shared high
frequencies.
