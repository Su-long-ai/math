# A planted marked determinant row passes the AP caps and matrix degrees

2026-12-17 UTC. **A synthetic integer obstruction, not a smooth-number
counterexample or a proof of S01.** Both short factors are genuinely
squarefree and \(y\)-smooth. Both long cofactors are squarefree
and coprime, but neither is \(y\)-smooth.
The example does not supply the extremizing fourth-energy law. Its purpose
is to distinguish that missing arithmetic from a sparse matrix estimate.

Write \(y=(\log T)^{3/2}\), fix \(\alpha=4/9\), \(\eta=1/10\), and
take \(R=\lfloor T^\eta\rfloor\). Let \(M=DP\le T^{.12}\), with
a genuine squarefree smooth native label \(D\) and any external prime
\(P>y\) in that budget. We can, for example, take \(D\) to be the
product of \(\lfloor .05\log T/\log\log T\rfloor\) distinct top primes
from a reserved subband, and \(P\asymp T^{.039}\). For some fixed small
\(c>0\), assume that all primes of \(M\) are \(>c\log T\).
There exist an actual \(h\asymp T^{.9}\) with \(M\mid h\), two stock
menus \(\mathcal A,\mathcal C\) of squarefree \(y\)-smooth integers at
height \(T^{\alpha+o(1)}\) with disjoint prime supports prime to \(M\),
and at least \(T^{\eta-o(1)}\) distinct positive pairs
\[
 x-y'=h,\qquad x=a u,\quad y'=c' v,\quad
 (a,c')\in\mathcal A\times\mathcal C,\quad T/2<x,y'\le T.
\]
The roots \(x,y'\) are odd, squarefree and coprime. All four actual factor
stocks and both actual root stocks obey the uniform capacity bound
\[
     \#\{\hbox{stock members in a \(J\)-term integer AP}\}
                     \ll T^{o(1)}(1+J)^{1/3}.                    \tag{1}
\]
In (1) the factor stocks are the individual prefix menus and the
individual selected cofactor sets. Restricting to primitive columns,
the matrix \(K_h((a,c'),(u,v))={\bf1}_{au-c'v=h}\) has \(O(1)\)
nonzero entries in every row and every column, even with the full
prefix menus, not just the selected labels. Thus its sparse degrees,
rank-one all-ones input, real marks, and all the AP caps coexist
with a row of actual size greater than both the noted \(T^{31/480}\)
rich-row threshold and the scale \(T^{1/12}\) for a sufficient
uniform row estimate.

## 1. Two real short stocks and a planted long gap

Use two disjoint fixed subbands of top primes in \([y/2,y]\), avoiding
the primes of \(M\), with the reserved marking subband separate.
There are \(\gg y/\log y\) primes in each subband (the \(O(\log T)\)
prime divisors of \(M\) cost little). Take all squarefree products
of \(\lfloor \alpha\log T/\log y\rfloor\) primes from one subband.
Stirling gives \(T^{\alpha/3+o(1)}\) products, all at
\(T^{\alpha+o(1)}\). Take a single ordinary dyad containing
\(T^{\alpha/3+o(1)}\) such products to form each menu.
Choose \(R\) different \(a_i\)'s and \(R\) different \(c_i\)'s by two
independent uniform ordered samplings without replacement. The
products \(d_i=a_i c_i\) are distinct, by the disjoint prime palettes.

Write \(\Pi=\prod_{p\le c\log T}p\), reducing \(c\) so that
\(\Pi\le T^{.02}\) by Chebyshev. Draw \(h=2Mk\) with
\(k\in[T^{.9}/(2M),2T^{.9}/(2M)]\) uniformly among \((k,\Pi)=1\).
Every odd prime factor of \(h\) is then \(>c\log T\).
For each fixed \(h\) and the chosen prefixes, independently choose
\(x_i\) uniformly from \([3T/4,T]\) in the CRT class
\[
   x_i\equiv0\pmod{a_i},\qquad x_i\equiv h\pmod{c_i},\qquad
   x_i\equiv1\pmod 2.
\]
There are \(T^{1-2\alpha+o(1)}\) possible choices per \(i\).
Set \(y_i'=x_i-h\), \(u_i=x_i/a_i\), \(v_i=y_i'/c_i\).
These are actual integers. The two long cofactors have heights
\(T^{1-\alpha+o(1)}\); their candidate progressions have steps
\(2c_i,2a_i\), respectively. The two original roots have candidate
steps \(2d_i\).

## 2. A positive proportion of genuine primitive squarefree pairs

Uniformly for each \(a_i,c_i\), each specified residue of \(h\)
modulo \(c_i\) occurs with probability \((1+o(1))/c_i\).
Indeed \(M,\Pi,c_i\) are pairwise coprime, and CRT with each unit
class modulo \(\Pi\) gives relative error
\(O(c_i\Pi/(T^{.9}/M))=o(1)\). Likewise for \(a_i\).
Thus the marginal atom probability for \(u_i\) is at most
\((1+o(1))/(T/(8a_i))\) on the odd integers in its interval:
for each odd candidate \(u\), the condition is one residue of \(h\bmod c_i\),
and then one of \(T/(8d_i)+O(1)\) uniformly chosen \(x_i\)'s.
For \(v_i\), use \(h\bmod a_i\) and the extended interval
\([(3T/4-2T^{.9})/c_i,T/c_i]\), whose length is
\((1+o(1))T/(4c_i)\). These marginal statements do not assert
joint uniformity of the two cofactors.

A union bound on square divisors of either cofactor now costs at most
\(2\sum_{p\text{ odd}} p^{-2}+o(1)<1\): among odd values, an odd
square divisor costs the same fraction \(p^{-2}\) as it does among
all values. The prime 2 cannot divide an odd cofactor. Here the
\(O(1)\) rounding per square,
summed over primes up to the square root of each upper endpoint,
is negligible compared with its interval length. One elementary
bound for the prime sum is to sum at \(p=2,3,5,7\) and majorize
the terms from \(p\ge11\) by the odd integers at least 11;
the result is less than \(0.48\).

Each of the events \((u_i,a_i)>1\), \((v_i,c_i)>1\)
costs \(o(1)\) by the same one-cofactor marginals, since each
prefix has \(O(\log T/\log\log T)\) prime factors
\(\gg y\). Likewise \((h,d_i)>1\) costs \(o(1)\)
by direct CRT modulo each prefix prime. Finally, conditional on
\(h\) prime to \(d_i\), each odd \(p\mid h\) can divide \(x_i\)
on at most a fraction
\(1/p+T^{-(1-2\alpha)+o(1)}\) of its true progression.
All these primes exceed \(c\log T\), and there are
\(O(\log T/\log\log T)\) of them, so the sum of these
fractions is \(o(1)\). This pays \((x_i,y_i')=(x_i,h)>1\).
Finally discard any pair with either long cofactor actually
\(y\)-smooth. The marginal atom bound times the smooth count at
height \(T^{1-\alpha+o(1)}\) makes this probability at most
\(T^{-2(1-\alpha)/3+o(1)}\). The expected number of good indices
is therefore still \(\gg R\).

## 3. Simultaneous AP caps and full matrix degree

Fix \(h\) and the prefixes. For any \(J\)-term AP of step
\(q>0\), a candidate progression of step \(d\) hits it
at most \(1+J\gcd(q,d)/d\) times. If \(\gcd(q,d)\ge d/J\),
write \(d=b z\) with \(b=(q,d)\mid q\) and \(z\) \(y\)-smooth
with \(z\le J\). The steps \(d\) are distinct in each tested
lane (\(2a_i,2c_i\) or \(2d_i\)). Thus there are at most
\(\tau(q)\Psi(J,y)\le T^{o(1)}(1+J)^{1/3}\) of these
exceptional indices in each lane. Every other index hits the
AP with probability \(O(T^{-(1-2\alpha)+o(1)})\), independently
over indices given the prefixes and \(h\). Since
\(\eta<1-2\alpha\), the probability of at least \(b_0\)
such hits is \(O(T^{-b_0(1-2\alpha-\eta)+o(1)})\).
Choose \(b_0\) fixed large enough to union-bound all polynomially
many progressions meeting the interval of each lane. For a
progression with two or more hits we may restrict to step at
most the interval length and trim empty end segments; longer
progressions only weaken (1). The AP bounds for the actual
prefix menus themselves are the elementary smooth AP bound.

For the matrix, fix a true prefix row \((a,c')\) in the **full**
menus. Its possible \(u\)'s lie in one AP of step \(c'\),
since \((a,c')=1\). The interval of the actual \(u_i\)'s restricts
this AP to \(J\le T^{1-2\alpha+o(1)}\) indices.
Before sampling the designated \(c_i\)'s, for every such fixed
step \(q=c'\) there are at most
\(\tau(q)\Psi(T^{1-2\alpha+o(1)},y)=T^{(1-2\alpha)/3+o(1)}\)
possible bad sampled steps \(2c_i\) in the entire doubled menu,
as just shown.
Their expected number among \(R\) draws is bounded by
\[
 T^{\eta+(1-2\alpha)/3-\alpha/3+o(1)}
       =T^{\eta+1/3-\alpha+o(1)}=T^{-1/90+o(1)} .
\]
The elementary tail for sampling without replacement follows by
a union bound on \(b_1\) specified positions, at most
\(\binom R{b_1}(B/(|\mathcal C|-R))^{b_1}\) when \(B\) items
are bad. Taking \(b_1\) a large fixed constant handles all steps
in the full menu with probability \(1-o(1)\).
Combine this with the previous uniform bound on good indices:
only \(O(1)\) actual \(u\)'s can occur in one such row, and \(v\)
is then fixed by the literal equation. Conversely, for a primitive
column \((u,v)\), different solutions in \((a,c')\) would
differ by a nonzero multiple of \((v,u)\).
Both coordinates of this step have size \(T^{1-\alpha+o(1)}\),
strictly above the prefix widths, so there is at most one.
All matrix entries from the good squarefree pairs are primitive
columns, and removing other columns is part of the assertion.

The AP and degree properties hold with probability \(1-o(1)\).
Each coordinate in a tested lane has atom probability
\(T^{-(1-2\alpha)+o(1)}\) conditional on the prefixes and \(h\);
different indices are then independent. The expected number of
colliding index pairs is \(O(R^2T^{-(1-2\alpha)+o(1)})=o(R)\),
even summed across the four sampled lanes. Delete any such duplicates.
Deleting exceptional outcomes of the AP and degree properties costs
another \(o(R)\) in expectation, so some realization has both properties
and \(\gg R\) **distinct** good positive pairs. Every fixed
\(\eta<1/9\) works in the same calculation.

In this construction the entire planted root stock has \(O(R)\)
elements, and its total energy is at most \(O(R^3)\). The construction
does not model the global unweighted energy lower under failure of
S01. It establishes a more limited point: for a complementary upper
on a genuine marked row, bounds based solely on the full matrix's
row/column degrees, primitivity, squarefreeness, smooth short prefixes,
and true AP capacities of the long stocks cannot exclude the row.
The property absent here is simultaneous **complete friability of
both long cofactors**, not a stronger reinterpretation of an AP cap.
The [finite replay](../experiments/polylog_friable_planted_determinant.mjs)
checks the exact CRT, primitive entries, exceptional-step encoding,
and full-menu matrix indexing, not the limiting probability estimates.

## 4. Why the available bilinear replacements do not close the row

[Dong–Robles–Zeindler, Theorem 1.3](https://arxiv.org/html/2601.00292#S1.SS2)
does estimate the literal determinant with arbitrary coefficients on
two variables. The other two variables carry fixed smooth real-variable
test functions, not indicators of friability. At a balanced scale
\(N=T^{1/2}\), the stated error on the large-gap branch is
\(T^{77/120+o(1)}\) with two unrestricted true smooth coefficient stocks
of size \(N^{1/3+o(1)}\). It is not an upper for the receiver at the
required powers \(1/12\) or \(19/480\). Replacing those two fixed
test functions by indicators of the other two actual friable stocks
is not a permitted use of the theorem.

[Pascadi's large-modulus results](https://arxiv.org/abs/2304.11696)
and [de la Bretèche–Drappeau's polynomial sieve](https://arxiv.org/abs/1703.03197)
control marginal distribution in larger cutoff ranges, rather than
the simultaneous conditional covariance of the two genuine long
cofactors. In particular at a modulus \(q\gg T^{1/3+\xi}\) the
putative one-point principal mean \(\Psi_q(T,y)/\varphi(q)\) is \(o(1)\);
zero and one hits are already an obstruction to a pointwise
relative-minor-error formulation. This does not rule out a one-sided
sparse mean over a matched family of labels.

For a fixed numerator in a genuinely complete finite-field or
unit-modulus inverse match, the complete Kloosterman matrix is two
DFTs and the residue involution \(u\mapsto h/u\) on the units.
Hence its ordinary operator norm is exactly \(q\) with the
unnormalized definition; applying this alone merely recovers
the unit-residue Cauchy bound. Available Type II estimates
(e.g. [Pascadi, Example 1.3](https://arxiv.org/abs/2511.08445))
improve certain interval blocks, not the full Fourier transform
of the true long-cofactor vector. Even for aligned classical
square-root length intervals and a square-root divisor of \(q\),
the \(q^{11/12+o(1)}\ell^2\ell^2\) bound exceeds the direct sparse
Weil \(q^{5/6+o(1)}\) budget if each coefficient stock has size
\(q^{1/6+o(1)}\). This comparison is between bounds, not a
claim that the true sum must attain either bound. A usable method
must estimate the joint signed mass with the real long-cofactor
supports still present.
