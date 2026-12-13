# Genuine low digits and the dilute raw-gap gate for common-field charts

**A necessary calculation in the near-sixth low-fold model, not a proof of the unrestricted moment.** The simple nonlinear chart examples store one (or more) genuine score digits as linear readings of the entire raw word. Such examples can pass the almost-diagonal **total** raw energy and the prescribed Hermite projection tests. They cannot pass the stronger physical estimate on the progression of raw gaps divisible by the native prime. This narrows the useful next falsifier: it must combine the actual charts strongly enough to recover a predominantly linear digit reading, or supply a genuinely nonlinear obstruction.

We use the [simultaneous physical charts](https://github.com/Su-long-ai/math/blob/c036571aeff60ede54424db0a4e84d35f8c1ff71/checkpoints/original-polynomially-sampled-physical-projection.md) and the [all-grid gap bound](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-critical-all-grids-and-raw-square-lifting.md) as inputs where indicated. Fix \(k\ge 4\), physical height \(M=P^{k+o(1)}\), \(n=P^{k/2+o(1)}\), and a native prime \(P\). Let \(R_x=(a_0,\ldots,a_{k-1})\) be the actual integer base-\(P\) word (ordinary or balanced, with constant carry choices); \(a_0\bmod P=x\bmod P\). Write \(L=P^{o(1)}\).

## 1. A short affine menu cannot store even the first score digit

Assume the physical gap estimate
\[
  \sum_{0<|j|\le K} m(Dj)^2 \le L\max(n,K),\qquad
  m(h)=\#\{x,x+h\in X\}.
\]
If a subset \(X_*\) of size \(m\gg P\) satisfies
\[
     \ell(R_x)=F(a_0)+e_x\quad\bmod P,\qquad e_x\in E,\quad |E|=J,
     \tag{1}
\]
where \(\ell\) is a fixed linear form independent of the first-coordinate form, then
\[
                  m\ll_k L P^{k/2-1/4}J^{1/2}.                 \tag{2}
\]
The function \(F\) may be entirely arbitrary. Constants, a bounded height factor and all subpower losses can be absorbed into \(L\).

In fact at least \(m^2/P-m\) ordered distinct pairs in \(X_*\) have equal \(a_0\bmod P\). Their digit difference modulo \(P\) lies in the union of at most \(J^2\) parallel codimension-two affine spaces
\[
                v_0=0,\qquad \ell(v)\in E-E.
\]
A fixed vector \(v\bmod P\) determines at most \(O_k(1)\) physical differences \(h\): each actual digit difference has \(O(1)\) possible lifts in an interval of length \(O(P)\), and the sum of lifted digits times powers of \(P\) is the true difference. Thus at most \(O_k(J^2 P^{k-2})\) nonzero multiples of \(P\) support these pairs. Cauchy gives a lower bound \(\gg_k m^4/(J^2 P^k)\) for the nonzero raw-gap square sum on this progression. The assumed upper bound with \(D=P\), \(K=\lceil 2M/P\rceil\) is \(LP^{k-1}\), proving (2). More generally the proof only needs the asserted difference menu for \(m^2/(LP)\) pairs, not pointwise (1).

For \(F(a_0)=f(a_0)\bmod P\), a reading proportional to the first coordinate is no exception when \(f\) is a fixed true cubic and \(P\) is large. Each error fixes a nonconstant cubic in \(a_0\), with at most three roots. If \(B_b=|X\cap(b+P\mathbb Z)|\), the all-grid estimate and Cauchy give
\[
     \sum_b B_b^2=n+\sum_{0<|j|\le 2M/P}m(Pj)\le LP^{k-1}
                 \le Ln^2/P.
\]
The at most \(3J\) possible classes thus have total size at most \(Ln\sqrt{J/P}\). In particular no subpower menu of true affine readings (including proportional ones) fits the all-grid budget.

The same conversion quantifies the Fourier test. For \(1\le r\le k/2\) fix a low prefix \(t=(a_0,\ldots,a_{r-1})\), and let \(A_t\) be its set of remaining digit vectors in \(\mathbb F_P^{k-r}\). Define \(B(\xi)=\sum_t|\sum_{u\in A_t}e_P(\xi\cdot u)|^2\). Its diagonal is exactly \(n\). All nonzero difference vectors for same-prefix pairs lift with bounded multiplicity to physical gaps divisible by \(P^r\), so by Plancherel
\[
          \sum_\xi |B(\xi)-n|^2 \ll_k L P^{2(k-r)}.            \tag{3}
\]
Thus at most \(L\) distinct Fourier modes can have \(B(\xi)-n\ge P^{k-r}/L\) (with an enlarged subpower \(L\)). A large cluster of such modes need not come from a pointwise affine graph.

## 2. Two real score digits can pass the weaker tests

Here is an explicit sampling procedure verifying that the total raw energy alone does not replace (2). Put \(k=2d\), \(d\ge4\). Uniformly list the \(P^d\) low digit words \(u=(a_0,\ldots,a_{d-1})\); delete the \(O_f(1)\) values \(a_0\) with \(f'(a_0)=0\bmod P\) if desired. In positions \(d,d+1\) place respectively
\[
       b_0=f(a_0)\bmod P,\qquad
       b_1=\left(f'(a_0)a_1+\left\lfloor f(a_0)/P\right\rfloor\right)\bmod P.
       \tag{4}
\]
Fill positions \(d+2,\ldots,2d-1\) independently uniformly for each word. Let \(x(u)\) be the corresponding physical integer. Formula (4) consists of the **first two actual base-\(P\) digits of \(f(x(u))\)**, not of a proxy score. Both are linear readings of the full raw word in every full Hermite chart. No statement about small growth of actual \(f(x(u))\) is made.

*Total raw energy.* The two-coordinate graph \(B_2=(a_0,a_1,b_0,b_1)\) has additive energy \(O_f(P^4)\) over \(\mathbb F_P\), even if the carry function of \(a_0\) in (4) is changed arbitrarily. Fix the common \(a_0\)-sum \(s\). If \(3 a s+2b\ne0\) for \(f(T)=aT^3+bT^2+cT+e\), the common \(b_0\)-sum determines the unordered \(a_0\)-pair; for a distinct pair the two \(f'\) values differ and the common \(a_1\)-sum and \(b_1\)-sum determine the two \(a_1\)'s. The repeated-\(a_0\) cases cost \(O(P^4)\) in total by the common \(a_1\)-sum alone. For the single exceptional \(s\), the slopes within each \(a_0\)-pair agree. If the slopes of two compared pairs differ, their common \(a_1\)-sum is fixed, giving \(O(P^4)\) overall; if they agree there are \(O(1)\) matching \(a_0\)-pairs per \(a_0\), again giving \(O(P^4)\). The remaining low-coordinate sums contribute \(P^{3(d-2)}\) possible quadruples. Outside ordinary multiset diagonals, each remaining high-coordinate constraint on a quadruple costs \(1/P\) independently. Thus the expectation of full word energy is \(O_f(P^{2d})\). An actual additive equality differs from a vector equality by one of \(O_k(1)\) fixed carry vectors, each of which costs at most the vector energy by Cauchy. The real integer energy is therefore \(P^{2d+o(1)}\) for a joint good sample.

*Maximum raw gap.* For any nonzero physical gap \(h\), \(h\bmod P^d\) is nonzero whenever a pair exists (the low word is unique). The candidate directed edges are a permutation \(u\mapsto u+h\bmod P^d\), splittable into three matchings. In one matching the high independent coordinates cost \(P^{-(d-2)}\) per edge, without even imposing the first two high-digit constraints. The mean is \(O(P^2)\). A binomial tail and a union bound over \(O(P^{2d})\) possible gaps give \(\max_{h\ne0}m(h)\ll P^2\log P\) with probability tending to one. For \(d\ge4\) this is at most \(P^{d/2+o(1)}\).

*Hermite and real projections.* Prescribe any fixed finite collection of total-order-\(d\) profiles, allowing \(t\) genuine top coordinates as part of the profile. For \(t\le d-2\), the top coordinates fix \(t\) of the independent high digits. With \(e_0\) jets at zero, those jets just give the first \(e_0\) raw low digits. The remaining independent high columns at nonzero jets have rank \(\min(d-2-t,d-e_0-t)\): they are consecutive powers starting at \(T^{d+2}\), and this common factor is a unit at every nonzero node. Thus only \(\max(0,2-e_0)\) dimensions remain after these random variables.

For \(e_0=0\), remove the rank of unused uniform low coordinates \(a_j\), \(j\ge2\), from this residual projection. The remaining one or two linear forms read \(B_2\). A nonzero form on \(B_2\) has fibres \(O_f(P)\): the \(a_1\)-slope is a constant plus a constant times \(f'(a_0)\); if identically zero, the form is a nonconstant polynomial in \(a_0\). Two independent forms have collision count \(O_f(P^2)\) whenever their \(2\times2\) coefficient matrix on \((a_1,b_1)\) is not identically zero. At rank two, compare two \(a_0\)'s and solve the two equations for their respective \(a_1\)'s except when \(f'(a_0)=f'(a_0')\), which gives only \(O_f(P)\) pairs and at most \(P\) choices each. At rank one, one nonconstant test on \(a_0\) alone restricts to \(O_f(P)\) pairs of \(a_0\)'s and the other gives \(O(P)\) choices of \(a_1,a_1'\) except for \(O_f(1)\) exceptional \(a_0\)-pairs. Rank zero would put the first raw coordinate in the span of the chosen projections; applying this to the monic product \(G(T)\) of the prescribed nonzero jet factors is a contradiction, because \(G(0)\ne0\) and no top coordinates of \(G\) are present.

For \(e_0=1\), the only remaining form after fixing \(a_0\) must either read a free low coordinate or have a nonzero \((a_1,b_1)\) coefficient. Otherwise the coefficient of \(T^d\) would lie in the projection span with the first coordinate. Applying to \(T^tG(T)\), now with \(G\) including \(T\), contradicts this since \(\deg(T^tG)=d\). Such an \(a_1\) test is uniformly distributed except on \(O_f(1)\) fixed exceptional values of \(a_0\), which may be removed simultaneously. For \(e_0\ge2\) there is no residual. For \(t=d-1\) or \(d\), the projection exposes \(b_1\) or both \(b_0,b_1\); the possible extra scalar jet is supplied by \(a_0\) at zero or by \(a_2\) at a nonzero node. Removing the critical \(a_0\)'s as above makes these cases uniform up to a constant. These mixed-profile statements are for each prespecified finite family, not a uniform claim over all moving nodes. In all cases two distinct inputs with the same deterministic residual agree on the random output coordinates with probability \(P^{-\mathrm{rank}}\). The expected collision count of each profile is \(O_{k,f}(P^d)\). Markov with a subpower threshold and a finite union bound give one joint good sample.

**The model decisively fails the all-grid bound.** Its highest block encodes \(b_0=f(a_0)\bmod P\) linearly and independently of \(a_0\); (2) applies to the entire model. More explicitly, native same-\(a_0\) pairs have \(\gg P^{2d-1}\) weight, and all their gaps occupy \(O(P^{2d-2})\) true integers. They cost \(\gg P^{2d}\) on \(D=P,K=O(P^{2d-1})\), a power above the all-grid allowance. This is why the model is a warning about the weaker tests, not a counterexample to the conditional low-fold model or to the moment.

For a smaller pure single-digit illustration, as independently observed by the PTE auxiliary, use \(k=4\) and \(R(T)=a+bT+b^2T^2+f(a)T^3\): its two-dimensional pair/jet projections have bounded fibres and its total raw energy is \(O(P^4)\), but the same \(D=P\) loss already excludes it.

## 3. An exact integer divisibility test, and the remaining cost

Suppose an actual score-digit decomposition uses true integer evaluation axes at \(k\) taps \(\lambda_j=A c_j\), with the \(c_j\) distinct and nonzero. An axis difference vanishes at all but its one tap, **as an exact integer evaluation**, not merely mod \(P-\lambda_j\). Monic integer polynomial division implies that its constant term is divisible by \(A^{k-1}\). Hence on one fixed affine translate of the sum of all these axis spaces, the genuine low score digit lies in one residue modulo \(A^{k-1}\). This remains true for Hermite axes by counting the multiplicities of the other jet blocks. If such exact decompositions existed on \(n/L\) true roots with \(A^{k-1}\) a fixed power of \(P\), the native raw residue Cauchy bound from §1 and the at-most-three fibres of \(f\bmod P\) would forbid them.

For bounded taps this is not an asymptotic contradiction. Growing the taps cannot simply be inserted into the existing stencil proof: for degree \(r-1\) score words their true evaluation intervals may have length \(O(P A^{r-1})\). The cost of resolving the carries on all these intervals is larger than the \(A^{k-1}\) gain. Reversing the score word and using small rational taps instead reintroduces the same powers of \(A\) when clearing denominators. Pre-coloring by the true low digit modulo \(A^{k-1}\) pays for the gain and is circular. What remains is to obtain small-complexity true carry information without absorbing that gain, or to force a sparse affine reading by combining different degree, remainder and real blocks.

The [finite exact runner](../experiments/original_low_score_digit_gap_gate.py) checks the carry-to-physical conversion and the two-digit separation on explicit samples. None of its tests proves the sample estimates asymptotically; those follow from the counting above.

## 4. If most single axes are algebraic, the genuine low-fold model is impossible

This is a conditional supply target, not an assertion that small defects imply algebraic curves. Consider one full, fixed \(k\)-single-tap chart from the physical construction. On a common retained true root set of size at least \(n/L\), write
\[
                  \overline D_{f(x)}=c+\sum_i \Phi_i(b_i(x))
\]
in the actual balanced score digits modulo \(P\). Each section \(\Phi_i\) is injective since its axis projection is its input label. By the small additive defect on the full domain, \(|\Phi_i(\mathbb F_P)-\Phi_i(\mathbb F_P)|\le LP\): for each pair the difference is \(\Phi_i(b-b')\) up to an element of the defect set.

Suppose the values of \(r>3k/4\) of these sections, on the retained roots, lie on the union of at most \(P^{o(1)}\) algebraic curves of degree \(P^{o(1)}\) per axis. It suffices to count absolutely irreducible components over the algebraic closure, since splitting into components only costs their total degree. For any component \(C\) that is not a line and any nonzero vector \(h\), \(C\cap(C+h)\) has at most \((\deg C)^2\) points by the degree intersection inequality, unless \(C+h=C\). In the latter case any point \(z\in C\) yields its \(P\) distinct points \(z+jh\), forcing the line \(z+\overline{\mathbb F}_P h\) inside \(C\), since \(P>\deg C\). This is again impossible for a nonlinear irreducible curve. The degree intersection bound for affine lines or curves in higher ambient dimension also follows by taking a generic linear projection to the plane that separates the finitely many intersection points and does not identify the two curves. Thus a nonlinear component can contain at most \(P^{1/2+o(1)}\) axis values, by the difference-set bound above.

Here this small number of labels has negligible genuine root mass. Indeed a fixed chart's one dimensional moduli are \(q_i=P+c_i\), of size \(\asymp P\), and we can take the same \(P\) outside a density-zero exceptional set so that their squarefull parts are \(P^{o(1)}\). For every fixed \(\epsilon>0\), a squarefull part exceeding \(P^\epsilon\) implies \(d^2\mid q_i\) for some \(d>P^{\epsilon/3}\), since the largest square divisor of each prime power of exponent at least two is at least the two-thirds power of that prime power. Counting integer parameters gives \(O(P^{1-\epsilon/3}+\sqrt P)\), also negligible along prime dyads. The same argument allows bounded linear tap coefficients and comparable positive moduli by counting all integers of the possible modulus scale. The true congruence \(f(x)\equiv b\pmod {q_i}\) consequently admits at most \(P^{o(1)}\) residues of \(x\bmod q_i\), by CRT and the at-most-three root bound at good squarefree prime factors (the finitely many coefficient primes are harmless). Fixed quotient colors identify an axis label with a unique true score residue, or at most \(P^{o(1)}\) choices. Also Cauchy and the all-grid bound give \(\sum_{a\bmod q_i} |X\cap(a+q_i\mathbb Z)|^2\le L n^2/P\), as in §1. Hence the \(P^{1/2+o(1)}\) labels on nonlinear components cost at most \(n P^{-1/4+o(1)}\) actual roots per axis. This step is for linear \(q_i\), not an assumed squarefree-value estimate for arbitrary fixed-degree \(G_i(P)\).

After that deletion, choose line membership on the \(r\) axes (subpower many choices) and fix individual values on the other axes (at most \(P^{k-r}\) choices in total). For each such choice the real balanced score word belongs to a residue coset of an affine subspace of dimension at most \(r\) modulo \(P\). Its integer lifts in the \(3k\)-digit box are the intersection of that box with a lattice coset; they give at most \(P^r\) actual addresses. Physical evaluation at \(P\) makes this an integer convex progression of fixed rank at most \(3k\) and at most \(P^r\) distinct values. The [sharp fixed-rank cubic occupancy](https://github.com/Su-long-ai/math/blob/a2e7c6db/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md) bounds true cubic roots on each by \(LP^{r/3}\). The total is at most
\[
                        L P^{k-r+r/3}< P^{k/2-o(1)}
\]
by a fixed power for \(r>3k/4\), contradiction. In particular, a bounded- or subpower-degree genuine axis polynomial parametrization on all but fewer than a quarter of the axes suffices; no linearity assumption on its parameter is needed. It is not enough to fit just one scalar score coefficient by a nonlinear function while leaving the other genuine coefficients arbitrary.

## 5. Bounded-degree readings of just the first digit cannot work across all stencils

This is another **conditional** supply target. It does not require polynomial parametrizations of all score-word coefficients as in §4, but does require fits on the same retained roots across many stencils. Let \(k\ge6\) be even and \(D\ge2\) fixed. Suppose \(X_*\) consists of at least \(n/L\) actual roots in the same base \(P\) chart. Put \(t=R(0)\) and \(F(t)=f(t)\bmod P\). On a sufficiently large fixed set of distinct ordinary nodes \(\lambda\) suppose that, for every \(k\)-element subfamily \(J\),
\[
       F(t)=c_J+\sum_{\lambda\in J} h_{J\lambda}(R(\lambda))
                       \qquad (R=R_x,\ x\in X_*),                 \tag{5}
\]
where \(h_{J\lambda}\) is a polynomial over \(\mathbb F_P\) of degree at most \(D\). A common subpower menu with one retained common selection also suffices. No restriction on the other score coefficients is needed. We show that (5) contradicts the physical all-grid bound.

Use functions on \(X_*\), and filter by restrictions of raw polynomials of total degree at most \(j\) in the \(k\) digit coordinates. Denote by \(r_j\) the dimension of the span of the coefficients of \(R(T)^j\) modulo the filter at \(j-1\). For \(j(k-1)+1\) distinct nodes, the evaluations \(R(\lambda)^j\) span this same space, by Vandermonde.

### Higher-degree small spans are impossible

Suppose \(r_j\le k\) for some \(j\ge3\). Let \(W\subset \mathbb F_P[T]_{\le j(k-1)}\) be the subspace annihilated by the coefficient functionals implementing the relations, so \(\dim W=r_j\). The actual root words belong to the affine variety given by these equations after subtracting their lower-degree polynomial right hand sides. Its projective portion at infinity lies in the projectivized cone
\[
                       C_W=\{R:R(T)^j\in W\}.                    \tag{6}
\]
We claim \(\dim C_W\le (r_j+j-1)/j\) over the algebraic closure for \(P>j(k-1)\). A component of projective dimension \(s-1\) meets any \(s-1\) projective hyperplanes \(R(\alpha_i)=0\) in at least one nonzero word. Take the \(\alpha_i\) generic and distinct over the algebraic closure. The nonzero \(R^j\in W\) then vanishes at all \(\alpha_i\) to order at least \(j\). Generic \(j\)-jet evaluations on a polynomial subspace have rank \(\min(\dim W,j(s-1))\): at one ordinary point, independent polynomials have an echelon basis with distinct degrees and nonvanishing Wronskian in large characteristic, so the first \(j\) jets give the minimum rank; repeat on the remaining kernel and choose each point outside the next exceptional locus. Thus \(r_j>j(s-1)\), proving the assertion. Every positive-dimensional affine component has projective infinity of dimension one less than itself, so the affine variety also has dimension at most \(\lfloor(r_j+j-1)/j\rfloor\). Bounded-degree algebraic sets of this dimension have \(O_{k,D}(P^{\lfloor(r_j+j-1)/j\rfloor})\) points over \(\mathbb F_P\), by degree and generic projection (or the usual finite-field point bound in terms of degree). This is smaller than \(n/L\) by a fixed power when \(j\ge3\) and even \(k\ge6\).

Hence all \(r_j\ge k+1\) for \(3\le j\le D\). Greedily select \(k+1\) nodes whose power-evaluation classes are independent in each of these quotient spaces. Whenever a span is not yet full, a dual functional vanishing on it and not on the total class span excludes at most \(j(k-1)\) nodes, by the degree of its polynomial in \(\lambda\). Thus \(k+1+(k-1)\sum_{j=2}^D j\) distinct nodes suffice to do this simultaneously for all required \(j\). Comparing (5) for the \(k+1\) leave-one-out subfamilies of this selection in the top quotient forces the class of \(F(t)\) to vanish, since the intersection of spans of proper subsets of an independent list is zero. The highest-degree term in each such representation can then be removed, and one descends to show that \(F(t)\) is a quadratic raw function on \(X_*\). If \(r_2\ge k+1\), select the nodes to be independent in the quadratic quotient as well; the final descent makes \(F(t)\) affine, impossible by §1. It remains to rule out \(r_2\le k\) with one genuine quadratic decoder, which also covers \(D=2\) by applying the same leave-one-out argument if \(r_2\ge k+1\).

### The quadratic case uses physical same-first-digit gaps

Let \(A\) be the coefficient functionals satisfying relations \(c(R^2)=L_c(R)\) on \(X_*\), where \(L_c\) is affine in the raw word, and write
\[
                         q(R^2)+L(R)=F(t).                       \tag{7}
\]
An affine \(F(t)\) is already forbidden, so \(q\notin A\). Let
\(W_0=(A+\langle q\rangle)^\perp\subset\mathbb F_P[T]_{\le 2k-2}\), of dimension \(r_2-1\le k-1\). If \(\dim W_0=k-1\) and \(W_0\) is contained in the space of multiples of \(T\), the coefficient functional \([T^0]\) lies in \(A+\langle q\rangle\). Combining its relations and (7) gives a fixed affine raw form equal to \(t^2-c F(t)\). A form independent of the first coordinate violates §1, and a proportional form leaves \(O(1)\) possible \(t\)'s because \(t^2-c f(t)\) minus an affine linear function is never the zero polynomial for a genuine cubic (even if \(c=0\)). Thus the phase-space degeneracy cannot occur, so
\[
                         \dim (W_0\cap T\mathbb F_P[T])\le k-2.   \tag{8}
\]

For equal-\(t\) pairs, write \(H=R-R'\), \(S=R+R'\). The difference of squares is \(H S\), and the differences of the affine terms are linear in \(H\). Therefore the defining relation differences together with (7) make a linear system for \(S\), with homogeneous kernel \(\{U:H U\in W_0\}\). For generic \(H\) in the \(k-1\) dimensional hyperplane \(H(0)=0\), this kernel is zero: choose \(H=T\prod_{i=1}^{k-2}(T-\alpha_i)\) with generic distinct \(\alpha_i\ne0\), so (8) and generic evaluations annihilate every nonzero element of \(W_0\) divisible by \(H\). Multiplication by a nonzero polynomial is injective. A nonzero maximal minor of the linear system therefore vanishes for at most \(O_k(P^{k-2})\) raw gap words in that hyperplane. The exceptional set includes only polynomial information in the degree-\(k-1\) raw word, not physical quotient representatives.

Modify \(q\) by a member of \(A\), adjusting \(L\) accordingly, so that \(q(H^2)\) is not identically zero on \(H(0)=0\); this is possible because only two independent coefficient functionals vanish on all squares in that hyperplane (coefficient indices \(0,1\)), while \(\dim A\ge k-1\). This adds only \(O_k(P^{k-2})\) exceptional raw gap words. For any other projective direction \(H\), the center \(S\) is unique if it exists and is unchanged on replacing \(H\) by \(\lambda H\): both the matrix and the right-hand side are homogeneous of degree one in \(H\). Apply (7) to \((S+\lambda H)/2\). Its first raw digit and thus its right hand side do not change with \(\lambda\), and its left hand side is a quadratic with leading coefficient \(q(H^2)/4\ne0\). There can be at most two nonzero \(\lambda\)'s. Since there are \(O_k(P^{k-2})\) projective directions in the hyperplane, all same-\(t\) raw gap words together occupy only \(O_k(P^{k-2})\) possibilities.

Each such word has a bounded number of true physical lifts, all divisible by \(P\). But the at least \(P^{k-1-o(1)}\) ordered same-\(t\) pairs and the all-grid bound force at least \(P^{k-1-o(1)}\) distinct physical gaps by Cauchy. This contradicts the preceding support estimate, finishing the conditional proof. What remains is genuine bounded-degree (or a different sufficient) supply for the actual raw-tap functions in (5).

## 6. A one-axis mixed-modulus test for scalar raw polynomial fits

The scalar fits in §5 were considered without using the additive defects of the sections. With the full-domain defects, a stronger test applies already to **one** genuine simple tap. Let \(q=P-\lambda\asymp P\) be its positive ordinary modulus, with \((P,q)=1\); \(q\) need not be prime or squarefree. The actual raw polynomial satisfies \(R_x(P)=x\), so \(R_x(\lambda)\equiv x\pmod q\). On the fixed raw quotient color its residue mod \(P\) is the actual \(a=x\bmod q\) plus a fixed multiple of \(q\) mod \(P\). Likewise the fixed score quotient color sends \(b=f(x)\bmod q\) to the genuine score label \((b+cq)\bmod P\) for one fixed \(c\). Compose the scalar projection \(g\) of the score section with this translation to obtain \(\Psi:\mathbb Z/q\to\mathbb F_P\). Under a sum modulo \(q\), its lifted score labels miss the corresponding sum modulo \(P\) by one of the two fixed shifts \(cq\) and \((c+1)q\); taking two defects of \(g\) and its value at that fixed shift shows that \(\Psi\) still has at most \(L\) distinct additive defects (enlarge the subpower \(L\)). Its graph difference set has at most \(Lq\) elements. Suppose on \(m\ge P/L\) distinct \(a\in[0,q)\),
\[
                    \Psi(f(a)\bmod q)=H(a)\bmod P                 \tag{9}
\]
with \(H\in\mathbb F_P[T]\) nonconstant of fixed bounded degree. Absorb the fixed raw-label shift into \(H\). Then (9) is impossible. In particular any such polynomial fit must be constant; small defect in the score variable does not license a nonconstant low-degree fit in the raw variable.

In proof consider all \(q\) inputs \(a\), with their multiplicities in the vector \((H(a)\bmod P,f(a)\bmod q)\). For \(\alpha\bmod P,\beta\bmod q\) put
\[
       S(\alpha,\beta)=\sum_{0\le a<q}e\bigl(\alpha H(a)/P+\beta f(a)/q\bigr).
\]
Let \(q_\beta\) be the reduced denominator of \(\beta/q\). Fix \(0<\eta<1/4\). There are at most \(P^{\eta+o(1)}\) values with \(q_\beta\le P^\eta\) by the divisor bound. For any such \(\beta\), Parseval in \(\alpha\) gives \(P^{-1}\sum_\alpha |S|^2\ll_H P\), since \(H\) has bounded fibres in a length-\(O(P)\) interval. Bounding the other two powers trivially, this part of the normalized fourth sum is \(O(P^{2+\eta+o(1)})\). For \(q_\beta>P^\eta\), the polynomial phase has degree at least three. Its leading coefficient denominator lies between \(P^\eta/O_f(1)\) and \(O(P^2)\): when the \(H\)-degree exceeds three and \(\alpha\ne0\), the denominator is \(P\); when its nonzero leading term is cubic combined with \(f\), the denominators are coprime and the \(P\)-part cannot cancel, and the \(q_\beta\)-part loses only a divisor of the fixed cubic coefficient; otherwise the degree-three leading term comes just from \(f\). Weyl's inequality (for example [Vaughan's Hardy–Littlewood Method, Lemma 2.4](https://doi.org/10.1017/CBO9780511470927)) then gives \(|S|\ll_{f,D,\eta}P^{1-c_D}\) uniformly on this part, for a positive \(c_D\) decreased if necessary. By total Parseval the normalized second moment is \(O_H(P)\) (again \(H\) already has bounded fibres), hence the high-denominator fourth sum is \(O(P^{3-2c_D})\). Thus the total graph energy is \(O(P^{3-c})\) for some fixed \(c>0\).

On the other hand the \(m\) matching inputs in (9) give \(\gg_H m\) distinct points in the graph of the actual section, because \(H\) has bounded fibres. Their difference set has size at most \(Lq\), so their energy is \(\gg m^4/(Lq)=P^{3-o(1)}\) by Cauchy. Orthogonality and nonnegativity of the full-input graph energy include all these solutions, contradicting the upper bound. This argument uses the true mixed moduli; replacing both by \(P\) and asserting polynomial composition without the carries would not prove it.

This test can use any subpower menu of bounded-degree fits after selecting a large nonconstant piece. It does not apply to a function that is only approximated in phase or Fourier norm and never agrees with such a polynomial on a large set. In particular an affine phase in the **score** residue, after composition with the actual cubic residue, can have large raw Wiener norm, even though its score-axis defect is zero. That is not a source of raw Fourier compression.
