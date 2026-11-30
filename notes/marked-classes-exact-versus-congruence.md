# Independent defect classes: an exact-level example and the missing carry

Neither example below is an extremizer. The first has the **exact integer
cubic level** but only four retained blocks per colour, all on known lines.
The second has **power-many retained blocks per colour**, the exact
integer quartic, actual positive roots and two correct prime-adic digits
at both crossed primes, but its integer cubic subtotal is **not** the
prescribed level. They must not be combined.

Take \(M=n^2\), a fixed \(k_0\ge1\), small fixed \(a,\beta>0\) with
\(a+3\beta<1/2\), and \(p\asymp n^a\), \(q,s\asymp n^{1/2+\beta}\).
Choose \(r=\lfloor n^\rho\rfloor\) disjoint pairs of crossed primes, all
\(2\bmod 3\). Here and below \(\rho>0\) is sufficiently small in terms
of all fixed margins and \(k_0\). The prime number theorem in the fixed
progression suffices. Write \(L=qs\) in its own colour.
All roots can be put in one \(A\subset[1,M]\) of size \(n\), on which
**for every chosen colour** both \(x^2\bmod L\) and \(x^3\bmod L\) are
injective. No claim about every retained set in the record is needed.

**Two simple counting rules.** At fixed \(d\ne0\) and for pure cubes,
[the exact quartic fibre lemma](both-open-whole-defect-squareclass.md)
gives only \(M^{o(1)}\) possible \(H\) for each signed squareclass
of \(N_d(H)=H(4d-H^3)/3\ne0\). After \(K\) choices, at most
\(O_{k_0}((1+K)^{k_0}M^{o(1)})\) more \(H\)'s would create a product
of at most \(k_0\) distinct selected classes equal to the identity;
discard them, and discard any previously used \(H\) and the zeros of
the quartic. Second, once a compatible set of roots of size \(o(n)\)
has been chosen, fill it to \(n\) greedily. One old root forbids at
most four ordinary residues per product \(L\) to keep squared cells
distinct. Thus a step forbids \(O(rn(1+M/n^{1+2\beta}))=o(M)\) roots
if \(\rho<2\beta\). Cube-score injectivity then follows since cubing
permutes both prime residue fields. This padding argument does not
claim high eighth energy or impose the optional light-row deletions.

## 1. One exact integer level; four distinct retained blocks per colour

Use the actual affine family from the
[long fixed-level witness](long-affine-cubic-projection-witnesses.md):
\[
 z_i=A_i t+B_i G,\quad A=(484,1587,243,1600),\quad
 B=(4389228,-557271,-6356119,0).
\]
For signs \(+,+,-,-\) the exact level is
\(d=341175620251648000000\,G^3\) and the ordinary defect has nonzero
slope \(228\) in \(t\). Choose \(G=p g\) with \(g\) a prime in a fixed
short proportional interval about \(M/(2\cdot10^{10}p)\); choose \(t\)
near \(10^7G\) in a fixed short proportional interval. All four actual
roots are positive and at most \(M\) (shrink the windows if needed).
Take \(p\mid t\). Thus both own contacts are real for any of the
orientations below. All four roots are then **zero in the own \(p\)-row**,
not units. The nonzero \(d\asymp M^3\) is a unit at all chosen crossed
primes for sufficiently large \(n\).

Choose the ordered pair of opposite slots marked at \(q\) to be one
of \(13,24,14,23\), and mark its complementary opposite pair at \(s\).
The residue of \(t/G\) at either prime is prescribed by the designated
gap. Here are exact ordinary root values \(z_i/G\) at each such rational
contact; a denominator shown outside a tuple applies to all entries.

| contact | \(t/G\) | four values at that contact |
| --- | --- | --- |
| 13 | \(-10745347/241\) | \((-4142944000,-17187168000,-4142944000,-17192555200)/241\) |
| 24 | \(-42867\) | \((-16358400,-68587200,-16772800,-68587200)\) |
| 14 | \(3933\) | \((6292800,5684400,-5400400,6292800)\) |
| 23 | \(-90607/21\) | \((48320000,-155496000,-155496000,-144971200)/21\) |

Each row has only the designated repeated absolute value, and the four
absolute-value **sets** are pairwise disjoint. These assertions therefore
persist modulo every sufficiently large crossed prime, after scaling by
the unit \(G\). Within one colour, using all four possible orientations
makes the four blocks' \(q\)-rows disjoint up to sign; within a block its
one repeated \(q\)-pair is separated at \(s\).

For each orientation there are \(\gg J=M/(pL)\) possible parameters
in the window, along one progression. From each choose one, imposing
the first counting rule above on its injective \(H(t)\). To guarantee
the same input works in *all* selected colours, reserve the four table
rows' values up to sign at each labelled prime. When choosing a block,
at every **foreign** prime require its four roots to avoid those reserved
values, all earlier nonreserved root values up to sign, zero, and
collisions up to sign among its own four roots. Each condition costs
\(O(1+J/n^{1/2+\beta})\) parameters for each forbidden residue: the
current progression is a unit progression at the foreign prime, and
all slopes and signed differences of distinct slopes are nonzero.
There are \(O(r^2)\) conditions at a stage. These losses and the class
deletions are \(o(J)\) for small \(\rho\). Coinciding actual roots can
also be avoided at the cost of \(O(r)\) choices. After padding, the
two true marked primes in each block therefore split its \(N_d(H)\),
the \(4r\) classes have no prescribed bounded-length product relation,
and the four actual blocks per colour have distinct squared \(qs\)-cells,
at the *same exact* \(p,d\).

A variant retains genuine nonzero **own** residues with a *fixed* own
prime, not a polynomial band. Take \(p=433,\ p\nmid G\) and
\(t\equiv36G\bmod433\): the four residues are
\(G(11,409,409,11)\). Use \(q\)-contacts 13 and 24 only (each has the
other as \(s\)-contact). The own pairs 14 and 23 both match in nonzero
rows. This gives **two** retained blocks per colour at exact \(d\).
The same proof and choice \(G\asymp M/(2\cdot10^{10})\) apply.

**Limit of this mechanism:** one fixed nonautomatic affine orientation
fixes \(t\) modulo both \(q,s\), and hence all four root cells modulo
\(qs\). It cannot give two retained blocks in that orientation.
Changing the pairing removes this obstruction only a bounded number
of times. These are line-supported examples; they do not survive the
known line cut, nor prove anything about the supply of generic exact
blocks. In particular neither variant has all the record hypotheses.

## 2. Many blocks per colour; two digits, but not the exact integer level

This example has a polynomial-band own prime and may keep its roots
units there. Choose \(d=p l\) near \(0.1205 M^3\), where \(l\) is prime
and the window is fixed and sufficiently narrow. It is a unit at every
crossed prime. Near these normalized reference values
\[
   H=.20M,\quad u=v=.10M,\quad x'=.15M,\quad y=.55M,
\]
the actual continuous subtotal
\(F=D_u(x')+D_v(y)\), \(D_w(j)=(j+w)^3-j^3\), is \(0.1205M^3\)
at the reference point; its derivative in \(y\) is positive and
\(\asymp M^2\). Take sufficiently narrow fixed windows for \(H,u,x'\).
For all choices there, \(F=d\) has a unique real solution \(y_*\)
in a fixed interval about \(.55M\), with all four roots strictly inside
\([1,M]\). This follows by monotonicity and continuity, with nonzero margins.

At each designated prime \(\pi=q,s\), choose a nonzero row \(H=h_\pi\)
with \((4d-h_\pi^3)/(3h_\pi)=w_\pi^2\ne0\) and \(w_\pi\ne\pm h_\pi\).
There are \(\pi/2+O(\sqrt\pi)\) available rows: for the quadratic character
apply the complete [Weil bound](https://doi.org/10.1073/pnas.34.5.204) to
the squarefree quartic \(H(4d-H^3)/3\) in characteristic \(>3\) not
dividing \(d\); the unit and \(w_\pi\ne\pm h_\pi\) exclusions cost \(O(1)\).
Freeze the rows and the choice of square roots per colour. Choose
\(m=\lfloor n^\rho\rfloor\) exact \(H\)'s per colour in the real window
using \(H\equiv0\bmod p,\ H\equiv d\bmod3,\ H\equiv h_q,h_s\bmod q,s\).
There are \(\gg M/(pL)\) choices per position, and \(N_d(H)\) is integral.
Apply the class counting rule globally to all \(rm\) positions.

For each such \(H\), take \(u\) in its window with \(u\equiv0\bmod q\),
\(u\equiv H\bmod s\) and put \(v=H-u\). With \(\gg M/L\) choices this
can avoid every foreign label dividing either \(u\) or \(v\), and can
avoid \(p\mid u\). Now \(x=x'+u,\ y'=y+v\) give the stated true lengths.
The \(q\)-classes of \(y,y'\) are \((w_q-h_q,w_q+h_q)/2\), and the
\(s\)-classes of \(x',x\) are \((w_s-h_s,w_s+h_s)/2\). Each such pair
consists of nonzero, distinct entries with distinct squares. This pins
the true centres at the designated primes, not just a pair of signs.

Choose a free common \(q\)-row of \(x',x\) fresh up to sign among earlier
top rows, different from the fixed bottom rows up to sign. Similarly take
a free common \(s\)-row for \(y,y'\) fresh and away from the fixed top
rows. These choices are ample. With those four endpoint residues fixed
at \(q,s\), the exact integer polynomial \(F\) already equals \(d\)
modulo both primes by the centre identities. At \(q\) the derivative
in \(y\) is \(3v(2y+v)\not\equiv0\); the top polynomial \(D_u(x')\bmod q^2\)
only depends on \(x'\bmod q\) since \(q\mid u\). Thus the required
residue of \(y\bmod q^2\) is uniquely lifted. At \(s\) the symmetric
argument lifts \(x'\bmod s^2\) since \(3u(2x'+u)\) is a unit.
First choose actual \(x'\) on its resulting progression modulo \(qs^2\),
avoiding \(x'\equiv0,-u\bmod p\). Then \(y\equiv x'+u\bmod p\)
also gives \(y'\equiv x'\bmod p\); all four own roots are units.
The progression for \(y\) has modulus \(p s q^2\ll n^{a+3/2+3\beta}=o(M)\).

The choices may be made simultaneously cell-injective. At every foreign
prime reserve the preassigned fixed top or bottom rows and reject each new
endpoint if it equals a reserved or earlier endpoint up to sign; also
exclude coincidences up to sign within this new block there. For top
versus bottom pairs do this when \(y\) is chosen, for the two top roots
when \(x'\) is chosen; the two top/bottom differences at a foreign
prime are nonzero by the choice of \(u\). At the current primes the
fresh-row choices already separate the new block in squared \(qs\)-cells
from earlier blocks of this colour; earlier foreign blocks avoided the
reserved rows. A prior foreign block could coincide with a new free row,
so exclude its rows as well when choosing free rows. At most \(O(r^2m)\)
specific foreign residues are excluded in either actual root progression.
On \(N_0\) consecutive steps of that progression each costs
\(O(1+N_0/n^{1/2+\beta})\). For \(x'\) the full window has polynomially
many steps (\(\asymp M/(qs^2)\)); for \(y\) take just the
\(N_0\asymp n^{5\rho}\) steps nearest \(y_*\).
With \(5\rho<1/2-a-3\beta\) and all preceding margins, exclusions
(including actual repetitions) do not exhaust either window. Discard the
at most two exact integer solutions in the \(y\)-progression *deliberately*.

After the same padding, all these actual integer blocks on one \(A\) have
their true marked gaps and centres, independent exact \(N_d(H)\) classes,
and actual cubic subtotals \(F\) obeying simultaneously
\[
 F\equiv d \pmod{p(qs)^2},\qquad
 0<|F-d|\ll M^2\,p s q^2 n^{5\rho}=o(M^3).
\]
The first modulus is larger than the root height \(M\). The integer level
has nevertheless not been recovered. No assertion is made about a square
modulo the entire unmarked length product \(uv\) for the *prescribed*
\(d\), about record primitivity of all cross-colour chord pairs, or about
concentration giving the required excess eighth energy. This shows why
the independent class pattern and even the displayed stronger two-prime
readback alone cannot supply a contradiction. A new estimate has to keep
the exact quotient \((F-d)/(p(qs)^2)\), the unmarked length factors, or
equivalent information rather than treating those digits as the level.

### Quantitative carry spread, without deleting the exact solutions

At one position condition on its \(d,H,u\), its chosen local rows and the
past positions. **Before** deleting any exact solution, the construction
offers \(\gg (M/(qs^2))n^{5\rho}\) distinct admissible pairs \((x',y)\):
there are that many \(x'\)-steps without the factor \(n^{5\rho}\), and
each admissible \(x'\) has \(\gg n^{5\rho}\) choices of \(y\) on its own
progression near its own real root. Put \(C=(F-d)/(p(qs)^2)\), an exact
signed integer. After prescribing just \(C\), all these possibilities
satisfy one **positive definite** inhomogeneous binary norm
\[
 u(2x'+u)^2+v(2y+v)^2=
       \{4(d+C p(qs)^2)-u^3-v^3\}/3.
\]
Here \(u,v>0\); a nonpositive or nonintegral right side gives no
admissible pair. A positive realized right side has polynomial height,
so the [uniform elementary norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform)
leaves \(M^{o(1)}\) actual pairs in the entire box, even without the
congruence restrictions. Thus the constructed pool takes at least
\[
          M^{-o(1)} n^{1/2-3\beta+5\rho}
\]
different carry values. Any list of \(J\) carries supplied before these
two centres catches a fraction at most
\(O_\eta(M^\eta J n^{-1/2+3\beta-5\rho})\), in particular for the
list \(\{0\}\). This is about the explicit *model pool*, not a claim
that an arbitrary input set \(A\) samples that pool uniformly.

The [standard-library fixture](../experiments/marked_class_carry_checks.py)
checks the four exact table rows, the modulus 433, both simple square-root
lifts and the integer carry norm. For example it constructs the four
integer roots \((x,x',y,y')=(4742,4731,8422,8456)\) at \(p,q,s=5,11,17\).
The prescribed \(d=199895700\) and the actual \(8004451965\) are different
but congruent modulo \(5(11\cdot17)^2=174845\); their carry is \(44637\).
This small fixture tests identities and residues, not the asymptotic windows.

## 3. A geometric consequence for the genuine many-colour extraction

This part uses the [genuine exact-level hierarchy](paired-both-open-four-exclusive-primes.md),
not either example. Assume \(n\ge M^\sigma\) and take its \(r\) mutually
prime-disjoint colours, each with \(m\) actual root-disjoint blocks. Fix
one actual root role \(x\) throughout and take \(u,v\) the designated top
and bottom lengths. Let \(\mathcal S\) be *any* part of these \(rm\)
positions. Suppose each projection \((x,u)\) and \((x,v)\) from this part
satisfies some nonzero bivariate polynomial of total degree at most
\(D\ge1\), where \(D\le M^{O(1)}\). The equations may be selected after
all the points are known, with no coefficient-height bound. Then
\[
         |\mathcal S|\ll_{\sigma,b,b'} rD^2 + mD^3 ,
         \qquad q\asymp n^b,\quad s\asymp n^{b'} .
\]

Indeed one of the equations for the first projection can be replaced by a
nonzero integer \(P(X,U)\) of the same degree whose logarithmic height is
\(O(D^3\log(2MD))\). The evaluation matrix on the actual projected integer
points has \(O(D^2)\) columns and entries of size \(M^{O(D)}\). A
nontrivial real or complex kernel implies an integer kernel vector with
coordinates bounded by its maximal-rank minors, using one free column and
Cramer's rule; rank zero is even simpler. Remove the largest common power
of \(U\) from its terms, harmless since every actual \(u\ne0\). Therefore
\(P(X,0)\ne0\). In exactly this way get \(Q(X,V)\) with \(Q(X,0)\ne0\).
A \(q\)-prime failing to see a nonzero polynomial \(P(X,0)\bmod q\)
must divide one nonzero integer coefficient of that indicated height.
The number in its band is \(O_{\sigma,b}(D^3)\) by logarithms, and
likewise for \(s,Q\). The implicit constant also depends on the degree
exponent in \(D\le M^{O(1)}\) and the fixed root height exponent.
Since the original colours have disjoint prime supports, these exceptions
cost at most \(O_{\sigma,b,b'}(mD^3)\) positions.
In every other colour \(q\mid u,\ s\mid v\) put the *same actual root*
\(x\) into at most \(D\) ordinary rows at each of these primes.
There are at most \(D^2\) ordinary \(qs\)-cells; each admits at most a
single value of \(x\) by the common retained injection, and no \(x\) occurs
twice within this selected colour. Summing gives the claim.

In particular the bound applies to each affine algebraic curve of degree
at most \(D\) in the four-root coordinates: the closure of each indicated
linear projection has dimension at most one and degree no larger than
the curve degree (intersect with a generic pullback of a line and use
Bézout); a collapsed point also has a linear equation. Reducible curves
are handled by multiplying the component equations. Thus a list of \(J\)
curves, even adaptive, of arbitrary genus and height, cannot cover a
fixed fraction of the genuine extracted blocks unless
\(J(D^2/m+D^3/r)\gg1\). For example, if \(r,m\ge n^\rho\), use
\(D,J\le n^{\rho/5}\): then this fraction is \(O(n^{-\rho/5})\).
The implication is one-way: an upper on the remaining genuine energy
would require, for instance, deriving such a cover from excess energy.
No such cover is asserted here.
