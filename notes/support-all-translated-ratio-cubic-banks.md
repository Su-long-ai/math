# Uniform translated-ratio cubic banks and an all-centres regularization

Support only. This starts before old prime sampling and retains a hypothetical scalar-eight excess on one genuine root subset. It does not supply a coherent original signed mode or a full raw-displacement lower.

Throughout \(A\) lies on the usual injective one-sign strict tail of a fixed polynomial cubic, with integer roots of height \(M\le n^C\). Clear its fixed denominator. Write \(L=M^{o(1)}\). The statements apply to any one such tail; taking finitely many tails at the start costs a fixed Minkowski constant.

## 1. Same translated ratio gives a uniformly sparse nonzero score difference

For real \(c\), initially remove the one possible root equal to \(c\). Group the actual non-diagonal directed chord scores \(P(x)-P(y)\) by the true ratio \((x-c)/(y-c)\). For any given nonzero \(t\), the total number of ordered pairs of actual chord records in the **same** ratio row whose score difference is \(t\), summed over all ratio names, is \(\ll L\), uniformly in the centre.

Indeed if an off-diagonal ratio repeats at all for distinct ordered chords \((x,y),(u,v)\), cross multiplication gives \(xv-yu=c(x+v-y-u)\). If the coefficient of \(c\) is zero the two unordered pairs \(\{x,v\},\{u,y\}\) have equal sum and product, hence coincide: this is either the same owned chord or raw diagonals. Otherwise \(c\) is rational with numerator \(O(M^2)\) and denominator \(O(M)\). Thus irrational or greater-height centres need no completion estimate.

For a low-height rational \(c\), clear denominators in the real shifted roots and apply the resulting scaled cubic \(\widetilde P(Z)=\alpha Z^3+\beta Z^2+\gamma Z+\xi\), with integer coefficients \(\ll M^{O(1)}\) and \(\alpha\ne0\). Score offsets are multiplied by one fixed integer for the chosen centre, which does not change any condition. A repeated ratio on nonzero coordinates takes the form \((ak,bk),(ak',bk')\) with primitive coprime signed \(a,b\), orientation \(b>0\), and \(k,k'\ne0\) integral. Let \(D=a-b,\ w=k-k',\ s=a+b,\ r=k+k'\). The exact nonzero offset gives \(Dw\mid t\), and \(D,w\ne0\); each has only divisor-many choices. With \(T=t/(Dw)-\gamma\) the equation becomes
\[
 16T=\alpha(3s^2+D^2)(3r^2+w^2)+16\beta sr. \tag{1}
\]
As a quadratic in \(s\), its discriminant is \(Y^2=A_4r^4+B_2r^2+C_0\), with
\[
 A_4=-108\alpha^2D^2<0,\quad
 B_2=256\beta^2-72\alpha^2 D^2w^2+576\alpha T,\quad
 C_0=-12\alpha^2D^2w^4+192\alpha T w^2.
\]
If \(C_0(B_2^2-4A_4C_0)\ne0\), the map \(X=A_4r^2,\ Z=A_4rY\) gives the elliptic curve
\[
 Z^2=X(X^2+B_2X+A_4C_0)
\]
with rational 2-torsion at \((0,0)\), and with at most two \(r\)'s per \(X\). Every coefficient and relevant point height is polynomial in \(M\); take the height bound to be a fixed sufficiently large power of \(M\), satisfying the coefficient-dependent lower threshold in [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032). It gives \(L\) actual integers \(r\). If \(C_0=0\), separate \(r=0\); otherwise \(Y/r\in\mathbb Z\), and \((Y/r)^2-A_4r^2=B_2\) is an ordinary positive-definite binary norm, costing divisor-many. If \(B_2^2-4A_4C_0=0\), the quartic is \(A_4\) times a real square, forcing \(Y=0\) and at most two \(r\)'s. For each actual \(r\), the leading coefficient \(3\alpha(3r^2+w^2)\) of (1) as a quadratic in \(s\) is nonzero. Recovering \(a,b,k,k'\) from \(D,w,s,r\) costs a constant. This proves the claimed **globally summed** same-ratio offset.

For an exact score within one fixed non-diagonal ratio row there are at most three lifts: its score is a cubic in \(k\) with leading coefficient \(\alpha(a^3-b^3)\ne0\). The removed root \(x=c\) can instead be restored as a singleton at the end. If used as the start or end by itself, it has a simple binary divisor receiver; there is no need to assign a ratio to that root.

## 2. Arbitrary complex weights and the uniform eighth upper

Write \(F(\theta)=\sum_{x\in A}w_x e(P(x)\theta)\) excluding the singleton centre, \(U=|F|^2-\|w\|_2^2\), and \(U_r\) for its true ratio banks. Let \(d_r=\sum_{(x,y)\text{ in row }r}|w_xw_y|^2\). Weighted Cauchy gives \(|U|^2\le\sum_r \pi_r^{-1}|U_r|^2\) for \(\pi_r=\sqrt{d_r}/\sum_j\sqrt{d_j}\) on occupied banks. Separate the exact zero-frequency coefficient of the latter sum, bounded by \(3(\sum_r\sqrt{d_r})^2\). Its remaining Fourier polynomial \(G\) has by §1
\[
 \|G\|_2^2\ll L\sum_r d_r^2/\pi_r^2
 \le L\|w\|_2^4\bigl(\sum_r\sqrt{d_r}\bigr)^2 .
\]
This uses Cauchy over the actual lifts of each one nonzero frequency, not over all rows. Since the ordinary binary score difference has divisor-many representations, \(\|U\|_2^2\ll L\|w\|_2^4\). Multiply the initial pointwise bound by \(|U|^2\), integrate and use Cauchy on \(G\); solving the resulting quadratic inequality gives
\[
 \int |F|^8\ll L\left(\|w\|_2^8+
            \|w\|_2^4\bigl(\sum_r\sqrt{d_r}\bigr)^2\right). \tag{2}
\]
Minkowski also restores any centre root. Unweighted on a subset \(B\) this is \(T_8(B)\ll L|B|^4(1+|(B-c)/(B-c)|)\), with zeros omitted in the ratio set. Both the eigencurve and the weights permit any adaptively chosen real \(c\), uniformly.

## 3. Remove raw high-energy pieces simultaneously, before later original cuts

Fix \(\delta>0\), suppose \(T_8(A)\ge n^{5+\delta}\), and take \(0<\eta<2\delta/11\) with strict slack. Iteratively test the actual remaining set of size \(m\). If its raw ordinary additive energy exceeds \(m^{3-\eta}\), or if for **any** centre \(c\) the multiplicative energy of its nonzero \(B-c\) exceeds \(m^{3-\eta}\), apply [Reiher–Schoen, Theorem 1.1](https://arxiv.org/abs/2308.10245) in that abelian group with \(K\le m^\eta\). It extracts \(\gg m^{1-\eta/2}\) actual roots forming a piece with ordinary difference or translated ratio set \(\ll m^{4\eta}\) times its size. Apply the ordinary bank bound or (2) to that piece. Then delete it and repeat; the centre can change arbitrarily at each step. At a fixed dyadic remaining size \(N\), there are \(O(N^{\eta/2})\) disjoint pieces with total root cardinality at most \(O(N)\). Therefore their union has
\[
 \|F_{\rm peeled,\ dyad}\|_8
 \le L N^{\eta/2}\sum_{j}|B_j|^{5/8}
 \ll L N^{(5+11\eta/2)/8},
\]
using \(\sum_j |B_j|^{5/8}\le J^{3/8}(\sum_j|B_j|)^{5/8}\) with \(J=O(N^{\eta/2})\). Summing geometrically in the dyads gives a power-small eighth norm relative to \(T_8(A)^{1/8}\). Thus the final actual subset \(B\) retains \(T_8(B)\ge(1-o(1))T_8(A)\), and when measured at its **own** size it satisfies both \(E_+(B)\le |B|^{3-\eta}\) and \(E_\times((B-c)\setminus\{0\})\le |B|^{3-\eta}\) for every real \(c\). The removed center of a multiplicative test can be left behind; its one missing root has no effect on the polynomial BSG constants. Only disjoint extracted pieces are counted, not the number of possible adaptive centres. This does not make the raw set Sidon or imply a positive original raw-shift collision.
