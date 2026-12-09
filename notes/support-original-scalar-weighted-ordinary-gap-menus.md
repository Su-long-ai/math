# Weighted ordinary raw-gap menus on the original scalar circle

This prices a fixed physical two-slot mark in the cubic eighth moment, for each of its 28 pairs and their actual signs. It does not allow a different mask for each setting of the other six roots, nor does it close the unrestricted theorem.

Use \(e(v)=e^{2\pi i v}\), \(L=O_{\epsilon,f}(M^\epsilon)\) with arbitrarily small \(\epsilon>0\). For fixed integral \(P(X)=aX^3+bX^2+cX+d\), set \(z=3aX+b\), \(f(z)=z^3+\kappa z\), \(\kappa=3ac-b^2\). Then \(f(3aX+b)=27a^2P(X)+\text{constant}\), preserving the exact scalar \(4=4\) count. Also ordinary gaps are only multiplied by the fixed \(3a\). Work on a single monotone tail, with \(|z|\ll_f M\), all roots of one sign, \(f\) increasing and \(f(z)\) of that same sign. For initial roots in \([1,M]\), a fixed finite head can be removed at cost \(O_f(T^{7/8})\): fix the head and one position, integrate the remaining seven factors and apply Haar Hölder. This does not treat arbitrary masks on mixed-tail input.

## 1. Weighted fourth moment, both signs

Let \(a_{h,x}\) be arbitrary complex weights on a static set of actual ordered pairs \((x+h,x)\in A^2\), \(h\ne0\), and zero elsewhere. Write
\[
 K_h^\pm(\theta)=\sum_x a_{h,x}e(\theta[f(x+h)\pm f(x)]),\quad C^\pm=\sum_hK_h^\pm,\quad d_h=\sum_x|a_{h,x}|^2.
\]
For positive rows put \(W=\sum d_h^{2/3}\), \(D=\sum d_h^{1/3}\), \(B=\sum d_h\), \(H=\#\{h:d_h>0\}\). Then, for either sign,
\[
 \boxed{\int_{\mathbb T}|C^\pm|^4\ll L(BWD+W^3)\ll LHB^2.} \tag{1}
\]
Reversed global signs use conjugation, and the other opposite-sign order uses swapping of the two physical roots.

The arithmetic is a **single global** bounded-multiplicity statement: for each nonzero scalar \(\Delta\), the number of triples \((h,x,y)\) of the prescribed heights with
\[
 [f(x+h)\pm f(x)]-[f(y+h)\pm f(y)]=\Delta
\]
is at most \(L\), even with \(h\) varying. Set \(k=x-y\) and \(s=x+y+h\); then \(x=(s-h+k)/2\), \(y=(s-h-k)/2\). For the minus sign \(\Delta=3hks\): signed divisors name \(h,k,s\). For the plus sign
\[
 2\Delta=k[3(s^2+h^2)+k^2+4\kappa].
\]
Enumerate signed divisors \(k\mid 2\Delta\); then \(s^2+h^2\) is fixed. A negative or nonintegral value is impossible, zero has one possible pair, and a positive value has at most \(4\tau(s^2+h^2)\) signed two-square representations. All these integers have polynomial height. At zero frequency the only contribution within a true row is \(x=y\): in the minus case \(h\ne0\) and \(s\) is half the sum of four same-sign roots, while in the plus case the fixed-gap sum is strictly increasing. The same-\(h\) minus factor appears in [Maldague, arXiv:2612.07774v1, §5, (21)](https://arxiv.org/html/2612.07774v1#S5). We use the integer factor directly on one scalar circle, with a separate plus-sign norm identity, not her two-dimensional high-amplitude theorem.

On supported rows set \(\omega_h=d_h^{2/3}\). Cauchy gives
\[
 |C|^2\le W S_2,\qquad S_2=\sum_h|K_h|^2/\omega_h=D+V.
\]
By the nonzero-frequency multiplicity bound and Parseval,
\[
 \|V\|_2^2\le L\sum_h \omega_h^{-2}\sum_{x\ne y}|a_{h,x}a_{h,y}|^2\le LW.
\]
Also \(\|C\|_2^2\le LB\): a nonzero binary score difference is solved by a divisor for the ordinary gap, then a quadratic; a same-sign sum uses odd reflection of one root. No marked binary score is zero on the stated tail. On \(|C|^2\le 2WD\), bound the fourth moment by \(2WD\|C\|_2^2\); elsewhere \(S_2>2D\) and \(|C|^4\le4W^2|V|^2\). Finally \(W\le H^{1/3}B^{2/3}\), \(D\le H^{2/3}B^{1/3}\).

## 2. One original positive measure, with all 28 physical pairs

Let \(S(\theta)=\sum_{z\in A}e(\theta f(z))\) and \(T=\int |S|^8\). For any two positions with their original signs and a static nonzero-gap physical mask \(E\), take \(a_{h,x}\) to be the mask indicator. Its original **nonnegative** octet count \(T_E\) equals the scalar integral of the corresponding \(C\) times the six remaining \(S\) or \(\overline S\) factors. Hence
\[
 0\le T_E\ll \{L(BWD+W^3)\}^{1/4}T^{3/4}\ll (LHB^2)^{1/4}T^{3/4}. \tag{2}
\]
Weights in \([0,1]\), or absolute values of sums with complex weights of modulus at most 1, on this same mark are bounded by \(T_E\). This is not a claim that an existing signed witness survives for free.

Write \(m_h=\#\{x:x,x+h\in A\}\) and \(n=|A|\). For \(0<\eta<\min(\delta,1)\), mark \(h\ne0\) with \(m_h>n^{1-\eta}\). Because \(\sum_hm_h=n^2\), there are at most \(n^{1+\eta}\) marked signed gaps and at most \(n^2\) actual pairs, so, if \(T\ge n^{5+\delta}\),
\[
 T_E/T\ll L^{1/4}n^{-(\delta-\eta)/4}.
\]
This comparison treats \(M^{o(1)}\) as the customary loss, and gives a numerical \(n\)-power saving after absorbing it when \(M\le n^{O(1)}\) (or if the hypothesized excess includes the requisite \(M^\epsilon\) factor). An input with no such relation and only \(T\ge n^{5+\delta}\) does not automatically have that saving. The same bound times 28 applies by a union bound on the **unchanged original positive eight-root measure**: six same-sign pairs on each side and sixteen opposite-sign pairs. No independent labels or completion choices are inserted.

For completeness, exact \(h=0\) opposite-sign repeats cost \(n\int |S|^6\ll L n^2\sqrt T\), by the binary-score bound \(\int|S|^4\ll Ln^2\). Same-sign repeats use the two-slot factor \(\sum_xe(2\theta f(x))\), whose fourth moment is the same as that of \(S\), and cost at most \(L n^{1/2}T^{3/4}\). Thus with the same proviso all retained records can simultaneously have distinct physical roots and only gaps of actual multiplicity at most \(n^{1-\eta}\). The retained static pair universe then satisfies \(\sum_{h\ {\rm retained}}m_h^2\le n^{3-\eta}\). For a smaller previously weighted positive subfamily, compare its actual mass against the absolute deletion budget; this lemma gives no relative guarantee merely from positivity.

The diffuse case (about \(n^2\) different gaps each with one pair) is not excluded. The raw gap moment is not a cubic score moment, and the theorem does not assert a transfer to a native p-labelled phase.

**Regression.** [support_scalar_weighted_ordinary_gap_menus.py](../experiments/support_scalar_weighted_ordinary_gap_menus.py) tests exact signed decoding, complex weights and off-diagonal Fourier coefficients, plus the physical all-28 union on pure/nonpure octets.
