# Literal prime swaps, angular countermodels, and a Gauss-sensitive chart test

The original smooth additive energy remains open. This ledger separates
a literal real-circle prime-swap estimate, its lift to original real arcs,
and a phase-sensitive restriction that rejects the corresponding angular
charts. It supplies **no** inverse theorem putting the weak component
in such charts.

## 1. Closed high-prime profiles

Write \(L=\log X\) and keep the original \(y=L^{3/2}\).
Use high prime bins from \(L^{11/10}\) to \(y\) of relative width
\(\eta=L^{-1/40}\). There are \(L^{1/40+o(1)}\) bins.
[Huxley's prime number theorem in short intervals](https://doi.org/10.1007/BF01418933) (the lengths
here are \(P^{1-1/44+o(1)}\); vastly above the classical
\(P^{7/12+\varepsilon}\) threshold) gives at least
\(L^{43/40+o(1)}\) primes in a full such bin. The possibly
short last bin can be merged into its neighbor; relative widths
remain \(O(\eta)\).

A full profile takes exactly \(k_i\) squarefree primes from each bin,
after removing an arbitrary deleted set \(D\). Its formal maximum
height is \(H=\prod (\text{upper bin endpoint})^{k_i}\);
let \(N\) be its cardinality. Fix a small \(\gamma>0\) and
\(2<s<9/4\) with
\(2/3<\beta_0:=\gamma+s/3<3/4\), and set \(W=L^\omega\)
for a sufficiently small fixed \(\omega>0\).
Maximize
\[
        {\cal R}=\frac{\|F\|_4^4}{H^\gamma N^s W^{|D|}}
\]
over full profiles with \(H\le X^{1+o(1)}\), including all
marked deletions. The height cap can for example be
\(X(1+2\eta)^{O(L/\log L)}\), with a fixed sufficient
constant. The norm on an integer profile is the ordinary real-circle
norm. Dividing fixed included primes out of a marked subprofile and
deleting those primes maps back into the same family with smaller
formal height and \(|D|\) raised by the number of newly deleted
primes.

This is not a claim that a dyadic-interval restriction is a full
profile. To see why a target violation forces
\({\cal R}\ge X^\epsilon\) for some fixed \(\epsilon>0\),
write \(n=u^2vw\) with \(u\) smooth, \(v\) low-prime squarefree,
and \(w\) high-prime squarefree. Apply Minkowski over \(u,v\)
and the count vector of \(w\), and enlarge each height-restricted
profile to a full one by positivity of its ordered literal
quartic count. This costs only an \(X^{o(1)}\) factor in the
height and in the number of count vectors. Rankin at \(1/3\)
gives \(N(H)\le H^{1/3}X^{o(1)}\) uniformly for the original
fixed \(y\). If the quotient were at most \(X^\epsilon\),
the omitted scalar cofactor sums are bounded by
\(\sum_{u\ {\rm smooth}}u^{-\beta_0/2}\) and
\(\sum_{v\ {\rm low\!-\!smooth}}v^{-\beta_0/4}\).
Both Euler products are \(X^{o(1)}\):
\((3/2)(1-\beta_0/2)<1\) and
\((11/10)(1-\beta_0/4)<1\).
One obtains \(E(F_X)\le X^{\beta_0+\epsilon+o(1)}\).

At an extremizer with polynomially large quotient, \(|D|=O(L/\log L)\)
because \(E\le N^3\), and \(N\) is polynomial in \(X\).
The deleted margin is negligible in every high prime bin.
Some actual bin has \(k\gg L^{1-1/40}/(\log L)^2\) selected
primes, since all profiles of smaller total count have subpolynomial
cardinality. Write \(B\) for its prime-bank size and \(\lambda=k/B\).
Then \(\lambda\to0\) polynomially in \(L\) and
\(B^{-1/2}/\lambda\to0\) polynomially in \(L\). The other bins
remain in the profile; they are not treated as stochastically independent.

## 2. Fixed positive powers on actual rational frequencies

On the additive rational Bohr group, \(U_t e(n\theta)=e(tn\theta)\)
for positive rational \(t\), and
\[
          T=B^{-2}\sum_{p,q\in{\cal P}} U_{p/q}.
\]
For each **fixed** \(r\), the direct estimate is
\[
        \|(T^r-\lambda^r I)F\|_4
                   =o(\lambda^r\|F\|_4).              \tag{1}
\]
This is not obtained by repeatedly applying the \(r=1\)
operator-norm error. Expand the \(2r\) marks of one arm.
Let \(s_P,s_Q\) be the positive and negative occurrences
belonging to repeated labels, \(\ell\) the number of these
labels, and \(h=s_P+s_Q-\ell\ge(s_P+s_Q)/2\).
Once they are assigned, their combinatorial price is \(B^{-h}\).
Of the \(p=r-s_P\) singleton numerators let \(c\) already be
in the source stock; of the \(q=r-s_Q\) singleton denominators
let \(d\) be absent. Commute
\(g=\min(p-c,q-d)\) clean swaps first. For a fixed retargeted
integer stock element the number of such predecessors is at
most \(O_r(k^g B^g)\), so the normalized price is \(O_r(\lambda^g)\).
The remaining required true membership count is
\(t=c+q-d-g\). These labels are unchanged by the clean
swaps. Ignoring other constraints only increases the positive
quartic count.

For a fixed assignment of remaining rational dilates, use Hölder
after clearing their common denominator. The extremal quotient
controls the norm of the profile with the \(t\) included labels
divided out, at cost \(W^{t/4}\lambda^{st/4}\) relative to \(F\):
indeed the relative number of members is at most \((k/B)^t\),
and the new formal height does not increase. When summing
assignments over all four arms, each genuinely exposed singleton
denominator prime in a literal equality must occur as a negative
denominator on another arm. Once repeated labels are fixed, it
either coincides with one of these, or requires at least two
exposed occurrences. Thus the exposed-label price is
\(B^{-\sum d/2}\). Requirements on repeated exposed labels may be
dropped rather than falsely treated as independent.

Per arm the resulting factor is bounded by
\[
       B^{-h-d/2}\lambda^{g+(s/4)t} W^{t/4}.
\]
Since \(B^{-1/2}\ll\lambda\) with a vanishing ratio,
compare its \(\lambda\) exponent \(2h+d+g+(s/4)t\) with \(r\).
If \(g=q-d\), already \(2h+d+g\ge r\), with the \(t\)-term
available to pay \(W\). If \(g=p-c\), the excess is at least
\[
   (s/2-1)c+(s/4)s_P+(1-s/4)(s_Q+d).
\]
It is nonnegative and pays the deletion weight for a sufficiently
small fixed \(\omega\). Every bad class therefore has a vanishing
factor, either from \(h+d>0\) or the strictly positive excess
when \(c>0\). The only remaining class has all marks distinct
and all swaps clean, with exact coefficient
\((k)_r(B-k)_r/B^{2r}=(1+o(1))\lambda^r\).
This proves (1) on literal rational frequencies.

For independent Steinhaus \(W_{pq}\) on the ordered offdiagonal
pairs, set \(R_W=B^{-1}\sum_{p\ne q}W_{pq}U_{p/q}\).
On the Bohr group
\(\mathbb E_W R_W^*R_W=(1-1/B)I\), and
\[
  \mathbb E_W\|R_WF\|_4^4
    \ll N^2+(\xi^2+B^{-1}) E,\qquad
    \xi=O(\log H/(B\log L)),\quad E=\|F\|_4^4 .        \tag{2}
\]
Indeed the phase expectation matches the two ratio labels across
the two shores. With four distinct primes the remaining equation
on the nonzero real gaps is \(D_1 h_1=\pm D_2 h_2\) with
coprime two-prime \(D_1,D_2\). Cauchy and ordinary divisor
budgeting on the actual gap bound its average by \(\xi^2 E\).
A coincident prime across labels costs \(O(B^{-1}E)\) by Hölder,
and two zero gaps cost \(N^2\). Norm convexity forces this latter
scale, so pairing \(R_W F\) with \(R_W(F|F|^2)\) and using
only the dual \(L^2\) bound is just \(E^2\le N\|F|F|^2\|_2^2\).

## 3. True ordinary primes and original real arcs

For ordinary primes \(q\asymp Q\) and \(P\) a fixed-order
rational stock above, put
\[
 P_q(a,t)=\sum_m c_m e_q(a\,(m\bmod q))e(mt).
\]
The average over all \(a\bmod q\), then \(q\), expands to the
literal rational \(L^4\) moment, plus an error at most
\(X^{o(1)}N^4/Q\) for the normalized stocks here:
a nonzero sum of four rational frequencies has nonzero polynomial
height numerator, hence only boundedly many ordinary prime divisors
of this size. There is no independence assumed between the
prime-bank labels and the real roots.

For the desired frozen offset one instead applies the multiplicative
swap on \(a\) to
\(F_q(a,t)=\sum_{n\in A}e_q(an)e(nt)\).
On grouping paths by \(m=(p_1\cdots p_r)/(q_1\cdots q_r)n\),
the difference in each coefficient is bounded by
\(O_r(\eta H|t|)\) times the corresponding **positive**
coefficient of \(T^rF\). This is because within the true narrow bin
the ratio differs from \(1\) by \(O_r(\eta)\). For
\(|t|\ll H^{-1}\) the averaged modular \(L^4\) error is \(o(1)\)
times the entire \(T^rF\) bound, not an error paid against
\(\|F\|_4\) without its \(\lambda^r\) scale. Thus (1) transfers
on the actual real arcs when \(Q\) absorbs the stated aliases.
The multiplier is genuinely
\(\left|B^{-1}\sum_{p\in{\cal P}}\chi(p)\right|^{2r}\).
This does not turn the actual weak-character mask into an
unweighted projector.


## 4. Why the unweighted swaps are not a weak-spectrum proof

There is a model using the **actual** prime labels and actual
squarefree product stock, not just an artificial small subgroup.
At a typical ordinary prime \(q\), put
\[
        f_{\rm ang}(a)=\sqrt q\,\mathbf1_{a\in A\bmod q}.
\]
Its ambient variable is the multiplicative angle variable \(a\),
not the additive Fourier variable of a genuine root stock.
In the collision-free version its \(L^2\) squared is \(N\) and
its \(L^4\) fourth power is \(qN\). Its Mellin coefficient magnitudes
agree with those of the actual additive Fourier sum on nonprincipal
characters (the actual missing factor here is the normalized Gauss
phase). Pair aliases between the polynomial-height literal
rational addresses are negligible on typical ordinary primes:
there are at most \(N B^{O(r)}\) distinct addresses at fixed order,
and averaged extra pairs are at most \(N^2X^{o(1)}/Q\).
For example at \(N=X^{1/3+o(1)}\) and \(Q=X^{11/18}\) even the
square of that extra-pair bound is \(o(N)\).

On literal addresses all fixed positive powers have the same
near-scalar behavior. To see the outlier count, reduce numerator
and denominator marks first; cancellation of \(j\) marked factors
costs \(O_r(B^{-j})\) relative to the corresponding remaining mark
sum, hence is smaller than \(\lambda^j\). For \(m\) uncancelled
marks each way, let a nonstandard output address have \(d\)
distinct primes of negative exponent with total negative depth
\(D\ge d\), and \(c\) repeated primes with total surplus exponent
\(C\ge c\). It has \(k+D-C-c\) ordinary exponent-one primes in
the selected bank. The exceptional labels at a fixed address
are forced by its exponents, leaving at most
\(O_r(k^{m-C}B^{m-D})\) spare choices for the unexceptional marks.
The normalized coefficient is
\(O_r(\lambda^m k^{-C}B^{-D})\). The number of outputs with that
profile is bounded by
\(O_r(N B^{c+d}\lambda^{-D+C+c})\) by binomial ratios.
After division by the main fourth scale this outlier costs at most
\(O_r(B^{c+d-4D-4C}\lambda^{-D-3C+c})=o(1)\).
The analogous second-moment cost is
\(O_r(B^{c+d-2D-2C}\lambda^{-D-C+c})=o(1)\);
both use \(B^{-1/2}=o(\lambda)\).
The squarefree integer addresses have the same clean main
coefficient, with any remaining repeated but nonexceptional marks
absorbed in the \(O_r(B^{-j})\) cancellation terms.

Even the signed probes have the expected small fourth moment on
this model, by the second-moment estimate for \(T\) applied to
its indicator modulus. Yet the dual \(4/3\) moment can be large:
for the rank-one version \(W_{pq}=w_p\bar w_q\), the generic
one-denominator output has \(\asymp N B^2/k\) admissible addresses
and coefficient \(\sqrt q\,B^{-1}\) times a unit phase times
a Steinhaus sum of \(k+1\) terms. The relative \(4/3\) power
norm grows like \(B^{2/3}/k^{1/3}\). The same literal angular
construction can be inverted in \(a\) to match the direction of
the actual insertion/deletion profile ladder. Neither is the
original positive additive Fourier stock. In particular a putative
inverse theorem forcing a small subgroup or a dual contraction
from only the unweighted probes would be false.

## 5. Real sampling and additive Fourier restriction on charts

There is a genuine phase-sensitive obstruction to these proposed
models. Let \(A\subset (X/2,X]\) be the actual stock and \(Q<X/4\)
a bank of ordinary primes larger than \(y\). For each \(q\), take
the forward numerator chart \(\{a:a=n\bmod q,\ n\in A\}\) or
the reciprocal one \(\{a:an=1\bmod q,\ n\in A\}\).

* For a real interval of length \(O(1/X)\) and a fixed \(n\), a
  forward point requires \(n/q-\ell\) in the interval.
  There are \(O(X/Q)\) possible \(\ell\)'s. The derivative in \(q\)
  has size \(X/Q^2\); for each \(\ell\) the permitted interval in
  \(q\) has length \(O(Q^2/X^2)\). The total local multiplicity
  across primes is \(O(NX/Q)\).
* For a reciprocal point write \(an=\ell q+1\). Each \(n\) gives
  only \(O(1)\) possible \(\ell\)'s in an interval of length
  \(O(1/X)\) for \(a/q\). The congruence
  \(\ell q=-1\bmod n\) determines a unique class modulo \(n\),
  so at most \(O(1)\) primes in the bank. The local multiplicity
  is \(O(N)\). With a fixed rational multiplier \(b=u/v\) the
  equation becomes \(van=\ell q+u\), with
  \(O(1+v+u/Q)\) choices for \(\ell\) and
  \(O(1+uQ/(vX))\) primes for each. Union over a predetermined
  library is allowed; a freely adaptive multiplier for each prime
  is not.

The standard sampling bound for the degree-\(2X\) trigonometric
polynomial \(F^2\) caps its squared sampling mass by the
local multiplicity times \(O(X)\) times its real \(L^2\) mass.
One may reproduce with a de la Vallée Poussin kernel of decay
\(O(X/(1+X\|t\|)^2)\), apply Cauchy, and sum over the
\(1/X\)-sized distance bands. Dividing by the total
\(\asymp Q^2/\log Q\) ordinary prime numerators, genuine forward
charts carry at most \(X^{o(1)}NX^2/Q^3\) of the real energy,
and genuine reciprocal charts at most \(X^{o(1)}NX/Q^2\).
Thus for \(N\le X^{1/3+o(1)}\) they are negligible at, respectively,
\(Q>X^{7/9+\epsilon}\) and \(Q>X^{2/3+\epsilon}\).

An alternative test permits **arbitrary dilation at an individual
prime**. In the additive Fourier matrix \(U(a,n)=q^{-1/2}e_q(an)\),
the fourth Schatten power of the submatrix on columns \(A\) and
rows \(C\) is
\[
 q^{-2}\sum_{d,e}r_A(d)r_C(e)e_q(de)
 \ \le\ q^{-3/2}\bigl(E_q(A)E_q(C)\bigr)^{1/2}.
\]
The inequality is additive Plancherel and Cauchy, and hence is
not a Mellin-magnitude assertion. Here \(E_q\) denotes actual
modular additive energy, and we work on the typical injective
prime bank. It gives
\[
      \|1_C F_q\|_2^2
          \le Nq^{-3/4}\bigl(E_q(A)E_q(C)\bigr)^{1/4}
\]
with normalized \(a\)-averages. A flat signal carrying \(E\) on
a forward chart of cardinality \(N\) would need
\(\|1_C F_q\|_2^2\asymp\sqrt{EN/q}\), which violates this
bound when \(q>N^2X^\epsilon\) and \(E_q(A)\asymp E\).
For \(C=bA^{-1}\), the [true reciprocal divisor bound](polylog-friable-energy-reciprocal-retune.md)
and ordinary aliases give \(E_q(C)\le X^{o(1)}N^2\) on
typical primes \(q>X^{2/3+\epsilon}\), uniformly in \(b\).
Then the flat-chart discrepancy factor is
\((N^4/(E q))^{1/4}X^{o(1)}\).
Without flatness one can use \(\|F_q\|_\infty\le N\):
at a hypothetical \(E\ge X^{3/4-o(1)}\), **every one** of
these reciprocal charts carries \(o(E)\) when
\(q>X^{29/36+\epsilon}\); every forward chart does so
when \(q>X^{5/6+\epsilon}\).

These are falsifiable tests on the genuine additive/Gauss phase.
No argument puts a large original weak fourth moment on a bounded
or sufficiently small family of the tested charts. The swap identities
do not by themselves give such an inverse statement.
