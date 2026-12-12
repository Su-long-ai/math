# Common-pitch score rows give a cube-root raw cover

**Proved receiver.** Suppose the actual integer scores \(f(X)\), \(X\subset[-M,M]\), of a fixed integral cubic \(f(t)=a t^3+b t^2+c t+e\), \(a\ne0\), are covered by \(R\) intervals of a common arithmetic pitch \(d>0\):
\[
 f(X)\subset\bigcup_{j=1}^R\bigl(b_j+d[0,K-1]\bigr),\qquad R,K,d\ge1 .
\]
Write \(n=|X|\), \(M\ge2\), and let the physical root weights satisfy \(|w_x|\le1\). Then
\[
 \boxed{\displaystyle
 \int_0^1\left|\sum_{x\in X}w_x e(\theta f(x))\right|^8\,d\theta
   \ll_{f,\epsilon} M^\epsilon n^4 R\bigl(R+K^{1/3}\bigr).}                 \tag{1}
\]
In particular, \(R\ll\sqrt n\) and \(K\ll n^{3/2}\) reach the fifth scale for the whole actual input. Smaller \(R\) allows a longer segment provided both \(R^2\) and \(RK^{1/3}\) are at most \(nM^{o(1)}\). Offsets are arbitrary and may have different residues; neither rectangular occupancy nor properness is required. Here \(K\) is a **length in progression addresses**, not physical score width.

This is a short transfer to the [common-pitch raw rows theorem](https://github.com/Su-long-ai/math/blob/64118159fd57adb0ef1c218ac8148ed0ee0a13db/checkpoints/original-common-pitch-raw-rows-square-root-eighth.md), not a replacement for that theorem or a proof that a large original eighth moment supplies such a score cover.

## 1. A single modulus before choosing any row

For each \(p^\nu\Vert d\), put \(t_p=\lceil(\nu-v_p(a))_+/3\rceil\) and \(D=\prod_{p\mid d}p^{t_p}\). Then
\[
          D^3\ge \prod_{p\mid d}p^{(\nu-v_p(a))_+}
             =d/\gcd(d,|a|)\ge d/|a|.                                    \tag{2}
\]
We show that for **any** integer \(v\), \(f(x)\equiv v\pmod d\) restricts \(x\) to at most \(3^{\omega(d)}\) residue classes modulo this same \(D\). Over \(\overline{\mathbb Q}_p\) write \(f(T)-v=a\prod_{i=1}^3(T-\alpha_i)\), using the extended absolute value with \(v_p(p)=1\). A solution has
\[
          \sum_{i=1}^3 v_p(x-\alpha_i)\ge \nu-v_p(a).
\]
If \(t_p>0\), it therefore lies in one of three balls \(v_p(x-\alpha_i)\ge(\nu-v_p(a))/3\). The intersection of any one ball with the ordinary integer lattice is either empty or one class modulo \(p^{t_p}\): comparing with one contained integer gives this from the ultrametric inequality in both directions. If \(t_p=0\), no restriction is needed. The Chinese remainder theorem completes the cover. This does not presume simple \(p\)-adic roots, good reduction, or a unit derivative, and applies equally to signed inputs. Missing members of the classes do not matter.

## 2. Real cube-root size in the same row

For the \(j\)-th row use the same polynomial \(f(T)-b_j\) factored over \(\mathbb C\), with roots \(\beta_i\). If \(f(x)\in b_j+d[0,K-1]\) then
\[
      \prod_i|x-\beta_i|\le d(K-1)/|a|.
\]
Thus \(x\) is in one of at most three real intervals of diameter \(2(d(K-1)/|a|)^{1/3}\), centered at \(\operatorname{Re}\beta_i\); a nonreal root only improves its interval. Intersect these real intervals with the residue cover of §1. Each result is an actual raw row with common step \(D\) and length at most
\[
          1+{2(d(K-1)/|a|)^{1/3}\over D}\le 1+2(K-1)^{1/3}.                \tag{3}
\]
Consequently the total raw row count is at most \(3^{1+\omega(d)}R\).

If at least one original row retains two distinct physical scores then \(d\ll_f M^3\) and \(3^{\omega(d)}\ll_{f,\epsilon}M^\epsilon\). Apply the common-pitch raw theorem to (3), reducing the intermediate height exponents as needed. If no original row contains two distinct scores of \(X\), then \(n\le3R\); the elementary \(T_8\le n^4T_4\ll M^\epsilon n^6\) already gives (1). This also covers arbitrarily large \(d\) and \(K=1\).

As an immediate variant, heterogeneous score steps \(d_j\) are allowed if all have a common divisor \(d\): replace \(K\) by \(1+\max_j (K_j-1)d_j/d\), the coarsest common-pitch enlargement. A rectangular score address box \(b+\sum_i d_i[0,K_i-1]\) may likewise be sliced along any one chosen axis \(i\), with \(R=\prod_{\ell\ne i}K_\ell\) and \(K=K_i\), irrespective of collisions of the real addresses. These are supplied-host bounds. A collection of unrelated score pitches, or an arbitrary compact low-fold set with no such row cover, is not covered.

## 3. Regression scope

The companion exact-integer regression verifies the simultaneous congruence and real-interval covers on pure/nonpure, signed, bad-reduction and composite-pitch examples; it does not numerically certify asymptotic estimate (1), which is proved in §§1–2 using the cited raw theorem.
