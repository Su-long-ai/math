# Macroscopic swaps and an exact full-stock phase projection

**The target remains open.** This note gives a macroscopic positive
swap upper bound, a full-stock signed estimate on the original real
circle, and an inverse step which they do not supply. All original
roots retain the fixed cutoff \(y=(\log X)^{3/2}\).

## 1. Reduced denominator patterns

Consider ordered rational words
\(\sum_{i=1}^4\epsilon_i a_i/V_i=0\), with signs \(+,+,-,-\),
squarefree denominators \(V_i\) of one fixed bin count vector \(v\),
and actual \((a_i,V_i)=1\). Each distinct denominator prime must occur
in at least two slots: otherwise multiplication by the common
denominator and reduction modulo this prime contradicts the unit
numerator. Let \(g_J\) be the product of primes with exact support
\(J\) in the four slots. The \(g_J\) are pairwise coprime.

Use bin banks of size \(B_i\) and original profile counts \(k_i\ge1\).
For any count vector \(u=O(k)\) put
\(M(u)=\prod_i(B_i/k_i)^{u_i}\) and \(D(u)=\prod_i P_i^{u_i}\),
where \(P_i\) is the bin bottom. All combinatorial bounds below permit
\(\exp(O(\sum_i k_i))\) factors from binomial coefficients and bin count
patterns; when \(\sum k_i=O(\log X/\log\log X)\) this is \(X^{o(1)}\).
If numerator weights are dominated by one positive polynomial \(G\),
independent of the denominator, the fully reduced nonzero-pair-score
budget is \(X^{o(1)}M(v)^{5/3}\|G\|_4^4\). The zero-score budget is
\(X^{o(1)}M(v)^2\|G\|_2^4\). A pair score here is measured after the
following actual matching; it is not the original four-slot defect.

In detail, let \(P,T,R\) be the logarithmic \(M\)-masses of the
two-, three-, and four-slot support classes, counting each \(g_J\)
only once. Then \(2P+3T+4R=4\log M(v)\). A partition into opposite
pairs of slots carries matching-edge mass at least \(P/3\). Freeze
all denominator factors except its disjoint \(g_e,g_{e'}\). On
multiplying by the frozen denominators, the equality becomes
\(L_1/g_e=L_2/g_{e'}=z\), with integer linear combinations \(L_i\)
of the two actual numerators, independent of the two matched factors.
Coprimality of the factors makes \(z\) an integer. For \(z\ne0\),
Cauchy–Schwarz over \(z\) and the factor choices saves half the
matching mass: the squared pair inventory for either fixed linear
combination has mass at most \(\|G\|_4^4\) by Hölder on the integer
circle, and each nonzero value has \(X^{o(1)}\) possible divisors.
Consequently the exponent of the count is at most
\((5/6)P+T+R\le(5/3)\log M(v)\). For \(z=0\), each pair count
is at most \(\|G\|_2^2\), by Cauchy on the injectively related
coordinates. Here the denominator count is no greater than
\(\exp(P+T+R)\le M(v)^2\).
The divisor bound is used only for actual, nonzero integers of
polynomial height. No modular averaging removes the original zero
shift.

## 2. Mixed paths from disjoint macroscopic swaps

Take a source contained in a squarefree profile of counts \(k_i\)
and height \(H=X^{O(1)}\). In each bin pick disjoint numerator and
denominator \(r_i\)-sets with \(r_i=O(k_i)\), and divide the
operator by the number of ordered such pairs. This normalization is
\(M(r)^{-2}X^{o(1)}\); write \(\lambda_r=M(r)^{-1}\) for the
reference scale. The result is a statement over true rational
frequencies, with bin-width distortions \(X^{o(1)}\), not a
pointwise approximation on a complete real circle by freezing the
dilation of a fixed real offset.

In a one-arm slice write \(c_i\) for the initially present numerator
labels and \(d_i\) for the absent denominator labels. Commute
\(g_i=r_i-\max(c_i,d_i)\) clean replacements first. For each output
of that step there are at most
\(\prod_i\binom{k_i}{g_i}\binom{B_i-k_i}{g_i}
 \le X^{o(1)}M(g)\)
inverse histories. This leaves \(b_i=\max(c_i,d_i)\) labels on
each side and the extra reciprocal factor \(1/M(b)\) relative
to \(\lambda_r\). Use the \(L^4\) triangle on the one-arm slices
first, so every one of the four arms in the ensuing bound has the
same slice counts. This costs only \(X^{o(1)}\).

* In a bin with \(d_i\ge c_i\), the residual denominator is all
  exposed, while its residual numerator \(U_D\) can be enlarged to
  the full \(b_i\)-set. Denote this count vector by \(b_D\).
* In a bin with \(c_i>d_i\), all residual numerator labels \(U_N\)
  are present, and another \(t_i=b_i-d_i\) denominator labels \(C\)
  are present too. Divide them out of the post-clean root to get
  \(w\le X^{o(1)}H/(D_ND_t)\), where \(D_N=D(b_N)\),
  \(D_t=D(t)\). The literal numerator is \(U_D U_N^2w\).
  Its exposed denominator has count vector \(v=b_D+d_N\).

Do not drop membership constraints before certifying the literal
coprimality of the reduced numerator and exposed denominator.
After it has been certified, a single positive numerator majorant
\(G\), independent of exposed labels, is available. For fixed
\(U_N,C\) the values of \(U_Dw\) have height at most
\(X^{o(1)}H D_D/(D_ND_t)\) and divisor multiplicity \(X^{o(1)}\).
The number of \(U_N,C\) choices is at most \(X^{o(1)}M_N M_t\),
and multiplication by \(U_N^2\) is a norm-preserving integer
dilation. In particular one uses the fixed cutoff at the new
numerator height. Under the global height envelope
\(E(H';y)\le (H'/H)^\beta E(H;y)\), the relative nonzero bound after
dividing out \(\lambda_r^4\) is
\[
 X^{o(1)} E(H;y)\,
   \frac{M_t^4 M(v)^{5/3}}{M_D^4}
   \left(\frac{D_D}{D_ND_t}\right)^\beta .
\]
If all active bins have \(M(u)=D(u)^{1/3+o(1)}\), this is
\[
 X^{o(1)}E(H;y)\,
 D_D^{\,\beta-7/9}D_t^{\,4/3-2\beta}D(d_N)^{\,5/9-\beta}.
\]
All three powers are strictly negative for \(2/3<\beta<7/9\).
For zero paired scores, use \(M(v)^2\) instead of \(M(v)^{5/3}\)
and \(\|G\|_2^4\) in place of \(\|G\|_4^4\). The Rankin
exponent \(1/3\) makes every mark size cancel, giving
\(X^{2/3+o(1)}\) at height \(H\asymp X^{1+o(1)}\), or
\(H^{2/3}X^{o(1)}\) at polynomial height \(H\).
If some \(r_i>k_i\) by a fixed positive proportion of a macroscopic
bin count, the clean sector is impossible and the exposed
denominator contributes a fixed-power saving under these hypotheses.
This is not a deduction that the maximizing global height is
polynomial or has this bin entropy. It is also not a lower bound
for a high-degree multiplier on the weak Mellin spectrum.

## 3. Full-stock phase projection with the original real offset

Let \(A\subset(X/2,X]\) be the actual stock after trimming square
parts to \(X^{o(1)}\), \(N=|A|=X^{1/3+o(1)}\), and \(E=E^+(A)\).
Use \(q=p^j\) with \(j\) fixed and \(p>y\), and
\(F(\theta,a)=\sum_{u\in A}e(\theta u)e_q(au)\).
Take \(\xi_\beta(x)=e(\sum_{\ell=1}^4\beta_\ell x^\ell)\) with
independent uniform \(\beta_\ell\) on the real circles. Define
\[
 W_\beta F(\theta,a)=\frac1N\sum_{x,V\in A}
 \xi_\beta(x)\overline{\xi_\beta(V)}
 \sum_{u\in A}e(\theta u)e_q(au x/V).
\]
The original actual \(u\) is kept in the real phase. The
\(x=V\) part is \(F\) exactly. Write \(D_\beta=W_\beta-I\),
so each term of the fourth moment of \(D_\beta F\) has four
actual dirty slots \(x_i\ne V_i\). Newton's identities say that
the \(\beta\)-average identifies the multiset
\(\{x_1,x_2,V_3,V_4\}\) with \(\{V_1,V_2,x_3,x_4\}\).
This is one true four-element equality, including multiplicities.
Independently, real \(\theta\) forces the original
\(u_1+u_2=u_3+u_4\). Keep that equation when charging aliases.

**True rational zero.** With at most three distinct anchors
(the common multiset), there are \(O(N^3)\) anchor assignments
and at most \(N^3\) numerator assignments, because the rational
equality fixes the fourth \(u\). With four distinct anchors,
each denominator anchor occurs in at most two slots. Choose a
dirty slot \(i\) and let \(B_i\) be the product of primes occurring
only in its actual denominator anchor \(V_i\), after stripping
the squareful pieces of all anchors. Each stripped cross-prime
product is \(X^{o(1)}\). A pivot slot outside this denominator
group exists. After clearing the denominator, modulo \(B_i\)
the original linear equality sees only slots in the group of
\(V_i\). The coefficient of \(u_i\) is a unit because \(x_i\ne V_i\)
and the other anchors do not contain these primes. Fix the other
two \(u\)'s outside the selected slot and pivot. The unit
congruence gives at most \(X^{o(1)}(X/B_i)^{1/3}\) choices for
\(u_i\) by the actual arbitrary-progression cap, then the pivot
is determined. This upper need not use the extra original
real equality on the \(u\)'s.

Writing \(g_J\) for the distinct anchor support products and
\(L=\sum_{|J|\ge2}(|J|-1)\log_X g_J\), the four anchor choices
are \(X^{(4-L)/3+o(1)}\) by dyadic Rankin and the literal
support decomposition. The numerator budget is
\(X^{1-\log_X B_i/3+o(1)}\). Since \(V_i\asymp X\),
\(L+\log_X B_i\ge 1-o(1)\). Thus the rational-zero dirty stock
costs \(X^{2+o(1)}\) before \(N^{-4}\), giving \(X^{2/3+o(1)}\).

**Modular aliases.** Average \(p\) over an ordinary prime bank
\(p\asymp P=X^\nu\) for a fixed \(\nu>0\). Each nonzero
rational defect has a polynomial-height integer numerator and
is charged to at most \(O(1)\) such primes. There are
\(O(N^4)\) surviving anchor tuples and only \(E\) eligible
\(u\)-tuples, not \(N^4\), by the unshifted real orthogonality.
The average absolute nonzero modular leakage, after \(N^{-4}\),
is \(X^{o(1)}E/P\). For normalized averaging over unit numerators
rather than all residues, use the actual normalized primitive
Ramanujan sum: for \(j\ge2\) it vanishes unless \(p\) divides
the nonzero numerator; for \(j=1\) its absent-divisor value
has magnitude \(O(1/P)\). These give the same bound. Consequently
\[
 \mathbb E_{p,\beta}\|D_\beta F\|_{4,\theta,a}^4
       \ll X^{2/3+o(1)}+X^{o(1)}E/P .
\]
This gives a genuine near-identity with one whole-ratio mark
on the exact original real energy, even at polynomially small
ordinary prime powers. With no real offset one instead pays
\(X^{o(1)}N^4/P\), requiring \(P>X^{7/12+\epsilon}\) near
the target exponent. Do not transfer the improvement by
forgetting which slot has the original real phase.

## 4. Why generic randomized multiplier iteration does not close

On the multiplicative unit group the scalar mark is
\(w_\beta(\chi)=N^{-1}|\sum_{x\in A}\xi_\beta(x)\chi(x)|^2\).
Its mean is \(1\); \(\mathbb E(w_\beta-1)^2=1-1/N\) follows
already from two signed power sums and the ordered two-pair
Newton identity. Uniformly for data independent of \(\beta\),
the fourth-norm operator average costs at most \(4!\), by the
four-element multiset count and Hölder on the same four shifted
terms. This permits only a restricted number of independent
marks while keeping the \(X^{2/3+o(1)}+E X^{o(1)}/P\) error
small compared with \(E\).

More generally log-convexity, interpolating the scalar first
moment between \(a\in(0,1)\) and \(4\), gives
\(-\log\mathbb E w^a\le (1-a)\log\mathbb E w^4/3\)
for any nonnegative bona fide mean-one mark. A union bound
suppressing all unit Mellin modes with this fractional moment
and generic fourth-norm recursion would require strictly
more than \(3\log q\) of fourth-moment cost, while the same-real
alias bound gives at most \(\log P\) slack. That argument
cannot close here. Likewise the exact adjoint variance identity
\(\mathbb E_\beta D_\beta^2=(1-1/N)I\) is useful only if the
dual action on the **same** \(F|F|^2\) has a new \(L^{4/3}\)
bound; uniform dual boundedness does not follow from an averaged
forward \(L^4\) estimate. One cannot simply back-propagate a
small marked \(L^4\) norm through a signed inverse.


## 5. Sharper synchronized rank-two estimate

In the synchronized setting of §3, the rational-zero sector has an
even simpler payoff. The four actual \(u\)'s solve both
\[
 \sum_i\epsilon_i u_i=0,\qquad
 \sum_i\epsilon_i(x_i/V_i)u_i=0 .
\]
If the four actual ratios are not all equal, these two rows have
rank two over \(\mathbb Q\). Fix the two nonpivot \(u\)'s and
the two remaining \(u\)'s are uniquely determined. There are
at most \(N^2\) choices for each anchor pattern. If all ratios
equal the same \(t\ne1\), the phase conditions read
\((t^j-1)\sum_i\epsilon_i V_i^j=0\) for \(1\le j\le4\);
the plus/minus denominator-pair multisets coincide. Thus for a
mark bank \(\mathcal B\) of \(M\) positive integers of polynomial
height, the all-equal cost is at most \(2E\sum_{t\ne1}m(t)^2\)
before normalization, where
\(m(t)=\#\{(x,V)\in\mathcal B^2:x/V=t\}\).
The elementary multiplicative divisor bound is
\(\sum_t m(t)^2\le X^{o(1)}M^2\).
One may use any bank coprime to the tested moduli and normalize
\(W_\beta\) by \(1/M\). There are \(O(M^4)\) anchor patterns
before normalization; with \(\theta\) and the native moduli
handled as before, the resulting uniform estimate is
\[
 \mathbb E_{p,\beta}\|(W_\beta-I)F\|_4^4
    \ll N^2+X^{o(1)} E(M^{-2}+P^{-1}).
\]
The true synchronized bound needs no private factor assumption,
unlike the separately useful unsynchronized rational-zero
argument of §3. Its rank-two step also holds if polynomial
phases are replaced by independent prime phases and the
anchor ratios are required fully reduced with pairwise
disjoint internal numerator/denominator supports at each
mark. Then the phase constraints give an exact multiplicative
identity with at most \(X^{o(1)}M^4\) assignments by the
divisor bound, and a nonidentity equal ratio uniquely recovers
its numerator and denominator anchor. Use a separate identity
term in that variant: the resulting real scalar need not be
nonnegative, and the generic nonnegative iteration discussion
does not apply to it unchanged.

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49562056861/job/152604161310)
checked 13,720 single-arm mixed/clean paths, five reduced
denominator patterns, 36,492 literal fifth-axis cells over
positive, negative and zero sign fixtures, and the Newton and
original-sum-synchronized counts over three genuine prime or
squarefree stocks. These finite exact identities do not verify
an asymptotic inverse estimate.
