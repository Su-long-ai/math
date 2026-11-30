# Mixed power classes and common Eisenstein conductors of two true folds

Two more true folded fourth subcounts do not require the individual
corrected center scores to have the same power class. A **mixed product**
of two complementary actual scores has a divisor-thin fixed-score/class
fibre, even when neither factor's own class is specified. Separately, a
large common primitive conductor gives a lattice cut that is independent
of every power-class comparison. The general unequal-class fourth
problem remains open.

Keep the [true folded data](true-rectangle-diagonal-center-norm-and-gcd.md)
for an actual ordered square in a named bank \((p,q,i,j)\):
\[
 A=a+d,\quad B=b+c,\quad w=A-B\ne0,\quad s=d-a,\quad t=b-c,
 \quad 4D=C+N,\quad
 C=\Phi_k(A)-\Phi_k(B),\quad N=3As^2-3Bt^2\ne0,
 \quad \Phi_k(x)=x^3+4kx .
\]
The comparable band sizes are \(P,Q\), and \(pq\mid w\). Native distinct
\(q\)-derivative rows mean \(q\nmid AB\); no such assertion is needed at
\(p\). The real common score \(D\ne0\) is fixed in every completion
below. We use the already proved divisor-size completion after fixing
\((D,N)\), including \(C=0\), and also after fixing \((D,A,B)\) on this
actual nonzero-\(N\) sector. All original matches and endpoint membership
may be kept; dropping some membership restrictions only enlarges the
nonnegative count. The raw budget of a whole first square across all
banks is \(O(M^\eta n^4/(P Q))\), from \(O(P^3Q)\) banks with true
chord cap \(W\ll M^\eta n^2/(P^2Q)\).

## 1. A mixed power class determines the two complementary scores

Let \(m\ge2\) be fixed. At a fixed actual score \(D\ne0\), choose a
bounded collection of arithmetic affine labels
\[
        L_j=a_j C+4b_jD,\qquad a_j\ne0 ,
\]
with integer coefficients of polynomial height and pairwise nonzero
determinants \(a_i b_j-a_j b_i\). Let the arithmetic rational tag be
\[
                  R(C)=\prod_j L_j^{e_j} ,
\]
where the integer exponents are fixed (negative powers are allowed), and
at least two of the exponents are units modulo \(m\). Labels equal to
zero are handled separately: each sets \(C\) to one known exact value,
and therefore admits at most \(M^\eta\) true folds at the fixed \(D\).

**Claim.** One specified rational \(m\)-power class of the nonzero
\(R(C)\) admits only \(O(M^\eta)\) genuine folds. This is uniform in
the coefficients of the affine labels. Constants can depend on their
fixed number, \(m\), and the polynomial height exponent. In particular
a prescribed rational \(m\)-power class of \(CN\) is divisor-thin,
not merely of the order \((M/(P Q))^{1/m}\).

Indeed, the nonzero polynomial-height conductor
\[
          E=4D\prod_{i<j}(a_i b_j-a_j b_i)
\]
contains every prime dividing two distinct labels, by taking their
integer linear combination. Write the known class of \(R\) by its
prime exponents reduced to \(0,\dots,m-1\), and either keep or ignore the
sign of each actual label at a cost at most \(2^{\#j}\). Outside the
prime support of \(E\), at most one \(L_j\) contributes a valuation at
any prime. Outside the class support as well, two chosen unit-exponent
labels therefore have both their valuations zero modulo \(m\).
At primes in the class support, there are only boundedly many
assignments to labels; once the prime is assigned to a unit-exponent
label its individual remainder is uniquely determined. Primes in
\(E\) have at most \(m^2\) possible remainders on the two chosen labels,
without requiring any coprimality there. At fixed class all this gives
\(M^{o(1)}\) pairs of signed individual \(m\)-free cores
\((d_i,d_j)\). The actual class, being obtained from polynomial-height
labels through a bounded product of fixed powers, has polynomial
height even when exponents are negative.

For one such pair, the true affine relation is the exact binomial norm
\[
           a_j d_i x^m-a_i d_j y^m
                     = 4D(a_j b_i-a_i b_j)\ne0.
\]
For \(m=2\) use the uniform nonzero binary norm estimate at polynomial
heights (the split case factors); for \(m\ge3\) use the uniform
decomposable-form bound as in the
[corrected power-class proof](true-folded-center-score-powerclass-codes.md#1-one-actual-corrected-center-score-class-pins-an-eisenstein-form).
The binary form has \(m\) distinct projective factors and bounded
splitting degree; its left coefficients and nonzero right side are
actual integers. This gives \(M^\eta\) candidates including all sign
choices for \(x,y\), hence \(C,N\) and the four original roots.
In the simple \(CN\) example the exact complementary relation is
just \(C+N=4D\); the optional removal of the fixed \(4D\) in
\(R/(4D)^j\) changes only its known class.

**True pair deletion.** Expose the whole true first square, thereby
fixing \(D\). An adaptive menu of at most \(J_0\) mixed classes of the
partner, including an equality to the first \(CN\)-class, now costs
\[
                        O(M^\eta J_0 n^4/(P Q))             \tag{1}
\]
globally. Coefficients may depend on the first actual square as long as
the test still has two distinct unit-exponent affine factors of the
partner's \(C\). This is an exact tuple bound. When the same class
map is chosen once per actual \((p,q,i,j,D)\), form \(H_e(\alpha)\)
with coefficient at \(D\) equal to the population with class \(e\).
The nonnegative \(\sum_e|H_e(\alpha)|^2\) has integral at most
\(O(M^\eta n^4/(P Q))\), independently of measurable prime/phase
restrictions. A fixed bounded-degree comparison graph on class
labels follows by pointwise AM--GM, exactly as in the
single-corrected-tag theorem. A comparison graph depending on an
individual exposed fold or on the unknown score frequency cannot
automatically be inserted inside this phase integral.

A product class condition is not an assumption about equality of
either individual class. For instance at complementary arithmetic
score \(4D=24\), the pairs \((C,N)=(4,20),(20,4)\) have the same product
but distinct individual square classes. This example only illustrates
the logic of the conditional labels, not a claim that either pair
lifts to a native square.

## 2. What a large true fibre forces about its mixed class distribution

Let the fixed true \((p,q,i,j,D)\)-fibre have size \(r\). For a supplied
nonzero polynomial-height integer \(T\), define the *outside part* of
an actual rational class to be
\[
                 \prod_{\ell\nmid T}\ell^{v_\ell(R(C))\bmod m}.
\]
There are at most \(O(M^\eta Z)\) true folds in this fibre for which
this part is less than \(Z\): enumerate the literal outside part,
then the bounded exponent choices at the primes of \(T\), and apply
the preceding claim. Thus a rich fibre cannot put much mass on a
small multiplicative neighbourhood of any supplied fold or fixed
finite family of its tags. Exposing the first true square, with \(T\)
any known nonzero polynomial-height product of its labels, gives
the actual paired upper \(O(M^\eta Z n^4/(P Q))\), not an assertion
of independence.

There is a simultaneous stronger word statement. Fix \(j_0\ge2\)
distinct affine factors as above, take \(m=2\), and enlarge \(T\) by
\(E\). Then for all but \(O(M^\eta j_0^2 Z^2)\) true folds in the
fixed fibre, **all but at most one** of
\[
           V_j=\prod_{\ell\nmid T,\ v_\ell(L_j)\text{ odd}}\ell
\]
are at least \(Z\). Indeed, if two were smaller than \(Z\), then
the outside part of \(L_iL_j\) would be \(V_iV_j<Z^2\) because their
prime supports outside \(E\) are disjoint. Apply the mixed two-factor
bound and take the union over pairs. Consequently these large true
squarefree moduli are mutually coprime for one fold. At a prime
\(\ell\mid V_j\) with \(\ell\nmid a_j\) (include the nonzero
\(a_j\) in \(T\)), the actual normalized score obeys
\[
                      C/(4D)\equiv -b_j/a_j\pmod\ell .
\]
All these facts refer to the true \(C\) of the square, not a
substituted congruence score.

At fixed fibre, choose a fixed number of actual squares independently
with replacement. For each selected position put all nonzero affine
labels of the *other* selected squares, and any bounded number of
their nonzero arithmetic tags, into \(T\). Conditional on those other
draws, the exception at this position is \(O(M^\eta j_0^2 Z^2/r)\).
A union bound chooses distinct squares with this property simultaneously
when \(Z^2\ll rM^{-\eta}\) with slack (repeat-square probabilities
are at most \(O(1/r)\)). The factors and the known tags on the other
squares must be fixed independently of the current draw for this
argument. This achieves actual pairwise-private moduli on most shifts
of each square, but does not say their moduli can be computed from
the outer witnesses or recovered without the actual squares.

In particular, if the genuine folded collision mean is at least
\(B_4=n^{6+2\delta}/(P^5Q^4)\), then after removing at most
\(B_4/4\) of its coefficient energy, every retained fibre has
\[
 r\gg M^{-\eta}\frac{n^{2+2\delta}}{P^4Q^3}.
\]
This follows from the global raw mass cap by deleting the fibres
below a sufficiently small fixed multiple of the indicated threshold;
no large multiplicative correlation is inferred. The preceding
statement gives real private moduli of sizes up to almost \(\sqrt r\)
on arbitrary bounded lists of affine shifts in each such fibre.
Their arithmetic constraints by themselves are not a contradiction
to a large fibre.

## 3. A quantitatively large common primitive conductor, regardless of classes

Write \(g=\gcd(|A|,|B|)\), \(I=A/g,J=B/g,u=I-J\ne0\), and
\(F=I^2+IJ+J^2\). These are primitive *actual center* data, not
normalized parameters of the cubic polynomial. For all actual
solutions \(g\mid4D\) and \(\gcd(u,F)\mid3\). Define \(H=M/g\).
At a given true \(g\), suppose there are supplied divisors \(r\mid u\),
\(d\mid F\), both positive and coprime to \(3\); they need not
be large or squarefree. Let
\[
              K=\operatorname{lcm}\bigl(r,pq/\gcd(pq,g)\bigr).
\]
If \(\gcd(K,d)>1\) there are no primitive solutions. Otherwise the
number of true completions has the following upper, with constants
allowing the bounded physical height factor:
\[
 \boxed{\quad
 M^\eta\min\left\{\frac H K\left(1+\frac H d\right),
 1+\frac{H}{\max(\sqrt d,\min(K,d))}
       +\frac{H^2}{K d}\right\}.\quad}                    \tag{2}
\]
This counts genuine solutions, not just those with one pair of
unramified first digits. The \(H/K\) bound is interpreted with
the harmless physical height constant, with no solutions when
the shortest nonzero actual multiple exceeds that height.

For the first term fix one nonzero multiple \(u\) of \(K\) with
\(|u|\ll H\). The congruence
\[
                   3J^2+3uJ+u^2\equiv0\pmod d
\]
has at most \(2^{\omega(d)}\) solution classes since \(d\) is
coprime to \(3u\) and its discriminant is \(-3u^2\) (the prime 2
cannot divide a primitive \(F\)). Each class has at most
\(O(1+H/d)\) real choices. There is no \(u=0\) lattice row in this
first bound.

For the second bound put \(\omega^2+\omega+1=0\) and
\(\zeta=I-J\omega\). For every prime power \(\ell^e\|d\), \(\ell\)
splits in the Eisenstein integers and exactly one of its two
conjugate prime ideals divides the primitive \(\zeta\)
(see the primitive norm argument in the earlier power-class note).
Choose the corresponding orientation at each \(\ell\). Thus
\(\zeta\) lies in \(\gamma\mathbb Z[\omega]\) for an ideal generator
of norm \(d\), with at most \(2^{\omega(d)}\) choices.
In Euclidean coordinates the scaling of this ideal is \(\sqrt d\).
In integer \((I,J)\) coordinates its index is \(d\). The map
\(I-J\) from the ideal onto \(\mathbb Z/K\mathbb Z\) is surjective:
the ideal contains \(d\mathbb Z[\omega]\), and \((d,K)=1\).
Impose \(K\mid I-J\); the resulting real planar lattice has
covolume comparable to \(K d\).

A nonzero vector in that lattice has either a nonzero \(I-J\)
of size at least \(K\), or has \(I=J=z\) and
\(\zeta=z(1-\omega)\). Since the ideal is prime to 3 and carries
one directed prime above each \(\ell\mid d\), the second situation
forces \(d\mid z\): at a split prime, the local valuation of the
ordinary integer \(z\) is exactly \(v_\ell(z)\) at each orientation.
Together with the ideal scaling this yields a first minimum at least
a fixed multiple of \(\max(\sqrt d,\min(K,d))\).
A planar lattice of covolume \(V\) and first minimum \(\lambda_1\)
has at most \(O(1+H/\lambda_1+H^2/V)\) points in a ball of radius
\(O(H)\): take the primitive shortest line, whose parallel rows
are separated by \(V/\lambda_1\), and use
\(V\gg\lambda_1^2\) from planar reduction. This gives the second
bound. Finally each center pair \((I,J)\) fixes \(A,B\) and hence
its true nonzero binary norm; the latter contributes only \(M^\eta\).
Uniform divisor losses cover all choices of directed ideals.

### Two exact comparison cuts

1. **Large common norm.** Fix the whole first actual square, then
   take \(d\) in the divisor menu of its primitive \(F\), prime to 3,
   and require the second primitive \(F'\) to be divisible by \(d\).
   In (2), \(K\ge q\), since the native \(q\)-unit gives \(q\nmid g'\),
   and \(H\le M\). For any cap \(S\ge1\), the paired sector
   \[
     (\gcd(F,F'))_{3'}\ \,\gg\,
               \max\bigl((M/S)^2,\ M^2/(Q S)\bigr)
   \]
   costs \(O(M^\eta S n^4/(P Q))\).
   This uses the second bound of (2) without requiring a fixed
   \(r\). The subscript means deleting all powers of the indicated
   primes, not taking a squarefree part.

2. **Large shared total primitive conductor.** Now prescribe from
   the first square divisors of its actual \(uF\), prime to \(3pq\).
   On the second square the contribution splits as \(r d\), with
   \(r\mid u'\) and \(d\mid F'\), since \(\gcd(u',F')\mid3\).
   Each such allocation is divisor-sized and \(K\ge q r\).
   Thus
   \[
       (\gcd(|u|F,|u'|F'))_{(3pq)'}\ \,\gg\,
         \max\left(\frac{M^2}{Q S},\frac{M^3}{Q S^3}\right)
                                                               \tag{3}
   \]
   also costs \(O(M^\eta S n^4/(P Q))\).
   To check (3), the common conductor bound supplies the area
   term \(M^2/(K d)\ll S\). Either \(K\ge M/S\), when the
   first bound of (2) applies, or \(d\gg (M/S)^2\), when its
   second bound applies. The second conclusion in the latter
   case follows from \(K\ge q r\) and
   \(rd\gg M^3/(Q S^3)\). No size assumption is made on either
   individual prime-to-\(3pq\) core.

Taking \(M\asymp n^2\), \(Q=n^{1/2+\beta}\) and \(S=n^{1/2}\)
removes the entire first sector above \(\gg n^3\), and the second
above \(\gg n^{4-\beta}\). Each has ratio to \(B_4\) at most
\(M^\eta n^{4a+3\beta-2\delta}\), so is a strict prune under
the usual small margins. Any smaller \(S\) trades a larger
conductor threshold for additional saving. Both bounds genuinely
allow the two primitive norms and the corrected scores to lie in
different power classes. They only exclude actual large common
conductors, not independent generic rough values. No argument
here forces a generic high energy to enter either of these cuts.

[Exact finite regression](../experiments/true_folded_mixed_class_conductor_checks.py)
checks the affine conductor and its reduced valuation words, and exhibits
two positive native folds in the same \(p=5,q=7,i=0,j=1\) bank with exact
\(D=-24373720\), shared primitive Eisenstein conductor \(1303\), different
primitive norms and different corrected square/cube classes. The tuple has
eight distinct actual roots, true depth one on both axes, and the exact
public pair and represented-triple exclusions checked in the script.
This is a finite consistency check, not a lower bound in the large
conductor band or an example of equality of the particular \(CN\) class.
