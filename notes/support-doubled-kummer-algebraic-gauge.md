# A globally polynomial gauge for the actual primitive doubled-Kummer phase

This is a companion to the [primitive full-R1 paired calibration lower](https://github.com/Su-long-ai/math/blob/cd6d8e3f2f0ef406e17774da932b161bb12e921a/notes/support-cm-translation-gauge-nonprincipal-bank.md). Keep the same genuine early outer levels \((s,Q)\), nonnegative physical four-root weights, actual \(K_{t_1}\) additive phase, and original complementary/long-positive supply. The change is **only on the signed Mellin side**: use the doubled abscissa \(D(t_1)=x([2]T_1)\) as a third calibration, not a replacement for the positive construction's independent \(t_2\) or its R2 packet. The signed inputs now require **no arbitrary residue color, no long-cycle gauge, and no dependence on the current R label except evaluation of its character**.

## 1. An identity over the integer polynomial ring

In the ordinary chart write \(t=t_1, X=N_E/s,Y=N_F/s\). Define
$$
\begin{gathered}
 q_0=(X-Y)^2,\quad c=(XY+1)^2,\quad
 b=(t^2+1)^2,\quad d=4t(t^2-1),\quad C=b-dt,\\
 P=F_{X,Y}(t),\quad H_Z=F_{Z,Z}(t)=(Z^2+1)^2-4tZ(Z^2-1),\\
 B^\diamond=d^2F_{X,Y}(b/d)
    =q_0b^2-2(X+Y)(XY-1)bd+cd^2 .
\end{gathered}
$$
The last polynomial is also defined when \(d=0\), though such primes will not be in the signed bank. If \(L_0=bq_0+4(1-t^2)c\), then exactly
$$
 H_XH_Y=q_0L_0+P\big(P-2q_0(1+t^2)\big),\qquad
 B^\diamond=C L_0+4(t^2-1)bP.
$$
For example, put \(u=XY,v=X+Y\) and \(g=2tv(u-1)\). Direct expansion gives
$$
 H_XH_Y=(c+q_0)^2-2g(c-q_0)+16t^2u(c-q_0-4u).
$$
Use \(g=c+t^2q_0-P\) and \(g^2=4t^2(q_0+4u)(c-4u)\) to obtain the first identity. The second follows by inserting the same \(g\) into \(B^\diamond\). Therefore the following square-remainder is **global**, not just a residue calculation:
$$
 C H_XH_Y B^\diamond
 =\big((X-Y) B^\diamond\big)^2
   +P B^\diamond\big[C P-q_0(2C(1+t^2)+4(t^2-1)b)\big].       \tag{8}
$$

Define the actual integer \(\mathcal K^\diamond=s^4B^\diamond\) by homogeneous expansion at \(X=N_E/s,Y=N_F/s\). Put
$$
 G_s(N)=N^2(N^2-s^2)^2\big[(N^2+s^2)^2-4tsN(N^2-s^2)\big],
 \qquad
 \mathcal J=s^2 C\,\mathcal K^\diamond G_s(N_E)G_s(N_F).
$$
For \(p\nmid s\), all powers of s used to homogenize the character are squares. Thus \(\chi_p(\mathcal J)\) is the literal doubled-numerator quadratic character times the two explicit unilateral character gauges and the known scalar \(\chi_p(C)\). If \(p\mid s\) it is automatically zero. The squared parts of \(G_s\) remove \(X,Y\in\{0,\pm1\}\). At any branch \(p\mid K_t=s^4P\), (8) gives \(\chi_p(\mathcal J)\in\{0,+1\}\); at an abscissa loop \(X=Y\bmod p\), \(H_X=0\) on this very branch, so its contribution is zero. This is an equality for the same original pair, without a color screen selecting or discarding a quadratic sign.

## 2. The original long packet supplies live doubled values

Use the existing optional long-order gate for the translating point \(T\) (order \(>n^\lambda\)); in particular \(t,D(t)\) are both finite non-torsion abscissae and distinct at every sufficiently large live p. A normal marked R1 edge at p supplies \(t=x(A+B)\) after possible sign changes to the two source points, with other root \(V=x(A-B)\). This is the ordinary two-distinct-root chart of the original source. If \(\mathcal K^\diamond=0\bmod p\), then \(D(t)=V\), since \(D(t)\ne t\). It follows that \(2(A+B)=\pm(A-B)\), so \(X=x([3]B)\) or \(Y=x([3]A)\) modulo p. No congruence was used on the independent positive-stage \(t_2\) to get this criterion.

The tripling map on abscissae is a fixed degree-nine rational function over \(\mathbb Q\) (and over good characteristic): it is the abscissa of \(P+[2]P\) and does not depend on which quadratic twist is used. Equivalently it is the usual division-polynomial map on \(\mathbb P^1\), with no base points in the good characteristics. One can phrase equality to a finite abscissa by clearing its fixed numerator/denominator. Exact \(X=D_3(Y)\) or \(Y=D_3(X)\) pays only \(\ll LW\) on the early square by the exact fixed-\((s,N)\) receiver. A pole is not equal to a finite abscissa. For every other original pair the numerator of each of these differences is nonzero of polynomial height. Consequently it attaches \(O(1)\) possible bad p in the R1 bank, all \(p\ge n^\epsilon\). In the **original reciprocal selection before drawing the two calibrations**, discarding any R1 containing one of these bad p costs \(O(n^{-\epsilon+o(1)})\) of the candidate reciprocal mass per pair. This deletion is after the true sign co-binning Cauchy lower, while the ambient pair upper is still available; one must not run new Cauchy on the pair-dependent cut. The amount \(\gg B\) and the already genuine \((s,Q)\) upper-normalization are maintained by the same joint calibration selection. The old independent \(t_2\), both complementary Q branches, and the R2 mark are all kept.

Hence on a true \(\gg B\) positive marked weight of old pairs, \(\chi_p(\mathcal J)=+1\) at every p in its actual named R1. All unmarked full-branch edges contribute a nonnegative product sign, including automatically zero loops.

## 3. Both-primitive lower at the whole actual long conductor

Use the R1 windows and notation of Section 5 of the linked work, in particular \(R\le n^\rho\) and \(\beta<1+\delta-\rho+\epsilon/4\). Apply exactly
$$
 \chi_R(\mathcal J)\prod_{p\mid R}\left({\bf1}_{p\mid K_{t_1}}-\frac1p\right)
 =\frac1R\sum_{\substack{\xi\bmod R\\(\xi,R)=1}}
      \chi_R(\mathcal J)e_R(\xi K_{t_1})
$$
to the full original positive squares in \((s,Q)\). The full-branch term is \(\gg B\), without any new edge mask or any input gauge choice. For the subtracted proper \(D\mid R\) terms, the local matrices at \(p\mid D\) have norm \(\le2\) by the true loop-free translate graph: after zeroing torsion, the nonzero \(F_t\) incidence matrix has at most two ordinary possible neighbors, and the branch weight is still zero on all loops. At \(p\mid R/D\), the operator is the \(\chi_p(F_{X,Y}(D(t)))\) quadratic Gram of the linked work, times bounded unilateral factors and the known unit scalar; its norm is \(O(p^{3/4})\). Its hypotheses hold because \([2]T\) is non-torsion. CRT tensoring on separate primes and the coefficient \(D/R\) bound each proper term by \(O_k((R/D)^{-1/4}\|m_{i,R}\|_2^2)\). The prior exact folded-pair budget is unchanged, giving \(o(B)\). Neither matrices at the same prime nor independent source/target resampling are multiplied in this argument.

One common integer \(\xi\) gives a nonprincipal real bank correlation \(\gg B\), by the same polynomial-interval averaging, retaining only \((\xi,R)=1\). In particular all signed factors can now be written for **the same fixed integer polynomials across the bank**:
$$
 \Re\sum_{\substack{R\in\mathcal R\\(\xi,R)=1}}
     \sum_{i=(s,Q)}\sum_{E,F}w_Ew_F\,
                  e_R(\xi K_{t_1}(E,F))\chi_R(\mathcal J(E,F))\gg B .
$$
This is a different signed family from the literal \(K_{t_2}\) Mellin lower, with both-primitive normalization and no prime-dependent row colors or gauges. The doubled transform costs no new per-record name and no new target-character sign selection. It does **not** supply an upper on this mixed bank or a power saving beyond the natural complete local branch count.

[Regression](https://github.com/Su-long-ai/math/blob/7f5e3074dfd8b8ea1e1291ffa275c12ed98cf822/experiments/support-doubled-kummer-algebraic-gauge.js): 21,945 exact integer polynomial identities, 27,808 distinct ordinary native edges (912 tripling zeros), 456 automatically zero loop aliases, and 963 genuine eight-private-root Mahler branches with the **homogeneous integer** signed polynomial. Both quadratic twists and independent signs of the known scalar are covered. The asymptotic attachment and tensor budgets are not inferred from these fixtures.
