# Sharp cubic occupancy at **every fixed rank** by short raw relations and a multiplicative modulus sieve

**Proved here: a uniform cube-root occupancy theorem, the fixed-solid-band eighth bound, and a conditional arbitrary-amplitude spectral bound. The unrestricted original scalar eighth moment remains OPEN.** No projection to an enlarged raw alphabet is used. All parameters in the fixed-rank bounds are independent of the strides, their sizes and ratios, common factors, the step of a spectral progression and the additive relations amongst its indices. In particular there is no badly-approximable hypothesis.

Let \(f\in\mathbb Z[X]\) be any fixed cubic. At \(M\ge2\) let \(X\) be a set of distinct ordinary integers in \([-M,M]\) of size \(m\). If all \(f(x)\) lie in
\[
             a+\sum_{i=1}^r w_i[0,U_i-1]_{\mathbb Z},
             \qquad W=\prod_{i=1}^r U_i,\qquad U_i\ge1,
\]
then
\[
                 \boxed{\ m\ll_{f,r,\epsilon} M^\epsilon W^{1/3}.\ } \tag{1}
\]
Even \(W\) can be replaced by the **cardinality of the progression**. Here \(r\) is fixed, the sides \(U_i\) are integers and one may take arbitrary real \(a,w_i\), allowing nonproper presentations. The exponent \(1/3\) is attained up to constants on \([1,m]^3\) meaning the set of cubes of the integers \(1,\ldots,m\), in the ordinary interval \([1,m^3]\). This replaces \(r/(2r+1)\) in the [prime quotient argument](original-fixed-rank-cubic-score-prime-quotient.md). The other proof's prime-only and tuple conclusions need not follow from (1).

The two ingredients are different. First, polynomially short signed relations on **any** sufficiently large fixed number of roots supply a nonzero multiple of \(d^3\) in the same enlarged box, for *every integer* \(d\) up to a fixed fraction of \(m\). Second, a small box cannot have this property: one **composite** \(d\) built by successive small primes misses it. One large prime need not do the job. In particular this is not an assertion about all or typical residues at a preassigned prime.

## 1. A short second-order cancellation which does not cancel the third moment

For each \(\eta>0\) there is a fixed \(s=s(\eta)\) such that, for all sufficiently large \(M\), any \(s\) distinct integers \(x_i\) of absolute value \(\le M\) admit integers \(a_i\) satisfying
\[
 |a_i|\le M^\eta,\qquad
 \sum_i a_i=\sum_i a_i x_i=\sum_i a_i x_i^2=0,\qquad
                  \sum_i a_i x_i^3\ne0.                               \tag{2}
\]
The coefficients are not asserted bounded by a constant. Only the number of terms is bounded.

Here are the lattice details so that small nonsingular minors, saturation, and the number of labels are explicit. In \(\mathbb R^s\) let \(E\) be the orthogonal complement of the three columns \({\bf 1},x,x^2\), and let \(\Lambda=E\cap\mathbb Z^s\). It is a primitive lattice of dimension \(l=s-3\). Its dual in \(E\) is the orthogonal projection of \(\mathbb Z^s\) onto \(E\): indeed the integer homomorphism given by pairing with a dual vector extends to \(\mathbb Z^s\) since the subgroup is primitive (integer basis extension), and projecting a representing integer vector recovers the given vector.

We have \(\det\Lambda\ll_s M^3\), with determinant meaning covolume. To see this, extend a basis of \(\Lambda\) to an integer unimodular basis and project the last three vectors onto \(E^\perp\). Their volume is \(1/\det\Lambda\). Applying the map with rows \({\bf 1},x,x^2\) gives three independent integer vectors; its volume factor on \(E^\perp\) is at most \(s^{3/2}M^3\) by the row norms. This proves the claimed direction of the bound.

Choose a basis \(b_1,\ldots,b_l\) of \(\Lambda\) by successively taking a shortest nonzero vector in the lattice projected orthogonally off the preceding span and lifting. Such a shortest projected vector is primitive, so inductively these choices extend to a basis, and the next projection is a lattice. Reduce the lift by the preceding vectors in reverse order, so the coefficient on each earlier Gram–Schmidt vector lies in \([-1/2,1/2]\). Let \(d_i\) be the length of the \(i\)-th Gram–Schmidt vector. Then
\[
 d_1\ge1,\qquad d_{i+1}\ge \tfrac{\sqrt3}{2}d_i,\qquad
 \|b_i\|\ll_s d_i,\quad \|b_i^\vee\|\ll_s 1/d_i,\quad
 \prod_i d_i=\det\Lambda,                                               \tag{3}
\]
where \(b_i^\vee\) is the pairing-dual basis in \(E\). For the second inequality, the projection of \(b_{i+1}\) off the first \(i-1\) directions has norm at least \(d_i\) and squared norm at most \(d_{i+1}^2+d_i^2/4\). The basis bounds follow from the reduced unit triangular matrix and its inverse, whose entries are bounded in terms of \(s\); the dual vector uses the reciprocal lengths from \(i\) onwards.

If (2) fails, \(x^3\) is orthogonal to every \(b_i\) of length \(\le M^\eta\). Its projection to \(E\) is therefore in the span of \(b_i^\vee\) for the remaining indices. Each of these dual vectors has norm \(\ll_s M^{-\eta}\). There are at most \(\lceil4/\eta\rceil\) of them for \(M\) large enough in terms of \(s,\eta\): all \(d_i\gg_s1\), the selected ones are \(\gg_s M^\eta\), and the product is \(\ll_s M^3\). Lift these dual vectors to integer columns \(Y_j\). Each \(Y_j\) differs from a real quadratic in \(x\) by a column of sup norm \(\le M^{-\eta/2}\). Together with \({\bf1},x,x^2\), these columns span \(x^3\). This is impossible for \(s\) sufficiently large by the [greedy column lemma, §1](original-greedy-cubic-labels-and-true-spectrum-jumps.md). Importantly its label count depends on \(\eta\), **not** on \(s\); one chooses \(s\) first from that bound and then takes \(M\) sufficiently large.

For a short self-contained reminder of that last step, give \(x,Y\) weights \(1,3\), order by weight and then by decreasing number of label factors, and retain linearly independent monomial columns greedily. They reach rank \(s\) by the Vandermonde. Retained columns have \(x\)-degree \(\le2\) since the cubic relation replaces any \(x^3\) by earlier monomials. Subtracting the corresponding quadratics from all labels does not change the retained determinant, by strict weight decrease. Its columns now have entries at most \(M^{2-\eta j/2}\) for \(j\) label factors. The number of columns with \(j\le12/\eta+1\) is bounded in terms of \(\eta\) alone. With \(s\) more than twice this bound, the nonzero integer determinant has magnitude \(o(1)\). This proves (2).

In particular if all \(x_i\equiv x_0\bmod d\), writing \(x_i=x_0+d t_i\) gives
\[
      0\ne \sum_i a_i f(x_i)=\operatorname{lc}(f)\,d^3\sum_i a_i t_i^3 .
                                                                         \tag{4}
\]
The congruence here is **on raw roots**, not on their scores. For every \(1\le d\le m/s\) some class contains the required \(s\) distinct roots, by pigeonhole. No independence of these selections is needed.

## 2. A missing perfect-power multiple in a convex progression

Use a real normed vector space of fixed dimension \(R\) with closed unit ball \(C\), an additive subgroup \(\Gamma\), and a real linear form \(\pi\) which is integer-valued on \(\Gamma\). We only count **distinct integer readings**. Suppose the image on \(\Gamma\cap C\) is contained in \([-M^{C_0},M^{C_0}]\) and has size \(B\). For each \(\xi>0\) there exists a positive integer
\[
                  d\ll_{R,C_0,\xi} M^\xi B^{1/3}                      \tag{5}
\]
such that the only multiple of \(d^3\) in this image is zero.

For current \(d\), call the number of distinct readings divisible by \(d^3\) in this ball \(B_d\). For any \(L\ge1\), the number in \(LC\) divisible by \(d^3\) is at most
\[
                         (1+4L)^R B_d.                                \tag{6}
\]
Cover \(LC\) by at most \((1+4L)^R\) translates of \(C/2\), by taking a maximal \(1/2\)-separated set and comparing volumes of disjoint \(1/4\)-balls. Within each occupied translate subtraction of one representative gives injectively distinct readings on \(C\) still divisible by \(d^3\). There is no need for coefficient uniqueness or a bound on the kernel of \(\pi\).

Start with \(d=1\). Fix \(P=M^\gamma\) for a sufficiently small **fixed** \(\gamma>0\). Whenever \(B_d>(1+4(2P)^3)^R\), the same covering with cells of diameter at most \((2P)^{-3}\) supplies a difference \(v\in\Gamma\) with
\[
      \|v\|\le(2P)^{-3},\qquad 0\ne \pi(v)\in d^3\mathbb Z.
\]
Choose this vector **before** choosing a prime \(p\in[P,2P]\) not dividing \(\pi(v)\). This is possible by the polynomial height bound, since only \(O_{C_0,\gamma}(1)\) primes in this range can divide that nonzero integer. Translate a representative of each reading counted by \(B_{dp}\) by \(jv,\ 0\le j<p^3\). The new representatives all lie in \(2C\) and have readings divisible by \(d^3\). They give exactly \(p^3 B_{dp}\) distinct integers: different translates are separated modulo \(p^3\), and for equal \(j\) subtraction is injective. By (6),
\[
                          B_{dp}\le9^R B_d/p^3.                       \tag{7}
\]
Replace \(d\) by \(dp\) and repeat. For sufficiently large \(M\) each step reduces the count by at least \(M^{2\gamma}\). Thus there are \(O_{C_0,\gamma}(1)\) steps. Since zero always remains, the product of the primes used so far is \(\ll_{R,C_0,\gamma}B^{1/3}\) by multiplying (7).

The remaining \(B_d\ll_R M^{3R\gamma}\) readings can all be avoided except zero by one further prime of size \(\asymp M^{(3R+1)\gamma}\): the union of their band-prime divisors has size \(O_{R,C_0,\gamma}(M^{3R\gamma})\). Take \((3R+1)\gamma<\xi\). The resulting product proves (5); bounded \(M\) may be handled by increasing the constant. The proof works with a finite set of readings even if the subgroup is not discrete. It is the **full sequence of integer moduli** in (4) that allows this adaptive sieve; sieving by one band of primes alone would not justify (5).

## 3. Combining the two lemmas, with a height cut

More generally suppose there are vectors \(z_x\in z_0+C\) such that \(z_x-z_y\in\Gamma\) and \(\pi(z_x-z_y)=f(x)-f(y)\) for all \(x,y\). Write \(B=|\pi(\Gamma\cap C)|\). Then
\[
                         m\ll_{f,R,\epsilon} M^\epsilon B^{1/3}.       \tag{8}
\]
Indeed intersect \(C\) with \(\{|\pi(z)|\le C_f M^3\}\), for a large enough fixed \(C_f\), calling the new norm ball \(C'\). All \(z_x-z_y\) are in \(2C'\). The sums \(\sum a_i z_{x_i}\) from (2) therefore belong to \(\Gamma\cap (2s M^\eta C')\), since one can subtract any fixed representative using \(\sum a_i=0\). This enlarged image has polynomial height and cardinality at most \(O_{s,R}(M^{\eta R}B)\) by (6) at \(d=1\) on \(C'\). Apply (5) there. By (4) the missing modulus must exceed \(m/s\), so \(m\ll M^{\xi+\eta R/3}B^{1/3}\). Choose \(\xi,\eta>0\) with \(\xi+\eta R/3<\epsilon\). This proves (8), with only large \(M\) needed in the argument.

For (1) omit constant sides, take \(C=\prod_i[-(U_i-1),U_i-1]\), \(\pi(z)=\sum w_i z_i\), and \(\Gamma=\{z\in\mathbb Z^r:\pi(z)\in\mathbb Z\}\). Pick any one representation for each actual score. The differences satisfy the subgroup condition even for real strides. The image of this symmetric box is contained in the union of at most \(2^r\) translates of the original progression, by splitting coordinates at zero. This proves the cardinality assertion as well. Rank zero costs at most three inputs. No polynomial bound on a real stride has entered the proof.

## 4. An unconditional branch of the original eighth moment

Let \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(n=|A|\), \(T=\int_{\mathbb T}|F|^8\). If
\[
     \Omega=\{|F|\ge c n\},\qquad |\Omega| n^8\ge c' T
\]
for fixed constants \(c,c'>0\), then
\[
                       \boxed{\ T\ll_{f,c,c',\epsilon}M^\epsilon n^5.\ }       \tag{9}
\]
In fact the [solid-band supply](original-solid-high-band-constant-rank-and-true-anchors.md) gives \(\gg_{c,c'} n\) actual roots with scores in a translated, bounded-rank progression of volume \(O_{c,c'}(1/|\Omega|)\). Apply (1) to obtain \(n\ll M^{\epsilon/3}|\Omega|^{-1/3}\), which gives (9). For signed intervals or finite score aliases one may partition the raw domain into \(O_f(1)\) injective monotone pieces. Here is also a direct way to avoid a loss in passing the hypotheses to a single piece. In the cited proof, the count on zero differences is at most \(3n\) rather than \(n\); all weighted convolution and additive-energy steps are unchanged, using true root occurrences in \(P\). Thus the same supply holds for the full alphabet. Alternatively a piece whose large values cover a fixed fraction of \(\Omega\) has size comparable with \(n\), and its eighth moment is at most \(T\) by positivity of exact integer counts.

The input in (9) uses **fixed** fractions. This does not cover a band with only \(n^{-o(1)}\) relative amplitude or only \(n^{-o(1)}\) relative mass just by changing notation. A spectrum with no fixed fraction at a positive proportion of the maximum remains possible.

## 5. All real steps and all amplitudes when an efficient spectral progression is actually supplied

Take arbitrary real \(\alpha_1,\ldots,\alpha_r,s\), positive integer \(J_i\), \(J=\prod J_i\). Let \(D\) be the largest number of index tuples \(0\le j_i<J_i\) whose sites \(s+\sum j_i\alpha_i\bmod1\) lie in a single arc of length \(M^{-3}\), **with multiplicity**. Then
\[
 \sup_{\beta_1,\ldots,\beta_r\in\mathbb T}
 \#\{x\in[-M,M]\cap\mathbb Z:\|\alpha_i f(x)-\beta_i\|_{\mathbb T}\le 1/J_i\ \forall i\}
      \ll M^\epsilon (M^3 D/J)^{1/3}.                                  \tag{10}
\]
Use the lattice \(\Gamma=\{(t,(\alpha_i t-k_i)_i):t,k_i\in\mathbb Z\}\), first-coordinate reading, and box \(C\) of radii \(C_f M^3,1/J_i\), with \(C_f\) large enough for \(|f(x)|\le C_f M^3\). The representatives of the hits lie in one translate of \(C\). To bound \(B\) in (8), put \(J_i'=\max(1,\lfloor J_i/4\rfloor)\) and \(K_L(\theta)=L^{-1}|\sum_{j=0}^{L-1}e(j\theta)|^2\). Then \(\prod K_{J_i'}(\alpha_i t)\gg_r J\) on the required center-zero box. Majorize \(|t|\le C_f M^3\) by twice the triangular weight of integer radius \(N=\lceil 2 C_f M^3+2\rceil\). Expanding the kernels and summing in \(t\) gives
\[
      B J\ll_r
            \sum_{|u_i|<J_i'} K_N\Big(\sum_i u_i\alpha_i\Big)
           \ll_{f,r} M^3 D .
\]
Indeed split the index differences into at most \(2^r\) translates of subboxes of the original index ranges, then use \(K_N(\theta)\ll N/(1+N^2\|\theta\|_{\mathbb T}^2)\) and the arc count \(D\). This proves (10). No convergent-denominator jump is left in (10).

Applying a triangular majorant of radius \(2J_i\) to each index in the mean square gives, uniformly in the common offset,
\[
         \sum_{0\le j_i<J_i}|F(s+\textstyle\sum j_i\alpha_i)|^2
                \ll_{f,r,\epsilon} M^\epsilon J n (M^3 D/J)^{1/3}.     \tag{11}
\]
For a fixed \(x\) group \(y\) by the \(1/J_i\)-arcs of \(\alpha_i(f(y)-f(x))\) in every coordinate. Each product box costs at most (10), and the product of the inverse-square decays is summable. The common shift has modulus-one effect on each pair.

In particular suppose a true dominant dyad \(V\le|F|\le2V\) of measure \(\mu>0\) contributes at least \(T/M^{o(1)}\), and a subpower fraction of this dyad is covered by arcs of radius \(O_f(M^{-3})\) about these sites with \(J\le M^{o(1)}\mu M^3\). Then \(J\gg \mu M^3/M^{o(1)}\) and \(D\le M^{o(1)}\) automatically. Indeed a maximal set of sites separated by more than \(2M^{-3}\) has size \(\gg_f\mu M^3/M^{o(1)}\) by the covering assumption. Add the indices of a cluster attaining \(D\) to a representative of each separated site. All resulting indices are distinct by separation, and lie in the doubled index box of size at most \(2^r J\). Integrating (11) over the common displacement of size \(O_f(M^{-3})\) now gives
\[
       V^2\le M^{o(1)} n\,\mu^{-1/3},\qquad
       T\le M^{o(1)} n^3 V^2\le M^{o(1)}n^5 .                           \tag{12}
\]
Thus a bounded-rank efficient progression of genuine dominant frequencies suffices **at every amplitude**. It need not be assumed to have independent strides, and a large continued-fraction jump does not invalidate the conclusion. This strengthens the earlier [independent short readings](original-greedy-cubic-labels-and-true-spectrum-jumps.md) and [physical comb](original-sharp-physical-row-cubic-occupancy.md) implications, without assuming either short-direction alternative away.

**Remaining test.** The modulus sieve uses fixed rank twice: to enlarge by the short coefficients at subpower cost and to find a short nonzero reading to translate by. A subpower-doubling set need not be a subpower number of bounded-rank progressions of comparable total size. Moving to the general theorem still requires a supply (or a replacement) on dispersed and intermediate-amplitude stock, not the assertion that an arbitrary efficient cover exists. The decoder and central signed winner are not used as such a supply.
