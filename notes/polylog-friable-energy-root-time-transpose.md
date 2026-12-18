# A whole-weight root–time transpose and the private-modulus obstruction

18 December 2026 UTC. **Exact identities and a limitation of
the residue-only route, not the S01 upper bound.** This keeps the
actual nonzero color on both marked and both background rows.
A repeated cell with the same literal color and offset does force a
common additional spatial difference; separate one-shore margins do
not. The shared difference recovers the original labels, but its
genuine mixed energy is still too large with the available bounds.

## 1. The true weighted row and its transpose

For finite integer sets \(P,Q\), write \(r_{P,Q}(b)=\#\{(x,y)\in
P\times Q:x-y=b\}\) and \(r_P=r_{P,P}\). Put
\(P_s=\{x\in P:x-s\in P\}\), using signed \(s\). Use physical marked
stocks \(A_C,A_D\) contained in the multiples of \(C,D\), and a
genuine unmarked stock \(B\). In the original comparison the times
are nonzero and \(CD\mid h\). Background rows may be restricted or
selected depending on the original color; whenever this couples the
two shores, use the full \(B\) only as a positive enlargement, not
as an equality for the selected records.

At fixed \(h,t\ne0\) put
\[
 P_{C;h,t}(u)=r_{(A_C)_h,B_t}(u), \qquad
 n_h(b)=r_{(A_C)_h,(A_D)_h}(b).
\]
Then
\[
 \sum_b n_h(b)r_{B_t}(b)=\sum_u P_{C;h,t}(u)P_{D;h,t}(u).       \tag{1}
\]
The four physical starts are \(X,Y,W,V\), with
\(b=X-Y=W-V\) if and only if \(u=X-W=Y-V\). Their four late endpoints
are all present. The late cross-offset is \(u-h+t\), not an independently
chosen congruence. With one background time layer omitted and
\(h\ne0\) summed without further time restrictions, the left side becomes
\(\sum_b(n_0(b))_2r_B(b)\), where \(n_0\) is the ordinary marked
difference count and \((k)_2=k(k-1)\). With two background layers
and both nonzero times summed without additional restrictions it is
\(\sum_b(n_0(b))_2(r_B(b))_2\). Neither is the original singly
weighted count \(\sum_b n_0(b)r_B(b)\); a rich-row lift must be
proved or normalized in the original law.

The unrestricted off-diagonal one-shore margin is
\[
 \sum_{h,t\ne0,u}(P_{C;h,t}(u))_2
   =\sum_{q\ne0}(r_{A_C}(q))_2(r_B(q))_2 .                    \tag{2}
\]
Two list entries have \(q=X_2-X_1=W_2-W_1\ne0\).
In each of the two stocks the first and late anchor are ordered
distinct starts of true \(q\)-pairs. Conversely these two ordered
pairs of starts recover \(h,t,u\). Equation (2) does not synchronize
the nonzero \(q\) between the two different shores in Cauchy–Schwarz.
In an upper in which one label is absent from its shore's receiver,
the opposite label has divisor-many possibilities once the actual
nonzero \(h\) has been exposed. In (2) the same is true of \(C\)
after the actual nonzero \(q\) has been exposed. This divisor count
cannot be used on the point diagonal.

## 2. Keeping both color and offset does synchronize the repeat

Let \(M_{h,t}(b,u)\) count those \(X,Y,W,V\) in
\((A_C)_h,(A_D)_h,B_t,B_t\) with the stated \(b,u\).
There is an exact stronger transpose,
\[
 \sum_u(M_{h,t}(b,u))_2
 =\sum_{q\ne0}r_{((A_C)_h)_q,\;((A_D)_h)_q}(b)
                         r_{(B_t)_q}(b).                   \tag{3}
\]
Indeed, two records at the same \(b,u\) have the **same** nonzero
increment in all four roots. Reverse the sign when using \(P_q\)
as defined above, or take the second record as the retained starts.
Conversely each valid four-start record on the right determines the
two original records. Color \(b=0\) can be removed on both sides.
This is a mixed correlation, not a product of four cardinalities.

In (3), \(CD\mid q\) for coprime actual native labels, independent
of the already required \(CD\mid h\). In an aggregate one can fix
the nonzero \(q\) and recover both labels divisor-many, then discard
the residual \(h\) condition only in the upper. Commuting the two
real translations in each stock and summing all nonzero \(h,t\)
gives
\[
 \sum_{h,t,b,u}(M_{h,t}(b,u))_2
 \ \le\sum_{q\ne0}\sum_b
  \big(r_{(A_C)_q,(A_D)_q}(b)\big)_2
  \big(r_{B_q}(b)\big)_2 ,                                 \tag{4}
\]
with equality for the full, unmasked nonzero-time sum. The condition
on a subset of colors depending on \(h,t\) must not be put back
independently after reordering.

For example, with the extremal-height envelope on the genuine
marked stocks, \(\sum_b r_{A_C,A_D}(b)^2\le
\mathcal E(CD)^{-\beta/2}\) by Fourier Cauchy and scaling. For fixed
\(q,C,D\) the summand over \(b\) in (4) is therefore at most
\(r_B(q)^2\mathcal E(CD)^{-\beta/2}\). Using the actual \(q\)
to sum the labels and \(\sum_q r_B(q)^2\le\mathcal E\) gives a
whole-square bound \(\mathcal E^2 T^{-\beta v/2+o(1)}\) on a
box \(CD=T^{v+o(1)}\). Even at the symmetric limiting parameters
\(\beta=3/4,\ v=1/4\), the exponent of this bound at
\(\mathcal E=T^{3/4+o(1)}\) is \(45/32\), not within reach of the
double-lift scale \(T^{5/6}\) by itself. Moreover singleton cells
do not enter (3). Thus genuine synchronization solves the
divisor enumeration only for this repeat moment. It does not
pay the whole original positive mass or imply a small true
menu of offsets.

## 3. Which prime factors a true row actually exposes

At fixed \(b,t\), the four actual background roots are
\[
  W,\quad W-b,\quad W-t,\quad W-t-b .
\]
Assume \(J=bt(b-t)(b+t)\ne0\). Every prime power common to at least
two of the four roots divides \(J\), because it divides their
nonzero difference. The least common multiple \(L\) of the six
pair gcds therefore divides \(J\). For a fixed candidate \(L\),
at each maximal prime power choose a pair on which it is common.
This specifies a residue of \(W\); the CRT leaves at most
\(6^{\omega(L)}\) classes modulo \(L\). Since \(J=O(T^4)\),
all choices of \(L\) and all their classes together cost \(T^{o(1)}\).
The **actual** smooth progression bound gives at most
\[
      T^{o(1)}(1+T^{1-\lambda})^{1/3}
\]
background starts in this projection with \(L\ge T^\lambda\).
This is an absolute row bound on genuine shared factors, not a
global saving for private factors, and not a claim all CRT classes
have any smooth start. The case \(J=0\) is not included.

By contrast, a factor private to just one background root is not
forced into any fixed nonzero polynomial of the exposed \(b,t\)
by these congruences alone. For a large prime \(p\) not dividing the
content of a proposed polynomial \(F(b,t)\), its zero set modulo
\(p\) and the four lines \(J=0\) contain \(O_F(p)\) pairs in
\(\mathbb F_p^2\). Choose a point outside both and set \(W\equiv0\)
modulo \(p\); \(W\) is then the only divisible root, and \(F\) is
nonzero modulo \(p\). This proves a limitation of the residue
identities; it does **not** assert such a configuration in the
complete smooth alphabet. Treating \(h\) as a further exposed
parameter just uses the same zero-count argument in three variables.

The actual two-shore determinants also distinguish the two claims:
\(XV-YW=-bu\); for the late starts the determinant is
\(-b(u-h+t)\). Any common divisor of \(u,u-h+t\) divides \(h-t\),
but native factors of \(W,W-t\) do not in general divide either
offset. For the bare address \(L_X=hW-tX\), the identities
\[
 L_X+tX=hW,\qquad L_X+t(X-h)=h(W-t)
\]
do recover even the private factors once \(L_X\) is fixed (and
similarly on the other shore). If \(b,h,t\) are fixed then
\(L_Y=L_X-(h-t)b\). This still exposes a free genuine address:
counting every \(L_X\) is equivalent to counting \(W\) since
\(h\ne0\). The [bare-address inverse](polylog-friable-energy-secondary-marks.md)
applies to an independently small actual menu; the identity alone
does not supply one.

## 4. Connection to the Chebyshev partial sieve

[Harper–Matthiesen–Shparlinski, arXiv:2612.05935v1,
Lem. 2.4 and §3.3](https://arxiv.org/html/2612.05935v1#S3.SS3)
compares the prime valuation of a single solved-for residual
\(n_1+n_2-n_3\) with that of a visible input. Fixing \(n_1,n_2\) then
fixes the latter valuations at all tested primes; after division
by their exact prime powers the remaining smooth input belongs
to a unit class modulo the genuine squarefree product \(q\).
The method does not need or assert independence of the tested
prime residues. In our regime, at \(q=T^a\), fixed \(a>0\), the
point bound from Lem. 2.4 is
\(\Psi(T,y)q^{-1/3+o(1)}\): the \(q^{-1}\) is offset by
\(q^{\log(2\log q)/\log y}=q^{2/3+o(1)}\).
A complete smooth modulus menu at that scale has
\(T^{a/3+o(1)}\) members even when squarefree and drawn from
primes near \(y\) (choose about \(a\log T/\log y\) of them).
Thus this point bound times the full menu alone does not
give a fixed power. Sharing a free variable and applying CRT
to two coprime private tests still saves only the same
\(1/3\)-power of the product in the AP cap, balancing the two
menus. Recovering the shared factors from \(J\) is valid; recovering
both independent private menus before exposing a free actual
address has not been proved.

The paper's high moment makes a genuine aggregate improvement
\(\exp(-c\log T/\log\log T)\) over the cubic count. It is not a
fixed power and does not pay the original positive receiver.
A further useful input would be a weighted joint congruence
estimate on the private, complete-smooth support, or a forced
compression of its actual free address. Neither follows from
the margin (2), the repeat identity (3), or the single-residue
point bound.

[Finite exact replay](../experiments/polylog_friable_root_time.mjs)
checks both transposes, the synchronized repeat (including
nonzero-color restriction), and the shared/private modulus
distinction on actual integer rows.


## Appendix. A geometric-only global bound is not enough

There is a literal integer model with the \(1/3\) AP bound at
every progression, small nonzero difference and sum rows, and the
correct power of the stock at every polynomial subheight, but
energy greater than \(H^{3/4}\) at those heights. Unlike the older
[sieve counterfeit](polylog-friable-energy-sieve-barrier.md), this
models a fixed-power **uniform row cap** and an entire subheight
profile. It does not claim the older model's ordinary sieve or
gcd properties.

Choose a large fixed prime base \(P\) and
\(m=\lfloor P^{5/12}\rfloor\) so that
\(\alpha=\log_P m>1/3\) and
\(\gamma=\log_P(2m-1)<1/2\). Let \(X=P^n\), and retain each
positive base-\(P\) integer \(x<X\) with all \(n\) digits in
\(\{0,\ldots,m-1\}\), independently with probability
\(x^{-\delta}\), where \(\delta=\alpha-1/3>0\).
The unthinned digit stock up to \(H\) has size
\(O_P(H^\alpha)\) and, for \(H\) large, size \(\gg_P H^\alpha\),
by the neighboring complete base powers. The independent
retention gives, uniformly for \(X^c\le H\le X\) with any
fixed \(c>0\), size \(H^{1/3+o(1)}\). For the upper expectation
split into dyadic numerical intervals; for the lower take a
complete smaller base power and retain each point with probability
at least \(H^{-\delta}\). Apply the Chernoff bound simultaneously
at the integer heights.

For a slice of an arithmetic progression with \(J'\) consecutive
indices, the unthinned occupancy is \(O_P((J')^\alpha)\).
Remove the fixed initial digits corresponding to the valuation of
the step at the prime \(P\), leaving a \(P\)-unit step. Its first
\(J'\) outputs are distinct modulo \(P^k\) for
\(k=\lceil\log_P J'\rceil\). At most \(m^k\) allowed digit words
can occur as those residues, also if fewer than \(k\) physical
digits remain. A one-point progression is trivial. In a dyadic
height slice of size \(H'\), \(J'=O(H')\), so the expected
retained occupancy is \(O_P((J')^{1/3})\). Summing over the
height slices shows every progression of \(J\) indices in
\([1,X]\) has expected occupancy \(O_P(J^{1/3}\log X)\).
Chernoff and a union bound over at most polynomially many
progression intersections give \(J^{1/3}X^{o(1)}\) simultaneously.
The same follows for progressions extending outside the box by
intersecting first; no bound is based on the numerical diameter
rather than the number of indices.

For a fixed nonzero gap or fixed sum, ignore its at most one
possible self-pair. The graph of the other eligible pairs has
maximum degree at most two, and splits into at most three
matchings. Inside a matching the retention events are independent.
For endpoint height slices \(H_1\le H_2\le H\), the expected
count is
\(O_P(H_1^{\alpha-\delta}H_2^{-\delta})
=O_P(H^{1/3-\delta})\):
one endpoint fixes the other. Apply Chernoff on each matching and
sum the logarithmically many slices; a union bound over gaps,
sums and heights gives \(r(b)\ll H^{1/3-\delta}X^{o(1)}\) for
every nonzero gap, and the same bound for every sum (including
the possible self-pair). For the upper concentration assertions one
can use a constant times the indicated expectation bound plus
\((\log X)^2\) as threshold, giving failure exponentially small
in \((\log X)^2\) for each test.

Nevertheless all sums up to subheight \(H\) come from at most
\(O_P(H^\gamma)\) no-carry digit words. Cauchy gives
\(E(A\cap[1,H])\ge H^{4/3-\gamma-o(1)}>H^{3/4}\) on those
same polynomial heights. This shows why a true global upper
cannot follow from just a geometric AP cap, a small maximum
nonzero row, and subheight stock sizes. These are not smooth
numbers: in particular there is no corresponding multiplicative
identity for division by a native mark. The genuine smooth
arithmetic in (3)–(4) is not contradicted.
