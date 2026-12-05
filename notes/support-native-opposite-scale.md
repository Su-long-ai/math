# Opposite scale action: sparse native horizontal bound with a simple boundary point

This companion to [joint-scale sparse supersaturation](https://github.com/Su-long-ai/math/blob/7228bf73c24176861afef68e8e29e56c8e36680a/notes/support-native-scale-mellin.md) works for the genuinely different action \((J,K)\mapsto(zJ,K/z)\). Many of these carriers are not homogeneous in \(J,K\) with the same weight.

Let \(F(J,K,G)=B(JK,G)\) be a bounded-degree absolutely irreducible carrier, with the true boundary lines represented by \(B(0,0)=B(0,t)=0\), \(t\ne0\). Work over a sufficiently large prime field with the prescribed \(h\ne0\). Let \(\mathcal C\) be the normalized base curve \(B(P,G)=0\). Assume there exists a **geometric normalization point** with \(P=0\), finite \(G\), and \(\operatorname{ord}(P)=1\) at that point. Then every actual \(H=h\)-independent subset of the unit chart has size \(O_d(q^{7/4})\). As in the joint-scale proof, on the retained open the weighted lower is \((\sum w)^2/(q-1)-O_d(q^{3/4})\sum w^2\) for arbitrary nonnegative \(w\), not an assertion that discarded vertices have small arbitrary weight.

## 1. Exact scale equation and a moving simple discriminant

For source \((p,g)\), target \((r,g')\), let the scale be \(J\) and ratio \(x=J'/J\), so \(K=p/J,K'=r/J'\). Put \(u=g-g'\). Multiplying the literal equation \(\Delta g\Delta(JK)=h\Delta J\Delta K\) by \(x\) gives exactly
\[
 hp x^2+[u(p-r)-h(p+r)]x+hr=0.
\]
After removing pairs with equal \(P\) or equal \(G\), both raw differences are units at every retained root, since a collision with \(u\ne0\) and one raw difference zero forces both to vanish and \(p=r\). It has the same genuine \(\lambda=(g-g')/(J-J')\) and admissible \(v\) as in the joint-scale note. The pair deletions have bounded degrees in the base, \(P\) and \(G\) being nonconstant functions; the two distinct specified \(G\) values ensure the latter, and a carrier with constant \(P\) cannot contain the two distinct boundary lines. The chart boundary/singularity deletes \(O_d(q)\) possible actual vertices.

The discriminant is
\[
 D=(p-r)\{(u^2+h^2)(p-r)-2hu(p+r)\}.
\]
The separable map \(P:\mathcal C\to\mathbb P^1\) has degree at least two: its fibre over \(0\) contains distinct points mapping to \((0,0)\) and \((0,t)\). For each source outside \(O_d(1)\) exceptional base values, choose a different target with the same \(P\)-value, with \(g'\ne g\) and \(r\) unramified. The inequality \(g'\ne g\) follows because normalization is one-to-one over the smooth part of the affine plane curve, after deleting a bounded menu. At the chosen target, the first factor of \(D\) is simple and the second equals \(-4hup\ne0\). Viewed as a function of the other source variable at that target, the discriminant cannot be identically zero: evaluating at either boundary source \(P=0,G=g_0\) gives \(r^2(g_0-g'+h)^2\), and at least one of \(g_0=0,t\) works. Thus this zero is swallowed by only \(O_d(1)\) other source discriminants. This supplies both geometrically distinct quadratic covers and the principal quadratic-character Gram bound.

## 2. Simultaneous unramified simple zero and the actual Mellin bound

At the assumed simple target boundary normalization point \(r=0,G'=g_*\), the constant term in the scale quadratic has a simple zero. The middle coefficient is \(p(g-g_*-h)\ne0\) after deleting a bounded menu, and the leading coefficient \(hp\) is a unit. Thus exactly one root has a simple zero and the other is a unit. For any other good row its cover is also unramified there; its two roots have the same simple/unit pattern. Take the *unit* sheet for the other row when using the fibre product. ∴ The quotient has a geometric simple zero on the normalized (geometrically integral, for all but bounded many other rows) quadratic fibre product. Both covers are unramified at the chosen target, so no multiplicity is lost by passing to the fibre product. This is the necessary stronger step than merely checking that both roots of each quadratic have product \(r/p\).

Fourier in the multiplicative scale is exact with the original weights. For the principal block, subtract the all-ones matrix, then the Gram computation is the character sum of \(D_b/D_{b'}\). For every other block the Gram is the character sum of \(x_b/x_{b'}\) on the quadratic fibre product. In either case the same fixed-degree genus/conductor and simple zero argument as [§4 of the joint-scale note](https://github.com/Su-long-ai/math/blob/7228bf73c24176861afef68e8e29e56c8e36680a/notes/support-native-scale-mellin.md#4-the-mellin-norm-and-the-physical-inverse-sieve-payment) gives \(O_d(\sqrt q)\) off a bounded menu per row. Uniformity in character order again follows from tame rank-one Weil, not the degree of a full Kummer covering. Each Gram row is \(O_d(q^{3/2})\) in absolute sum, so the centred principal and the other Mellin blocks have norm \(O_d(q^{3/4})\); the principal mass is \((\sum w)^2/(q-1)\). This proves the sparse exposure cap. With a primitive polynomial-height carrier and the simple normal branch holding on the requisite good prime bank, the true inverse sieve with \(\eta=1/4,\ Q=(\log M)^B,\ B>8\) pays \(O_d(LnQ^{7/8})\) actual rows. For instance \(B_G(0,0)\ne0\) or \(B_G(0,t)\ne0\) over \(\mathbb Q\) gives a visibly simple boundary branch which persists outside prime divisors of a polynomial-height coefficient.

If the boundary used has order \(e>1\), the same degeneration only forces nontriviality for characters whose order does not divide \(e\), by this argument. It cannot be used to throw away the finitely many remaining Mellin blocks for an arbitrary selected subset. For example the irreducible base closure of
\[
 P=v^4(1-v)^2,\qquad G=h(4v-3v^2)
\]
has both boundary values \(0,h\), and its normalized field is the parameter field: otherwise the involution \(v\mapsto 4/3-v\) fixing the degree-two \(G\)-map would fix \(P\), which it does not at \(v=0\). Its two \(P\)-zero points have orders 4 and 2. This is a true higher-order boundary, not a counterexample to sparse supersaturation. We do not claim the hypothesis from the presence of both affine lines alone.

Regression model \(P=G(G-1)\) has both simple boundary normalizations and genuinely distinct same-\(P\) target scores. Run `node experiments/check_support_native_opposite_scale.js` for the exact physical equation, discriminant and local divisor checks.
