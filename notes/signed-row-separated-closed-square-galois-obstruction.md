# Squared-row-separated closed squares at a high-degree secant third point

There is a **pointwise**, actual integer obstruction even after
separating signed rows (and hence squared rows) of the two closed
squares. It strengthens the ordinary-row example in
[closed-crt-square-secant-galois-obstruction.md](closed-crt-square-secant-galois-obstruction.md).
Both squares have first-power assigned gaps at all three growing
primes, first-power nonzero scalar level, macroscopic own gaps,
distinct ordinary carries, unequal actual resultants, and the full
eight-root public predicate. Any two disjoint **within-block**
binary cube scores, including either matching of either block,
can be made to have subpower gcd outside \(p,q,m\). The two
ordered points and their affine nontangent secant third point
have no line defined over a number field of degree at most two.

**Exact limitations.** This is one pair, not a lower bound for the
averaged square mean. The normalized carries are opposite, not
equal or close, so an explicitly adaptive opposite-carry deletion
removes the pair. Corresponding cross-block opposite-sign gaps
are \(2u S_i\) in the notation below, with a growing common factor
\(u\); there is no all-repairings primitivity claim. In particular
this note does not prove failure of an inverse on a residual that
also makes these two cuts.

## 1. Integral equal-level construction

Fix \(0<\delta<1/4\), \(\sigma=\delta/8\) and
\(0<\kappa<3\delta/16\). Put \(M=N^2\). Choose distinct inert
primes \(p,q\asymp N^{1/2+\sigma}\), \(m\asymp N^\kappa\);
write \(W=qm,T=pW,D=p^2,E=21W^2\). We impose finitely many
fixed residue classes on the primes below, compatible with
\(p,q,m\equiv2\bmod3\); the prime number theorem in fixed
progressions permits dyadic-size choices. In particular \(p/W\to0\).

Put
\[
\begin{split}
S={}&(16T+E-D,\ 16T-E+D,\ 4T+2(E+D),\ 4T-2(E+D)),\\
U={}&(38T+8E+16D,\ -6T+16E+24D,\
          68T+10E+22D,\ -36T+14E+18D).
\end{split}
\]
Write \(\varepsilon=(1,1,-1,-1)\), \(P(X)=\sum_i\varepsilon_iX_i^3\),
\(H(X)=\sum_i\varepsilon_iX_i\). We have the exact identities
\[
 P(S)=0,\qquad \sum_i\varepsilon_i S_i U_i^2=0,\qquad
 H(U)=0,\qquad H(S)=24T.
\]
For instance, set \(A=(E-D)/4,B=(E+D)/2\), so that
\(B^2-4A^2=21T^2\). Before multiplying both arrays by \(8\),
\[
\begin{split}
S/8 &=((4T+A)/2,(4T-A)/2,(T+B)/2,(T-B)/2),\\
U/8 &=(Z+R,Z-R,Z+V,Z-V),\\
Z&=2T+4B-2A,\quad R=11T/4-B,\quad V=2R+Z/2 .
\end{split}
\]
The first relation is the sum of the two binary cube identities.
The quadratic form is
\(3TZ^2+2Z(AR-BV)+T(4R^2-V^2)=0\) by this substitution.
Thus
\[
 X=\lambda U+uS,\qquad Y=\lambda U-uS,\qquad
 P(X)=P(Y)=d=J\lambda^3+3K\lambda u^2,\quad
 J=P(U),\quad K=\sum_i\varepsilon_i U_iS_i^2.
\]
The whole ordinary defect is \(48uT\) in the \(X-Y\)
orientation, and \(H(X)/T=24u=-H(Y)/T\).

Use integer variables \(a,b\) in
\[
 u+2\lambda=pa,\qquad u-2\lambda=Wb,\qquad
 \lambda=(pa-Wb)/4,\quad u=(pa+Wb)/2 .
\]
Put \(L=M/W^2\). Choose \(a,b\) in real intervals of lengths
\(\asymp L/p,\asymp L/W\), respectively, with \(a>0,b<0\), such
that \(\lambda\asymp L,\ u/\lambda\in(1/3,1/2)\), and with a
small fixed prefactor so that every root lies in \([1,M]\).
Such rectangles exist, by solving the two displayed real linear
relations at any interior ratio and then taking sufficiently
small fixed relative widths. Their lengths are growing powers:
\[
 L/p\asymp N^{1/2-3\sigma-2\kappa},\qquad
 L/W\asymp N^{1/2-3\sigma-3\kappa}.
\]
At \(t=p/W\to0\), the normalized slopes are
\(S/E\to(1,-1,2,-2)\) and \(U/E\to(8,16,10,14)\).
After shrinking the fixed open ratio interval if necessary,
the eight roots are positive and every two are separated by
\(\gg M\). In fact their normalized limits are distinct at every
\(u/\lambda\in(1/3,1/2)\). Likewise \(d\asymp M^3\), as its
limit after division by \(\lambda^3 E^3\) is
\(864-216(u/\lambda)^2>0\). The difference of their normalized
ordinary carries is \(\asymp N^{1-2\sigma-2\kappa}\).

## 2. Signed separation and the actual valuations

At \(p\), \(T,D\) vanish, and \(u=-2\lambda\).
Dividing all rows by the unit \(2E\lambda\), the common row
centre is \(6\) and the two distinct row values for \(X\) are
\(6\pm3\); those for \(Y\) are \(6\pm1\).
The paired coordinate positions for \(X\) are \(1=3,2=4\);
for \(Y\) they are \(1=4,2=3\). At \(r=q,m\), \(T,E\) vanish
and \(u=2\lambda\). Dividing instead by the unit
\(-2D\lambda\), the common centre is \(-10\) and the four row
values are \(-10\pm3,-10\pm1\); the \(X,Y\) matchings are now
reversed. All sets here are sets of pairwise distinct *nonzero
squared* residues once the primes exceed fixed constants.
Swap the last two coordinates of \(Y\) from now on when
comparing the secant: then both squares have the same
\(p\)-matched coordinate ordering, and the \(qm\)-matching is
crossed for both.

Require \(b\not\equiv0\bmod p\) and \(a\not\equiv0\bmod q,m\)
for the preceding units. All matched lengths and the shared
score can be given valuation exactly one at their assigned
prime. For completeness, substitute the linear formulas for
\((\lambda,u)\) into the matched gaps and \(d\). For \(p\),
the derivative of each matched gap divided by \(p\) with
respect to \(a\), modulo \(p\), is up to sign \(S_i-S_j\),
a unit. At \(r\mid W\), the derivative with respect to \(b\)
of the matched gap divided by \(r\) is up to sign
\((W/r)(S_i-S_j)\), again a unit. For the score use
\(J=-12K\bmod r\), because \(u=\pm2\lambda\bmod r\) and the
own matched scores vanish. Also \(K\) is a unit: the two squared
\(S\)-coordinates on either sign agree, and the negative squared
value is four times the positive one. The sum of the \(U\)
coordinates on either sign is the same and a unit. Accordingly
\[
 \partial_a(d/p)=-12K\lambda^2\pmod p,\qquad
 \partial_b(d/r)=12(W/r)K\lambda^2\pmod r\quad(r=q,m).
\]
The homogeneous cubic \(d/p\bmod p\) is therefore
\(b^2(ca+c'b)\) with \(c\) a unit. Similarly at \(r=q,m\),
\(d/r\bmod r=a^2(c_r b+c'_r a)\) with \(c_r\) a unit.
Fix a unit \(a\) first. Each bad depth then excludes only
boundedly many residues of \(b\) at each prime, even if a
coefficient other than the displayed unit vanishes. In the
growing \(b\)-interval these are \(o(1)\) of the choices,
including the separate \(b\)-unit condition at \(p\).
A nonzero matched gap and its cube score have the same depth
because their common local root is a unit and \(r\ne3\).

## 3. Actual own-score primitivity

Let \(F_j(p,W;\lambda,u)\) run over the eight own chord
scores: four choices taking one positive and one negative
coordinate inside each block. Each is a homogeneous binary
cubic in \((\lambda,u)\). Its four coefficients are binary
forms in \((p,W)\) of degree six. The exact checker below
verifies their dehomogenized polynomial gcd is a nonzero
constant, and that they are not all zero at \((p,W)=(1,0)\).
It follows that their integer content at any coprime \((p,W)\)
is bounded by a fixed integer. Indeed use two rational
polynomial Bézout identities, on the \(p/W\) and \(W/p\)
charts, and clear denominators. The respective affine
congruences over each local unit chart give a fixed bound.
For any two disjoint own chords the checker also verifies
that their binary cubic resultant is a nonzero polynomial
in \(p,W\) (evaluation at \(p=W=1\) suffices).
As \(p/W\to0\), none vanishes for sufficiently large \(N\):
each nonzero one-variable polynomial has only finitely many
nonzero roots. All resulting integers have polynomial height.

The finite certificates below fix \(a,b\) in progressions of
constant modulus with the \(a\)-class coprime to this
modulus. Choose \(a\) to be prime in its interval and class,
avoiding the finitely many specialized binary resultant divisor
lists (at most \(O(\log M)\) prime divisors). Such \(a\) exists
by the fixed-progression prime number theorem, and its scale
lies strictly between \(m\) and \(p,q\). The boxes were chosen
with \(b\)-interval of comparable or smaller size than \(a\),
so discarding \(b\equiv0\bmod a\) costs \(O(1)\) points.
For all primes other than the marked three and a fixed
denominator factor, the map \((a,b)\mapsto(\lambda,u)\)
is invertible. Outside the marked primes and the prime \(a\)
it preserves the bounded coefficient content when \(a\) is fixed:
the coefficients of the binary form after the map are then
multiplied by unit powers of \(a\) in its specialization to \(b\).
The fixed denominator primes have only bounded loss (the inverse
matrix has denominator dividing a fixed power of two outside
\(pqm\)). The prime \(a\) cannot divide both scores because
their projective resultant is an \(a\)-unit and \(b\) is an
\(a\)-unit.

Now any common score divisor \(g\), stripped of \(p,q,m\),
divides the nonzero univariate resultant in \(b\), of polynomial
height. Its nonvanishing follows from binary coprimality and the
invertible map with fixed nonzero \(a\). A degree-at-most-three
polynomial with bounded coefficient content modulo \(g\)
has its roots in \(M^{o(1)}\) residue classes of pitch
\(\gg g^{1/3}\): at \(\ell^e\), after the bounded content loss,
four roots in distinct classes modulo
\(\ell^{\lceil(e-O(1))/3\rceil}\) would have all Lagrange
interpolation denominators of valuation \(<e-O(1)\);
the interpolation would contradict a unit coefficient.
Combine the classes by CRT. Each \(g\ge M^\rho\) therefore
costs \(M^{o(1)}(1+|I_b|/M^{\rho/3})\) choices of \(b\).
The number of divisor labels is \(M^{o(1)}\); because the
actual interval contains a growing power of \(M\), the
total deletion is \(o(|I_b|)\) for any fixed \(\rho>0\).
Intersect with the fixed certificate progression and the
previous finitely many depth conditions. This proves the
stated primitivity for actual own scores. The argument
does not apply to all repairings across the eight slots.

## 4. Public predicate and the nontangent secant

Let \(t=p/W\), \(z=u/\lambda\). The eight polynomials obtained
by dividing the roots by \(W^2\lambda\) are fixed rational
polynomials in \((t,z)\). The checker verifies that all
opposite pair ordinary-sum and square-sum comparisons,
as polynomials in \(z\) over \(\mathbb Q(t)\), are nonzero;
likewise the two raw resultants (the products of the four
opposite-sign gaps in each own block) differ as polynomials.
Since \(t\to0\), these exclude only boundedly many \(b\) after
\(a\) is fixed. The whole ordinary defect was already nonzero.
Mod \(13\), impose \(t=1,z=2\) with \(\lambda W\) a unit.
The distinguished triple from the positive side of the
full \(X-Y\) equation has cube sum \(11\) times a unit cube,
not a cube residue.

At \(29\), take \(t=13,z=12\), again with \(\lambda W\) a unit.
After dividing by \(\lambda W^2\), the ordered two points
and the third point reduce to
\[
 X=(26,2,20,5),\qquad Y=(7,13,18,5),\qquad
 R=(8,17,12,5).
\]
The two mixed homogeneous secant coefficients after
removing the common factor \(3\) are \(6,19\) (each raw
cubic mixed sum is reduced by the scalar level \(d\)), so are
nonzero and unequal. This gives a genuinely affine
nontangent third point, integral at \(29\), by
\(R=(19X-6Y)/(19-6)\). At each of \(X,Y,R\), eliminate
\(v_4\) from the linear tangent equation
\(\sum\varepsilon_i X_i^2v_i=0\).
In the patch \(v_1=1\) the resultant of the residual
quadratic and cubic direction equations has no factor of
degree at most two over \(\mathbb F_{29}\). The other
patch \(v_1=0\) has no solution over \(\mathbb F_{29^2}\),
by the univariate gcd in \(v_2=1\) and the final \(v_3=1\)
point. The checker does all these steps exactly.
Any line over a number field of degree at most two could be
reduced at a prime above \(29\) after normalizing a projective
direction, and would contradict this certificate. A rational
conic through both block points would have a rational residual
line in its plane section, necessarily through the third secant
point. The plane section is not identically zero: the smooth
projective cubic threefold has no plane, since the two transverse
quadratic partial derivatives would otherwise vanish together
at a point of the plane. Thus a common rational conic is also
ruled out.

The certificate classes are realizable: choose \(q,m\equiv1\)
mod \(13,29\), \(p\equiv1\bmod13\), \(p\equiv13\bmod29\), and
all three \(\equiv2\bmod3\). At each certificate modulus set
\(\lambda=1\); then \(pa=z+2\) and \(Wb=z-2\) specify the
residue classes for \(a,b\). The \(a\)-classes are units.
At modulus \(4\) choose any odd class for \(a\), and match
\(pa=Wb\bmod4\), so that \(\lambda,u\) are integral.
CRT permits all conditions simultaneously. Scaling the actual
blocks by the invertible local normalizations only multiplies
the homogeneous direction equations by units.

## 5. Critical input and scope

The eight prescribed roots are in distinct joint squared
classes modulo \(p,q\). Pad to \(|A|=N\) by using distinct
fresh \((x^2\bmod p,x^2\bmod q)\)-cells, sampling each
cell uniformly and then an ordinary CRT sign/lift in \([1,M]\).
There are \(\asymp pq>N\) cells; each underlying ordinary
cell admits \(\asymp M/(pq)\gg m\) available representatives.
Sampling gives caps \(O(N/p),O(N/q)\) on coarse cells by
hypergeometric tails, and \(O(N/(qm))\) fine \(qm\) caps
by conditional independent lift and standard exponential
tails; similarly for \(pm,m\). The zero \(m\)-class can
be avoided, and the \(p,q\)-cells already omit zero.
The finitely many fixed vertices do not affect any cap.
If needed, the same model gives \(\gg N\) intervening
ranks between each of the fixed macro-separated roots:
every ordinary CRT cell has positive fixed chance to
hit each intervening macro interval. A prescribed four
distinct actual roots appear together with probability
\(O((N/M)^4)\) (or zero for cell overlap), so the standard
additive-energy count also permits \(|A-A|\gg N^2\).

This upgrades the old signed-row obstruction genuinely,
but supplies only a pointwise counterexample. The explicitly
opposite ordinary carry and shared corresponding cross-gap
factor stated at the outset remain real additional degeneracies.

Run the [exact symbolic and finite checker](../experiments/signed_row_separated_closed_square_galois_checks.py).
