# A finite-ceiling terminal bound in the original marked Mellin norm

19 December 2026 UTC. **A local bound for the finite weighted
receiver, not a sharp-height estimate or a bound for its
general near-budget remainder.** All moduli are the original
actual missing labels. No progression asymptotic is used.

Freeze \(V\), \(L=\log V\), the actual old smooth stock
\(A_B(H)\) at real height \(H\le V\), and the original
missing menu \(\mathcal Q\). Write \(E_q(H)\) for the
positive four-root energy subject to the original
actual common difference \(h\) satisfying \(q\mid h\).
The root sums and the cutoff \(y\ll L^{3/2}\) are
always for this same palette. Put
\[
 \mathcal E_q=\int_1^V E_q(H)H^{-1-\lambda}\,dH,\quad
 \mathcal E^+=\sum_q\mathcal E_q,\qquad
 2/3<\lambda<3/4,\qquad
 w(a)=\frac{a^{-\lambda}-V^{-\lambda}}{\lambda}.
\]
A word with real maximum \(a\le V\) has exactly
weight \(w(a)\). In particular a word at the exact
ceiling \(a=V\) has weight zero.

## 1. The original finite-weight terminal sector

For \(0<\Delta\le V/2\), let
\(\mathcal T_\Delta\) be the part of this norm with
actual maximum at least \(V-\Delta\), possibly
further positively restricted. Define an upper budget
\[
 A_q=C_\lambda V^{-1-\lambda+o(1)}
                  (1+\Delta)^{5/3}(1+\Delta/q)^{1/3},
                \qquad A=\sum_{q\in\mathcal Q} A_q .
\]
The \(o(1)\) is the usual uniform smooth-window cost
at the frozen scale. Then
\[
                \boxed{\ \mathcal T_\Delta
                       \ll A^{5/8}(\mathcal E^+)^{3/8}.\ }   \tag{1}
\]
The strict version is bounded by the same positive
upper. No unproved pointwise marked envelope is
inserted into (1).

First, the actual stock in an interval of length \(W\)
near \(V\) has at most \(V^{o(1)}(1+W)^{1/3}\) roots.
In a prescribed real residue modulo the actual
missing \(q\) its bound is \(V^{o(1)}(1+W/q)^{1/3}\).
For the latter, select a genuine old smooth divisor
of size between the number of consecutive progression
indices and \(y\) times that number. It is a unit at
\(q\), and a divisor at this size selects at most
one index; smaller roots are counted directly.
This is the ordinary
[positive progression cap](polylog-friable-energy-primitive-envelope.md),
including the saturation at one. If a displayed
window exceeds the physical range, one can clamp it
or keep the weaker positive upper. A four-root word
in this window is counted by three free roots with
one true \(q\)-progression condition and the fourth
forced. Consequently its \(E_q\) is at most
\(V^{o(1)}(1+W)^{2/3}(1+W/q)^{1/3}\).

Use \(w_0=C'_\lambda(1+\Delta)V^{-1-\lambda}\)
large enough to cover the terminal root.
Partition the actual roots into \(A_0\) with
\(w(n)\le w_0\) and \(A_j\), \(j\ge1\), with
\(2^{j-1}w_0<w(n)\le2^jw_0\).
Since \(w(n)\ge (V-n)V^{-1-\lambda}\), the
\(j\)-th set lies in a real window of width
\(O(2^j(1+\Delta))\) ending at \(V\).
Write \(l_j=2^j w_0 E_q(A_j)\) for its unweighted
energy at the original \(q\) multiplied by its
upper finite budget. The actual window count gives
\(l_j\ll 2^{2j}A_q\). For \(j\ge1\) the finite
weight of a word entirely in \(A_j\) is at least
\(2^{j-1}w_0\), so also \(l_j\le2\mathcal E_q\).
For \(j=0\) use just \(l_0\ll A_q\); one cannot
claim the same lower weight there.

Every terminal word has a slot in \(A_0\) and
actual weight at most \(w_0\). Cover the four choices
of such a slot and specify the other three bands.
The fixed-\(q\) mixed fourth-norm inequality bounds
the positive count in any four bands by the product
of their four \(E_q(A_j)^{1/4}\). This is with the
original \(q\mid h\): apply Cauchy to
\(P_q(F_1\overline F_2)\) and
\(P_q(F_3\overline F_4)\), where \(P_q\) is the
true rotation average, and use
\(\lvert P_q(F_i\overline F_j)\rvert^2
\le P_q|F_i|^2 P_q|F_j|^2\).
The terminal finite weight times this mixed bound
is at most a constant times
\[
           A_q^{1/4}\prod_{\ell=1}^3
                          2^{-j_\ell/4}l_{j_\ell}^{1/4}.
\]
If \(A_q\le\mathcal E_q\), the geometric band sum
for each free slot satisfies
\[
 A_q^{1/4}+\sum_{j\ge1}
       2^{-j/4}\min\{2\mathcal E_q,C A_q2^{2j}\}^{1/4}
           \ll A_q^{1/8}\mathcal E_q^{1/8}.
\]
Split at \(2^{2j}\asymp\mathcal E_q/A_q\).
Thus the terminal fixed-\(q\) count is bounded by
\(A_q^{5/8}\mathcal E_q^{3/8}\).
When \(A_q>\mathcal E_q\) the trivial positive
upper \(\mathcal E_q\) gives the same bound.
Hölder on the original menu now proves (1).
No divisor recovery at a zero difference occurs.

For example, for \(\lambda=.748\), \(\Delta=V^{.85}\)
and the actual subpower missing menu,
\(A\le V^{-.048+o(1)}\), yielding
\(\mathcal T_\Delta\ll V^{-.03+o(1)}(\mathcal E^+)^{3/8}\).
The extra finite factor \(\Delta/V\) in \(A_q\)
would be absent for a sharp-height word count.
A moving or swept ceiling is not covered by (1)
with unchanged mass: integrating over ceilings within
\(\Delta\) of a word's maximum costs the actual
interval length and its vanishing weight.
For instance a uniformly swept ceiling in a fixed
macroscopic range gives relative weight of order
\((\Delta/V)^2\) to one such word, not order one.

## 2. What the true Mellin diagonal does and does not remove

In an actual nonzero \(q\)-marked difference row, let
\(a,b\) denote the maximum roots of two real witnesses.
Ignore \(w=0\), since those witnesses contribute zero
at the finite ceiling. Their exact kernel is
\[
 \min(w(a),w(b))
       =\sqrt{w(a)w(b)}K(\log w(a)-\log w(b)),
                   \qquad K(s)=e^{-|s|/2}.
\]
The Fourier measure for \(K\), using \(e^{its}\), is
\((1/2)\,dt/(\pi(1/4+t^2))\).
One can subtract the literal equal-witness term
\(\sum_a w(a)\). The remaining integrand is the
square of the genuine row spectrum **minus its exact
diagonal**, and is not pointwise nonnegative in \(t\).
Conversely the strict off-diagonal of two witnesses
in one unit \(\log w\) cell has real phase at least
\(\cos(1)>0\) for \(|t|\le1\). Thus even there the
low time strip contains true strict pair interactions,
not merely a removable smooth zero mode.

Unit cells of \(\log w\), with mass
\(\sum_a\sqrt{w(a)}\) in each actual row-cell, give
the simple Schur tail \(O(U^{-1/2})\mathcal E_q\)
for weight ratios \(>U\): the within-cell square
is dominated by the true norm and the off-cell
kernel decays geometrically. This also applies to
nearly equal physical heights very near \(V\),
where the actual residual budgets can be very
different. A true physical height ratio \(Y\)
in particular implies a budget ratio at least
\(Y^\lambda\).

For a more localized positive kernel one has the
exact real identity, for \(0<\varepsilon\le1\),
\[
 \frac{K(s)-[K(s+\varepsilon)+K(s-\varepsilon)]/
                    (2\cosh(\varepsilon/2))}
      {\tanh(\varepsilon/2)}
   =\frac{\sinh((\varepsilon-|s|)/2)_+}{\sinh(\varepsilon/2)} .
\]
Its Fourier multiplier relative to \(K\) is nonnegative
and \(O(\varepsilon)\) on bounded \(|t|\). It keeps
only actual pairs neighboring in real log-budget,
and the same literal diagonal can be removed.
Recovering the full kernel from these small windows
by the positive comparison costs \(O(\varepsilon^{-1})\):
partition the log budgets into \(\varepsilon/2\)-cells,
use the within-cell kernel lower bound, and sum the
original geometric cross-cell weights.
This loss is real for uniformly spaced budget
levels in a bounded interval (already for a fixed-gap
row of an ordinary integer interval, not asserted
for the smooth stock). Thus the identity is not
a cost-free relocation of the original low time
mass into a high time strip. The full near-budget
receiver remains open.

## 3. A common log-budget partition without a window menu

For any fixed \(q\) let \(B_j\) be the actual root
stock in the unit log-budget interval
\(e^j\le w(n)<e^{j+1}\), omitting zero weights.
Set \(b_j^4=e^j E_q(B_j)\). Positivity of the
original finite norm on its disjoint all-in-band
words gives \(\sum_j b_j^4\le\mathcal E_q\).
If the smallest band index of a word is \(j\) and
its four offsets are \(d_i\ge0\) with some \(d_i=0\),
the original weight is \(<e^{j+1}\). The same
mixed marked Hölder as above bounds that band's
mass by
\[
               e\, e^{-\sum_i d_i/4}\prod_i b_{j+d_i}.
\]
Sum first over the actual min band \(j\) by
Hölder and then over the nonnegative offsets.
Consequently words with actual four-root spread
\[
                   \max_i\log w(n_i)-\min_i\log w(n_i)>D
\]
have mass \(O(e^{-D/4})\mathcal E^+\) in the full
marked norm. Indeed one offset then exceeds \(D-1\);
the other three geometric sums are bounded.
There is no new \(q\) sum inside a square.

Let any positive marked subfamily have finite
integrated mass at least \(\epsilon\mathcal E^+\).
Its membership may depend on the actual height.
Take \(D\ge4\log(10C/\epsilon)+O(1)\), with \(C\)
the tail constant. A common random shift of log
budget bands of width \(W\ge10(D+1)\) places all
four roots of every spread-\(\le D\) word in one
band with probability at least \(1-D/W\).
Averaging through the original nonnegative
height measure and \(q\)-sum shows that one common
shift retains at least four fifths of the
subfamily, without a window-menu factor.

This clusters the four budgets, not four roots
in an independently prescribed short physical
window. For the two actual crossed profiles,
putting two representations' first roots in
one such physical window restricts the same
original difference \(h\) in both profiles,
not two independent differences. For
example, requiring \(u,z\in I\) and \(u+h,z+h\in J\)
in the original word with \(q\mid h\), for genuinely
disjoint position stocks, gives a true cross-inventory
count. Its strict part is
\(\sum_{k\ne0,c}r_{I,c}(k)r_{J,c}(k)\) by transposition
to \(k=u-z\) with the same actual first residue \(c\), where
\(r_{I,c}(k)=\#\{(u,v)\in I^2:u-v=k,\ u\equiv c\bmod q\}\).
The zero \(k\) can be treated separately.
No smallness of this actual correlation or of
the general within-band energy follows from
the common partition.

## 4. Backward terminal mass on the same actual high-\(Q_B\) palette

Use the original unmarked squarefree denominator
\(X_B=D_*+\int_1^V Q_B(H)\,d\nu(H)\), where
\(Q_B(H)=E(A_B(H))-(2N_B(H)^2-N_B(H))\) and
\(d\nu(H)=H^{-1-\lambda}dH\). Freeze the same stock and take
\(\lambda=.748\), \(b\in[.0669,.0671]\), \(t=L^{-b}\).
Consider only the actual endpoint gate
\(Q_B(V)\ge \tfrac12 V^{.81865}\). For any positive
subcount \(Y_B(H)\le Q_B(H)\) of the original words, including
the original strict cross-coprime source,
\[
 {\bf E}_t\!\left[
   {\bf1}_{Q_B(V)\ge V^{.81865}/2}
     \int_{V-V^{.994}}^V \frac{Y_B(H)}{X_B}\,d\nu(H)\right]
                      \ll V^{-c}                              \tag{3}
\]
for a fixed \(c>0\). There is no condition on an individual
root, physical difference or row multiplicity.

Put \(W=V^{.995}\) and let \(U=A_B(V)\cap(V-W,V]\) be the
actual terminal root stock. Write \(s=2b/3\),
\(\alpha=1/3-s\), and \(c_2=1/3-2s\). Work on the same
sparse Rankin and
[uniform two-form](polylog-friable-energy-sparse-fixed-shape-stars.md#put-the-deterministic-saving-on-the-actual-fresh-cofactors)
good events, at this actual time. The ordinary translated
interval bound gives \(N_U\ll V^\xi W^\alpha\), for arbitrarily
small fixed \(\xi>0\). Indeed a larger root has a genuine
old smooth divisor between \(W\) and \(yW\), marking only
boundedly many multiples in this actual interval; smaller
roots are counted in the shorter stock. The actual sparse
Rankin bound counts that divisor menu with the cutoff frozen.
For each nonzero physical \(h\), the two requirements \(x,x+h\in U\)
are distinct primitive affine forms in the real start window
of length \(W+O(1)\). The two-form cap gives
\(r_U(h)\ll V^\xi W^{c_2}\): its stated window exponent
\(((c_2-\varepsilon_0)/(1-3\varepsilon_0))_+\) is at most \(c_2\).
Keeping the real \(h=0\) term \(N_U^2\) separately, and using
\(\sum_h r_U(h)=N_U^2\), yields
\[
                       E(U)\ll V^{3\xi}W^{\,2\alpha+c_2}.
\]
Both bounds are deterministic on the same simultaneous
good palette event; the terminal pair count is not a
product of independent stock probabilities.

Every strict word lost between \(V-W\) and \(V\) has at least
one true root in \(U\). In each of the four possible marked
slots, Fourier Hölder on the same integer equality bounds
its count by \(E(U)^{1/4}E(A_B(V))^{3/4}\) after positive
enlargement. The actual endpoint lower gate makes
\(E(A_B(V))=Q_B(V)+O(N_B(V)^2)\ll Q_B(V)\), as
\(N_B(V)^2\ll V^{2\alpha+2\xi}\). Now
\[
        .995\sup_b(2\alpha+c_2)=.995\cdot .8216
                    =.817492<.81865.
\]
Choose \(\xi\) within the strict margin. The **actual** loss
\(Q_B(V)-Q_B(V-W)\) is \(o(Q_B(V))\) on this endpoint gate.
Thus the same ordinary strict norm gives its mass in the
past, not a fictitious future interval:
\[
 X_B\ \ge\ \int_{V-W}^V Q_B(H)\,d\nu(H)
           \gg Q_B(V) W V^{-1-\lambda}.
\]
Since \(Y_B(H)\le Q_B(V)\) throughout the actual terminal
layer, the normalized integral on the good event is
\(O(V^{.994}/W)=O(V^{-.001})\). On the exponentially
rare bad event, charge only the original source by
\(\int_1^V Q_B(H)\,d\nu(H)/X_B\le1\). This proves (3).

In contrast to the forward lower comparison beginning at
an observed height \(H\), the past-window bound remains
effective at the actual ceiling under the stated endpoint
gate. The earlier finite-weight terminal argument in §1
controls words born near the ceiling. Even with the sparse
window bound used here and \(q=1\), its absolute budget
is small by a fixed power only for window exponents below
\((1+\lambda)/(1+\sup_b(2\alpha+c_2))=.959595\ldots\).
The estimate (3) uses new backwards mass in \(X_B\) on the
actual endpoint gate. It integrates all original words
present in the specified terminal layer and does not assert
that their maximum roots belong to it.
This is a local high-\(Q_B\) height-layer estimate, not
a general height bound or a proof of S01.
