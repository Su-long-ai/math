# An extra modular score row chosen after all four true source roots

**Proved: a genuine fixed-power receiver, not a supply. The unrestricted \(n^5\) bound remains OPEN.** Let \(f\in\mathbb Z[X]\) be a fixed cubic, \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\ge1\), \(S(x)=f(x)\), \(F(t)=\sum_{x\in A}e(t S(x))\), \(T=\int_{\mathbb T}|F|^8\). Write \(L=M^{o(1)}\) for factors that can throughout be replaced by \(O_{f,\epsilon}(M^\epsilon)\). For a prime \(p\) put
\[
 \rho=\frac1n\max_{r\bmod p}|\{x\in A:S(x)\equiv r\bmod p\}|.
\]
In the original equation \(\sum_{i=1}^4 S(x_i)=\sum_{i=1}^4 S(y_i)\), **after seeing the entire ordered source tuple** \(x=(x_1,\ldots,x_4)\), choose an affine test
\[
             \sum_{j=1}^4 a_j(x) S(y_j)\equiv b(x)\pmod {p^h}.
\]
All coefficients, offset and even \(h\ge1\) may depend on the source, with no height restriction. The only condition is that the target coefficients are not all equal modulo the chosen modulus. If \(N\) counts the genuine ordered integer octets passing their test, then
\[
 \boxed{\quad N\le L n^6
      \left(\sqrt{\rho}+\left(\frac{T}{n^6}\rho\right)^{1/4}\right).\quad}        \tag{1}
\]
The exponent \(1/4\) on the last product is from two different Cauchy estimates; the first term is not \(1/p\). Taking up to \(J\) tests per source costs at most a factor \(J\).

For \(p\asymp n\), polynomial \(M\) in \(n\) and raw class cap \(n^{o(1)}\), we get \(N\le n^{23/4+o(1)}\) unconditionally since \(T\le L n^6\) and \(\rho\le n^{-1+o(1)}\). If this receiver covers \(T/n^{o(1)}\) octets (including by a subpower menu), then \(T\le n^{17/3+o(1)}\). The latter inference also works on an average balanced prime bank without a supplied raw class cap; see §5. None of this grants such a test for a general tuple. The two true third-point readings of the [geometric decoder](original-two-true-secant-readings-fifth-scale-decoder.md) are not silently replaced by linear rows here.

## 1. Binary multiplicities and a one-prime reduction

For every integer \(t\),
\[
 \#\{(u,v)\in A^2:S(u)+S(v)=t\}\le L ,
\quad
 \#\{(u,v)\in A^2:S(u)-S(v)=t\}\le L\quad(t\ne0).                        \tag{2}
\]
For the second, \(u-v\) divides \(t\), and fixing this nonzero divisor leaves a quadratic. For the first, write \(f(X)=aX^3+bX^2+cX+d\). Then \(27a^2 f(x)=z^3+\kappa z+c_0\) with \(z=3ax+b,\ \kappa=9ac-3b^2\) and a constant \(c_0\). The two transformed inputs sum to a divisor of \(27a^2t-2c_0\) when this right side is nonzero; each divisor leaves a quadratic. At zero both inputs must be bounded in terms of \(f\), since on the positive half-line \(f\) is bounded on one side and tends to infinity on the other. This is why we state the receiver for positive raw inputs. Representations of any **one** score are at most three. If \(r_j(z)\) denotes the true number of ordered \(j\)-fold score sums, then
\[
       r_3\le Ln,\quad r_4\le Ln^2,\quad
       T=\sum_z r_4(z)^2\le Ln^6,\quad T_4=\int|F|^4\le Ln^2.            \tag{3}
\]

At a given source of sum \(z\), subtract \(a_1(x)z\) from the right and subtract \(a_1(x)\) from all coefficients. Divide by their maximal common \(p\)-power \(p^e\) with \(e<h\); the test is empty if the adjusted right side is not divisible by \(p^e\). Reduction modulo \(p\) now gives an affine test with coefficients not all the same in \(\mathbb F_p\). We need only bound the enlarged stock in this one field. At each \(z\) take the best test over the field, namely one maximizing the number of target quadruples of sum \(z\) accepted. This can only increase the total, even if the initial choices were completely different for sources of the same sum. All choices below therefore depend on \(z\), not on a particular representation.

If two of the four coefficients agree, subtract their common value times \(z\); now at most two slots occur in the test. Choose the other exceptional slot freely, if necessary a slot with zero coefficient, then choose a nonzero-coefficient slot in at most \(n\rho\) ways. By (2) at most \(L\) completions remain. This costs \(Ln^6\rho\) overall. For the remaining totals all coefficients are distinct. Normalize by translating and rescaling in the field to put the test in the form
\[
       S(y_2)+\alpha_z S(y_3)+\beta_z S(y_4)=b_z \quad(\bmod p),
               \qquad \alpha_z\notin\{0,1\}.                          \tag{4}
\]
In particular there are no all-distinct cases for \(p=2,3\).

## 2. Weighted two-step paths enforce a common direction on heavy mass

Write \(\mu_z=r_4(z)/n^4\), a probability of maximum at most \(L/n^2\). For (4) let \(g_z\) be the number of passing targets at \(z\), and let \(\mu_\alpha=\sum_{z:\alpha_z=\alpha}\mu_z\), summing only over the all-distinct classes. For any subfamily \(\mathcal D\) of those totals put
\[
                 u_{\mathcal D}=n^{-2}\sum_{z\in\mathcal D}\mu_z g_z .
\]
Its contribution to the enlarged count is \(n^6u_{\mathcal D}\). To each **ordered true triple** \(y_1,y_2,y_3\) assign the sum of \(\mu_z\) over its passing fourth-root completions with \(z\in\mathcal D\), counting completions individually. The sum of these weights is \(n^2 u_{\mathcal D}\). By Cauchy their squared sum is at least \(n u_{\mathcal D}^2\).

Expand by the two completed totals \(z,z'\), using the very same triple. The diagonal \(z=z'\) costs at most \(3\sum_z\mu_z^2 r_4(z)\le L\), since equal fourth scores have multiplicity at most three. At \(z\ne z'\), the ordered completing roots \(w,w'\) satisfy \(S(w)-S(w')=z-z'\), hence have only \(L\) choices by (2). The common triple has exact score sum \(\sigma=z-S(w)=z'-S(w')\). If \(\alpha_z\ne\alpha_{z'}\), subtracting (4) for the two completions fixes the residue of \(S(y_3)\) in the field. There are \(\le n\rho\) choices, after which (2) leaves at most \(L\) choices for \(y_1,y_2\). For \(\alpha_z=\alpha_{z'}\) use the unconditional triple bound \(Ln\). Consequently
\[
     u_{\mathcal D}^2\le L
            \left(\rho+\sum_\alpha
                    \left(\sum_{z\in\mathcal D:\alpha_z=\alpha}\mu_z\right)^2
            \right),                                                     \tag{5}
\]
where \(1/n\le\rho\) absorbs the diagonal. This uses the exact nonzero **integer difference** \(z-z'\); a modular difference would not give (2).

## 3. One common direction, with the fourth coefficient and offset still arbitrary

For fixed \(\alpha\notin\{0,1\}\), let
\[
 R_\alpha(\sigma)=\max_{t\bmod p}
     \#\{y_1,y_2,y_3\in A:\ \sum_{i=1}^3 S(y_i)=\sigma,\
          S(y_2)+\alpha S(y_3)=t\bmod p\}.
\]
The maximum may be taken separately at every integer \(\sigma\). With \(v\) uniform modulo \(p\) and \(\theta\) uniform on the circle, summing squares over **all** \(t\) and using orthogonality gives
\[
 \|R_\alpha\|_2^2
    \le \mathbb E_{v,\theta}|F(\theta) F(\theta+v/p)F(\theta+\alpha v/p)|^2
    \le n^2\rho T_4\le L n^4\rho .                                       \tag{6}
\]
Indeed Cauchy splits the integral into the square roots of the integrals with powers \((4,0,2)\) and \((0,4,2)\). After shifting \(\theta\) in the second, the last factor has a nonzero slope \(\alpha\) or \(\alpha-1\) in \(v\). For every \(\theta\) its average is bounded by the sum of squared score-class sizes, at most \(n^2\rho\).

On the whole class \(\alpha_z=\alpha\) we have \(g_z\le\sum_{w\in A}R_\alpha(z-S(w))\), without treating \(\beta_z\) or \(b_z\) as constant. By the triangle inequality in \(\ell^2\) and then Cauchy,
\[
  \sum_{z:\alpha_z=\alpha} r_4(z)g_z
       \le \sqrt{T_\alpha}\ n\|R_\alpha\|_2
       \le L n^3\sqrt{\rho T_\alpha},
  \qquad T_\alpha=\sum_{z:\alpha_z=\alpha} r_4(z)^2 .                     \tag{7}
\]

## 4. Combining the two bounds

For \(0<\eta\le1\) the classes with \(\mu_\alpha<\eta\) together cost at most \(Ln^6\sqrt{\rho+\eta}\) by (5). There are at most \(1/\eta\) heavier classes. By (7) and Cauchy their total is at most \(Ln^3\sqrt{\rho T/\eta}\). Use \(\eta=(\rho T/n^6)^{1/2}\); if this is greater than one the claimed bound follows from (3). Including repeated coefficients proves (1).

Notice that shifting and rescaling (4) was legitimate for **exact congruence**, not for a physical short interval modulo \(p^h\). For arc tests with fewer early anchors see [the multiscale argument](original-multiscale-rational-arc-sieve-on-true-octets.md).

## 5. Conditional consequence over the balanced prime bank

Suppose \(M\le n^{C}\) for fixed \(C\). Each \(x\in A\) has only \(O_{f,C}(1)\) distinct primes \(p\asymp n\) dividing any one nonzero difference \(S(x)-S(y)\); zero differences have multiplicity at most three. Thus the average over all primes in a fixed balanced dyad of the size of the score class of this \(x\) is \(O_{f,C}(\log(3n))\), uniformly in \(x\). For a fixed \(\epsilon>0\), the average fraction of the actual \(T\) octets touching a class of size \(>n^\epsilon\) is \(O_{f,C}(n^{-\epsilon}\log(3n))\) by Markov and a sum over the eight positions. This requires no evenness of the octet weights on the input.

If menus of at most \(n^{o(1)}\) tests per source capture at least \(T/n^{o(1)}\) octets on average over this same bank, choose one prime where at least \(T/n^{o(1)}\) captured octets remain after deleting those touching heavy classes. Apply (1) on the surviving alphabet. The proof works with upper normalizer \(n\) even for a smaller surviving set: the class cap \(n^\epsilon\) allows \(\rho=n^{-1+\epsilon}\), \(\sum\mu_z\le1\), and the new eighth moment is at most \(T\) by counting. It follows that
\[
            t:=T/n^6\ \le\ n^{o(1)}
               \left(n^{-1/2+\epsilon/2}+(t n^{-1+\epsilon})^{1/4}\right).
\]
Hence \(t\le n^{-1/3+\epsilon/3+o(1)}\), and letting \(\epsilon\) tend to zero gives the stated \(17/3\). The same reasoning applies to any fixed positive fraction of the primes in the dyad.

**Boundary.** For pure cubes on \(A=[n]\), \(T\gg n^5\) by the four-sum range. After seeing four true source roots one may set, for example, \(S(y_1)\equiv S(x_1)\bmod p\); this captures at least \(n\) times the true sixth moment, not necessarily a fixed proportion. Conversely on a sparse high-lift input with every score zero modulo one particular \(p\), the same test captures everything and (1) has \(\rho=1\), correctly giving no saving. The [finite checks](../experiments/original_multiscale_owner_rows.py) exercise all-distinct adaptivity, repeated coefficients and nonunit lifting. The missing step for a stronger conclusion is either to supply a small menu from the original excess or to improve (5)–(7) on simultaneously sparse classes. No fifth-power upper bound is claimed.
