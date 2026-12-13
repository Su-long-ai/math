# Three balanced CRT axes: an original-stock nonresonant sawtooth estimate

**Proved Fourier receiver.** This gives a uniform one-axis adaptive estimate on the complete original \(X\), not on a subpower-selected subset that may depend on the prime triple. It separates a necessary all-axis resonance. It applies to the three-balanced-prime near-sixth-scale model at \(M=n^{2+o(1)}\). It does not prove that arbitrary score sections are low-frequency raw functions or close the scalar eighth moment.

Let \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), \(P\asymp n^{2/3}\), and take ordered triples of distinct ordinary primes \(p_i,p_j,p_k\in[P,2P]\). Write \(Q=p_i p_j p_k\), \(Q_\ell=Q/p_\ell\), and define the standard raw CRT sawtooth
\[
 \xi_\ell(x)=\frac1{p_\ell}
         \left(Q_\ell^{-1}x\bmod p_\ell\right)\in[0,1).
\]
Here the inverse is in the indicated prime field, and the residue is represented by \(0,\ldots,p_\ell-1\).
Fix distinct integers \(h_j,h_k\), and a weight \(w(x)\) of modulus at most one fixed before the bank (complex is permitted). Also allow a fixed extra modulation \(e(h_0x/Q)\). Put
\[
 \mathcal E_{p_i,p_j,p_k}=\sup_{|\phi|\le1}
      \left|\frac1n\sum_{x\in X}
          w(x)\phi(x\bmod p_i)e(h_j\xi_j(x)+h_k\xi_k(x)+h_0x/Q)\right|,
\]
where \(\phi\) may be different for every triple and is wholly arbitrary, even chosen after viewing \(X\). If \(H=1+|h_j|+|h_k|+|h_0|\) and \(H<P/4\), then
\[
 \boxed{\qquad
  \mathbb E_{p_i,p_j,p_k}\mathcal E_{p_i,p_j,p_k}^{\,2}
       \ \ll\ \frac{H(M+P^3)}{nP^2}\,(\log(3P))^3 .
        \qquad}                                                          \tag{1}
\]
At critical height this is \(H n^{-1/3+o(1)}\). It does not require any doubling, any kernel statement for an associated score set, or any raw additive-energy assumption.

## 1. Keep the whole adaptive frequency list

Expand \(\phi\) on the \(p_i\)-group. Its vector of normalized Fourier coefficients has squared \(\ell^2\) norm at most one, so Cauchy gives
\[
 \mathcal E_{p_i,p_j,p_k}^{\,2}
   \le \frac1{n^2}\sum_{h_i\bmod p_i}
            \left|F_X\!\left(\frac{A+h_0}{Q}\right)\right|^2,\qquad
  F_X(\theta)=\sum_{x\in X}w(x)e(\theta x),
\]
where \(A\) is the CRT integer with
\(A\equiv h_\ell\bmod p_\ell\) for \(\ell=i,j,k\). In particular the frequencies are **not** reduced to one convenient fixed \(h_i\). Dividing out \(p_j\) in \(A-h_j\), we may write
\[
             \frac{A+h_0}{Q}
                     \equiv \frac{m}{p_i p_k}+\frac{h_j+h_0}{Q}\pmod1,
          \qquad m=(A-h_j)/p_j .
\]
Note \(m\not\equiv0\bmod p_k\) because \(|h_k-h_j|<p_k\).

We bound the number of frequencies, **with multiplicity over both the bank tuple and all \(h_i\)**, in any cyclic interval of length \(P^{-3}\).

* If \(h_i\not\equiv h_j\bmod p_i\), then \(m/(p_i p_k)\) is a reduced fraction of denominator \(\asymp P^2\). Such fractions have pairwise cyclic distance \(\gg P^{-4}\); after accounting for the \(O(H/P^3)\) shift, there are \(O(HP)\) possible fractions in the interval. Each fixes the unordered denominator primes, with at most two assignments to \(i,k\). It also fixes \(p_j\bmod p_k\) by
\[
                       p_j m\equiv h_k-h_j\pmod {p_k}.
\]
Since the banks are comparable, there are only \(O(1)\) possible \(p_j\). Finally \(h_i\equiv h_j+p_jm\bmod p_i\) is forced.
* If \(h_i\equiv h_j\bmod p_i\), the rational part reduces to \(m'/p_k\) with \(m'=m/p_i\) and \((m',p_k)=1\). Distinct such fractions have separation \(\gg P^{-2}\), hence at most \(O(1+H/P)\) fall in the widened interval. Each fixes \(p_k\). For each \(p_i\) the congruence
\[
                    p_ip_jm'\equiv h_k-h_j\pmod{p_k}
\]
again fixes at most \(O(1)\) possible \(p_j\). This is \(O(P(1+H/P))=O(HP)\) multiplicity in total.

Thus the full list has cluster bound \(O(HP)\) at spacing \(P^{-3}\). Partition the list into \(O(HP)\) circularly separated sublists (or use alternate intervals in a fixed grid and separately pay endpoint wrap). The standard additive [large sieve](https://doi.org/10.1112/S0025579300004708) with support \([-M,M]\) then gives total squared mass at most \(O(HP(M+P^3)n)\). Divide by \(n^2\) and the \(\gg P^3/(\log(3P))^3\) ordered distinct prime triples to prove (1). This is an ordinary Fourier sum with the original fixed physical weight; no claim is made for independently modified raw weights in every triple.

## 2. Conditional free-axis form, and exact resonances

For fixed bounded-complexity smooth periodic test functions \(A,B\) in the two **other** raw sawtooth axes, (1) shows on typical critical-height triples
\[
 \begin{split}
  &\frac1n\sum_{x\in X}w(x)\phi(x\bmod p_i) A(\xi_j(x))B(\xi_k(x))\\
  &\quad=\frac1n\sum_{x\in X}w(x)\phi(x\bmod p_i)
        \int_0^1 A(z)B(x/Q-\xi_i(x)-z)\,dz+O(n^{-c}),
 \end{split}
\]
for some fixed \(c>0\) depending on the fixed complexity and uniform in \(\phi\), after a harmless reduction of the exponent. To verify the equality, expand the two outer coordinates. Distinct Fourier indices have (1), whereas equal indices \(h_j=h_k=h\) contribute the **exact** identity
\[
                    e(h(\xi_j+\xi_k))
                              =e(h(x/Q-\xi_i)).
\]
The RHS integral retains precisely these resonances. Truncate to \(|h_\ell|\le n^{\eta}\) for an absolute sufficiently small \(\eta>0\), use Markov and a union bound over the bounded-polynomial-size frequency list, then sum fixed smooth coefficient tails. An extra smooth factor of \(x/Q\) with bounded complexity is available by including the \(h_0\) frequency. For powers of the actual bounded sawtooth, smooth only in a small strip near its endpoint, approximate by Fejér means, and use (1) with one outer index zero and \(\phi=1\) to pay the marginal strip mass on the whole original \(X\). The singular strip costs its width plus the same power error and remains affordable for arbitrary \(|\phi|\le1\). This proves the conditional form also for fixed powers of each of the two outer raw sawteeth.

It is essential not to call the three axes unconditionally independent. With equal three indices their product character is exactly \(e(h x/Q)\), often large. This remains true even if every individual and subproduct residue projection has full cardinality exponent. The test above gives **weak Fourier independence in the free outer axis**, against every adaptive function of one marked axis, while respecting this raw \(x/Q\) resonance.

An arbitrary subset of size \(n^{1-o(1)}\) selected after all prime and residue readings may correlate with the same fixed modes at constant strength; (1) does not apply after that replacement. In a true CRT decomposition for \(0\le x<Q\) the raw carry is an explicit floor of the sum of the raw sawteeth and may be handled with suitable deterministic cutoffs. The score carry, or arbitrary high-frequency univariate sections of the true score residues, cannot be folded into the two bounded-complexity outer functions without further proof. In particular this does not supply a positive nonzero polarization signal at a specified central winner.


## 3. A different estimate: two arbitrary axes and one independent cubic harmonic

Here is a receiver that does not expand the possibly high-frequency functions on the two adaptive axes. Fix \(0<\alpha<\rho\), two distinct ordinary primes \(p,q\asymp n^\alpha\), and an independent third prime \(r\asymp n^\rho\). The CRT choice \((\alpha,\rho)=(3/5,4/5)\) gives \(pqr\asymp n^2\), but this product condition is not needed for the assertion below. Let \(f\) be the fixed cubic, with polynomial raw height; restrict to an injective integer tail, discarding the bounded complement. Let
\[
 U_{p,q,r}(h)=
 \sup_{|\phi|,|\psi|\le1}\left|\frac1n\sum_{x\in X}
     \omega_{p,q,r}(x)\phi(x\bmod p)\psi(x\bmod q)e_r(hf(x))\right|,
 \qquad h\in\mathbb F_r .
\]
Each of \(\phi,\psi\) can change arbitrarily with \(h\) and the whole bank. The physical coefficient \(|\omega_{p,q,r}(x)|\le1\) is arbitrary after selecting the primes, but must stay fixed as \(h\) runs over \(\mathbb F_r\). It may include a centered true exponential \(e(\theta_{p,q,r}f(x))\) or any fixed gate on the third residue.

Given a fixed small \(\varepsilon>0\), outside an \(O(n^{-c\varepsilon})\) fraction of the first two prime banks, uniformly in that physical coefficient,
\[
 \mathbb E_{r}\mathbb E_{h\bmod r} U_{p,q,r}(h)^4
       \ll L\left(n^{\,3\alpha-2+O(\varepsilon)}
                  +n^{\,\alpha-\rho+O(\varepsilon)}
                  +n^{-c\varepsilon}\right).                              \tag{2}
\]
Thus for \(0<\alpha<\min(2/3,\rho)\), this is a fixed power saving (choose \(\varepsilon\) small). One can exclude \(h=0\) at no additional error other than the factor \(r/(r-1)\).

**Exact trace count.** Typical ordinary primes satisfy
\[
 E_p(X),E_q(X)\ll L(n+n^2/p),
 \qquad E_p(X)=\#\{x,y\in X:x\equiv y\bmod p\},
\]
up to any fixed \(n^\varepsilon\) Markov allowance, by applying a divisor bound to each nonzero physical difference. Delete raw residue classes with degree \(>d=n^{1-\alpha+2\varepsilon}\) from these two axes. This costs at most \(L n^{1-\varepsilon}\) roots in the indicated typical bank. The entire original normalized sum therefore incurs error at most \(L n^{-\varepsilon}\), uniformly in both tested factors. The retained roster depends on \(X,p,q\), not the independent prime or harmonic.

On the retained roster, make a \(p\times q\) matrix \(B_h\) with an entry for each raw residue pair and with all its actual roots summed, using coefficients \(\omega_{p,q,r}(x)e_r(hf(x))\). No injectivity in the pair of raw residues is needed. The largest tested bilinear form is at most \(\sqrt{pq}\|B_h\|_{\mathrm{op}}\). Pointwise
\[
    \|B_h\|_{\mathrm{op}}^4
         \le \operatorname{tr}((B_hB_h^*)^2).
\]
Expand the trace in physical roots, then average over \(h\) before taking absolute values. Its terms are the actual closed four-step raw CRT walks, with successive matching alternating between \(p\) and \(q\); the surviving walks satisfy
\(\Delta=f(x_1)-f(x_2)+f(x_3)-f(x_4)\equiv0\bmod r\).
Ignoring closure, the number of walks is at most \(nd^3\). If \(\Delta\ne0\) as an integer, independent prime averaging retains at most an \(L/r\) fraction, by polynomial height.

If \(\Delta=0\) as an integer and \(x_1\ne x_2\), fix the first two adjacent roots in at most \(nd\) ways. The nonzero true difference \(f(x_4)-f(x_3)\) is fixed. Its number of ordered binary representations is at most \(L\): \(x_4-x_3\) is a signed divisor of it, and for each nonzero gap the equation in the other unknown is quadratic with a nonzero leading coefficient. If \(x_1=x_2\), injectivity gives \(x_3=x_4\); the walk forces one of the two raw residue matches between these physical roots, so again at most \(nd\) choices. Therefore the average trace is at most \(L(nd+nd^3/r)\). Multiplying by \((pq)^2/n^4\) actually gives first term \(n^{3\alpha-2+O(\varepsilon)}\), second \(n^{\alpha-\rho+O(\varepsilon)}\). In the range needed here use \(0<\alpha<2/3\), for which both save a fixed power. For \((3/5,4/5)\) both exponents are exactly \(-1/5\) before the small deletion losses.

**Boundary and the missing third singular mode.** If one also permits an arbitrary third factor \(\chi(x\bmod r;h)\) depending on \(h\), this proof no longer applies. In particular, for a possible exact-score CRT model \(f(x)=v_p(x\bmod p)+v_q(x\bmod q)+v_r(x\bmod r)+\sigma(x)\), the insertion \(e_r(-h v_r(x\bmod r))\) changes the trace frequency to the alternating sum of \(f-v_r\). Along the very same alternating walk the \(v_p,v_q\) contributions cancel exactly, leaving the alternating sum of the small genuine carry \(\sigma\). That new sum need have no cubic-difference divisor bound at all. Thus (2) is a two-arbitrary-axis Fourier estimate, not a three-arbitrary-axis decoupling or a contradiction to a near-sixth model. It is also separate from the raw large sieve in (1) and from the true old-prime scalar-moment receivers.
