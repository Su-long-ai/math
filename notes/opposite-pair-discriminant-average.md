# Opposite-pair discriminants and the averaged cubic eighth moment

Fix an integer index set \(B\subset[0,H]\), \(|B|=m\asymp n\), in advance. Set \(X=n^2\) and consider
\[
\mathcal P=\{(N,d):X\le N\le2X,\quad 1\le d\le \lfloor X/H\rfloor,\quad (N,d)=1\}.
\]
Here \(n\lesssim H=o(X)\), to be used with \(H=n^\alpha\). For each parameter take the actual pure cube scores \((N+dj)^3\), \(j\in B\). We prove the full-circle estimate \(E_8\ll_\epsilon X^\epsilon n^5\) for almost all \((N,d)\in\mathcal P\) when **\(H\le n^{3/2}\)**. Weights may be any complex numbers of modulus at most one, even varying with the parameters. For fixed \(\alpha<3/2\) the exceptional fraction is \(O_\epsilon(X^\epsilon n^{2\alpha-3})\) with a target-scale threshold; at equality each fixed target power loss allows power-small exceptions. The assertion is not uniform for a fixed adversarial pair or for an index set chosen after seeing the parameters.

## 1. Two-variable signed discriminant estimate

For the \(2s\)-th moment, let \(h_r\) (\(r=1,2,3\)) be the difference of the two signed \(r\)-th power sums of the indices, with \(s\) slots per side. If \(h_1\ne0\), the scalar equality implies
\[
3h_1(N/d)^2+3h_2(N/d)+h_3=0 .
\]
There are at most two rational roots, each giving at most one primitive positive pair. Moreover a rational root forces \(v^2=9h_2^2-12h_1h_3\) for an integer \(v\), since a rational square root of an integer is integral.

Fix every slot except one positive root \(x\in B\) and one negative root \(y\in B\). Let \(h,k,\ell\) be the signed moments of the exposed \(2s-2\) slots, and put \(\delta=x-y\), \(u=x+y\). Then
\[
h_1=h+\delta,\qquad h_2=k+\delta u,\qquad h_3=\ell+\frac{\delta(3u^2+\delta^2)}4 .
\]
Completing the square gives the exact identity
\[
(hv)^2+9h\delta(hu-k)^2
=h(h+\delta)\bigl(9k^2-12h\ell-3h\delta^3\bigr).
\]
If \(h\delta\ne0\), \(h+\delta\ne0\), and the last factor is nonzero, fixing \(\delta\) gives a nonzero binary norm equation in \(hv,hu-k\). Its coefficients and coordinates have fixed polynomial height in \(X\). The uniform binary norm bound in [pair-sum norm bands](pair-sum-norm-bands.md) gives \(O_\epsilon(X^\epsilon)\) possibilities, in all definite, split and indefinite cases. Each \((u,\delta)\) determines at most one actual ordered pair. Briefly, in the split case factor directly; otherwise work in the maximal quadratic order and enumerate ideals dividing the principal norm ideal, divisor-many in degree two. For each ideal its generators differ by units. Their conjugate absolute values are in polynomially bounded ranges, above and below by the nonzero integer norm; a quadratic fundamental unit is bounded away from one, so at most logarithmically many possible powers occur.

There are \(O(H)\) values of \(\delta\). The excluded cases cause no loss:
- \(h+\delta=0\) is out of scope, since \(h_1=0\).
- \(\delta=0\) costs at most \(m\) pairs per set of exposed slots.
- If \(h\ne0\), the last factor vanishes for at most one integer \(\delta\), again costing at most \(m\) pairs.
- If \(h=0\), there are at most \(m^{2s-3}\) exposed tuples: choose all but one of their linear signed slots, and the last is fixed. Their free pair contributes at most \(m^2\).

Since \(H+1\ge m\), the number of all ordered tuples with \(h_1\ne0\) and a square discriminant is \(O_\epsilon(X^\epsilon m^{2s-2}(H+1))\). Repeated roots are retained throughout.

## 2. Average over primitive pairs; eighth threshold

There are \(\gg X^2/H\) parameters: excluding pairs with a common prime costs at most \(X\lfloor X/H\rfloor\sum_p p^{-2}+O((X/H)\log(2X))\), and the prime sum is strictly below one. Multiplying the tuple bound by two for the rational-root multiplicity gives a bound for the sum of off-zero contributions over the parameter family, for indicators. Indicators also dominate the absolute contribution for all bounded complex weights. For \(s=4\) the mean off-zero eighth is
\[
O_\epsilon(X^\epsilon m^6 H^2/X^2)=O_\epsilon(X^\epsilon n^2H^2).
\]
At each parameter separately the \(h_1=0\) part costs \(O_\epsilon(X^\epsilon m^5)\): apply the joint sixth moment for the index and the induced cubic (e.g. the elementary three-root Newton product), and multiply by the squared supremum. Now apply Markov. Below \(\alpha=3/2\) the mean off-zero eighth normalized by \(n^5\) is \(O_\epsilon(X^\epsilon n^{2\alpha-3})\); at equality choose an intermediate epsilon smaller than the target epsilon.

The same argument at \(s=3\) yields the sharp sixth bound \(E_6\ll X^\epsilon n^3\) outside the same-size exceptional fraction (take the union with the eighth exceptional set if desired). All higher moments then follow by the supremum bound, and every actual fixed-proportion superlevel \(\{|F|\ge cn\}\) has measure \(O_c(X^\epsilon n^{-3})\) for such parameters.

## 3. Fixed pitch and most translates

Hold \(d\) fixed and average over the \(N\) with \(X\le N\le2X\), \((N,d)=1\), \(dH\ll X\). Any actual scalar equality forces \(|h_1|\ll dH^2/X\) by the coefficient widths. Thus after the six pins the possible \(\delta\)'s lie in a strip with \(O(1+dH^2/X)\) integers. The generic binary norms cost \(O_\epsilon(X^\epsilon m^6(1+dH^2/X))\); the degenerate cases together cost \(O(m^7)\). An actual tuple again contributes to at most two centers. The number of primitive centers is \(X^{1-o(1)}\), by inclusion-exclusion and the elementary totient bound (endpoint error at most \(\tau(d)\)). The mean off-zero eighth is therefore
\[
O_\epsilon\left(X^\epsilon X^{-1}\bigl(m^6(1+dH^2/X)+m^7\bigr)\right).
\]
In particular **almost every unit-pitch translate pays to \(H\le n^{3/2}\)** for any fixed index set, with power-small exceptions for any fixed target power loss; more generally this holds if \(dH^2\ll n^3\). The fixed-pitch argument does not give a fixed power exceptional fraction uniformly as the target power loss decreases, owing to its \(m^7\) term.

## 4. Relation to the one-variable quartic test

If instead five slots of the sixth moment are pinned and the free slot \(x\) is positive, the square discriminant equation is
\[
v^2=-3x^4-12hx^3+18kx^2-12\ell x+9k^2-12h\ell .
\]
If it factors geometrically, the radicand is \(-3g(x)^2\) with quadratic \(g\in\mathbb Q[x]\) by leading coefficient normalization, and only its at most two real zeros give nonnegative values. Otherwise the lopsided determinant bound of [Browning and Heath-Brown, equation (3)](https://arxiv.org/abs/math/0506497) gives \(O_\epsilon(H^{1/2+\epsilon})\) integer abscissas: \(B_x\asymp H\), \(B_v\asymp H^2\), maximal monomial size \(T\asymp H^4\). An exponent \(1/3\) is not a consequence of that theorem. In standard quartic normalization \(I=0\) and
\[
J=11664(4h^3\ell-3h^2k^2+6hk\ell-4k^3+\ell^2).
\]
Indeed with \(z=x+h\), \(A=h^2+k\), \(B_0=2h^3+3hk+\ell\), this is the negative 3-division polynomial of \(Y^2=X^3-3AX+B_0\):
\[
v^2=-3z^4+18Az^2-12B_0z+9A^2.
\]
In the nonsingular case the quartic has Jacobian \(j=0\), but this alone does not give a uniform improved integral-point exponent. The opposite-pair bound bypasses the need for any such improvement.
