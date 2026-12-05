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

## 3. An all-bank \(n^5\) cut for predicted ordinary or quadratic differences on the very same aligned roots

The following is stronger than assuming the entire aligned footprint is compressed. It applies notwithstanding the true obstruction to modular derivative scattering in §2.

Use \(L_0=M^{o(1)}\) (distinct from the digit width \(L\) of §2). For primes \(q\asymp Q\) keep the legal per-prime raw cap \(qW_q\le L_0n^2\). Of the four actual nonzero aligned chords on the scalar equality, expose one designated chord \(\gamma=(x_4,y_4)\). Suppose the other three obey
\[
 \sum_{i=1}^3 b_i\frac{P_i(x_i)-P_i(y_i)}q \in \mathcal M(q,\gamma),   \tag{2}
\]
where the coefficients \(b_i=b_i(q,\gamma)\) are nonzero integers, \(|\mathcal M(q,\gamma)|\le K\), and the \(P_i\) are integral polynomials of bounded degree and polynomial coefficient height, not affine in \(f\). They may depend on (q,gamma). The condition may absorb the fourth chord's contribution and all known signs into the observed menu. The number of original four-chord records satisfying (2), **summed over actual \(q\) and with an additional factor \(q\) for the full isotropic clone multiplicity**, is
\[
                         \ll L_0 K n^5.                               \tag{3}
\]
For example, the full normalized signed ordinary difference of the original eight roots can be prescribed in a menu depending on only two specified actual roots from one aligned chord. Testing \(\sum_i(x_i-y_i)^2\) is not an instance of (2); the quadratic case is a difference of actual squares, which preserves root phase structure.

**Proof.** For a fixed \(P\), let
\[
 F_{q,P}(\alpha,\beta)=
 \sum_{(x,y)\in{\cal D}_q} e\left(\alpha(f(x)-f(y))
                     +\beta\frac{P(x)-P(y)}q\right).
\]
It is real and \(\ge-n\): the sum **including** \(x=y\) is \(\sum_{r\bmod q}|S_r(\alpha,\beta)|^2\), because on one raw class we can choose any fixed representative and subtract its \(P\)-value before division by \(q\). Thus
\[
 \iint |F_{q,P}|^3 \le \iint F_{q,P}^3+2n\iint |F_{q,P}|^2
 \le C_{q,P}^{\rm clean}+L_0 nW_q.                                    \tag{4}
\]
Here \(C_{q,P}^{\rm clean}\) is the number of triples of nonzero actual aligned chords with exact zero total in both \(f\) and \(P\). The second moment is bounded by the fixed nonzero individual-score divisor receiver. In particular the original \(n\) row diagonal does not become an artificial \(Qn^3\) term in (4).

After giving the actual fourth chord and one candidate in (2), extract both coefficients from the product of three \(F_{q,P_i}(\alpha,b_i\beta)\). Hölder bounds that coefficient by \(\prod_i(\iint|F_{q,P_i}|^3)^{1/3}\le\frac13\sum_i\iint|F_{q,P_i}|^3\), since each \(b_i\ne0\) preserves Haar measure under the integer covering map. The bound is independent of the fourth chord, even if the actual \(b_i\)'s depend on it.

Here is a uniform exact bound \(C_{q,P}^{\rm clean}\ll L_0 nW_q\), **pointwise in \(q,P\)**, avoiding any need to hold a polynomial direction fixed across the bank. Give the first actual aligned chord, in \(W_q\) ways. The remaining two have prescribed \(P\)-sum \(h\) and prescribed cubic score sum \(s\ne0\) (the first score is nonzero). Write their roots as \((x,y),(z,w)\) and \(T=z-y\). If \(\deg P=3\), subtract the leading coefficient times \(f\), correspondingly adjusting its prescribed sum \(h\); the remaining \(P\) has degree one or two since the original \(P\) was not affine in \(f\). Thus assume \(\deg P=d\ne3\), \(d\ge1\). For the actual pairs,
\[
 P(y+T)-P(y)=h-P(x)+P(w),\qquad
 f(y+T)-f(y)=s-f(x)+f(w).                                             \tag{5}
\]

Fix a true head \(x\). The resultant in \(w\) of the two right sides of (5) is a nonzero polynomial-height integer except for \(O_d(1)\) head values. To verify this uniform exceptional bound, the complex plane curve \(f(w)-f(x)+s=0\) is geometrically irreducible: a reducible cubic would have a line, and substituting a nonvertical line \(w=ux+v\) gives \(u^3=1,v=0\), then the constant \(s\ne0\) prevents an identity. Vertical lines are also impossible. If this curve were contained in \(P(w)-P(x)+h=0\), write uniquely
\[
 P(X)=R_0(f(X))+X R_1(f(X))+X^2 R_2(f(X)).
\]
The minimal cubic of \(w\) over \(\mathbb C(x)\), with \(f(w)=f(x)-s\), forces \(R_1=R_2=0\). Then \(R_0(f(x)-s)-R_0(f(x))\) being constant and \(s\ne0\) force \(R_0\) affine, excluded. Bézout now gives boundedly many exceptional complex \(x\), and the usual integral resultant coefficients at a good actual \(x\) have polynomial height.

At a good head \(x\), the case \(T=0\) would give a common root of both right sides, so is impossible. Otherwise \(T\) divides both right sides in (5) and hence their nonzero integer resultant, giving \(L_0\) possibilities for \(T\). For fixed \(T\ne0,x,h,s\), (5) has only boundedly many \((y,w)\). If \(d=1\), the first equation fixes \(w\), then the second fixes finitely many \(y\). Otherwise on any common complex curve component a pole of one coordinate, on its projective normalization, is a pole of both by the cubic equation, with orders \(e_y,e_w>0\) satisfying \(2e_y=3e_w\). The leading terms of the other equation give \((d-1)e_y=d e_w\), which is impossible unless \(d=3\). So no curve component remains, and Bézout bounds the finite fibres. For each exceptional \(x\), select the actual \(y\) in \(n\) ways and read the other nonzero exact cubic score at divisor cost. This proves \(C_{q,P}^{\rm clean}\ll L_0 nW_q\), uniformly even for adaptive bounded-degree \(P\). It is consistent with the fixed-direction sparse sixth theorem [Hughes–Wooley, Theorem 3.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=7), but the latter alone would not authorize arbitrary changing polynomial directions in the \(q\)-sum.

Now (4) is uniformly \(\ll L_0 nW_q\), and \(\sum_q W_q\le L_0n^2\) directly by the \(L_0\) choices of a prime dividing an actual nonzero raw gap. Thus summing the \(K\) coefficients with the \(qW_q\) charge for the full clones and the exposed actual chord gives \(L_0 K n\sum_q qW_q^2\le L_0 K n^5\), proving (3).

There is also a distinct two-chord version: prescribe at most \(K\) values of a nonzero weighted sum of the normalized ordinary gaps of only two designated chords, with each coefficient nonzero and fixed on the roster. Write the two constrained factors as \(F_q(\alpha,b_1\beta)F_q(\alpha,b_2\beta)\) and the other two as \(F_q(\alpha,0)^2\). Cauchy in the two variables, then Haar invariance under each \(b_i\), bounds any coefficient by the same \(\iint F_q(\alpha,\beta)^2F_q(\alpha,0)^2\le L_0W_q^2\) used in §1. Summing \(q KW_q^2\) over the bank gives \(\ll L_0 K n^4\). Thus one original gap difference \(\Delta j\) or \(\Delta k\) between the matching upper/lower chords, if confined to a physical interval of length \(Q n\), is enough for an \(Ln^5\) full-clone cut. A short total of all four raw gaps is **not** a source of the short two-chord constraint. Neither type of numerical prediction is claimed for an unrestricted positive roster.
