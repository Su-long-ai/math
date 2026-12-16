# Private ordinary quotients in exact smooth-product collisions

16 December 2026 UTC. **Conditional structure of a large actual trace row; not an energy bound.** The estimates below are elementary once the row exists. They show a short true multiplicative collision with a nonzero ordinary reciprocal moment and a nearly full coefficient span for true curves on a single product fiber.

## 1. Authentic input and parameters

Assume \(X^c\le T\le X^{C_1}\) for fixed \(c,C_1>0\); thus the \(X^{o(1)}\) losses of the trace are \(T^{o(1)}\). Put \(L=\log T\), freeze the smooth cutoff \(y\ll(\log X)^{3/2}\ll L^{3/2}\), and let \(d>0\) be one actual smooth label. Suppose that for at least \(T^{\kappa-o(1)}\) distinct **positive** integers \(k\le T^{u+o(1)}\) there is a book
\[
   x_k-y_k=dk,\qquad 1\le |x_k|,|y_k|\le C_0T,\qquad
   (|x_k|,|y_k|)=1,\qquad |x_k|,|y_k|\text{ are }y\text{-smooth}.
\]
Select one such book per \(k\); no multiplicities or synthetic roots are used. Put
\(\lambda_k=x_k/y_k,\ z_k=y_k/k\). Primitivity gives \((|y_k|,dk)=1\). A reduced signed ratio \(x_k/y_k\) determines the primitive roots up to simultaneous negation, and \(k>0\) fixes that remaining sign since \(x_k-y_k=dk>0\). Thus the \(\lambda_k\) are distinct, and so are the \(z_k\) by \(\lambda_k=1+d/z_k\).

The actual score-menu bound (4) in [trace-marked cycles](polylog-friable-energy-trace-marked-cycles.md#actual-short-quotient-graph-upper-without-cycle-regularization) describes when this input is relevant. In its normalized large-trace branch, ruling out all menus of size \(T^{\lambda_*-\epsilon}\) forces at least one authentic label above that menu size. Select a book for each distinct signed score at this label, and reverse negatively oriented pairs or keep a majority sign. Here \(u=1-\nu\) up to a uniform \(o(1)\) and \(\kappa<\lambda_*=2\beta'-\beta-(\gamma+1/3)\nu\) can be taken with fixed slack on a sufficiently narrow band. At \(\nu=.75,\ (\beta',\beta,\gamma)=(.7496,.7498,.334)\), one has \(u=.25,\ \lambda_*=.2489\), so the example below uses \(\kappa=.2488\). The choices below also cover the medium band conditionally on the same score-menu input. The proof below does not require the separate squarefree ordinary-stock trim of that note.

Fix \(0<a<1/2,\ s=\lfloor L^a\rfloor,\ M=L^C\) with \(C>3/2\), and denote \(g=u-\kappa\), \(\theta=(1-2a)/3\). Choose constants \(\rho,\alpha\) satisfying
\[
  0<\rho<u,\qquad 0<\alpha<1,\qquad C\alpha>a,\qquad
  (u-\rho)/C>g,\qquad
  \kappa>2\theta,\qquad (1-\alpha)\rho>2g+2\theta.       \tag{1}
\]
For example \(a=.40,\ C=20,\ \rho=.20,\ \alpha=.08\), \(u=.25,\ \kappa=.2488\) give all inequalities strictly. The strictness allows small fixed slacks and all \(T^{o(1)}\) factors.

On the whole feasible medium band \(.62\le\nu\le .76\), take
\[
 a=.40,\quad C=1.6,\quad\alpha=.255,\quad
 \kappa=\lambda_*(\nu)-.0001,\quad
 u=1-\nu,\quad \rho=u-1.6g-.004 .
\]
If \(\kappa>u\) the hypothetical menu lower bound already exceeds the real menu. Otherwise \(g=.2507-(1-\gamma-1/3)\nu\ge0\), \((u-\rho)/C=g+.0025\), and \(C\alpha=.408>a\). The margin \((1-\alpha)\rho-2g-2\theta\) increases with \(\nu\). At \(\nu=.62\), \(g=.0444466\ldots\), \(\rho=.3048853\ldots\), and the margin exceeds \(.0049\). The other inequalities in (1) hold throughout the feasible interval.

**Theorem.** There are two distinct \(s\)-subsets \(I,J\) of the true row with
\[
       \prod_{i\in I}x_i=\prod_{j\in J}x_j,\qquad
       \prod_{i\in I}y_i=\prod_{j\in J}y_j,\qquad
       \sum_{i\in I}z_i\ne\sum_{j\in J}z_j.                 \tag{2}
\]
Deleting their common intersection produces a balanced \(\{0,\pm1\}\) relation with support at most \(2s\) and nonzero reciprocal sum. In fact one single pair of product keys supports at least
\[
   \exp\!\left((\min\{\kappa,(1-\alpha)\rho-2g\}-2\theta-o(1))sL\right)  \tag{3}
\]
distinct reciprocal sums. For each prescribed positive-degree integer polynomial \(P\) whose leading coefficient is nonzero and has absolute value \(<M\), one may replace \(z\) in (2)–(3) by \(P(z)\). This abundance statement is for one prescribed polynomial at a time.

There is a stronger **single-pair** conclusion, simultaneous over all such \(P\). Choose fixed \(c_0,\beta>0\) with
\[
   c_0<1-\frac{2\theta}{\kappa},\qquad
   (1-\alpha)(\rho-\beta)>2g+2\theta.                         \tag{4}
\]
After cancellation the pair can be taken with \(j>c_0s\) rows on each side. For each ordinary prime \(p>M\), let \(m_1(p)\ge m_2(p)\) be the two largest valuations among the \(2j\) uncancelled scores, counting multiplicity and zeros. The pair can be chosen with
\[
 E:=\sum_{p>M}\bigl(m_1(p)-m_2(p)\bigr)\log p>2j\beta L.
                                                                    \tag{5}
\]
The reduced denominator of \(\sum_{i\in I}P(z_i)-\sum_{i\in J}P(z_i)\) is then at least \(\exp((\deg P)E)>T^{2c_0\beta(\deg P)s}\). The medium ledger allows \(c_0=.40,\ \beta=.004\) uniformly.

## 2. Trim the small-prime part of the actual score

Write \(k=k_{\le M}k_{>M}\), using complete prime powers. For any fixed \(\varepsilon>0\) sufficiently small, \(\sigma=1-1/C+\varepsilon<1\) satisfies
\[
 \sum_{P^+(b)\le M}b^{-\sigma}=\exp(o(L)).
\]
Indeed its Euler logarithm is \(O_\sigma(\sum_{2\le n\le M} n^{-\sigma})=O_\sigma(M^{1-\sigma})=o(L)\). If \(k_{>M}<T^\rho\), then \(k_{\le M}\ge k/T^\rho\); counting separately small \(k\) or, more cleanly, writing \(k=bc\) gives
\[
 \#\{k\le T^{u+o(1)}:k_{>M}< T^\rho\}
 \le T^{(u+o(1))\sigma}
       \left(\sum_{P^+(b)\le M}b^{-\sigma}\right)
       \sum_{c<T^\rho}c^{-\sigma}
 \le T^{u-(u-\rho)(1/C-\varepsilon)+o(1)}.
\]
This is a fixed power below \(T^\kappa\) by (1). Keep the remaining true books and, if necessary, thin to exactly \(N=T^{\kappa-o(1)}\) books so the subsequent counts use the same exponent in both directions.

## 3. Product collisions and the no-private-pole necessary condition

The absolute value of a product of \(s\) roots lies below \((C_0T)^s\) and is smooth at the *frozen* cutoff. For each fixed small \(\varepsilon>0\), Rankin at \(\theta+\varepsilon\) gives
\[
 \log\Psi((C_0T)^s,y)\le (\theta+\varepsilon)sL+o(sL).
\]
The Euler logarithm is \(O_\varepsilon(y^{1-\theta-\varepsilon})=o(sL)\). Taking an arbitrarily small fixed \(\varepsilon\) gives the stated \((\theta+o(1))sL\) upper bound. Each of the two products may have either sign, so the number of product keys \((\prod x_i,\prod y_i)\) is at most \(4\Psi((C_0T)^s,y)^2=\exp((2\theta+o(1))sL)\). The \(\binom Ns=\exp((\kappa-o(1))sL)\) subsets already give \(\exp((2\kappa-2\theta-o(1))sL)\) ordered product collisions by Cauchy.

Now consider *any* ordered pair of subsets with equal reciprocal sums, with no product restriction. Cancel the common part; each of the remaining \(2j\) distinct rows has sign \(+1\) or \(-1\). At each \(p>M\), the maximum exponent among their \(k_i\)'s, if positive, occurs at least twice. Otherwise the term \(\pm y_i/k_i\) at the unique maximum has strictly least \(p\)-valuation, because \(p>M>y\). It cannot cancel. The same argument for \(P(z_i)\) uses its unique leading term at any negative valuation; its leading coefficient is a \(p\)-unit.

Order those \(2j\) rows arbitrarily and put
\[
 B_i=\gcd\left((k_i)_{>M},\operatorname{lcm}_{\ell<i} k_\ell\right),
 \qquad w_i=\log B_i/L .
\]
Here the empty lcm is one. The log of the union lcm of the large parts is at most half the sum of their logs, since each prime's maximum occurs twice. As the difference between the log of the product and the log of the lcm is exactly \(\sum_i\log B_i\), one has \(\sum_i w_i\ge j\rho\). This is a necessary condition on the real quotients, not a model with independently chosen prime labels.

## 4. Count the equal-moment pairs and separate the two collisions

For any fixed preceding rows, their large-prime pool has \(O(sL/\log L)\) primes. Its Euler logarithm at \(\alpha\) is \(O(L^{1+a-C\alpha}/\log L)=o(L)\), uniformly. Hence the number of possible next scores \(k\le T^{u+o(1)}\) with \(w_i\ge w\) is at most
\[
   \sum_{\substack{b\ge T^w\\p\mid b\Rightarrow p\text{ in pool}}}
        \frac{T^{u+o(1)}}{b}
   \le T^{u-(1-\alpha)w+o(1)}.                              \tag{6}
\]
At \(w=0\) the same bound is valid, and each score determines at most one of our selected rows.

Round \(w_i\) down on a fixed grid of step \(\eta>0\). There are \(O_\eta(1)^{2j}\) sequences of rounded values, since \(w_i\le u+o(1)\); the rounded sum is at least \(j(\rho-2\eta)\). Summing (6) gives at most
\[
 \exp\!\big((\kappa(s-j)+2ju-(1-\alpha)j(\rho-2\eta)+o(s))L\big)
\]
equal-moment ordered pairs with \(j\) uncancelled terms per side, including the choice of their \(s-j\) common rows. Choices of signs/order can cost at most \(\exp(O(s\log s))\); this is absorbed. This formula also bounds the genuine diagonal \(j=0\). Taking the maximum over \(j\) and letting the fixed \(\eta\) decrease proves an upper exponent
\(\max\{\kappa,2u-(1-\alpha)\rho\}sL+o(sL)\). Both endpoint exponents are strictly below the product-collision lower exponent by (1). This proves (2). Cauchy applied to pairs of joint keys (product key, reciprocal sum) lower-bounds their number by the square of the total subset count divided by the equal-moment upper bound. Divide by the number of product keys to obtain (3).

For the stronger assertion, on any collection of \(2j\) uncancelled scores the local inequality
\[
  2m_1(p)\le \sum_i v_p(k_i)+\bigl(m_1(p)-m_2(p)\bigr)
\]
gives \(\sum_i w_i L\ge (\sum_i\log (k_i)_{>M}-E)/2\). Hence \(E\le 2j\beta L\) implies \(\sum_i w_i\ge j(\rho-\beta)\). The identical sequential count has upper exponent \(\max\{\kappa,2u-(1-\alpha)(\rho-\beta)\}sL+o(sL)\), strictly below the product-collision exponent by (4). Product collisions with \(j\le c_0s\) can likewise be discarded: choose the first subset and its at most \(c_0s\) replacements, for at most \(\exp((\kappa(1+c_0)+o(1))sL)\) ordered pairs. A pair survives with (5). Whenever \(m_1(p)>m_2(p)\), the corresponding signed summand has unique least valuation \(-(\deg P)m_1(p)\), because \(p\) divides neither its \(y_i\) nor the leading coefficient of \(P\). The reduced denominator contains \(p^{(\deg P)m_1(p)}\) for every such prime; their product is at least \(\exp((\deg P)E)\).

## 5. A nearly full span of true endpoint curves

There is also an exact rank consequence that does not need the ordinary trim or (1). For this paragraph use \(s=\lfloor\sqrt L\rfloor\) on any actual row of §1 (or its retained substock). Then \(\log\Psi((C_0T)^s,y)=o(sL)\). For instance Rankin with \(\sigma=4\log\log L/\log L\) gives \(\sigma sL=o(sL)\); its Euler logarithm is \(O(\sigma^{-1} y^{1-\sigma})=o(sL)\). Thus some single product key has \(\exp((\kappa-o(1))sL)\) distinct true subsets.

To each subset attach the integer polynomial
\[
       F_I(t)=\prod_{i\in I}(y_i+t k_i).
\]
In one product fiber all \(F_I(0)\) agree and all \(F_I(d)\) agree. The \(s\) simple roots \(-z_i\) specify the subset. If any subfamily spans a rational vector space of dimension \(R\), evaluation at those \(s\) roots of a particular member has simultaneous kernel exactly its one-dimensional line in that span. Some \(R-1\) of the evaluation constraints therefore specify that line. Two distinct members cannot choose the same identifying root set. Hence every such subfamily has size at most \(\binom{N}{R-1}\). In particular the large fiber, and any of its subfamilies of the same logarithmic size, has rank \((1-o(1))s\) (ambient dimension \(s+1\)). The same proof bounds each subfamily annihilated by a given homogeneous linear jet map, with \(R\) replaced by the dimension of the corresponding intersection. For affine fibers of a jet map whose value includes a nonzero common endpoint, apply the same root test to the affine span: if its affine dimension is \(r\), evaluation at the \(s\) roots is injective on its translation space, so \(r\) of these constraints specify the member, giving size \(\le\binom{N}{r}\).

The rank statement alone does not control short integer relations with a prescribed nonzero remaining jet. Nor does the nonzero reciprocal moment itself force the putative row to be smaller. To get a trace bound one still needs a high-order arithmetic implication that contradicts this exact diversity with a viable height ledger.

[Finite exact replay](../experiments/polylog_friable_private_quotient_collisions.py) checks an actual product-fiber collision, ordinary prime-pole exponents, the quantitative lcm overlap ledger, the root-rank bound, and the strict parameter inequalities. It does not substitute for the asymptotic counting argument.
