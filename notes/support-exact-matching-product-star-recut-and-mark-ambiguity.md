# Exact matching-product menus on a same-carry recut, and an all-prime readout obstruction

This note uses the integer receiver in
[the original matching-product note](https://github.com/Su-long-ai/math/blob/4338d04b/notes/upstream-linear-defect-and-one-exact-matching-product.md).
All counts concern actual integer roots. Put $f(x)=x^3+\kappa x$ after the usual fixed affine normalization, $d(a,b)=f(a)-f(b)$, and let $L=M^{o(1)}$ denote an exact nonzero binary-score divisor bound. A bank is injective both on actual roots and on their $f$-scores modulo its inherited prime $p$. Where we use a signed bank this is separately stated. No spectral lower bound or arbitrary-input eighth-moment closure is asserted.

## 1. A genuinely integer menu after fixing the inherited prime

Write a real marked two-record atom as
\[
d(G_0)-d(W_0)=d(G_1)-d(W_1)=t_0\ne0,\qquad p\mid t_0,
\]
where each port is an ordered **actual** binary chord. Freeze the entire actual first quartet $G=(G_0,G_1)$ and $p$, and assume the two recut levels
\[
\Delta=d(G_0)-d(G_1)=d(W_0)-d(W_1)
\]
are nonzero. The modular equation $d(W_0)\equiv d(G_0)\pmod p$ has at most $n$ actual ordered chords in the score-injective bank: after fixing its first endpoint there is at most one second endpoint. Every such chord determines the **integer** $t_0$, then the integer $d(W_1)=d(G_1)-t_0$. If $W_1$ is an off-diagonal nonzero chord (as in the fully private sector), there are at most $L$ actual lifts. Thus **either** matching product on $W$ is on an actual integer menu of size at most $nL$. For instance the two opposite recuts on $W=(a,b,c,d)$ give $(a-b)(c-d)$ and $(a-c)(b-d)$. The menu bound did not use low product height or an assumed CRT lift.

The very same readout works on any two arms of two same-$t_0$ stars: fix the graph-only vertical recut (both graph centers and the two selected true shared arms), then read the two witnesses as above on the given inherited prime. Conversely, if the witness-only quartet is fixed, the exact center score difference reads its two graph centers with $L$ choices; a fixed graph arm and inherited $p$ read the corresponding first witness modulo $p$ and hence $t_0$ exactly upon choosing its free endpoint. A third actual graph arm then costs only $n$, and any **nonzero** remaining witness score has at most $L$ lifts. In these statements orientations of the individual chords are fixed (swapping them changes the signs, not the bound).

**Receiver scope.** The original one-matching-product receiver can absorb a size-$nL$ menu attached to the whole first quartet, with global bound $Ln^5$ in its original unweighted count. The menu here attaches to the first quartet **and** its inherited $p$. If $p\mid\Delta$ too, it has divisor-many choices from fixed nonzero $\Delta$, and the two conditions splice; this is the old same-native-row subcase, not its complement. In the distinct-native-row subcase, $p\nmid\Delta$; old divisors are read from $t_0$, which is only available after the witnesses. The per-prime inequality alone cannot sum the hidden mark or preserve the original weighted lower. The fixture below makes this read-order obstruction concrete.

## 2. A global unmarked payable interval criterion

Fix one opposite quartet at an actual nonzero signed cubic level $t$. On the opposite quartet, choose either pairing of its two positive endpoints against its two negative endpoints. Give each directed true gap $j,k$ its prescribed sign, so their corresponding score increments $s_1,s_2$ add to $t$. Suppose the first and second true root segments lie in fixed monotone intervals with derivative lower bounds $\mu_1,\mu_2>0$, respectively. If $s_1s_2\ge0$, then
\[
\mu_1|j|+\mu_2|k|\le |t|,\qquad
|jk|\le \frac{t^2}{4\mu_1\mu_2}.
\]
Consequently this sector pays globally by the original receiver whenever the right side is $O(n)$. If an **actual supplied** modulus $D$ and single residue modulo $D$ are known from the full first quartet, the same holds when the right side is $O(Dn)$. For balanced positive macro endpoints of order $M$, the former test is $|t|\ll M^2\sqrt n$; $D\asymp n$ enlarges it only if the **product residue itself** has actually been supplied. In particular, a score congruence modulo $p$ is not a substitute. The pairing is one of two choices, so a union costs only a fixed factor.

A second criterion allows cancellation: if $|j|\le H$, and on its interval the upper derivative bound is $\Lambda$, while the other segment has derivative lower bound $\mu>0$, then
\[
|jk|\le H(|t|+\Lambda H)/\mu .
\]
This follows from $\mu|k|\le |s_2|\le |t|+|s_1|$. Again right side $O(n)$, or $O(Dn)$ with a genuinely supplied product residue, is enough. Zero differences may be treated separately by the original root coincidences. These tests leave long opposite-directed signed increments even at small $t$.

## 3. Both matchings genuinely nonresonant, but the inherited prime is not a bounded menu of a fixed first quartet

In pure cubes let the first quartet be the fixed
\[
G=((81,54),(72,10)),\qquad \Delta=1729.
\]
For every integer $r\ge2$, put
\[
(a,b,c,d)=(9r^4,9r^4-3r,9r^3-1,12).
\]
The identity $a^3-b^3-c^3=1$ gives the same exact recut $d(a,b)-d(c,d)=1729$. The old matched level on both rows is the same nonzero integer
\[
t_0=373976-(9r^3-1)^3.
\]
For every good inert prime $p\equiv2\bmod3$ in $[2P,4P]$, the congruence $t_0\equiv0\pmod p$ has a unique $r\bmod p$ by two cube inversions. Choose its representative in $[2,p+1]$.

One finite set of excluded primes suffices for all signed raw clashes, and thus for signed cubic-score clashes as well (the cube map is bijective at these primes). To see this, $F(R)=(9R^3-1)^3-373976$ is irreducible over $\mathbf Q$. Indeed $c_0^3=373976$ is irreducible, and the norm of $(1+c_0)/9$ is $513=27\cdot 19$, not a rational cube, so $R^3=(1+c_0)/9$ is irreducible over $\mathbf Q(c_0)$. Thus $F$ of degree 9 shares no factor with any nonzero raw signed equality or raw zero polynomial (these have degree at most 4). Their finitely many nonzero resultants exclude all such clashes, including the exact integer clashes on the selected witnesses; also exclude primes dividing $1729$. Both recut products on the witnesses,
\[
q_1=3r(9r^3-13),\qquad
q_2=(9r^4-9r^3+1)(9r^4-3r-12),
\]
are positive and strictly increasing for integer $r\ge2$. Neither belongs to the exceptional receiver norm branch for all sufficiently large $r$: with its own directed gaps $(j,k)$, that branch tests $N=4\Delta-(j-k)(j^2+jk+k^2)=0$, while the leading terms of $N$ are respectively $729r^9$ and $2187r^{11}$. Any fixed range of $r$ is excluded by finitely many additional primes dividing its nonzero $t_0$.

A true $r\le4P+1$ can be marked by only $O(1)$ primes of this bank since $0<|t_0|\ll P^9$. The prime number theorem in the progression $2\pmod 3$ thus gives \(\gg P/\log P\) true witness quartets and that many different products **on each matching**, all attached to the same fixed first exact quartet. To realize a common physical root set, use the union of all roots and $[1,P]$, which has $n\asymp P$, height $M\ll P^4$. For each marked $p\ge2P$ take its eight specified roots and the filler interval after deleting signed residue aliases; this is a score- and raw-injective bank of size \(\asymp n\) at that prime. We make no demand that this constructed collection be the output of any earlier spectral extraction.

This is a lower obstruction to reading the inherited prime (or either exact product) in divisor-many ways from the first quartet. It **does not refute an $O(nL)$ all-prime menu**, is not a construction at the critical height $M\asymp n^2$, and is not a positive weighted excess. The actual residual is to buy such a globally priced integer menu, or a genuine large enough modulus with a short enough product interval, from the original excess after reading-order and weight transfer.

## 4. Small ordinary-defect interval on at least one original matching, including cancellation

For a true opposed quartet write \(t=f(x)+f(w)-f(y)-f(z)\), \(h=x+w-y-z\), \(u=x-y\), and \(v=x-z\). Use \(w-h\) only as a formal argument for the identity (it need not belong to the physical root set). The equal ordinary sums now give
\[
t-\big[f(w)-f(w-h)\big]=3(y+z)uv.
\]
The two physical signed matching products themselves are \(u(u-h)\) and \(v(v-h)\). When \(|y+z|>0\), put
\[
B=\frac{|t-f(w)+f(w-h)|}{3|y+z|}.
\]
Since \(\min(|u|,|v|)\le\sqrt{|uv|}\), at least one of the two original matchings has product bounded in absolute value by \(B+|h|\sqrt B\). This estimate does not need a sign or derivative condition.

On positive macro windows with \(|y+z|\gg M\), \(w\) and \(w-h\) of size \(O(M)\), we have \(B\ll |t|/M+M|h|\). For example, with \(|h|\ll n,\ |t|\ll M^2 n,\ n\le M\), at least one product lies in an interval of length \(O(Mn)\). An **actually supplied** product residue modulo \(D\asymp M\) on that matching would therefore suffice for the \(O(n)\) menu (the generic height-\(M^2\) threshold is \(M^2/n\)). There is no conclusion that the old carry prime marks a product, or that two independent prime residues have already been supplied. One may split by which of the two matchings is shorter; this is a fixed factor only if the appropriate product residue really is available on that case.

If the first quartet predicts an actual endpoint window \(w\in[W-R,W+R]\), the derivative of \(f(w)-f(w-h)\) with respect to \(w\) is \(3h(2w-h)\). In the same macro range replace the bound for \(B\) by
\[
 B\ll \frac{|t-f(W)+f(W-h)|}{M}+|h|R.
\]
This supplies a combined height/modulus sufficient test when the right side, plus \(|h|\) times its square root, is \(O(Dn)\). The center and window must be real and supplied in the needed reading order. Merely knowing the ordinary defect is small does not supply them.

Executable exact regression: [paired carry, signed prime privacy, two nonresonant products and the interval identity](../experiments/support-exact-matching-product-star-recut.mjs).
