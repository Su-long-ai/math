# True third-digit ternary stars and exact cross-book aliases

The [actual two-star books](polynomial-native-theta-and-fourth-books.md)
have two useful unconditional properties. A fixed true star
level has only a divisor-sized number of leaves per prescribed
triple of genuine third-digit lanes; there is no physical
length loss in this ternary version. Separately, the two
**exact** star levels give an absolute cross-book de-aliasing
bound, and at a fixed true short score even the aggregate
over all independent owner levels has divisor-sized
coefficients. Neither assertion bounds the total sum over
unassigned lane triples or all independent short scores.

Use actual \((p,r;x,u)\), real native squared contacts with
unit derivatives, and the common-sign injective piece of
\(f(X)=X^3+kX\). Put \(D=f(x)-f(u)\ne0\).
A star centred at the actual \(y\) has real ternary score
\[
                   K=f(y)-D=f(c)+f(v)-f(d)
\]
and true terminal score \(V=f(v)-f(d)\ne0\); its genuine
native contacts include \(r^2\mid v-d,c-u,y-x\).
The two true stars in a book have levels
\(K_1=f(y_1)-D,K_2=f(y_2)-D\) and the literal
short score \(\Lambda=f(y_1)-f(y_2)=K_1-K_2\ne0\).
The true graph degree caps and deterministic completion choices
are those of the book construction. All coefficients and actual
coordinates have polynomial height in \(M\asymp n^2\).

## 1. Delete the actual image levels before exposing the unknown owner

The original source with \(K=f(\gamma)\) for some integer
\(\gamma\) costs at most \(O(M^\eta n^2\mu)\), with
\(\mu\ll M^\eta n/Q\).
Choose actual \(x,y\), attach \(r\) by their genuine nonzero
native gap, and use
\[
                        f(u)-f(\gamma)=f(x)-f(y)\ne0 .
\]
This is a nonzero true binary cubic difference at polynomial
height, with divisor-many possible \((u,\gamma)\), even
when \(\gamma\) is not an actual root in \(A\). Then choose
\(c\) in its actual native row at cost \(\mu\) and use
its nonzero exact target for \((v,d)\) by binary divisors.
The own prime attaches from \(x-u\). The signed root
\(\gamma\) is permitted anywhere; only its polynomial
height matters. For a source above \(n^{3+\varepsilon-o(1)}\)
this is negligible. Reapply the real book extraction to
the surviving source if necessary. In particular for
pure cubes this deletes every actual integer cube,
consistent with the earlier cubeclass cut.

Because \(f\) is an integral monic polynomial, an actual
integer \(K\) outside its full integer image is also
outside its **rational** image. This elementary fact is
needed below, not an assumption on a lattice normal.

## 2. Specified third-digit star lanes are divisor-thin

Fix the real \(y,K\) and any one set of three actual
prescribed classes for \((c,v,d)\) modulo \(m=r^3\);
optionally take \(m=pr^3\) with genuine own row labels.
Write the coordinates \(A_i+m z_i\), with
\(|z_i|\ll L=1+M/m=o(r)\) in the critical band.
The exact scalar equation implies the linear Taylor
congruence mod \(r^3\) after division by \(m\).
Its lattice in \(\mathbb Z^3\) has index \(r^3\)
because a coefficient is a unit. Its signed terminal
coefficients are opposite modulo \(r^2\), since the
real two terminal endpoints match at that depth.
No good property of the artificial ambient points
is assumed beyond this linear detector.

The lattice coset in the physical box cannot span
rank three: three independent differences of length
\(O(L)\) would have determinant \(O(L^3)=o(r^3)\)
but generate a sublattice of index divisible by \(r^3\).
If the span is rank zero, there is at most one point.
If rank one, restrict the true cubic to its rational
affine line. It cannot vanish identically **on a
line through an actual nondegenerate leaf**. Indeed
in signed coordinates \((c,v,-d)\) it is a sum of
three identical odd cubics. Along a rational line
exactly two direction components would have to be
nonzero and opposite: one nonzero component is
impossible by the cubic term, and three are
impossible by exponent-three Fermat. The quadratic
coefficient for those two components would force
their signed intercepts to cancel. But at an
actual leaf that would identify two opposite actual
roots (or would require a sum of two roots on one
real nonzero-sign piece to be zero). Both are
excluded. Thus such a rational line gives at most
three actual leaves.

For rank two, let \(b=(b_c,b_v,b_d)\) be the primitive
normal of the affine span. The two dimensional
direction lattice for the congruence has covolume
\(\|b\|r^j\), where \(r^j\) is the image size of the
linear congruence restricted to the primitive normal
plane. Two independent differences of length
\(O(L)\) give \(\|b\|r^j\ll L^2=o(r^2)\), so
\(j\le1\). The usual annihilation argument (subtract
a Bezout vector paired to one by the primitive
normal) makes the signed derivative word a unit
multiple of \(b\) modulo \(r^{3-j}\). Hence
\(b_v+b_d\equiv0\pmod{r^2}\); its size is
\(o(r^2)\), so \(b_v=-b_d\) literally. Both
\(b_c,b_v\) are nonzero by the actual unit derivative
condition. In the **actual** coordinates the
plane therefore takes the form
\[
                        b_c c+b_v(v-d)=B
\]
with polynomial-height integer \(B\). The actual
nonzero ordinary gap \(h=v-d\) divides
\(K-f(c)\). Clearing denominators in the plane
identity gives the exact divisor constraint
\[
                    h\mid b_c^3 K - B^3-k b_c^2 B .
\]
The right side is nonzero: its vanishing would put
the true \(K\) in the rational, hence integer,
image of the monic \(f\), just deleted in §1.
Divisors fix the actual \(h\), the plane fixes
\(c\), and then the **exact nonzero** score
\(K-f(c)\) completes the true terminal pair.
We obtain the uniform genuine lane bound
\[
          \boxed{O_\eta(M^\eta)\quad
          \text{actual leaves per prescribed lane triple}.}
\]
This proof counts arbitrary actual subsets/weights
bounded by one. It does not assume a supplied plane:
the only dense plane is a consequence of the
actual lattice and physical height.

Thus a star with \(t\) genuine leaves occupies
\(\gg M^{-\eta}t\) different actual third-digit
lane triples. Any adaptive menu of \(J_1\) lane
triples for the second leaf after a fixed true
anchor, second centre and first whole edge
can also be deleted globally at cost
\(O(M^\eta H\mu J_1)\): choose the second centre
in the true native row and apply the star bound.
This is below the full book surplus when
\(J_1 n^\Gamma<n^{\varepsilon-\xi}\) with margins.
If the **actual** short score \(\Lambda\) itself
is prescribed in a menu of size \(J_2\) after
the first edge, each such value fixes the second
centre by injectivity, giving instead
\(O(M^\eta H J_1 J_2)\).
Neither short menu has been extracted from the
generic books.

## 3. Independent exact book aliases

For a book \(\mathfrak B\) let \(S_i(\mathfrak B)\)
be the actual terminal score set of its two stars,
indexed by their genuine \(c\)'s. This indexing is
one-to-one because \(V_i=K_i-f(c_i)\) and \(f\)
is injective on actual roots. Each leaf represents
a chosen actual completion. The two-star product
is on genuinely disjoint leaf roles, or must be
restricted to the actual nondegenerate pairs.
Any artificial duplicate selection of a different
sub-book of the same real edges is not counted
as a separate tuple.

For two books, at an axis with actual unequal
\(K_i,K_i'\), every common terminal score gives
\[
                        f(c_i)-f(c_i')=K_i-K_i'\ne0.
\]
Hence that axis has only \(M^\eta\) common score
labels by the **exact** binary cubic divisor bound.
At one axis with equal levels the trivial upper
is the smaller actual star size. In particular
different literal short scores \(\Lambda\ne\Lambda'\)
cannot have both axes resonant, since
\(K_1-K_2=\Lambda\) and \(K_1'-K_2'=\Lambda'\).

For example in the two real phase coordinates set
\[
   P_{\mathfrak B}(\alpha,\beta)
     =\sum_{V_1,V_2}w_{V_1,V_2}
                     e(\beta V_1+\alpha(V_1-V_2)),
\]
over the true book products with \(|w|\le1\).
Exact orthogonality gives cross inner product
bounded in absolute value by the product of
the two exact score intersections just described.
Thus it is divisor-sized off **both** equal-level
axes and at most divisor times one star size
when exactly one axis is resonant. It is not a
pointwise convolution comparison and says nothing
about inserted arbitrary modular aliases.

There is a stronger aggregate result for a
**fixed actual nonzero** \(\Lambda\): once the two
actual directed terminal scores \(V_1,V_2\) are
specified, every true output has
\[
                  f(c_1)-f(c_2)=\Lambda-V_1+V_2\ne0 .
\]
Recover \((c_1,c_2)\) at divisor cost, and
\((y_1,y_2)\) by their exact binary difference
\(\Lambda\) at divisor cost. Now compute the
literal \(D=f(y_1)-f(c_1)-V_1\), and recover
the **actual** \((x,u)\) from that true nonzero
binary score. The native prime attaches from
the genuine \(y_1-y_2\), the own prime from
\(x-u\), and both terminal chords recover from
their exact nonzero scores. Therefore the
aggregate actual coefficient at \((V_1,V_2)\)
over **all independent** owner scores and
copies of true states at this \(\Lambda\) is
\(O(M^\eta)\). In particular the exact two-variable
squared norm of this fixed-\(\Lambda\) aggregate
is at most a divisor factor times its actual
mass, provided each actual tuple is counted
with bounded weight rather than duplicated
as arbitrary sub-books. A single prescribed
\(K_i\) at this same \(\Lambda\) also gives
only divisor-many actual spine states: the
literal \(y_i\) is known from its binary tag,
then \(K_i\) fixes \(D\) and the real owners.

This does not control the sum over all independent
\(\Lambda\)'s. For any ordered long pair, many
different literal native short scores might still
occur, each with only a few independent owner
levels. The bound on the fixed-\(\Lambda\)
alias is not an upper on that many-score
incidence problem.

## 4. The common affine jet for two independent owner scores

At the same *literal* \((y_1,y_2)\), consider two
true books with owners \((x,u),(x',u')\), at the
same native prime but distinct exact \(D,D'\).
If on either fixed axis their terminal scores
agree modulo \(r^4\), write the two actual
mates as \(c=u+r^2a, c'=u'+r^2a'\). The exact
owner identities imply the common linear rule
\[
     f'(u')a'-f'(u)a
             \equiv(f(x)-f(x'))/r^2\pmod{r^2}.
\]
The numerator is a genuine binary score
difference divisible by \(r^2\), since both
actual owners belong to the literal centre's
square-native row. The right side is **the
same** on the two star axes: the exact known
difference of their levels is \(D-D'\).
For a given actual first mate the second one
is pinned literally, by the derivative unit
and the true physical normalized range
\(O(M/r^2)=o(r^2)\). Thus a fixed actual book
has no internal multiplicity of its true
terminal score residues beyond the true
completion bound, and two independent books
have at most one paired mate per first mate
at this precise residue. This is weaker than
the exact divisor bound of §3 and does not
make the modular intersection divisor-sized.
The same linear map can still pair many
different first mates, so no generic signed
bound follows from the jet alone.
