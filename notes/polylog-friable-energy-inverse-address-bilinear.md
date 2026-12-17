# Average inverse addresses and a signed reciprocal bilinear bound

17 December 2026 UTC. **An unconditional signed factorized receiver,
not a bound for the full marked trace.** Freeze the original prime
cutoff and write all polynomial-scale exponents relative to the same
macroscopic T. Subpower losses are denoted by X^o(1), including
integer divisor counts. Use the ordinary smooth count up to V,
namely V^(1/3) X^o(1), uniformly at fixed polynomial heights.

## 1. Exceptional inverse-difference addresses

Let q~T^omega be ordinary and d0~T^delta smooth, with (q,d0)=1
and m=q d0~T^r, r=omega+delta. Either factor may be identically 1.
Fix dyadic smooth rooted stocks x~T^a1, y~T^a2,
and a=a1+a2. For a tag (q,d0) call it bad if for some unit
coefficients alpha,beta modulo m and some b modulo m there are
more than T^((a-r)/3-c) **primitive** pairs (x,y), both units
modulo m, with
```
alpha/x + beta/y = b  (mod m).                            (1)
```
In particular beta may be -1; the right-hand address need not be
a unit. Fix only one adverse choice of alpha,beta,b per bad tag.

Choose s1,s2>0 with s1+s2=r+t and s_i<a_i, s_i<r.
Use cofactor heights H_i=T^s_i and greedy mark heights
L_i=T^(a_i-s_i). In particular H1 H2=T^(r+t) and
L1 L2=T^(a-r-t). Assume t>3c. For prime m assume
L1 L2 < m with a fixed exponent margin. For general composite m
use the stronger L1 L2 H1 < m with a fixed exponent margin
(or interchange the two shores).

There are at most (L1 L2)^(1/3) X^o(1) actual smooth mark
pairs. After marking a book (x,y)=(l1 u,l2 v), the normalized
cofactors u,v are still primitive and both units. For a fixed
pair of marks, consider its points (1/u,1/v) in the rational plane.
A vertical or horizontal line contains at most one point in
the same address: fixing one cofactor fixes the other modulo m by
(1), and the latter has height O(H_i)<m. Any other line determined
by two such points has an equation A/u+B/v=C with nonzero
integer A,B of polynomial height. Since (u,v)=1, multiplication
by uv gives u|A and v|B. Hence that line has only X^o(1)
genuine points. This is the important difference from additive
addresses, where a rich literal affine row can stay collinear.

A bad tag therefore supplies at least
```
T^((a-r+2t)/3-3c) X^(-o(1))                               (2)
```
ordered noncollinear triples in equal-mark pairs: discard mark
classes of only X^o(1) points, losing a negligible fraction by
t/3>c, and use the cubic power mean on the others. At fixed
marks the three points are on a common affine line modulo m by
(1). Clearing their unit denominators, m divides the nonzero
integer numerator of the reciprocal determinant, a number of
polynomial height. Thus each actual cofactor triple has only
X^o(1) possible moduli and associated divisor tags.

The marks can also be recovered from the literal congruence.
Subtract (1) at two different cofactor points. Both coordinates
change, because H_i<m and fixed marks give a bijection of one
residue coordinate with the other. After multiplying by l1 l2,
alpha and beta remain units. The two inverse differences
have the same gcd g with m. Divide their congruence by g to
recover l1/l2 modulo m/g. For prime m, g=1. Otherwise,
g<=|u1-u2|=O(H1); the assumed product-height margin implies
that two candidate reduced rational mark ratios congruent
modulo m/g have crossed difference of absolute value <m/g
and so are equal. The original book is primitive, hence so are
its two marks, making the marks unique.

All cofactor triples together number at most
(H1 H2) X^o(1). Comparing with (2) proves
```
#bad << T^(r-(a-r-t)/3+3c) X^o(1).                        (3)
```
No strict energy envelope is used in (3).

### One joint trace application

Use the rough carrier q|k and genuine d0|d of
[average AP supplier, §2](polylog-friable-energy-average-ap-supplier.md#2-removal-from-the-medium-source-trace).
In that section's notation take delta=.04, r=omega+.04,
a1=a2=r-.01, t=.007, c=.002, s1=.018, s2=r-.011.
The composite mark recovery margin is .009. Against the actual
tag menu T^(omega+delta/3), (3) saves
```
s_bad=(a-r-t)/3 - 2 delta/3 - 3c
     = (omega-.085)/3 >= .051666... .
```
This exceeds max(g_nu,0) by >.0073 on .62<=nu<=.76 and
.24<=omega<=1-nu. Thus the original trace-menu Cauchy argument
discards all such bad joint tags. This gives a power saving for
each real unit inverse-difference address of the retained
cofactor banks, with neither a low literal row assumption
nor a loss from separate prime-coordinate menus.

## 2. Additive energy of inverses at a good auxiliary prime

Take an independent ordinary prime m~T^r with r=.400, and
a smooth stock of height U=T^v, v=.399. Initially take u~U;
logarithmic enlargements can be split in dyads. All u are units,
and inversion is injective since u<m with a fixed margin.
Let R(b) be the number of ordered pairs of those inverses with
difference b modulo m. We obtain, outside a fixed-power sparse
set of primes in the full dyad,
```
sum_b R(b)^2 << T^.3663 X^o(1).                           (4)
```

For b!=0 split the true gcd g of the original u's into dyads of
exponents s. For 0<=s<=.11 use (3) for the primitive reduced
pair at heights exponent v-s. The inverse-difference address
is multiplied by g; the prime m remains coprime to it. Use
```
a=2(v-s), eps=.0008,
c(s)=(a-r)/12-eps, t(s)=3c(s)+.001,
s1=s2=(r+t(s))/2.
```
These parameters have uniform positive margins: c(s)>=.014033,
t(s)>3c(s) by .001, s_i<(v-s) and s_i<r, and the mark
product exponent is <r. This is the PRIME recovery case of
(3), so there is no H1 multiplier on the mark product. In
each dyad (3) discards at most T^(r-(4eps-.001/3)) X^o(1)
primes, a saving >.0028; union over genuine logarithmically
many gcd dyads and bounded cofactor subdyads still leaves
almost every ordinary prime. Values u/g over g in one dyad
lie in bounded-factor comparable dyads, and the exceptional
bound allows one worst address for each. Summing the reduced
primitive cap over the genuine smooth gcds gives
```
max_{b!=0} R_small(b)
 << T^{max_s[s/3+(2(v-s)-r)/3-c(s)]} X^o(1)
  = T^((2v-r)/4+eps) X^o(1)=T^.1003 X^o(1).
```
Multiplying by its total mass at most T^(2v/3) X^o(1)
bounds the small-gcd squared norm by T^.3663 X^o(1).
For true smooth gcd g>T^.11, Rankin shows the total pair
count is <= T^(2v/3-.11/3) X^o(1); the universal per-address
maximum is at most the stock size because inverse positions
are injective. Its squared norm is at most
T^(v-.11/3) X^o(1), which is smaller than .3663.
Finally b=0 contributes only the real diagonal squared of
exponent at most 2v/3. The two gcd sectors are combined by
the elementary square inequality. This proves (4); arbitrary
bounded coefficients are dominated by these positive
unweighted expansions.

## 3. Actual reciprocal bilinear saving, including the quadratic retune

Let q run over any subset of a dyad Q=T^omega, where
.24<=omega<=.38, q<m, and let u be the smooth factor stock
of height U=T^.399. Inverses in this section are modulo the
same *good prime* m from §2. For arbitrary separated
bounded coefficient weights w_q,w_u and any unit B, one has
```
|sum_{q,u} w_q w_u e_m(B/(q u))|
   << T^(omega+v/3-.0014) X^o(1).                         (5)
```
Indeed the q inverse positions are distinct. Apply Holder
with exponent four to the u sum over these positions, complete
the fourth moment over the field, and use (4). The exponent
is at most (3omega+r+.3663)/4. Its saving over omega+v/3
is at least (.24+4v/3-r-.3663)/4=.001425. This is below the
plain bilinear Cauchy threshold omega+v/3>r in the lower
ordinary range. The same conclusion holds for a logarithmic
number of adjacent factor dyads with uniform fixed margins.

There is also a simpler quadratic alternative. Let B be a
unit, and consider
```
sum_{q,u} w_q w_u e_m(A/(q u)^2 + B/(q u)).               (6)
```
If A=0 modulo m, use (5). Otherwise the fourth moment in
v0=q^(-1) over the whole field expands into quadratic sums
with coefficients A Delta2, B Delta1, where Delta_i is a signed
sum of four i-th powers of u inverses. If Delta1=Delta2=0,
the two unordered pairs coincide: their sum and product agree
in the odd prime field. This gives at most O(N^2) tuples for
N=|U|. If Delta2=0 but Delta1!=0, the complete sum vanishes.
The remaining complete sums have absolute value sqrt(m).
Thus the completed moment is at most
```
O(m N^2 + sqrt(m) N^4).
```
With N<=T^(v/3) X^o(1) its exponent is at most
max(r+2v/3,r/2+4v/3)=.732. Holder saves at least .01
in this case, uniformly in A and the unit B.

## 4. Exact interface and what is still missing

In the full ordinary interval score stock with true t=dj,
reindex the primitive auxiliary numerator c modulo the same
prime m as c=b/(qt)^2 (all factors are units). The exact
individual phase is
```
e_m(b(h-qt)/(qt)^2)
 = e_m(b h/(qt)^2 - b/(qt)).
```
For a fixed literal root difference h and unit b, factor the
actual smooth d in [D,2D] as D1 u. Define D1 to be the shortest
prefix of its prime factors (with multiplicity, in increasing order)
whose product reaches D/(yU). Then U<=u<=2yU. This rule depends
only on d, not q; for fixed D1 the allowable u form a fixed stock.
For each fixed D1,j the score phase is (6), with the unit
linear coefficient -b/(D1 j). This works even when m divides
h, by the linear part. Restoring the genuine D1 menu and j
inventory costs their actual sizes, so the full score sum
has a fixed saving over Q D^(1/3) J^(1/2), uniformly in
the actual h and primitive b. Restricted separated weights
or factorization choices only change the bounded weights in
(5)-(6). A fixed real score window can also be inserted
without changing this full-stock saving: smooth its integer
boundary at polynomially sub-unit precision and use a
Mellin Fourier expansion of L^1 norm O(log T), with weights
q^{i tau} and u^{i tau} in the two lanes. This does not
replace the full-stock estimate by a bound proportional
to the population of a short window.

The reindexing is exact in the primitive kernel, and the
false-budget treatment of the actual window carrier remains
separate. In particular, an absolute sum of this estimate
against all root differences is still much too large for
the desired trace. A coupling-sensitive signed norm or
additional real window-density gain is missing. Neither (5)
nor (6) alone claims a bound for the original fourth energy.

[Finite replay](../experiments/polylog_friable_inverse_address_bilinear.py)
checks the local cofactor determinant and mark recovery, lattice
exponents, inverse-difference gcd splitting, exact quadratic
complete-sum cases, and primitive numerator reindexing.

## 5. Independent prime average: stronger linear saving

If m is independently averaged over the full prime dyad at M=T^r,
the fixed u stock (with N elements) has mean inverse additive energy
O(X^o(1)(N^2+N^4/M)). Each nonzero rational numerator in a
reciprocal-sum equality has polynomial height and thus only O(1)
dyadic prime divisors. The exact rational equalities number
N^2 X^o(1): fixing the first sum A/B in lowest terms, the second
pair obeys (A u3-B)(A u4-B)=B^2, hence is divisor-many.
This does not require excluding exceptional primes.

Holder in the distinct inverse q positions and Jensen over the
full prime dyad now bound the mean absolute linear bilinear sum by
Q^(3/4) [M(N^2+N^4/M)]^(1/4) X^o(1), uniformly in the unit
linear coefficient and bounded separated weights. With r=.400,
v=.399 and omega>=.24, the energy upper exponent is 2v/3, giving
saving (omega+2v/3-r)/4 >= .0265. This is an independent mean
estimate, not uniform at an arithmetic modulus selected by a book.
The composite criterion and the pointwise good-prime statement
above remain unchanged.

### Independent primitive-numerator mean (quadratic)

The same .0265 gain holds at every fixed prime m for which h is
a unit, if one averages over the independently uniform primitive
numerator b of §4. Assume the u weights are fixed in b; the q
weights may vary arbitrarily in b subject to the same pointwise
bound. Complete the fourth moment in z=q^(-1) and then average
over b!=0. A tuple contributes the mean of
e_m(b(A0 z^2 Delta2+B0 z Delta1)), with A0,B0 both units. For
Delta1=Delta2=0 the completed contribution is m, and there are
O(N^2) such ordered tuples. Otherwise the polynomial in z is
nonzero and has at most two roots; summing over z the average
over b!=0 gives absolute value O(1), since that average is 1 at
a root and -1/(m-1) everywhere else. Thus the averaged
completed moment is O(m N^2+N^4). Holder and Jensen give the
same .0265 saving as above, now without independently averaging m.

For a fixed nonzero literal h of polynomial size, the branch
m|h has O(1) primes in the dyad. If m is independently averaged,
its trivial contribution is only QN X^o(1)/M, using the
prime-number-theorem dyad count; the branch does not erode the
gain. At a fixed m dividing h the quadratic argument does not
apply, but the good-prime linear estimate of §3 still applies.
For literal h=0, the independent prime mean above still gives
the .0265 gain for this linear phase; there is no claim that
h=0 is supported on few primes.
