# Primitive center fibres expand under exact sums and products

This is a consequence of the primitive denominator reduction on
the assumed excess-energy branch at the fifth scale. It gives a rigidity
test for proposed short or low-doubling rational codebooks.
It does not derive such a codebook from high scalar energy.
The cycle model and the noncubic tensor below are explicit
barriers to transferring a purely combinatorial inverse,
not claims about arbitrary cubic integer cycles.

## 1. Actual block sampling and its marked primitive event

Use the primitive original scalar scale, exact subtotal \(d=d_F\)
and the two actual re-paired gaps \(u_0,v_0\) of
[the primitive-denominator note](true-center-quotient-primitive-denominator.md).
On a maximizing record with \(T\ge M^\epsilon n^5\), take the
blockwise trimmed actual family \(\mathcal B_d\), of size \(R_d\).
Discard its zero depressed centers, zero scalar slots and
\(N_0=0\) blocks at the absolute budgets in that note; discard
the earlier short-gap and large within-block gcd exceptions
on the records. For an actual block put
\[
       \xi=D\Gamma=\frac{N_0}{u_0v_0}=\frac{A}{B},
       \qquad (A,B)=1,\quad B>0,\quad A\ne0 .
\]
This fixed, input-wide scaling uses the **effective** original-gap
denominator \(B=B_*\), rather than the full denominator of
\(\Gamma\) possibly containing a common depression factor.
For any sufficiently small fixed \(\rho>0\), on this family
\[
  B\ge M^{2-8\rho},\qquad |u_0v_0|=B g_0,\quad
  g_0\le M^{6\rho}.
\]
The equality \(\sum_d R_d^2=T_0=(1-o(1))T\) may be weakened
to \(T_0\asymp T\) everywhere below.

At a fixed \(d,B\), the number of actual blocks in the family is
\(O_\eta(M^{6\rho+\eta})\). Indeed choose \(g_0\), then take the
signed divisor factorizations of \(B g_0\) to determine the
true gaps. Their centers solve a genuine nonzero binary norm
at the exact scalar score, giving divisor-many lifts; the
zero-center/zero-norm families were removed. This is a lift
bound for actual blocks, not for an ambient list of denominators.

Give \(d\) probability \(R_d^2/T_0\), and conditionally sample
\(k\) independent actual blocks from \(\mathcal B_d\), with
\(k\ge2\) fixed. Each ordered pair of samples has **exactly**
the representative paired score law, even though the full
\(k\)-sample law is not uniform over the union of all \(k\)-tuples.
Apply the
[whole-outer-block gcd transfer](outer-adaptive-pole-obstruction.md)
to both gaps of one block with integer labels \(A,B\) of the
other. These are actual, nonzero polynomial-height labels of
that entire other block. This gives, with probability
\(1-O_{k,\epsilon,\rho}(M^{-\sigma})\) for some \(\sigma>0\),
\[
 \gcd(B_i,B_j)\le M^{2\rho},\qquad
 \gcd(B_i,|A_j|)\le M^{2\rho} \quad (i\ne j).             \tag{1}
\]
For example the canonical error before dividing by \(T_0\) is
\(O(M^\eta(T M^{-\epsilon\rho/12}+nT^{3/4}))\);
take \(\eta\) small against \(\epsilon\rho\) and union-bound
the fixed number of comparisons. The root tensor here is the
actual conditionally independent paired score fibre. In particular
(1) has **not** been inferred for two adjacent blocks on a
root-shared walk.

## 2. Exact output has near-divisor-size multiplicity

Call a tuple primitive if it satisfies (1). Fix exact \(d\),
an output, and either operation
\[
           s=\sum_{i=1}^k \varepsilon_i \xi_i
                 \quad(\varepsilon_i=\pm1\text{ fixed}),\qquad
           s=\prod_{i=1}^k \xi_i .
\]
The number of primitive actual ordered tuples at that output is
\[
             O_{k,\eta}\!\left(
                         M^{(6k+2k(k-1))\rho+\eta}\right). \tag{2}
\]
For the signed sum, let \(\ell\) be a prime dividing some \(B_i\),
and \(b_i=v_\ell(B_i)\). If \(b_i\) is strictly larger than all
other denominator exponents, this term has a unique lowest
valuation \(-b_i\), so the exponent \(b_i\) persists in
\(\operatorname{den}(s)\). Hence
\[
       \frac{B_i}{\gcd(B_i,\operatorname{lcm}_{j\ne i}B_j)}
                                      \mid\operatorname{den}(s).
\]
The gcd in the denominator is at most \(M^{2(k-1)\rho}\)
by (1). For the product use instead
\[
       \frac{B_i}{\gcd(B_i,\prod_{j\ne i}|A_j|)}
                                      \mid\operatorname{den}(s);
\]
this follows immediately from reducedness of \(A_i/B_i\)
and the valuation formula for the product, and the same
gcd bound applies. The output has polynomial height for
fixed \(k\). Each \(B_i\) is therefore a divisor of its
denominator times an integer of size at most \(M^{2(k-1)\rho}\).
Apply the fixed \((d,B)\) bound, independently for each
of the recovered denominators. This proves (2).
In particular a signed sum cannot be zero if
\(2(k-1)\rho<2-8\rho\).

The same signed-sum argument permits any one prescribed
finite set of nonzero polynomial-height integer coefficients
in place of the signs, even chosen knowing exact \(d\).
In that case apply the canonical transfer also to those
coefficients as outer labels, giving an added small
\(M^{2\rho}\) cancellation factor on each denominator.
The coefficients must not be supplied using the unknown
block to which they are applied.

By Markov, except for \(O(M^{-\sigma/2})\) of the weighted
exact levels, the conditional bad fraction is at most
\(O(M^{-\sigma/2})\). For every subfamily
\(\mathcal C\subseteq\mathcal B_d\) of at least
\(R_d M^{-\sigma/(4k)}\) actual blocks at such a level,
only \(o(|\mathcal C|^k)\) of its \(k\)-tuples can be bad.
Consequently both operations have at least
\[
      \gg_{k,\eta} |\mathcal C|^k
                     M^{-(6k+2k(k-1))\rho-\eta}
\]
distinct outputs on \(\mathcal C\). In particular \(k=2\)
gives a near-Sidon bound on the primitive part of a
genuine center fibre, and not only a power-small upper on
the total nonprimitive-pair probability. A small-doubling
inverse on the scalar chord scores does not automatically
transfer to these marked rational labels. They can have
near-maximal conditional expansion even when the scalar
projection is assumed to have large collision energy.

## 3. Growing-rank rational carriers without generator height

Suppose a carrier for \(\xi\) is supplied after exposing the
complete actual outer block:
\[
       \mathcal P=a_0+\sum_{j=1}^r a_j[0,L_j-1],
                \qquad L_j\le M^C .
\]
Even arbitrary real generator heights and nonproperness are
allowed here, provided the actual points in question equal
those displayed rational values. At that fixed outer block,
choose one integral index vector for each attained actual
point, and let their affine span have dimension \(\ell\le r\).
Use \(\ell+1\) of those actual points as an affine basis.
The associated \(\ell\) integer difference vectors have
a nonzero \(\ell\times\ell\) minor \(\Delta\), of height
at most \(r!M^{Cr}\). Cramer's rule shows that every index
vector in the occupied span is an affine combination of
these basis indices with coefficients in
\(\Delta^{-1}\mathbb Z\). The same combinations hold for the
actual rational values by linearity of the carrier map.
Therefore their denominators all divide a common nonzero
integer \(Q\) of size at most
\[
        |\Delta|\prod_{\ell+1\text{ basis points}}B_i
               \le r!\,M^{(C+2)r+2}.
\]
No generator-size assumption or continuous approximation
has been used. The empty and one-point cases are immediate.

For \(r=O(\log\log M)\) the classical divisor maximum bound
gives \(\tau(Q)\le M^{O_C((r+1)/\log\log M)}\).
Thus the total capture by such an outer-adaptive carrier
is at most
\[
              O_\eta\!\left(
                 n^4 M^{6\rho+\eta+
                         O_C((r+1)/\log\log M)}\right).
\]
Fix the outer block in \(n^4\) ways to know \(d\), enumerate
only the divisors of the one common denominator, and use the
fixed \((d,B)\) lift bound. This is power-small on the record
for \(r=o(\log\log M)\) (and a sufficiently small fixed
multiple of it, after choosing \(\rho,\eta\)).
For a list of carriers the bound multiplies by the list size.
The polynomial side-length condition is real; arbitrarily
large index determinants are not covered. This obstruction
extends the old polynomial-height common-denominator test
to carriers of growing rank without preselected denominator
bounds on their generators.

## 4. Why a same-level root cycle does not yield the codebook

The [simple-cycle transfer](quantitative-disjoint-cycle-transfer.md)
gives a large collection of actual root-shared cycles after degree
regularization. The pair law on a cycle is different from the
independent law in §1. One cannot remove the globally small
fraction of conflicting edge pairs and say most of the cycles
remain. For a purely combinatorial model, take \(n/D\) disjoint
copies of \(K_{D,D}\) with \(n\) vertices on each part. Its edge
set has \(nD\) elements. Mark all pairs of edges within one
component as conflicting. The bad-pair fraction is \(D/n\),
which tends to zero as a power for \(D=n^\gamma\), \(0<\gamma<1\).
Every cycle nonetheless lies in one component and has all
of its pairs conflicting. This is a finite graph model, not
a claim that cubic score fibres realize these components.
Quantitatively at maximum degree \(O(D)\), a given pair of
disjoint edges has at most \(O_k(D^{2k-4})\) completions to a
\(2k\)-cycle: prescribe the two paths joining the fixed edges
and their endpoints. For adjacent fixed edges the bound is
\(O_k(D^{2k-3})\). Thus feeding only a global bad-pair budget
\(\epsilon_d(nD)^2\) into this estimate would require
\(\epsilon_d\ll(D/n)^2\) already for disjoint pairs, to be
negligible against the standard \(D^{2k}\) cycle lower bound.
The outer-gcd power gain is not that strong at all
fifth-threshold heavy levels.

There is a separate *exact algebraic* barrier to an automatic
relation even before counting. In the fixed depressed cubic
\(P(x)=x^3+k_0x\), prescribe a finite bipartite viewer graph
with root coordinates \(x_i,y_j\) and exact level \(d\).
At each edge give its own two complementary roots; the
consecutive blocks may share only the prescribed viewers.
Put \(u=x_i-y_j\) at this edge and let \(v\) be the independent
companion length. After prescribing the companion's scalar
score \(d-(P(x_i)-P(y_j))\), its center square is determined
rationally by \(v\). The actual quotient on this one
score curve is
\[
   \Gamma=
   \frac{4d-u^3-4k_0u}{3uv}
                     -\frac{v^2+4k_0}{3u}.
\]
This is a nonconstant rational function of the independent
variable \(v\). Over the algebraic closure, with viewers and
\(d\) fixed generically, the partner-center equations are
separate finite covers of the independent \(v\)-lines.
Consequently the quotients of the different edges are
algebraically independent over the field of the viewers and
\(d\): the map of each free edge coordinate to its quotient
is dominant and comparisons across edges have no additional
formal equation. This addresses specifically a proposed formal
short algebraic/linear codebook inferred only from the
shared-root equalities in a finite cycle. It says nothing
against a genuinely arithmetic condition from many actual
integer lifts.

## 5. A bare score-tensor countermodel (not cubic)

The distinction is material even with actual integer roots.
Take \(n\) prime, \(M=n^2\), and artificial integer scores
\(b_i=i+n^5[i^2]_n\), \(0\le i<n\), where brackets denote
least nonnegative residue. They are Sidon: equality of two
pair sums fixes the sum of indices as integers (no carry)
and the sum of their squares modulo \(n\); this fixes the
unordered pair over the prime field. Therefore each nonzero
oriented difference has one lift. Their signed fourfold
sumset has size \(O(n^2)\), by its two digits, and the
actual block tensor using these scores has
\(\sum_d R_d^2\gg n^6\) by Cauchy, with \(\max R_d\ll n^2\).
Deleting within-block repeats costs only \(O(n^5)\).
A representative same-score slice has \(R_d\gg n^2\).

Assign these scores to \(n\) uniformly sampled, distinct
integer roots in \([M/2,M]\), with a random assignment of
their indices. With probability \(1-o(1)\), simultaneously
for every integer \(g\le M\), every individual residue
class has \(O(n/g+\log M)\) actual roots; use the
hypergeometric upper tail and a union bound over \(O(M^2)\)
classes. Also every exact nonzero ordinary difference
has \(O(\log M)\) lifts. For this last assertion, the
full shift graph at a given nonzero gap has maximum degree
two; \(t\) selected edges produce a matching of size
at least \(t/3\). A union bound over \(k\)-edge matchings
gives \(O(C^k/k!)\) at \(k=\lceil t/3\rceil\), since
each matching prescribes \(2k\) distinct selected roots
and \(n^2\asymp M\). Then sum over the \(O(M)\) shifts.

At any representative artificial score \(d\), for any outer
block and any nonzero polynomial-height integer assigned to
it, the inner blocks whose first gap has gcd at least \(G\)
with that integer number at most
\[
                 O_\eta(M^\eta(n^2/G+n\log M)).
\]
Indeed only its divisor-many moduli need be considered and
each pair within one such modulus has a unique companion
at the prescribed score. This is the same qualitative
outer-adaptive power sparsity for these bare score fibres.
Furthermore the within-block long-gap and small gcd
conditions used for primitive center denominators hold on
representative mass for suitable samples. For each fixed
four-distinct index block, the probability that its two
gaps, or one gap and the other's ordinary center, share a
divisor \(\ge G\) is \(O(\sum_{g\ge G}g^{-2})\):
four root positions are distinct draws, and each of the two
linear forms concerns its own distinct pair. A short gap
\(\le M^{1-\rho}\) occurs with probability \(O(M^{-\rho})\).
The score weights of the index blocks are independent of
the random root assignment, so both probabilistic bounds
transfer to weighted total mass by integration and Markov.
This is only an obstruction to a black-box inference from
the score tensor, codegrees, and such primitive gcd
conditions. The artificial assignment generally fails even
the divisibility \(u\mid V\) of a real integral chord,
and does **not** satisfy the cubic score/center identity.

For a complementary noncubic model, use the same random
root pool with score \(F(x)=x\) itself. Then
\(T\gg n^6\) by the \(O(M)\) range of fourfold scores,
and \(u\mid V\) now holds because \(V=u\).
The uniform \(O(\log M)\) difference lift and residue
occupancy above still give outer-label gcd sparsity on
representative levels, with one additional logarithmic
factor for companion lifts. The usual within-block large-gcd
conditions also have power-small expected weighted mass:
for any distinct-index eight-tuple and large \(g\),
the two specified inner congruences occur with probability
\(O(g^{-2})\), and after the other seven roots are exposed
the scalar equality prescribes the remaining outer root,
at additional conditional probability \(O(M^{-1})\).
Summing the fixed tuples and \(g\ge G\) gives \(O(n^6/G)\).
Repeated-index families contribute \(O(n^5\log M)\)
by the companion lift bound. But here **all whole ordinary
defects are zero**. The two models isolate different missing
hypotheses; neither is a cubic counterexample or an
obstruction to a new arithmetic mean on real cubic fibres.

