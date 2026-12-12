# A real short-angle menu cannot cover a balanced bank of primitive deep fractions

**PROVED elementary frequency-side receiver; not a moment upper.** For any fixed integer \(k\ge2\), any \(\sigma>0\), and any real circle centre \(d\), the number of primes \(p\in[P,2P]\) for which **some primitive** fraction satisfies
\[
       \left\|d-\frac{a}{p^k}\right\|\le C P^{-k-\sigma},
                      \qquad p\nmid a,
\]
is \(O_{C,k,\sigma}(P^{1-\kappa})\) for a fixed \(\kappa>0\). The numerator is freely chosen separately at every prime. Consequently a menu of \(P^{\kappa/2}\) such short physical arcs cannot cover a bank of \(P^{1-o(1)}\) genuinely primitive deep winners, even when the menu is chosen after the full bank. This applies to actual \(a/p^3\) displacements. It does not say that a genuine supplied high \(H(d_p)\) at each prime yields a dense bank of high different-denominator \(H\) values.

## 1. On the minor alternative count all integers, not just primes

We may shrink \(\sigma\) to \(\min(\sigma,1/4)\). Any candidate has
\(\|d p^k\|\le C'P^{-\sigma}\). Set \(u=\sigma/100\), \(V=\lfloor P^u\rfloor\), and apply Dirichlet to each \(j d\), \(1\le j\le V\), with denominator ceiling \(\lfloor P^{k-u}\rfloor\). Write
\[
      |j d-b_j/q_j|\le (q_j\lfloor P^{k-u}\rfloor)^{-1},
         \qquad (b_j,q_j)=1.
\]
If all \(q_j\ge P^u\), the classical degree-\(k\) Weyl estimate has bracket
\(q_j^{-1}+P^{-1}+q_jP^{-k}\ll P^{-u}\); see equation (1.8) in [Wooley's statement of the Weyl estimate](https://doi.org/10.1017/S1474748026101935). Apply it to each endpoint of the interval of summation, using any fixed arbitrarily small \(\varepsilon\). Thus uniformly
\[
      \left|\sum_{P<m\le2P}e(jd m^k)\right|
          \ll_{k,u}P^{1-u\,2^{-k}} .
\]
Use the nonnegative Fejér kernel of order \(V\), which is \(\gg V\) on \(\|x\|\ll P^{-\sigma}\) for large \(P\). Its sum over these integers is at most
\(O(P+V P^{1-u2^{-k}})\), from its triangle coefficients. There are \(O(P^{1-u2^{-k}})\) candidates. No Weyl estimate restricted to primes was assumed.

## 2. On the major alternative use actual primitivity

Some \(q_j<P^u\) supplies \(d=b/s+\eta\) in lowest terms (on a real representative), with
\(s\le V P^u\le P^{2u}\) and \(|\eta|\ll P^{-k+u}\). Put \(T=|\eta|P^k\). For \(T\ge P^{-\sigma/2}\), fix a residue class \(\ell\bmod s\). The condition on \(m\) is now
\[
                  \|b\ell^k/s+\eta m^k\|
                                      \le C' P^{-\sigma}.
\]
Over \([P,2P]\) the monotone function on the left before taking the norm has derivative comparable to \(T/P\), and its range hits \(O_k(1+T)\) integer intervals. The admissible real \(m\)'s form at most \(O_k(1+T)\) intervals of total length
\(O_{C,k}(P^{1-\sigma}(1+1/T))\), independently of \(\ell\). The number of actual integers in this class is bounded by its length divided by \(s\), plus its number of intervals. After summing all \(s\) classes this gives
\[
        O_{C,k}\big(P^{1-\sigma}(1+1/T)+s(1+T)\big)
              = O_{C,k,\sigma}(P^{1-\sigma/2}+P^{3u}).
\]
Again this branch counts every eligible integer, not just prime bases.

If \(T<P^{-\sigma/2}\), the sole possible nearest integer to \(d p^k\) must exactly equal \(b p^k/s\): before the \(\eta p^k\) perturbation any noninteger rational residue costs at least \(1/s\ge P^{-2u}\), much larger than the permitted displacement. For a prime \(p\in[P,2P]\), \(s<P\) cannot divide \(p^k\) unless \(s=1\). In that last case the numerator is a multiple of \(p^k\), hence not primitive. Thus this small-defect branch contributes no admissible prime. Keeping this primitive last step is essential: exact integer \(d\) offers all primes if nonprimitive numerators are allowed.

One can take \(\kappa=u2^{-k}\) after reducing it by a fixed factor for endpoint or log margins. The bound is uniform in the location of the real centre and its height. Covering a union of real arcs simply adds the individual bounds, so no separate independence of their locations is assumed. This is a short real-arc exclusion on the *actual* primitive frequencies; applying it to a physical \(H\) spectrum would additionally require a justified cover by that many short arcs.
