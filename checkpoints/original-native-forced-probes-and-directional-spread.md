# Forced nonzero full-swap probes and small-cell directional spread

**PROVED lower bounds, not the scalar upper.** Take the genuine
integer owners and marked cells of the
[native transfer](original-full-swap-native-one-third.md).
Here \(p\asymp n\), \(T\ge n^{5+\delta}\) for any fixed \(\delta>0\)
at polynomial height, \(W_p=\sum m_i^2\le LT/p\) on the same typical
prime bank, and \(L=n^{o(1)}\) can change. Write
\(\Delta(P,Q)=3rs(u-v)\) for the entire indicated two-root swap,
not one mixed term. Bounded complex \(w(P,Q)\) may include the
true physical displacement; when applying a receiving theorem
check its separability requirement separately.

## 1. A guaranteed probe, with all column weights unchanged

[The degree-five image argument](../notes/support-astra63-forced-native-complete-swap.md)
by analytic_upper (branch deb2fca8) gives, after power-small
absolute source/level deletions,
\[
 \max_{a\ne0}\left|\sum_i\sum_{P,Q\in i}
      w(P,Q)\alpha(P,a)e_p(a\Delta(P,Q))\right|
 \gg p^{-1/2}\left|\sum_i\sum_{P,Q\in i} w(P,Q)\right|,                 \tag{1}
\]
where \(|\alpha|\le1\). Both sums use the same retained ledger.
In particular a signed mass \(\ge T/(Lp)\) before deletion suffices.
Only the source multiplier is added. The frequency is **one common
nonzero residue** across the actual cells. For a fixed source head
\((u,r)\), the target function on the binary cubic is \(s(v-u)\)
up to nonzero scaling. Its degree-five cover has geometric
\(S_5\) outside boundedly many exceptional \(u\)'s at each good level.
The image misses \((11/30)p+O(\sqrt p)\) values; the normalized
centered indicator equals one at every actual target. This is not
an assertion that the actual integer targets are uniformly distributed.
The upper for a fixed nonzero frequency from the native transfer has
a much weaker exponent than the lower in (1) would require to rule out
the center. In fact if \(\gamma_{P,a}\) denotes the average of
\(e_p(a\Delta(P,R))\) over the complete smooth affine target curve,
the exact expansion used there also gives
\(C p^{-1/2}\sum_{a\ne0}\alpha(P,a)\gamma_{P,a}=1\)
for every retained \(P\). Thus subtracting that complete-curve
contribution makes the **weighted sum** of the residual probes zero;
(1) alone cannot supply an above-background residual.

## 2. Improved first Fourier moment on a small actual cell

No monodromy is needed for the following improvement in a shorter
cell. Take the same good level \(t\), restrict to \(r,s\ne0\) on
both shores, and use the same list of \(m\) retained true owners
in each shore. Repetitions of raw residues are allowed. Denote by
\(\tau\) the largest relative multiplicity of a **pair** of marked
raw residues. Put
\[
 b=m^{-2}\left|\sum_{P,Q}w(P,Q)\right|,\qquad
 V(P,a)=m^{-1}\sum_Q w(P,Q)e_p(a\Delta(P,Q)).
\]
Averages below are uniform over real owners with their multiplicities.
For \(1\le m\le p/2\),
\[
 \boxed{\quad
 \mathbb E_{a\ne0,P}|V(P,a)|
    \ \gg\ \frac{b^3}{m^{3/2}(\tau^{3/2}+p^{-1})^{1/2}} .
 \quad}                                                               \tag{2}
\]
Thus at \(\tau\le L/m,\ m\le p^{2/3}\) the loss instead of
\(p^{1/2}\) is \(L m^{3/4}\), apart from the explicit \(b\) powers.
No frequency-dependent column factor is used, even when the original
weight is not separable.

**Second moment.** At fixed \(P\), at most \(m\) different swap
values occur. Parseval and Cauchy applied to their *complex*
masses give
\[
 \mathbb E_{a\ne0}|V(P,a)|^2
    \ge \frac{p/m-1}{p-1}|V(P,0)|^2 .
\]
The full average is at least \(b^2/(2m)\).

**Fourth moment.** Let \(\mu\) be the probability measure of the
target feature \((s,-sv)\). Its largest atom is at most \(\tau\).
The points lie on an irreducible nonlinear curve of degree at most
five by the [feature construction](../notes/support-astra63-sharp-translates-and-native-swap.md#3-the-full-original-single-block-swap-at-the-old-prime).
The source gives a distribution \(\alpha_u\) of directions
\((u,1)\) with largest atom at most \(2\tau\), since \(t\ne0\)
determines \(r^2\) for a given \(u\). The factor \(3r\ne0\)
does not affect projection coincidences.

Let \(\nu_*=\mu*\mu\) in the target plane. There is at most one
reflection center \(c\) with the entire curve invariant by
\(v\mapsto c-v\): two centers give a nonzero translation stabilizer,
impossible in characteristic \(p>5\). By Bézout all other atoms
are at most \(25\tau^2\). Remove the exceptional atom, of mass at
most \(\tau\), to get \(\nu\). Every line \(\ell\) has
\(\nu_*(\ell)\le5\tau\), by fixing the first summand.
Let \(\mathcal L_u\) be the parallel lines with normal \((u,1)\)
and put
\[
          E=\sum_u\alpha_u\sum_{\ell\in\mathcal L_u}\nu(\ell)^2 .
\]
The weighted points are \(\nu\) and the lines have weights
\(g(\ell)=\alpha_u\nu(\ell)\); the weighted incidence count is
exactly \(E\). Their \(L^1\) norms are at most one, both suprema
are \(O(\tau^2)\), \(\|\nu\|_2\ll\tau\), and
\(\|g\|_2^2\le 2\tau E\). Thus
[Lewko, Theorem 1 and (20), v3](https://arxiv.org/html/2609.27023v3)
give
\[
 E\ll (\tau\sqrt{\tau E})^{2/3}+\tau^2+p^{-1},
 \qquad E\ll \tau^{3/2}+p^{-1}.
\]
Restoring the center adds at most \(10\tau^2\) by the same line
cap. Expand the fourth moment, average over **all** \(a\) first,
then discard the complex coefficients in absolute value. Each
survivor has two equal projected pair sums. This proves
\[
          \mathbb E_{a\ne0,P}|V(P,a)|^4\ll\tau^{3/2}+p^{-1}
\]
since the nonzero average is at most \(p/(p-1)\) times the all-frequency
average. Interpolation between first and fourth powers gives (2).

## 3. What is actually forced, and what is not

For any family of these cells, sum (2) with weights \(m_i^2\).
One common nonzero \(a\) attains at least that sum; unit coefficients
on each actual source can align its inner sum to be nonnegative
real. The cell is determined by the source, so these choices are
consistent. This applies on any actual retained family with its
own signed mass and caps, not only on field-complete toy lists.

For instance suppose cells of size \(m_i\le p^\beta\), fixed
\(0<\beta<2/3\), carry signed magnitude at least \(T/(Lp)\)
and have pair caps \(\tau_i\le L/m_i\). Then one common nonzero
probe has magnitude at least \(T p^{-3\beta/4}/(Lp)\):
use \(\sum m_i^2 b_i^3\ge(\sum m_i^2 b_i)^3/W_p^2\).
More generally for \(0<\rho<\min(\delta,2/3)\), the
[native collision budget](original-full-swap-native-one-third.md)
lets us take \(\tau_i\le 2p^{-\rho}\) by deleting owners in
heavier pair fibres and dropping cells which lose over half
their owners. The deleted **absolute** mass is power-small,
since the cost for the heavy fibres is \(O(Lp^\rho n^4)\);
the singular levels and zero differences also have their previous
power-small budget. If the stated signed mass comes from
\(m_i\le p^\beta\) cells with \(\beta<1/3+\rho/2\), the guaranteed
probe on that retained family has size at least
\(T p^{-3\beta/2+3\rho/4}/(Lp)\), again stronger than the
square-root denominator. Such small-cell capture is **not**
proved in general. Nor would (2) by itself give the needed
upper on the original scalar moment.

[Finite calibration](../experiments/check_astra63_forced_swap_image.py)
checks the exact Fourier identities on two proper integer ledgers,
the field image gates, and the directional fourth-moment count on
separate actual small cells. The tiny \(p=17\) check explicitly
skips and counts 1,836 source occurrences with full image, for which
the centered image multiplier is undefined. No such skipping is
needed asymptotically after the displayed degree-five gates.
These checks are not an asymptotic proof.
