# Near affine relations in the weighted true eight-root cube count

19 December 2026 UTC. **A paid positive part of the eight-root
receiver, not a bound for its general nondegenerate part.**
No assertion is made that the remaining genuine cubes must have a
small linear relation. S01 remains open.

Freeze a genuine smooth prime palette, \(y\le C(\log V)^{3/2}\),
and \(V^{c_0}\le H\le V\) with fixed \(c_0>0\). Let \(A\subset[1,H]\)
be any subset of the true stock. For each actual nonzero difference
\(h\), set
\[
 P_h=A\cap(A+h),\qquad r(h)=|P_h|,\quad N=|A|,\qquad
 Q=\sum_{h\ne0}r(h)(r(h)-1).
\]
Use the real cube receiver
\[
 W_T=\sum_{\substack{h\ne0\\r(h)\ge T}}
                  \frac{E(P_h)}{r(h)},\qquad T\ge2 .
\]
Here an ordered word in \(E(P_h)\) is exactly
\((x,x-k,x-\ell,x-k-\ell)\in P_h^4\), and each slot and its shift
by \(-h\) are actual roots. The variable \(\ell\) is a literal
integer difference, not an independent copy of \(k\).
Any positive subfamily of these cubes is allowed. Restricting
\(k,\ell\) to nonzero values never increases the bounds below.

## 1. A real linear constraint on the three starts

For each true \(h\), preassign at most \(M\) affine constraints on
\((x,x-k,x-\ell)\), independently of those three unknown roots.
Each constraint is that a nonzero integer linear form in the
three roots belongs to a real interval of length at most \(U\).
The interval and the integer coefficients may depend on \(h\).
The weighted total over cubes satisfying at least one such
constraint is at most
\[
       H^{o(1)}M(1+U)^{1/3}\min\{N^2,\,2Q/T\}.             \tag{1}
\]
Indeed choose two of these three actual roots, leaving a slot
with a nonzero coefficient. There are at most \(r(h)^2\) choices.
The third root must lie in an actual interval of length at most
\(U\), because its coefficient is a nonzero integer.
The [uniform translated smooth interval cap](polylog-friable-energy-true-factor-rank-windows.md#1-exact-physical-windows-and-the-low-rank-charge)
gives at most \(H^{o(1)}(1+U)^{1/3}\) choices in that interval.
The fourth \(P_h\)-root is the second plus the third minus
the first: \(x-k-\ell=(x-k)+(x-\ell)-x\).
The four companion roots are already fixed by the same \(h\).
Thus one true degree of freedom is shortened only once, not by
two separately assumed estimates on the two smooth shores.
The specified weight \(1/r(h)\) leaves \(r(h)\) in the
summation. Finally
\(\sum_{r(h)\ge T}r(h)\le N^2\), and for \(T\ge2\) also
\(\sum_{r(h)\ge T}r(h)\le2Q/T\).
A zero coefficient simply changes which two actual roots
are exposed first; it is not counted as an extra constraint.

For example, take fixed \(\kappa,\lambda>0\) and consider an actual
word with a nonzero integer vector \((a,b,c,d)\), of maximum
magnitude at most \(H^\kappa\), such that
\[
                         |a x+b h+c k+d\ell|\le H^\lambda. \tag{2}
\]
When \((a,c,d)\ne(0,0,0)\), rewrite its left side as
\[
 b h+(a+c+d)x-c(x-k)-d(x-\ell).
\]
The transformation is invertible on the three coordinates,
so not all three root coefficients vanish.
Apply (1) with the literal \(O(H^{4\kappa})\) menu.
This part of \(W_T\) is bounded by
\[
              H^{4\kappa+\lambda/3+o(1)}\min\{N^2,\,Q/T\}.
                                                                    \tag{3}
\]
The implicit constant absorbs the factor two.

For the pure \(h\) case \((a,c,d)=(0,0,0)\), the nonzero \(b\)
gives \(0<|h|\le H^\lambda\). There is no coefficient-menu
loss here. Since \(E(P_h)\le r(h)^3\), the contribution is
at most \(\sum_{0<|h|\le H^\lambda}r(h)^2\). For each actual
first root the other is in one translated interval of length
\(2H^\lambda\); hence the first moment there is at most
\(N H^{\lambda/3+o(1)}\). Multiplying by \(r_{\max}\le N\)
gives \(H^{2/3+\lambda/3+o(1)}\).
The [uniform nonzero gap saving](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
can also replace the final \(N\) in this last bound.

## 2. Genuine regimes in which this part is paid

With \(\kappa=.001,\ \lambda=.22\), (3) and Rankin give at
most \(H^{.744+o(1)}\), even using the \(N^2\) bound, and
the pure-\(h\) part costs \(H^{.74+o(1)}\).
This includes all repeated vertices, not merely \(k=0\) or
\(\ell=0\): coincidence of two different cube slots is a real
relation in \(h,k,\ell\) with coefficients in \(\{-1,0,1\}\).
The zero directions themselves also have the direct \(O(N^2)\)
payment. The general near relation includes forms involving the
base point and all three directions without requiring that one
specified pair distance be short. It counts the same weighted
eight-root word rather than multiplying estimates for detached
short two-root or three-root windows.

In the threshold-dependent form (3), if \(T=H^\tau\) the
non-pure-\(h\) relation part is smaller than \(Q\) by a fixed
power whenever \(4\kappa+\lambda/3<\tau\) with fixed margin.
For instance \(\kappa=.001,\lambda=.70\) is allowed when
\(\tau\) is sufficiently close to \(1/4\). That example is
not a payment for the pure-\(h\) case at \(\lambda=.70\).

At a fixed-height test of the ordinary energy, the genuine
[first smooth cutoff crossing](polylog-friable-energy-critical-cutoff-angular-layer.md#calibrate-at-the-same-height)
at threshold \(H^\beta\) with \(2/3<\beta<3/4\) gives
\(Q=H^{\beta+o(1)}\) on the same frozen stock:
the difference between full energy and \(Q\) is \(2N^2-N\).
For \(\beta>.744\) the first example above is power-small
relative to that \(Q\). In testing a truncation of the
[cube-root row scale](polylog-friable-energy-cubic-threshold-truncation.md),
a threshold near \(Q^{1/3}\) then has exponent near \(\beta/3\).
This argument does not replace the endogenous threshold by
\(H^{1/4}\) on an arbitrary larger-energy stock, or provide an
extremal envelope at other heights.

For a finite arithmetic illustration, \(H=8192,\ y=27\)
allows the genuine cube with \(x=676\) and directions
\((h,k,\ell)=(46,91,201)\). Its eight roots are
\(676,630,585,475,539,429,384,338\), all \(27\)-smooth.
They are distinct with minimum spacing \(45\), yet satisfy the
small coefficient relation \(x-2h-2k-2\ell=0\).
This illustrates the type of relation (using a finite menu
that contains coefficient \(2\)); it says nothing about
asymptotic coverage of the general \(W_T\) mass.
