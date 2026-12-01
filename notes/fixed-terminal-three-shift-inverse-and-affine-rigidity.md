# A true fixed-terminal three-shift inverse and an affine rigidity cut

The [same-native fourth surplus](same-native-prime-shared-anchor-fourth-surplus.md)
forces many exact erased scores at a pair of **actual** fixed terminal
chords. On this output, the true determinant exclusion in
[the native anchor jet](same-native-anchor-jet-and-terminal-cofactor.md)
removes all regular automatic polynomial charts. For pure cubes, after
an inexpensive source trim, it even removes **every rational affine
line in a fixed-terminal fibre which meets the true surviving output**.
No such charts are assumed to cover the generic output.

## 1. The actual three-shift inverse

Use the same-depth-two source of size
\(H\gg M^{-\eta}n^{3+\varepsilon}\), light cap
\(\mu\ll M^\eta n/Q\), \(Q=n^{1/2+\beta}\), and a tag
budget \(J\le n^\jmath\), \(\jmath<\varepsilon\) with
fixed margin. Its twice-completed same-anchor same-native
surplus has weight
\[
                       L\gg M^{-\eta}H^2/(n^2 QJ).
\]
The original two ordered true terminal chords
\((v_1,d_1),(v_2,d_2)\), with their common \(r\asymp Q\),
give a terminal key. Their total number of keys is at
most \(\sum_rW_r^2\ll M^\eta n^4/Q\), where \(W_r\)
is the actual usable nonzero depth-two chord population.
On the retained eight-distinct output, let
\[
 \begin{split}
 V_i&=f(v_i)-f(d_i)\ne0,\qquad D=f(x)-f(u)\ne0,\\
 f(y_i)-f(c_i)&=D+V_i\ne0,\qquad
 r^2\mid y_i-x,\ c_i-u
 \quad (i=1,2).
 \end{split}                                                   \tag{1}
\]
The units of the actual terminal derivative and exact
terminal depth two imply \(v_r(V_i)=2\), as
\(V_i/(v_i-d_i)\equiv f'(d_i)\bmod r\).
One may also delete \(V_1=V_2\) at the already
proved \(M^\eta\sum_r W_r^2\) cost.

At a fixed terminal key and fixed **true** \(D\),
the three exact nonzero binary scores
\(D,D+V_1,D+V_2\) give only \(O(M^\eta)\)
ordered lifts for the six roots in (1), by the cubic
binary divisor bound. The own prime attaches from
\(x-u\); the other actual tags are determined.
Consequently a supplied \(J_0\)-menu of true scores
at each terminal key costs \(O(M^\eta J_0n^4/Q)\).
Keeping only keys carrying at least a fixed small
multiple of the average, a fixed positive fraction
of gluing mass lies on keys with
\(\gg M^{-\eta}n^{2\varepsilon-\jmath}\) **distinct
actual \(D\)'s** (with smaller intermediate losses).
These are simultaneous binary shifts with true root
transport, not fictitious scalar labels. For distinct
nearby square primes the analogous raw key budget
is \(M^\eta n^4\); the narrower band and prior tag
costs are not absent in that variant.

## 2. Regular coefficientwise polynomial charts

At a fixed terminal key suppose the six roots in (1)
are rational polynomials in \(T\) with coefficients in
\(\mathbb Z_{(r)}\), with the two scalar identities
holding as polynomials, and with **coefficientwise**
\[
        y_i=x+r^2 b_i,\qquad c_i=u+r^2 a_i,
                  \qquad a_i,b_i\in\mathbb Z_{(r)}[T].
\]
Assume \(d=\max(\deg x,\deg u)>0\), and that at least
one owner of degree \(d\) has unit leading coefficient
at \(r\). The real rational leading coefficients in
\(Y^2+YC+C^2+k\) cannot cancel for \(Y=y_i,C=c_i\),
since the quadratic part is positive definite. Thus
\[
  \max(\deg y_i,\deg c_i)\le \tfrac32 d,
  \qquad \max(\deg a_i,\deg b_i)<2d ,
\]
using the nonzero exact
\(f(y_i)-f(c_i)=(y_i-c_i)(y_i^2+y_ic_i+c_i^2+k)\)
of degree at most \(3d\).

Let \(g_x=f'(x),\ g_u=f'(u)\).
After exact division by \(r^2\) and reduction modulo
\(r^2\), (1) gives the polynomial equations
\[
                 b_i g_x-a_i g_u=\nu_i,\qquad
                        \nu_i=V_i/r^2\text{ a unit}.
\]
In particular these two derivative polynomials generate
the unit ideal over \((\mathbb Z/r^2\mathbb Z)[T]\);
no further resultant hypothesis is needed.
Eliminating the constants gives \(B_0g_x=A_0g_u\),
where \(A_0=\nu_2a_1-\nu_1a_2\) and
\(B_0=\nu_2b_1-\nu_1b_2\).
The derivative of an owner of maximal degree with
unit leading coefficient is of degree \(2d\) and
has unit leading coefficient (omit \(r=3\)).
It divides the opposite coefficient by the unit
ideal relation; that coefficient has degree less
than \(2d\) and is zero. The second coefficient is
then zero as well. Hence
\[
                  E=a_1 b_2-a_2 b_1\equiv0\pmod {r^2}
\]
as a polynomial. Every actual integral or \(r\)-integral
parameter therefore lands in the already deleted
same-native determinant sector. This does not assume
that pointwise congruences from an arbitrary curve
are coefficientwise, nor does it treat ramified
leading terms by degree reduction.

The same argument works on a smooth proper one-place
model over \(\mathbb Z_{(r)}\) with geometrically
integral generic and special fibres and a section
\(O\), with all six coordinate functions regular
off \(O\). Assume \(O\) is rational, the \(r^2\)
gap quotients are regular off \(O\) on the model,
and one owner of maximal generic pole order \(d\)
retains that pole order on the special fibre.
The real leading coefficients at the rational
generic \(O\) give the same \(3d/2\) bound.
On the smooth normal model a quotient regular
away from \(O\), of generic pole order at most
\(m\), is a section of \(\mathcal O(mO)\) by
the divisorial characterization of sections.
On the special curve \(B_0g_x=A_0g_u\) and the
unit ideal imply that the opposite coefficient
divided by the maximal derivative is regular
away from \(O\), and vanishes at \(O\) by its
strictly smaller pole. A regular function on
the proper integral curve is constant, hence zero.
Both coefficients are therefore zero mod \(r\).
Their global sections divide by \(r\) in the
same pole-bound lattice, from the exact restriction
sequence for \(\mathcal O(mO)\).
Repeat the argument to conclude modulo \(r^2\).
No extraction of such a smooth model or one-place
cover is asserted.

## 3. Pure cubes: true affine marked points are automatically regular

Here \(f(X)=X^3\), \(r>3\), and all original native
roots and derivative rows are units as in the retained
source. Predelete the original source whenever
\(x^3\equiv\pm u^3\bmod r\).
At fixed \(r,x\) this restricts \(u\) to at most
six ordinary residue rows, each with \(\mu\) roots.
At fixed \((r;x,u)\) choose the two actual mates
at cost \(\mu^2\), then complete the third nonzero
binary score by divisors. The whole deletion costs
\[
      O(M^\eta Q n\mu^3)\ll M^\eta n^{3-2\beta}=o(H).
\]
The own label attaches from its real nonzero gap.
Reapply the surplus extraction and the true \(E\)
deletion to the resulting positive source.

Take any rational affine line in a fixed-terminal
six-root fibre, containing even one genuine marked
integer point. Translate its parameter origin to that
point and use a primitive **integer** direction
vector for the six root coordinates. This parametrizes
all its integer points by \(T\in\mathbb Z\).
Denote the intercepts \(x_0,u_0,y_{i,0},c_{i,0}\).
They satisfy the true \(r^2\) contact at the base point.
At least one primitive owner slope is a unit at \(r\).
Otherwise any mate pair having a unit slope must,
by the leading cubic coefficient equality, have two
unit slopes \(s,t\) with \(s^3=t^3\bmod r\). The
quadratic coefficient equality gives
\(s^2 y_{i,0}=t^2 c_{i,0}\bmod r\).
Cubing then forces \(x_0^3=u_0^3\bmod r\), excluded.
Thus all six slopes would be divisible by \(r\),
contradicting primitive parametrization. This
argument works at split and inert primes alike.

Normalize every affine coordinate as its intercept
times \(1+\) a normalized slope times \(T\).
Write \(\alpha,\beta\) for the owner normalized slopes
and \(\sigma,\tau\) for a given mate pair, with weights
\[
 w=x_0^3,\quad z=u_0^3,\quad
 w'=y_{i,0}^3,\quad z'=c_{i,0}^3 .
\]
The exact cubic identity in (1) says the signed
weighted slope moments
\(m_j=w\alpha^j-z\beta^j=w'\sigma^j-z'\tau^j\)
agree for \(j=1,2,3\), whereas
\(m'_0=m_0+V_i\).
The weights are componentwise equal modulo \(r^2\),
and \(z/w\not\equiv\pm1\bmod r\).

Reducing modulo \(r\), the first moment gives
\(\sigma-\alpha=(z/w)(\tau-\beta)\).
If the right side is nonzero, dividing the second
and third moment differences gives
\(\sigma+\alpha=\tau+\beta\) and
\(\sigma\alpha=\tau\beta\).
The two unordered pairs are then equal. The
possibility \(\sigma=\tau,\ \alpha=\beta\)
contradicts \(z/w\ne1\); the swapped possibility
\(\sigma=\beta,\ \alpha=\tau\) contradicts
\(z/w\ne-1\). Therefore
\(\sigma\equiv\alpha,\tau\equiv\beta\bmod r\).

In fact \(\alpha-\beta\) is a unit.
Use the two exact Hankel identities
\[
 \Delta=m_1^2-m_0m_2=wz(\alpha-\beta)^2,\qquad
 m_2^2-m_1m_3=\alpha\beta\Delta
             =\sigma\tau(\Delta-V_i m_2).
\]
If \(\alpha\equiv\beta\bmod r\), both are units
because a primitive owner slope is a unit, and
\(m_2\equiv(w-z)\alpha^2\) is a unit.
The congruence for the mate slopes makes
\((\sigma\tau-\alpha\beta)\Delta\) divisible by
\(r^3\), whereas \(\sigma\tau V_i m_2\) has
valuation exactly two. This contradicts the
second identity even if \(\Delta=0\).

Finally the first two moment equations lift the
mate slopes from modulo \(r\) to modulo \(r^2\),
because the Jacobian determinant is a unit
(\(2wz(\alpha-\beta)\), up to sign).
Equivalently substitute
\(\sigma=\alpha+r s,\tau=\beta+r t\)
and obtain an invertible linear system for \(s,t\bmod r\).
The true affine mate coordinate slopes, as well
as intercepts, are therefore congruent to their
owners **coefficientwise modulo \(r^2\)**.
Section 2 applies with \(d=1\) and puts every
genuine affine point in the forbidden determinant
sector. In particular there is no missing dense
progression of parameters with only pointwise
\(r^2\) contacts on an affine line in this
pure-cube marked fibre. This is not a bound on
nonlinear curves or on the total number of
fixed-terminal levels.

[Finite exact arithmetic checks](../experiments/fixed_terminal_affine_rigidity_checks.py)
test the weighted moment uniqueness and its lift,
the depth-two Hankel exclusion, and both split
and inert reductions. They do not assert existence
of a generic fixed-terminal family.
