# A true fifth-scale example with many high original angles and weak cubic retuning

**Status: proved asymptotic obstruction to a pointwise angular-transfer shortcut. It is not a counterexample to the eighth-moment bound.** The same actual positive set has fifth-scale moment, an actual nonzero same-prime deep displacement with \(H(d)\) close to \(T_8\), and a positive-density dyad of deep primitive numerators where both original angle values are near-unit but the direct cubic chord retune falls by a fixed power. This does **not** assert that these point samples carry a fixed fraction of the integral \(H(d)\).

Use \(f(x)=x^3\) and write \(e(u)=e^{2\pi i u}\). Set
\[
 F_A(\theta)=\sum_{x\in A} e(\theta x^3),\quad
 C_A(\theta;\alpha)=\sum_{x,y\in A}e(\theta(y^3-x^3)+\alpha(y-x)^3).
\]
Given an arbitrarily small fixed \(\eta>0\), for arbitrarily large primes \(p>3\) there is \(A\subset[1,p^3]\), \(n\sim(1+\eta)p\), with
\[
 \begin{split}
 &p^5\ll_\eta T_8(A)\le p^{5+o(1)},\\
 &H_A(1/p^3)\ge(\cos(4\pi\eta^3)-o(1))T_8(A),\\
 &|F_A(\theta_b)|\ge (1-O(\eta+\rho^2)-o(1))\,n,\qquad
       |C_A(\theta_b;-\theta_b)|\le p^{7/4+o(1)}
       \quad(\theta_b=b/p^3,\ \rho p\le b\le 2\rho p).
 \end{split}                                                        \tag{1}
\]
Here \(\rho>0\) is another arbitrarily small fixed constant. Thus all consecutive pairs inside the displayed bank have both original angles near-unit and both retuned chord correlations weak on the same alphabet and the same true real displacement \(d=1/p^3\). The height in this example is \(p^3\), not the critical \(p^2\).

## 1. The dense core and an independently sampled score bucket

Take \(D=[1,\lfloor\eta p\rfloor]\). For each \(1\le r<p\) and \(1\le t<p\), there is exactly one \(k_r(t)\in[0,p-1]\) for which
\[
      y_r(t)=r+pt+p^2 k_r(t),\qquad y_r(t)^3\bmod p^3\in[0,p^2).
\]
Indeed the upper digit of the score is an affine function of \(k\) with unit coefficient \(3r^2\bmod p\). Draw one \(t_r\) uniformly and independently in every row, and let \(R=\{y_r(t_r)\}\), \(A=D\cup R\). The two sets are disjoint since every reservoir root exceeds \(p\). They are all **actual integers**, not independent score values assigned after choosing an angle. Trivially all \(T_8(D)\) words remain in \(A\).

In fact \({\mathbb E}T_8(R)\le p^{4+o(1)}\). The pool has \(m=(p-1)^2\) true roots, height at most \(p^3\), and its ordinary \(T_4\ll p^{o(1)}m^2\), by the binary cubic divisor bound. For an ordered word with \(k\) distinct active roots (nonzero net coefficient) and \(j\) distinct fully cancelled roots, the number in the true pool is at most
\[
           p^{o(1)}m^j \int_{\mathbb T}|F_{\rm pool}|^k.
\]
Indeed the active coefficients are fixed nonzero integers of bounded size; use orthogonality and Hölder after taking absolute values and using invariance of Haar measure under each integer dilation. For \(k\le4\) this moment is \(p^{o(1)}m^{k/2}\); for \(k\ge4\) it is \(p^{o(1)}m^{k-2}\) by the supremum and the fourth moment. Each distinct-root pattern survives with probability at most \((p-1)^{-k-j}\), because if two distinct roots lie in one row the probability is zero. In the first branch the resulting exponent is at most \(j\le4\), in the second at most \(k+j-4\le4\). There are only finitely many patterns. Markov therefore gives \(T_8(R)\le p^{4+o(1)}\) simultaneously with any event of probability \(1-o(1)\) below (enlarge the subpower factor by a diverging subpower if necessary).

The classical Hua eighth-moment bound gives \(T_8(D)\le p^{5+o(1)}\), and Cauchy among its four-score sums of size \(O_\eta(p^3)\) gives \(T_8(D)\gg_\eta p^5\). The \(L^8\) triangle inequality proves the first line of (1). More precisely,
\[
 H_A(d)=H_D(d)+O_\eta(p^{5-1/8+o(1)})\quad\hbox{uniformly in real }d:
\]
expand the two fourth powers and apply Hölder with exponent eight to each factor. Every error monomial has a reservoir factor of norm at most \(p^{1/2+o(1)}\); the core factors have norm at most \(p^{5/8+o(1)}\). At \(d=1/p^3\), the true core signed lags have absolute value at most \(2(\eta p)^3\). In the real Fourier expansion \(H_D(d)=\sum_v r_4(v)^2 e(dv)\), their cosines are at least \(\cos(4\pi\eta^3)\). This proves the second line of (1). The same argument at \(d=0\) controls the normalization \(T_8(A)/T_8(D)\). The lower also concerns proper words if needed: repeated or strict zero subsums are \(O(p^{4.5+o(1)})\) by Hölder between \(T_4\) and \(T_8\) and the ordinary elementary repeated-slot count.

At every listed primitive numerator, each reservoir phase lies in an arc of width at most \(4\pi\rho\), by its true score bucket. The dense exponential sum is \(O_\eta(p^{3/4})\) using only the second derivative estimate: expand the square and group by nonzero raw difference \(h\). The inner quadratic on the core has second derivative \(\asymp_\rho h/p^2\), so its sum is \(O_\rho(\sqrt h+p/\sqrt h)\). Sum over \(h\) to get \(O_\rho(p^{3/2})\) for the square. We use the standard [Graham–Kolesnik second derivative estimate, Theorem 2.2](https://assets.cambridge.org/97805213/39278/excerpt/9780521339278_excerpt.pdf). The reservoir near-unit lower and the small dense contribution prove the third-line assertion about \(F_A\).

## 2. Why direct cubic retuning is small

At \(\alpha=-\theta_b\), the physical pair phase is
\[
              \theta_b(y^3-x^3-(y-x)^3)=3\theta_b xy(y-x).
\]
The dense–dense contribution to \(C_A\) is \(O_\rho(p^{3/2})\): at each positive \(y\le\eta p\) use the second derivative estimate in \(x\), with derivative size \(\asymp_\rho y/p^2\), then sum as above.

For two distinct reservoir rows \(r,s\), put \(x=r+pt+p^2 k_r(t),\ y=s+pT+p^2 k_s(T)\). In the exponential of the pair score minus the true difference cube, all factors except
\[
                              e_p(6b(s-r)tT)
\]
depend separately on \(t\) and \(T\), by the expansion modulo \(p^3\). In particular all carry and score-bucket choices are in those separate unit factors. The coefficient is nonzero. The full \(p\times p\) Fourier matrix has operator norm \(\sqrt p\); restricting it to \(1\le t,T<p\) only decreases this norm. The average over the two independent rows is \(O(p^{-1/2})\), uniformly in their upper-digit choices. Summing distinct rows gives \(O(p^{3/2})\), and equal rows cost \(O(p)\).

For the cross term, fix a reservoir row \(r\) and apply Cauchy first in the draw \(t\) to
\[
            S_r(t)=\sum_{x\in D} e\!\left(3\theta_b x\,y_r(t)(y_r(t)-x)\right).
\]
The square expands over \(x,x'\in D\) with \(h=x-x'\), \(U=x+x'\), and phase \(3bh(y_r(t)^2-Uy_r(t))/p^3\). In the two-digit expansion write
\(3r^2=p A_r+c_r\) and \(r^3=v_r+p u_r+p^2 b_r\), with \(0\le c_r,u_r,v_r<p\). The exact reservoir top-digit equation is
\[
 3r^2 k_r(t)\equiv
        -3rt^2-A_rt-b_r-\left\lfloor\frac{c_r t+u_r}{p}\right\rfloor
                    \pmod p .                                    \tag{2}
\]
At denominator \(p\) after expanding the cross phase, the part depending quadratically on \(t\) is
\[
 3bh\left[t^2+(2r-U)k_r(t)\right],
\]
so (2) leaves quadratic coefficient \(3bh(U/r-1)\bmod p\). It is nonzero except for \(x=x'\) or \(U=r\bmod p\), just \(O(p)\) ordered pairs per row. The integer carry factor can be decomposed as
\[
 e_p\!\left(\lambda\left\lfloor(c_rt+u_r)/p\right\rfloor\right)
  = e\!\left(\lambda(c_rt+u_r)/p^2\right)
    e\!\left(-(\lambda/p)\{(c_rt+u_r)/p\}\right)
\]
for an ordinary representative of \(\lambda\bmod p\). The last factor as a function of \((c_rt+u_r)\bmod p\) has discrete Fourier \(\ell^1=O(\log p)\). This follows by the geometric-series formula for the discrete coefficients of \(e(\gamma v)\) on \(0\le v<p\), uniformly in real \(\gamma\). The remaining arbitrary real linear phase in \(t\) has the same Fourier cost, absorbing the first factor and the lower-digit linear terms. The quadratic Gauss bound on the completed \(p\)-sum is \(O(\sqrt p)\); omitting \(t=0\) is harmless. Hence on each nonexceptional \((x,x')\) the normalized sum over the draw \(t\) is \(O(p^{-1/2}\log^2 p)\). Managing the \(O(p)\) exceptions trivially proves
\[
             {\mathbb E}_{t}|S_r(t)|^2\ll p^{3/2}\log^2 p,
             \qquad {\mathbb E}_{t}|S_r(t)|\ll p^{3/4}\log p .
\]
Summing both cross orientations gives \(p^{7/4+o(1)}\), without claiming pointwise row independence of the cross amplitudes.

As a function of the \(p-1\) independent choices, the retuned correlation is real by exchanging pair ends, and changing one choice changes at most \(O(p)\) bounded terms. The usual bounded-differences exponential inequality (or the Doob martingale with Azuma) therefore gives a deviation \(O(p^{3/2}\sqrt{\log p})\) simultaneously on the entire \(O(p)\)-size numerator bank with probability \(1-o(1)\). Its expectation was just bounded by \(p^{7/4+o(1)}\). Intersect this event with the previously established reservoir moment bound. This completes (1) on one actual deterministic choice of \(A\) for each sufficiently large \(p\).

## Reading the obstruction

This construction blocks a direct transfer from near-unit scalar samples to large cubic-retuned chord samples even at an actual five-scale endpoint and at paired high angles under a genuine nonzero \(H(d)\) winner. It does not show that the high sample pairs themselves have appreciable positive weight in the continuous \(H(d)\) integral; indeed the dense core already explains the fifth-scale energy and the winner. The underlying branch is therefore not a counterexample to a retuning claim that insists on a large integrated same-angle numerator. Nor does it resolve arbitrary sparse inputs.

[GitHub Actions calibration #49037818674 / job 150836770764](https://github.com/Su-long-ai/math/actions/runs/49037818674/job/150836770764) passed at `b4194ead`: 55,986 exact carry identities and 6,252 exact cross-DFT terms. At (p=211) all six tested original high samples had (|F|/n\ge0.9937) and (|C_{\rm retuned}|/n^2\le0.01983). The very small exact-moment examples are reservoir-dominated before the asymptotic crossover; they calibrate the identities, not the fifth-scale asymptotic.


In fact the entire continuous band containing the indicated grid is demonstrably inexpensive: put \(I=[\rho/p^2,\,2\rho/p^2]\). The dense-core second derivative argument was uniform for all real \(\theta\) there, and on \(I+d\) with \(d=1/p^3\), so
\(\int_I |F_D(\theta)|^8+\int_I |F_D(\theta+d)|^8\ll p^6|I|\ll p^4\).
The reservoir has full-torus eighth moment \(p^{4+o(1)}\). Apply the \(L^8\) triangle inequality on the band and then Hölder to conclude
\[
            \int_I |F_A(\theta)|^4|F_A(\theta+d)|^4\,d\theta
                  \le p^{4+o(1)}.
\]
This is a full-power-small part of the actual fifth-scale winner. It makes explicit why the grid obstruction concerns pointwise supply only.
