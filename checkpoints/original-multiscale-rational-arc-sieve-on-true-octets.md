# A multiscale modular determinant, and simultaneous arc tests on genuine cubic octets

**Proved: a multiscale exclusion on the original stock, and a power exclusion on a near-sixth core. The unrestricted fifth-power theorem remains OPEN.** This uses real integer columns with a divisibility certificate. The primes are selected in a range of **new small scales**; one cannot replace them by an arbitrary old balanced prime, and the tests are linear on the scores, not the two nonlinear secant parameters.

Throughout, fix a degree-three \(f\in\mathbb Z[X]\), \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(F(t)=\sum_{x\in A}e(tf(x))\), \(e(t)=\exp(2\pi it)\), and \(T=\int |F|^8\). An octet is ordered with signs \(c=(1,1,1,1,-1,-1,-1,-1)\), and always satisfies the **exact** equation \(\sum c_j f(x_j)=0\). Write \(\mathbb P_8\) for the uniform probability on these \(T\) genuine octets and \(\|\cdot\|\) for distance to the nearest integer. The integer \(h\ge1\) is fixed; \(h=3\) is one intended application.

## 1. Statements

Let \(0<\beta<h\). At a prime \(p\) put \(q=p^h\) and define
\[
 W_p(A)=\max_{\substack{a\in(\mathbb Z/q)^8\\a\notin(\mathbb Z/q)c}}
       \ \sup_{b\in\mathbb T}\ \mathbb P_8
   \left(\left\|q^{-1}\sum_j a_jf(x_j)-b\right\|\le p^{-\beta}\right).
\]
Both the row and the offset may be picked **after** \(p\) and \(A\), but not separately for each octet. Nonunit coefficients, even rows proportional to the conservation row mod \(p^{h-1}\) but not mod \(p^h\), are included.

1. **Original stock.** Suppose \(n\ge M^\kappa\) for some fixed \(\kappa>0\), and \(T\ge n^5\). For any given \(\zeta>0\) and starting exponent \(\alpha_0>0\) there is a **fixed finite** list of scales
   \[
     P_i=M^{\alpha_i},\qquad \alpha_i=2^{-i}\alpha_0,\quad 0\le i<s,
   \]
   such that on at least one scale the mean of \(W_p(A)\) over \(p\in[P_i,2P_i]\) is at most \(\zeta\) for large \(M\). In fact one may choose this scale with all but \(O_{\kappa,h,\beta,\zeta,\alpha_0}(1)\) primes satisfying \(W_p(A)\le\zeta\). No factor \(n^6/T\) is lost. By allowing \(s\) to increase slowly, one may instead find such a scale with mean \(o(1)\), without asserting it stays above any specified fixed power of \(M\).
2. **Near-sixth core.** Suppose \(n\ge M^\kappa\) and \(|4 f(A)|\le M^{o(1)} n^2\) with \(4 f(A)\) the actual four-fold sumset. There are a fixed finite list as above and \(\sigma>0\), depending only on \(\kappa,h,\beta,\alpha_0\), such that on some scale
   \[
                        W_p(A)\le p^{-\sigma}
   \]
   except at a bounded number of primes. In particular if the initial unrestricted moment is \(n^{6-o(1)}\), this applies to a **single subset** \(X\subset A\) of \(n^{1-o(1)}\) actual roots carrying \(n^{6-o(1)}\) actual octets, by the [moment-ratio extraction](original-cubic-image-fourth-and-global-eighth-saving.md#3-an-inverse-inequality-at-the-true-moment-ratio). Here and below the chosen core is the same throughout the list. This need not be a fixed fraction of the initial stock.

The first statement is a fixed-accuracy obstruction, **not** a uniform power saving for every \(A\). The tests also apply to any preassigned finite menu by a union bound; in the second statement, a menu of \(p^{o(1)}\) rows and offsets is harmless. They do not say that a central signed winner has disappeared.

## 2. A scalar lemma, independently of any score relation

Let \(\nu\) be any probability on the integers \([-M^B,M^B]\) with \(\|\nu\|_\infty\le M^{-\theta}\) for fixed \(B,\theta>0\). Define
\[
 V_p(\nu,\gamma)=\max_{0\ne a\bmod p^h}\sup_{b\in\mathbb T}
       \nu\{y:\|a y/p^h-b\|\le p^{-\gamma}\}
\]
for a fixed \(0<\gamma<h\). On a list of scales as in §1 the following hold:

* For every fixed \(0<c<1\), some scale has \(V_p<c\) except at a bounded number of primes.
* If \(\nu\) is uniform on \(Y\), \(|Y-Y|\le M^{o(1)}|Y|\), some scale has \(V_p<p^{-\tau}\) except at a bounded number of primes, for fixed \(\tau>0\).
* The following version does not need small doubling. If at every scale there are at least \(k_i=\lceil(B+1)/\alpha_i\rceil\) primes for which **all of \(Y\)**, \(|Y|\ge M^\theta\), can be covered using at most \(p^\tau\) such arcs (each arc may use its own nonzero multiplier), this is impossible for suitably fixed \(s,\tau\).

The constants and list length in these assertions may depend on the fixed input parameters. Take \(M\) sufficiently large so that dyads do not overlap.

### 2.1. Common table and the determinant

Here is the obstruction on a fixed collection \(I\) of scales. At each \(i\in I\) choose \(k_i\) distinct primes in that dyad. Suppose there is a **common** \(Z\subset[-O(M^B),O(M^B)]\cap\mathbb Z\) of size at least \(M^{\theta/2}\), and each chosen prime has one nonzero multiplier and one interval of radius \(C p^{-\gamma}\) containing its multiplied image of \(Z\) on the circle. All constants here, including the number of chosen primes, are fixed.

Pick \(y_0\in Z\), write \(v=(y-y_0)_{y\in Z}\), and take an integer row \(R_p=(R_p(y))_{y\in Z}\) with
\[
               R_p\equiv a_p v\pmod {p^h},\qquad
               |R_p(y)|\le 2C p^{h-\gamma}.
\]
For primitivity one must be careful: equality of the \(R_p\)-readings guarantees only \(p\mid y-y'\) in general. But \(\prod_{p\text{ at }i}p\ge M^{B+1}\), so the rows from **each individual scale** separate all the integers of \(Z\). If their rank over \(\mathbb Q\) is \(r_i\), any \(r_i\) independent rows at this scale also separate them. By counting possible tuples of entries,
\[
                \alpha_i r_i\ge \theta/(3h)                                  \tag{1}
\]
for large \(M\). Indeed \(|Z|\le (O(P_i^h))^{r_i}\) with fixed constants.

Beginning with the row \(v\), scan the scales in decreasing \(P_i\), retaining a row if it increases the rank. Write \(b_i\) for the number retained at \(i\). Take any nonzero square minor on this independent family including \(v\). Subtracting \(a_p\) times the first row from each retained \(R_p\) proves that its integer determinant is divisible by the **product of the full \(p^h\)**, even with nonunit multipliers. The permutation bound on its absolute value, with a constant depending on the fixed number of rows, gives
\[
        \prod_{\mathrm{retained}}p^h
             \le O(1) M^B \prod_{\mathrm{retained}}p^{h-\gamma},
         \qquad \gamma\sum_{i\in I}\alpha_i b_i\le B+o(1).
\]
Since \(r_i\le 1+\sum_{j\in I,\ j\le i} b_j\), the geometric tail bound implies
\[
         \frac{\theta |I|}{3h}\le\sum_{i\in I}\alpha_i r_i
                       \le 2\alpha_0+\frac{2B+o(1)}{\gamma}.                  \tag{2}
\]
Thus any fixed number of scales strictly larger than \(J=3h(2\alpha_0+2B/\gamma+1)/\theta\) is impossible.

### 2.2. Different masks for different primes

For the first assertion suppose every scale has at least \(4 k_i/c\) primes with \(V_p\ge c\), and pick a list of that many (rounding up), together with one witnessing mask for each. At scale \(i\) call a point good if it lies in at least a \(c/2\) fraction of those masks. The good set has measure at least \(c/2\) by averaging. Therefore a set of measure at least \(c/4\) is good on at least \(cs/4\) scales. By partitioning into the finitely many patterns we get one common set of measure bounded below by a positive constant and a set \(I\) of at least \(cs/4\) scales. Choose \(s\) with \(cs/4>J\).

For each of these scales sample \(k_i\) of its listed primes without replacement, independently between scales. Each point in the common set remains in all selected masks with probability at least \(\prod_{i\in I}(c/4)^{k_i}\). Thus some selections have common intersection of positive constant measure. The atom bound supplies \(\ge M^{\theta/2}\) distinct points for §2.1, a contradiction. This argument allows unrelated directions at the different primes.

For the second assertion choose \(s>J\). If every scale has \(k_i\) primes carrying masks \(U_p\subset Y\) of relative size at least \(p^{-\tau}\), take those primes, in total \(l=\sum_i k_i\). Map a tuple of the \(l\) chosen entries, one from each \(U_p\), to its \(l-1\) differences from the first entry. One fibre has at least
\[
        \frac{\prod_p |U_p|}{|Y-Y|^{l-1}}
            \ge |Y|\,M^{-o(1)}\prod_p p^{-\tau}
\]
points, and all entries are fixed translates of its first entries. These first entries form the common \(Z\), since arbitrary phase offsets are permitted; no simultaneous hit by the original unshifted point is needed. Take \(\tau>0\) so small that \(\tau\sum_i\alpha_i k_i<\theta/4\). This contradicts (2). The last assertion follows even more directly: choose a most populated arc successively **on the retained set**, losing only the factor \(\prod p^\tau\).

As an illustration the covering assertion excludes fixed-rank short modular progressions on every such scale. Suppose a chart has \(r\) fixed strides \(w_j\bmod p^h\), sides \(U_j\), and volume \(\prod U_j\le p^{h-\Delta}\), \(\Delta>0\) fixed. For multipliers \(0\le a<p^h\) partition the coordinate circles \(aw_j/p^h\bmod1\) into \(\lceil U_j p^{\Delta/(2r)}\rceil\) equal bins. There are fewer than \(p^h\) joint bins for large \(p\), so a nonzero difference multiplier puts the chart in one arc of radius \(r p^{-\Delta/(2r)}\). One may use §2 with \(\gamma=\Delta/(3r)\). This also treats a small power of separate charts with separately chosen strides. No implication from small doubling **to** such a fixed-rank chart is used.

## 3. Original signed readouts: use the very same difference measure

Write \(C_4(D)=\#\{f(x_1)+f(x_2)-f(x_3)-f(x_4)=D\}\). Then
\[
 \nu(D)=C_4(D)^2/T,\qquad
 \widehat\nu(d)=H(d)/T,\qquad
 H(d)=\int|F(t)|^4|F(t+d)|^4\,dt .
\]
This is exact by orthogonality. In particular \(0\le\widehat\nu\le1\), and
\[
 \max_D C_4(D)\le T_4:=\int|F|^4\ll_f n^2\log^2(3M)
\]
by [the cubic-image fourth moment](original-cubic-image-fourth-and-global-eighth-saving.md). Under \(T\ge n^5\), \(\|\nu\|_\infty\le M^{-\kappa/2}\) eventually and the support is in \([-M^4,M^4]\).

For an admissible row choose a pair of slots \(i,j\) with \(\lambda=c_i a_i-c_j a_j\not\equiv0\bmod q\). Let \(J=\lfloor p^\beta/4\rfloor\), and use the probability weights \(w_v=(J-|v|)/J^2\) for \(|v|<J\). The nonnegative kernel
\[
 K_J(t)=\sum_v w_v e(vt)=\left|J^{-1}\sum_{l=0}^{J-1}e(lt)\right|^2
\]
is bounded below by an absolute positive constant on \(\|t\|\le p^{-\beta}\). At each \(v\), orthogonality on the exact constraint, followed by Hölder with exponent four on the selected pair together and eight on each of the six other factors, gives
\[
 \left|\mathbb E_8 e\left((v/q)\sum a_j f(x_j)\right)\right|
                   \le (H(\lambda v/q)/T)^{1/4}.
\]
Thus Jensen and the kernel identity yield
\[
 \mathbb P_8(\text{specified arc})
     \ll\left(\sum_D \nu(D)K_J(\lambda D/q)\right)^{1/4}
     \ll V_p(\nu,\beta)^{1/4}.                                             \tag{3}
\]
To get the last inequality, partition the circle into consecutive arcs of length \(\asymp p^{-\beta}\) starting at zero in either direction and use \(K_J(t)\le\min(1,(2J\|t\|)^{-2})\). The upper bound is uniform over **all** admissible rows and offsets. Apply §2 with \(c\) sufficiently small for \(\zeta\); if a mean bound is desired use \(\zeta/2\) for the individual bound and absorb the bounded exceptions since the number of primes tends to infinity. This proves statement 1, including its all-but-bounded-exceptions version.

This tests **averages of the original \(H\)**, not values on another batch and not an assertion that a lower bound of size \(T/M^{o(1)}\) is a near equality.

## 4. Power sparsity for the low-fold core; up to three early anchors

Let \(S=f(A)\), \(B_0=S+S\). In the regime of statement 2,
\[
              M^{-o(1)}n^2\le |B_0|\le |4S|\le M^{o(1)}n^2,
      \qquad |B_0-B_0|\le M^{o(1)}|B_0|.
\]
Use the fourth moment for the lower bound and Ruzsa's triangle inequality for the difference. Also \(T\ge n^8/|4S|\). Apply the second assertion of §2 to the uniform law on \(B_0\) with exponent \(\beta/2\). At every nonexceptional prime of the furnished scale, any arc of radius \(p^{-\beta}\) for \(a f(x)/q\), \(a\ne0\bmod q\), contains at most \(n p^{-\tau/3}\) actual roots, for large \(M\). Indeed if a fraction \(\xi\) of the roots lie there, their pair sums belong to an arc of radius \(2p^{-\beta}\) for the same multiplier, and by the fourth moment on this subset there are \(\gg_f (\xi n)^2/\log^2(3M)\) distinct such sums. Hence \(\xi^2\ll M^{o(1)} p^{-\tau}\), proving the claim since all exponents \(\alpha_i\) are fixed positive constants.

Fixing three of the four slots in \(C_4\) and applying the one-root estimate to the fourth gives
\[
 \sum_D C_4(D)K_J(\lambda D/q)\ll n^4 p^{-\tau/3},\qquad
 \sum_D C_4(D)^2K_J(\lambda D/q)\ll M^{o(1)}n^6 p^{-\tau/3}
\]
by the same interval summation and the maximum bound on \(C_4\). Now (3) proves statement 2 with, for example, \(\sigma=\tau/16\).

In fact one may read **any \(\ell\le3\) specified actual roots first** and then prescribe the row and arc from those roots, as long as some remaining pair has different normalized coefficients. For each such choice of roots use the selected pair in \(L^4\), another \(\ell\) single slots in \(L^4\), and the \(6-2\ell\) remaining slots in \(L^8\). Their reciprocal exponents sum to one. After summing the kernel and then the anchors, the count is at most
\[
 O\big(n^\ell\big)
     \left(\sum_D C_4(D)^2 K_J(\lambda D/q)\right)_{\rm max}^{1/4}
           T_4^{\ell/4} T^{(6-2\ell)/8}.
\]
The maximum is over nonzero \(\lambda\bmod q\), covering all adaptive choices. In the low-fold regime this is at most \(M^{o(1)}n^6 p^{-\tau/12}\) and hence at most \(T p^{-\tau/16}\) for large \(M\). The four-source case is different; for **exact extra rows** see the [separate owner-adaptive argument](original-four-source-adaptive-linear-row.md).

## 5. What still needs to be falsified

The fifth scale is nonvacuous even on \(f=x^3,\ A=[n]\): four sums occupy at most \(4n^3\) integers, so \(T\ge n^5/4\), and the same holds on a common dilation. The proof of (3) works also at \(T\ge c n^5\) for any fixed \(c>0\). In the pure case a dilation divisible by a particular prime makes every normalized score zero modulo its cube, explaining why the statement is not pointwise at an appointed prime. The [finite regression](../experiments/original_multiscale_owner_rows.py) checks exact row minors including nonunits, the transfer inequality, and true octet counts; it is not an asymptotic test.

The following are **not** consequences: (i) anti-concentration at every native prime or against arbitrary nonlinear secant data; (ii) a fixed power gain on the original stock at all intermediate amplitudes; (iii) bounded-fold mixing from a spectral gap that can be as small as \(p^{-o(1)}\). An actionable next test is whether a true near-sixth low-fold core with small projections on every candidate cube modulus must have a short arc or a low-rank short modular chart on sufficiently many of the above scales. The determinant would then exclude that branch. The supply of such a chart from general small doubling is missing.
