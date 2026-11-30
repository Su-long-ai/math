# Global adaptive hypersurfaces in the genuine crossed norm and resultants

Local successor to the crossed norm/resultant calculation. This is
an exact fifth-scale upper for a broad algebraic stratum, not a proof
that generic prime-aligned collisions lie on such a stratum. The
crossed norm \(N\) and its true resultant factor \(W\) are **not**
fixed or enumerated in the upper bound.

Let \(P(X)=X^3+cX\) with fixed integral \(c\), including pure cubes.
Work on the positive injective tail of \(P\) on an actual set of
\(n\) integer roots of polynomial height \(M^{O(1)}\).
For a general fixed integral cubic one can negate the polynomial
if necessary and use integral depression on its positive tail.
Deleting its fixed head costs \(O_{P,\eta}(M^\eta n^5)\) in the
scalar eighth moment: fix a marked head root and another slot,
then a shifted signed sixth count is at most \(\int |F|^6
\ll M^\eta n^4\), by the binary divisor fourth moment.
For every actual oriented chord \(i\), write
\[
 h_i=x_i-y_i,\quad S_i=x_i+y_i,\quad
 C_i=(h_i^2+3S_i^2)/4+c,\quad V_i=h_iC_i.
\]
Restrict to eight distinct actual roots. On the true scalar
equality \(V_1+V_s=V_2+V_4=D\), set
\[
 L=h_1,\quad H=h_2,\quad C=C_1+C_s,\quad
 U=D-HC,\quad W=LH,\quad N=U^2+W^2.
\]
Write the two genuine resultants
\[
 \begin{split}
 R&=\frac{LH}{4}\big((S_2-S_1)^2-(L-H)^2\big),\\
 R'&=\frac{h_s h_4}{4}\big((S_4-S_s)^2-(h_s-h_4)^2\big),
 \qquad r=R/W .
 \end{split}
\]
In particular \(r=(x_2-x_1)(y_2-y_1)\) is an actual integer,
with the present orientation.

**Claim.** After observing just the first actual chord \(1\),
supply at most \(J\) nonzero polynomials \(F(N,W,r,R')\)
of fixed bounded degree and polynomial coefficient height.
The number of true eight-distinct tuples on at least one of
these hypersurfaces is
\[
                   O_{P,\eta,\deg}(M^\eta J n^5).        \tag{1}
\]
The polynomials may mix all four displayed arguments with
arbitrary bounded degrees. In particular one can prescribe a
genuine algebraic relation of \(N\) with \(W,R,R'\) by replacing
\(R\) by \(Wr\). There is no prescribed norm list or restriction
to degree one in either resultant. If desired, allow real
coefficients: for each first chord rationalize the vanishing
condition on its attained integer quadruples by a nonzero kernel
vector of the fixed-size monomial matrix. A nonzero integer
kernel vector can be chosen by minors with polynomial height.

## 1. Divisibility resultant leaves only divisor-many fourth gaps

Fix the first actual chord and one supplied polynomial. Because
\(R'\ne0\), strip all powers of its last formal variable from
\(F\) and call its nonzero specialization to \(R'=0\) \(B\).
Write \(s=(u,v)\) for the actual \(s\)-chord, \(x=x_2\) and
\(z=y_2\). Use \(u,v,x\) as the three variables to be exposed
after the first two roots, and \(z\) as a remaining variable.
The following are polynomials in \(z\) with the displayed
fixed data:
\[
 H=x-z,\quad W=L(x-z),\quad r=(x-x_1)(z-y_1),\quad
 N=(D-(x-z)C)^2+W^2.
\]
Let \(g=h_4\ne0\). It divides \(R'\) by its actual product
formula and it divides \(D-P(x)+P(z)=V_4\). Therefore it
divides both
\[
                  P(z)+D-P(x),\qquad B(N,W,r).           \tag{2}
\]
Form their resultant \(Q_1(u,v,x)\) in \(z\). This is an
integer polynomial (up to a fixed denominator if a rational
coefficient presentation was used) with bounded degree. It is
not identically zero, as follows.

Work over the function field in the algebraically independent
\(u,v,x\). The first polynomial of (2) is irreducible in \(z\).
A root rational in \(x\) over \(\mathbb C(u,v)\) would solve
\(P(z)=P(x)-D\). Comparing its poles shows that \(z\) is a
polynomial of degree one in \(x\); matching the \(x^3,x^2\)
coefficients forces \(z=\zeta x\) with \(\zeta^3=1\).
The constant coefficient would then force \(D=0\), which is
not the generic function \(V_1+P(u)-P(v)\). This proves
irreducibility since the polynomial in question is cubic.

On this fake cubic surface, \(x,z\) are algebraically
independent (otherwise \(D=P(x)-P(z)\) would be algebraic
over \(x\)). They are algebraic over \(W,r\), by solving
\(x-z=W/L\) and the resulting quadratic for \(r\).
The full fake function field has transcendence degree three.
Moreover its \(u,v\) are algebraic over \(x,z,C\):
\[
 h_s=(D-V_1)/(C-C_1),\qquad
 S_s^2=(4(C-C_1-c)-h_s^2)/3 .
\]
Consequently \(C\) is transcendental over \(\mathbb C(x,z)\).
With \(x,z\) fixed, \(N=(D-(x-z)C)^2+W^2\) is nonconstant
in \(C\), so \(N,W,r\) are algebraically independent on the
fake cubic. The nonzero \(B\) cannot vanish there, proving
\(Q_1\not\equiv0\).

At a specialization with \(Q_1(u,v,x)\ne0\), the polynomial
identity for the resultant of (2) gives \(g\mid Q_1(u,v,x)\).
This nonzero polynomial-height integer has \(O_\eta(M^\eta)\)
possible signed divisors, uniformly in the supplied data.

## 2. Identity specializations of the remaining true score curve

For each possible \(g\), let \(Y=S_4\). The exact remaining
score equation is the plane curve
\[
   Y^2=\frac{4}{3g}\mathcal P(z),\qquad
   \mathcal P(z)=P(z)+D-P(x)-g^3/4-cg.                    \tag{3}
\]
It is absolutely irreducible for every \(g\ne0\): the right
side has odd cubic degree and is not a square in
\(\mathbb C(z)\), irrespective of its roots. On this curve
the last tag is
\[
 R'=A+B_1Y,\quad
 A=\frac{h_sg}{4}
       \left(\frac{4\mathcal P(z)}{3g}+S_s^2-(h_s-g)^2\right),
 \qquad B_1=-h_sgS_s/2 .
\]
For generic \(s\), \(B_1\ne0\).
We claim that, with algebraically independent \(u,v,x\),
**no nonzero algebraic choice** of \(g\) over
\(\mathbb C(u,v,x)\) can make \(F\) vanish identically on
(3). This rules out generic moving identity branches even
when \(g\) is an arbitrary algebraic function of the exposed
roots.

Indeed \(D,C,x\) are algebraically independent: the above
formulas show that \(u,v\) are algebraic over \(D,C\).
Regard \(g,h_s,S_s\) as algebraic over \(\mathbb C(D,C,x)\),
and \(z\) as free. Then \(N,W,r\) are algebraically independent
on the true curve as well: \(W,r\) recover \(x,z\) up to
algebraic choices, and with \(x,z\) fixed \(N\) is
nonconstant in the independent \(D,C\). If \(F=0\)
identically, \(R'\) is algebraic over \(\mathbb C(N,W,r)\).
The derivation
\[
                 \mathscr D=(x-z)\partial_D+\partial_C
\]
fixing \(x,z\), extended through the separable algebraic
extensions in characteristic zero, kills \(U\), and hence
\(N,W,r,R'\). Apply it to the expression \(R'=A+B_1Y\).
The elements \(1,Y\) are linearly independent over the
algebraic coefficient field in \(D,C,x,g,S_s\) with \(z\)
adjoined, again by odd degree in \(z\). The coefficient of
\(Y\) thus gives
\[
 0=\frac{\mathscr D B_1}{B_1}
             -\frac{\mathscr D g}{2g}
             +\frac{\mathscr D\mathcal P}{2\mathcal P}.    \tag{4}
\]
The first two terms are a polynomial in \(z\) of degree at
most one: the underlying coefficients are independent of
\(z\). Also
\[
 \mathscr D\mathcal P
  =(x-z)\big(1-(3g^2/4+c)\,\partial_Dg\big)
                   -(3g^2/4+c)\,\partial_C g
\]
has degree at most one in \(z\), while \(\mathcal P\) has
degree three. Multiplying (4) by \(\mathcal P\) forces
\(\mathscr D\mathcal P=0\) and forces the first two terms
to sum to zero separately. The former yields
\[
       (3g^2/4+c)\partial_D g=1,\qquad \partial_C g=0 .
\]
In particular there is no singular case \(3g^2/4+c=0\).
The constant and linear terms in the remaining affine
identity give
\(\partial_C B_1/B_1-\partial_C g/(2g)=0\); hence
\(\partial_C(h_s S_s)=0\). This is impossible because
\[
 (h_s S_s)^2=\frac{(D-V_1)^2}{3(C-C_1)^2}
       \left(4(C-C_1-c)-\frac{(D-V_1)^2}{(C-C_1)^2}\right)
\]
is a nonconstant rational function of \(C\) at fixed generic
\(D\). The claim follows. It applies to any fixed bounded
degree, not just an affine last variable.

For a quantitative specialization statement, substitute the
four tags into \(F\), reduce modulo (3), and collect its
coefficients in \(z\) of \(1\) and \(Y\). Clear powers of
\(g\) and fixed denominators. This produces a bounded-size
list of polynomials in \(g\) with coefficients in
\(\mathbb C[u,v,x]\) of bounded degree. By the preceding
argument these have no common nonzero algebraic root over
\(\mathbb C(u,v,x)\); their gcd over that field is a power
of \(g\) up to scalars. The univariate Bezout identity
therefore supplies a linear combination equal to
\(Q_2(u,v,x)g^e\) with \(Q_2\not\equiv0\) of bounded degree.
For precision, take a bounded-degree linear combination
for the gcd (univariate Euclidean algorithm with the
bounded list and degrees); solve that finite coefficient
system over \(\mathbb C(u,v,x)\) by minors and clear the
denominators. This yields the asserted degree bound on
\(Q_2\) without a height assumption on algebraic \(g\).
Thus \(Q_2(u,v,x)\ne0\) excludes *all* identity
specializations at every \(g\ne0\) for those exposed data.

## 3. Count and scope

At fixed first chord \(1\), the actual triples
\((u,v,x)\in A^3\) with \(Q_1Q_2=0\) number \(O_{\deg}(n^2)\)
by the polynomial zero bound on a Cartesian product.
For each, choosing \(z\) costs at most \(n\), and the specified
nonzero \(V_4=D-P(x)+P(z)\) has divisor-many oriented lifts.
Nonzero \(V_4\) follows from the remaining distinct-root
positive injective-tail condition. Thus all exceptional triples
cost \(O(M^\eta n^3)\) per first chord.

For every other actual triple, §1 gives divisor-many \(g\).
The score curve (3) and the substituted \(F\) have no common
component by §2, so elementary plane-curve Bezout bounds the
\((z,Y)\) choices by a constant depending on the degree.
The roots of chord \(4\) are determined by \(g,Y\).
This again costs \(O(M^\eta n^3)\) per first chord.
Multiplication by at most \(n^2\) first chords and \(J\)
supplied polynomials proves (1).

In particular this counts a relation directly across the actual
crossed norm values, with no sum over their available
\(O(M^6)\) height. It also differs from prescribing a curve
after the exact \(N\) is frozen: every allowed polynomial must
be supplied after the two first roots and before the other six.
[Finite exact checks](../experiments/global_cross_norm_hypersurface_checks.py)
verify the genuine tag and divisibility identities, not the genericity proof.
The proof gives no reason for generic integer tuples to satisfy
one of these relations. The local Gaussian-prime extraction
supplies \(p\mid N\), not \(F(N,W,r,R')=0\); there is no
conversion from that congruence alone to (1). The unrestricted
eighth moment remains open.

