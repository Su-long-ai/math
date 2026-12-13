# Unmasked macro phases give a transverse real cubic angular cover

**Proved for the near-six low-fold model.** This supplies a true
low-rank family of physical retunings and avoids a rank-times-log-log
Wiener loss. The relation is a difference-cover lower bound, **not**
containment of the bright set in a low-rank chart. No unrestricted
fifth-scale bound follows from it.

Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\),
\(n=|X|\), \(M\le n^{C_*}\), \(F(\theta)=\sum_{x\in X}e(\theta f(x))\),
and \(Y=f(X)+f(X)\) the **distinct physical dyad labels**. Write \(r_2(y)\)
for their true ordered multiplicities. Assume
\[
 |Y|=n^{2+o(1)},\qquad |Y+Y|=n^{2+o(1)},\qquad
                       \sum_y r_2(y)^2\le n^{2+o(1)}.              \tag{1}
\]
The last assumption is the standard binary divisor bound for a fixed
cubic: after depressing the cubic by an integral affine change, a
nonzero fixed binary score factors as
\((u+v)(u^2-uv+v^2+\kappa)=\mathrm{constant}\).
Each divisor \(u+v\ne0\) leaves at most two choices for \(u-v\);
the one exceptional zero constant has at most \(O_f(n)\)
ordered pairs, by the degree bound after freezing one root.
All claims below allow this exceptional label.

Use the
[integer entropy macros](https://github.com/Su-long-ai/math/blob/5455e29269b3dd318ecf8de3f710af6955285d16/checkpoints/original-variable-entropy-macros-and-direct-sum-lift.md)
on the uniform law of \(Y\). A common translation makes the support
nonnegative when constructing the blocks; this only multiplies its
Fourier wave by a unit phase. For each nontrivial active block put
\(L_i=|H_i|\), \(w_i=P_i g_i\), \(K_i=w_iL_i=P_iQ_i\).
There are \(r=o(\log n)\) such blocks, in their physical order;
\(K_j\) divides \(w_i\) for \(j<i\).
The original active address is
\[
 t_i(y)=\lfloor y/w_i\rfloor\bmod L_i,\qquad
 G=\prod_i\mathbb Z/L_i\mathbb Z,\qquad |G|=n^{2+o(1)}.
\]
The optional common translation in this address is absorbed into
the origins below. The entropy calculation (3) and its input tape
give \(|t(Y)|\ge |Y|\exp[-O(1+d)]\), with \(d=o(\log n)\).
We will prove that for some subpower \(L_0=n^{o(1)}\),
\[
 \boxed{\quad
   |E-\Sigma|\ge L_0^{-1},\qquad
   E=\{\theta\in\mathbb T:|F(\theta)|\ge n/L_0\},\quad
   \Sigma=\left\{\sum_i\lambda_i/K_i:
                     0\le\lambda_i<L_i\right\}\subset\mathbb T .
       \quad}                                                       \tag{2}
\]
The measure is real Haar probability. Each representative sum of
the displayed angles determines its digit vector: multiply by the
last \(K_i\), reduce modulo \(K_i/K_{i-1}\), recover the last
\(\lambda_i\), then recurse. Thus \(|\Sigma|=|G|\).
Its translates, doubling and bounded dilates are those of an
explicit rank-\(r\) real arithmetic box.

## 1. Uniform true address fibres

For fixed \(v\in G\), select one true representative of each
active address in \(t(Y)\), and add these representatives to the
actual fibre \(Y_v\). The address of the physical sum equals the
sum of addresses plus a vector in \(\{0,1\}^r\), coordinatewise
cyclically; this is simply the floor carry at \(w_i\).
For each given physical sum and a fixed \(v\) there are then at
most \(2^r\) possible representative addresses, and for each
representative the other summand is fixed as an integer.
Consequently
\[
       \max_v |Y_v|\le 2^r |Y+Y|/|t(Y)|=n^{o(1)}.                 \tag{3}
\]
This holds for the **entire** original support, not just a small
tape-selected subset.

Each coordinate can independently move its physical origin by
\(0\le b_i<w_i\), even with \(b_i\) real, writing
\[
 t_i^b(y)=\lfloor(y-b_i)/w_i\rfloor\bmod L_i,\qquad
 x_i^b(y)=\{(y-b_i)/w_i\}.
\]
The shifted address differs from the old one by \(0\) or \(-1\)
coordinatewise, so (3) still holds with a factor \(2^r\).
Also, for a physical sum \(y+y'=z\),
\[
     t_i^b(y)+t_i^b(y')\equiv
       \lfloor (z-2b_i)/w_i\rfloor
                 \quad\hbox{or}\quad
       \lfloor(z-2b_i)/w_i\rfloor-1\pmod {L_i}.
                                                                    \tag{4}
\]
None of these assertions uses a probabilistic product replacement.

## 2. Supply of mixed bright angles on a subpower fraction of the circle

Choose one smooth \(0\le\chi\le1\) supported inside \((0,1)\) with
\(c_\chi=\int_0^1\chi>0\). Choose the origins \(b_i\) by independent
uniform translation in \([0,w_i)\) and averaging the actual dyad mass.
Some fixed choice then gives
\[
 a_y=r_2(y)\prod_i\chi(x_i^b(y)),\qquad m=\sum_y a_y
                                         \ge c_\chi^r n^2 .
\]
With this one fixed choice write
\(\Psi_\lambda(\theta)=\sum_y a_y e(\theta y)
                     e(\sum_i\lambda_i t_i^b(y)/L_i)\).
By (4), the weighted ordered two-dyad sums use at most
\(2^r |Y+Y|\) pairs consisting of a true physical score and a cyclic
address sum. Orthogonality in the physical angle and finite cyclic
modes, followed by Cauchy--Schwarz, gives
\[
 \sum_{\lambda\in G}\int|\Psi_\lambda|^4
    \ge \frac{|G|m^4}{2^r|Y+Y|}\ge n^{8-o(1)}.                    \tag{5}
\]
Also, using (1),
\(\sum_\lambda\int|\Psi_\lambda|^2
              =|G|\sum_y a_y^2\le n^{4+o(1)}\).
The uniform fibre cap and Cauchy--Schwarz within each fibre give
a pointwise bound on the same second sum:
\[
 \sup_\theta\sum_\lambda|\Psi_\lambda(\theta)|^2
 \le |G|\sum_v\left(\sum_{y:t^b(y)=v}a_y\right)^2
 \le |G|\max_v|Y_v^b|\,\sum_y a_y^2\le n^{4+o(1)}.               \tag{6}
\]
Choose a subpower threshold divisor sufficiently large that
\(|\Psi_\lambda|<n^2/L_1\) contributes at most half of (5), by
the integrated second sum. Since \(|\Psi_\lambda|\le n^2\)
always, (6) shows that
\[
    \Theta=\{\theta:\max_\lambda|\Psi_\lambda(\theta)|
                                                 \ge n^2/L_1\}
                        \quad\hbox{has measure }n^{-o(1)}.
\]
In particular this uses no deletion depending on the mode or angle.

## 3. Smooth Wiener transfer to the original unweighted wave

Use the centered representatives for \(\lambda_i\bmod L_i\).
Writing \(a_i^*=\lambda_i/L_i\in[-1/2,1/2]\), the **exact** identity is
\[
 \chi(x_i^b(y))e\bigl(\lambda_i t_i^b(y)/L_i\bigr)
 = e\bigl(\lambda_i(y-b_i)/K_i\bigr)
        \bigl[\chi(x_i^b(y))e(-a_i^* x_i^b(y))\bigr].
\]
The bracketed function has a smooth period-one extension: \(\chi\)
vanishes on fixed neighborhoods of both ends of the unit interval.
Uniformly in \(a_i^*\) its Fourier coefficients \(c_i(k;a_i^*)\)
satisfy \(|c_i(k;a_i^*)|\le C_N(1+|k|)^{-N}\) for each fixed \(N\).
Thus \(\Psi_\lambda(\theta)\), up to a unit phase, is a weighted
absolutely convergent combination of
\[
               F\!\left(\theta+\sum_i\lambda_i/K_i
                                          +\sum_i k_i/w_i\right)^2,
           \qquad \boldsymbol k\in\mathbb Z^r .                  \tag{7}
\]
The equality uses the **full true unweighted \(F^2\)**, since the
only weights \(a_y/r_2(y)\) were these smoothly expanded factors.

For centered representatives, replace \(\Sigma\) in (2) by its
centered-digit version; this is just a translate, so its conclusion
is unchanged. Normalize a product coefficient majorant
\(C_2(1+|k|)^{-2}\) to a probability \(\nu\) on the \(\boldsymbol k\)'s.
The product total before normalization is \(C^r=n^{o(1)}\),
uniformly over **all** adaptive modes \(\lambda\). By (7), at each
\(\theta\in\Theta\) one of the modes witnesses
\[
 \mathbb E_{\boldsymbol k\sim\nu}
    |F(\theta+\sigma_\lambda+\tau_{\boldsymbol k})|^2
                                  \ge n^{2-o(1)},\qquad
 \tau_{\boldsymbol k}=\sum_i k_i/w_i .
\]
Using \(|F|\le n\) and a sufficient subpower divisor in \(E\),
this forces
\[
 \mathbb E_{\boldsymbol k\sim\nu}
                  1_{E-\Sigma-\tau_{\boldsymbol k}}(\theta)
                                             \ge n^{-o(1)}
                              \quad(\theta\in\Theta).
\]
Integrate over the real angle. For each fixed \(\boldsymbol k\),
Haar measure of the displayed translate equals \(|E-\Sigma|\).
This proves (2) with no truncation of simultaneous Fourier tails,
no integer grid aliases, and no \(r\log\log n\) loss.

## 4. Direction of the conclusion

The proof supplies a set of real base angles of subpower measure
on which there is a bright shifted representative in the indicated low-rank family,
after integrating a common controlled Fourier-tail law.
It does not place a positive fraction of \(E\) inside one
translated copy of the chart. Different base angles and modes can
all map into one small physical bright stock, so even the supplied
[angular chart expansion](original-angular-convex-heat-expansion.md)
does not contradict (2). Supplying a high-overlap same-chart
return or forcing a broad family of original bright teeth on
one fine-scale chart remains a separate step.
