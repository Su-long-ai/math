# Genuine large smooth prefixes: all multi-witness primitive tuples

OPEN globally. This is an independent arithmetic leading-height
reduction, not an application of the ordinary signed block norms.

Let \(D=T^s,\ U=T^{1-s}\) with \(s>22/23\) fixed. On the frozen
y-smooth stock consider primitive literal words \(x_1+x_2=x_3+x_4\):
\(\gcd(x_1,x_2,x_3,x_4)=1\). Keep roots at or above yD and split
each \(x_i=d_i u_i\) with a genuine smooth divisor \(d_i\in[D,yD]\);
the actual cofactor \(u_i\) is smooth and \(\le U\).
Any deterministic prefix rule, or a cover with divisor-many
assignments per root, is allowed.

**The total primitive word population on prefix tuples admitting
at least two distinct primitive cofactor words is**
\[
       \ll X^{o(1)} D^{2/3} U^{31/12}
            =T^{31/12-(23/12)s+o(1)},
\]
strictly below \(T^{3/4}\). A primitive prefix tuple with only one
tiny cofactor witness is not bounded by this argument.

## Two literal witnesses; short determinant scales

For fixed d and distinct primitive cofactor words u,v, the two
rows are linearly independent over the rationals: if the original
integer vectors \((d_i u_i)\), \((d_i v_i)\) were proportional,
primitivity and positivity would make them identical. Use
\(\Delta_{ij}=u_i v_j-u_j v_i\); signs can be absorbed into d
columns. For any nonzero minor, two of the four d's are rationally
determined by the other two. Thus even without arithmetic there
are at most \(X^{o(1)}D^{2/3}\) possible d-tuples for a fixed u,v.
The following uniform split improves the aggregate by \(U^{-1/12}\).

* If \(\max |\Delta_{ij}|\le U^{3/2}\), either every u_i is
  \(\le U^{3/4}\), already saving \(U^{1/3}\), or choose
  \(|u_i|>U^{3/4}\) and fix v_i. Each other v_j lies in a
  literal interval of length \(O(U^{3/4})\) by its own determinant.
  The true short-interval smooth cap gives a saving \(U^{1/4}\)
  on the three remaining coordinates. In particular either choice
  saves more than \(U^{1/12}\).
* If a coordinate gcd \((u_i,v_i)\ge U^{1/2}\), sum over its
  smooth divisors g. The pair stock at that coordinate is
  \(X^{o(1)}U^{2/3}\sum_{g\ge U^{1/2},\,g{\rm\ smooth}}g^{-2/3}
  \ll X^{o(1)}U^{2/3-1/6}\) by dyadic smooth counting.
  All other cofactor coordinates remain free.
* Let \(g=\gcd(\Delta_{ij}:i<j)\), including all six minors.
  If \(g\ge U^{1/2}\), primitivity of u implies that at least
  one of its four coordinates u_i is a unit at the primes of
  a full factor \(m_i\mid g\) with \(m_i\ge g^{1/4}\).
  Indeed the product of the four entire unit parts covers g.
  There is some j with \(\Delta_{ij}\ne0\) because u_i is
  nonzero and the rows independent. After fixing u,v_i,v_j,
  enumerate the actual g as a divisor of this nonzero minor.
  For both other coordinates k the congruence
  \(u_i v_k\equiv u_k v_i\bmod m_i\) fixes a real AP. Its smooth
  cap saves at least \(U^{1/24}\) per coordinate since
  \(m_i\ge U^{1/8}\) (if \(m_i>U\), one value is even cheaper).
  Thus this real cofactor sector saves \(U^{1/12}\).

## The remaining full-rank pencil has a real d progression

In the complement choose \(i,j\) with
\(|\Delta_{ij}|>U^{3/2}\); every coordinate gcd is \(<U^{1/2}\),
and \(g<U^{1/2}\). Put \(g_i=\gcd_j\Delta_{ij}\).
The identities \(u_i\Delta_{jk}=u_j\Delta_{ik}-u_k\Delta_{ij}\)
and their v versions give \(g_i\mid g\gcd(u_i,v_i)\), so \(g_i<U\).
Eliminating d_j gives a congruence on the two remaining free
prefixes \(d_k,d_l\) with coefficients \(\Delta_{ik},\Delta_{il}\)
or \(\Delta_{jk},\Delta_{jl}\), depending on the elimination.
Use the equation eliminating **d_i**, so the remaining congruence
has coefficients \(\Delta_{ik},\Delta_{il}\) modulo \(\Delta_{ij}\).
Fix one free prefix and the other must lie in its actual AP of step
\[
 |\Delta_{ij}|/\gcd(\Delta_{ij},\Delta_{ik})
 \quad\text{or}\quad
 |\Delta_{ij}|/\gcd(\Delta_{ij},\Delta_{il}).
\]
The lcm of these steps is \(|\Delta_{ij}|/g_i>U^{1/2}\);
the larger step is \(>U^{1/4}\).
Since \(D\gg U^2\) at these scales, the positive smooth AP cap
applies in the actual index length and saves \(U^{1/12}\)
on the d choices. Restore all u,v at crude \(U^{8/3+o(1)}\).
Summing the four sectors proves the advertised bound on the
ordered pairs. Any d-tuple with at least two primitive cofactor
witnesses has its number of contributors bounded by its ordered
pair count. Three independent short cofactor vectors are themselves
impossible whenever \(s>3/4\): their nonzero signed three-minors
would be an integer multiple of the primitive normal d and
simultaneously \(O(U^3)<D\).

At a maximizing height with the genuine \(\beta=.7498\) fourth
moment envelope, the short root corner is removed by actual
mixed fourth-norm Hölder (one height at most \(T^{s+\epsilon}\)),
giving envelope exponent \(\beta(3+s+\epsilon)/4<.7496\) at
e.g. \(s=.96\) with small epsilon. In that example all the present
multiple-witness books cost at most \(T^{.74334+o(1)}\).
This does not produce a second witness on a high count of
singleton prefix hyperplanes. Bounding those genuine normals,
rather than better decoding the already-paid pencils, is the
new falsifiable outstanding test.


## Sharpened full congruence debit and improved collision exponent

In the last pencil case a single congruence \(A d_k+B d_l=0\bmod M\)
with \(M=|\Delta_{ij}|\) gives the **full** lattice modulus saving.
Put \(a=(A,M),b=(B,M),c=(a,b)\). It first forces \(b/c\mid d_k\)
and \(a/c\mid d_l\), so if these divisors are not smooth the class
is empty. Strip them as actual divisors. The reduced coefficients are
units at \(Mc/(ab)\), so at fixed one reduced prefix the other lies
in one actual AP of that step. Multiplying the three real scales
\[
          (b/c)(a/c)(Mc/(ab))=M/c
\]
gives the full \( (M/c)^{-1/3}\) saving at cutoffs \(D\gg U²\).
Indeed even the reduced AP index is at least \(D/M\) in the
entity to which it applies. Here \(c=g_i\), up to the harmless
absorption of signs. This does not require one of A or B
separately to give a large AP step.

Also pay any zero minor immediately: at fixed u with positive
coordinates and one corresponding v coordinate, its opposite
v coordinate is determined exactly, saving \(U^{1/3}\).
When all minors are nonzero, for the global large-g case
assign each prime power of g to its first actual u-unit
coordinate. The two largest disjoint assigned factors cover
at least \(g^{1/2}\). Fix those two v anchors; their true
minor is nonzero so g remains divisor-many. Each remaining
v coordinate lies in one CRT progression modulo the product
of both assigned factors. Thus the large-g saving improves
to \(g^{-1/3}\) (or the same curtailed bound when the step
exceeds U, because \(g\le U^2\)).

For the small-maximum-minor sector \(M_\mathrm{max}\le U^{2-\alpha}\),
choose the largest u_i. If it is below \(U^{1-3\alpha/7}\),
the four u coordinates save \(U^{4\alpha/7}\) directly.
Otherwise the three short conditional v intervals from
the near-proportional relation have length at most
\(U^{1-4\alpha/7}\), saving the same. Set
\[
 \alpha=14/43,\qquad
            g\ \text{threshold}=U^{24/43},\qquad
        (u_i,v_i)\ \text{threshold}=U^{24/43}.
\]
The three exceptional regimes each save \(U^{8/43}\).
In the remaining regime \(M_\mathrm{max}>U^{2-\alpha}\),
\(g_i\le g(u_i,v_i)<U^{48/43}\), so the full congruence debit
also saves \(U^{8/43}\). Thus all true multiple-witness books cost
\[
 T^{2s/3+(8/3-8/43)(1-s)+o(1)},
\]
below \(T^{.75}\) already for \(s>893/936\). This remains a
multiplicity result: it still supplies no bound on the number
of different primitive normals that each support exactly one
genuine primitive coefficient vector.
