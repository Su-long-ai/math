# True scalar eighth bound from the weighted ordinary gap alphabet

**Unrestricted fifth-power theorem OPEN.** A direct horizontal-square argument gives a scalar \(x_1=0\) estimate for one fixed cubic with sparse arbitrary coefficients. If the ordinary differences have small effective alphabet, this proves the fifth-power target on that actual set. It does not demand a common score modulus or replace a scalar slice by a two-dimensional integral.

The starting point is the centered horizontal slice calculation in [Maldague, arXiv:2612.07774v1, Proposition 5.1 proof, equations (19)–(21)](https://arxiv.org/pdf/2612.07774), whose stated Theorem 2 is two-dimensional with high threshold \(C\sqrt M\|b\|_4\). In particular that theorem by itself cannot bound the sparse scalar restriction: its high window may already be empty for our coefficient support. The argument below changes the physical estimate by an actual weighted horizontal Cauchy step **before** any averaging.

Let \(P(z)=a z^3+b z^2+c z+d\in\mathbb Z[z]\) be fixed, \(a\ne0\), and let \(u_x\) be arbitrary complex coefficients on a finite alphabet \(A\subset[1,M]\). Write
\[
 F(\theta)=\sum_{x\in A}u_x e(\theta P(x)),\quad
 B=\sum_x|u_x|^2,\quad
 \sigma_h=\sum_x|u_{x+h}u_x|^2,\quad
 \mathcal C=\sum_{h>0}\sqrt{\sigma_h}.
\]
Extend coefficients by zero, ignore \(\sigma_h=0\), and work on a fixed one-sign monotone tail in depressed coordinates. On a positive integer alphabet this only discards finitely many integer slots depending on \(P\); their E8 norm costs \(O_P(B^4)\) and can be restored by Minkowski. More generally the same treatment works with the two tails separately. Use \(L=M^{o(1)}\) for uniform divisor factors.

**Scalar bound.**
\[
               \int_{\mathbb T}|F|^8\ \ll_P\ L B^2(B+\mathcal C)^2.            \tag{1}
\]
For indicators with \(n=|A|\), \(d_h=|\{x:x,x+h\in A\}|\) and \(H=|\{h>0:d_h>0\}|\), this gives
\[
       E_8(A)\ll_P L n^2\left(n+\sum_{h>0}\sqrt{d_h}\right)^2
                 \ll_P L n^4(1+H).
\]
Hence an alphabet with \(H\le n^{1+o(1)}\) is paid, and more generally any hypothetical \(E_8(A)\ge n^{5+\delta}\) needs \(\sum\sqrt{d_h}\ge n^{3/2+\delta/2-o(1)}\). The bound is not enough on a generic broad ordinary gap alphabet of size \(n^2\).

## Exact weighted diagonal and scalar large-value inequality

For each positive \(h\) define the actual chord sum
\[
 D_h(\theta)=\sum_x u_{x+h}\overline{u_x}\,e(\theta(P(x+h)-P(x))).
\]
Then \(G:=|F|^2=B+2\Re\sum_h D_h\), an exact identity on the **scalar** circle. Apply Cauchy with positive weights \(q_h=\sqrt{\sigma_h}\), keeping each actual \(u_x\) unchanged:
\[
 (G-B)^2\le4\mathcal C\, S,\qquad S=\sum_h|D_h|^2/q_h .
\]
The diagonal of \(S\) is exactly \(\mathcal C\), because each map \(x\mapsto P(x+h)-P(x)\) is injective on the occupied tail. Equivalently, every real off-diagonal frequency in \(S_0=S-\mathcal C\) is nonzero and has factorization
\[
 (P(x+h)-P(x))-(P(y+h)-P(y))
           =h(x-y)\bigl(3a(x+y+h)+2b\bigr) .
\]
The factors are nonzero for \(h>0,\ x\ne y\) on the tail; any fixed nonzero value has \(L\) representations because its signed factors read \(h,x-y,x+y+h\) and then read \(x,y\). Orthogonality plus Cauchy in these *true integer frequency fibres* gives
\[
 \int|S_0|^2
  \ll L\sum_h q_h^{-2}\sum_{x\ne y}|u_{x+h}u_xu_{y+h}u_y|^2
  \le L\sum_h\sigma_h\le L B^2. 
\]
In particular the heavily used gap dyads cause no separate factor \(H\) in this centered upper.

On the scalar level set \(G\ge 8(B+\mathcal C)\), the displayed Cauchy inequality forces \(S\ge2\mathcal C\), hence \(S\le2S_0\) and \(G^4\ll\mathcal C^2 S_0^2\). This gives the high-band contribution \(O(L B^2\mathcal C^2)\). On its complement, \(G^4\ll(B+\mathcal C)^2 G^2\). The usual weighted binary-difference divisor bound gives \(\int G^2\ll L B^2\): the zero chord frequency is the true diagonal by injectivity of \(P\) on the same tail, and any fixed nonzero frequency has \(L\) ordered pairs by linear-factor extraction followed by a quadratic. This proves (1). If \(\mathcal C=0\) there is at most one nonzero coefficient and (1) is immediate.

There is no coupling to the literal native shallow \(H'\) test in this estimate. The new positive diagnostic is the centered horizontal energy \(S_0\) at the same scalar \(\theta\) on its high band; a wide alphabet can keep that high band empty even when other scalar directions carry mass. An additional argument would have to control this broad-alphabet branch without pretending its odd moments or prime-name distributions are small.
