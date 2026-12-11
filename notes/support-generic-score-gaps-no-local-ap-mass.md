# Simultaneously Fourier-flat critical score GAPs obstruct automatic local compression

This proves a limitation of trying to obtain [the true local-palette CRT receiver](https://github.com/Su-long-ai/math/blob/55e5f29b5d63b11e864c9a2a156bcfb48b65a45d/notes/support-cubic-high-rank-sparse-crt-score-boxes.md) from doubling, comparable generator scales, or unrestricted local character statistics alone. The [earlier modular example](https://github.com/Su-long-ai/math/blob/0b0b0253/notes/support-score-prime-power-digital-occupancy.md#4-small-doubling-alone-supplies-no-low-prime-power-projection) lower-bounds support cardinality; here the entire finite additive Fourier \(\ell^1\) norm is simultaneously bounded on every modulus, giving uniform **maximum point mass**, hence anti-concentration even for arbitrary late residue palettes. It does not exhibit \(n\) genuine cubics inside the critical score host. An inverse using that true excess remains open.

## 1. Exact statement at critical height and equal widths

Fix \(\epsilon>0\), \(0<C<6\), and take \(r\asymp\sqrt{\log n}\) comparable interval widths \(L\le L_i\le C_0 L\) with \(V=\prod_i L_i=n^{2+o(1)}\), so \(L=n^{o(1)}\) grows. Independently choose the positive integer generators \(w_i\) uniformly from a single interval \([J,2J)\), with \(J=n^{6-\eta+o(1)}\) for a fixed \(0<\eta<6-C\). Let \(\mu_q\) be the probability distribution of the original integer score box \(\sum_i w_i[0,L_i)\), with its uniform coefficient law, reduced modulo \(q\).

With probability \(1-o(1)\) the box is proper, of score span \(<n^6\), and has at most \(Vn^{o(1)}\) points in every fixed fold. On the **same choice**, simultaneously for every integer \(q\le n^C\), including composite moduli,
\[
 \boxed{\qquad \sum_{t\bmod q}|\widehat\mu_q(t)|
             \ll n^\epsilon \max(1,q/V).\qquad}                 \tag{1}
\]
In particular every \(K\)-element residue palette, chosen after seeing the generators and the modulus, has actual host probability at most
\[
          \ll n^\epsilon\,K/\min(q,V).                         \tag{2}
\]
The same holds for all translates of the box. Arbitrary-step residue APs (even nonunit steps, and even if they repeat residues) are a special case. Thus a palette smaller than \(\min(q,V)\) by a fixed power captures only a power-small fraction of full box weight. This excludes a general local compression input even at \(M\asymp n^2,V\asymp n^2\), without pretending that the constructed host has a macroscopic cubic-score population.

Properness is a union bound over \(\prod_i(2L_i-1)=Vn^{o(1)}\) possible nonzero coefficient differences. Each gives an exact integer equation in which at least one true stride remains free and has at most one solution; its probability is at most \(1/J\). The size and fixed-fold assertions then follow directly from the integer coefficient box and \(\sum_i L_i w_i\le 2rC_0 LJ\).

## 2. A short low-mean majorant for one digit

Put
\[
 D_L(x)=L^{-1}\sum_{a=0}^{L-1}e(ax),\qquad
 G_d(x)=\left|d^{-1}\sum_{b=0}^{d-1}e(bx)\right|^2.
\]
The mean of \(G_d\) is \(1/d\), its Fourier degree is \(d-1\), and it is bounded below by an absolute positive constant when \(\|x\|\le1/(8d)\). Define
\[
 \Phi_L(x)=C_1\sum_{j=0}^{\lceil\log_2 L\rceil}
           2^{-j}G_{\max(1,\lfloor L/(8\cdot 2^j)\rfloor)}(x).
\]
For a sufficiently large absolute \(C_1\), this majorizes \(|D_L(x)|\) **pointwise**, has Fourier degree at most \(L\), and mean \(O(\log(2L)/L)\). In fact \(|D_L(x)|\le\min(1,(2L\|x\|)^{-1})\). Select \(j=0\) when \(L\|x\|\le1\), and otherwise the smallest \(j\) with \(L\|x\|\le2^j\); its kernel is bounded below (and is identically 1 if its index is 1), and \(2^{-j}\) is of the required size. Each term without \(C_1\) has mean \(O(1/L)\) by the displayed index.

## 3. Weighted separated frequencies, counted over the entire modulus

Write \(L_*=\max_i L_i\). A frequency tuple \(t_1,\ldots,t_k\bmod q\) is *separated* in this proof if
\[
 \sum_{j=1}^k v_jt_j\not\equiv0\bmod q
      \quad\text{for every }0\ne v\in[-L_*,L_*]^k\cap\mathbb Z^k.
\]
Here \(k\) is a fixed integer to be chosen using \(C,\epsilon\). After a separated partial tuple is chosen, \(L_*^{O(k)}=n^{o(1)}\) new frequencies are forbidden: for any proposed relation whose last coefficient \(v_j\) is nonzero, the congruence has at most \(\gcd(v_j,q)\le L_*\) solutions for \(t_j\). Relations involving only already chosen frequencies do not occur. This works without treating any composite modulus as a field.

For fixed separated frequencies and one uniformly random residue \(w\bmod q\), Fourier expansion gives the **exact** identity
\[
 \frac1q\sum_{w\bmod q}\prod_{j=1}^k\Phi_{L_i}(t_jw/q)
                =\widehat\Phi_{L_i}(0)^k.
\]
Indeed all nonconstant terms would violate separation. With \(w\) sampled from the actual stride interval \([J,2J)\), the expectation of this nonnegative product is at most \(1+q/J\) times that residue average. The genuine product decomposition
\(\widehat\mu_q(t)=\prod_i D_{L_i}(tw_i/q)\) and independence of the strides now give
\[
 \mathbb E\prod_{j=1}^k|\widehat\mu_q(t_j)|
 \ll (1+q/J)^r\,V^{-k}\prod_i\!\big(C_2\log(2L_i)\big)^k
 \le V^{-k}n^{o(1)}.                                          \tag{3}
\]
All estimates are uniform for \(q\le n^C\). The last loss is subpower since \(r\log\log L=o(\log n)\).

Let \(A_q=\sum_t|\widehat\mu_q(t)|\). If (1) fails at \(q\), then \(A_q\ge n^\epsilon\max(1,q/V)\) after normalization of the constant. In particular \(A_q\gg L_*^{O(k)}\). Choose a separated tuple greedily **with the actual weights** \(|\widehat\mu_q(t)|\), each at most one. At any step the total allowed weight is at least \(A_q/2\), by the preceding bound on the number of forbidden frequencies. Thus the sum of \(\prod_j|\widehat\mu_q(t_j)|\) over all separated tuples is at least \((A_q/2)^k\). By (3) its expectation is at most \((q/V)^k n^{o(1)}\). Markov gives failure probability at most \(n^{-\epsilon k+o(1)}\) for this modulus, since \(q/V\le\max(1,q/V)\). Sum over the polynomially many moduli with fixed \(k>(C+2)/\epsilon\). Finally use Fourier inversion \(\sup_b\mu_q(b)\le A_q/q\) to get (2). There is no selection of a bank, step, offset, or phase before this bound.

**A direct necessary diagnostic on any given generators.** If a given \(K\)-term progression of unit step carries host mass \(\theta\), a translated normalized Fejér kernel at the inverse step with degree \(\lfloor q/(8K)\rfloor\) supplies \(\gg\theta q/K\) distinct nonzero frequencies with \(|\widehat\mu_q(t)|\gg\theta\), provided \(\theta q/K\gg1\). At each such frequency all but \(O(\log(2/\theta))\) of the actual strides satisfy \(\|tw_i/q\|\le1/L_i\), since otherwise the normalized digit factor is at most \(1/2\). For a nonunit step \(u\) with \(g=(u,q)\), solve \(t_0u\equiv g\pmod q\) and replace \(q/K\) by \(q/(gK)\) in that diagnostic; the resulting kernel frequencies are distinct since \(t_0\) is a unit modulo \(q/g\). This necessity is independent of the random-box proof and makes explicit what a genuine compression has to locate in the supplied generator phases.

## 4. The obstruction still passes real compactness and generic character tests

On any modulus \(q\) whose least prime factor exceeds \(L_*\), every nonzero frequency has additive order exceeding all individual widths. A uniform stride modulo \(q\) gives each normalized Dirichlet factor mean square exactly \(1/L_i\) by orthogonality. With the same independent stride law,
\[
 \mathbb E\,[q\|\mu_q-\mathrm{unif}_q\|_2^2]
           \le (q/V)(1+q/J)^r.
\]
For any preassigned polylogarithmic collection of nonempty banks of such moduli with \(q\le\min(n^C,Vn^{-\epsilon})\), Markov fixes the **same** successful host for which the average displayed squared distance is \(O(n^{-\epsilon/2})\) in every bank. This can include a bank of actual two-prime products. At most a power-small fraction of each bank fail to give a power-small error for **every bounded residue test**, by Cauchy for the distance to uniform. In particular adaptive individual bounded cubic-residue characters or their two-prime tensor tests read the uniform backgrounds on this host. This pertains to the actual full box probability, not to a distribution conditional on its rare cubic hits.

The same proper box also has the [genuine real-circle Bohr region](https://github.com/Su-long-ai/math/blob/0b0b0253/notes/support-score-prime-power-digital-occupancy.md#4-small-doubling-alone-supplies-no-low-prime-power-projection): partition the generator phase vector into cells of width \(c/(rL_*)\) and take a difference of two real phases. The region has measure \(\ge V^{-1}n^{-o(1)}\), and all full-box frequencies align on it. Thus genuine near-unit phase coherence by itself does not force the local AP gate either.

None of this excludes a power sieve or palette theorem exploiting which **actual cubic roots** occur with their genuine weights. That additional stock is the precise missing condition, not a further ability to fit or test the ambient linear model.


## Exact finite checks

The [official GitHub Actions job 150188252022](https://github.com/Su-long-ai/math/actions/runs/48843146397/job/150188252022), source \(\texttt{b33703b8d164b4b48beb68a038ee9deb07619aeb}\), enumerates all 65,536 distinct integer scores of one equal-width eight-axis box. It sweeps every start and step at five real moduli \(101,143,232,331,1009\), including all nonunit steps (1,212,116 start/step choices total). An actual nonunit-step progression of mass one gives the required distinct large Fejér frequencies modulo 1111. The run also tests the positive Dirichlet majorant on all 1,001 actual arguments of a composite modulus and checks its weighted separated Fourier identity exactly with integer numerators; adding a short relation changes \(213847192000\) to \(227191960000\). These checks exercise the finite identities, not the asymptotic probability.
