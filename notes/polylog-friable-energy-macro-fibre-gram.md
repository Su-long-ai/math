# One Fourier level at every macro scale and its genuine gap cost

17 December 2026 UTC. **Necessary conditions; no proof of the target.**
An exact homogeneous choice of the actual roots makes the
[prime-fibre argument](polylog-friable-energy-prime-fibre-core.md)
simultaneous in the following sense: the same stock and the same
level work for every fixed scale below the indicated threshold.
There is no accumulated loss over successive changes of cofactor.
One application of a positive weighted Gram estimate excludes a
fixed strip at the very top of the amplitude range. At the bottom,
*any* fixed saving on the corresponding weighted nonzero gap count
would suffice. An unweighted root-pair saving alone is not that bound.

## 1. Choice of one physical level

Fix \(0.74<\beta<3/4\) and \(y=(\log X)^{3/2}\). Suppose the
target fails for every fixed saving. There is a sequence of
macroscopic heights \(X^{c_\beta}\le T\le X\) with the following
properties. Write \(E(U)\) for the additive energy of the
squarefree positive \(y\)-smooth integers up to \(U\). Then
\[
 E=E(T)=T^{\alpha+o(1)},\quad \alpha\ge\beta,\qquad
 E(U)\le E(U/T)^\beta\quad (1\le U\le T).                    \tag{1}
\]
Indeed maximize the ratio to \(U^\beta\). Every smooth integer
has a unique form \(z^2 n\), with \(n\) squarefree. In fourth norm
the triangle for these genuine dilates costs the factor
\(\sum_{z\ {\rm smooth}}z^{-\beta/2}=X^{o(1)}\) relative to the
fourth root of the maximal ratio times \(X^{\beta/4}\), by the
Euler product since \(\beta/2>1/3\). Thus the maximal ratio
grows by a fixed power of \(X\) on a sequence of failures; even
the trivial cubic bound on \(E(T)\) makes \(T\) macroscopic.
Pass to subsequences for limiting exponents.

Partition the stock at height \(T\) by its counts \(k_i\) of
prime factors in each dyadic prime band \([2^i,2^{i+1})\).
There are \(T^{o(1)}\) profiles, and within a profile the
ratio of largest to smallest height is at most
\(2^{\sum k_i}=T^{o(1)}\), by squarefreeness and the divisor
bound. Take one profile \(S\) with fourth moment
\(E T^{-o(1)}\), by the triangle. Every member of \(S\)
has height \(T^{1+o(1)}\) by (1). Set
\[
 N=|S|,\quad F(\theta)=\sum_{n\in S}e(n\theta),\qquad
 r(h)=\#\{(x,z)\in S^2:x-z=h\}.
\]
Here \(e(t)=\exp(2\pi it)\) and the circle has measure one.
A dyadic level \(A=\{V\le |F|<2V\}\) has
\[
 V=T^{v+o(1)},\quad |A|V^4=E T^{-o(1)},\qquad
 (\alpha-1/3)/2\le v\le 1/3,\quad
 \Delta=2v+1/3-\alpha\ge0.                                  \tag{2}
\]
Use \(\int|F|^2=N\le T^{1/3+o(1)}\) for the lower endpoint.

## 2. The simultaneous macro conclusion

For **each fixed**
\[
                  0<\tau<\min(1,3(\alpha-2/3))               \tag{3}
\]
take \(r_i=\lfloor\tau k_i\rfloor\). Use the bank \(\mathcal D\)
of squarefree products with these counts from the same bands,
retaining only divisors of members of \(S\). Then
\[
 D=T^{\tau+o(1)},\quad |\mathcal D|\le T^{\tau/3+o(1)},\qquad
 \sum_{D\in\mathcal D} B_D=\left(\prod_i\binom{k_i}{r_i}\right)F,
 \quad B_D=P_D F=F_D(D\theta),                               \tag{4}
\]
where \(P_D\) averages the \(D\) translates by \(j/D\), and
\(F_D\) is the Fourier sum of the actual
\(S_D=\{n/D:n\in S,\ D\mid n\}\).
Rounding the profile costs \(O((\log y)^2)\) in logarithmic
height and changing the individual log primes within their
dyads costs \(O(\sum k_i)=o(\log T)\). The multiplier on \(F\)
lies between 1 and \(T^{o(1)}\); (4) is pointwise, not a
comparison of absolute Fourier sums.

For this same \(A\), there are \(d,s,a\) (allowed to depend on
\(\tau\) and on a further subsequence) and incidences
\(\theta\in C_D\subseteq A\) such that
\[
\begin{aligned}
 \sum_D|C_D|&\ge |A|T^{d+s-o(1)},\\
 |B_D|/V&=T^{-d+o(1)},\qquad
 \operatorname{Re}(\overline F B_D)/(|F|\,|B_D|)
                         =T^{-s+o(1)}>0 \quad\text{on }C_D,\\
 P_D{\bf1}_{C_D}&=T^{-a+o(1)}
                        \quad\text{on each incident fibre}. \tag{5}
\end{aligned}
\]
The key defect \(u=a-d-s\) obeys
\[
 \boxed{\quad 0\le s,\quad d+s\le\tau/3,\quad
 0\le u,\qquad u+2s\le\min\{\Delta,\ 2d-\tau(\beta-1/3)\}.\quad} \tag{6}
\]
In particular \(u\le\min\{\Delta,\tau(1-\beta)\}\),
\(d\ge\tau(\beta-1/3)/2+s\), and \(a\le\tau(4/3-\beta)\).
The genuine integer costs are
\[
\begin{aligned}
 W_\tau &=\sum_{D\in\mathcal D}\sum_{\ell\ne0}r(D\ell)^2
                   \ \ge\ E T^{-u-o(1)},\\
 Z_\tau &=\sum_{D\in\mathcal D}\sum_{\ell\ne0}r(D\ell)r_{S_D}(\ell)
                   \ \ge\ E T^{-d+s-o(1)},                  \tag{7}
\end{aligned}
\]
where \(r_{S_D}\) is the true ordered difference count of \(S_D\).
The stock in \(W_\tau\) is the **same** for all these \(\tau\).
In particular if \(\Delta=0\), at any one such scale a saving
\(W_\tau\le E T^{-\epsilon}\) for some fixed \(\epsilon>0\)
would be contradictory. For general \(\Delta\) a saving larger
than \(\min\{\Delta,\tau(1-\beta)\}\) suffices. The full
squarefree stock in place of \(S\) is an admissible majorant.
This last criterion is not claimed to be necessary.

### Proof of (5)–(7)

Pair (4) with \(\overline F/|F|^2\) on \(A\), retain positive
real parts, and integrate. Ratios or positive cosines below
\(T^{-10}\) are negligible by the cardinality bounds on \(S\)
and \(\mathcal D\). Bin the ratios and cosines dyadically, then
bin the density of the retained subset of each fibre, always
keeping or dropping that *whole subset*. A nonempty density is
at least \(1/D\). The total number of bins is polylogarithmic.
This gives (5), and the trivial upper on incidence measure gives
\(d+s\le\tau/3\).

An incident fibre has \(P_D |F|^2\ge V^2 T^{-a-o(1)}\).
Its full measure costs a factor \(T^{a+o(1)}\) relative to
the selected points. Also \(B_D\) is constant on this whole
fibre. The following are the three upper budgets:
\[
\begin{aligned}
 \sum_D\int (P_D|F|^2)^2
     &\le |\mathcal D|N^2+E T^{o(1)}\le E T^{o(1)},\\
 \sum_D\int|B_D|^2 &= N\prod_i\binom{k_i}{r_i}
                                      \le T^{1/3+o(1)},\\
 \sum_D\int|B_D|^4 &\le E T^{\tau(1/3-\beta)+o(1)}.          \tag{8}
\end{aligned}
\]
The first follows by counting divisors of each nonzero
frequency and by (3). The second is (4) on coefficients.
The third follows from \(S_D\) being a true squarefree
substock at height \(T/D\) and from (1).
Lower bounds from the incident fibres in the three lines are,
respectively, up to \(T^{o(1)}\) losses,
\[
 E T^{d+s-a},\qquad |A|V^2 T^{a-d+s},\qquad
 E T^{a-3d+s}.
\]
Comparison yields (6).

It would be incorrect just to delete the zero coefficient
from an arbitrary lower bound on the first line of (8).
Here on **every** incident fibre one has
\[
 2v-a\ge 2v-\tau/3-\Delta=\alpha-1/3-\tau/3>1/3
\]
with fixed slack by (3). Thus \(P_D|F|^2\gg N T^c\) there
for some fixed \(c>0\), and replacing it by \(P_D|F|^2-N\)
on these fibres retains the lower bound. Integrating its
square over the entire circle proves the first line of (7).
For the other line use the same fibres in
\(\sum_D\int (P_D|F|^2)|B_D|^2\). The lower exponent is
\(\alpha-d+s\). The total zero term \(N\sum_D |S_D|\)
is at most \(T^{2/3+o(1)}\), smaller by (3) and (6).
Parseval gives exactly the remaining sum in (7).

## 3. Excluding a fixed top strip, without a minor-arc hypothesis

There is a fixed \(\delta_0>0\) such that
\[
                          v\le 1/3-\delta_0 .                 \tag{9}
\]
We only need (5)–(6) at one sufficiently small fixed
\(\tau>0\). Use [Bourgain, Theorem 2, p. 351](https://www.numdam.org/item/10.1016/j.crma.2007.01.019.pdf)
in exactly the [positive weighted inventory version](polylog-friable-energy-bourgain-fixed-power.md#2-arithmetic-dispersion-of-an-enlarged-genuine-smooth-inventory).
In detail, take its fixed \(k\) for fibre exponent \(1/6\),
form all \(k\)-fold products of smooth numbers up to \(yT^{1/k}\),
and let \(\omega(n)\) count them. Then \(\omega(n)\ge1\)
on \(S\) and \(\sum\omega=T^{1/3+o(1)}\). For any fixed
\(0<c_1<c_2<1/k\), uniformly for \(T^{c_1}\le m\le T^{c_2}\),
\[
  \left|\sum_n\omega(n)e(an/m)\right|
               \ll T^{1/3+o(1)}m^{-\sigma}\quad ((a,m)=1)    \tag{10}
\]
for a fixed \(\sigma>0\). Indeed the factor stock is larger in
height than \(m\); the same progression cap and lower count
give residue mass at most \(T^{o(1)}l^{-1/3}\) modulo every
\(l\mid m\). In the cited binary-layer argument, the lower
power on \(m\) absorbs \(T^{o(1)}\) whenever \(l>m^\epsilon\).
No upper estimate for the *unweighted* Fourier sum follows
pointwise from this majorant.

Choose \(\tau\) as in (3) and below \(1/(2k)\).
On **one** incident \(D\)-fibre there are
\[
         J\ge T^{\tau-a-o(1)}\ge T^{\tau(\beta-1/3)-o(1)}
\]
distinct points of \(A\). Delete greedily all points within
reduced difference denominator \(<T^{\tau/6}\) of each
selected point, including the point itself. At most
\(\sum_{m\mid D,\ m<T^{\tau/6}}m\le T^{\tau/6+o(1)}\)
are deleted at a step. Thus one obtains \(J'\) points
\(\theta_j\) with \(J'\ge T^{\tau(\beta-1/2)-o(1)}\).
The denominator of each nonzero difference lies between
\(T^{\tau/6}\) and \(D\). Form the vectors
\[
       v_j(n)=\sqrt{\omega(n)}e(-n\theta_j),\qquad
       z(n)={\bf1}_{n\in S}/\sqrt{\omega(n)}
\]
on the support of \(\omega\). Then \(\|z\|_2^2\le N\),
\(|\langle z,v_j\rangle|=|F(\theta_j)|\ge V\).
The Gram matrix has diagonal \(\sum\omega\); each off-diagonal
entry has modulus at most \(T^{1/3-\sigma\tau/6+o(1)}\)
by (10), since the *difference* of the angles is rational.
Its maximum absolute row sum bounds its operator norm. Hence
\[
         J' V^2\le T^{2/3+o(1)}
                            (1+J'T^{-\sigma\tau/6}).
\]
This proves (9), for example with any
\(0<\delta_0<\tfrac12\min\{\tau(\beta-1/2),\sigma\tau/6\}\).
The starting translate need not be rational. The argument
uses the enlarged inventory only in the Gram, not to
replace a large unweighted Fourier value by a large
weighted one.

## 4. The low strip supplies a stronger primitive near-diagonal row

Here is a consequence which does not require the limiting endpoint
\(\Delta=0\). For any fixed \(\tau\) in (3) let
\(\epsilon_\tau>0\) be the saving in the
[true nonzero smooth-gap pair bound](polylog-friable-energy-smooth-gap-pairs.md)
at any smooth divisor at least \(T^{\tau/2}\).
Take \(0<\kappa<\tau/2\) fixed, and \(\mu>0\) such that
\[
  \Delta+\mu<\min\{\alpha-2/3-\tau/3,\ \epsilon_\tau/2,\
                           \kappa(\beta/2-1/3)\}.             \tag{11}
\]
For \(\Delta\) sufficiently small this is a nonempty range.
There is a **single** positive integer \(h_0\le T^{1-\mu}\)
with a squarefree smooth divisor \(D_0\ge T^{\tau-\kappa-o(1)}\)
and at least
\[
                 T^{\alpha-2/3+\epsilon_\tau/2-o(1)}          \tag{12}
\]
distinct pairs of positive squarefree smooth roots satisfying
\[
 x_0-y_0=h_0,\quad (x_0,y_0)=1,\quad (x_0y_0,D_0)=1,\quad
 x_0,y_0\ge T^{1-\kappa-o(1)},\quad
             0< x_0/y_0-1\le T^{-\mu+o(1)} .
\]
They all come from one and the same dilate of \(S\).
This is a **difference** row; its sign is not the one in a
positive-sum row.

For the proof, for each \(D\) the polynomial with coefficients
\({\bf1}_{D\mid h}r(h)^2\) is nonnegative: convolve \(|F|^2\)
with itself and apply \(P_D\). It is at least half its value
at zero for \(|\theta|\le 1/(10T)\) by the nonnegative
coefficients and support in \([-T,T]\). Integrate it against
the Fejér kernel of order \(\lfloor T^{1-\mu}\rfloor\), which
is \(\gg T^{1-\mu}\) on that interval. Its triangular Fourier
weights give, after summing \(D\), at least
\(E T^{-u-\mu-o(1)}\) from differences of size at most
\(T^{1-\mu}\), including zero. The zero difference costs
at most \(T^{2/3+\tau/3+o(1)}\), negligible by (11).

Discard pairs with \((x,y)\ge T^\kappa\) inside either copy.
Indeed the difference vector of those pairs has ordinary
\(\ell^2\) norm at most
\[
 \sum_{\substack{g\ge T^\kappa\\g\ {\rm smooth}}}E(T/g)^{1/2}
 \le E^{1/2} T^{-\kappa(\beta/2-1/3)+o(1)}
\]
by dilation, (1) and Rankin. Cauchy with the full vector
and the divisor bound for nonzero differences pay the
discarded mass by (11). Restrict to positive differences
by symmetry. The sum of the **first powers** of the surviving
multiplicities over these labels is at most
\(T^{2/3-\epsilon_\tau+o(1)}\), by the stated pair theorem
and the divisor bound. Thus one \(D,h\) has multiplicity at
least \(T^{\alpha-2/3+\epsilon_\tau-u-\mu-o(1)}\).
Fix a common value \(g=(x,y)\mid h\) among divisor-many
possibilities, divide both roots and \(h\) by \(g\), and
take \(D_0=D/(D,g)\). This proves (12). The real ratio
bound uses that **every** root of the original profile
already has size \(T^{1+o(1)}\), before division.

## 5. Remaining obstacle

The top strip is fixed but may be very narrow. On the
remaining levels (7) concerns **squares of genuine
multiplicities**, not just a count of ordered pairs.
The [fixed-power pair bound](polylog-friable-energy-smooth-gap-pairs.md)
alone does not upper-bound (7) at the required scale.
Nor can (3) simply be discarded: if the zero coefficient
dominates on the selected fibres, the centering step fails.

The [finite checks](../experiments/polylog_friable_macro_fibre_gram.py)
verify the homogeneous projections, both centered arithmetic
identities, divisor-grid packing, weighted Gram inequality and strict-divisor recovery
on small inputs. They do not certify the analytic dispersion
theorem or the missing energy saving.
