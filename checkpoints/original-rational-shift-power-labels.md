# Two visible rational branches separate true power labels at the fourth scale

**Proved, at every polynomial height; not an upper for the unrestricted
moment.** This is an integer argument. Neither a measuring prime nor
equidistribution of a selected eight-tuple modulo a prime is required.
It gives an absolute fourth-power collision bound rather than just
power-smallness under a hypothetical excess.

Let \(f\) be a fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z\),
\(n=|A|\), and \(L=M^{o(1)}\) with constants allowed to depend on
fixed degree and height exponents below. Fix a prime exponent \(l\),
including \(l=2\), and write \([u]_l\) for the class in
\(\mathbb Q^\times/(\mathbb Q^\times)^l\). A restriction to any
fixed multiple power only makes a predicted class smaller.

Use any signed four slots on each shore, with their **true common score**
\(H=\sum_{i=1}^4 \epsilon_i f(x_i)\). On a shore put
\(y=(x_1,x_2),\ z=(x_3,x_4)\) and write \(a_y,b_z\) for its signed
binary scores, so \(H=a_y+b_z\). Exclude a zero **difference** on an
opposite-sign binary pair. Every remaining binary score has multiplicity
at most \(L\): for a nonzero difference the raw gap is a divisor,
and for like signs complete the cubic by the standard affine change
to \(g(t)=t^3+\kappa t\), where \(g(t)+g(u)\) is divisible by \(t+u\).
At a nonzero transformed score the sum determines a quadratic; at zero
the \(t+u=0\) line has \(O_f(1)\) points on positive original inputs,
and the remaining quadratic has fixed bounded support.
Denote the full eighth moment by \(T\); either full four-slot score
sequence has squared norm \(T\) by orthogonality.

## 1. A uniform one-variable lemma

Let \(R\in\mathbb Q(Z)^\times\) have bounded degree and, up to one
arbitrary nonzero scalar, polynomial-height coefficients. Its linear
profile \(S(R)\) records the **finite rational** points with order
nonzero modulo \(l\), and the order modulo \(l\) there. For \(l=2\)
include also the monic irreducible rational quadratic factors of odd
order as additional profile entries. Suppose the profile contains at least
two distinct rational points **or**, for \(l=2\), a quadratic entry. At integer \(s\) of polynomial
height with \(R(s)\) finite and nonzero, any *prescribed* power class
occurs at most \(L\) times. The class need not have a height bound.

First take the two rational points. Absorb the scalar into the target class; after that, if there is
a hit, use one actual value as representative. Write the two points
\(a_i/b_i\) in lowest terms, \(b_i>0\), \(i=1,2\). They have polynomial
height by the rational-root test. At each point remove all copies of
the linear factor \(b_iZ-a_i\) from numerator and denominator. Away
from primes dividing the denominators, contents, the chosen
representative, or the nonzero evaluations of the residual polynomials
at these roots (clear denominators), the valuation of \(R(s)\) at a
prime dividing \(b_i s-a_i\) equals
\(\operatorname{ord}_{a_i/b_i}R\) times the valuation of \(b_i s-a_i\).
Enlarge the exceptional primes by those of \(b_1b_2\). All exceptional
primes divide a nonzero integer of polynomial height: removing the
fixed number of primitive linear factors preserves this height by
division or the bounded-degree factor bound.

As \(l\) is prime, the two integers \(u_i=b_{3-i}(b_i s-a_i)\)
must be of the form \(A_i X_i^l\), where the signed \(l\)-power-free
coefficients have at most \(L\) possibilities. In fact the number of
distinct exceptional primes is \(O(\log(3M)/\log\log(4M))\), by the
factorial bound; each gives at most \(l\) exponent choices, and the
sign costs at most two. Now
\[
             A_1 X_1^l-A_2 X_2^l=a_2 b_1-a_1 b_2=:d\ne0.
\]
Here and below all true quantities after removing the arbitrary scalar
have polynomial height. For \(l=2\) and \(A_1 A_2\) a square, factor
the difference of squares after multiplying by \(A_1\). Otherwise choose
a **nonrational** root \(\beta\) of \(Z^l=A_1^{l-1}A_2\) (for
\(l>2\) one always exists). In the splitting field of this polynomial
the algebraic integer \(A_1X_1-\beta X_2\) divides the nonzero integer
\(A_1^{l-1}d\), by the product over all roots. Its value determines
the two integers since \(\beta\notin\mathbb Q\).

For clarity the algebraic divisor estimate is uniform even though the
field moves. Its degree is bounded in terms of \(l\). By unique ideal
factorization the number of possible principal ideals is at most
a fixed power of the ordinary divisor function of \(|A_1^{l-1}d|\)
(each rational prime has boundedly many prime divisors and bounded
ramification). All conjugates have size \(M^{O(1)}\), and their
nonzero integral norm gives the reciprocal lower bound.
Partition their log-absolute-value vectors into unit boxes, of
which there are polylogarithmically many. Inside one box with the same
ideal the ratios are units of bounded degree with every conjugate
bounded by \(e\); only boundedly many such numbers exist by the
elementary symmetric coefficient bounds for their monic minimal
polynomials. This proves the lemma without a class-number bound.

For the quadratic alternative let \(aZ^2+bZ+c\) be a primitive
integer representative of one odd factor. Its coefficients have
polynomial height. Erase all copies of this factor and take the
nonzero resultants of both residual polynomials against it. Outside
the prime divisors of these resultants and the same height and target
exceptions as above, \(as^2+bs+c\) must have even valuation. Thus
\(as^2+bs+c=d_0 u^2\) for at most \(L\) signed square-free \(d_0\).
The equation
\[
           (2as+b)^2-4a d_0u^2=b^2-4ac\ne0
\]
is covered by the same uniform quadratic norm estimate.

A single rational point without a quadratic entry is insufficient:
\(R(Z)=Z\) has \(\lfloor M^{1/l}\rfloor\) positive hits in the
trivial class up to \(M\). Higher factors are permitted but are not
counted as visible points.

## 2. Any four anchors, two free pairs

Fix two actual roots on each shore, leaving one binary score on each.
For every assignment of those four anchors one may choose an entirely
different \(R(H)\) satisfying §1 and any \(J\) target classes. The
number of true ordered octets hitting these classes is
\[
                             \le L J n^4.                         \tag{1}
\]
Indeed there are at most \(LJ\) allowed \(H\)'s per assignment;
the two remaining binary scores are then known. No condition on the
relative popularity of the anchors is used. The argument permits
any dependence on **all four** anchors, not on the missing pairs.

For example, pair all eight signed summands into four disjoint
nonzero scores \(u,v,w,z\) with sum zero. The classes
\[
                           [u^a v^b]_l,\qquad l\nmid a,\ l\nmid b
\]
cannot be predicted from the four roots making \(w,z\) on more than
\(L J n^4\) octets with a list of size \(J\).
Put \(D=-w-z\); for \(D\ne0\), \(u^a(D-u)^b\) has the two visible
rational points \(0,D\). If \(D=0\), the two opposite pairs of
scores separately balance, giving at most \(Ln^4\) octets by binary
multiplicity. This includes the prediction that the product of four
nonzero signed binary scores is a square, with no excess assumption.
The broader [112-port independence](original-integer-squareclasses-and-simultaneous-native-packets.md)
also handles crossing and raw factors; (1) does not replace it.

## 3. Moving labels and full source forecasts

At each ordered pair \(y\) of a target shore, fix a rational function
\(P_y(H)\) of bounded degree and polynomial height up to an arbitrary
scalar. This choice can use the entire input but is fixed across the
other pair and score. Assume at most \(D_0\ge1\) pairs share any
one profile \(S(P_y)\). Define the actual label counts
\[
 B(H,c)=\#\{(y,z):a_y+b_z=H,\ [P_y(H)]_l=c\}
\]
using only finite nonzero evaluations and the binary convention above.
Then
\[
                  \boxed{\quad \sum_{H,c} B(H,c)^2\le L D_0 n^4.\quad}       \tag{2}
\]

Expand the square with two ordered pairs \(y,y'\) and fixed \(H\).
If they differ at a quadratic entry or at two or more rational
points (absence counts as order zero), apply §1 to \(P_y/P_{y'}\) in the trivial class. The
two missing binary scores then cost at most \(L\) possibilities each.
The remaining ordered pairs of profiles differ at most at one rational point.
Count from the profile with larger support: it can delete one point or
change the order at one existing point, or remain unchanged. There are
\(O_l(1)\) such choices at bounded degree, then at most \(D_0\) second
pairs each. Reversing the order adds at most a factor two. This is
\(O_l(n^2D_0)\) exceptional pairs. Each has at most \(n^2\) possible
first completions and \(L\) second completions. This proves (2).
In fact the contribution from pairs of profiles differing at two or
more points alone is at most \(Ln^4\), without \(D_0\).

A useful case with \(D_0\le L\) is
\[
               P_y(H)=V(y)\,P(H-a_y),                                 \tag{3}
\]
where \(P\) has at least **one** visible profile entry and \(V(y)\)
is any nonzero rational table without a height restriction.
Expanding any quadratic entries into their two algebraic roots,
the translated nonempty finite support determines \(a_y\), hence
leaves only divisor multiplicity. Thus (2) holds even for the bare
power class of one true binary score with an arbitrary correction
from the other pair. In particular \([b_z]_l\) alone has a
fourth-scale collision count, including diagonal collisions.

For each actual opposite four-root source \(E\) let a list of at most
\(J\) classes be chosen in any manner **before** viewing the target.
For fixed \(H\) the hit count is bounded by
\(r_H\sqrt{J\sum_c B(H,c)^2}\), where \(r_H\) is the full source
count. Hence
\[
           \#\mathrm{hits}\le L n^2\sqrt{D_0 J T}.                           \tag{4}
\]
If one may also choose the entire target label system from a bank of
\(U\) systems after seeing the source, the bound costs only \(\sqrt U\)
more: in the preceding Cauchy step sum squares over systems as well.
Thus one *source root* can set the function table (\(U=n\)), with
all four roots still free to set the prediction list. If a fixed
fraction of the true stock is covered and \(D_0 J\le L\), this
one-root version implies \(T\le L n^5\).

For (3), the stronger information is about **individual true words**.
An octet chosen uniformly on a common-sign stock of size \(T\) has
expected within-level label multiplicity
\[
 \frac1T\sum_H r_H\sum_c B(H,c)^2
    \le \frac{L D_0 n^6}{T}
\]
by \(r_H\le Ln^2\). At a hypothesized \(T=n^{6-o(1)}\) this is
subpower for subpower \(D_0\). At any positive excess the chance of
a matched label for the two complete words themselves is at most
\(L D_0 n^4/T\). These assertions count only the indicated valid
evaluations, with invalid records scoring zero; no renormalization is
implicit.

## 4. Scope and verification

The fourth-scale lemma is uniform for all fixed degrees and fixed
prime exponents, but requires the indicated linear or quadratic divisor support.
It does not assert a supply of forecasts, and a squareclass over
\(\mathbb Q\) cannot be replaced by one Legendre bit. If all
\(P_y=1\), the classes collapse and the full energy returns, as
the \(D_0\) term allows. The unresolved step is to force an early
reading or count the residual diverse labels without one.
A direct test for any proposed one-root-conditioned decoder is
whether the quotient of two candidate outputs really retains two
rational branch points (or an odd quadratic) after cancellation, and whether repeated
profiles exceed the claimed \(D_0\).

The [finite check](../experiments/original_rational_shift_power_labels.py)
uses the full ordered four-slot multiplicities, including the
fifth-scale interval and its critical dilation, signed pairs and a
nonpure cubic. It checks the two-branch exceptional primes, the
norm identity, the collision split and optimal lists on those
examples, not the uniform asymptotic estimate. The product labels were
motivated by the variable-scale walk calculation in the ninth-fibre
work; the proof here uses exact integer differences instead of a
multiplicative Fourier estimate.