# Restricted Hua for true raw projected chord labels

This is a conditional upper bound and a receiver on the **untransformed scalar**
eighth-moment octets. It does not supply a low-cardinality projection for the
unrestricted residual. All roots below are the actual integers from the same
alphabet, not independent residues.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\ge2\), and
\(f(x)=a_0x^3+b_0x^2+\kappa_0x+c_0\) be a fixed integer cubic,
\(a_0\ne0\). Put \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), and let
\(\mathcal D\subseteq A^2\) be any fixed physical chord mask. Define
\[
F_h(\theta)=\sum_{(x,y)\in\mathcal D,\ h(x,y)=h}
 e((f(x)-f(y))\theta),\qquad L=M^{o(1)}.
\]
For \(h=P\(x\)-Q\(y\)\), with any two nonconstant fixed-degree real
polynomials \(P,Q\),
\[
\sum_h\int_{\mathbb T}|F|^4|F_h|^2\ll Ln^4.
\tag{1}
\]
The constant is uniform in the real projection coefficients at any stated
fixed degree. An arbitrary output-independent physical filter in each group
is allowed; the theorem does not permit a different projection after reading
each octet. The estimate for the energy remains true with arbitrary
coefficient multipliers of absolute value at most one, by domination of
absolute Fourier coefficients.

The full class is obtained in §2a as soon as one shore is nonlinear
and in §3 when both are affine. Stronger nonzero-score receiver statements
of the form (2), not implied by (1), are proved for:

1. \(h=P(x)-c y\), for any nonconstant fixed-degree real polynomial \(P\) and
   \(c\ne0\), or the transpose. In particular every nonzero real slope,
   irrespective of rationality or height, is allowed in \(x-\lambda y\).
2. \(h=Q(x)-Q(y)\), for any nonconstant real quadratic \(Q\). Also
   \(h=Q(x)+Q(R(y))\), where \(R\) is reflection about the fixed inflection
   point of \(f\). The result also holds for the transpose of this label.
3. \(h=P(x)-c f(y)\), where \(c\ne0\), \(P\) is nonconstant of fixed degree,
   and \(P-cf\) has degree at least two or is constant; and its transpose.
   This statement does **not** include a nonconstant affine \(P-cf\).

## 1. Reduction to a true four-root receiver

Write \(u=f(x)-f(y)-f(x')+f(y')\), and let \(\rho(u)\) count two actual
chords in the same label with that exact difference. In the stronger cases, arithmetic will give
\[
\rho(u)\le O(L)+\rho_{\rm exc}(u)\quad(u\ne0),\qquad
\sum_{u\ne0}\rho_{\rm exc}(u)=O_d(n^2).
\tag{2}
\]
No separate local estimate is used at \(u=0\).
Indeed \(r(s)=\#\{(x,y):f(x)-f(y)=s\}\) satisfies
\(r(s)\ll L\) for \(s\ne0\): the actual nonzero gap divides \(s\), and for
each gap one solves a quadratic. Also \(r(0)\le3n\), so
\(T_4=\sum_s r(s)^2\ll Ln^2\). Therefore \(\rho(0)\le T_4\) without
assuming \(f\) is injective on \(A\).
The coefficients \(b(u)\) of \(|F|^4\) are nonnegative and even,
\(\sum_u b(u)=n^4\) and \(b(u)\le b(0)=T_4\). Consequently
\[
\sum_h\int|F|^4 |F_h|^2=\sum_u b(u)\rho(u)\ll Ln^4.
\]

For the full alphabet, \(G=\sum_h F_h=|F|^2\). Cauchy gives
\(T_8\ll Ln^4\#\{h(x,y):x,y\in A\}\). There is also a conclusion directly
on an arbitrary \(J\)-label subset: let \(G_J\) collect the true chords
with one chord in that menu, possibly with a further physical filter.
Then \(T_J=\int|F|^6 G_J\) is precisely the count of corresponding original
eight-root records (one designated chord). Since
\[
T_J^2\le T_8 \int |F|^4 |G_J|^2\ll L T_8 n^4 J,
\tag{3}
\]
at \(T_8\ge n^{5+\delta}\) such a menu with
\(J\le n^{1+\delta-\epsilon}\) occupies \(O(Ln^{-\epsilon/2})\) of the
original octets. For example, labels of physical multiplicity
\(\ge n^{1-\delta+\epsilon}\) form such a menu. Neither formula implies
that a chosen menu captures the original moment.

## 2. Real coefficients and a uniform quadratic-norm elementary fact

For \(P(x)-cy\), the collision equations in the coefficients
\((P_d,\dots,P_1,c)\) have integer rows
\((x^d-x'^d,\dots,x-x',-(y-y'))\) of height \(M^{O_d(1)}\).
Take a maximal independent set of actual collision rows and use Cramer's
rule to produce an integer basis of its real nullspace of polynomial
height. The leading coefficient and \(c\) are nonzero in some actual
real solution. One can therefore choose a small integer combination of
basis vectors retaining both nonzero values. This replacement may only
**enlarge** each collision set: the energy and menus are still those of
the original real label. The identical argument works against \(c f(y)\),
using the last row entry \(-(f(y)-f(y'))\), retaining nonconstancy of
\(P\), \(c\ne0\), and one specified degree-\(\ge2\) coefficient of \(P-cf\).
For general \(P\(x\)-Q\(y\)\), include both blocks of monomial differences,
choose the bounded-height nullspace vector retaining both leading
coefficients, and proceed equally. Functions on a fixed denominator
lattice are handled by one fixed
integer clearing of roots and scores.

We use: for fixed exponents \(C\), integers
\(D,N\ne0\) of height at most \(M^C\), the equation \(X^2-DY^2=N\)
has \(O_C(M^{o(1)})\) integer solutions of height at most \(M^C\).
For positive square \(D\) this is direct factoring. Otherwise extract
the square part of \(D\) and regard \(X+Y\sqrt D\) in the maximal order of
the quadratic field. Its principal ideal divides \((N)\); at most
\(\prod_{\ell\mid N}(v_\ell(N)+1)^2\) ideal factors occur (one ramified
prime has at most \(2v_\ell(N)+1\) choices). In any one ideal the
generators differ by units. Imaginary fields have at most six units.
In real fields both embedded generator magnitudes are between fixed
positive and negative powers of \(M\) because their product is \(N\).
A real quadratic unit of absolute value larger than one is at least
the golden ratio, from its nonzero integral trace and norm \(\pm1\).
Thus \(O_C(\log M)\) generators occur per ideal, uniformly in \(D\).
For \(N=0\) use the factors separately: for fixed \(X\), at most two
values of \(Y\); in a nonsplit or definite form only the origin.
A fixed translated positive definite quadratic with coefficients
\(1,3\) is included by completing squares and clearing all bounded
denominators.

## 2a. Any nonlinear polynomial shore: a direct full energy payment

If either \(P\) or \(Q\) is nonlinear, assume by transpose it is \(P\).
Choose the bounded-height integer replacement as above. Write
\(r_P(s)=\#\{(x,x'):P(x)-P(x')=s\}\) and similarly \(r_Q\).
The true nonzero raw gap divides an integer \(s\ne0\), after which an
equation of degree \(\deg P-1\ge1\) remains. Therefore
\(r_P(s)\ll L\) for \(s\ne0\); at \(s=0\),
\(r_P(0)\le\deg(P)n,\ r_Q(0)\le\deg(Q)n\), and
\(\sum_s r_Q(s)=n^2\). All same-label pairs, over **every** score \(u\),
are bounded by
\[
\sum_u\rho(u)\ \le\ \sum_s r_P(s)r_Q(s)\ \ll\ Ln^2.
\]
This pays (1) and (3) outright, with no norm-zero classification. It
also gives \(\#\{h\}\gg m^2/(Ln^2)\) for any mask of \(m\) true
chords, by Cauchy on the physical label sizes. In particular the full
nonlinear labels number at least \(n^2/L\); it is only in the
two-affine case that a small full label set can yield an \(Ln^5\)
upper from (1). The stronger per-score receiver below can still be
used on a physical menu; it is not a prerequisite for (1).

## 3. Nonzero affine slope and the higher-degree polylinear case

Write \(j=x-x'\), \(k=y-y'\), \(X=x+x'\), \(Y=y+y'\). Then
\[
4u=j[a_0(j^2+3X^2)+4b_0X+4\kappa_0]
-k[a_0(k^2+3Y^2)+4b_0Y+4\kappa_0].
\tag{4}
\]
For \(h=x-\lambda y\), no nontrivial collision exists for irrational
\(\lambda\). If any nontrivial collision exists for rational
\(\lambda=a/b\ne0\) in lowest terms, \(|a|,|b|\le 2M\). Here
\(j=at,k=bt\). For \(u\ne0\), \(t\ne0\) divides \(4u\). Given \(t\),
(4), with \(X_1=3a_0X+2b_0,\ Y_1=3a_0Y+2b_0\), prescribes
\[
aX_1^2-bY_1^2=D_t,\quad
D_t=3a_0[4u/t-a_0(a^3-b^3)t^2-4\kappa_0(a-b)]
       +4b_0^2(a-b).
\]
If \(D_t\ne0\), multiply by \(a\) and use the uniform norm bound with
coefficient \(ab\); there are \(O(L)\) total possibilities over \(t\).
If \(D_t=0\), fixing \((x,x')\) determines \(t,X_1\) and leaves at most
two \(Y_1\), hence at most two \((y,y')\). This exceptional set, over
**all** scores, has at most \(2n^2\) records. Opposite signs of \(a,b\)
only admit the origin of the homogeneous definite form. These are no
missing norm-zero contributions.

For degree \(d\ge2\), use the integer replacement of §2, and let \(z=x'\).
A nonzero score collision with \(k=0\) satisfies \(P(x)=P(x')\), \(y=y'\)
and has only \(dn^2\) records over all scores. Otherwise \(j\ne0\) and
\(ck=P(x)-P(x')\), so \(j\mid cu\). For each signed divisor \(j\) of \(cu\)
set
\[
K_j(z)=[P(z+j)-P(z)]/j,\qquad
H_j(z)=c[f(z+j)-f(z)-u].
\]
The first is integral of degree \(d-1\), the second integral of degree two.
Since \(ck=jK_j(z)\), the true lower cubic divided difference is
\[
H_j(z)/K_j(z)=j\, [f(y)-f(y')]/k.
\tag{5}
\]
In particular \(K_j(z)\mid H_j(z)\) and \(K_j(z)\ne0\). Over the rationals
take the complete polynomial gcd, with primitive integral factors
\(K_j=\alpha G K_1,\ H_j=\beta G H_1\).
The factors and contents have polynomial height at fixed degree; e.g.
use the usual factor height estimate from the product of
\(\max(1,|\text{root}|)\) and the integral leading coefficients.
The true \(z\) is not a zero of \(G\). If \(K_1\) is nonconstant, (5)
implies \(K_1(z)\mid\beta H_1(z)\). The integer polynomial Bézout identity
for the nonzero resultant gives
\(K_1(z)\mid\beta\operatorname{Res}(K_1,H_1)\), a nonzero integer of
polynomial height. Each of its signed divisor values fixes at most
\(d-1\) choices of \(z\); then \(k\) is determined, and the lower cubic
divided difference fixes \(Y\) up to two possibilities by (4).

If \(K_1\) is constant, \(K_j\) divides \(H_j\) over the rationals,
so \(d=2\) or \(d=3\). In degree three the ratio in (5) is constant.
In degree two it is linear in \(z\), hence affine in \(k=jK_j(z)/c\).
After completing the squares in
\(a_0(k^2+3Y^2)+4b_0Y+4\kappa_0\), the lower relation is a
**definite** translated norm in \(k,Y\). For each fixed \(j\) the
number of bounded solutions is \(O(L)\), and a zero completed norm
has only one possible pair. Each \(k\) leaves at most \(d-1\) values of
\(z\). This gives (2) in every fixed degree with a linear opposite
shore, not just degrees one and two.

## 4. A common quadratic, exceptional repetitions, and a true reflection

Up to multiplication and an additive constant, the common label is
\((x-c)^2-(y-c)^2\) for any real \(c\). If a nonzero score collision
exists, then \(j\ne k\): equality at \(j=k\) implies either both gaps
zero or \(X=Y\), producing \(u=0\).
Thus \(2c=(jX-kY)/(j-k)\), and the centre has bounded rational height.
Translate by \(c\) and clear its denominator in the four actual roots
and the score. We continue to write \(u,j,k,X,Y\) for the transformed
integer quantities, and \(a_0,b_0,\kappa_0\) for the integer coefficients
of the transformed cubic. Their heights remain polynomial. The raw
constraint is \(jX=kY\), so the quadratic coefficient of the
transformed cubic cancels in (4).

If \(j=0\) and \(k\ne0\), then \(x=x'\) and \(y'=-y\) in the
transformed variables, giving at most \(n^2\) records over all scores;
the transpose costs at most \(n^2\) more. Otherwise put
\(j=ga,\ k=gb\), \(g=\gcd(j,k)>0\); then \(X=bv,\ Y=av\) with \(v\)
integral. If \(d=a-b\) and \(m=a+b\), (4) becomes
\[
16u/(gd)=3a_0(m^2-d^2)(g^2-v^2)+4a_0d^2g^2+16\kappa_0.
\tag{6}
\]
Here \(g,d\ne0\) with \(g\) and \(d\) obtained by successive signed
divisor choices, since \(gd\mid4u\). For each \(g,d\), if the prescribed
product in (6) is nonzero, both factors can be recovered up to
\(O(L)\) choices, hence at most \(O(L)\) tuples. If that product is zero,
\(m^2-d^2=4ab\ne0\), so \(v=\pm g\). For \(v=g\) one has
\(x=y,\ x'=-y'\); for \(v=-g\), \(x'=y',\ x=-y\).
Either way there are at most \(n^2\) records over **all** scores per
choice of sign, without charging a separate multiplicity for each
\(g,d\) or for each \(u\). This accounts for every zero-product branch.

Let \(R\) be reflection about the cubic inflection point
\(-b_0/(3a_0)\) in the original coordinates. Then
\(f(R(y))=2f(-b_0/(3a_0))-f(y)\). For
\(h=Q(x)+Q(R(y))\), apply the exact recut
\[
(x,y,x',y')\ \mapsto\ (x,R(y'),x',R(y)).
\]
Equality of these two original labels becomes equality of the common
quadratic **difference** on the recut chords, and the actual score
difference \(u\) is unchanged. This map is injective. The enlarged
alphabet \(A\cup R(A)\) has at most \(2n\) entries of a fixed
denominator, so the justified \(\ell^1\) exceptional payment and the
regular fibre bound remain valid.

### Independent quadratic centres are different

For \(f(x)=x^3\) and \(h=(x-3/2)^2-(y+3/2)^2\), take any positive odd \(b\):
\[
x=(3b+11)/2,\quad x'=(b-5)/2,\quad
y=(3b+13)/2,\quad y'=(b+13)/2.
\]
These are actual integers. Both unscaled labels equal \(-12b-48\).
Also \(x^3-y^3-x'^3+y'^3=182\). For all sufficiently large \(b\)
the four roots are pairwise distinct, so on an integer interval
there are \(\gg n\) actual same-label records at a single nonzero
\(u\). The two original raw gaps are the constants \(-1,-9\).
The moment bound (1) is **true** for those independent quadratics by
§2a. The example invalidates treating the entire nonzero fibre as a
subpower norm outside the repetition and zero-gap degeneracies of
the common-square case. Any larger theorem has to price such new
physical resonance families.

## 5. A polynomial against the cubic score

For \(h=P(x)-c f(y)\),
\[
(P-cf)(x)-(P-cf)(x')=-c u.
\]
If \(P-cf\) is constant it forces \(u=0\).
If \(P-cf\) has degree at least two, the rationalization of §2 makes this
an integer equation of fixed degree and polynomial height, without
dropping any true collision. At \(u\ne0\) its left raw gap divides
\(cu\), and after the gap is fixed one solves a nonconstant polynomial.
This gives \(O(L)\) upper pairs. A known nonzero \(f(y)-f(y')\) is
also a binary \(O(L)\) fibre. If the latter score is zero,
same-label equality entails \(P(x)=P(x')\) and \(f(y)=f(y')\);
all those exceptions cost at most \(3\deg(P)n^2\).
This is a separate label receiver, not permission to replace the true
scores by arbitrary quadratic projections.

## 6. Relation to prior work and finite regression

[Hughes–Wooley, arXiv:1911.12262v1, §3, (3.6)–(3.9)](https://arxiv.org/pdf/1911.12262#page=9)
provides the ordinary signed raw-gap foliation and divisor product for
a general polynomial, i.e. the predecessor of the \(\lambda=1\) case
in spirit. Our closed cases above use the actual tilted/mixed label
receivers and their global exceptional payment. This is not a claim
that their two-dimensional restriction bound controls the missing
unrestricted scalar moment.

The exact [regression](../experiments/check_raw_projected_chord_hua.js)
compares the physical same-label collision sum, the Fourier coefficient
formula, and a direct convolution of the original true cubic chords.
It checks the true sub-menu eight-root Cauchy identity, affine
split/Pell/definite forms, rational/irrational projections, common-square
zero branches, mixed degree \(2/1\), \(3/1\) and \(4/1\), the physical
reflection recut, the opposite-score case, and the independent-centre
counterexample. It is a finite arithmetic check, not a simulation of
the asymptotic gain in (3).
