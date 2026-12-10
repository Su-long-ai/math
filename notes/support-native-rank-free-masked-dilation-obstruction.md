# Rank-free masked cubic dilation and a critical-height obstruction to a generic common core

**Unrestricted eighth moment OPEN.** On the real cubic alphabet there is a uniform coefficient-free collision bound for **linear** dilation by actual primes, after a genuine prime-by-prime raw-residue dictionary. This gives a precise rank-free multiplier/shift requirement, valid for the actual 18-root compact model whenever those masks are supplied. The second half gives a polynomial-height small-doubling construction that does not have even a dense masked dilation incidence; thus small doubling and all fixed-fold growth alone cannot supply the required core. The construction is not claimed to contain the nearly full set of genuine cubic scores of the original stock.

## 1. The rank-free masked receiver, including nonpure cubics

Use \(f(x)=x^3+\kappa x\) after the usual fixed affine normalization, with \(n\) distinct true roots in an injective tail, \(\kappa\) fixed and all supplied integers of polynomial height \(M^{O(1)}\). The positive/negative tail partition and the bounded exceptional range give the usual fixed-factor reduction. Let \(\mathcal P\) be any genuinely supplied set of \(J\) primes and \(D_0,D_1\subset\mathbb Z\) any finite integer hosts, \(f(A)\subset D_0\), \(|D_1|=W\). Let
\[
            \mathfrak B\subset\mathcal P\times\mathcal Z
\]
be any static set of admissible prime/shift pairs for which
\(f(A)+p z\subset D_1\) whenever \((p,z)\in\mathfrak B\). No product, rank, or regularity assumption on this rectangle mask is needed. For example \(D_1=D_0+D\) if \(p z\in D\) for every allowed pair. Write \(I\) for the number of actual \((x,p,z,d)\) with \(d=f(x)+pz\) on the masks below. Also let
\[
 B_2=\big|\{(z,z'):z\ne z',\ \exists p\ \ (p,z),(p,z')\in\mathfrak B\}\big|.
\]
For polynomials not initially depressed monic, either build the hosts after the fixed normalization, or apply the fixed integral affine change on the score host and the corresponding fixed dilation on the shift host.

For each \(p\) and each occupied \(f\)-score residue modulo \(p\), keep only the one underlying raw residue with the largest actual number of roots. A monic cubic has no more than three underlying residues at any such score value; consequently this genuine **prime-dependent** root dictionary retains at least \(n/3\) true roots for every prime, and any two retained roots having the same score residue have the same raw residue. There is no derivative-unit premise for linear dilation. The retained count is \(n|\mathfrak B|/3\le I\le n|\mathfrak B|\). One must not demand that the dictionaries coincide across primes.

At fixed \((p,d)\), a pair of different incidences gives
\[
     f(x)-f(x')=p s,\qquad s=z'-z\ne0,\qquad x-x'=p j,\ j\ne0.
\]
Here \(s\ne0\) follows from actual score injectivity and from the fact that the incidence variables \((x,z)\) at a fixed \((p,d)\) differ. The latter raw divisibility follows from the chosen dictionary, not from assuming the cubic permutation property. Thus \(j\mid s\) and
\[
                    x^2+xx'+x'^2=s/j-\kappa .
\]
For each fixed nonzero integer \(s\), there are at most \(L=M^{o(1)}\) possibilities for \(j,x,x'\) by the divisor bound and the positive definite Eisenstein norm representation count (a zero right side has one pair, a negative one none). Each gives at most one prime \(p=(x-x')/j\). This bound is over the **entire bank**, not per \(p\); it uses neither genus uniformity nor a homogenization of the linear \(\kappa x\) term. In particular the same proof applies to pure cubes. For each ordered pair \(z,z'\) present in any common mask, there are at most \(L\) off-diagonal collisions. Hence Cauchy–Schwarz at \((p,d)\) gives
\[
             I^2\le J W(I+L B_2),\qquad
 \boxed{\quad n\ll L\left(\frac{JW}{|\mathfrak B|}
                 +\frac{\sqrt{JW B_2}}{|\mathfrak B|}\right).\quad}         \tag{1}
\]
The numerical \(L\)'s absorb fixed constants and, if the bank is described by its dyadic **scale** rather than cardinality, ordinary prime-log losses. If \(\rho=|\mathfrak B|/(J|\mathcal Z|)\), the coarser form is \(n\ll L(W/(\rho |\mathcal Z|)+\rho^{-1}\sqrt{W/J})\). A near-complete mask thus needs both \(|\mathcal Z|\gg W/n\) and \(J\gg W/n^2\), with power slack for an exclusion. Simply producing many large individual \(Z_p\)'s does not pay: if those lists are disjoint then \(B_2=\sum_p |Z_p|(|Z_p|-1)\) and the cross-prime \(J\) impulse vanishes. This is a scope statement about the presently required compact **shift core**, not another assertion of actual residue/Weyl cancellation on the unrestricted native stock.

As one elementary example, in a supplied fixed-rank proper GAP of volume \(W_0\) and sides \(H_i\), its centered subbox with sides \(1+\lfloor(H_i-1)/(C J_\mathrm{scale})\rfloor\) gives \(|\mathcal Z|\gg_r W_0/J_\mathrm{scale}^{\,r}\) and all \(p\asymp J_\mathrm{scale}\) shifts stay in a fixed enlargement of the GAP of volume \(O_r(W_0)\). Then (1) optimizes at \(J_\mathrm{scale}\asymp W_0^{1/(2r+1)}\), yielding \(M^{o(1)} W_0^{r/(2r+1)}\). The main nonproper-GAP coordinate proof is a separate route; no nonproper box injectivity is attributed to this example.

## 2. Small doubling at critical integer height does not produce a dense mask

Fix \(0<\delta<1\) and any fixed fold \(m\ge1\). There exist integer sets \(\mathcal K\) with size \(W=n^{3-\delta+o(1)}\), height at most \(n^6\), doubling \(n^{o(1)}\) and \(|s\mathcal K-t\mathcal K|\le W n^{o(1)}\) for every fixed \(s,t\), having the following property on \(D=m\mathcal K-m\mathcal K\):
\[
 \boxed{\quad
    |\{(p,z)\in\mathcal P\times Z:pz\in D\}|
             \le n^{o(1)}\big(|\mathcal P|+|Z|\big)
       \quad}                                                             \tag{2}
\]
for **all** positive integer multiplier sets \(\mathcal P\) and integer shift sets \(Z\). In particular there is no nonzero common \(Z\) and prime bank, both power-large, with full or subpower-loss incidence density. This does not appeal to ordinary gaps in a Cantor progression or presume coordinates stay carry-free under large dilation.

Take \(r=\lfloor\sqrt{\log n}\rfloor\), \(L_0\) chosen with \(L_0^r=W\asymp n^{3-\delta+o(1)}\), so \(r,L_0=n^{o(1)}\); choose small fixed \(\gamma>0\) such that \((3-\delta)(2+\gamma)<6\). Pick independent integers \(w_i\) uniform in \([1,H]\), \(H=\lfloor W^{2+\gamma}\rfloor\), and put
\[
       \mathcal K=\left\{\sum_i a_i w_i:0\le a_i<L_0\right\},
                    \qquad P_0=W^{\,1+\gamma/3}.
\]
The coefficient box of \(D\) has all \(|a_i|\le mL_0\), of size \(W n^{o(1)}\), and actual output heights are \(Y=O_m(rL_0H)<n^6\). To ensure properness of \(\mathcal K\), union bound the \(W n^{o(1)}\) nonzero difference vectors from its coefficients; each gives an integer linear equation in independent \(w_i\) of probability at most \(H^{-1}\) by conditioning all but a nonzero coordinate. Thus properness holds with probability \(1-o(1)\). The doubling and fixed-fold upper bounds follow directly from coefficient box volume, no need for further properness.

Choose a fixed integer \(k>1+4/\gamma\). For every \(k\)-tuple of linearly independent coefficient vectors \(\mathbf a_i\in[-mL_0,mL_0]^r\), their \(k\)-tuple of scores \(\mathbf a_i\cdot \mathbf w\) has point probabilities at most \(H^{-k}\): condition all coordinates of \(\mathbf w\) except an invertible \(k\times k\) minor. There are at most \(W^{k+o(1)}\) such tuples of vectors.

* **Small multipliers.** For any fixed such rank-\(k\) tuple, count the distinct score vectors of the form \((p_1z,\ldots,p_kz)\) with \(1\le p_i\le P_0\), \(z\ne0\). If \(\max_i p_i\asymp P\) there are \(O_k(P^k)\) ordered multipliers and \(O(Y/P)\) possible nonzero integers \(z\). Over dyadic \(P\le P_0\), the probability of any such tuple is \(\ll_k n^{o(1)}(P_0/H)^{k-1}\). Union over the coefficient tuples costs \(W^{1-(2\gamma/3)(k-1)+o(1)}=o(1)\).
* **Large multipliers.** For fixed \(p>P_0\), the number of possible tuples of outputs each a **nonzero** multiple of \(p\) is at most \(O_k((Y/p)^k)\), zero if \(p>Y\). The union probability over all integers \(p>P_0\) and all the coefficient tuples is \(\ll_k W^{k+o(1)}\sum_{p>P_0}p^{-k}=W^{1-(\gamma/3)(k-1)+o(1)}=o(1)\). Here the sum can indeed be over all integers; no use of the prime number theorem is hidden.

Fix an actual \(\mathbf w\) satisfying these three simultaneous conditions. For any fixed nonzero \(z\), choose one witness coefficient vector for each different \(p\le P_0\) with \(p z\in D\). These vectors are distinct because the scores \(p z\) are; their rank is \(<k\) by the small-multiplier upper. The intersection of a rank \(j<k\) vector subspace with the coefficient box has at most \((2mL_0+1)^j=n^{o(1)}\) integer points by coordinate projection onto an injective set of \(j\) coordinates. Thus each nonzero \(z\) is compatible with only \(n^{o(1)}\) small \(p\). For each large \(p\) the same reasoning on distinct nonzero multiples \(p z\in D\) gives only \(n^{o(1)}\) possible \(z\). Sum these two degree bounds, and include the degenerate \(z=0\) at trivial cost \(|\mathcal P|\). This proves (2). The proof can require any fixed maximum fold, or even allow \(m=n^{o(1/r)}\) with slack, but it forbids no conclusion using extra information about **which** actual scores and lag names lie in the container. It is an obstruction only to obtaining a useful common dilation mask from quantitative compactness alone.

## 3. Literature scale check

The original [Shkredov–Solymosi, Lemma 11, arXiv:2005.11559v1](https://arxiv.org/pdf/2005.11559) gives a common interval of **dilates** \([d^\ell]\cdot Z\subset 2\mathcal K-2\mathcal K\) with \(|Z|\ge|\mathcal K|\exp(-C\ell^3d^2\log^2 K_{\rm dbl})\). It is not an interval sumset statement, and even with fixed \(K_{\rm dbl}>1\) this bound guarantees at best \(\log(d^\ell)=O((\log W)^{1/3})\) before the lower bound becomes trivial, optimizing \(d\ge2\). Merely \(\log K_{\rm dbl}=o(\log n)\) need not even make its basic loss small. The primary [Heath–Brown, Theorem 1.3, arXiv:2601.07817v1](https://arxiv.org/html/2601.07817v1) proves a uniform primitive diagonal ternary cubic count; it is a valid pure-cube tool, but the masked linear-dilation receiver (1) does not require such a cubic-power multiplier or a nonpure analogue of that theorem.

The 18-root compactness proposition supplies bounded-fold additive growth but neither the common shift incidence of (1) nor a fixed-rank GAP. The bounded-torsion Marton theorem concerns groups of bounded exponent, and applying it to an integer reduction at modulus growing as a power of the height does not produce a fixed-rank integer progression with controlled volume. A genuinely extra consequence of the original physical score/lag stock is needed to escape (2).
