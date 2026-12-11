# Gluing many genuine score or four-root lag progressions through small overlaps

**Unrestricted cubic eighth moment OPEN.** This is an all-amplitude restriction on a specific real cover. The cover can have arbitrarily many adaptively translated pieces of different lengths and pitches. It is not a supplier of such a cover. In particular it does not infer an integer cover from a finite CRT grid or from high but non-near-unit Fourier values.

Let \(B\subset[-M,M]\cap\mathbb Z\), \(m=|B|\), with \(M=m^{O(1)}\), and \(f\) a fixed integral cubic. Choose \(B\) to maximize \(T_8(C)/|C|^\beta\) over true subalphabets of an original input, with fixed \(\beta>0\); \(\beta=5\) retains any original fixed-power eighth excess at polynomial relative height. Put \(T=T_8(B)\), \(G=T/m^4\), \(L=M^{o(1)}\). Use one of the following fixed physical probability laws on integer labels throughout:
- the genuine root law \(m^{-1}\sum_{x\in B}\delta_{f(x)}\), including the multiplicity of equal outputs;
- the genuine four-root occurrence law \(\nu(t)=m^{-4}\#\{(x_1,x_2,x_3,x_4)\in B^4:f(x_1)+f(x_2)-f(x_3)-f(x_4)=t\}\).

All APs below are real integer progressions; length counts terms, and they may be chosen after the data. Steps can be taken positive. For the arithmetic estimates assume nontrivial steps have polynomial height; in the nontrivial range this is automatic after trimming unused tails, because every used piece then contains two different physical values from the corresponding law. Bounds marked \(L\) can change from line to line.

Define the joint aperture demand
\[
  \mathcal A(e)=\max\{(em)^3,\ e^{12}G^3\}.
\]
It keeps the elementary actual root count when overlaps are small, instead of using only the hereditary estimate at every scale.

## 1. Overlap star with nonconstant masses and arm lengths

A central progression \(P_0\) has length at most \(R_0\). An arbitrary family of arms \(P_i\) has lengths at most \(R_i\) and actual overlaps \(\mu(P_0\cap P_i)\ge\eta_i>0\), where \(\mu\) is one of the laws above. Suppose every \(\eta_i m\ge m^\kappa\) for some fixed \(\kappa>0\), \(\mu(\bigcup_iP_i)\ge u\), and \(u m\ge m^\kappa\). Then
\[
 \boxed{\quad R_0\max_i\frac{R_i}{\mathcal A(\eta_i)}
               \ \gg\ L^{-1}\mathcal A(u).\quad} \tag{1}
\]
No fixed or bounded menu of \(P_i\)'s is presumed. For \(R_0,R_i\le R\) and \(\eta_i\ge\eta\), this reads \(R\gg L^{-1}\sqrt{\mathcal A(u)\mathcal A(\eta)}\). At constant union mass \(u\), \(T=m^{5+\delta}\), \(\eta=m^{-s}\), the threshold exponent is \(3+\max(3\delta-6s,(3\delta-3s)/2)\), as compared to the separate per-arm exponent \(3+\max(3\delta-12s,-3s)\). In particular even for \(\delta/3<s<\delta\), where the separate hereditary overlap estimate weakens, a true star with lengths \(R\le m^3\) is obstructed by a power. This genuinely admits power-small overlaps and a polynomial number of arms.

*Raw local cost.* If \(D\subset B\), \(|D|=em\), Minkowski on its complement and extremality give \(\|F_D\|_8\ge [1-(1-e)^{\beta/8}]\|F_B\|_8\gg_\beta e T^{1/8}\). If its scores are in one length-\(J\) AP, the [fixed-cubic rank-one inverse and original raw-projection estimate](https://github.com/Su-long-ai/math/blob/b82095cf/checkpoints/original-robust-modular-progression-four-root-receiver.md#sharper-ordinary-progression-obstruction-on-a-true-ratio-extremal-input) give \(\|F_D\|_8^8\le L |D|^4 J^{1/3}\). This also holds for \(L\) possibly overlapping score APs of lengths at most \(J\): partition the genuine roots by one deterministic owner and add their \(L^8\) norms, using \(\sum_j\sqrt{|D_j|}\le\sqrt{\#j\,|D|}\). Every factor from a fixed power of \(\#j\) is absorbed in \(L\). For \(\mu=\nu\), any region of occurrence mass \(e\) can use the same bound by fixing one actual ordered triple of roots (averaging), leaving at least \(em\) fourth roots in one translated/reflected copy of that region. This freezing may differ between regions. The same single maximal-length bound for \(L\) APs must also be \(\gg L^{-1}(em)^3\) by the rank-one physical cubic-root count, with a single shared prefix for the union if needed. Thus the combined demand is \(\gg L^{-1}\mathcal A(e)\). If the length prediction is below one, the inequality has no strength; the requirement \(em\ge m^\kappa\) ensures at least two distinct observed outputs and prevents using a formal singleton pitch.

*Integer gluing before the final root freeze.* Write \(P_i=a_i+d_i[0,R_i-1]\) without loss for integer upper lengths, and let \(g_i=\gcd(d_0,d_i)\), \(b_i=d_0/g_i\), \(c_i=d_i/g_i\). Its intersection with \(P_0\) is itself an integer progression of step \(\operatorname{lcm}(d_0,d_i)\). If that intersection has \(J_i\ge2\) terms, then \((J_i-1)c_i\le R_0-1\) and \((J_i-1)b_i\le R_i-1\). The true intersection mass gives \(J_i\gg L^{-1}\mathcal A(\eta_i)\), so
\[
 b_i R_0+c_iR_i\ll L\, R_0\frac{R_i}{\mathcal A(\eta_i)}.
\]
For any single actual divisor \(b\mid d_0\), all arms with \(b_i=b\) are in the same residue \(a_0\bmod d_0/b\), even when their pitches and translates differ. All their real intervals intersect the real interval of \(P_0\). In that *one* residue, measured in units \(d_0/b\), the original anchor span is at most \(bR_0\) and each arm departs from it by at most \(c_iR_i\) to either side. They therefore fit a single integer AP, with number of terms at most \(O(1+\sup_{b_i=b}(bR_0+c_iR_i))\). The number of different \(b\)'s is \(\tau(d_0)\le L\) at polynomial height. This is a compression of the actual union, not a sum of the arm probabilities or a substitution of related slots. Finally apply the local cost to the total mass \(u\) in these \(L\) APs (freeze a single real prefix for \(\nu\), after gluing). It gives \(\mathcal A(u)\ll L R_0\max_i(R_i/\mathcal A(\eta_i))\), proving (1).

## 2. Fixed-diameter connected cover

Let every piece have length at most \(R\). Connect two pieces when their true overlap has mass at least \(\eta\), with \(\eta m\ge m^\kappa\). Suppose some one piece is joined to every piece in the retained family by a chain of at most a fixed \(D\) such edges; the retained union has mass at least \(u\). Then
\[
        R\ \gg\ L^{-1}\mathcal A(u)^{1/(D+1)}\mathcal A(\eta)^{D/(D+1)}. \tag{2}
\]
To see this, let \(B_* = L R/\mathcal A(\eta)\ge1\) with a sufficiently large constant. At any edge \(j-1,j\), the primitive pitch quotients \(b_j=d_{j-1}/\gcd(d_{j-1},d_j)\), \(c_j=d_j/\gcd(d_{j-1},d_j)\) are at most \(B_*\) by the just-proved overlap step. For a chain of length \(\ell\le D\) let \(g\) be the gcd of **all** its pitches. For every node \(i\), \(d_i/g\) divides \(\prod_{j\le i}c_j\prod_{j>i}b_j\), as is seen at each prime by comparing its valuation at node \(i\) to the minimum along the chain. Thus all these quotient pitches are at most \(B_*^D\). All offsets are congruent modulo \(g\) to the anchor's, because consecutive progressions genuinely intersect. Their physical intervals are chained by intersections; in units of \(g\) any arm reached this way is contained in the anchor expanded by \(O((D+1)R B_*^D)\) on each side. Group these enlargements by the divisors \(d_0/g\mid d_0\) and use the same local cost as above. This proves \(\mathcal A(u)\ll L R B_*^D\) and hence (2). The fixed diameter assumption is real. One must not take the gcd of all pitches globally across unconnected/long chains, nor charge the entire graph to the number of nodes.

## 3. Exact scope: original angular band and matched-octet law

For a cover of the **root** law (not just a lag cover), let \(D\) be the actual root subalphabet in the union, \(e=|D|/m\). If a true original measurable band \(E\) has \(\int_E|F_B|^8\ge vT\) and \((1-e)^\beta\le v/2^8\), Minkowski on this precise \(E\) yields \(\int_E |F_D|^8\ge vT/2^8\). Thus the glued cover tests that actual band at every amplitude, even though it does not preserve amplitudes pointwise or assert that this is a dyad of \(F_D\). For the star, if its overlap is at least \(\eta\) and lengths at most \(R\), this gives \(R\gg L^{-1}\sqrt{\mathcal A(\eta)G^3 v^3/e^{12}}\). It requires a root cover with genuinely small omitted band norm. One cannot apply the same statement after freezing a single prefix in the lag law and silently call the result nearly all the original roots.

The genuine matched law is \(\lambda(t)=r(t)^2/T\), not \(\nu\). If one has a verified RN budget \(\lambda\le J\nu\) on the regions tested, one can substitute \(\eta_i/J,u/J\) into (1). More generally in a fixed genuine multiplicity dyad \(r(t)\asymp K\) carrying fraction \(v\) of all matched octets, use \(\nu(\text{window}\cap\text{dyad})\asymp v(G/K)\lambda(\text{window}\mid\text{dyad})\); the multiplier cannot be dropped. No claim that the near-full or middle-amplitude construction supplies enough common centered overlap in either law.

A finite pure/nonpure genuine-lag regression is part of [the native-angle harness](../experiments/support-native-angular-high-degree-and-direct-crt-grids.js). It tests varying true overlaps, compression by divisors at exact (potentially distinct) pitches, one physically frozen prefix for the union, and the cap on difference support for weighted/nonuniform original lag probabilities. Finite data validate those identities, not the asymptotic cover supply.
