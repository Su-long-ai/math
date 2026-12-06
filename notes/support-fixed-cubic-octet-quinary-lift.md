# Positive integral lifting of one private native octet for the fixed nonpure cubic

The [pure-cubic reflection construction](support-pure-octet-affine-quadric-lift.md) treated every permitted local octet, but its homogeneous clearing of denominators could change a fixed nonzero linear coefficient. Here a fifth *integral* variable and a diagonal quadratic circle argument give the analogous result with the original cubic \(f(X)=X^3+\kappa X\) unchanged. The height is polynomial in the specified measuring modulus and \(|\kappa|\), not critical. This is a single-octet realization result. There is still no shared exact carry across independently lifted octets, no jointly injective root dictionary for a dense common batch, and no original signed lower or E8 closure.

## 1. Fixed coefficient and uniform arithmetic setup

Let \(R=\prod_{p>3}p^{e_p}\), \(R>1\). At each \(p^e\) prescribe eight raw residues \((\bar x_i;\bar y_i)_{1\le i\le4}\) satisfying
\(\sum f(\bar x_i)=\sum f(\bar y_i)\bmod p^e\). Assume every paired difference is a unit modulo \(p\) and at least one paired midpoint is a unit. We will construct positive integers realizing all these residues, with exact cubic collision and nonzero actual lag \(f(x_1)+f(x_2)-f(y_1)-f(y_2)>0\). Pairing across the two signs and assigning the first two slots are as in the pure construction and may be chosen to be the actual two prescribed matching lags. Thus native unit colours, all finite original pole/unit profiles at sufficient depth, and \(R\mid t\) when specified by the true matching colours, are retained.

Inductively choose pairwise coprime nonzero integers \(a_1,a_2,a_3,a_4\) of signs \(+,+,-,-\), each congruent to \((\bar x_i-\bar y_i)/2\bmod R\), with respective residues \(1,1,-1,-1\bmod24\). At step \(i\) add \(a_i\equiv1\bmod\prod_{j<i}|a_j|\), consistent since the earlier coefficients are each coprime to \(24R\). Choose representatives of the indicated sign of size at most a constant times the step modulus (enlarge the fixed constant for the last step so \(|a_4|>2\sum_{j<4}|a_j|\)). Thus \(\max |a_i|\ll R^{O(1)}\), no prime-distribution assumption, and \(C=\sum a_i^3\ne0\). Both \(A=\sum a_i\) and \(C\) are divisible by 3 and by 8.

Put
\[
 x_i=z_i+a_i b,\qquad y_i=z_i-a_i b,\qquad b\equiv 1\bmod R,\quad
 z_i\equiv(\bar x_i+\bar y_i)/2\bmod R .
\]
The exact original equation, after division by \(6b\) for \(b>0\), becomes
\[
             G(Z)=\sum_{i=1}^4 a_i z_i^2+(C/3)b^2
                         =-\kappa A/3=k_* .                 \tag{1}
\]
There are five independently integral variables. No projective scaling and no replacement of \(\kappa\) are used.

## 2. Local nonemptiness with an effective density bound

Write \(Z=c+R X\) for the full assigned vector of residue representatives and let \(F(X)=G(c+R X)-k_*\). Its nonzero diagonal leading coefficients \(B_i\), linear coefficients and constant have polynomial height in \(R+|\kappa|+2\). A true local root \(F=0\) with some derivative of valuation at most \(v\) supplies local density \(\sigma_p\ge p^{-4(2v+1)}\): vary the other four variables freely in the residue classes of that root modulo \(p^{2v+1}\), then apply the ordinary strong Hensel condition in the fifth coordinate. At large modulus \(p^r\), there are at least \(p^{4(r-2v-1)}\) such solutions; normalize by \(p^{4r}\). (If a better representative of the minimum derivative is available, use it, but it is not required.)

* For \(p\mid R\), the prescribed \(Z\) solves (1) mod \(p^e\), because \(b\) and \(6\) are units. One of \(a_i z_i\) is a unit, so Hensel in the **unsubstituted** variables lifts within the given residue class. In \(X\) the derivative now has valuation exactly \(e\).
* For \(p\ge5,\ p\nmid R\), at most one individual \(a_i\) vanishes mod \(p\), so use three unit diagonal coordinates \(z_i\) alone, holding the others zero mod \(p\). A nondegenerate ternary quadratic form over \(\mathbb F_p\) contains a hyperbolic plane (Chevalley–Warning, or the usual two-set count), hence represents every prescribed value at a nonzero vector with nonzero gradient; for zero use a nonzero isotropic vector. Hensel is ordinary, of valuation \(0\).
* At \(p=3\), the four \(a_i\) in (1) are units; the same three-coordinate argument applies. The division by 3 has already occurred in the integer equation (1).
* At \(p=2\), take \(b=0,z_1=z_3=1,z_2=z_4=0\bmod8\). Here \(a_1+a_3=0\bmod8\) and \(k_*=0\bmod8\). Keep four coordinates fixed and solve in the odd first coordinate by \(v_2(F)\ge3>2v_2(\partial F)=2\) in the corresponding \(X\) chart (the change by odd \(R\) is invertible). Thus \(v=1\) works.

At the good primes \(p\nmid 2\prod B_i\), the full diagonal complete sums for (1) after substitution have standard size
\[
 \left|S_q\right|=\left|\sum_{a\bmod q}^{*}\ \sum_{r\bmod q}
            e_q(aF(r))\right|
 \le q^{7/2}\prod_{i=1}^5 \gcd(2B_i,q)^{1/2},              \tag{2}
\]
where \(r\) is a five-tuple. Indeed after taking the square modulus of the one-variable Gauss sum, the inner sum in the difference kills all but the \(\gcd(2B_i,q)\) allowed difference classes; the linear shift has modulus one. For good prime powers this gives
\(\sigma_p=1+O(p^{-3/2})\), with \(|\sigma_p-1|\le1/(p^{3/2}-1)\). The singular series \(\mathfrak S=\sum q^{-5}S_q=\prod_p\sigma_p\) converges absolutely, and the prime-power partial sums equal normalized local counts by writing the finite additive-orthogonality sum by the exact denominator. Together with the explicit bad-prime lower bounds, this gives
\[
                         \mathfrak S\gg H^{-C_0}
\]
for an absolute exponent and \(H=2+R+|\kappa|+\sum_i |a_i|\). The product of bad primes is \(\le 2\prod|B_i|=H^{O(1)}\); the extra \(p^{-8e}\) at measured primes contributes exactly \(R^{-8}\). No uniform asymptotic with unspecified dependence on a discriminant is being inferred from qualitative strong approximation.

## 3. Elementary uniform rank-five weighted count

For precision, this is the usual quadratic major/minor-arc method (compare [Heath-Brown 1996, Section 1 and Theorem 5](https://ora.ox.ac.uk/objects/uuid%3Abbd3c62f-f010-44b5-8be5-87e903fb0084); we do not invoke the homogeneous theorem for the shifted polynomial). The following direct estimates suffice. Write \(F(X)=F_1(X_1)+\cdots+F_5(X_5)\), distributing the constant to one polynomial. Take five nonnegative smooth interval weights \(w_i\), of size and fixed-order derivative norms \(H^{O(1)}\), supported in a small polynomially tight product box about a smooth positive real point \(u^*\) on \(\sum B_i u_i^2=0\). We can arrange \(u_i^*>|a_i|u_5^*+1\) for the first four and \(u_5^*>0\): set \(u_5^*=1,u_2^*=u_3^*=2H,u_4^*=10H^3\) and solve the positive \(u_1^*\). The positive negative-coefficient contribution from the fourth slot gives \(u_1^*\gg H^{5/2}\). The Jacobian in the first slot is bounded above and below by fixed powers of \(H\). Take bump widths \(H^{-C_1}\) with absolute \(C_1\), adjusting the first width and the other four inner widths by an additional polynomial factor if necessary. For all \(P\ge H^{C_2}\), the shifted equation \(P^{-2}F(Pu)=0\) still has a smooth solution through this patch. Solving in the first coordinate over a product inner interval shows directly by coarea that its weighted singular integral \(\mathfrak J_P\gg H^{-C_3}\). All five supports stay away from zero and satisfy the strict positive-root inequalities after substitution \(Z=c+RX\), while the two positive directions force the desired actual lag to be positive by the eventual monotonicity of \(f\).

Set \(S_i(\alpha)=\sum_{u\in\mathbb Z}w_i(u/P)e(\alpha F_i(u))\), so the count is \(\int_0^1\prod S_i\). Put \(Q_0=P^{1/50}\) and \(K=2|B_1|Q_0\). The major arcs are \(q\le K,\ (a,q)=1,\ |\alpha-a/q|\le K/P^2\) on the circle (use integer floors harmlessly); they are disjoint for \(P\ge H^{C_4}\).
* On the complement, apply Dirichlet's lemma to \(2B_1\alpha\), with upper denominator \(P^2/Q_0\). If the approximating denominator were \(\le Q_0\), dividing by \(2B_1\) would put \(\alpha\) on a major arc. It therefore lies between \(Q_0\) and \(P^2/Q_0\), with approximation error \(\le q^{-2}\). The elementary differencing estimate yields \(|S_1|\ll_\epsilon H^{O(1)}P^{1+\epsilon}Q_0^{-1/2}\). For instance after one differencing on an interval of length \(H^{O(1)}P\) bound the sum of \(\min(H^{O(1)}P,\|2B_1\alpha h\|^{-1})\) in blocks of length \(q/2\): points in one block are \(1/(2q)\)-separated, giving \(O((H^{O(1)}P/q+1)(H^{O(1)}P+q\log(2q)))\). Partial summation inserts the smooth weight. For each of the other four factors, \(\int|S_i|^4\ll_\epsilon H^{O(1)}P^{2+\epsilon}\) by the elementary exact difference factorization \(F_i(u)-F_i(v)=(u-v)(B_i(u+v)+b_i)\). Each nonzero difference has divisor-many representations, while the zero difference has \(O(H^{O(1)}P)\). Thus Hölder makes the minor-arc count \(O(H^{O(1)} P^{3-c})\) for some absolute \(c>0\), taking a small fixed \(\epsilon\).
* On a major arc use the residue-class Riemann estimate
\[
 S_i(a/q+\beta)=q^{-1}G_i(a,q) I_i(\beta)+O(H^{O(1)}q(1+P^2|\beta|)),
 \qquad I_i(\beta)=\int w_i(u/P)e(\beta F_i(u))\,du .
\]
It follows from total variation in each residue class; products cost \(O(H^{O(1)}P^4K^2)\) pointwise by telescoping, trivially bounding each other term by \(H^{O(1)}P\). The union length is \(O(K^3/P^2)\), giving \(O(H^{O(1)}P^2K^5)\). The main term factors as the truncated singular series from (2) and the truncated singular integral; note large \(K\) was used for both bounds but does not constrain the actual weights. The tail in (2) is \(O(H^{O(1)}K^{-1/2})\). In the real integral, each \(I_i\ll H^{O(1)} P(1+P^2|\beta|)^{-1}\), by one integration by parts on a support away from zero, where the derivative of \(P^{-2}F_i(Pu)\) is nonvanishing uniformly up to polynomial factors. Consequently extending the product integral to all real \(\beta\) costs \(O(H^{O(1)}P^3 K^{-4})\), and that full integral equals \(P^3\mathfrak J_P\) by the change of variables and Fourier inversion on the locally smooth real pushforward. The tails and product expansion save an absolute power of \(P\).

We have proved the count \(=P^3\mathfrak S \mathfrak J_P+O(H^{O(1)}P^{3-c'})\), \(c'>0\) absolute, with polynomial constants throughout. Pick \(P=H^{C_5}\) at a sufficiently large absolute exponent. A positive weighted count follows, keeping the original residue classes via \(Z=c+RX\). In particular every recorded root is bounded by a fixed power of \(R+|\kappa|+2\). For present purposes the exponent is not optimized. This proof builds an integral solution of the specific shifted equation, rather than multiplying a rational solution by its denominator and accidentally changing \(\kappa\).

## 4. Scope and regression

This upgrade allows arbitrary full finite-depth **single** matching-octet states at fixed \(\kappa\); e.g. every geometric obstruction invoking only extra integrality of the eight roots, no original same-batch/height/early-label restriction, cannot remove any of these allowed states. It does not guarantee actual energy of such lifts above \(n^5\), their mutual exact same-\(t\) compatibility, or a common data-independent small set of available residues. In particular the stronger arbitrary-phase optimization still has to pay the true native weights, not these constructed individual realizations.

[Exact regression](../experiments/check_support_fixed_cubic_octet_lift.js) first generates an actual finite common colour with signed-injective raw and score roles, then searches the four inhomogeneous quadratic variables with \(b\equiv1\) in the indicated chart. For each \(\kappa=1,-5,17,2,-1\), at \(p=29\) it verifies positivity, eight distinct physical integer roots, the exact nonzero old lag on the unchanged integer cubic, and the eight original residues (no rescaling). These small runs verify the arithmetic setup and not uniformity of the asymptotic.
