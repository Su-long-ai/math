# True separated angular rows on a common deep lag kernel

**Scope.** In the critical true near-sixth low-fold model, one common
real lag kernel of the **same masked** cubic sum has real-positive
large Fourier modes on many independent auxiliary prime banks.
No adaptive native numerator is retained in these modes. Also,
compact progression explanations of that kernel cannot persist
across many independent native primes. The inverse step from the
first conclusion to the second hypothesis is open.

## 1. One fixed physically spaced lag kernel

Use the hypotheses and notation of
[the common bright rectangles](original-common-flat-bright-rectangles.md).
Take \(R,H\asymp n\), \(Q\asymp n^\beta\) with fixed \(0<\beta<1\),
and an auxiliary prime \(E\asymp n/Q\). Fix \(R,E,\Lambda,\Omega\)
before choosing the prime charts, with \(\Lambda=H\Omega\) exceeding
four times the relevant actual lag diameter.
Take \(0<\epsilon<1-\beta\). We may require that
\[
 K=(2S-2S)\cap RE\mathbb Z
\quad\text{has distinct elements separated by}\quad
       \Lambda/(Qn^\epsilon).                                   \tag{1}
\]
In fact, their nonzero differences must be in the true
\(Z_*=(4S-4S)\cap[-\Lambda/(Qn^\epsilon),\Lambda/(Qn^\epsilon)]\),
whose normalized raw width is \(\asymp n^2/(Qn^\epsilon)>n\).
The true mixed-window size is \(\ll L n^2/(Qn^\epsilon)\), as is
its fixed-fold enlargement. For typical \(R\) its native
\(R\)-kernel has at most \(LE/n^\epsilon\) labels by the
projection theorem and the translated-fibre argument.
Each nonzero actual label has \(O_{\beta,\epsilon}(1)\) prime
divisors in the \(E\)-dyad. Excluding those primes costs \(o(E/\log E)\).
The remaining \(E\)'s can also be typical for the fixed full
score host modulo \(RE\): first project modulo \(R\), then average
native-fibre collisions over \(E\), using only nonzero integer
divisibility. This gives \(|K|\le LQ\). Even for the masked alphabet
\(S_v\) of size \(\ge n/L\), where \(v\) is a common indicator as in
the rectangle construction, its actual kernel has \(\ge Q/L\)
elements by Cauchy in \(RE\)-classes on \(2S_v\).

Write
\[
 c_d=\operatorname{coeff}_d(|F_v|^4)\ge0,\qquad
 \mu_K(d)=c_d^2\Big/\sum_{h\in K}c_h^2\quad (d\in K).
\]
These are true original four-root coefficients; their squares refer
to two actual matching four-root lags. Masked positivity is used,
and \(0\le c_d\le Ln^2\) follows from binary divisor energy and
Cauchy. No \(\alpha\)- or \(q\)-adaptive root mask is allowed.

## 2. Actual same-column products give a positive pure-\(q\) reading

At an old letter \(b/q\) and real top \(t/\Lambda\), define the exact
nonnegative residue-square wave
\[
 P_b(t)=\sum_{d\in K} c_d e((b/q+t/\Lambda)d)
       =\frac1{RE}\sum_{\alpha\bmod R,\ \gamma\bmod E}
           |F_v(\alpha/R+\gamma/E+b/q+t/\Lambda)|^4 .
\]
Thus at each actual bright chart vertex, \(P_b(t)\ge Q n^2/L\).
By \(|K|\le LQ\), at a fixed \(b,t\) there can be only \(L\)
bright labels from the pair \((\alpha,\gamma)\).

Use the exact rectangle separation on at least \(qE/L\)
real bright vertices. Absorbing common translations into the
row center, write their actual top numerators as
\(t=t_A(b)+t_B(\gamma)\), with integer values \(O(H)\).
Since each row \(b\) at a fixed \(t\) has at most \(L\) bright
labels, among retained vertices a single row cannot use one
\(t_B\)-value at more than \(L\) columns. Consequently there are
\(\ge q^2/L\) ordered distinct rows \(b,b'\) sharing \(\ge E/L\)
distinct actual \(t_B\)'s (Cauchy in columns, then bounded
multiplicity, or first count simultaneous actual column labels).
At each such integer \(t\), both
\(P_b(t_A(b)+t),P_{b'}(t_A(b')+t)\ge Qn^2/L\).

Take triangular Fejér weights on a fixed sufficiently large
dilate of \(H\), at least \(1/2\) on these times, and divide the
sum by their total mass \(\asymp H\).
The above product is nonnegative at **all** real times, so its
weighted average is at least \(Qn^4/L\) since \(E\asymp H/Q\).
Expand it as first wave times conjugate of second (both waves
are real). The diagonal \(d=d'\) contributes exactly
\[
 \sum_{d\in K}c_d^2
  e\big(((b-b')/q+(t_A(b)-t_A(b'))/\Lambda)d\big).                  \tag{2}
\]
All genuinely distinct physical \(d,d'\) terms contribute in
absolute value
\[
 \ll (Qn^\epsilon/H)^2\sum_{d\in K}c_d^2
       \le L Qn^4 (Qn^\epsilon/H)^2.
\]
Indeed the normalized Fejér kernel is
\(O((1+H\| (d-d')/\Lambda\|)^{-2})\), and (1) gives this bound
on the sum of the off-diagonal entries in each row. There is no
physical wrap by the choice of \(\Lambda\). Schur or \(2c_dc_{d'}
\le c_d^2+c_{d'}^2\) proves the claimed bound. This is a power
smaller than the retained actual lower since \(\beta+\epsilon<1\).
It follows that (2) has **positive real part** at least \(Qn^4/L\),
and hence
\[
 \Re\widehat{\mu_K}\big((b-b')/q+
                  (t_A(b)-t_A(b'))/\Lambda\big)\ge 1/L           \tag{3}
\]
for the indicated original row pairs. In particular for each
such \(q\) there are \(q/L\) distinct nonzero mod-\(q\) numerators,
with actual real retunes \(|\Delta t_A|\ll H\).
No native \(R\) or common \(E\) angle numerator remains.

For the aggregate existence conclusion only, exact spacing can
be replaced by a packing bound for \(K\) in intervals of length
\(\Lambda/H\). The Fejér Gram is positive semidefinite, with
operator norm \(O(L)\) under that packing bound. Sum over all
ordered rows before applying it, using the square of the
nonnegative row sum. This yields a large unweighted row Gram
and hence many positive pairs. One cannot declare each
individual off-diagonal negligible in this weaker version.
When changing \(RE\) so that \(|K|>H\), the packing factor must
increase at least to \(|K|/H\); it is not a uniform constant.

## 3. Multiple auxiliary scales with the same physical kernel

For any fixed \(0<\gamma<\beta\), choose two independent auxiliary
banks \(q_1\asymp n^\gamma\), \(q_2\asymp n^{\beta-\gamma}\),
both prime and coprime to the fixed \(RE\), and to each other.
The complement modulus \(E q_1q_2\asymp n\) with the same top
window again has the requisite true projection cap: average the
nonzero short-host differences divisible by \(E\), over these
independent prime pairs. Each lag has only \(O(1)\) such ordered
prime divisors and the number of pairs is \(Q/L\).
The scalar section and positive smoothing therefore apply to
these charts with the same fixed fractional-floor bins. A single nonnegative root weight
may be fixed over the whole ordered pair bank by the argument below,
leaving \(n^\gamma/L\) different \(q_1\)'s and one or more
accompanying \(q_2\)'s for each.

Split the rectangle into row \((b_1,b_2)\) and column \(\gamma_E\).
At least one fixed \(b_2\) level has \(q_1E/L\) retained vertices.
In (2) compare only rows of that level. The shared columns
and Fejér accounting are unchanged, and the **same**
\(b_2/q_2\) cancels on the literal diagonal. We obtain (3) with
\(q_1\) in place of \(q\), at \(q_1/L\) different nonzero
numerators, on one fixed common masked kernel across those \(q_1\)'s.
Finitely many such fixed scales can share one mask as follows.
For every candidate actual angle, some one of the fixed floor
bins has \(|F_j(d)|\ge n/L\) by the floor-to-real transfer.
Draw one independent uniform \(v_j\in[0,1]\) per bin and use the
fixed nonnegative root weight \(v_x=v_{\mathrm{bin}(x)}\).
Conditional on all other weights, the contribution of that
bin varies on a complex line segment of length at least \(n/L\);
the probability that \(|F_v(d)|<\rho n/L\) is at most \(2\rho\).
Average failures at each scale, apply Markov, and union bound
over the fixed scales with suitably small \(\rho\). Some one
weight retains most candidates in **every** scale before the
rectangle step. Increasing \(L\) absorbs this loss. The positive
residue-square proof works for this nonnegative bounded weight,
not only for indicator masks. Each weighted score support still
has the requisite cardinal lower, since brightness forces
\(\sum_xv_x\ge n/L\) and the pair representation cap is unchanged.
Thus the same \(\mu_K\), with its same actual coefficients, can
serve all selected fixed scales.

At the exponent scale, the complete square budget in a single
\(q\)-bank summed over \(q,b,t\) has diagonal order \(q^2H/|K|\),
against the \(q^2/L\) modes above. This leaves \(H/Q\), explains
why (3) is not a power-saving by itself, and permits familiar
abstract arithmetic-progression examples at one fixed depth.
These cannot be invoked as genuine near-sixth examples without
checking the next restriction.

## 4. Compact explanations cannot persist at many native primes

Let \(A\) be a true fixed-fold enlargement containing \(K\) and
a translate of \(S\), with all its fixed folds of size \(\le Ln^2\)
and polynomial height. Suppose for \(\ge n/L\) independent
native primes \(R\asymp n\) (not necessarily the same \(E\) each
time) there is \(B_R\subset A\cap R\mathbb Z\) of cardinal \(\ge Q/L\)
inside a true compact convex progression of at most \(LQ\) points.
For use with the convex occupancy theorem, assume these hosts
are dimension-bounded actual GAP boxes with their **index**
volumes \(\le LQ\), or any class for which the joint host
of two differences has the same product-volume and low-rank
bound. The number of distinct sums alone is not a substitute
for that rank/volume assertion.

If \(\beta>3/4\), this contradicts the near-sixth model.
Fix \(B_1\) at one of the primes. For almost every other \(R\asymp n\)
on this bank, the genuinely distinct \(B_1\) letters have at
most \(L|B_1|^2/n\) nonzero modulo-\(R\) collisions on average:
every nonzero difference has only \(O(1)\) prime divisors.
Since \(|B_1|\asymp Q\) we may choose a compatible second
prime \(R_2\) where \(B_1\) has an injective substock \(Q/L\).
At this \(R_2\), the selected \(B_2\) consists entirely of
\(R_2\)-multiples. Hence \(B=B_1+B_2\) has \(\ge Q^2/L\)
true values. Its differences fit a low-rank host of volume \(LQ^2\).
Ruzsa covering of \(A\) by \(\le |A+B|/|B|\le Ln^2/Q^2\)
translates of \(B-B\) and the **true cubic** convex occupancy
bound then give
\[
              n\le Ln^2Q^{-4/3},
\]
impossible for the specified \(\beta\).

For actual proper compact GAP boxes this argument needs only
\(\beta>1/2\). Fix a small \(0<\eta<\beta-1/2\) and subdivide
each of the first two boxes into translates of an index subbox
of volume \(\asymp n^{(1-\eta)/2}\), truncating side lengths
as necessary. At least one subbox retains its proportional
share up to fixed-rank or subpower boundary losses. Choose two
independent native primes successively, maintaining injectivity
of the previous actual sum modulo the next one; its cardinal
is \(<n^{1-\eta/2}\). Now use the **full** third box at a
third suitable prime. The combined true sum and its host have
size/volume \(n^{1+\beta-\eta+o(1)}\), greater than \(n^{3/2}\).
The same Ruzsa and cubic occupancy argument gives a power
contradiction. A mere nonproper progression with an index
volume not controlled by its distinct-value count does not
automatically allow this slicing argument.

Thus it suffices eventually to produce compact low-rank hosts
for a substantial substock of kernels at many independent
native primes; the entire kernel need not be compact. Neither
the above positive Fourier shape nor general weak polynomial
Freiman–Ruzsa currently gives the required actual lattice volume.

## 5. A true long-AP special case across two levels of primes

This rank-one case gives a more precise description of the obstruction.
Take \(\beta>1/2\). Suppose that for \(\ge n/L\) native primes
\(R\asymp n\), and for each of these for \(\ge E/L\) auxiliary
primes of size \(E\asymp n/Q\), the actual \(A\cap RE\mathbb Z\)
has \(Q/L\) elements in an unrestricted arithmetic progression
of length at most \(LQ\). Then the following also proves a
contradiction, without a properness hypothesis on other hosts.

Fix one such \(R\). For each \(E\), take the gcd of all index
differences in its selected subset \(D_E\). The gcd is \(\le L^2\)
because there are \(Q/L\) different indices in a range \(LQ\).
After inserting this gcd into the stride, the true host stride
\(a_E\) is divisible by \(RE\), and the new length is still \(LQ\).
Fix a reference \(E_0\) with stride \(a_0\). For every other \(E\)
not dividing \(a_0\), the positive reduced ratio \(a_E/a_0=u/v\)
has \(E\mid u\), \(v\mid a_0\). Distinct representations of an
equal sum from these two progressions have index offsets a
common multiple of \((u,-v)\), giving at most
\(1+LQ/\max(u,v)\) representations per sum. Their two truly
dense subsets therefore have at least
\(Q\min(Q,\max(u,v))/L\) distinct sums (enlarge \(L\)).
They lie in the actual \((2A)\cap R\mathbb Z\) of size \(\le Ln\)
at typical \(R\). Since \(Q^2\gg Ln\) by a fixed power, this forces
\(\max(u,v)\le LE\), so \(u/E\le L\).
There are only \(L\) possible divisors \(v\) and bounded
subpower choices for \(u/E\). Hence \(E/L\) of the auxiliary
primes share the same quotient \(a=a_0(u/E)/v\), with
\(a_E=aE\). Two different such primes show that \(a\) is an
integer, divisible by \(R\) (all \(E\) are distinct from \(R\)).
Their \(D_E-D_E\) give \(Q/L\) genuine points each in
\(a[-Ln,Ln]\), with quotient divisible by the corresponding
literal prime \(E\). Every nonzero quotient has only \(L\)
possible such prime divisors, so the union gives \(n/L\)
different real lags in one native \(R\)-divisible AP of length \(Ln\).

Choose two such native APs at primes \(R_1,R_2\), the latter
not dividing the former stride. Their reduced stride ratio
in at least one direction is \(\ge R_2\gg n\), so the same
index calculation shows that the true sum of the two dense
subsets has \(\ge n^2/L\) distinct values. Apply Ruzsa covering
to the original true lag stock by only \(L\) translates of the
resulting rank-two difference box of volume \(Ln^2\).
The true cubic occupancy bound gives \(n\le n^{2/3+o(1)}\),
contradiction.

This rules out widespread AP explanations even though an
abstract single AP can satisfy every local positive spectral
test in §2. The positivity result does not guarantee such
progressions for any particular true reduced modulus.
