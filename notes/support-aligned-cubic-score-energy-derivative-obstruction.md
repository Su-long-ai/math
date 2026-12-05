# Aligned cubic score energy: an exact ordinary Fourier bound, and simultaneous second-digit obstruction

For a prime \(q\), the genuine aligned score population on an integer palette \(A\) is
\[
 {\cal D}_q=\{(x,y)\in A^2:x\ne y,\ x\equiv y\bmod q\},\qquad W_q=|{\cal D}_q|.
\]
It is a multiset of **physical chord records**, with scores \(f(x)-f(y)\), \(f(x)=x^3+\kappa x\). Write \(E_q\) for the four-chord energy of these scores, i.e. the number of exact \(d_1+d_2=d_3+d_4\) with each chord in \({\cal D}_q\). For the full triple isotropic clone after the legal signed raw mask, four real chords from \({\cal D}_q\) occur on the original exact scalar equality, so its nonzero-aligned branch is bounded by \(E_q\), before the genuine \(q-1\) multiplicity. The low-excess difficulty is a bound on \(\sum_{q\asymp Q}q E_q\) at \(Q\) close to \(n^{1/2}\), not a bound on a modular projection substituted for \(E_q\).

## 1. A weighted ordinary-footprint reduction

Let \(J_q=\{(x-y)/q:(x,y)\in{\cal D}_q\}\), keeping both orientations. On a genuine nonzero-score chart,
\[
 E_q\ll M^{o(1)}\min\{W_q^3,\ |J_q+J_q|\,W_q^2\}.                    \tag{1}
\]
The first bound chooses three actual chords and reads the remaining nonzero score by the standard cubic divisor estimate. For the second, adapt [Hughes–Wooley, *Discrete restriction for \((x,x^3)\)*, proof of Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=12) to the actual aligned chord population. Define
\[
 F(\alpha,\beta)=\sum_{(x,y)\in{\cal D}_q}
       e\big(\alpha(f(x)-f(y))+\beta(x-y)/q\big).
\]
This is real, since the physical ordered chords are symmetric. In the expression for \(\int F(\alpha,0)^4d\alpha\), Fourier-expand \(F(\alpha,\beta)^2\) in \(\beta\). Only \(h\in J_q+J_q\) occur, and the absolute value of each resulting coefficient integral is bounded by the \(h=0\) integral, since \(F(\alpha,\beta)^2 F(\alpha,0)^2\ge0\). In that integral the first two actual raw gaps are \(d,-d\). Writing their roots as \((u+d,u)\) and \((v-d,v)\), their combined score is
\[
  f(u+d)-f(u)+f(v-d)-f(v)=3d(u+v)(u-v+d).
\]
For nonzero combined score, bounded-height integer divisor factorizations read \(d,u,v\) with \(M^{o(1)}\) multiplicity. At combined score zero there are \(M^{o(1)}W_q\) actual first pairs and also \(M^{o(1)}W_q\) unconstrained opposite pairs, by the same nonzero individual-score divisor argument. All other opposite pairs sum to \(W_q^2\) before their scores are fixed. This proves (1) for the original physical oriented population, not a dense replacement of the roots.

Thus a genuinely compressed aligned ordinary footprint \(|J_q+J_q|\ll W_q^{2/3}\) gives \(E_q\ll M^{o(1)}W_q^{8/3}\). With the valid raw occupancy cap \(W_q\ll M^{o(1)}n^2/Q\), this would price a bank of such primes by \(M^{o(1)}n^{16/3}Q^{-2/3}\), sufficient for any fixed excess when \(Q\) has exponent sufficiently close to \(1/2\). The unconditional ordinary interval bound \(|J_q+J_q|\ll1+M/Q\) does not improve the exponent at the critical \(M\asymp n^2\). No compression of the remaining actual stock is claimed here.

## 2. Two real comparable primes can both have aligned second digits

A tempting replacement is that raw occupancy at \(q\), even strengthened to completely isolated roots at \(q^2\) and checked at a second independent prime of comparable size, forces the \(q^2\)-Taylor derivative terms of the aligned chords to scatter nearly uniformly. That statement is false for a real integer palette at critical height. This does not refute a theorem averaging over a power-sized bank or over exact scalar solutions.

Fix \(0<\eta<1/3\), distinct growing primes \(p,q\asymp Q\) with \(p,q\equiv2\bmod3\), and \(L=\lfloor Q^{1-\eta}\rfloor\). Take \(M_0\asymp Q^{4-2\eta}\). For \(r=p,q\) set
\[
 {\cal G}_r=\{a+r b\bmod r^2: 1\le a<r,\ a^2b\bmod r\in[1,L]\}.
\]
There is a genuine \(A\subset[1,M_0]\) of \(n\asymp QL\) different roots, hence \(M_0\asymp n^2\), having its raw modulo-\(r^2\) dictionary injective and entirely in \({\cal G}_r\) **at both primes**. To prove this, make a bipartite graph on \({\cal G}_p,{\cal G}_q\), with a real edge for each CRT lift \(x\in[1,M_0]\). For large \(Q\), \(M_0<p^2q^2\), so no double edge.

Fix \(u\in{\cal G}_p\). Its possible lifts \(x=u+p^2 z\) in this interval have \(z\) in a consecutive interval of length \(\asymp M_0/p^2\). Split \(z=z_0+q z_1\), \(z_0\bmod q\). The first raw residue \(a=x\bmod q\) runs over all \(\mathbb F_q\) once as \(z_0\) runs; ignore \(a=0\). The second digit \(b\bmod q\) gives a weighted digit \(a^2b\) varying in an arithmetic progression of slope \(a^2p^2\), with an arbitrary initial value and length \(T=\asymp M_0/(p^2q)\asymp Q^{1-2\eta}\), up to at most one element for each \(z_0\). For a slope \(c\ne0\), uniformly in its initial phase \(v\), the count in \(I=[1,L]\) equals \(LT/q\) plus an error bounded by
\[
 \frac1q\sum_{\ell\ne0}
      |\widehat{1_I}(\ell)|\,|\widehat{1_{[0,T)}}(\ell c)|.
\]
Here the transforms are unnormalized additive Fourier sums on \(\mathbb F_q\). Every slope \(c=a^2p^2\) has at most two preimages, so after summing errors in \(a\) the bound is \(O(q(\log q)^2)\): the \(L^1\) sum of the unnormalized transform of **any interval** in \(\mathbb F_q\) is \(O(q\log q)\), by the geometric series and a harmonic sum. The variation of length by one costs \(O(q)\) at most. Therefore every left vertex has degree \(\asymp LT\asymp Q^{2-3\eta}\), since \(2-3\eta>1\). The same proof gives the comparable lower and upper degree bounds on the other side. A greedy matching then has \(\asymp QL\) distinct edges: the graph has \(\asymp QL\cdot LT\) edges, and greedily choosing an edge discards at most \(O(LT)\) incident others. Use its actual lifts as \(A\).

For each \(r\in\{p,q\}\) the raw \(r\)-residue occupancy is at most \(L\), and \(W_r\gg n^2/r\) by Cauchy. Cubing is a bijection on the unit group modulo \(r^2\) because \(\gcd(3,r(r-1))=1\), so the **score** dictionary at \(r^2\) is also injective. If signed isolation is wanted, for each prime independently retain one sign per nonzero raw residue orbit, making at most four choices per root across the two masks. One pair of these masks retains at least \(n/4\) roots by averaging; both direct injectivity and derivative biases persist on this one retained palette.

For pure cubes, \(x=a+r b\) gives \((f(x)-f(a))/r\equiv3a^2b\bmod r\). For an aligned true chord, \((f(x)-f(y))/r\bmod r\) is therefore a difference of two weighted digits multiplied by 3, with all digits in \([1,L]\). The sum of two such residues lies in a set of at most \(4L\) residues. The number of genuine aligned four-chord tuples satisfying the **congruence** \(d_1+d_2=d_3+d_4\bmod r^2\) is at least \(W_r^4/(4L)\), by Cauchy on those sums. This is larger than the uniform prediction \(W_r^4/r\) by the power \(r/L\asymp Q^\eta\), simultaneously at both actual primes. This conclusion remains with eight distinct physical endpoints: any repeated position between two chords costs at most \(O(nL^2W_r^2)\) tuples after choosing the common root and two same-residue mates. Relative to \(W_r^4/L\) this is \(O(1/Q)\); repeated endpoints within one chord were already excluded. The signed trimming option also leaves \(n\asymp QL\) and the same quantitative comparison.

Thus single-prime raw balance and even two simultaneous complete raw/score isolation tests at true square moduli cannot replace the true high-moment estimate by a uniform derivative count. The construction says nothing about the number of those congruent tuples that are **exact** integer cubic equalities. A positive or uniformly bounded exact \(E_q\) remains a separate task.

[Reproducible real CRT matching](../experiments/support-two-prime-derivative-alignment.js) verifies two square-modulus raw and score dictionaries, genuine nonzero aligned pairs, and their physical cubic score congruences. For \(p=101,q=107,L=23,M_0=5{,}396{,}329\), the greedy fixture has 2,264 actual roots; its alignment densities are 2.0555 and 2.1757 times the full-field uniform benchmark.
