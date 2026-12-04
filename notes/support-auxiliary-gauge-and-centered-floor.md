# The auxiliary-field state floor and the exact diagonal in the prescribed-character lower

This is a quantitative limit of the [same actual shifted auxiliary mixed test](https://github.com/Su-long-ai/math/blob/fe9ab06e486976c1a0204bc6f566acd9933a0a72/notes/support-shifted-curvature-prescribed-mellin.md). It is not a claim that the original old-\(p\) centered contribution is zero, or that a chosen fixed phase never has extra constructive mass.

Fix one actual \((p,t,q,\Lambda)\) bin on the regular survivor, with its original nonnegative weights \(w(E,F)\) (including arbitrary static physical edge masks) and total \(W=\sum_{E,F}w(E,F)\). Let \(K_{\xi,\chi}(E,F)=e_q(\xi H(E,F))\chi(V(E,F))\). It is the literal unit test at the true \(q\), so its magnitude is one on every surviving edge. There are two separate floors:

**1. A lower for arbitrary unary gauges, without any large-value hypothesis on that mode.** Group first rows by their entire native raw state at \(q\). With the actual common sign palette, the two gaps \((j,k)\) determine the native state: \(\Lambda(j-a)^2\) is its directed upper score, \(\Lambda(j-a)^2-t\) its lower one, and the two determined midpoint squares have at most one allowed sign each. Thus there are \(R\le q^2\) available source states. For each fixed second true row the literal kernel is constant inside each source state, including on completely arbitrary surviving static masks (the total weights within the state do not have to be constant). Give the actual first states independent Rademacher signs \(\varepsilon_i\). For each true second row \(F\), the resulting sum \(\sum_i\varepsilon_i z_{iF}\) has \(|z_{iF}|=\sum_{E\in i}w(E,F)\), by the state identity and nonnegativity. Elementary Khintchine, or its direct second and fourth moment proof, gives
\[
 \mathbb E_\varepsilon\left|\sum_i\varepsilon_i z_{iF}\right|
      \gg \left(\sum_i|z_{iF}|^2\right)^{1/2}
      \ge R^{-1/2}\sum_Ew(E,F).
\]
For example the second moment is \(\sum|z|^2\) and the fourth is at most \(3(\sum|z|^2)^2\) by the even-sign expansion; Paley–Zygmund gives the first inequality with an absolute constant also for complex \(z\). Choose each second unary unit phase that aligns its actual sum, and then a sign realization achieving at least the mean. Consequently, for **every fixed** \(\xi,\chi\), including prescribed primitive \(\chi\) and nonzero \(\xi\),
\[
       \sup_{|\alpha_E|,|\beta_F|\le1}
         \left|\sum_{E,F}w(E,F)\alpha_E\beta_F K_{\xi,\chi}(E,F)\right|
                       \gg W/\sqrt R \ \ge W/q .
\]
This uses only allowed full-row/column gauge variables for an operator upper, not the three specific analytic linear gauges of the source. The \(W/q^2\) lower from those three linear gauges is therefore below even the **unconditional arbitrary-gauge floor** on the same real family. A stronger bound for the arbitrary-gauge operator cannot alone produce a contradiction at \(W/q^2\), regardless of how small the fixed auxiliary exponent is. This does not say that original linear-gauge modes of size \(W/q\) are automatic.

**2. Exact centered limitation of the additive Parseval argument.** Keep its legitimate three linear tags \((m,m',S)\). In a fixed slice let \(b_j\) be the exact sum of original weights of the genuinely surviving rows of native state \(j\). After the two alias cuts, \(H_j\) is injective, and \(V_j\) is fixed by that actual tuple of native labels. For any fixed prescribed \(\chi\), put \(D=\sum_j b_j^2\) and \(B_\chi=\sum_j b_j\chi(V_j)\). Then, precisely in the normalizations of the lower,
\[
 \mathbb E_{\xi\ne0}\left|\sum_j b_j\chi(V_j)e_q(\xi H_j)\right|^2
       =\frac{q D-|B_\chi|^2}{q-1}.
\]
After subtracting the exact same-native-state diagonal \(D\), its average is \((D-|B_\chi|^2)/(q-1)\), at most \(D/(q-1)\) and sometimes negative. Averaging the other three gauge frequencies first just adds these identities over the genuine slices. In particular the guaranteed \(W^2/q^4\) energy of the prescribed-character proof is accounted for by the uncentered diagonal \(D\), even though the selected mode is nonprincipal and its phase is not exactly gauge-flat on any dense live part. The \(D\) here may include *different actual integer edges with the same native state*; it must not automatically be identified with the old independent-outer or exact repeated-centre diagonal. Choosing one ordinary Haar mode only after this positivity does not guarantee positive **centered** old mass.

A plausible next positive input would be constructive interference of distinct native \(j\)'s in this exact slice (or a direct geometric control of a strict subclass of the linear gauges). Neither floor forbids that. Nor does either forbid a correlation relying on actually observed old-\(p\) data; a [separate physical rectangle](https://github.com/Su-long-ai/math/blob/2994d1dbfc447dc11a9e257f42ed0301bf57a10e/notes/support-two-conductor-mirror-holonomy.md) rules out simple pointwise identification of the two gauge classes, not an averaged theorem.
