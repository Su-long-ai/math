# Two three-axis CRT box inverses on actual cubic roots

Suppose \(A\subset[1,M]\), \(n=|A|\asymp\sqrt M\), and
\(\int |F_A|^8\ge n^{6-\delta}\), where \(F_A(\theta)=\sum_A e(\theta x^3)\).
Let \(p_1,p_2,p_3\) be distinct independently ranged primes of fixed positive
exponents, with product \(R\asymp n^s\). Put (G=\mathbb Z/R\mathbb Z\) and
\(U(z)=\sum_{x\in A, x\equiv z\ (R)}e(\theta x^3)\), also viewed as the CRT
tensor \(U(a,b,c)\). All norm identities below hold for an arbitrary
complex-valued \(U\). The cubic specialization matters in the exact integration
and divisor budgets, not the box inequalities.

## Directional parallelogram box

For \(H_j=p_j G\), put
\[
W_{\rm dir}=\sum_{z\in G,\,h_j\in H_j}
\prod_{\epsilon\in\{0,1\}^3}\mathcal C^{|\epsilon|}
U(z+\epsilon_1 h_1+\epsilon_2 h_2+\epsilon_3 h_3),
\]
where \(\mathcal C\) means complex conjugation. Divide by \(R^3\), the number
of displayed parameter choices. For each origin \(z\), take the normalized
ordinary box moment of \(T_z(u_1,u_2,u_3)=U(z+\sum u_j)\) with \(u_j\in H_j\).
Averaging over \(z\) and changing variables from the two samples \(u_j,v_j\)
to \(u_j,h_j=v_j-u_j\), and from \(z\) to \(z+\sum u_j\), gives exactly
\(W_{\rm dir}/R^3\). The box moment is nonnegative and at least the eighth
power of its mean by three Cauchy–Schwarz inequalities. Addition from
\(H_1\times H_2\times H_3\) surjects onto \(G\), so the mean of each tensor
is \(\sum U/R\). Consequently
\[
W_{\rm dir}\ge R^3 |\sum U/R|^8=|F_A|^8/R^5.
\tag{1}
\]
Modulo \(p_j\) each residue corner occurs in an opposite-sign pair along
axis \(j\), and the four pair labels form a genuine modular parallelogram
(allowing collapsed sides). This differs from a construction with two
possible residues for each prime.

For integer representatives \(z,h_j\in[0,R)\) with \(p_j\mid h_j\), set
\(L_\epsilon=z+\sum\epsilon_j h_j\) and
\(x_\epsilon=L_\epsilon+R d_\epsilon\) for the actual roots. Then
\(\sum_\epsilon (-1)^{|\epsilon|} L_\epsilon^3=-6 h_1h_2h_3\).
Exact cubic score zero therefore gives the true first carry congruence
\[
\sum_\epsilon (-1)^{|\epsilon|} L_\epsilon^2 d_\epsilon
 \equiv 2h_1h_2h_3/R\pmod R
\quad ((R,6)=1).
\tag{2}
\]
Here \(R\mid h_1h_2h_3\) but the quotient on the right need not vanish.

## Unrestricted three pair matchings

Alternatively put
\[
W_{\rm pair}=\sum_{a_{jk},\,b_{ik},\,c_{ij}}
\prod_{i,j,k\in\{0,1\}}\mathcal C^{i+j+k}U(a_{jk},b_{ik},c_{ij}).
\]
The four \(a\) labels are at modulus \(p_1\), and the other two arrays at
\(p_2,p_3\). For each fixed \(a=(a_{jk})\), the two \(i\)-slices are
conjugate independent sums. Thus \(W_{\rm pair} =\sum_a |S(a)|^2\), where
\[
S(a)=\sum_{b_0,b_1,c_0,c_1}\prod_{j,k}\mathcal C^{j+k}
       U(a_{jk},b_k,c_j).
\]
The sum \(\sum_a S(a)\) is the unnormalized 2D box of
\(V(b,c)=\sum_a U(a,b,c)\), hence is at least
\(|\sum U|^4/(p_2p_3)^2\). Cauchy over the \(p_1^4\) possible arrays gives
\[
W_{\rm pair}\ge |F_A|^8/R^4.
\tag{3}
\]
This emits eight roots with three different linked four-pair matchings.
Any two matchings make two four-cycles on the eight slots. They need not
have pairwise distinct residue labels, and no parallelogram is required.

## Integer saturation and bounds

Both weights are gauge-periodic under \(\theta\mapsto\theta+1/R\):
by CRT the extra phase splits into three univariate factors; each one
cancels against its opposite sign partner in the designated axis.
By the nonzero binary cube difference divisor bound,
\(\int |F_A|^4\ll_\eta M^\eta n^2\). The high set
\(\mathcal E=\{|F_A|\ge n^{1-\delta}\}\) therefore has measure
\(\gg n^{-2-\delta}\). For all but
\(O(n^{-\delta}\log^3n)\) fraction of fixed-range prime triples,
the modular fourth count is \(E_{4,R}(A)\ll n^{4+\delta}/R\): average
the nonzero signed four-cube scores by their divisor label bound, and
use the scalar exact fourth count for zero scores (provided \(s<2\)).
For each deck orbit the fourth-power sum is \(\le R E_{4,R}\)
by finite orthogonality and the triangle inequality. Thus the saturation
\(\mathcal E+\mathbb Z/R\) has measure \(\gg R n^{-2-6\delta}\).
Integrating (1) or (3) over that saturation, using nonnegativity outside,
gives respectively
\[
\int W_{\rm dir}\gg n^{6-14\delta}/R^4,qquad
\int W_{\rm pair}\gg n^{6-14\delta}/R^3.
\tag{4}
\]
Orthogonality counts actual integer score-zero families. For each ordered
tuple and fixed prime triple all residue choices are determined, including
the direction parameters in (1). Repeated actual roots among an eight-slot
collision cost \(O_\eta(M^\eta n^5)\): a crossing repeat cancels and leaves
one root choice and a six-slot collision, while a same-sign repeat leaves
seven slots; fix five and complete a positive two-cube sum by the divisor
bound. The same completion bounds the six-slot counts by \(M^\eta n^4\).
Hence (4) counts eight-distinct roots if \(s<1/4\) (directional) or
\(s<1/3\) (unrestricted), with the margins absorbing small \(\delta,\eta\).
Forgetting prime labels costs only \(O(1)\) per tuple since each axis has
a nonzero actual root difference divisible by its label prime.

One can also forbid two simultaneous zero directional slopes modulo \(R\)
after standard CRT-cell trimming \(B\le n^{1+4\delta}/R\), which deletes
\(O(n^{1-3\delta})\) roots by ordinary difference averaging. Indeed zero
slopes \(h_j=h_k=0\) reduce the parameter choices by
\((R/p_j)(R/p_k)=R p_l\); after choosing six roots from their cells and
completing the other two by a nonzero binary difference, the count is
\(O_\eta(M^\eta n^{6+24\delta}/(R^4 p_l))\), lower order in (4).
This retains at least two nonzero global modular slopes; it does not enforce
all face labels distinct. The same elementary completion without an assumed
collapse gives \(M^\eta R^3B^6\) directional and at most
\(M^\eta R^4B^6/\max p_j\) unrestricted (in the latter, leave a pair
of opposite-sign roots from the largest-prime matching and hide that label).
Neither upper meets the corresponding lower; a genuine new arithmetic
step is still needed.
