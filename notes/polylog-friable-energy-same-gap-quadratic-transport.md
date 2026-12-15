# Quadratic transport on the same real smooth gaps

2026-12-15 UTC · **Fixed-power signed transfer, not the unrestricted
energy bound.** All pairs below are actual roots at the original
\((\log X)^{3/2}\) cutoff.

Take the two marked near-full-height lane stocks suppressed from
the [paired supplier](polylog-friable-energy-paired-shift-supplier.md).
After fixed coefficients of subpower size, their variable parts
are squarefree from disjoint prime palettes; as always this is a
proved reduction for the retained sector, not an assumption on
the entire original stock. Keep the marks and positive weights
\(\le1\) fixed before choosing the ordinary auxiliary modulus.
Let \(F_i(\theta)=\sum_x w_i(x)e(x\theta)\),
\(r_i(h)=\sum_{a-c=h}w_i(a)w_i(c)\), and
\(W=\sum_h r_1(h)r_2(h)\). The pair diagonal is at most
\(N_1N_2\), where \(N_i=\sum w_i\). The near-target marked supplier
has \(W\gg T^{\beta-o(1)}(qr)^{-2/3}\) with tiny polynomial
native marks and \(\beta\) near \(3/4\).

## 1. Unshifted quadratic cancellation on literal pairs

Let \(m\asymp P=T^\nu\) be odd, squarefree and \(y\)-rough,
so every true root is a unit. Write \(\chi_m\) for its primitive
Jacobi character. Put \(F_{i,\chi_m}=\sum_x w_i(x)\chi_m(x)e(x\theta)\).
For each nonzero true \(h=a-c=b-d\), after removing the fixed
coefficients, the squarefree kernel of \(a c b d\) has size
\(T^{2-o(1)}\). Indeed each pair's common divisor divides \(h\),
the variable common divisors from different lanes are coprime,
and the product of the four near-full-height variable parts
is \(T^{4-o(1)}\). Divide by the square of the product of the
two common divisors, at most \(T^{2+o(1)}\).
For a twist in only the first lane, the kernel of \(a c\) can
be short. The sector where it is \(\le T^\kappa\) has total
weight at most \(T^{2/3+\kappa/3+o(1)}\): fix the actual
\((a,b)\) and the genuine short smooth kernel, recover the
squarefree \(c\) by the prime symmetric difference, then
recover \(d\) by the literal equality. The same holds in
the second lane.

Quadratic reciprocity places the character of each large
actual kernel in the ordinary \(m\) variable with a smooth
squarefree conductor; fix the residue mod 8 for the
constant reciprocity sign. The short interval estimate of
[Graham–Ringrose as stated by Cochrane–Granville–Zheng](https://arxiv.org/html/2601.10927v1#S1)
gives uniform fixed-power cancellation for any fixed
polynomial interval scale (alternatively use section 2
below with reciprocal frequency zero).
The rough/squarefree restrictions preserve a fixed saving:
truncate the rough Bonferroni sum at
\(K=\lfloor\gamma\log P/\log y\rfloor\). Its mean error is
bounded by
\(P(\sum_{\ell\le y,\ \ell\ {\rm prime}}1/\ell)^K/K!
       +y^{K+1}=O(P^{1-c})\).
Restrict the squarefree expansion to \(e\le P^\gamma\),
losing \(P^{1-\gamma+o(1)}\). The remaining moduli divide
an \(\operatorname{lcm}(d,e^2)\le P^{3\gamma}\). The
sum of their inverse moduli is at most a logarithmic
factor, since it is bounded by
\(O(\log P)\sum_e \tau(e^2)/e^2\).
We may assume the progression step is coprime to the
kernel conductor: otherwise every term of that divisor
progression is zero. The rough squarefree bank itself
has \(P^{1+o(1)}\) entries, already by containing the
ordinary prime bank.

Consequently, for a fixed positive \(\epsilon\) (depending
on the polynomial scales),
\[
 \mathbb E_m\!\int |F_{1,\chi_m}|^2|F_2|^2
       \ll N_1N_2+T^{2/3+\kappa/3+o(1)}+W T^{-\epsilon},
 \qquad
 \mathbb E_m\!\int |F_{1,\chi_m}|^2|F_{2,\chi_m}|^2
       \ll N_1N_2+W T^{-\epsilon}.
 \tag{1}
\]
Here the integrals are genuine, nonnegative mixed fourth
moments. Since the prime bank is a subset of relative
subpower size, (1) also pays these unshifted integrals on
average over those primes, at a subpower cost. No short
character sum over *prime* external variables was invoked.

## 2. Reciprocal-phase uniformity by finite smooth differencing

The same character average remains power-saving if multiplied
by \(e(\xi/m+\alpha m)\), uniformly in \(\alpha\in\mathbb R\)
and \(|\xi|\le T^C\) for fixed \(C\). Here is a direct
proof that does not assume a character theorem uniform in
Taylor coefficients. First apply the same divisor truncations
and parity split as above. On one remaining progression
\(m=s n+b\) in \([P,2P]\), the interval length is
\(N\asymp P/s\) with \(s\le P^{1/16}\) for a sufficiently
small fixed \(\gamma\); thus \(N\ge T^{15\nu/16-o(1)}\).
For a nonzero character progression take \((s,D)=1\),
where \(D\ge T^\kappa\) is the actual odd squarefree
conducting kernel. Choose a genuine factor
\(D_0\in[T^\sigma,yT^\sigma]\) with
\(0<\sigma<\min(\kappa/4,\nu/32)\), and factor the rest
as \(\prod_{i=1}^k d_i\) into pairwise coprime small blocks,
each at most \(yT^{\nu/16}\). This uses only a bounded
number of blocks since all prime factors are \(\le y\)
and \(D\le T^{O(1)}\). Pad the fixed number of stages
with \(d_i=1\) if needed.

At stage \(i\) average shifts \(d_i j_i\) in the AP index,
\(1\le j_i\le J=\lfloor T^{\nu/8}\rfloor\).
A bounded \(d_i\)-periodic factor can be removed by
Cauchy: its value is the same for all these shifts.
After moving endpoints, the usual differencing bound
for the squared normalized mean has errors
\(O(1/J+Jd_i/N)\), and the new mean averages the
products at pairs of such shifts. The difference shifts
have absolute values \(\le J\) with bounded density relative
to the uniform integer interval (zero differences can be
included in the \(O(1/J)\) errors). Iterating the same
inequality and Cauchy leaves the \(2^k\)-th power bounded
by power-small endpoint errors and an average of complete
shift products on the **one common final** factor \(D_0\).
Before completion, the residual real phase is the \(k\)-fold
finite difference of \(\xi/m+\alpha m\). For \(k\ge2\)
the linear phase disappears, and the reciprocal difference
has size at most
\[
       O_k\!\left(\frac{|\xi|}{P}
                  \prod_{i=1}^k\frac{s\,d_i |j_i|}{P}
            \right) .
\]
Each ratio is \(T^{-c_\nu}\) since \(d_iJ\ll N\) by a
fixed power. Choose enough fixed stages to make this
phase error a negative power, even for \(|\xi|\le T^C\).

The residue law of the \(k\) shift indices is dominated
by a fixed constant times independent uniform residues
modulo \(D_0\), because \(J\gg D_0\) by a power.
At a prime of \(D_0\), collisions of two distinct subset
shifts have probability \(O_k(1/p)\): the difference is
a nonzero linear combination of the \(j_i\)'s with at
least one unit coefficient \(s d_i\). Away from collisions
the complete quadratic character polynomial has only
simple distinct roots and its normalized sum is
\(O_k(p^{-1/2})\) by Weil. The colliding tuples cost at most
one. CRT therefore bounds the averaged absolute complete
sum by \(D_0^{-1/2+o(1)}\); the incomplete remainder in
the final \(n\)-interval is \(O(D_0/N)\).
Taking the fixed \(2^k\)-th root proves the asserted
uniform power saving on this progression. The initial
divisor and parity averaging preserve it exactly as
in section 1.

In particular the first estimate of (1) remains valid
when the twisted lane is evaluated at \(\theta+j/m\)
for any **fixed integer** \(j\) of polynomial height,
uniformly. Expand the same true equality: it only inserts
\(e(jh/m)\) on the very same nonzero \(h\) and kernel.
Averaging also over integer numerators \(1\le j<m\)
is legitimate by taking subintervals with the additional
endpoint \(m>j\); intervals too short for the fixed-power
lemma can be paid by their measure. Restricting to
\((j,m)=1\) uses the ordinary divisor expansion over
the fixed \(j\): very large divisors cost a fixed power
by the divisor bound, and small divisors are handled
as additional AP steps. This is a fixed gain relative
to \(W\), not a gain relative to \(W/P\).



### Literal squareclass also gives a short decoding

On an actual globally private squarefree same-gap word,
the full kernel \(D=\operatorname{sf}(a c b d)\) labels
the four roots up to subpower multiplicity, even without
knowing \(h\). After removing the tagged fixed coefficients,
the disjoint palettes uniquely split \(D\) into the two
reduced pair products. There are only divisor-many ways to
split each into its two reduced pair roots. If the reduced
differences are \(\Delta_1,\Delta_2\) (including the fixed
coefficients), the two actual common factors satisfy
\(g_1\Delta_1=g_2\Delta_2\) and \((g_1,g_2)=1\).
Thus \(g_1=|\Delta_2|/(\Delta_1,\Delta_2)\) and
\(g_2=|\Delta_1|/(\Delta_1,\Delta_2)\). In particular
for a quadratic Gram on such words a square product of
two kernels costs only \(T^{o(1)}\) physical multiplicity.
It does not make large offdiagonal coefficients vanish
or undo an adaptive sign selection.

### Additional true rough factor in the reciprocal average

The proof also applies when the actual quadratic conductor
has a nontrivial \(y\)-smooth squarefree part of size at
least \(T^\kappa\) and a possibly rough squarefree part
\(R_0\le P^{2-\epsilon_0}\), for fixed \(\epsilon_0>0\).
Here one does not complete as if the whole conductor
were smooth. Choose many disjoint fixed small exponent
bands \((T^{b_i},T^{2b_i}]\), all \(b_i\ll\nu\).
By the total log height of \(R_0\), one has
middle-prime product \(\le P^{\epsilon_0/8}\).
Choose that exponent \(b=b_i\), retain one smooth terminal
factor \(D_s\asymp T^\sigma\) with
\(\sigma<\min(b/10,\kappa/4)\), and remove all other
primes \(\le T^b\) by small blocks at most \(T^{11b/10}\).
The divisor cutoff exponent can be chosen so small,
uniformly over the finite choices of bands, that
\(s\le T^{\min(b/8,\nu\epsilon_0/64)}\). Use shifts \(j_i\le T^{b/4}\);
the resulting literal differences of two subset shifts
have absolute value \(<T^{2b}\).
An exact integer collision costs \(O_k(T^{-b/4})\)
by exposing one of its indices. Outside those tuples,
no prime \(>T^{2b}\) can cause a collision. Use the
complete Weil bound at all these larger primes and at the
generic primes of \(D_s\), and the trivial bound at the
middle primes; degeneracy at a prime of \(D_s\) is
still handled by the independent CRT averaging of shifts.

For the resulting conductor \(D_0\) with middle product
\(M\le P^{\epsilon_0/8}\), the averaged bound on each
unnormalized complete additive twist is therefore
\(T^{o(1)}\sqrt{D_0 M}\). Complete an interval of length
\(N\asymp P/s\), costing at most
\(O(1/D_0+(\log D_0)/N)\) times this bound.
The complete-period term saves through \(D_s\);
the remainder saves because
\(\sqrt{D_0 M}\le
 T^{\sigma/2}P^{1-\epsilon_0/2+\epsilon_0/16}\).
Take \(\sigma\) and the divisor cutoff exponent sufficiently
small relative to \(\nu\epsilon_0\). The smooth prime-power
cutoff and exact derivative argument are unchanged.
For reciprocity one also removes primes of \(R_0\) from
any needed unit conditions by the usual actual divisor
expansion; the character already vanishes when they meet the
external modulus.

This can keep, for example, the true rough part of a
fixed auxiliary numerator \(|j|\le2P\) without claiming any
equidistribution for prime variables. It also prices the
**gap-character** version of the paired signed average:
completing a primitive \(\chi_m(j)\)-weighted shift pulls
out a Gauss factor of size \(\asymp P^{-1/2}\), and the
remaining exact real words have phase \(\chi_m(a c h)\).
On a fixed same-lane squarefree cell, if
\(a=c_0g u,\ c=c_0g v\) have actual \(h\ne0\), the
private coprimalities give
\((uv,c_0g(u-v))=1\). For the exact averaged Gauss normalization one may keep
\(\tau(\chi_m)/\varphi(m)\): split \(m\bmod4\), use partial
summation for \(m^{-1/2}\), and expand the positive factor
\(m/\varphi(m)=\sum_{d\mid m}\mu^2(d)/\varphi(d)\).
Truncating \(d\le P^\gamma\) loses at most
\(P\sum_{d>P^\gamma}1/(d\varphi(d))\ll P^{1-\gamma+o(1)}\)
in the unnormalized bank. The short remaining divisors
fit into the same AP lengths after reducing the fixed
cutoff parameter. Thus every prime in \(uv\),
the squarefree kernel of \(ac\), necessarily survives in
the conductor of \(ach\). With a large \(uv\) and an
admissible rough part of \(h\), the new cancellation saves
a power **relative to** that Gauss scale. But the existing
nonzero shifted-energy lower bound uses the unweighted
primitive numerator average (which detects \(m\mid h\)),
not this gap-character phase. There is no proved lower
bound for this receiver.

## 3. Exact shifted alias and why there is no bootstrap from (1)

For an ordinary prime \(p\) put
\(S_p=\sum_{p\mid h} r_1(h)r_2(h)\)
and \(I_p(j)=\int |F_{1,\chi_p}(\theta+j/p)|^2|F_2(\theta)|^2\).
Then exactly
\[
       \mathbb E_{j\ne0} I_p(j)
                  =\frac{p S_p-I_p(0)}{p-1}.
\]
The complete \(j\bmod p\) average forces \(p\mid h\);
on that true shift, \(\chi_p(a c)=1\) since \(a\equiv c\).
The unmasked complete shift average is the very same \(S_p\)
and, by positivity and its \(j=0\) term, \(pS_p\ge W\).
So at the signed near-target extremizer (1) actually
forces genuine nonzero **twisted** shifted energy
\(\gg W/p\) at typical auxiliary primes. This is not an
unmasked expansion. Gauss turns the masked identity into
the twist at the shifted point and allows a single strong
original spike to produce many weak twisted ones.
Neither fixed-power average in (1), nor its uniform phase
variant, beats the shift normalization \(1/p\).


## 4. Fixed higher parity moments down to the physical diagonal

For the genuine squareclass-decoded stock in section 2,
write \(A_D\) for the aggregate weight of the paired
words of kernel \(D\). Then
\(\sum_D |A_D|^2\le T^{o(1)}\sum_{\rm words}w^2\).
The number of distinct prime factors of any individual
squarefree \(D\) of polynomial height is
\(O(\log T/\log\log T)\); thus the Walsh polynomial
\(\sum_D A_D\prod_{\ell\mid D} z_\ell\), with independent
uniform signs, has that degree. Fixed-\(2k\) Boolean
hypercontractivity bounds its \(2k\)-th moment by
\(T^{o(1)}(\sum_{\rm words}w^2)^k\).
This is exactly the square-product part of the true
character moment, not just a cardinality count over
full product heights. Each particular nonsquare kernel
coefficient in the expansion is bounded by the same
moment by inserting its single Walsh character.
All kernels of height at most \(T^\kappa\) thus cost
at most \(T^{\kappa/3+o(1)}(\sum w^2)^k\) at this
cutoff. Large nontrivial kernels are controlled by the
same signed power saving across the external banks.
For any fixed number \(s\) of genuinely independent
ordinary banks, the nonsquare error improves to
\(T^{-s\epsilon}(\sum w)^{2k}\) for the product of their
test signs. This upper is nonnegative, so one can
restrict to prime subsets in disjoint banks at only
subpower cost. There is still no unweighted positive
transfer to this moment; a sign split or a mark choice
depending on these test primes cannot be inserted as
if its weights had been fixed beforehand.


A useful decoder still applies to the gap-character kernel
of one lane. In the same notation \(D=\operatorname{sf}(ach)\),
with the sign of \(h\) tagged. Choose the divisor \(uv\mid D\)
and split it into its ordered factors \(u,v\) at divisor cost.
The coprimality above gives \(\operatorname{sf}(|h|)=D/(uv)\).
Since the remaining true \(g\) is squarefree, it is uniquely
\(\operatorname{sf}(\operatorname{sf}(|h|)\,c_0|u-v|)\).
This recovers \(h,a,c\). In the two-lane kernel with \(h\)
added, choose \(\operatorname{sf}(|h|)\) as a divisor and use
the earlier disjoint-palette decoder for the four roots.
If using higher moments of these gap-character versions,
check the polynomial upper on the rough part of the
**whole product kernel**, not one slot at a time.

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49600675578/job/152742797085)
checked 4,115 literal quadratic primitive shift identities,
including 260 nonzero divisible shifts, and decoded 219
private actual words by their finite squareclass readings.
The finite check does not test asymptotic character cancellation.
