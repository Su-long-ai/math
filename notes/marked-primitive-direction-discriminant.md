# A marked double direction and the exact cubic-direction discriminant

For signed pure-cube coordinates \(X=(X_1,X_2,X_3,X_4)\), put
\[
 d=\sum_i X_i^3,\quad L_X(v)=\sum_i X_i^2v_i,\quad
 Q_X(v)=\sum_i X_i v_i^2,\quad F(v)=\sum_i v_i^3 .
\]
The direction scheme of affine lines in the level \(d\) through \(X\)
is the intersection \(L_X=Q_X=F=0\) in projective direction space.
For a nondegenerate actual pure-cube block (four distinct positive
roots, with their signed placement and \(d\ne0\)) this scheme is finite
étale of degree six. Let \({\cal D}(X)\) mean the squareclass of its
étale discriminant, equivalently the quadratic sign character of
the permutation action on the six geometric directions. Then
\[
 \boxed{\displaystyle
 {\cal D}(X)=-\prod_{\substack{I\subset\{1,2,3,4\}\\|I|=2\ {\rm or}\ 3}}
               \left(\sum_{i\in I} X_i^3\right)
                    \quad\text{in }\mathbb Q^\times/\mathbb Q^{\times2}. }
 \tag{1}
\]
This is an arithmetic identity for true pointwise directions. It
does not assert a particular global Galois group for every \(X\).

At each large marked prime in the
[four-exclusive both-open reduction](paired-both-open-four-exclusive-primes.md),
one may further assume that the marked diagonal direction is the
only multiple direction in the reduced scheme. It is exactly double;
the other four are geometrically simple. Under the unit hypotheses
below, the local quadratic packet has discriminant equal to the
actual marked gap times a unit. Therefore odd valuation of the
actual marked gap gives an inertia transposition. **Odd valuation
or exact depth one is not forced here.** A generic paired upper
does not follow from these facts.

## 1. The two-ratio criterion

Work over any algebraically closed field of characteristic
different from \(2,3\), with all \(X_i\ne0\) and \(d\ne0\).
In the hyperplane \(L_X=0\) the form \(Q_X\) is nondegenerate:
\(L_X\) is the orthogonal complement of \(X\) for the invertible
diagonal form \(Q_X\), and \(Q_X(X)=d\ne0\). Its projective conic
is thus smooth. At a multiple intersection with \(F=0\), the
three gradients are linearly dependent, with the coefficient of
\(\nabla F\) nonzero because the conic is smooth. Consequently
the ratios \(z_i=v_i/X_i\) all solve one common quadratic
\(3z_i^2-2\lambda z_i-\mu=0\).

They cannot all have one value, since \(L_X(v)=d z_1=0\)
would give the zero vector. If the two distinct ratio values
are both nonzero, group their \(X_i^3\) weights as \(A,B\).
The two equations \(A z+B z'=A z^2+B z'^2=0\) are
nonsingular, so \(A=B=0\), contradicting \(A+B=d\).
Thus one ratio is zero and the other is nonzero, on
a proper subset \(I\) with \(D_I:=\sum_{i\in I}X_i^3=0\).
Conversely, for every such subset its coordinate restriction
\(v=X_I\) is a multiple point of the direction equations.
There are no other possibilities. A common positive-dimensional
component of the two plane equations would consist of
nontransverse points, impossible by this finite description.
Bézout then gives degree six. In the actual characteristic-zero
case \(|I|=2\) is excluded by distinct absolute roots, and
\(|I|=3\) by Fermat's theorem for exponent three; singleton
weights are nonzero. This gives the asserted degree-six
finite étale algebra in the actual case.

## 2. Removing the other multiple directions at a marked axis

Use pure cubes at the inert \(q,s>3\) of the
[both-open inverse](forced-both-open-supercritical-crossed-product.md),
with \(p\asymp P=n^a,q\asymp Q=n^b,s\asymp S=n^{b'}\),
the stated light \(q,pq\) caps, retained unit roots, and the
[absolute mark exclusion](record-absolute-mark-primitivity.md).
At the marked \(q\)-contact the signed point reduces,
after ordering the pair first, to \((r,-r,b_0,c_0)\), with
\(b_0^3+c_0^3=d\ne0\bmod q\). The absolute residue
exclusion says that no other pair cancels. A triple can
cancel only when \(r^3=d\) or \(r^3=-d\bmod q\): the triples
containing both \(r,-r\) would otherwise require a zero
spectator, already excluded.

The exceptional triples may be removed before Cauchy,
without imposing any additional conjecture. At fixed
\(p,d,q\), inert cubing fixes at most two top \(q\)-rows
\(r^3=\pm d\). Choose the top roots in these rows in
\(O(B_q^2)\) ways, complete the known nonzero bottom
score by actual binary difference divisors, and recover
the \(s\)-labels from its nonzero actual length. Consequently
after summing \(q,s\) the maximum exceptional profile at
a fixed \(p,d\) is \(O(M^\eta n^2/Q)\).

For the raw total, first choose the true bottom edge
and its \(s\)-label, at \(O(M^\eta n^2)\) cost over all \(s\),
then \(p\) and \(q\) in \(O(PQ)\) ways. Its actual score
determines \(d\bmod q\); hence the exceptional top
\(q\)-row is fixed up to two choices. The two original own
\(p\)-contacts put each top root into a prescribed \(pq\)-cell
from the known bottom endpoints. Their choice costs
\(O(B_{pq}^2)=O(M^\eta n^2/(P^2Q^2))\).
Thus the raw exceptional total is \(O(M^\eta n^4/(PQ))\).
The \(p,d\)-only square mean is at most
\(M^\eta n^6/(P Q^2)\), and the true mixed comparison with
the unrestricted outer profile costs
\[
                  O_\eta\left(M^\eta\sqrt{T n^6/(P Q^2)}\right).
\]
Relative to its lower \(T/(P(\log n)^{O(1)})\), this is
power-small provided \(P n^6/(Q^2T)\) is power-small,
for example \(b=1/2+\beta\) and \(a<\delta+2\beta\).
The same argument with \(s\) interchanged removes the
other axis's exceptional triples. It uses individual
true marked length labels, never independent unmarked
choices of a divisor. With very small \(a\) these prunes
can also be imposed before taking the two coupled
\(p,d\) projections.

## 3. Explicit q-adic smoothing and the branch parity

Let the actual signed point be \((r,-r+u,b_0,c_0)\),
where \(u\ne0\), \(q\mid u\), \(q>3\), and
\(r,b_0,c_0,b_0^3+c_0^3\) are \(q\)-units. The variables
\(r,b_0,c_0\) are held fixed in the following local
calculation, and \(u\) is the true marked ordinary gap.
In the direction chart \(v_1=1\), put \(v_3=z,v_4=w\),
and eliminate \(v_2\) by
\[
 v_2=-\frac{r^2+b_0^2 z+c_0^2 w}{(-r+u)^2}.
\]
At \(u=0\) put \(B=b_0^2/r^2,C=c_0^2/r^2\) and
\(\ell=B z+C w\), so \(v_2=-1-\ell\). Then
\[
 Q_X(v)=-2r\ell-r\ell^2+b_0 z^2+c_0 w^2,\qquad
 F(v)=-3\ell-3\ell^2-\ell^3+z^3+w^3.
\]
The \(w\)-derivative of \(Q_X\) is a unit at the origin.
Formal Hensel or the \(q\)-adic implicit function theorem
eliminates \(w\), with \(w=-(b_0^2/c_0^2)z+O(z^2)\) at
\(u=0\). The remaining cubic equation in this formal
neighborhood is a power series \(P(u,z)\) with
\[
 [z^2]P(0,z)=-\frac{3b_0(b_0^3+c_0^3)}{2r c_0^3}
                   \in\mathbb Z_q^\times.
\]
Indeed use \(2r\ell=b_0z^2+c_0w^2+O(\ell^2)\) in \(F\).
At \(z=w=0\) before eliminating \(w\), the first-order
\(u\)-terms of \(Q_X,F\) are \(-3u,-6u/r\).
Since their \(w\)-derivatives have ratio \(3/(2r)\),
the residual first-order constant term is
\[
                         [u]P(u,0)=-3/(2r)\in\mathbb Z_q^\times.
\]
Thus the formal preparation at this double point gives a
monic quadratic \(z^2+A(u)z+B(u)\) with \(A(0)=B(0)=0\)
and \(B'(0)\) a \(q\)-unit. Its discriminant is
\(u\) times a \(q\)-unit for every \(u\in q\mathbb Z_q\).
In particular its valuation is \(v_q(u)\), without
requiring \(v_q(u)=1\). The other four reduced directions
are simple after Section 2, and lift over an unramified
extension. At odd \(v_q(u)\) the local quadratic packet
is ramified, so inertia swaps its two directions and
fixes the other four. At even depth there is no such
forced transposition. The proof does not apply when one
of the stated unit conditions or the unique-double
pruning fails.

## 4. Global discriminant squareclass

Take \(X_1,\ldots,X_4\) as independent parameters over
\(\mathbb Q\) and consider the sign character of the
generic degree-six fibre. Its class in
\(\mathbb Q(X_1,\ldots,X_4)^\times/
\mathbb Q(X_1,\ldots,X_4)^{\times2}\)
is determined up to a constant by codimension-one
ramification parity, since the polynomial ring is a UFD.
We compute that parity at all possible divisors.

* **A generic proper subset sum \(D_I=0\), \(|I|=2\) or \(3\).**
  All coordinates, the complement sum \(d\), and all other
  proper subset sums are generically nonzero there, for
  each irreducible component. The two-ratio criterion gives
  just the direction \(X_I\). Use the chart \(v_k=X_k\)
  with \(k\in I\). The differentials of \(L_X,Q_X\)
  in two variables other than \(v_k\) (one in \(I\) and
  one in its complement) are independent. Solving them
  leaves one free tangent coordinate. For its quadratic
  coefficient in the residual \(F\), subtract \(3Q_X/2\)
  to eliminate the linear part. On the tangent quotient
  the resulting form is
  \(\tfrac32(Q_I-Q_{I^c})\), where \(Q_I=\sum_{i\in I}X_i v_i^2\).
  If \(|I|=2\), the tangent variation in \(I\) is the
  gauge direction \(X_I\), and the complement's binary
  restriction to its tangent line is nondegenerate by
  its nonzero cubic weight sum. If \(|I|=3\), only
  the \(I\)-part contributes after the singleton
  complement is eliminated; its tangent restriction
  has radical exactly \(X_I\) (an isotropic vector for a
  nondegenerate ternary quadratic), so the quotient is
  again nondegenerate. To check transversality in the
  parameter, start with the section \(v=X_I\) before
  corrections: \(L_X,Q_X,F\) are all exactly \(D_I\).
  Correct \(L_X,Q_X\) by \(O(D_I)\); the first-order
  correction to \(F\) is \(3/2\) times that of \(Q_X\).
  Thus the residual constant is \(-D_I/2\) modulo
  \(D_I^2\). This is a simple quadratic smoothing, with
  inertia a transposition at each irreducible factor of
  \(D_I\). The pair sums factor over the algebraic
  closure into three distinct linear forms; the
  ternary subset sums are smooth plane cubics and
  irreducible. The different subsets have no common
  components, so all these parity contributions add
  exactly once.

* **A coordinate hyperplane.** Its generic fibre is
  still étale. It suffices to test the rational point
  \(X=(1,1,1,0)\) and its permutations. The tangent
  conic is the union of two lines
  \[
     (v_1,v_2,v_3)=(t,\zeta_3 t,\zeta_3^2t)
       \quad\text{or}\quad(t,\zeta_3^2t,\zeta_3 t).
  \]
  Their intersection is not on \(F=0\), and the
  remaining equation on either line is
  \(3t^3+v_4^3=0\), with three distinct solutions.
  Thus there is no parity contribution at a generic
  coordinate zero.

* **The whole sum \(d=0\).** At its generic point all
  \(X_i\) are nonzero, and \(Q_X|_{L_X=0}\) has radical
  \(X\); in the direction plane it consists of two
  geometric lines through \([X]\). On each line,
  \(F(X+t z)=t^3F(z)\); generically \(F(z)\ne0\),
  since otherwise that line would lie on the Fermat
  cubic surface through the generic \(X\). For example
  over \(\overline{\mathbb Q}\) this nonvanishing is seen
  at \(X=(1,1,1,-\sqrt[3]{3})\), using gauge
  \(z_4=0\) and \(z=(1,\zeta_3,\zeta_3^2,0)\) or its
  conjugate. Hence \([X]\) is the only special support.
  Over the strict local coefficient field adjoin
  \(\delta^3=d\), and in the chart \(v_k=X_k\) put
  \(v=X+\delta z\), \(z_k=0\). The equations become
  \[
      L_X(z)=-\delta^2,\qquad Q_X(z)=\delta,\qquad F(z)=-1 .
  \]
  At \(\delta=0\) the tangent quotient is a
  nondegenerate binary form with two null lines; each
  provides three simple solutions to \(F(z)=-1\).
  The gradients are independent at these solutions:
  the tangent linear equation is transverse, the null
  conic equation is smooth at the nonzero \(z\), and
  the derivative of the cubic along its ray is nonzero.
  These six solutions therefore lift unramified after
  adjoining \(\delta\). Inertia
  \(\delta\mapsto\zeta_3\delta\) permutes the six leading
  vectors by multiplication by \(\zeta_3\); it acts
  as two separate 3-cycles. This contributes even
  sign, hence no whole-sum factor in the discriminant
  squareclass.

Away from these divisors and coordinate zeros the
two-ratio criterion ensures étaleness. Consequently
the generic discriminant is a constant times
\(\prod_{|I|=2,3}D_I\) modulo squares. Evaluate at the
étale fibre \(X=(1,1,1,0)\) just described. Its six points
are the Cartesian combination of the two conjugate
branches and the three roots of \(t^3=-3\) in the
\(v_1=1\) chart. Galois sign comes only from swapping
the two branches (a swap on three points per branch),
because the action on the three cube roots is duplicated.
The class is \(-3\). The product of the ten proper
subset sums at that point has class \(3\), so the constant
is \(-1\).

For specialization, both the intrinsic sign cover of
the degree-six direction scheme and the double cover
obtained by adjoining the square root of the displayed
product are finite étale on the corresponding normal
open base. The generic equality extends there by
normalization; the sample coordinate-zero point lies
in the same étale open because its fibre is simple.
This proves the formula for each actual \(X\) with all
its proper subset sums nonzero. In particular, after
the available primitive and triple prunes, at each
designated large prime of an actual block the squareclass
in (1) has local valuation parity exactly that of its
designated gap: all other pair sums are units by
absolute exclusivity, and all triple sums are units
by Section 2. No additional claim is made about the
other block's triple sums, about forced odd parity of
the marked gap, or about a global paired count.

## 5. Foreign units in the extracted hierarchy

Take the qualitative hierarchy from the
[four-exclusive reduction](paired-both-open-four-exclusive-primes.md#a-hierarchy-many-disjoint-colours-each-itself-a-rich-exact-fibre):
there are \(r\) prime-disjoint colours, each with \(m\)
actual blocks at the same exact level. The two small positive
exponents in this extraction may be chosen independently with
\(r\gg m^2\), by decreasing the within-colour exponent in the
same union bound. For each block the product of its ten nonzero
proper pair and triple subtotals has polynomial height, so it
has at most a constant number of prime divisors in the two
positive-power bands. Draw a directed edge from colour \(C\)
to a foreign colour \(C'\) if any of the \(m\) blocks of \(C\)
has a proper subtotal divisible by either designated prime
of \(C'\). The out-degree is \(O(m)\); the undirected graph
has \(O(rm)\) edges. Turán's bound keeps \(\gg r/m\) colours,
each with all its \(m\) blocks, such that all these foreign
subtotals are units across the retained colours. The exponent
sizes remain positive. This is a thinning of one extracted
hierarchy, not a bound for the original weighted mean.

In particular, if one can supply a representative with at
least one odd marked depth in each of a positive-power number
of colours before this thinning, the resulting representatives
can have linearly independent sign squareclasses: one can
run the same argument with just one such representative per
colour, keeping a constant fraction. For each survivor, its
own odd-depth prime has odd valuation on its class by (1)
and is a unit on every other surviving class. Applying those
valuations modulo two proves independence. This conclusion
is conditional on actual odd-depth supply.

### A conditional depth-one criterion

A sparse ordinary square-divisibility estimate would supply
odd depths before the preceding qualitative thinning. Let
\(W_2(Q)=\sum_{q\asymp Q}\#\{(x,x')\in A^2:x\ne x',\ q^2\mid x-x'\}\),
with the sum over the retained \(q\)-label family. It is enough
to count pairs on common retained root sets, or to use any
larger count such as the one just written. Let \(K_p^{(2)}(d)\)
count genuine inner blocks with marked \(q\)-depth at least
2 and the usual \(p,s\)-contacts, summing over \(q,s\). For
fixed \(p,d\), choose the tagged top pair as one of the
\(W_2(Q)\) options. Its score fixes the complementary nonzero
bottom score, which has divisor-many lifts; the other mark
\(s\) is then a divisor of the true nonzero bottom length.
This gives \(\sup_{p,d}K_p^{(2)}(d)\ll M^\eta W_2(Q)\).
For the raw count, choose a tagged top pair, and then \(p,s\)
in \(O(PS)\) ways. The two bottom choices have respective
light caps \(B_p,B_{ps}\), so
\[
 \sum_{p,d} K_p^{(2)}(d)\ll M^\eta n^2W_2(Q)/P.
\]
Consequently the actual mixed mass of this high-depth family is
at most \(M^\eta\sqrt{T n^2 W_2(Q)^2/P}\) by Cauchy,
since \(p\mid d\ne0\) gives only boundedly many labels in
the unrestricted outer square sum. Thus it is negligible
against \(T/(P(\log n)^{O(1)})\) if, for some fixed \(\xi>0\),
\[
 W_2(Q)\le n^{3/2+(\delta-a)/2-\xi},\qquad
 T\ge n^{5+\delta},\quad P=n^a.
\]
The same criterion on the other axis makes both retained
marks have depth exactly one. This argument uses actual
integer score completions and does not prove the required
square-divisibility estimate for general inputs.

At critical height \(M\asymp n^2\), \(Q=n^{1/2+\beta}\),
the number (with prime labels) of possible nonzero ordinary
lengths here is \(O(M/Q)\). Thus a pointwise difference
multiplicity bound \(r_{A-A}(h)\le n^{\beta+(\delta-a)/2-\xi}\)
for all such \(h\) is sufficient. In contrast, even the
ordinary energy bound \(E_+(A)\le n^{2+o(1)}\), used just
with Cauchy on these lengths, gives only
\(W_2(Q)\ll n^{7/4-\beta/2+o(1)}\). This is not the required
exponent for small \(\delta,\beta\).
