# Class three with at least two connected ninth heads and a low head

**Supplied-cut avoidance only.** At critical height \(M\le n^{2+o(1)}\)
and fixed \(\delta>1/12\), a levelwise class-three four-score divisor of
the remaining mixed types below cannot capture a substantial original
stock when \(T\ge n^{5+\delta}\). A class-three cut with a triple-plane
head, exactly one ninth, or exactly two ninths and two order-one heads is
covered separately:
[triple/one](https://github.com/Su-long-ai/math/blob/0f7e68a1cd6a5b4ad3961a1bdfbe33491e242c96/checkpoints/original-cubic-triple-plane-or-one-connected-ninth.md),
[two](https://github.com/Su-long-ai/math/blob/a0549b0984f753d001bf9ae4032142c303182697/checkpoints/original-cubic-exactly-two-connected-ninths.md).
There is no general supply theorem here. In particular the unrestricted
eighth-moment claim has not been proved.

## 1. Arithmetic and palettes

Use the true-root and dyadic \(T,R,Q_0\) conventions of
[quadric anchor colours](https://github.com/Su-long-ai/math/blob/42169239c4575b05b681e813e165b40a3d02d3c4/checkpoints/original-quadric-anchor-colours.md).
We retain the fixed signs by the usual odd integral depression
\(g(t)=t^3+\kappa t\); finite exceptional roots, opposite internal
pairs, singular levels, and finitely many exceptional anchors per
level have the same payment as there. In particular fixing one actual
root in a true four-total costs \(Ln\). Write \(L=n^{o(1)}\) and
\(R=n^{1+\delta+w+o(1)}\) with \(w\ge0\), absorbing floors into \(L\).
We may lower the declared excess to this fixed \(\delta\). On any
retained substantial stock the same \(T,R,Q_0\) give, at each chosen
head, \(Nrs\ge T/(LR)\), \(Nr\le n^3\), \(s\ge T/(LRn^3)\),
\(I\ge Ns/L\). The number of levels is at most \(LQ_0=LT/R^2\).
For connected ninth heads put
\[
 J=1+\frac{M^{1/9}n^6}{TR},\qquad
 J_1=n^\eta\left(1+\frac{M^{1/9}n^{9/2}}{T^{1/2}R^{3/2}}\right),
\]
with fixed \(\eta>0\) sufficiently small. A genuine selected ninth
determines the cubic section up to scale and its ternary score. Choose
a monomial gauge which sets to zero a surviving pure cubic whose true
coefficient is zero; all such gauges below do this. In the bounded
rational coefficient setting a coefficient normalizer nonzero for the
actual level and surviving that head is allowed. As usual real rational
polynomial-height gauges come from fixed-degree rational evaluation
minors, not any bound for arbitrary complex coefficients.

The unchanged palette from §2 of the cited note gives \(LJ\) classes
for any one fixed normalized tuple readable at the head. Finitely many
independent such palettes can be taken successively on substantial
stocks. Its list version gives \(LP^2J\) classes for a tuple readable
from at most \(P\) guesses, if a retained affine coefficient really
drifts and \(LP\ll s\). This last quantitative hypothesis is precisely
the \(PN\) term in that proof, which works with the same genuine cubic
curve \(K=H-g((t-b)/a)\) and all selected \(K\)'s distinct. The
spatial \(LJ_1\) bound for nonconstant affine coefficient lines is in
[the ninth-fibre line lift](https://github.com/Su-long-ai/math/blob/6475206c428d204c49090e37308e3b0453ef1cbc/checkpoints/original-multiaffine-ninth-fibre-line-lift.md).
It is applied only to affine vectors with the actual physical
parameter and with distinct true \(K\)'s. In displayed counts below,
\[
 J\le L(1+n^{2/9-2\delta-w}),\quad
 LJ^{11}\ll s,\quad
 LJ^7\ll T^3/(M^{2/9}n^{14}),\quad
 LR n^2 J_1^2\ll T.                                      \tag{1}
\]
The floor terms use \(s\ge n^{\delta-o(1)}\), \(R\le Ln^2\);
the nonfloor terms follow by comparing the displayed exponents.
For the last inequality its nonfloor quotient is
\(L n^{2\eta}M^{2/9}n^{11}/(T^2R^2)\), of exponent at most
\(-5/9-4\delta-2w+2\eta\) after substitution. The very small
\(\eta\) also absorbs the floor term.

Two receivers will be used.

* A direction \(\ell(Y)\) on the other three actual slots, even
  chosen per \(H\), and a true bounded-degree equation
  \(F_H(x,\ell(Y))=0\), are paid by the
  [direction-separated crossing](https://github.com/Su-long-ai/math/blob/0f7e68a1cd6a5b4ad3961a1bdfbe33491e242c96/checkpoints/original-cubic-triple-plane-or-one-connected-ninth.md#1-a-head-with-three-conjugate-planes).
  The exceptional fixed-anchor branches cost \(Ln\); a one-active-slot
  direction gives a dependent pair. A fixed polynomial irreducible
  on the true threefold and bilinear in two independent raw slots has
  \(Ln^2\) points over the whole grid: after fixing the other pair,
  factor \((A y+C)(A z+B)=BC-AD\), with the nonzero RHS paid by
  divisors. Its zero locus and the exceptional zero-leading loci
  are bounded-degree grids; an identically zero two-slot section at
  more than \(O(1)\) fixed pairs would give a common curve factor of
  all four coefficient polynomials, impossible for an integral
  class-three cut. If \(A\) is identically zero, this last fixed-cut
  receiver is not invoked. Gauss's lemma excludes an identically
  zero determinant when \(A\not\equiv0\).
* Suppose at a ninth head the selected curve reads the two true
  numbers \(Z=B_H+a x\), \(W=C_H+d x^2\), where \(ad\ne0\) are
  fixed in each of \(LJ^7\) classes. This is the usual three-moment
  four-edge path receiver: rescale the readings, and together
  with \(K=H-g(x)\) the two endpoint differences prescribe the
  signed differences of the first, second and third moments of
  the four path labels. The original rainbow path argument in
  [quadric anchor colours](https://github.com/Su-long-ai/math/blob/42169239c4575b05b681e813e165b40a3d02d3c4/checkpoints/original-quadric-anchor-colours.md)
  applies exactly; the offsets may be arbitrary with \(H\).
  The two sums/principal product calculation bounds nondegenerate
  paths by \(L\) per pair of endpoints. Thus after negligible
  linear terms \(I\le L N^{1/2}Q_0^{3/4}J^{7/4}\), even if a
  right vertex occurs in many classes. Transfer gives
  \(I^4/(N^2Q_0^3)\gg T^3/(L M^{2/9}n^{14})\), contradicting (1).
  The availability of **both** readings is required; no standalone
  additive quadratic angular estimate is assumed.

The small auxiliary catalogues with \(J^3\) guesses below are used
at most once for any single invariant in this list rule, and return
\(LJ^7\) classes. Two rank-one invariants later use *independent*
single-valued catalogues as input, not the output of one list as
input to the other.

## 2. An order-two plane

The order-two head is \(x\). Modulo the true score its cubic top
is \(x^2(\sum_j b_j y_j+d x)\), its quadratic part is divisible
by \(x\), and its actual connected plane direction is therefore
the projection of the vector
\[
                       (b_j x^2+c_j x+e_j)_{j=1}^3.        \tag{2}
\]
The fixed-boundary budget leaves either three connected ninths,
or two and an order-one head \(y_i\). In the latter case the top is
\(x^2y_i\) after normalization, a shared nonzero ruler of the two
ninth heads. If there are three, use the pure \(x^3\) ruler when
\(d\ne0\); otherwise at least two \(b_j\) are nonzero, for a
sole nonzero \(b_j\) would make head \(j\) lose the cubic degree.
The surviving \(b_j\)'s link the three normalizations: the two
heads other than \(j\) have \(b_j\) in common. Moreover every
\(b_j,c_j,e_j\) in (2) is unchanged at a ninth head which retains
\(y_j\). If the third coordinate belongs to another low head,
both ninths can still read its coefficients. The unchanged
\(LJ^3\) palette thus contains the full coefficient vector of
(2) in each class. A nonconstant projective map (2) determines
the true \(x\) with bounded ambiguity; the list is much shorter
than \(s\) by (1). Otherwise the direction is fixed on that
level and the first receiver of §1 applies. Zeros of all three
coefficient-polynomials, or isolated degeneracies of a generically
nonzero gauge, have boundedly many anchors.

## 3. Three connected ninths and one order-one head: ruler graphs

The order-one head is \(x\), the ninths \(Y=(y_1,y_2,y_3)\).
The actual level polynomial has form
\[
 P=xA(Y)+x^2 B(Y)+C(Y)+x E(Y)+F(Y)+h(x),                     \tag{3}
\]
where \(A,C\) are homogeneous quadratics, \(B,E,F\) homogeneous
linears, and \(\deg h\le3\). (Use \(P_3|_{x=0}=0\) modulo the
true score.) Join ninths \(k,\ell\) if their common two-variable
chart \((x,y_j)\), \(j\notin\{k,\ell\}\), has a nonzero shared
coefficient among the pure \(x^3\), \(x y_j^2\), \(x^2y_j\), or
the lower \(y_j^2\). The last is unchanged because there is no pure
\(Y\) cubic. All shared coefficients survive with the same value.

If the graph is connected, the unchanged normalized face tuples
for the three ninths supply \(A,B,C\) in a single common scale,
with \(LJ^3\) shape profiles. Each coefficient has support in at
most two of the three \(Y\) slots, appears in at least one of
their faces, and does not drift there. Use this palette below.

If all vertices are isolated, all pure \(x^3\), all \(B\), and all
\(Y\)-diagonals in \(A,C\) are zero. Each mixed coefficient of
\(A\) is nonzero (it is the unique surviving cubic on the opposite
head). The full specialized vectors on heads 1 and 2 are genuine
affine lines in their own normalized charts. At head 1, normalize
by the surviving \(a_{23}=[y_2y_3]A\); the slope ratio of the
\(xy_2,xy_3\) entries reads \(a_{12}/a_{13}\). At head 2 use
\(a_{13}\), and read \(a_{12}/a_{23}\) in the same way. This
calibrates common scale and then absolute slopes on both lines.
The slope of the linear-\(x\) coefficient at head 2 gives \(E_2\)
in that scale, determining the true \(y_1=0\) intercept on the
first line through the \(xy_2\)-coefficient. Reverse for \(y_2=0\).
The two true intercepts and the two slopes give the full polynomial:
terms absent from both intercepts have both \(y_1,y_2\), and are
among the recorded drifts. This costs \(LJ_1^2\) fixed equations
bilinear in \(y_1,y_2\), paid by (1) and §1.

For one edge, let its common surviving slot be \(j\), and write
\(k,\ell\) for its endpoints. In this common normalized scale
the full vectors at \(k,\ell\) are affine: their own leading and
lower pure quadratics in \(Y\), and their own \(B\) entries,
vanish by the missing graph edges. Also \(a_{k\ell}\ne0\), for
otherwise head \(j\) would not be ninth. If one of
\(a_{kj},a_{\ell j}\) is nonzero, the static opposite face supplies
the absolute drift of \(xy_j\). If both are zero and one of
\(c_{kj},c_{\ell j}\) is nonzero, use instead the absolute drift of
the linear \(y_j\). Either absolute slope calibrates the other
line using \(a_{k\ell}\), and the two actual zero-anchor
intercepts are recovered from the slope of linear \(x\) at the
opposite head exactly as above.

Otherwise (3) has the separated form
\[
 P=a(x+\gamma)X_kX_\ell+vX_k+w'X_\ell+U(x,y_j),\qquad
 X_i=y_i+\sigma_i,\quad a\ne0.                              \tag{4}
\]
The shifts are \(\gamma=c_{k\ell}/a\),
\(\sigma_k=E_\ell/a,\sigma_\ell=E_k/a\). The line slopes in the
two unshifted full vectors independently give these three ratios.
At \(X_k=0\) the \(xX_\ell\)-entry vanishes, so its true intercept
along the coefficient line is identifiable without an absolute
slope and gives \(w'\); the reversed intercept gives \(v\).
If either is nonzero, it is now a known drift of the constant
coordinate on the appropriate shifted line, calibrating that
line and then the other by \(a\). This again yields the full
equation from only \(LJ_1^2\) fixed line pairs.

If \(v=w'=0\), first palette \((\gamma,\sigma_k,\sigma_\ell)\)
from the unchanged normalized entries on head \(j\). At head \(k\)
the specialization evaluated at the known \(X_\ell=0\) reads the
whole \(U\) in the common ruler normalization. It is independent of
the anchor, with at most \(LJ\) guesses for the shifts, and the
\(xX_\ell\)-entry genuinely drifts. Thus there are only \(LJ^3\)
shape profiles for the fixed rational function
\(U(x,y_j)/(x+\gamma)\) and the two shifts. Exclude zero factors
\(x+\gamma,X_k,X_\ell\) at fixed-root cost. In the equation,
the rational shifted product \(X_kX_\ell\) then equals a
nonzero level-dependent multiplier of this fixed rational
function. This is exactly the mixed product argument of
[isolated cubic ruler heads, §3](https://github.com/Su-long-ai/math/blob/fd2f8e34d7db68113985552ea8f18e37adc87dc5/checkpoints/original-isolated-cubic-ruler-heads.md#3-two-isolated-heads-and-one-two-head-block):
one pair joint score and multiplicative energy is at most \(Ln^4\)
by shifted-product divisors, the other is at most \(T\) by
forgetting its multiplicative reading. Joint convolution gives
weighted capture at most \(Ln T^{3/4}J^3=o(T)\). This also treats
the one-edge case without an absolute slope.

## 4. Connected ruler graph, double plane or independent top

The homogeneous part on the low head is \(xA+C\). If the head is
double plane, its two generic affine linear factors are conjugate
over the geometric \(x\)-field; there is no degree-two score
ambiguity. For any true selected plane direction \(\ell\),
divisibility \(\ell\mid xA+C\) determines \(x\) unless \(\ell\)
divides both \(A,C\). This exception, if it occurs, is in the finite
catalogue of common constant linear factors. For such a factor
throughout the family, geometric conjugacy forces the two directions
to agree: inertia cannot move a fixed projective linear direction
over \(\overline{\mathbb Q}(x)\). Consequently the directions are fixed
on that level and the whole polynomial depends only on \(x,\ell\).
Indeed the product of the two affine factors with that direction
is a quadratic in \(\ell\) with rational polynomial coefficients
in \(x\), by comparing the raw coefficient of a nonzero loading.
Use the first receiver. This reasoning includes \(A=0\) or \(C=0\)
and generic square at infinity.

For a connected sextic the whole specialized quadric is read
projectively. If \(A,C\) are independent in the same fixed shape
profile, it determines \(x\). Thus only \(A\ne0,C=aA\) and \(A=0\)
remain. All following computations are in the common scale on
the connected parts of the shape graph; fixed bounded choices of
denominator or of zero pattern do not affect a power saving.

## 5. Nonzero proportional quadratic shape

Let \(A\ne0\) and \(C=aA\). Put \(u=x+a\), and rewrite (3) as
\[
             P=uA(Y)+u^2B(Y)+uE(Y)+D(Y)+h(u).              \tag{5}
\]
Here \(E,D,h\) now denote the shifted coefficients. Discard \(u=0\).
If \(D\) has at most one active coordinate, for each such raw
\(y_j\) the integer numerator of \(u\) divides a fixed
polynomial-height integer multiple of \(D(y_j)+h(0)\). This is
obtained by clearing all the fixed coefficient denominators and
the denominator of \(u\) at the level \(H\). A nonzero RHS gives
only \(L\) possibilities for \(u\), and then the remaining true
binary score gives \(L\) possibilities. A zero RHS, unless
identically zero, fixes \(y_j\); if identically zero then \(u\)
is a global factor. These cases cost \(Ln\) per level or contradict
class-three integrality.

Let \(a_{ij}\) be the mixed coefficients of \(A\). In the true
low-head sextic, normalization by the homogeneous part gives the
linear vector \(uB+E+D/u\) in our known scale. At ninth head \(k\)
read the two other \(E\)-entries with translations
\((a_{kj}y_k,a_{k\ell}y_k)\); the corresponding \(D\) entries
are unchanged because (5) has no quadratic term independent
of \(u\). All can be read from the actual specialized polynomial
after guessing the shift and scale catalogue. If some linear
functional on the two surviving entries annihilates
\((a_{kj},a_{k\ell})\) but not both projected \(B,D\), take its
values on \(E,D\) as the new colour. The required row and shift
are contained in the \(LJ^3\) shapes; if the row is nonzero,
the \(u y_j\) or \(u y_\ell\) entry genuinely drifts and the
list rule gives \(LJ^7\) colours. If the row is zero, use one
coordinate instead: its shifted \(E,D\) can be read from the
two unchanged raw coefficients of \(x y_j,y_j\) and the fixed
shape/shift. Indeed \(a_{kj}=0\) and \(C_{kj}=a a_{kj}=0\)
leave both coefficients unchanged. That uses one further
single-valued palette. From the low-head reading in that
colour, multiply by \(u\) to obtain a nonzero equation of degree
at most two for \(u\). By (1) this pays the stock.

We may therefore suppose that each pair of projections of \(B,D\)
lies in the span of the corresponding offdiagonal row of \(A\)
(the zero row spans only zero). Since \(D\) has at least two
active slots, it has all three: if \(D_3=0,D_1D_2\ne0\), the
first two rows force \(a_{13}=a_{23}=0\), contradicting the
third row's ability to contain \((D_1,D_2)\). Symmetry and the
three two-by-two proportionalities now give
\[
 A=\rho(\textstyle\sum r_j y_j)^2+\sum d_jy_j^2,\quad
 B=p\textstyle\sum r_jy_j,\quad D=q\textstyle\sum r_jy_j,
 \qquad \rho q\,r_1r_2r_3\ne0.                              \tag{6}
\]
Indeed the row \(k\) off its diagonal is a nonzero multiple of
the corresponding entries of \(D\); symmetry gives one common
factor. This proof and the next two computations do not require
taking any square roots of coefficients.

If \(d_k\ne0\), use the other two indices \(j,\ell\). At head
\(\ell\) the normalized
\(I=E_k-(a_{k\ell}/a_{j\ell})E_j\) is unchanged after cancelling
the two translations. Guess the \(LJ^3\) shapes at that head;
a mixed coefficient genuinely drifts, so this is an \(LJ^7\)
palette including those shapes. Back at head \(k\), the readings
\[
        Z=E_j+a_{kj}y_k,\quad
        V=h_1+E_k y_k+A_{kk} y_k^2
\]
are genuine coefficients of \(u y_j\) and of \(u\). Therefore
\[
 V-\frac{a_{k\ell}}{2a_{j\ell}a_{kj}} Z^2-\frac{I}{a_{kj}}Z
     =C_H+\left(A_{kk}-\frac{a_{k\ell}a_{kj}}{2a_{j\ell}}\right)y_k^2
     =C_H+d_k y_k^2.                                      \tag{7}
\]
Here \(h_1\) is the coefficient of \(u\) and \(A_{kk}=[y_k^2]A\).
Together with \(Z\), this is the second receiver of §1.

If all \(d_k=0\), write \(L_Y=\sum r_j y_j\). When \(E\) is
proportional to \(L_Y\), (5) lies in \((u,L_Y)\) and §1
applies. Otherwise choose two indices \(k,\ell\) at which the
ratios \(E_i/r_i\) differ and take \(j\) as reference.
Normalize by the common surviving \([u y_j^2]\), so that
\(\rho=r_j=1\), and write \(E_i=2B_0 r_i+e_i\), \(e_j=0\).
In each of heads \(k,\ell\), the opposite ratio \(r_i\) and contrast
\(e_i/r_i\) are readable without any guesses using the \(u y_i y_j\)
and linear-\(y\) times \(u\) entries:
\[
         e_i/r_i=(E_i+2r_i r_h y_h)/r_i
                        -(E_j+2r_h y_h)\quad(h\notin\{i,j\}).
\]
This formula can equivalently be taken in the original variable
\(x\): the additional shift changes \(E\) by a multiple of
\(B\), hence cancels in the contrast; \([u y_j^2]=[x y_j^2]\)
is a raw unchanged scaler. For the computations of the next
paragraph, if \(a\) is needed, it too is directly readable at
both heads in this particular chart as
\([y_j^2]P/[x y_j^2]P\). Thus the few rescalings and the known
shift belong to the **single-valued** catalogue on the opposite
head, not a separate \(LJ^3\) list.

At head \(k\) put \(Z_k=B_0+r_k y_k\) from the coefficient of
\(u y_j\) divided by two and set \(V_k=[u]P\) there. Then
\[
        V_k-Z_k^2-(e_k/r_k)Z_k
                  =h_1-B_0^2-(e_k/r_k)B_0.                 \tag{8}
\]
This is a level-invariant palette with at most \(LJ\) guesses, from
the opposite head's independently fixed colour just described;
the \(u y_j\) drift is nonzero. Reverse for \(\ell\), using its
own already chosen input catalogue: the two output catalogues
have \(LJ^3\) choices apiece, not nested. The difference of (8)
recovers \(B_0\) since the contrasts differ. From \(Z_k\), with
its \(r_k\) in the same opposite palette, recover \(y_k\). The
\(LJ^6\) choices are negligible by (1). This completes (5).

## 6. Vanishing variable homogeneous quadratic

It remains that \(A=0,C\ne0\). Use the unchanged face shape
\(C,B,E\), which takes \(LJ^3\) possibilities; augment each
static face's tuple with its own surviving \(E\)-entries (they
are now unchanged). Write \(c_{ij}=[y_i y_j]C\) for mixed
entries. If either \(B\) or \(E\) is nonzero, let \(m\) be one
such vector. Deleting \(k\) reads \(Z=b_H+m_k y_k\) in the
coefficient of \(x^2\) or \(x\), respectively. If \(m_k\ne0\)
but \(m_\ell=0\), the same \(b_H\) is unchanged at \(\ell\);
that face gives it in its own unchanged normalized tuple, so
the shape and this tuple recover \(y_k\).

All entries of a surviving nonzero \(m\) are then nonzero. For
three distinct \(k,\ell,j\), at \(\ell\) the expression
\(I=F_j-(c_{\ell j}/m_\ell)b_H\) is unchanged, thus paletted
using the \(LJ^3\) shapes and the genuine \(x^2\) or \(x\)
drift. At \(k\) read
\[
 [y_j]P-(c_{\ell j}/m_\ell) Z-I
           =(c_{kj}-c_{\ell j}m_k/m_\ell)y_k .
\]
If the right coefficient is nonzero this gives recovery.
If these differences all vanish, the offdiagonal entries of
\(C\) are a fixed common scalar times \(m_i m_j\). Test both
nonzero \(B,E\) this way. When the common offdiagonal factor is
nonzero their directions must coincide, by the ratios of three
nonzero products.

If the offdiagonal entries of \(C\) are all zero and some
\(m\ne0\), use any \(k\) with \([y_k^2]C\ne0\), which exists
since \(C\ne0\). The same read \(Z=b_H+m_k y_k\) is nonconstant.
The constant coordinate at \(k\) is
\(h_0+F_k y_k+C_{kk}y_k^2\), and \(F_k\) is unchanged at
another head. Fix it in an extra palette and if necessary
subtract \((F_k/m_k)Z\) to obtain the quadratic read in §1.
If both \(B,E\) are zero and \(C\) is diagonal, use the
[separable cubic receiver, §5](https://github.com/Su-long-ai/math/blob/dcbd0295cba6caa834b753f93762413ee309dacd/notes/support-astra63-separable-cubic-mixed-pencil.md#5-full-nonredundant-levelwise-separable-cubic-receiver).

If both \(B,E\) vanish but the graph of \(C\)'s mixed terms is
nonempty and not the full triangle, a raw coefficient is
unchanged at one head and drifts at another. For two edges
take a leaf of the path and the other leaf as helper, to read
the unchanged linear coefficient of the first leaf and recover
the centre root. For a single edge use the isolated helper
for either endpoint's coefficient. The shapes and one fixed
tuple suffice. This situation requires no diagonal assumption.

Finally a full triangle always permits a rational completion
\(C=\rho L_Y^2+\sum d_j y_j^2\), \(L_Y=\sum r_j y_j\), with
\(\rho r_1r_2r_3\ne0\): set one \(r_j=1\) and use the three
offdiagonal products to solve. As just shown, both \(B,E\)
are proportional to this same \(L_Y\) when nonzero. The
calculation (7) applies verbatim with \(C,F,h_0\) in place
of \(A,E,h_1\), and with coefficients \([y_j]P\) and the
constant in place of \([u y_j]P,[u]P\). It handles any nonzero
\(d_k\) by the true three-moment receiver. When all \(d_k=0\),
\(F\) proportional to \(L_Y\) gives \((x,L_Y)\). Otherwise
(8) applies in the same substitutions, now using the common
unchanged \([y_j^2]C\) as scaler. The two independent input
catalogues again supply the opposite contrasts directly from
the normalized faces. This completes the connected ruler
graph and all claimed low-head cases.

**Verification and scope.** The result uses only algebraic identities
and true-head incidence/energy receivers as linked above; no finite
experiment is asserted. The excess threshold is the stated
\(\delta>1/12\). The missing step for the scalar eighth moment is
still a structural supply theorem or a different global argument.
