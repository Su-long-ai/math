# A genuine primitive pair with four independent open crossed primes

The [four-exclusive-prime residual](paired-both-open-four-exclusive-primes.md)
is nonempty pointwise for pure cubes. The construction below produces
two actual, line-free, positive four-root blocks at one common nonzero
exact scalar, with the same small \(p\) and four mutually distinct
growing crossed labels \(q,s,q',s'\) near \(\sqrt n\).
Every crossed marked prime divides exactly its designated own gap
(and its true score), at depth one; all four are units on the
common score and on all other actual opposite-sign chord scores.
The roots are macroscopic and satisfy the public comparisons,
and any two disjoint actual opposite-sign chord scores have gcd
\(<M^\rho\) for any fixed prescribed \(\rho>0\).
Both points avoid every rational affine line and every rational
parabola in their common fibre. This is one pair, not a large
averaged family.

Fix \(M=N^2\), small \(\epsilon>0\), and \(a>0\) sufficiently
small in terms of \(\rho,\epsilon\), for example in the eventual
range \(1-\epsilon-4a>0\). The five labels are inert primes,
\(p\asymp N^a\) and \(q,s,q',s'\asymp N^{(1+\epsilon)/2}\).
Write \(\mathcal P(Z)=Z_1^3+Z_2^3-Z_3^3-Z_4^3\).

## 1. A true identity with independently variable axial coordinates

Use
\[
 S=(243,1600,484,1587),\quad e=(1,1,-1,-1),\quad
 Q(w)=\sum e_i S_i w_i^2 .
\]
Take \(w=\mathcal W(A,B)\) using the explicit integral split
Segre map (2) of the [ordinary-row note](closed-crt-square-secant-galois-obstruction.md#1-an-exact-identity-on-a-split-quadric).
In particular \(Q(w)=0\). For an integer \(u\) put
\(X=Su+w\) and \(Y=Su-w\). Since \(\mathcal P(S)=0\),
\[
 d=\mathcal P(X)=-\mathcal P(Y)
       =3u^2\sum_i e_i S_i^2 w_i+\mathcal P(w).
 \tag{1}
\]
Reverse the signs of \(Y\) by interchanging its two
coordinate pairs to regard it as an actual block at \(d\).
In the full eight-term equality the four positive roots are
\(X_1,X_2,Y_1,Y_2\).

Fix \(A=(A_1,A_2)\) of height \(\asymp p\) below, and let
\[
 V=w_1-w_4,\qquad W=w_2-w_3 .
\]
The linear map \(B\mapsto(V,W)\) has integer determinant
\(D\), a fixed nonzero rational multiple of
\(496A_1^2-189A_2^2\) (the fixed normalization clears
denominators). For \(A\) in a sufficiently small real cone
about \((1,1)\), \(|D|\asymp p^2\).
We can therefore move \(V,W\) independently. The four
desired crossed congruences are exactly
\[
\begin{array}{ll}
 V\equiv 1344u \pmod q,& V\equiv-1344u\pmod {q'},\\
 W\equiv-1116u \pmod s,& W\equiv 1116u\pmod {s'} .
\end{array}                                                    \tag{2}
\]
The two rows belong respectively to the crossed pairs
\(1,4\) and \(2,3\); the unprimed labels are for \(X\),
the primed labels for \(Y\). Both blocks use \(1,3\)
and \(2,4\) as their ordinary \(p\)-matching.

## 2. Simultaneous arithmetic and archimedean choices

Choose \(p\) outside fixed exceptions, in the indicated
inert band with \(13/241\) a nonzero square. These are
fixed compatible quadratic characters, hence there are
full-order dyadic choices by the prime number theorem in
fixed progressions. Put \(\alpha^2=13/241\bmod p\)
and choose \(A\bmod p\) from the first column of the
Segre rank-one lift of \(w_p=(\alpha,1,\alpha,1)\), namely
\((27\alpha-69,22\alpha+40)\), and \(B_0\bmod p\) from its
other factor (a nonzero overall scalar on \(w_p\) is fine).
Prescribe also the fixed \(A\bmod7,29\) certificates
from §4. Choosing in a fixed positive cone
near \((1,1)\) at size a sufficiently large fixed multiple
of \(p\) meets those fixed CRT conditions. All required
nonvanishings below are open on a sufficiently small cone
since the exact checker verifies them at \(A=(1,1)\).
The determinant \(D\) is a \(p\)-unit outside fixed
exceptions: at the algebraic \(p\)-target it has a
nonzero reduction in \(\mathbb Q[\alpha]\), and the
integer norm of this value has fixed size.

Choose \(u=p t\asymp M\) with \(t\) a prime, in the
prescribed fixed classes at \(7,29\); the positive
fixed-fraction real interval for \(u/M\) is chosen
small enough that all eventual roots are below \(M\).
This uses only the prime number theorem in fixed
progressions, with moduli \(7,29\), not a growing
progression condition at \(p\). Since \(t\asymp M/p\),
it is a unit at the five marked primes.
Take \(B\bmod p^2\) extending \(B_0\) so that all four
matched \(p\)-gaps and \(d\) have depth one. Indeed each
gap divided by \(p\) is a nonconstant linear function
of the two lift digits: its linear form is up to sign
one of \(w_1-w_3,w_2-w_4\) on the selected ruling.
Modulo \(p^2\) the \(u^2\) term in (1) vanishes.
The derivative of \(\mathcal P(w)\) at \(w_p\), up to
a unit, is
\(\alpha^2(w_1-w_3)+(w_2-w_4)\), also nonzero on the
selected ruling. All three facts are checked over
\(\mathbb Q[\alpha]\) in the certificate. Thus each
forbidden lift is one of finitely many proper affine
lines and can be avoided. Prescribe \(B\bmod7,29\) as
in §4 and let \(B_*\) be a joint representative.

It suffices to require
\((V,W)\equiv\mathcal L_A(B_*)\bmod(203p^2|D|)\)
to ensure \(B=\mathcal L_A^{-1}(V,W)\) is integral
and has all the prescribed residues. Here
\(\mathcal L_A:B\mapsto(V,W)\) is the actual integral
linear map and its adjugate proves the sufficiency.
Choose \(q,s,q',s'\) in four disjoint fixed-ratio
prime intervals of the same power size, omitting
the fixed primes and all primes dividing \(pD\)
or the finitely many chosen nonzero coefficient
numerators below. All such numerators have polynomial
height, hence cost only \(O(1)\) primes in these bands.

The exact checker verifies that on each of the four
planes (2) over \(\mathbb Q\), at the test \(A=(1,1)\),
the restrictions of \(d\), the eight actual linear root
polynomials, and every difference and sum of two roots
other than the designated difference, are nonzero.
One chooses a nonzero numerator coefficient for each
restriction. Choosing the real \(A\)-cone as above and
omitting band primes dividing these coefficients makes
the restrictions valid nonzero polynomials modulo the
respective primes. Their only remaining variables are the
free axis and \(u\); since they are homogeneous and \(u\)
is a unit, specializing \(u\) leaves nonzero polynomials
in that axis. Thus the \(q,q'\) unit tests exclude at
most boundedly many \(W\)-classes modulo those primes,
and the \(s,s'\) tests similarly exclude only boundedly
many \(V\)-classes. These are nontrivial sieves on the
opposite axis, whose own progression is coprime to both
test primes. The marked valuations at \(q,q'\) require
avoiding one \(V\)-lift at each square, and similarly
for \(W\) at \(s,s'\).

Take \(V,W\) in fixed positive-length real intervals
of size \(\asymp M\), each following its CRT progression
from (2) and \(B_*\). Each progression has length
\(\asymp N^{1-\epsilon-4a}\) in its integer index,
since \(203p^2|D|\asymp p^4\). The finite local sieve
conditions lose \(o(1)\) of the options. Keep \(W\) not
divisible by \(t\), costing \(o(1)\) (its progression is
prime to \(t\)). The intervals can be taken so that
all \(w_i\) are nonzero small fixed fractions of \(M\),
and \(\sum e_i S_i^2w_i\) is nonzero of size \(\asymp M\);
these are nonzero linear forms on the ruling at the
real test chart. With \(w\) small compared with \(u\),
(1) gives \(|d|\asymp M^3\), the eight roots are positive,
and every two have real distance \(\asymp M\).
There are at most boundedly many further excluded \(W\)'s
and \(V\)'s below, apart from the subpower sieves.

## 3. The actual pairwise gcd sieve

For a genuine opposite-sign chord in the full \(X,Y\)
comparison let \(F(V)\) be its cubed-score difference,
cleared by \(D^3\) after the linear inversion.
For any two such **disjoint** chords, their resultant in
\(V\) is not the zero polynomial in the frozen parameters.
The exact checker verifies all these resultants at
\(A=(1,1), u=W=1\); the nonzero tests in \(A\)
therefore can be ensured on the same real cone.
By homogeneity, for fixed \(u\ne0\) we must avoid
only boundedly many \(W\)'s to make every specialized
resultant a nonzero integer of polynomial height.

For every chord except the two \(2,3\) own chords
of \(X\) and \(Y\), its cubic leading coefficient in \(V\)
is nonzero (checked at the same specialization).
This leading coefficient after clearing is an integer
of size \(p^{O(1)}\), because it depends only on \(A\)
and the constant Segre map, not on \(u,W\) or the roots'
real heights. The two exceptional chords are quadratics
in \(V\), with leading coefficients
\(3D^3 L_A^2(1116u+W)\) and \(3D^3 L_A^2(1116u-W)\),
where \(L_A\ne0\) is the fixed slope of their common
midpoint coordinate. The fixed factor is again
\(p^{O(1)}\) and
\(\gcd(1116u+W,1116u-W)\ll p\), since \(u=p t\)
and \(t\nmid W\). Thus the gcd of the coefficient
contents of every disjoint pair of score polynomials
is bounded by \(p^{O(1)}\).

Outside the five prescribed primes, any common score
divisor \(g\) divides the nonzero specialized resultant.
For each \(\ell^e\parallel g\) choose the polynomial
of lower coefficient content at \(\ell\), and apply
the ordinary cubic root-ball interpolation bound
to its normalized polynomial. If the coefficient
content valuation is \(j<e\), four distinct root classes
modulo \(\ell^{\lceil(e-j)/3\rceil}\) would make all
Lagrange interpolation denominators of valuation
\(<e-j\), contradicting a unit coefficient. Hence CRT
gives \(M^{o(1)}\) intervals of residue classes with
pitch \(\gg(g/p^{O(1)})^{1/3}\). Intersect with the
actual \(V\)-progression; because \(g\) is coprime to
the five marked primes, the extra overlap divisor is
at most \(203|D|=p^{O(1)}\).
Taking \(a\) sufficiently small in terms of \(\rho\),
each \(g\ge M^{\rho/2}\) then deletes an \(o(1)\)
fraction of the available \(V\)'s, even after the
\(M^{o(1)}\) divisor choices. There are only boundedly
many disjoint chord pairs. At the marked large primes
the above unit sieve guarantees no two chord scores have
a common prime factor there: cubing is bijective, and
only the designated gap vanishes. At \(p\), the only
possible common factor on pairs is at most \(p\) by
the exact depth and the two different squared row
representatives \(\alpha,1\) (and their negatives).
This proves the full stated \(<M^\rho\) gcd assertion.

## 4. Public and secant checks, and one actual input

At \(7\), choose \(u=3,A=B=(1,1)\). The actual Segre
value is \(w=(5,0,1,6)\bmod7\), giving
\[
    X=(6,5,4,0),\qquad Y=(3,5,2,2),\qquad d=4\pmod 7 .
\]
The first distinguished positive triple
\((X_1,X_2,Y_1)\) has noncube residue \(4\bmod7\).
The two blocks individually avoid every rational
parabola by the local argument below.
At \(29\) retain \(u=22,A=(12,6),B=(16,8)\), as in
[the previous exact certificate](closed-crt-square-secant-galois-obstruction.md#4-the-finite-public-and-galois-certificates).
This excludes degree-one and degree-two lines through
both ordered endpoints and their affine non-tangent
secant third point. The latter observation also excludes
a common rational conic in that geometry.
The pair-sum and pair-square-sum inequalities may
also be made strict by archimedean separation:
take \(w/u\) in a sufficiently small fixed cone
near zero, so all comparisons tend to those of the
lists \(2S_1,S_1+S_2,2S_2\) and
\(2S_3,S_3+S_4,2S_4\), or the corresponding squares,
which are disjoint. The whole ordinary defect is
\(-456u\ne0\). For \(R\ne R'\), the two products of
four true opposite-sign gaps are not identically equal
as polynomials in \(u,V,W\), by the exact checker;
as with the gcd resultants, choose \(W\) outside the
finite bad set, then discard boundedly many \(V\)'s.

The eight actual roots have pairwise distinct squared
\(qs\)-classes and squared \(q's'\)-classes, because at
each of the four large primes exactly its one marked
pair repeats a squared residue, and the marked pairs
within each CRT product are different. The same holds
for score classes. Pad them with \(N\) uniformly sampled
actual integers in \([1,M]\), discarding padding roots
that share a squared cell for either product, or
collide with the fixed witnesses. The expected number
of such collisions is \(O(N^2/(qs)+N^2/(q's')+1)=o(N)\).
The uniform sample has all single and requisite
\(pq,ps,pq',ps'\) light caps by exponential tails,
and removing padding roots cannot hurt the caps.
This yields one actual \(A\) with \(n\asymp N=\sqrt M\)
and the two true closed-own, crossed-both-open
blocks of (1)–(2). None of the arguments turns
this pointwise example into a heavy scalar fibre
or a large eighth moment.

There is a direct limitation on this chart even if all its
allowable parameters are used. For each fixed \(A=(A_1,A_2)\)
of height \(O(P)\), the eight roots are linear in
\((u,B_1,B_2)\), and this linear map has rank three:
the \(X_i+Y_i\) recover \(u\), and their differences recover
\(w\) and then \(B\) by the nonsingular map to \(V,W\).
Choose a nonsingular three-coordinate minor, so every
actual input of size \(n\) yields at most \(n^3\) tuples
for this fixed \(A\). Summing the \(O(P^2)\) actual integer
\(A\)'s costs \(O(P^2n^3)\), before at most boundedly
many genuine prime labels per surviving tuple. Thus this
whole displayed small-\(A\)-height chart remains far below
the target-scale mixed count on any actual input.

## 5. A local obstruction to every rational parabola

In signed coordinates put \(F(Z)=Z_1^3+\cdots+Z_4^3\).
Let \(d\equiv3\) or \(4\pmod7\). At any affine point of
\(F=d\) modulo \(7\), no pair of coordinate cubes sums
to zero, since two cube residues in \(\{0,1,-1\}\) cannot
sum to \(3\) or \(4\). This surface over \(\mathbb F_7\)
has no affine lines. For \(d=4\) the four signed cube
values, represented in \(\{-1,0,1\}\), must be either
four \(+1\)'s or one zero and three \(-1\)'s. Any
nonconstant coordinate assumes each cube sign at three
parameter values. The two permitted patterns exclude
every constant coordinate: a constant \(+1\) forbids the
negative pattern, while a constant \(0\) or \(-1\) forbids
the positive pattern. Hence every coordinate varies, and
the three parameter values at which its cube is \(+1\)
are common to all four coordinates. At these parameters
its actual values are \(1,2,4\), whose sum is \(0\bmod7\).
Every linear coordinate therefore vanishes at the average
of these same three parameters. This contradicts \(d=4\).
Negating the coordinates gives the case \(d=3\).
The checker
also verifies absence of affine lines by direct
enumeration for both \(d=3,4\).

Now suppose a rational parabola in the projective
threefold \(X_d=[F(Z)=dT^3]\) contains a \(7\)-integral
affine point. Its rational plane \(\Pi\) has a rational
residual line \(L\), since a smooth cubic threefold
contains no plane. Reduce the saturated linear plane
and its line over \(\mathbb Z_7\). Their reductions
remain a plane and line with \(\bar L\subset\bar\Pi\),
and \(\bar\Pi\) has an affine point since \(T=1\) at
the given integral point. The cubic plane section
has primitive integral coefficients (the smooth mod-\(7\)
threefold also contains no plane). Factoring out a
primitive integral equation of \(L\) leaves an
integral quadratic by Gauss's lemma, whose reduction
is nonzero. By the preceding obstruction \(\bar L\)
must be the line at infinity of \(\bar\Pi\).
Consequently the reduced residual quadratic is the
quotient of the reduced cubic by \(T\), up to a unit.

All Fermat infinity lines over \(\mathbb F_7\) consist,
after reordering, of two matched pairs with
\(Z_2=\beta Z_1,Z_4=\gamma Z_3\), \(\beta^3=\gamma^3=-1\).
For a direct proof, group its four coordinate linear
forms by proportionality: the binary cubes of at most
four distinct proportionality classes are linearly
independent by the cubic Vandermonde identity. Every
nonzero class must therefore cancel, and a genuine
line needs two classes, each of size at least two.
Writing the reduced plane as the span of its affine
point \(x\) and this infinity line, the quotient's
binary quadratic at infinity is
\[
   3(x_1+\beta^2 x_2)U^2+3(x_3+\gamma^2 x_4)V^2 .
\]
Both coefficients are nonzero, since vanishing would
give a canceling pair of cubes at \(x\). This form has
two distinct geometric infinity roots, contradicting the
zero discriminant of a parabolic infinity section, which
persists on passage to integral coordinates and reduction.
Therefore our two points cannot lie on individual
rational parabolas, regardless of their heights.

Run the [exact linear and polynomial certificate](../experiments/four_exclusive_genuine_pointwise_checks.py)
and the [fixed public/mod-29 certificate](../experiments/closed_crt_square_secant_galois_checks.py).


**Stronger fixed-residue variant.** Both blocks can instead
be chosen with all four signed cubes \(+1\bmod7\), while
keeping the same exact long, primitive, public and crossed
conditions. The separate
[exact cubic-chart obstruction](genuine-mod7-cubic-chart-barrier.md)
then excludes every degree-at-most-three polynomial chart
through a rational parameter of either block. It retains
the mod-\(29\) secant and moves the distinguished noncube
certificate to the fixed prime \(13\).
