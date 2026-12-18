# A literal obstruction to direction damping from geometric stock data

18 December 2026 UTC. **An arithmetic-labeled countermodel to a
proxy estimate, not a smooth counterexample and not a new upper
bound.** In the true-product reduction the small-factor direction
ledger would benefit from a fixed-power improvement over
\[
    \sum_{a\ne b\in A}\sum_{j\ne0}r_D(aj)r_D(bj)
                         \ \ll\ |A| E^+(D).
\]
The following model saturates the latter budget up to constants
with genuine smooth boundary labels, a full-sized integer stock,
the sharp geometric progression cap, a fixed-power uniform
nonzero row cap, and unit gate at every label prime. The large
stock contains **no** \(y\)-smooth integers. Thus such a gain needs
more than these proxies: in particular the model does not
preserve the smooth structure of the two actual endpoints,
and gives no obstruction to a genuinely signed character
estimate on the smooth receiver.

Take \(y=(\log T)^{3/2}\) and \(\vartheta=1/24\).
There exist an actual prefix-height dyad \(U=T^{\vartheta+o(1)}\)
and \(A\subset[U,2U)\) consisting of
\(U^{1/3+o(1)}\) squarefree \(y\)-smooth integers, all with the
same number of prime factors and the same top prime \(\pi\).
There is a true even \(D\subset(T/2,T]\), with
\(|D|=T^{1/3+o(1)}\), such that:

* every progression of \(J\) actual indices contains at most
  \(J^{1/3}T^{o(1)}\) points of \(D\);
* every nonzero signed difference and every sum has
  \(O(T^{1/3-\delta})\) representations for some fixed \(\delta>0\);
* every \(x\in D\) is a unit at every prime dividing some \(a\in A\),
  and nevertheless none of \(D\) is \(y\)-smooth;
* \(E^+(D)>T^{3/4+\delta'}\) for some fixed \(\delta'>0\), and
  \[
  \sum_{\substack{a,b\in A,\ a\ne b\\ j\ne0}}
          r_D(aj)r_D(bj)\ \gg |A|\,E^+(D).                 \tag{1}
  \]
  For any fixed \(\gamma>0\), the lower bound still holds
  restricting to pairs with \(\gcd(a,b)\le U^\gamma\).

Here sums and differences count ordered records. The last assertion
concerns the full common-direction moment, not just one implanted
slope. It does not claim that every slope or every phase average
is large.

## 1. True native labels and a small non-smooth base stock

Fix a prime \(\pi\in(3y/4,y]\) and use products of \(\pi\)
with a fixed number of distinct primes in \((y/2,3y/4]\).
Choose that number so the products span \(T^{\vartheta+o(1)}\)
and are at most \(T^\vartheta\). The binomial prime-choice
count is \(T^{\vartheta/3+o(1)}\); taking a most populated
dyad costs \(T^{o(1)}\). Call its lower endpoint \(U\).
All labels are literal allowable boundary prefixes:
\(U\le a<2U\), \(P^+(a)=\pi\), and \(a/\pi<U\).
For two distinct labels, after gcd reduction the numerator
and denominator each contain an actual prime \(>y/2\)
because the labels are squarefree and have equal prime counts.
For fixed \(a\), divisor counting and the smooth stock bound
give at most \(T^{o(1)}U^{(1-\gamma)/3}\) labels with gcd larger
than \(U^\gamma\); the fraction of excluded ordered pairs tends
to zero.

Set \(H=\lfloor T/(100U)\rfloor\). Pick a sufficiently large fixed
integer base \(M\), put \(\alpha=2/5\),
\(\kappa=\alpha\log_M(2M-1)<.45\), and take
\(k=\lfloor \alpha\log H/\log M\rfloor\).
For each word \(\mathbf w\in\{0,\ldots,M-1\}^k\), use the actual
integer
\[
        x(\mathbf w)=2\sum_{i=1}^k b_i w_i,\qquad
        b_i\text{ independent uniform on }[1,B_0]\cap\mathbb Z,
        \quad B_0=\lfloor H/(100Mk)\rfloor.
\]
All outputs are even and below \(H\).
For a nonzero coefficient vector a prescribed equality has
probability at most \(1/B_0\), by fixing all but one actual
integer coefficient. The union bound over vectors in
\([-2M+2,2M-2]^k\) shows that sums and differences of digit
words are injectively encoded **as their digit sum or
difference vectors** with probability \(1-o(1)\).
They can have many different presentations as pairs of words.

The same elementary argument additionally gives the property
needed for the different labels. For distinct \(a,b\in A\),
a collision in the pair map \(a x\pm b z\) would impose a
linear relation with coefficient vector \(a\mathbf d\pm
b\mathbf e\), where \(\mathbf d,\mathbf e\) are digit
difference vectors. If either vector is nonzero, the
coefficient vector cannot vanish: after dividing
\(\gcd(a,b)\), a reduced label divisor \(>M\) would have to
divide every digit of a nonzero difference vector.
There are at most \( |A|^2(2M-1)^{2k}\) choices for either
sign. Their total failure probability tends to zero because
\[
       2\vartheta/3+(2\kappa-1)(1-\vartheta)<0.
\]
Thus **each cross-label sum and difference pair map is
injective**, simultaneously for all distinct true labels
and before any translations or pruning.

For a fixed AP of \(J\) terms, \(r\) linearly independent
digit words have joint occupancy probability at most
\((J/B_0)^r\): fix the nonpivot \(b_i\), then the \(r\) target
values determine the other \(r\) input coordinates uniquely
over the rationals. An \(i\)-dimensional vector subspace
contains at most \(M^i\) digit words by an injective
coordinate projection. If at least \(L\) words hit an AP,
choose \(r\le k\) with \(M^{r-1}\le L/2\) and
\(r\gg\log L\), obtaining at least \((L/2)^r\) independent
ordered word lists. Consequently the event costs at most
\((2M^kJ/(B_0L))^r\). For
\(L=J^\alpha H^\varepsilon\) this tends to zero faster
than any inverse power, since \(J\le H\); if \(L>M^k\)
the event is empty. Union over polynomially many distinct
AP intersections. Taking the slack slowly to zero gives
\(J^\alpha H^{o(1)}\) simultaneously.

Independently retain each word with probability
\(H^{1/3-\alpha}\), giving the actual set \(S\).
Uniform Chernoff bounds for the AP intersections
give \(J^{1/3}H^{o(1)}\) retained points, since
\(H^{1/3-\alpha} J^\alpha\le J^{1/3}\) for \(J\le H\).
For a fixed nonzero difference or fixed sum the word graph
has degree at most two, ignoring the possible sum self-pair.
Split into at most three matchings and apply independence
of endpoint retention in each matching. The expectation
is \(O(H^{2/3-\alpha+o(1)})\), giving the same uniform
upper up to subpowers after a union bound. Also
\(|S|=H^{1/3+o(1)}\), and the sumset uses at most
\((2M-1)^k\) digit sum vectors, so
\[
                   E^+(S)\ge H^{4/3-\kappa-o(1)} .         \tag{2}
\]

## 2. Literal high copies, global AP cap, and the direction ledger

Independently translate each \(aS\) by an even integer \(t_a\)
uniform on \([T/2,3T/4]\), then delete the endpoints divisible
by any prime of \(A\). All pre-sieve points are in the
requested high dyad. The copies have \(N_0=|A||S|=T^{1/3+o(1)}\)
potential points. The expected number of cross-copy overlaps
is \(O(N_0^2/T)=o(1)\), so they are disjoint with high probability.
The expected number of genuinely \(y\)-smooth points in all
copies is also \(O(N_0\Psi(T,y)/T)=o(1)\); uniform translation
and the actual smooth cardinal bound suffice. The later sieve
only removes points.

For any progression of \(J\) terms, the number \(X_a\) of
points in its intersection with the translated \(aS\) is
independent across copies and at most \(J^{1/3}T^{o(1)}\):
intersect with the literal residue modulo \(a\), then divide
to obtain a real AP in \(S\) with no more than \(J\) indices.
The sum of expectations is \(O(JN_0/T)\le J^{1/3}T^{o(1)}\).
Normalize using an upper \(K\) for both this expectation
and the individual bound; the convex inequality
\(e^x\le1+(e-1)x\) for \(x\in[0,1]\) bounds the exponential
moment of \(\sum X_a/K\) by an absolute constant. A threshold
\(K(\log T)^2\) survives the union over polynomially many
AP intersections, giving the global cap without a copy
menu loss. Each fixed sum or nonzero difference has at most
\( |A|H^{2/3-\alpha+o(1)}+|A|^2\) records: use the base row
cap within each copy and cross-label injectivity between
copies. This is a fixed power below \(T^{1/3}\).

For the upper additive energy, a labelled equality whose two
sides have **different label multiplicities** is a nonzero
linear equation in a translation coordinate with the other
coordinates fixed. Its expected total is \(O(N_0^4/T)=T^{1/3+o(1)}\).
With high probability this is below \(T^{1/2}\).
Balanced-label equalities are within one copy, or use two
distinct labels once on each side. Cross-label injectivity
makes the latter trivial. Thus the pre-sieve energy is at most
\[
            |A|E^+(S)+O(N_0^2+T^{1/2})
                  \ll |A|E^+(S)
\]
using (2); the sieve cannot increase it.

For any fixed endpoint in any copy, the probability of a
deletion is
\(\ll\sum_{y/2<p\le y}(1/p+1/T)=O(1/\log y)\).
Apply this estimate directly to each of the actual four-root
records: within-copy additive tuples over all labels,
and also, for \(a\ne b\), the two true pairs
\((a x_1+t_a,a x_2+t_a)\) and
\((b x_3+t_b,b x_4+t_b)\) with the same base nonzero difference
\(x_1-x_2=x_3-x_4=j\).
The expected lost fraction in each ledger is \(o(1)\);
Markov gives a common realization retaining a \(1-o(1)\)
fraction in each, also with the cardinal assertion above.
In the second ledger one may restrict at the outset to
\(\gcd(a,b)\le U^\gamma\), which discards only \(o(1)\)
of the label pairs. These are actual witnesses for the product
\(r_D(aj)r_D(bj)\) after sieving; \(aj,bj\) are genuine
nonzero integer differences. Hence
\[
 E^+(D)\asymp |A|E^+(S),\qquad
 \sum_{a\ne b,j\ne0}r_D(aj)r_D(bj)\gg |A|^2 E^+(S).
\]
At the chosen exponents, (2) puts \(E^+(D)\) above
\(T^{3/4+\delta'}\) with room. This proves (1).
The obstruction is to an argument from progression bounds,
scalar row caps, and the unit gate that would force a fixed
whole-direction power deficit. It makes **no assertion**
about complete positive smooth factorization of the endpoint
stock, smooth lower-height quotient energy, or cancellation
of the original even primitive character phases.

[Finite exact illustration](../experiments/polylog_friable_direction_countermodel.mjs)
uses genuine top-prime labels, verifies distinct-label pair
injection, and checks the literal direction lift and the
exact energy after a unit sieve; the finite test is not the
asymptotic concentration proof.
