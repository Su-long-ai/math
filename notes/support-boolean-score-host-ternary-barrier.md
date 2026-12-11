# Reflecting Boolean score hosts: a fifth-and-a-half upper and a Sidon-like barrier

This is a conditional statement on the **actual cubic score alphabet**, with an obstruction to removing the remaining exponent using only the Boolean embedding and its binary fibre bound. The obstruction is not a set of cubic scores. The unrestricted \(n^5\) target stays open.

## 1. Sharp-constant issue and the actual weighted transfer

Let \(f\) be a fixed integral cubic, \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(C=f(A)\). Suppose \(C\) lies in an affine integer Boolean host, with chosen Boolean labels \(\iota:C\longrightarrow\{0,1\}^r\) giving the actual integer scores via the same affine map. Assume **every actual equality of two four-sums** of scores implies equality of the corresponding two Boolean vector sums. We need this reflection, not merely the forward identity under an integer linear map. There is no dimension bound. Pair sums of labels of equal integer pairs agree (append two fixed addends on both sides); equal Boolean pair sums always give equal integer pair scores by the affine map.

Write
\[
 E_2(B)=\#\{b_1+b_2=b_3+b_4:b_i\in B\}
\]
for the ordinary additive energy, which is the **fourth** Fourier moment. On the Boolean original score-root population the **eighth** scalar moment is the weighted \(E_2\) of Boolean pair sums, not the four-fold energy \(E_4\) of that new pair support. Label multiplicities from \(A\) can be left in the weights, or bounded by three.

For any exact integer sum \(s=f(x)+f(y)\), fixed integral depression gives, up to a nonzero fixed integer multiplier and a fixed additive constant,
\[
 (z_1+z_2)(z_1^2-z_1z_2+z_2^2+\kappa),\qquad z_i=3Ax_i+B
\]
where the \(A,B\) in the displayed change are the two leading coefficients of \(f\) and \(\kappa\) is fixed. Apart from the one central value, choose the nonzero divisor \(z_1+z_2\) and then solve a quadratic, giving multiplicity \(L=M^{o(1)}\); at the center the multiplicity is \(O_f(n)\) simply by fixing \(x\). More generally this argument only needs four-sum reflection and injectivity of the induced integer-pair-score-to-Boolean-pair-sum map; an order-four Freiman isomorphism is sufficient. If one allows only one-way reflection without affine encoding or pair-sum injectivity, different integer pair scores could collapse to one Boolean sum and the individual cubic multiplicity bound does not control that combined weight.

Write \(B\subset\{0,1,2\}^r\) for the actual image of all noncentral pair-sum labels and \(w_b\le L\) for their genuine weights. The central term is one vector with \(w_0\ll_f n\); exact pair equalities do reflect, so it is not spread over many central labels. The desired physical count is bounded by the full Boolean weighted \(E_2\); Minkowski in \(L^4(\mathbb T^r)\) and positivity of its expanded quartic give
\[
 T_8(A)\le C_f(n^4+L^4 E_2(B))\le L'(n^4+ n^{2\tau_3}),\qquad
 \tau_3=\sup_{r,B}\frac{\log E_2(B)}{\log|B|}.
\]
Here the supremum disregards singletons. Pair-sum injectivity is in particular automatic in the integer base encoding checked below.

The sharp value is **not** \(\log_3 19\). [de Dios Pont, Greenfeld, Ivanisvili and Madrid, Discrete Analysis 2023:13, Proposition 6 and §4.3](https://arxiv.org/abs/2112.09352) give a stronger ternary lower bound (at least \(2.71949\), as stated in [Shao, arXiv:2407.06944v2, p.2](https://arxiv.org/pdf/2407.06944)). Shao's Theorem 1.1 gives \(\tau_3\le3-\log_3(1+c)\), an absolute but unspecified gain. [Shao–Sun, arXiv:2610.07490v1, Proposition 5.1](https://arxiv.org/html/2610.07490v1) gives the exact variational identity \(\tau_3=4/q_2(3)\); its Corollary 1.1 concerns the limit as the **number of digits** grows, not the limit of dimension at three fixed digits. The sharp binary four-fold estimate of de Dios Pont et al. instead has exponent \(\log_2 70>6\) on \(C\) directly; it is no replacement here.

## 2. Explicit elementary \(\tau_3\le 11/4\)

For nonnegative coefficients \(a,b,c\) on \(0,1,2\), their \(L^4\)-norm of the Fourier polynomial, to the fourth power, is
\[
 a^4+c^4+4a^2c^2+b^4+4b^2(a^2+c^2+ac).
\]
Complex coefficients reduce to this bound by the triangle inequality on the convolution. Set \(p=16/11,\ t=4/p=11/4,\ X=a^p+c^p,\ Y=b^p\).

We use the two-variable inequality
\[
 (X+Y)^t\ge X^t+Y^t+(2^t-2)(XY)^{t/2}\qquad(t\ge2).
\]
For a short proof, divide by \((XY)^{t/2}\) and write \(X/Y=e^{2u}\), \(u\ge0\). The derivative in \(u\) of \((2\cosh u)^t-2\cosh(tu)\) is nonnegative: the ratio \(\sinh(tu)/[(2\cosh u)^{t-1}\sinh u]\) equals one at \(t=2\), and its logarithmic derivative in \(t\ge2\) is at most \(u\coth(2u)-\log(2\cosh u)\le0\). The last inequality is \(\log(1+v)\ge-v^2\log v/(1-v^2)\) for \(v=e^{-2u}\), from \(\log(1+v)\ge v/(1+v)\) and \(-\log v\le(1-v)/v\). Boundaries follow by continuity. This gives \(a^4+c^4+4a^2c^2\le X^t\) since \(2^t-2>4\).

Let \(Q(a,c)=a^2+c^2+ac\). This is the squared norm of the map sending the standard two inputs to two unit Hilbert vectors of inner product \(1/2\) (for complex pairs the mixed term is real). Its squared \(\ell^1\) operator norm is one. Its squared \(\ell^{3/2}\) norm is \(C_0=3/2^{4/3}\): write \(a=s^2,c=v^2\) and put \(z=sv/(s+v)^2\). The cube of the relevant ratio is
\((1-z)^3/(1-3z)\), increasing on \([0,1/4]\), with maximum \(27/16\). Interpolation between these two operator bounds gives \(Q\le C_0^{15/16}X^{2/p}\). Finally \(2^{11/4}-2>4C_0^{15/16}\) (equivalently \(16-2^{9/4}>4\cdot 3^{15/16}\)). The two-variable inequality now bounds the complete fourth moment by \((X+Y)^t\). Tensorization, e.g. the cited Proposition 5.1 or mixed-norm Minkowski iterated by coordinates, proves the upper with constant one in **all** dimensions. Hence in the original weighted cubic problem,
\[
                         \boxed{T_8(A)\ll M^{o(1)}n^{11/2}}
\]
on every genuine affine four-sum-reflecting Boolean score host, including nontrivial central binary fibres. More precisely, if \(K\) denotes the largest noncentral binary multiplicity, the weighted norm version gives \(T_8\ll_f n^4+K^{5/4}n^{11/2}\): \(\sum_b w_b^{16/11}\le K^{5/11}n^2\).

## 3. A counterexample to the unrestricted Boolean/Sidon-like black box

There exist true integer no-carry Boolean alphabets \(C_r\) of size \(n\) with all ordered binary fibres \(O(\log n)\), yet \(E_4(C_r)\ge n^{5+1/25}\). Their integer scores have polynomial height (less than \(n^{9/2}\) for large \(r\)). Thus the Boolean hypothesis and the full subpower binary cap, even with **no exceptional center**, cannot imply the fifth power by themselves. One needs finer arithmetical information about the cubic score population.

Use \(r\) through multiples of 29,761 and the fixed-weight slice \(U_r=\{x\in\{0,1\}^r: |x|=\lambda r\}\), \(\lambda=5921/29761\). In a single coordinate of an ordered four-plus-four equality the bit pattern has an equal number \(k\) of ones on both shores; there are \(\binom{4}{k}^2\) such patterns. Assign **each** such pattern the probability \(10^{4-k}/29761\); these 70 probabilities sum to one, and by permutation symmetry their eight marginals are all \(\lambda\). Here \(Z=29761/10000\) and the binary Shannon entropy is \(H_0=\log_2 Z+4\lambda\log_2 10\).

Take the exact type class of ordered \(r\)-coordinate strings of these patterns. The number of its octuples is \(2^{H_0r-o(r)}\). Every row word is in \(U_r\), the vector equality holds, and all eight row words are different: for any two slots at least one pattern separates them, and every pattern occurs. Thus every such octuple survives with probability exactly \(\theta^8\) when independently retaining each element of \(U_r\) with probability \(\theta=2^{-\lambda r}\).

For a fixed pair score, the contributing **distinct unordered** pairs form a matching (every word's mate is fixed). Its size is at most \(2^{2\lambda r}\) as the only flexible coordinates are the digits 1 and there are at most \(2\lambda r\) of them. Thus its survivor count is binomial of mean at most one. A union bound over at most \(3^r\) scores gives probability \(\exp(-\Omega(r\log r))\) that any of these counts exceeds \(r\). A score of a repeated word has only digits 0 and 2 and has just that one representation. Also \(n=2^{(h(\lambda)-\lambda)r-o(r)}\) with the usual binomial size concentration; more precisely \(|C_r|\) lies within a factor two of \(\theta|U_r|\) except with doubly exponentially small probability. The bad events contribute at most \(2^{8r}\exp(-\Omega(r\log r))\) to the expectation of our selected type count. Therefore some good \(C_r\) has \(E_4(C_r)\ge 2^{(H_0-8\lambda)r-o(r)}\). The integer map \(x\mapsto\sum_{i=0}^{r-1}x_i5^i\) reflects all sums of four vectors exactly; there is no quotient-group carry or modular approximation in the example.

The exponent difference has the following rigorous numerical certificate. Put \(h(\lambda)=-\lambda\log_2\lambda-(1-\lambda)\log_2(1-\lambda)\). Then
\[
 (\ln 2)\{H_0-5h(\lambda)-3\lambda\}
 =(1-\lambda)\ln2+\ln(29761/20000)+4\lambda\ln(5/4)
       +5\lambda\ln(4\lambda)+5(1-\lambda)\ln(1-\lambda)>\tfrac{1}{100}.
\]
For each logarithm the exact rational series uses \(u=(x-1)/(x+1)\), \(\ln x=2\sum_{j\ge0}u^{2j+1}/(2j+1)\); take 12 terms and bound the residual absolute value by \(2|u|^{25}/(25(1-|u|^2))\). The same rational computation gives \(h(\lambda)-\lambda>13/25\) and
\[
 (\ln2)\{H_0-5h(\lambda)-3\lambda-(h(\lambda)-\lambda)/25\}>0.0001477 .
\]
Thus the claimed moment excess has strict slack even after \(o(r)\). Also \(5^{50}<2^{117}\), so \(\log_n \max C_r<\log_2(5)/(13/25)<9/2\) for sufficiently large \(r\). This does not claim the integers in \(C_r\) can be realized by a fixed cubic. Indeed the [prior prime-power digital occupancy theorem, §2](https://github.com/Su-long-ai/math/blob/0b0b025345b5e9333ead187769641f45cddaa67e/notes/support-score-prime-power-digital-occupancy.md) puts at most \(2^{r/3+o(r)}\) genuine cubic roots into the entire literal base-five binary-digit host, already much smaller than this example's size. It is the combination of Boolean reflection, polynomial height, and the subpower binary cap, **without** a genuine arithmetic input, that the example disproves.

The [finite regression](../experiments/support-boolean-score-host-ternary-barrier.py) verifies the rational inequalities and both exact vector/physical ledgers (actual signed cubic roots for the transfer, and a small constant-weight integer digit alphabet for the obstruction mechanism). The exponentially large family above is proved by the type argument, not inferred from fitting finite exponents.

### GitHub Actions receipt

[Run 48856652653, job 150236110549](https://github.com/Su-long-ai/math/actions/runs/48856652653/job/150236110549) passed at test commit `cfabe282b11d6cca21d6220d0efdc81bb675c344`. It checked the rigorous rational margins for the 70-pattern distribution and both directions of the affine/no-carry bookkeeping on 20,736 quartets of 12 actual signed cubic roots (central pair weight 12, every other pair weight at most 2). The separate small constant-weight host checked all 825 off-diagonal binary matchings of 55 words and verified that its thinned 16-word scalar and vector fourth-sum ledgers agreed exactly. That small fixture is a mechanism check, not a numerical fit of the limiting exponent.
