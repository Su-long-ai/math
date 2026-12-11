# Robust modular progressions on genuine four-root occurrences

**Unrestricted eighth moment OPEN.** This is an unconditional upper test for a *measurable modular compression condition*, and an obstruction to an excessively strong simultaneous near-unit signal on a genuine sparse cubic alphabet. Unlike exact inverse-sieve assumptions, the responding four-root occurrences may differ at every modulus. There is no selection of a new set of roots at each modulus.

Let $B\subset[-M,M]\cap\mathbb Z$, $m=|B|$, and fix an integral cubic $f$ of degree exactly three. Write $r(t)$ for the count of actual ordered four-root tuples with $f(x_1)+f(x_2)-f(x_3)-f(x_4)=t$, $T_B=\sum_t r(t)^2$, $W=m^8/T_B$, and $\nu(t)=r(t)/m^4$. Distinguish this **occurrence probability** from the matched-octet probability proportional to $r(t)^2$. Let $\mathcal Q$ contain $K$ different integer moduli, each supplied with an arbitrary cyclic AP $I_q$ of at most $R$ terms. No alignment of steps or offsets is assumed. Set $h=\lceil 1024\max(1,R/W)\rceil$ and let $D$ bound the number of $q\in\mathcal Q$ dividing any single nonzero integer of size $\le 2h\max_{r(t)>0}|t|$ (take $D\ge 1$). At polynomial height, primes or powers of distinct comparable prime bases of polynomial size have $D=O(1)$, and all distinct integer moduli have $D\le M^{o(1)}$ when $h$ is polynomially bounded.

If
\[
 K\ge 8D hR,\qquad
 {1\over K}\sum_{q\in\mathcal Q}\nu\{t:\ t\bmod q\notin I_q\}\le {1\over 16h},
\]
then **one integer AP of length $O(R)$ carries at least $3m^4/4$ actual four-root occurrences**. In particular $m\ll_f M^{o(1)}(1+R^{1/3})$. The modulus-wise APs may be chosen after seeing $B$. The conclusion is independent of $K$; in particular, an error of order $1/h$, not $1/K$, is allowed.

*Proof.* Put in $S$ every actual integer label missing at most $K/(4h)$ tests. By Markov $\nu(S)\ge3/4$ and Cauchy gives $s=|S|\ge (9/16)W$. Each $z\in X=hS$ has a fixed representation as a sum of $h$ members of $S$; at least $3K/4$ tests put $z\bmod q$ in the $h$-fold test progression, whose number of residues is at most $hR$. For modulus $q$, count just those good members $X_q$ of $X$. The sum over $q$ of ordered congruent pairs in $X_q$ is at least $(3K|X|/4)^2/(K hR)$ and at most $K|X|+D|X|^2$ (off-diagonal pairs have nonzero differences in the specified height range). Thus $|hS|\le 3hR$.

If $s\ge3$, normalize $S$ by subtracting its least element and dividing by the gcd of all its differences; let $\ell$ be the resulting maximum. [Lev's higher-sumset lower bound, as restated by the author in Theorem 3](https://math.haifa.ac.il/seva/Papers/2by5.pdf) gives
\[
 |hS|\ \ge\ \sum_{j=1}^h\min\{\ell,\, j(s-2)+1\}+1
 \ \ge\ (h/2)\min\{\ell,(h/2)(s-2)\}.
\]
This follows also by summing the two branches of his stated bound at $\lfloor(\ell-1)/(s-2)\rfloor$. Since $s-2\ge s/3$ and $h s\ge 576 R$, the upper forces $\ell\le 6R$. Thus $S$ lies in a real integer AP of $\le6R+1$ terms (if $s=1,2$ an AP of at most two terms suffices). Fixing three true raw coordinates by averaging the $\ge3m^4/4$ occurrences leaves at least $3m/4$ actual raw fourth roots inside a translated or reflected progression of this length. The fixed-cubic rank-one root bound then proves the conclusion. Briefly, for positive step $d$ the score strip on the real line is covered by $O_f(1)$ intervals of length $O_f((dR)^{1/3})$, while the congruence $f(x)\equiv b\bmod d$ is covered by $M^{o(1)}$ raw arithmetic classes of pitch $\gg_f d^{1/3}$. The step may be bounded polynomially by using real occupied $S$ (the singleton case has at most three roots). This is the established fixed-height cubic congruence-cover lemma, not the analogous uniformity conjecture with unbounded height.

**Angular form (ordinary prime grids or sparse prime powers).** When a primitive $a_q\bmod q$ has $|F_B(a_q/q)|\ge(1-\eta_q)m$, the probability of a true four-root occurrence with $\|a_qt/q\|>c R/q$ is $O(\eta_q(q/R)^2)$: the real characteristic function at that frequency equals $|F_B/m|^4$, and $1-\cos(2\pi x)\gg\|x\|^2$. Choose $c$ small enough that the inverse image is a cyclic AP of $\le R$ terms for $R\ge2$. Thus a sufficiently small average of $\eta_q(q/R)^2$, of order $1/h$, suffices. A nonprimitive test is first reduced to its *actual* denominator, and the divisor multiplicity/bank size must be checked again. The same proof can use directly measured misses, without any near-unit assumption.

For example at polynomial height, with $T_B=m^{5+\delta}$, $0<\delta<1$, take ordinary primes $q\asymp m^3$ and $R=m^{3-\delta/2-\epsilon}$ for small fixed $0<\epsilon<\delta/2$. Then $W=m^{3-\delta}$, $h\asymp m^{\delta/2-\epsilon}$, $K\gg hR D$, but the $m$ roots cannot fit in the conclusion. Regardless of how the local APs are selected, the mean missed occurrence probability must exceed $1/(16h)$. In particular the averaged deficit of the best nonprincipal near-unit $|F_B(a_q/q)|/m$ is $\gg m^{-3\delta/2-\epsilon}$ for this dyad. This is an actual obstruction to near-unit supply with adequate precision, not a bound on $T_B$ without that supply.

**External comparison and gap.** [Croot–Mao–Yip, arXiv:2510.08862v2, Theorem 1.5(2) and §5.2](https://arxiv.org/html/2510.08862v2#S1.SS1) handles exact containment of the same set at all primes of a dyad: cardinality above $y^{2\theta-1+\epsilon}$ at progression length $y^\theta$ gives a short ordinary AP. Here the true occupancy weights may miss a different fraction at each modulus, and summing over arbitrary moduli costs the count of test moduli $K$, not their numerical scale. The two thresholds agree up to power slack on a full once-prime dyad with no errors. The [cube/real-displacement supplier](original-nearfull-one-winner-full-proper-and-two-high-angles.md) at $p^3$ does not automatically give once-prime interval restrictions: a length much larger than $p$ there can project onto all of $\mathbb F_p$. Even on independent once-prime grids of size $y$, generic rank-two simultaneous approximation for a score box of volume $W$ gives lengths of order $\sqrt{y W}$, precisely the no-power-saving boundary $R^2\asymp KW$ up to logarithms. Neither the fixed common alphabet nor positivity permits silently replacing this by a strict power improvement. The unresolved test is to force better-than-square-root modular width from the **cubic entries** at sufficient real modulus density, or to bound the complementary wider branch by a different true-octet upper.

## Diffusive strengthening: no $1/h$ penalty in the mean-square phase precision

The stronger quadratic test below goes essentially to the rank-two numerical boundary. Let all moduli in the bank carry *unit* multipliers $a_q$. Suppose that on at least half the bank the centered residue of $a_qt\bmod q$, under the **same** genuine occurrence law $\nu$, has mean squared size at most $R^2$. Symmetrize the sign of a possible tie at $q/2$. Take
\[
 h=\left\lceil C\max\{\log(2+m+R),(R/W)^2\}\right\rceil,\qquad
 K\ge C D \sqrt h\,R
\]
with sufficiently large absolute constants (the constant in the capacity may be enlarged independently). Here $D$ is evaluated at the new $h$-fold integer height. Then one integer progression of $O(R)$ terms carries a fixed positive fraction of the original $m^4$ occurrences; again $m\ll_f M^{o(1)}(1+R^{1/3})$. In particular it suffices that the **mean** of $q^2(1-|F_B(a_q/q)|/m)$ over the bank be a sufficiently small constant times $R^2$. No uniform near-unit hypothesis or common set of locally good labels is needed.

*Diffusion first, then inverse growth.* Let $Z$ be a sum of $h$ independent actual lags of law $\nu$, and let $\rho_h=\mathbb P(Z=Z')$ for an independent copy. At each RMS-good modulus center the independent multiplied residues separately. Their real representatives have mean zero by symmetry and their sum has variance at most $hR^2$. It represents $a_q Z\bmod q$, so an interval of $O(\sqrt h R)$ residues carries at least $3/4$ of its distribution. Cauchy implies $\mathbb P(q\mid Z-Z')\gg1/(\sqrt h R)$. Summing over the bank and splitting off $Z=Z'$ costs at most $K\rho_h+D$; hence $\rho_h\gg1/(\sqrt h R)$. This step does not try to include the entire support of $h$ steps in a short interval.

It remains to turn a large *weighted collision probability* into a short integer progression for actual original four-root occurrences. The characteristic function $\phi(\theta)=|F_B(\theta)|^4/m^4$ is real in $[0,1]$, and $\rho_h=\int\phi^{2h}$. Write $E_j=\{h(1-\phi)\le j\}$. Dividing into consecutive unit levels and using $\phi^{2h}\le\exp(-2h(1-\phi))$ shows that for some integer $j\ge1$,
\[
 |E_j|\ge c\,\rho_h e^j.
\]
Indeed the opposite throughout contradicts the integral after summing the convergent geometric weights $e^{-2(j-1)}$. Since $|E_j|\le1$, $j\le\log(C\sqrt h R)$. Enlarge the constant in the definition of $h$ so this is a small absolute fraction of $h$.

On that same $E_j$, the $\nu$-mean of $\|1-e(t\theta)\|_{L^2(E_j,d\theta/|E_j|)}^2$ is at most $2j/h$. Retain a set $S$ with $\nu(S)\ge1/2$ where this squared norm is at most $4j/h$; again $s=|S|\ge W/4$. Take $k=\lfloor c_1\sqrt{h/j}\rfloor\asymp\sqrt{h/j}$ with a fixed small $c_1$. For **every** ordinary integer $z\in kS$ telescope the $k$ unit phases at the identical original angle, then use the triangle inequality in $L^2(E_j)$. The norm of $1-e(z\theta)$ is at most $1/2$, hence $|\widehat{1_{E_j}}(z)|\ge c_2|E_j|$. Integer Parseval gives
\[
     |kS|\ll |E_j|^{-1}\ll \sqrt h R e^{-j}.
\]
If $s\ge3$, Lev's lower above gives, after division by $k$,
\[
 \min\{\ell,k(s-2)/2\}\ll R \sqrt j\, e^{-j},
\]
where $\ell$ is the normalized diameter of $S$. By $s-2\ge s/3$ and $\sqrt h\ge C' R/W$ with sufficiently large $C'$, the second entry exceeds the right side because $j e^{-j}$ is bounded. Thus $\ell\ll R$, including the exponential tail of the spectral levels; the cases $s\le2$ and the real-root transfer are as above. Notice that the actual *time* $h$ was squared relative to the $L^1$ test, but the modular width rose only as $\sqrt h$. No inverse Littlewood–Offord hypothesis or uniform bound on all sums under $\nu^{*h}$ was invoked.

**Unconditional defect on once-prime grids.** At polynomial height $M=m^{O(1)}$ with $T_B=m^{5+\delta}$, take $q\asymp y=m^3$ over the whole prime dyad. Its size is $\asymp y/\log y$, $D=O(1)$ and $W=m^{3-\delta}$. Choosing $R=c\sqrt{(y/\log y)W}$ with small fixed $c$ satisfies the capacity (here $R/W$ exceeds every logarithm) but violates the rank-one cubic-root conclusion by a fixed power. Therefore
\[
 \frac1{\#\{q\}}\sum_{q}\left(1-\max_{a\ne0\bmod q}\frac{|F_B(a/q)|}{m}\right)
        \ \gg\ \frac{W}{y\log y}
        \ \asymp\ \frac{m^{-\delta}}{\log m}.
\]
This improves the preceding $L^1$-miss bound by a fixed power. The same argument bounds how many moduli can have unusually small best RMS width, using their actual count in the capacity test. It is an **upper restriction on the supply of excessively near-unit phases**, not an upper on $T_B$ alone. In rank two the elementary geometric width $\sqrt{yW}$ still balances this estimate up to a logarithm; beating that balance requires more than the existence of a compact score box.

## Genuine angular probabilities cannot be too nearly invariant, at any amplitude

Here the input is not assumed near-unit on the cubic sum at the tested shift. Fix a **single probability measure** $\sigma$ supported where the original $|F_B|\ge V$. For an ordinary prime $q$ write $\eta_q=\min_{a\ne0\bmod q}\operatorname{TV}(\sigma,\sigma(\cdot-a/q))$ in the probability-distance convention. The optimum may change with $q$. With $m^{c}\le Y\le m^{C}$, $M=m^{O(1)}$, any fixed $\epsilon>0$, and $k=1$ or $2$, put
\[
 \nu_k(t)={r_{2k}(t)\over m^{2k}},\quad
 W_k={m^{4k}\over T_{4k}(B)},\quad w=(V/m)^{2k},
 \qquad
 B_0=\min\{w,\ w\sqrt{W_k/Y},\ w^3m^3/Y\}.
\]
Here $r_{2k}$ counts actual ordered $k$-plus-$k$-minus scores, $T_{4k}(B)=\sum r_{2k}(t)^2$. Then, for polynomially bounded $1/w$,
\[
 \#\{q\text{ prime}:\ Y\le q\le2Y,\ \eta_q\le m^{-\epsilon} B_0\}
       \ \ll Y m^{-\epsilon+o(1)}+m^{o(1)}
\]
provided $wm$ is larger than a fixed power of $m$ (the near-trivial small-amplitude regime is not at issue). In particular for **every dominant amplitude** of a putative $T_B=m^{5+\delta}$ excess, at all once-prime scales $Y\le m^2$ in the polynomial range, almost every $q$ obeys
\[
  \operatorname{TV}(\sigma,\sigma(\cdot-a/q))\ge (V/m)^2 m^{-\epsilon}
                        \quad \text{for every nonzero }a\bmod q.
\]
Indeed $T_4(B)\le m^{2+o(1)}$ by the cubic chord/divisor bound, while $V^4\ge m^{3+\delta-o(1)}$ by comparing the original dominant eighth band with $T_4(B)$. Thus $W_1\ge m^{2-o(1)}$ and $m^3w^2\ge m^{2+\delta-o(1)}$ on this use of $k=1$; arbitrary fixed losses in the exponent can be absorbed by applying the first statement with a slightly smaller $\epsilon$.

*Proof.* Write $c_t=\int e(t\theta)\,d\sigma$. The $\nu_k$-average of $\operatorname{Re}c_t$ is at least $w$. Some dyadic $\tau\gg w$ up to an absolute constant has a common set $S$ of actual labels with $|c_t|\ge\tau$, mass $e=\nu_k(S)$ and $e\tau\gg w/\log(2/w)$; first discard $|c_t|<w/2$. This one $S$ is fixed before looking at any prime. For any test shift $u$, $|c_t||1-e(tu)|\le 2\operatorname{TV}(\sigma,\sigma(\cdot-u))$. Thus at **every** bad prime, all of $S$ lies in a cyclic AP of length $R\ll1+Y m^{-\epsilon}B_0/\tau$ (the multiplier is a unit). Also $s=|S|\ge e^2 W_k$. If there are $\gg D R\max(1,R/s)$ such moduli, with a sufficiently large absolute constant, the error-free collision and Lev argument above (now using $h=\lceil1024\max(1,R/s)\rceil$) puts $S$ inside one integer AP of length $O(R)$; $D=O(1)$ at these prime and height scales. Fixing the other $2k-1$ true roots leaves at least $em$ raw roots in a translate of it. This is impossible: the $w^3m^3/Y$ term bounds $R\ll1+m^{-\epsilon+o(1)}(em)^3$ and $em\ge wm/\log(2/w)$ has fixed-power size. The other two terms give $R\ll1+Y m^{-\epsilon+o(1)}e$ and $R^2/s\ll1+Y m^{-2\epsilon+o(1)}$. This proves the exceptional-prime count with the original angular probability unchanged. No pointwise cancellation at an individually chosen prime was presumed.

For Haar measure normalized on an actual high set $E$, TV here is precisely $1-|E\cap(E-a/q)|/|E|$. A long true rectangular family with axes of *ordinary prime order* and the same probability obtained by averaging its corners would have TV at most the reciprocal side length in every axis; the exceptional-bank count limits how many such long directions can coexist. The axes in the [physical cube theorem](original-nearfull-one-winner-full-proper-and-two-high-angles.md) instead have *prime-power* order and fixed binary sides; positive intersection is also much weaker than near invariance. Neither supplier contradicts this bound. At $Y=m^3$ the same formula quantifies the uncovered precision on a dense once-prime bank; it does not convert a $p^3$ shift to one of order $p$.

**Arbitrary positive lag weights.** The diffusive proof also applies to any one common probability $\lambda$ of polynomial-height integer lags with $W_\lambda=1/\sum\lambda(t)^2$. Modulo a test $q$ one can even use variance about an arbitrary center: choose real representatives around it, and use an interval about the *mean of their sum*, so symmetry of the chosen representatives is unnecessary. In the Fourier step put $\psi=\widehat\lambda$ and take unit phase $\zeta(\theta)=\psi(\theta)/|\psi(\theta)|$ on the high set for $|\psi|$. The mean of $|e(t\theta)-\zeta(\theta)|^2$ is $2(1-|\psi|)$, and telescope products against $\zeta(\theta)^k$. Apply Bessel to the modulated cutoff. This preserves a constant fraction of $\lambda$ in one ordinary AP; it need not preserve a constant fraction of $\nu$. A density domination $\lambda\le J\nu$ costs $J$ in the actual raw-root transfer. In particular for the matched octet law $\lambda(t)=r(t)^2/T_B$, the effective support is $T_B^2/\sum r(t)^4$, **not** $m^8/T_B$. Reweighting the original stock is no license to interchange these laws.

The [independent integer, analytic and offset audit](https://github.com/Su-long-ai/math/blob/235cb19b1a0eff6c2d5aed26fd924eda93a5cfe3/notes/support-robust-four-root-modular-sieve-regression.md) checks a real nonsymmetric reweighting, arbitrary modular center, true root octet ledger and the diffusive/Bessel steps; [GitHub Actions PASS](https://github.com/Su-long-ai/math/actions/runs/48792057878/job/150007430053). This validates finite regression identities, not the unrestricted asymptotic estimate.

## Sharper ordinary-progression obstruction on a true ratio-extremal input

For the unrestricted **upper** one may also choose an actual subalphabet $B$ maximizing $T_8(C)/|C|^\beta$ over nonempty $C$ of the input, for example $\beta=5$. If the original input has fixed-power excess then this subalphabet still has fixed-power excess and polynomial height relative to $m=|B|$: the binary divisor bound gives $T_8(B)\le M^{o(1)}m^6$. Do not claim the original preselected band or native ledger is invariant under this choice; analyze the selected actual alphabet in its own right.

On this input, any $C\subset B$ with $|C|=em$ satisfies
\[
 \|F_C\|_8 \ge [1-(1-e)^{\beta/8}]\|F_B\|_8\gg_\beta e\|F_B\|_8.
\]
This is Minkowski and hereditary optimality on the **complement** $B\setminus C$, not a false lower obtained by dropping terms in an oscillatory sum. If $f(C)$ is in one ordinary progression of $O(R)$ terms, the fixed-cubic raw progression inverse covers $C$ by $M^{o(1)}$ raw progressions of one common integer pitch, each of index length $O_f(1+R^{1/3})$. Hence $|C-C|\le M^{o(1)}(1+R^{1/3})$. The [original all-amplitude raw-projection theorem](original-cubic-eighth-raw-projection-slices.md) gives $T_8(C)\le M^{o(1)}|C|^4(1+R^{1/3})$. Combining,
\[
        1+R^{1/3}\ \ge\ M^{-o(1)}\, e^4\,T_B/m^4 .
\]
In particular any inverse-sieve result above trapping a **constant** fraction of the original four-root occurrences in one AP must have $R\ge m^{-o(1)}(T_B/m^4)^3$, by freezing three actual roots. This is larger than the plain cubic-root threshold $m^3$ by a fixed power if $T_B=m^{5+\delta}$. No separation condition on the pitch or on the subset is assumed. (It is enough to use the same hereditary comparison with fixed constants whenever its right side stays positive for the retained fraction.)

For polynomial ordinary-prime scales $y$ with $y/W$ power-large and $\sqrt{yW}$ a fixed power below $(T_B/m^4)^3$, the same diffusive argument with $R=c\sqrt{yW/\log y}$ therefore gives a mean best primitive deficit $\gg W/(y\log y)$. For $T_B=m^{5+\delta}$ the upper extent for $y$ is now $m^{3+7\delta}$ with fixed margins, rather than the extent $m^{3+\delta}$ from the point-count bound alone. For a nonconstant captured occurrence fraction $e$, retain its displayed power cost; a near-full score and the matched-octet law are not automatically constant-fraction occurrences.

There is also a useful direct phase transfer on this same ratio-extremal input. Put $\eta=1-|F_B(u)|/m$ and choose the common unit phase $c$ at $u$. The mean over true roots of $|e(f(x)u)-c|^2$ is $2\eta$. For $z>0$ the exceptional root fraction is therefore at most $\min(1,2\eta/z^2)$. Using positive coefficient majorization of the **integrated even moment**, the layer-cake triangle inequality gives, for $\beta>4$,
\[
 \|F_B(\cdot+u)-cF_B\|_8
 \le \|F_B\|_8\int_0^2 \min(1,2\eta/z^2)^{\beta/8}\,dz
 \ll_\beta \sqrt\eta\,\|F_B\|_8 .
\]
Indeed any complex coefficients of modulus at most one supported on a true subalphabet are majorized in $L^8$ by that subalphabet's unweighted sum. Consequently the genuine full octet autocorrelation $H_B(u)$ satisfies $1-H_B(u)/T_B\ll_\beta\eta$, by the $L^2$ difference of the fourth powers, Hölder and the elementary fourth-power difference inequality. Thus an actual power-near-unit root phase forces the unfiltered matched-eighth ledger almost all the way to its maximum, at **every amplitude** on the selected input. The reverse transfer without some occupancy hypothesis costs powers; if $|\operatorname{supp} r|\le K_0 W$, then Cauchy on the genuine four-root difference support gives $(1-|F_B(u)|^4/m^4)^2\le 2K_0(1-H_B(u)/T_B)$. None of these implications supplies excessively precise once-prime phases for unrestricted sparse roots.
