# Single native lags cannot concentrate in a short menu of quadratic twists

Unlike the [two-swap product-modulus supply](original-adjacent-native-lag-squarefree-supplier.md), this treats **one fixed** \(2+2\) lag on its own, with no obligation on a neighboring recut. Let \(T\) be the original cubic eighth moment, \(L=M^{o(1)}\). Split a scalar-equal octet into its two complementary \(2+2\) signed quartets, both read with oriented lag \(t\). Read any two of the four actual roots on one of those shores; write \(b\) for this ordered pair and \(h_b\) for its signed contribution. For each \(b\), prescribe a set \(S_b\) of allowed nonzero integer lags (all heights truncated polynomially) such that
\[
 \#\{(t,t')\in S_b\times S_{b'}:t-t'=h_b-h_{b'}\}
      \le L J^2\qquad(h_b\ne h_{b'}).                            \tag{1}
\]
The sets need not coincide. For example, allow at most \(J\) signed squarefree kernels of \(t\) **after deleting all prime factors of any nonzero polynomial-height integer \(D_b\) chosen after seeing the two roots**. For a fixed pair \(b,b'\) these become at most \(LJ\) ordinary signed kernels on each side. Given two such kernels \(d,e\) and the nonzero shift \(h=h_b-h_{b'}\), the equation \(d u^2-e v^2=h\) has at most \(L\) admissible integer pairs: rewrite it as \((du)^2-de\,v^2=dh\); in the split case factor, otherwise count ideal divisors of the nonzero norm and bounded-height unit multiples in a quadratic field as in [the neighboring-lag proof](original-adjacent-native-lag-squarefree-supplier.md). The zero lag costs \(T_4(A)^2\) separately.

The total mass \(W\) of true octets with lag in the menu of their own physical head pair satisfies
\[
                 W\ll L\left(n^2\,T^{1/2}
                             + n J^{1/2} T^{3/4}\right).             \tag{2}
\]
For \(T\ge n^{5+\delta}\) at polynomial ambient height, any such menu of size \(J\le n^{(1+\delta)/2-\epsilon}\) costs a power-small fraction of \(T\). If \(S_b\) is one *global* set, the first Cauchy step below can be avoided, giving the sharper absolute expression \(W\ll L(n^4+n^2 J\sqrt T)\).

To see this on the actual integer data, let \(u(s)\) count the two remaining signed roots on the first quartet, and let \(v(t)\) count full representations of the oriented lag on the opposite quartet. Then \(\|u\|_2^2=T_4(A)\ll Ln^2\) and \(\|v\|_2^2=T\). Define
\[
                  R_{t,s}=\sum_{b:\,t-s=h_b}{\bf1}_{S_b}(t).
\]
The desired original count is \(\langle v,Ru\rangle\). On the diagonal of \(RR^*\), the entries are at most \(\sum_h \#\{b:h_b=h\}^2=T_4(A)\), valid even for the exceptional centered two-score. Off the diagonal \(t-t'=d\ne0\), an entry is the number of pairs of source records \(b,b'\) with \(h_b-h_{b'}=d,\ t\in S_b,\ t'\in S_{b'}\). Write \(C(d)\) for the number of these physical head pairs with this difference before the menu. Each entry is at most \(C(d)\); by (1) the sum of these entries along that nonzero difference is at most \(L J^2 C(d)\). Parseval on the original pair scores gives \(\sum_d C(d)^2=T\), irrespective of the signs of the two source slots: the Fourier transform of the difference of the signed pair-scores is \(|F|^4\). Hence the Hilbert–Schmidt norm of the off-diagonal part is at most \(LJ\sqrt T\). We have \(\|R\|^2\le L(n^2+J\sqrt T)\), which with the two displayed true vector norms proves (2). With one global set \(S\), \(Ru={\bf1}_S v\) because both sides have the same \(2+2\) signed distribution, so \(W=\|Ru\|_2^2\).

Consequently, outside a power-small original stock, **each of the 18 native lags** has squarefree part \(>n^{(1+\delta)/2-\epsilon}\). Even after individually stripping any polynomial-height certificate available from two true roots of the same signed quartet, the same conclusion holds on the same physical records. Either complementary quartet may supply the two roots. In particular, for each original root \(z\) with \(f'(z)\ne0\), the actual single native modulus \(m=|\operatorname{sf}(t)|\) satisfies \(m/\gcd(m,f'(z))>n^{(1+\delta)/2-\epsilon}\). Exact integer critical roots belong to a finite list and cost \(Ln^5\) globally. If in addition \(m\,n^{(1+\delta)/2-\epsilon}\gg M\), every used raw leaf of this single native modulus has its true sixth bounded by \(L|E_r|^3\) via the [horizontal-level argument](original-adjacent-native-lag-squarefree-supplier.md). This last size condition is automatic in a correspondingly short ambient range, **not** for arbitrary \(M\asymp n^2\). On that critical range the large *split* modulus is the one for which the leaf bound is already guaranteed without this extra condition.

The bound has not shown the single-lag core to be a prime or to exceed \(n\), and it has not controlled the dense multi-label contribution of a true current \(t\).