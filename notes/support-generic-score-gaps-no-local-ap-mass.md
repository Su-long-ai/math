# Generic equal-width score GAPs with no local short-AP mass

This is a strict limitation of trying to obtain [the true local-palette CRT receiver](https://github.com/Su-long-ai/math/blob/55e5f29b5d63b11e864c9a2a156bcfb48b65a45d/notes/support-cubic-high-rank-sparse-crt-score-boxes.md) from doubling, generator scale, or unrestricted local character statistics alone. Unlike the [earlier modular projection cardinality counterexample](https://github.com/Su-long-ai/math/blob/0b0b0253/notes/support-score-prime-power-digital-occupancy.md#4-small-doubling-alone-supplies-no-low-prime-power-projection), the conclusion excludes **a positive fraction of the true host weight** in every short local AP, even if a few exceptional points occupy most of the remaining residues. It does not exhibit \(n\) true cubic scores in that host. The arbitrary-input eighth moment and any inverse using its actual excess remain open.

## 1. The concrete critical-scale assertion

Fix \(\epsilon>0\), \(0<C<6\), and use \(r\asymp\sqrt{\log n}\) equal intervals \([0,L)\) with \(V=L^r=n^{2+o(1)}\) and \(L=n^{o(1)}\) growing. Let \(J=n^{6-\eta+o(1)}\) for a fixed \(0<\eta<6-C\). Independently choose the positive, comparable-size integer generators \(w_i\) uniformly from \([J,2J)\). The host consists of \(v=\sum_i a_iw_i\) with the uniform genuine coefficient law. It is proper with probability \(1-o(1)\), has span \(<n^6\), and all fixed folds have size at most \(Vn^{o(1)}\).

For every fixed \(\theta>0\), or for one prescribed \(\theta=\theta(n)>0\) with \(\log(1/\theta)=o(r)\), with probability \(1-o(1)\) the following holds **simultaneously** for every integer \(q\le n^C\). No residue progression with
\[
        1\le K\le\min(q,V)n^{-\epsilon}
\]
terms carries a \(\theta\) fraction of this actual host law modulo \(q\). All steps and offsets may be chosen after seeing the generators. Steps need not be units and zero steps are included. A translate of the host is free. The assertion also holds with comparable side lengths \(L\le L_i\le C_0L\), replacing \(V=L^r\) by \(\prod_i L_i\).

This includes rank tending to infinity, volume \(n^{2+o(1)}\), and score height intrinsic to real cubic roots of height \(M\asymp n^2\). Properness is just a union bound over \((2L)^r=Vn^{o(1)}\) nonzero coefficient differences: each exact integer collision has probability at most \(1/J\), by keeping one nonzero coordinate free. Fixed-fold growth follows from the unfolded coefficient box. These are ordinary integer hosts, not synthetic weights on a residue group.

## 2. An adaptive short palette forces many jointly aligned generator frequencies

Let \(\mu_q\) be the coefficient probability folded modulo \(q\). Its Fourier transform at \(t\bmod q\) is
\[
   \widehat\mu_q(t)=\prod_i \frac1{L_i}
         \sum_{a=0}^{L_i-1} e(tw_i a/q).
\]
If a unit-step \(K\)-term progression carries mass \(\theta\), a translated Fejér kernel at the inverse step, of degree \(N=\lfloor q/(8K)\rfloor\), implies there are \(\gg\theta q/K\) **distinct** nonzero frequencies with
\(|\widehat\mu_q(t)|\gg\theta\), provided \(\theta q/K\gg1\). Indeed the normalized kernel is bounded below by an absolute constant on that progression; the individual Fourier coefficients are at most \(1/N\); and the zero frequency alone contributes only \(1/N\). An offset only changes a phase in this argument. More generally for a step \(u\) with \(g=(u,q)\), apply the normalized kernel at \(t_0\) chosen so that \(t_0u\equiv g\bmod q\). This is possible by inverting \(u/g\) modulo \(q/g\). Take \(N=\lfloor q/(8gK)\rfloor\); the involved frequencies are still distinct modulo \(q\) since \(t_0\) is a unit modulo \(q/g\).

Each frequency in either library satisfies
\[
       \|tw_i/q\|\le 1/L_i\qquad\text{at all but }
                     O(\log(2/\theta))\text{ indices }i.        \tag{1}
\]
This is a directly checkable **necessary condition on the supplied generators**: for an exceptional coordinate, its normalized Dirichlet factor is at most \(1/2\). Only using global host cardinality, or the number of occupied residues, would not give this multiplicatively coupled condition over the actual coordinates.

## 3. Separation of the frequencies pays every late step at once

Let \(L_*=\max L_i\) and \(k\) be a sufficiently large but fixed integer. An ordered \(k\)-tuple of frequencies \(t_1,\ldots,t_k\) is called separated here if
\[
      \sum_{j=1}^k v_jt_j\not\equiv0\bmod q
       \quad\text{for every }0\ne v\in[-L_*,L_*]^k\cap\mathbb Z^k.
\]
A library of \(U\gg n^\gamma\) frequencies, any fixed \(\gamma>0\), contains \(\gg_k U^k\) separated ordered tuples. Choose greedily: when extending an already separated tuple, the last coefficient in a new relation is nonzero, and any specific congruence excludes at most \(\gcd(v_j,q)\le L_*\) possible extensions. The union excludes only \(L_*^{O_k(1)}=n^{o(1)}\) frequencies. This is valid over composite moduli without dividing by a coefficient that might not be a unit.

For one fixed separated tuple and an index \(i\), choose a nonnegative normalized Fejér majorant \(\psi_i\) for \(\|x\|\le1/L_i\), with Fourier degree \(\le L_i\) and mean \(O(1/L_i)\). For example a fixed multiple of \(K_N/N\) with \(N=\lfloor L_i/8\rfloor\) works when \(L_i\) is large enough. Exact Fourier expansion and the separated property show that over a uniform residue \(w\bmod q\),
\[
  \frac1q\sum_{w\bmod q}\prod_{j=1}^k\psi_i(t_jw/q)
          =\prod_{j=1}^k \widehat\psi_i(0) \ll_k L_i^{-k}.     \tag{2}
\]
The expectation over the actual interval \([J,2J)\) is at most \(1+q/J\) times this nonnegative residue mean. For a tuple to lie entirely in the above large-Fourier library, all but \(O(k\log(2/\theta))=o(r)\) coordinates satisfy all \(k\) alignments. Use independence of the true strides over those coordinates and sum over the exceptional sets (at most \(2^r=n^{o(1)}\)). Omitting those few interval factors costs \(L_*^{o(r)k}=n^{o(1)}\). This makes the probability for each fixed tuple at most \(V^{-k}n^{o(1)}\), uniformly in \(q\le n^C\). Hence the expected total number of separated library tuples is at most \(q^k V^{-k}n^{o(1)}\).

First consider only unit steps, and replace all admissible \(K\) for a given \(q\) by their largest integer \(K_q\) (a shorter progression can be extended at the same step). If an admissible AP captured \(\theta\), the necessary library size would be \(\gg\theta q/K_q\), and would supply that many-to-the-\(k\) separated tuples. The probability at a fixed \(q\) is thus
\[
              \ll_k (K_q/V)^k n^{o(1)}.
\]
Choose \(k\epsilon>C+2\) and sum over \(q\); no union over offsets, steps, or APs is used. For nonunit steps, if \(g\ge n^{\epsilon/4}\), the AP is contained in one class modulo \(g\), already ruled out by the unit-step result at parameter \(\epsilon/8\) with \(K=1\). Otherwise \(gK\le n^{\epsilon/4}K_q\), so use the lower library threshold \(\gg\theta q/(n^{\epsilon/4}K_q)\) uniformly and the same argument, with \(3\epsilon/4\) in place of \(\epsilon\). This proves the stated all-modulus claim.

## 4. The same host can pass generic character tests and real compactness

On any modulus \(q\) whose least prime factor exceeds \(L_*\), every nonzero frequency has additive order exceeding all individual side lengths. Thus a uniform stride modulo \(q\) gives each normalized Dirichlet factor mean square exactly \(1/L_i\) by orthogonality. The same independent stride law yields
\[
 \mathbb E\,[q\|\mu_q-\mathrm{unif}_q\|_2^2]
         \le (q/V)(1+q/J)^r.
\]
For any preassigned polylogarithmic collection of nonempty banks of such moduli with \(q\le\min(n^C,V n^{-\epsilon})\), Markov fixes the **same** successful host for which the average displayed squared distance is \(O(n^{-\epsilon/2})\) in every bank. This can include a bank of genuine two-prime products. At most a power-small fraction of those moduli fail to give a power-small error for **every bounded residue test**, by Cauchy for the distance to the uniform measure. In particular adaptive individual bounded cubic-residue characters, or tensor tests at the two primes, read their uniform backgrounds on that host. This is about the actual full box probability, not a conditional distribution of its rare cube hits.

The same proper box also has the real Bohr region from the [previous generator argument](https://github.com/Su-long-ai/math/blob/0b0b0253/notes/support-score-prime-power-digital-occupancy.md#4-small-doubling-alone-supplies-no-low-prime-power-projection): partition the generator phase vector into cells of width \(c/(rL_*)\) and take a difference of two true circle phases. It has measure \(\ge V^{-1}n^{-o(1)}\) and all full-box Fourier frequencies are aligned on it. Thus near-unit real phase coherence by itself does not force the needed local AP compression either.

These facts do not exclude a power sieve or a palette theorem exploiting *which cubic roots occur with their genuine weights*; that additional stock is exactly missing. The obstruction is to deriving a compression gate for an arbitrary model solely from its comparable widths, small doubling, full-host character behavior or real phase coherence.
