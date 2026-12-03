# Absolute exact-$j$ readout on the actual private binary transition

**Proved.** For a fixed non-pure depressed cubic $f(X)=X^3+\kappa X$, $\kappa\ne0$, a fixed *physical* binary score difference $h$ and a fixed *numerical rational value* of the lifted Jacobian $j$ admit only $O_{\kappa,\varepsilon}(M^\varepsilon)$ ordered four-root transitions among $|x|,|u|,|a|,|b|\le M$ with all roots distinct. Neither source pair is fixed. In a genuine eight-private scalar atom, prescribe an exact cross-side $j$ menu to the other side after exposing just one side's four true roots. A menu of length $J$ then costs $O_{\kappa,\varepsilon}(J M^\varepsilon n^4)$ genuine atoms globally, before any admissible prime attachment. This is a non-diagonal exact readout, not a claim that numerical $j$ labels or their residue relations are automatically short on the surviving atoms.

## 1. Four-root absolute moment readout

Write
\[
 L=x+u-a-b,\qquad U=x^2+u^2-a^2-b^2,\qquad T=x^3+u^3-a^3-b^3,
 \qquad h=T+\kappa L .
\]
Put $X=x+u$, $r=x-u$ and $s=a-b$, so the target sum is $X-L$. At $L\ne0$, the two moment equations give
\[
 r^2=(X-L-U/L)^2+C,\qquad s^2=(X-U/L)^2+C,\qquad
 C=-L^2/3+4T/(3L)-U^2/L^2 .
\]
For example the identities follow by eliminating $s^2$ between
\[r^2-s^2=2U-2LX+L^2,\qquad
4T=X^3+3Xr^2-(X-L)^3-3(X-L)s^2.\]
If $C\ne0$, then
\[
 [3Lr-3LX+3L^2+3U]\,[3Lr+3LX-3L^2-3U]
  =9L^2 C=-3L^4+12LT-9U^2.
\]
The right side is one nonzero integer of polynomial height. Its signed ordered divisor pairs recover $X,r$ with bounded multiplicity; $s^2$ is then fixed. If $C=0$ both unordered pairs contain the *same literal root* $X-(L+U/L)/2$, no matter how their gaps are signed. This branch is excluded by privacy, not by a divisor estimate at zero.

When $L=0$ and $U\ne0$, $X=2T/(3U)$ and $(r-s)(r+s)=2U\ne0$ give the same bound. When $L=U=0$, both pairs have identical first and second moments and coincide as multisets. Thus **every** fixed $(L,U,T)$ has at most $M^\varepsilon$ private four-root lifts. No positivity, primality, macroscopic scale, ordinary window, fixed first root or fixed source score is needed.

## 2. From moments to $j$ and full scalar rows

Use the genuine raw lift and normalization in [the non-pure rainbow note](support-native-rainbow-nonpure-j-disc-holonomy.md):
\[
 \Lambda=(L^2+2\kappa)^2+3U^2,\qquad
 j=\frac{64(3\Lambda-16\kappa^2)^3}{\Lambda^2(\Lambda-4\kappa^2)} .
\]
For fixed $\Lambda\ne0$, the norm $N(L^2+2\kappa+\sqrt{-3}\,U)$ in the Eisenstein integers bounds its possible $(L,U)$ by $M^\varepsilon$; each principal ideal of norm $\Lambda$ is among $O_\varepsilon(M^\varepsilon)$ ideals, and there are six units and at most two signs of $L$. For $\Lambda=0$ both squares vanish separately. Since $\kappa\ne0$, the displayed rational map is nonconstant of degree three, with no common numerator and denominator zero. Any supplied exact $j\in\mathbf P^1(\mathbf Q)$ gives at most three $\Lambda$ values, including the pole class (the two finite $\Lambda=0,4\kappa^2$; a value at infinity in the domain supplies no actual $\Lambda$). The cases of numerical zero, poles and any fixed exceptional finite values are payable; a pole here is a rational label and not a claim of a smooth Jacobian. Fixing $h$ now fixes $T=h-\kappa L$ and §1 applies. Pure $\kappa=0$ has constant $j$ on the smooth locus and cannot use that step.

On an actual oriented private scalar atom, write the two old rows as $(x,u;y,v)$ and $(a,w;b,z)$, with
\[
 f(x)+f(u)-f(y)-f(v)= f(a)+f(w)-f(b)-f(z)=t,
\]
and set $h=f(x)+f(u)-f(a)-f(w)=f(y)+f(v)-f(b)-f(z)$. Denote the two absolute lifted labels by $j_+,j_-$. Then:

* At fixed $(h,j_+,j_-)$ there are at most $M^\varepsilon$ atoms. All eight positions are recovered by two applications of the absolute transition bound.
* At fixed $(h,t,j_+)$, the same bound holds on the genuine nonzero binary-score chart. Recover the four upper roots; then the exact two lower pair scores are individually determined by subtracting $t$. Their nonzero true integer lifts are divisor-many. Indeed for a pair with sum $s$ and product $d$, $f(y)+f(v)=s(s^2-3d+\kappa)$; each signed divisor $s$ of a nonzero score determines $d$ and both roots up to ordering. The lower/upper statements exchange. This claim with $t$ does not cover zero opposite pair scores on an arbitrary sign domain. On a positive macroscopic root interval a fixed $f$ makes them nonzero. The preceding $(h,j_+,j_-)$ result needs no binary-score nonvanishing.
* Expose the four roots on either side, at cost $n^4$. They determine $h$ and that side's exact $j$. If the other side's $j$ has at most $J$ prescribed exact numerical values depending on the exposed roots, count at most $J M^\varepsilon$ true lifts. In particular $j_+=j_-$, a fixed nonzero ratio, or a polynomial correspondence of bounded degree with no vertical component costs $O(M^\varepsilon n^4)$. For a fixed polynomial correspondence, any vertical whole-fibre exceptions are finitely many values of the exposed label; instead expose the opposite side and prescribe these labels. This also handles horizontal components. A genuinely arbitrary relation should use its actual one-sided degree, not be claimed finite merely because the original shaped graph is finite.

If the pre-deletion coefficient of each actual marked record is bounded by $w_{\max}$, its removed original positive mass is at most $J M^\varepsilon n^4 w_{\max}$ times the true attachment multiplicity; for a squared-coefficient sum use $w_{\max}^2$. This just bounds the true deleted records, not a piece of a higher trace with unbounded remaining ports. On a rooted independently shifted prime pair with nonzero polynomial-height integers $t-b_0,h+b_0$ and primes $\ge n^c$, the multiplicity is $O_c(1)$ when $M=n^{O(1)}$. For original unshifted prime labels use the corresponding nonzero integers only. Do not infer a weight cap from the lemma.

## 3. A real pre-bias modular cut, not an inference on native divisors

Consider a fixed polynomial-height rational polynomial relation $P(j_+,j_-)$ of bounded degree. First remove its exact zero branch by §2 when it is a genuine nonzero correspondence. After clearing integer denominators, each original atom has only $O(1)$ root-scale primes dividing the now nonzero numerator; denominators of the rational labels and relation have the same bounded exceptional count. If a fresh $q$ can really be independently selected **before** a common affine bias $b_0$ matches $q\mid h+b_0$, all but a subpower fraction (indeed $O(1)$ of a root-scale prime bank) per atom survive. The same applies to numerical $j$ collisions on any separately supplied fixed pair of truly distinct $j$ values. These deletions can be made with any nonnegative weight fixed before the new prime selection by summing weight times the per-atom excluded fraction. With equal-bias CRT over two independent banks the admissible matching probability is comparable for all surviving ordered prime choices when the bias range is at least a constant times the largest product. None of this proves independence of an extra bad prime from a prime *already required* to divide the underlying unshifted transitions; or of a weight chosen adaptively after the deleted prime has been tested.

The raw lift is $K^\dagger=K+hL/3$, with $K=(x-a)(x-b)(u-a)(u-b)$ in each real transition. At native $q\mid h$ this reduces to $K$, but on a genuine shifted plane $h\equiv h_*\pmod q$ it reduces to $K+h_*L/3$. Thus the modular deletion really is for the lifted $j$ computed from the literal raw $L,U$ on that plane. It is **not** a transfer of the old unshifted elliptic point law or of a previously frozen sign weight; those must be checked on the shifted model independently.

[Exact finite regression](../experiments/verify_support_native_absolute_j_cross_readout.js) checks the two moment reconstructions, the zero-norm/shared-root criterion, canonical rational labels, actual signed private scalar atoms, fixed $t$ readout, and a shifted modular witness where the honest lift and old unshifted quartic do not have the same residue label. It exhausts 24,024 ordered private signed-root quartets. The true eight-root witness is $(x,u;a,w)=(2,6;3,4)$ and $(y,v;b,z)=(12,11;13,9)$ at $f=X^3-X$: both transitions have $h=132$, the two old rows have common $t=-2820$, and the (necessarily distinct-root) true cross-side equality is $j_+=j_-=1018108216/599781$. At $q=17$ the raw shifted mark has bias $4$ and the honest lift reads $j=11$, not the value $10$ from the unshifted quartic.

**Unresolved.** No general mechanism is shown that forces a subcritical menu of exact other-side numerical $j$ values. This readout is on the original pair of actual binary sides and includes verified non-diagonal collisions, but it does not identify the off-diagonal signed trace terms with that menu. The unrestricted eighth moment remains open.
