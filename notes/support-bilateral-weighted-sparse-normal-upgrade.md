# Support-sensitive weighted normal charge on the original native law

This sharpens [the bilateral whole-helper entropy proof](support-bilateral-native-whole-helper-gcd.md): the $M/H^3$ gcd bound holds on the **same exact weighted optimum**, not just the indicator stock, at the same $H=M^\sigma$, $\sigma<\delta/8$, allowed by the coarse all-active cutoff. It uses exactly the old $(p,t)$ signal and the shared auxiliary tuple from that proof. No new signed transfer or unrestricted scalar bound.

Use the preceding notation, with $\sum w^q=1$, $K=E_8(w)\ge M^\delta$, $E_4(w)\le L=M^{o(1)}$. Write $U_{\bf a}(w)$ for both the linear-normal and scalar cubic equality on the eight weighted physical slots, and $k$ for the support size of the nonzero normal. We prove

    U_a(w) <= L K^(1-k/4)             (k=2,3,4),
    U_a(w) <= L K^(1/2)               (k=1).

For $k=4$ this is §1 of the prior note. For $k=3$, apply Holder in the same two torus variables with all four $L^8$ norms. For each active slot the two-variable eighth moment is at most $L$ by that all-active estimate with its coefficient repeated in all four positions. The one inactive slot contributes scalar eighth moment $K$. For $k=1$ the occupied slots are literally equal; use $(\sum w^2)E_6(w)\le L\sqrt K$. Individual sign flips can be absorbed into raw reflections and possible conjugation.

## Two active coordinates: an exact weighted histogram lemma

Divide the common content so the occupied coefficients $a,b$ are coprime. Let $R(W)$ be the nonnegative weighted histogram for the four occupied variables, with
$a(X-X')+b(Y-Y')=0$ and $f(X)+f(Y)-f(X')-f(Y')=W$, using the original slot products. Put $X-X'=bd,\ Y-Y'=-ad,\ U=X+X',\ V=Y+Y'$. For $W\ne0$, $d\ne0$ divides $4W$ and
\[
3bU^2-3aV^2=N(W,d):=4W/d-(b^3-a^3)d^2-4\kappa(b-a),
\]
where $\kappa$ here is the fixed depressed cubic's linear coefficient.

* For $N\ne0$, each $W$ has divisor-boundedly many quadruples by the uniform quadratic-norm argument of §5 in the prior note. Fibre Cauchy then sum over $W$ gives squared histogram at most $L(\sum w^2)^4$.
* For $N=0$, each nonzero $W$ pins at most three $d$ by the cubic polynomial $4W=(b^3-a^3)d^3+4\kappa(b-a)d$; if the two coefficients vanish there is no nonzero $W$. For fixed $d$ the homogeneous norm is either just $U=V=0$ over the rationals or a union of two distinct rational lines $V=cU$ with $c\ne0$. On a line both maps into $X$ and into $Y$ are injective, giving for its squared coefficient at most $A_{bd}B_{-ad}$ by Cauchy, where $A_h=\sum_X w_X^2w_{X-h}^2$ and $B_h$ is the same on the other slot's palette. The isolated point has the same bound. The sums over $d$ of these products are bounded by $(\sum w^2)^4$, since both dilations are injective. This controls the entire zero-norm branch without assuming comparable weights.
* For $W=0$, the exact binary fibres $(aX+bY,f(X)+f(Y))=(h,G)$ have size at most three unless $a=b,h=0,G=0$, since substituting one variable gives a cubic which becomes constant only there. Fibre Cauchy gives at most $3(\sum w^2)^2$ over ordinary fibres. The single exception $Y=-X$ also contributes at most $(\sum w^2)^2$ by Cauchy on its reflected palettes.

Thus $\|R\|_2\le L$. The histogram of the other true four scalar slots has squared norm exactly $K$ (fixed signs give the same absolute Fourier magnitude). Pair by Cauchy, proving the claimed $k=2$ bound.

## Weighted four-dimensional cutoff with no exponent loss

At each genuine old level use exactly the previously described early lists, with at most $s=M^{o(1)}$ true same-level helpers per shore. For support $k$ there are $O(H^k)$ short normals, not $H^4$. Run the same original-weight Cauchy deletion as §2 of the first note, for each support separately: the costs for $k=2,3,4$ are at most
\[
L\sqrt{s}\,H^k K^{1-k/8}.
\]
For $k=1$ the primitive normal is a coordinate axis, already forbidden on a usable whole helper. For all three other values any fixed $\sigma<\delta/8$ leaves polynomial room after the tiny auxiliary-tuple mass loss. Apply the four-dimensional integer-box pigeonhole to a helper-target difference divided by its gcd. There are fewer than $(1+\lfloor H\rfloor)^4$ possible dot products whenever the gcd exceeds $C M/H^3$, forcing a short nonzero normal, now with no support restriction. Thus on **both** shores every usable same-level whole helper has gcd at most $C M/H^3$ against its target.

For the selection of the actual shared auxiliary prime tuple use the threshold $M^{(1-3\sigma+\tau)m_0}$ in place of $M^{(1-\sigma+\tau)m_0}$. All other weights, frozen inputs, and entropy accounting in the earlier proof are unchanged. Each retained word needs more than $m_0$ actual helpers, and conditioning on the entire opposite true shore still leaves entropy at least $c\log M$. This does not bound the entropy of variable prime names in a different supplier.

The [same physical regression](../experiments/check_support_bilateral_native_whole_helpers.js) checks the signed two-coefficient arithmetic identity, genuine weighted exact marginals and the old/native versus auxiliary distinction. The weighted norm argument here is a proof, not an extrapolation from that finite test.
