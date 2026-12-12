# Four-source projective Fourier tests on true cubic words

**Proved upper receivers.** We keep either the original unmarked integer equation, or the original integer equation **and** its native binary-score match. The two conclusions have different scopes. The first permits arbitrary modulation after all four true source roots. The second keeps the native match at every fixed excess, but uses a smaller *independent* modulus, and requires controlled row collisions there. Neither controls the unperturbed signed winner.

## 1. Which stock, which weights

Let \(f(x)=a x^3+b x^2+c x+e\) be a fixed integer cubic, \(A\subset[1,M]\) of size \(n\), \(M\le n^C\). Write \(L=n^{o(1)}\), allowing different losses from line to line. We may take the leading coefficient positive by negating \(f\). For an ordered true owner \(P\in A^4\), set
\[
 z(P)=\sum_i f(P_i),\quad t(P)=f(P_1)+f(P_2),\quad
 S_P=P_1+P_2,\quad \ell_P=P_1-P_2 .
\]
Write \(P\sim Q\) for \(z(P)=z(Q)\) in the **integers**, and \(P\sim_p Q\) if additionally \(t(P)\equiv t(Q)\pmod p\). Put \(T=\sum_{P\sim Q}1\), \(W_p=\sum_{P\sim_p Q}1\), \(F(\theta)=\sum_{x\in A}e(\theta f(x))\). The real signed phase \(e(d[t(P)-t(Q)])\) gives
\[
 H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta,\qquad
 H_p(d)=\sum_{P\sim_p Q} e(d[t(P)-t(Q)])
     ={1\over p}\sum_{h\bmod p} H(d+h/p)\ge H(d)/p .
\]
Indeed expand the two fourth powers and use character orthogonality. An old match on one positive and one negative root can also be written as a binary-sum match by regrouping the two positive and the two negative roots in the congruence; the real phase need not then use the regrouped pair. In all the estimates below \(w(P),u(Q)\) are arbitrary complex multipliers of modulus \(\le1\), with unrestricted dependence on primes, test, and physical roots **on their own side**. Thus they can incorporate either physical cut phase at its actual \(d\), including the regrouped case. The displayed lower bound only asserts the indicated positive full-stock identity. It is not a lower bound for arbitrary weights.

Primes called typical are all but a vanishing proportion in a dyadic bank with \(\gg X/L\) primes of size \(X\), where \(X\) is a fixed positive power of \(n\). A nonzero integer of polynomial height has \(L\) prime divisors there. We use the elementary cubic facts
\[
 \#\{x,y:f(x)-f(y)=v\}\le L\ (v\ne0),\qquad
 T_4=\int |F|^4\le Ln^2 .
\]
Indeed \(x-y\mid v\), then there is a quadratic; the zero fibre has size at most \(3n\). Two complementary binary scores at any prescribed integer shift have at most \(T_4\) pairs by Cauchy. In particular, at typical \(p\asymp n\),
\[
 W_p\le L(T/p+n^4),\qquad
 \sum_{r\bmod p}n_r^2+\sum_{s\bmod p}N_s^2\le Ln,              \tag{1}
\]
where \(n_r,N_s\) count true roots at residue \(r\), respectively score residue \(s\). For the first estimate the exact equality \(t(P)=t(Q)\) costs \(T_4^2\); everything else follows by divisor averaging. No maximum-fibre hypothesis is used.

## 2. Projective collisions before any modulation

On the same true equality relation the following projective labels have at most \(Ln^4\) exact coincidences over \(\mathbb Q\):
\[
        [S_P:1],\qquad [X_1:X_2],\qquad [X_1^2:X_2^2],
        \qquad X_i=3aP_i+b.                                  \tag{2}
\]
For the last two take the positive transformed tail \(X_1,X_2>0\); the first needs no such condition.

For a common sum \(S_P=S_Q=S\), the remaining true difference \(v=t(P)-t(Q)\) satisfies
\[
 v=(3aS+2b)(P_1-Q_1)(P_1+Q_1-S).
\]
At \(v\ne0\), fixing the four complementary roots sets \(v\), then its signed divisors fix \(S,P_1,Q_1\) in \(L\) ways. At \(v=0\) the entire energy costs \(T_4^2\).

For the two ratio labels the rational proportionality on the positive tail is the same. In coordinates \(X\) the cubic, up to fixed scale and constant, is \(g(X)=X^3+\kappa X\), \(\kappa=3(3ac-b^2)\). Write the two pairs as \(d_1(h,k),d_2(h,k)\) with \(h,k,d_i\) positive integers and \((h,k)=1\). For fixed nonzero complementary difference the transformed binary difference satisfies
\[
 27a^2v=(d_1-d_2)(h+k)
       \left[(d_1^2+d_1d_2+d_2^2)(h^2-hk+k^2)+\kappa\right].
\]
Choose the first two factors by divisors. Subtract \(\kappa\) from the third and factor the resulting **positive integer**. Both remaining pairs are recovered by quadratics: the first norm with the fixed difference, the second with the fixed sum. This costs \(L\) again. Zero difference is paid as above.

Consequently at typical \(p\asymp n\) **every** label in (2) has at most
\[
                         L(T/p+n^4)                            \tag{3}
\]
collisions on \(P\sim Q\) modulo \(p\), counting only defined field labels. Indeed a new modular collision requires a prime divisor of the nonzero integer determinant. All such typicality statements hold simultaneously for a fixed finite list of tests.

## 3. Arbitrary four-source modulation at the balanced prime

Take any vector representative \(V(P)\in\mathbb F_p^2\setminus\{0\}\) of a field label in (2). For each actual \(P\) choose **any** \(j(P)\ne0\) after all four roots, modulo \(p\). The representative itself may depend on the entire source. Let \(Y(Q)\) depend on the first two target residues and be at most bounded-to-one as a function of those two residues on the indicated target support. Then
\[
 \left|\sum_{P\sim Q} w(P)u(Q)e_p\big(j(P)V(P)\cdot Y(Q)\big)\right|
              \le Lp n^2\sqrt{T/p+n^4}.                       \tag{4}
\]
Use the full two-dimensional Fourier matrix, of norm \(p\), separately at every **integer** \(z\). The sum of the squared row masses over those cells is bounded by (3): equality of the row vectors forces the original projective collision, independent of how the \(j(P)\)'s were chosen. For the columns the same sum is at most
\[
             O(1)\,T_4\left(\sum_r n_r^2\right)^2\le Ln^4 .
\]
This follows first for the ordered residue pair by fixing both actual prefixes; Cauchy within each bounded fibre of \(Y\) gives the stated version. Now sum the matrix estimates using Cauchy in \(z\). This proof also permits a separate invertible linear transformation on either vector for each \(z\). In particular the field, angular displacement, and the stock for (4) do not change when \(j(P)\) is optimized inside the absolute sum over the targets of each actual owner.

Examples:

* The [actual swap gap](../notes/original-true-swap-gap-adaptive-curve-and-double-read.md) is
  \(r=3\ell_P\ell_Q(S_P-S_Q)\). Use \((S_P,1)\) and \((\ell_Q,-\ell_Q S_Q)\), absorbing \(3\ell_P\) into the modulation, on \(\ell_P\ell_Q\ne0\bmod p\). The unmarked omissions at typical primes cost \(L(n^5+T/p)\): a same-side integer repeat leaves seven independent positions, of which five may be fixed and the last opposite pair priced by divisors (for zero difference, one of the five positions was determined up to \(O_f(1)\) choices). The other omissions use prime divisors of nonzero differences. With a single fixed nonzero modulation on \(r\) both maps are injective in their residue prefixes and the right side improves to \(Lp n^4\).
* For the two true partial polarizations \(\sum_{i=1}^2 X_i Y_i^2\) and \(\sum_{i=1}^2 X_i^2Y_i\), use the last two labels in (2) and the bounded square fibres in the target, with \(Y_i=3aQ_i+b\). Exceptional bounded actual source roots cost \(O_f(T^{7/8})\) by Hölder; undefined projective vectors from nonzero multiples of \(p\) cost \(LT/p\) on average. This does not assert the same bound after appending two further **joint** source-target terms.

In particular if \(T\ge n^{5+\delta}\), (4) is at most \(LTn^{-\delta/2}\) at \(p\asymp n\). For a cyclic interval, freely shifted and multiplicatively rescaled after seeing the actual source, Fourier expansion compares its signed test to the **actual source-dependent fractional-length** weight, with an extra \(O(\log p)\) only. The nonzero coefficients have the common envelope \(O(1/|h|_p)\); for each harmonic use its own source modulation and source multiplier. This is true dispersion on the unmarked ledger, not a claim that an additional \(1/p\)-density selection is retained.

## 4. Small independent tests on the same old marked ledger

Now take \(P\sim_p Q\), where the native \(p\asymp n\) is one of (1). Consider a bounded list of integer or rational-valued readings \(D(P)\) of polynomial height, with the following **exact** property:
\[
       \#\{P\sim_p Q:\ D(P)=D(Q)\}\le Ln^4                    \tag{5}
\]
on the stated support. Examples include any reading in (2), \(t(P)\), and \(P_1\). For \(P_1\), its literal equality fixes that root in \(n\) ways, leaves \(f(P_2)\equiv f(Q_2)\bmod p\) at cost \(\sum N_s^2\), then costs \(\le T_4\) for the remaining two pairs. Also \(f(P_1)-f(P_2)\) works: for nonzero exact differences the other prefix costs \(L\) by divisors, and for zero there are \(O(n^2)\) prefix pairs total, always followed by \(\le T_4\) complementary choices.

Independently take typical primes \(q\asymp n^\gamma\), \(\gamma>0\), for this fixed native prime. Reduce a rational in lowest terms, allowing the point at infinity. For each reading the total within-cell collision count satisfies
\[
  \sum_{z,t\bmod p}^{*}\sum_{a\in\mathbb P^1(\mathbb F_q)}
       m_{z,t,a}^{\,2}\le L(W_p/q+n^4),                        \tag{6}
\]
where the star means \(z\) ranges over the **true integers**, only \(t\) is reduced modulo \(p\), and \(m\) counts owners in that cell at the reduced reading \(a\). This is just (5) plus the nonzero determinant divisor average, now taken **inside** the old match.

Choose possibly different such readings on the two sides. For each individual \((z,t\bmod p)\) take any complex matrix \(K_{z,t}\) on the reduced readings with ordinary counting-measure operator norm \(\le C_0\sqrt q\). It may depend on the whole cell. Applying Cauchy to (6) on both sides gives
\[
 \left|\sum_{P\sim_p Q} w(P)u(Q)
       K_{z(P),t(P)\bmod p}\big(D(P)\bmod q,D'(Q)\bmod q\big)\right|
       \le C_0 L\big(W_p/\sqrt q+n^4\sqrt q\big).                \tag{7}
\]
All choices of such matrices are allowed simultaneously at the same good primes. In particular Fourier tests on the affine chart with any nonzero cell frequency, arbitrary cell permutations of the labels, or bounded-fibre relabellings (with the Cauchy cost) are allowed. An affine-chart test is extended by zero at infinity. For the physical phase this is a signed estimate; for a nonnegative menu of \(J\) possible target residues **per reduced source label per cell** with bounded reverse multiplicity \(J'\), one can instead use matrix norm \(\sqrt{JJ'}\) and replace \(\sqrt q\) accordingly. For arbitrary one-way menus per **actual source**, (6) alone by Cauchy gives the weaker but still useful
\[
 \#\{\text{accepted}\}\ \le\
       \sqrt{J W_p\, L(W_p/q+n^4)} .
\]
Here one bounds each source's count by \(\sqrt{J\sum_a m_{z,t,a}^2}\) and sums over its cell and then the cells. No source-side collision control is required for this last target-menu test.

For \(T\ge n^{5+\delta}\), any \(0<\gamma<2\delta\) gives a fixed-power saving in (7) relative to \(T/p\), balanced at \(\gamma=\delta\). In particular it also saves against \(H(d)/p\) when \(H(d)\ge T/L\), at the same real \(d\) and same old \(p\). **Not** asserted: arbitrary source-dependent remodulation that collapses the source labels in (7), a joint clipping that is not separable in the two owners, or a bound on the original numerator when the test matrix has no oscillation.

## 5. Check and remaining test

The [regression](../experiments/original_owner_projective_fourier.py) uses true integer words including dense fifth-scale input, nonpure and repeated-residue cases, explicitly optimizes the modulation separately on every owner, and checks the collision bounds and the two marked-reading Fourier transforms. The uniform estimates above use no numerical inference. A next falsifiable test is whether one can force a comparably oscillatory test **on the actual marked ledger at its prescribed phase** rather than at an independently supplied nonzero frequency. A bounded-fibre geometric map is not such a supplier by itself.
