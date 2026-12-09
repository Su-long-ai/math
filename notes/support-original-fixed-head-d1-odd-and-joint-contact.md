# A true first-gap odd packet on the fixed-head signed cut; two explicit combined-word contacts

**Unrestricted eighth moment OPEN.** This applies the [one-dimensional square sieve](https://github.com/Su-long-ai/math/blob/11ffd863/checkpoints/original-projective-square-sieve-odd-numerator-packets.md) to a different *literal* gap, on the same signed \(C\)-cut as the old multiplier. Unlike switching to the separate \(G\)-cut for \(H'\), both forecasts may depend on the actual pair of selected raw heads \(a,b\). This forces odd support of that gap outside their separately supplied vocabularies. We identify the two exact remaining joint contacts at which an odd prime need not survive in the desired \(H'/I\). A uniform finite-field relative bound is available on this head-fixed chart, but its two-prime tensor does **not** close the global combined squareclass sieve.

## 1. The actual first-gap square sieve, including imbalanced physical groups

Use \(f(x)=x^3+\kappa x\) with fixed \(\kappa\), \(n=|\mathcal A|\), \(M\le n^{O(1)}\), \(L=M^{o(1)}\) and \(T=E_8(f,\mathcal A)\). In the genuine signed cut write
\[
 E=(a,y,A,Z),\quad F=(b,v,B,V),\qquad
 C=f(a)-f(y)-f(A)+f(Z)=f(b)-f(v)-f(B)+f(V).
\]
Here \(A,B\) denote individual actual roots. The original lag quartet is \((a,b,y,v)\), its partner \((A,B,Z,V)\), and the common signed lag is generally **not** fixed on a \(C\)-group. Set
\[
 l=a-A,\quad m=y-Z,\quad l_F=b-B,\quad m_F=v-V,\qquad
 D_1=l-l_F,\quad D_2=m-m_F.
\]
Fix both first heads in each group \(g=(C,a,b)\). For each physical row \(E\) (respectively \(F\)) let \(\alpha_E,\beta_F\) be separately forecast nonzero rationals of fixed polynomial height. They may depend on \(C,a,b\). Then
\[
 \#\{(E,F):D_1\ne0,\ D_1/(\alpha_E\beta_F)\in\mathbb Q^{\times2}\}
    \ll L\bigl(n^{5/2}\sqrt T+n^5\bigr).                 \tag{1}
\]
This is an untagged full compatible-roster bound and hence applies to any subsequent positive submask. An already attached prime name may be counted with the usual nonzero-lag divisor factor if it was **not** secretly an input to the forecasts; the statement does not let either forecast see an unseen edge-dependent lag prime.

Indeed, at fixed \(C,a,l\), the true \(A=a-l\) is known and the residual signed cubic difference \(f(y)-f(Z)\) is known. A nonzero difference gives only divisor-many choices. For zero difference, excluding the repeated raw root, the equation \(y^2+yZ+Z^2+\kappa=0\) gives \(O_f(1)\) pairs. This is a true integer multiplicity bound for one coordinate \(l\), and similarly for \(l_F\) (not merely a finite-field injection assertion).

Let \(U,V\) be the exact sizes of the full two rosters in a group. For auxiliary odd primes \(q\sim Q\), write \(P_0\asymp Q/\log Q\), and evaluate \(\chi_q(D_1\alpha_E\beta_F)\) on all edges, with 0 when a unary forecast is not a \(q\)-unit. Such a sign on a counted square is \(+1\) at all but \(O(\log M/\log Q)\) primes, and is otherwise zero. First extend the nonnegative square of the sum of signs to the complete rosters, then expand it. The diagonal cost is \(T/P_0\). For distinct \(q,q'\), put \(d=qq'\); the signed kernel is the primitive Paley CRT convolution on \(\chi_d(l-l_F)\), of norm \(\sqrt d\). 

Balance **before** grouping: multiply the source unary sign vector by \(\sqrt{V/U}\), target by \(\sqrt{U/V}\), which changes no physical edge. After folding at \(l\bmod d\), the source's same-integer-\(l\) pairs contribute at most \(LV\) at each \(d\), by the exact multiplicity; similarly the target contributes \(LU\). Over all \((C,a,b)\), \(\sum_g V,\sum_g U\le n\sum_C U_C\le n^5\), where \(U_C\) is the total true \(C\)-roster. For different \(l\)'s a fold requires \(d\mid l-l'\ne0\), hence \(L\) named auxiliary prime pairs per actual pair; the sum before division by \(P_0^2\) is at most
\[
 L\sum_g(V/U)U^2=L\sum_g UV\le LT
\]
(and the exact same bound on the other shore). One Cauchy over \(g,q,q'\) now gives (up to \(L\)) \(T/Q+Q n^5\); choose \(Q=\sqrt T/n^{5/2}\). If that is at most a fixed log power, the trivial \(T\) suffices. This proves (1), including genuinely imbalanced rosters.

For a nonzero polynomial-height unary vocabulary from each shore (which may likewise depend on \(a,b,C\)), let \(K\) be a threshold for the product of primes outside them having odd valuation in \(D_1\). If that product is \(\le K\), it is one of \(O(K)\) squarefree integers. The old supported portion has at most \(L\) factor-menu choices split between the shores. Apply (1) to those choices, including the two real signs. On any \(T\ge n^{5+\delta}\), the set where this fresh odd product is at most \(n^{\delta/2-\epsilon}\) is power-small relative to \(T\). Vocabularies can include the separately read data below. This is odd support of **\(D_1\) on the original common \(C\)**, not of the entire combined word.

## 2. Which of these primes survives in the combined word

In the raw lag-chart notation put \(\ell=a-b,\ e=y-v,\ r_1=A-B,\ s_1=Z-V\), and
\[
 G=f(a)-f(b)-f(A)+f(B),\quad N=\ell e-r_1s_1,\quad
 H'=\frac{GN}{D_1D_2}.
\]
Use the old signed gaps \(j=a-y,\ r=A-Z,\ k=b-v,\ s=B-V\), \(D=jk-rs\) and \(I=C(j-r)ks(k-s)D\). Then for the sought quadratic representative \(J=H'/I\) the identities at any \(q\mid D_1\) are
\[
       G\equiv G_0=3l(a-b)(a+b-l),\qquad
       N=\ell D_2+eD_1-D_1D_2 .                       \tag{2}
\]
The first congruence uses \(B\equiv b-l\), and \(\kappa\) cancels. Both \(G_0\) and the nonmixed factors of \(I\) are early in the two-head grouping. If \(a=b\), \(l=0\), or \(A=-b\) holds exactly on the integer octet, there is a direct or reflected root cancellation and the six-slot choice costs at most \(Ln^5\); otherwise include these nonzero factors in the early vocabularies. Thus for any fresh odd prime of \(D_1\) away from the chosen unary primes, if
\[
        v_q(D_1)>v_q(D_2)\quad\hbox{and}\quad q\nmid D,       \tag{3}
\]
(2) gives \(v_q(N)=v_q(D_2)\) and hence \(v_q(J)=-v_q(D_1)\) is odd. The two genuinely remaining simultaneous contacts are
\[
          q\mid D,\qquad\text{or}\qquad v_q(D_2)\ge v_q(D_1)>0.        \tag{4}
\]
These are not asserted equivalent to cancellation in \(J\); (4) records precisely why the branch argument cannot on its own force survival. A single clean first-axis pole is enough, whereas equal-depth or dominant second-axis contacts cannot be discarded for free.

There is a useful exact incidence on (4). With full actual \(E\) and the head \(b\) known, \(B_0=b-l\) is known; at any such \(q\) the first contact reads \(B=B_0\bmod q\), and the true remaining residues satisfy
\[
                      f(v)-f(V)= f(b)-f(B_0)-C .
\]
The right side is nonzero after the early unit cut. Its exact-zero exceptional real stock costs \(Ln^4\) after the preceding cancellations: choose \(a,b,A\) (at most \(n^3\)), then \(C\) is known and \(f(y)-f(Z)=G_0\ne0\) fixes the source up to \(L\); the target roster at fixed real \(b,C\) costs \(Ln\). Exclude its nonzero numerical value from the vocabulary. The finite-field plane cubic with nonzero right side is geometrically integral: reducibility would give an affine line after excluding the infinity line; comparing the highest, quadratic and constant terms on a line \(V=\omega v+\xi\) forces \(\omega^3=1,\xi=0\), and zero right side. It contains no linear component.

On the \(D=0\) alternative, \(j(b-v)-r(B_0-V)=0\) is a nonzero affine linear equation, of intersection size at most three. Require \(j,r\) to be units, as allowed by true unary vocabularies. On the \(D_2=0\) alternative, \(v-V=m\), and the cubic collapses to a quadratic of nonzero leading coefficient (if \(m=0\), there is no solution). Thus each specified \(q\) has at most five possible target triple residues \((B,v,V)\) in the bad-contact union. A genuinely supplied squarefree contact modulus \(Q\) gets only \(5^{\omega(Q)}\) CRT residues. **The modulus is not supplied by these five roots.** Reading \(B\) would name its divisors by \(Q\mid |D_1|\), but would reveal a sixth actual root in this configuration. The odd support in §1 can be much smaller than the modulus needed for a raw inverse.

## 3. Uniform single-prime relative bound and the two-prime obstruction

Over an auxiliary \(q>3\) fix the heads \(a,b,C\) with \(a-b\ne0,\ C\ne0\). Complete the two literal true affine score surfaces; the target is \(f(b)-f(B)-f(v)+f(V)=C\) in the three raw variables. It is geometrically integral since its top homogeneous ternary cubic is geometrically integral. In the combined matrix \(K_q(E,F)=\chi_q(J(E,F))\), take zero on all original undefined or zero raw-word factors, including the mixed factors, and zero on the unary rows excluded above (including \(f(b)-f(B_0)-C=0\)). Then
\[
                                \|K_q\|_{\ell^2\to\ell^2}\ll q^{7/4}.        \tag{5}
\]
On the divisor \(B=B_0\), the \(E\)-word has valuation \(-1\) and every other factor is a unit generically, by (2) and geometrical integrality of the plane cubic. This divisor is generically reduced: a derivative of the displayed plane cubic in \(v,V\) is nonzero. On the same divisor the \(E'\)-word is a unit generically except if \(A'=A\), or \(f(a)-f(A')=f(b)-f(B_0)\). The target-dependent factors \(D'\), \(D'_2\), \(N'\) and its remaining denominator factors are nonzero linear functions on this irreducible cubic, and all other factors are units. In particular \(N'\) has the nonzero \(v\)-coefficient \(-(a-b)\), and the \(E'\)-source fixed gaps have been kept on the open. The exceptional alternatives give at most four values of \(A'\); for each, there are \(O(q)\) source rows on the complete source score surface.

For any other \(E'\), the quadratic double cover of the target surface by \(w^2=J_E J_{E'}\) is geometrically integral: its function has an odd valuation along the above divisor. Both base and degree-bounded cover have \(q^2+O(q^{3/2})\) points by [Lang–Weil](https://doi.org/10.2307/2372655), with deleted pole/zero divisors costing \(O(q)\). Thus the off-exception Gram entry is \(O(q^{3/2})\); the \(O(q)\) exceptional source partners use \(O(q^2)\). The \(TT^*\) row sum is \(O(q^{7/2})\), proving (5). This is strictly a single-prime complete operator statement.

In an actual two-prime sieve the folded kernel is the tensor \(K_q\otimes K_{q'}\), **not** a single \(K_Q\). Its current bound is \(Q^{7/2}\), and even after the valid roster balancing of §1 the present fold budget is \(n^5+T/Q^2\) (up to \(L\)). The off-diagonal term \(TQ^{3/2}\) is not small. No joint global squareclass estimate for \(H'/I\), and no native \(p\)-signed lower, follow from (5).

[Exact regression](https://github.com/Su-long-ai/math/blob/84276641297d3ebe76aa3e3fec06ccfb9bf34bae/experiments/support_original_fixed_head_d1_odd_and_joint_contact.js) uses the 124 true rows over \(C=1449\), across 784 actual head groups, checking the complete balanced Paley square identity \(123072=118552+4520\) and 497 actual square hits. A pair of actual octets on those levels gives raw \((a,b)=(1,2)\), own lags \(506,658\), and canonical finite-field auxiliary divisor \(B_0=5\bmod53\), with 43 noncontact points on its private fibre and two simultaneous-contact points. The test prime here is auxiliary, not a fabricated original \(p\mid t\) mark.
