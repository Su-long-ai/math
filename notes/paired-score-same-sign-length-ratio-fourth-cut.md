# A genuine paired-score cut in the distinct-alias fourth route

This is a count of actual root tuples in the
[true row fourth mean](large-q-row-bank-fourth-benchmark.md),
including a nonempty \(R\ne R'\) branch at actual depth one.
It does not bound the unrestricted
[four-distinct signed phase](large-q-four-distinct-score-alias-reduction.md).
The cut uses two pinned exact chord scores and a
**definite** center equation, so there is no singular
binary-norm branch to pay.

## 1. Absolute upper with two pinned exact scores

Work in integral depressed coordinates \(f(x)=x^3+kx\)
with root heights \(O(M)\), polynomial-height \(k\), and
a common nonzero-sign monotone piece.
Use genuine \(p\asymp P=n^a,\ q\asymp Q=n^b\),
\(M\asymp n^2\) and actual light \(p,q,pq\) populations.
In a fixed row bank \((p,q,i,j)\), let
\[
 W=M^{O(\eta)}n^2/(P^2Q)
\]
be the raw mass cap for the actual ordered \(q\)-contacts
from \(p\)-row \(i\) to \(p\)-row \(j\).
The same cap applies after the score-\(q\) enlargement
on the actual trimmed populations: fixing one endpoint
places the other in at most three actual \(q\)-classes.
Exclude primes at which the polynomial is constant.

Consider an exact fourth tuple of this bank:
four actual chords with the sign pattern of
\(v_1+v_2-v_3-v_4=0\), where
\(v_j=f(x_j)-f(y_j)\) are genuine nonzero scores.
Choose two slots whose **signed** ordinary lengths in
this equality have the same sign, and pin the other
two whole chords and hence both their exact scores.
After reversing any selected slot with a negative
symbol in the equation, write its directed length as
\(h_j\) and its center \(S_j=x_j+y_j\).
The two unknown effective gaps now satisfy
\(h_1h_2>0\). The pinned exact score sum determines
their common nonzero target \(D\):
\[
  f(x_1)-f(y_1)+f(x_2)-f(y_2)=D,\qquad
  3h_1 S_1^2+3h_2 S_2^2
       =4D-h_1^3-h_2^3-4k(h_1+h_2).                 \tag{1}
\]
The right side of the second equality never vanishes
on these actual endpoints: its left side has two
terms of the same sign and the actual centers are
nonzero on the common-sign root piece. The same
argument applies when \(k=0\), without any nonvanishing
assumption on an auxiliary derivative.

Suppose at most \(J\) ratios \(|h_1|/|h_2|\) are
supplied after the two whole pinned chords and their
actual labels. For each, write \((h_1,h_2)=g(A,B)\)
with coprime positive integers \(A,B\) and signed
\(g\ne0\). Integer cubic differences are divisible by
their actual lengths, so \(g\mid D\). The signed
divisors fix \(g\), hence both actual lengths.
Then (1) is a nonzero positive-definite binary norm,
after multiplying by the sign if necessary.
It has only \(O(M^\eta)\) bounded actual lifts,
uniformly in the coefficients: for positive
\(A',B',N'\), map \(A'u^2+B'v^2=N'\)
to the norm of \(A'u+v\sqrt{-A'B'}\) in its imaginary
quadratic field. There are divisor-many integral
ideals of norm \(A'N'\), with at most six possible
unit associates per ideal. All heights used in this
argument are polynomial in \(M\); ratios whose
reduced numerator or denominator exceeds the
genuine height may simply be omitted.
The centers and lengths determine all four actual
unexposed endpoints, up to at most their already
specified ordering.

At fixed \((p,q,i,j)\) there are at most \(W^2\)
weighted choices of the two pinned chords. Summing
all actual row pairs and both prime bands gives
\[
        \boxed{\ \ O(M^\eta J n^4/(P Q))\ \ }.        \tag{2}
\]
Its ratio to the required fourth budget
\(B_4=n^{6+2\delta}/(P^5Q^4)\) is at most
\(M^\eta J P^4Q^3/n^{2+2\delta}\).
Thus this sector is power-small when
\(\log_n J+4a+3b<2+2\delta\) with a strict margin.
The two pinned chord roles can be chosen in any
fixed way or a bounded union of possibilities.
One may restrict to a one-direction bank by
Minkowski for its even fourth norm, in which case
two same-side slots always give (1).
Alternatively apply the same exact count to any
given pair of effective lengths of the same sign
in the original tuple.

An unconditional **defined subfamily**, with no
supplied length ratio, is obtained by requiring
\[
             \gcd(|h_1|,|h_2|)\ \ge M/K .
\]
Then there are \(O(K^2)\) possible reduced ratios.
If the two \(p\)-rows are distinct, there are in fact
only \(O(K^2/P+K)\) possible ratios at that label pair:
the common gcd is a \(p\)-unit, and the numerators
satisfy \(A\equiv B\) or \(A\equiv-B\bmod p\),
according to the two original orientations.
In the generic small-parameter window, for instance,
\(K=n^\kappa\) with \(2\kappa+4a+3b<2+2\delta\)
gives a fixed saving. This includes equal actual
lengths, but nothing asserts that a generic quartet
has a large common ordinary length divisor.

This result bounds a genuine nonnegative exact
subcount of \(\int|G|^4\), which is the object
compared to the distinct-alias term by the
inclusion-exclusion estimates. For a true tuple
with all four native score contacts, the normalized
coefficient of the four-distinct alias kernel is
\((q)_4/q^4\le1\); the same absolute bound then
holds for that tuple component in the whole exact
alias expansion. No bound for the pointwise signed
integrand or for general cancellations on an
arbitrary real mask follows from (2).

## 2. Growing-prime exact \(R\ne R'\) holdouts at depth one

The following pure-cube family verifies that the same-side
equal-length sector has actual off-diagonal resultants,
nonzero whole ordinary defect, two distinct unit \(p\)-rows,
and four derivative-separated exact-depth-one contacts.

Take a growing prime \(p>3\), set \(\ell=9p^2+1\), and put
\[
 A_0=(\ell^3-1)/9,\quad B_0=3(\ell^3+1),\quad
 U=-p(1+p),\quad V=2,\quad W_0=p,\quad Z=2(1+p),\quad
 K_0=\tfrac12 B_0(1+p)-A_0/p .
\]
In particular \(p^2\mid A_0\) and all these coefficients
are of fixed polynomial height in \(p\).
Use the four actual lengths \((h,h,\ell^2 h,h)\), and
define their four centers by
\[
 \begin{split}
 S_1-\ell S_3&=A_0h+U s,&
 S_1+\ell S_3&=B_0h+V s,\\
 S_2-S_4&=W_0s,&
 S_2+S_4&=2K_0h+Zs .
 \end{split}                                             \tag{3}
\]
The product of the two first expressions plus that of
the two last equals \(A_0B_0 h^2\), since
\(UV+W_0Z=0\) and \(A_0V+B_0U+2K_0W_0=0\).
Consequently
\(S_1^2+S_2^2-\ell^2 S_3^2-S_4^2
      =(\ell^6-1)h^2/3\).
Taking \(x_j=(S_j+h_j)/2,\ y_j=(S_j-h_j)/2\)
and \(v_j=x_j^3-y_j^3\) gives
\(v_1+v_2=v_3+v_4\) exactly by
\(4v_j=h_j^3+3h_jS_j^2\).

Choose a separate growing prime \(q\) and
\(h\) a positive multiple of \(4\ell q\) with
\(p\nmid h,\ q\parallel h\).
Take \(s\) a multiple of \(4\ell p\) with \(q\nmid s\)
and \(s\asymp c p^4 h\) for a sufficiently small
fixed positive \(c\), say \(s/(p^4 h)\in[1/100,2/100]\).
Both centers and lengths are even integers.
Modulo \(p\) the four centers are \(3h+s=3h\)
and the lengths are \(h\). Thus all \(x\)-roles lie
in the actual \(p\)-row \(2h\bmod p\) and all \(y\)
in the distinct unit row \(h\bmod p\).

Modulo \(q\), the four centers are \(s\) times their
slope coefficients in (3). These rational coefficients
are pairwise distinct up to sign and nonzero over
\(\mathbb Q\) for sufficiently large \(p\):
they have respective sizes or asymptotics
\(-\tfrac12p^2,\ \tfrac32p,\ 1/18,\ \tfrac12p\).
Omit the boundedly many \(q\)'s dividing their
numerators, pairwise squared differences,
fixed denominators or \(\ell Z\).
Their four roots in the matched actual \(q\)-rows
then have distinct, nonzero derivatives \(3x_j^2\bmod q\).
All lengths and all chord scores are at exact depth one.
The common score \(d=v_1-v_3=v_4-v_2\) is nonzero and
also at exact depth one, since
\(4d=-3hp s(2K_0h+Zs)\).

For the actual signed square block
\((x_1,y_3;y_1,x_3)\) the opposite-gap resultant is
\(R_1=h_1h_3(x_1-x_3)(y_1-y_3)\).
For \((x_4,y_2;y_4,x_2)\) it is
\(R_2=h_4h_2(x_4-x_2)(y_4-y_2)\).
These are the two actual blocks at the same score \(d\).
Here \(S_3\asymp p^4h\) and \(S_3>\ell^2 h\),
\(S_1\asymp p^6h\), and
\(S_2,S_4\asymp p^7h\), with
\(|S_2-S_4|=ps\asymp p^5h\).
All eight roots are positive and distinct for sufficiently
large \(p\). In particular
\[
         R_1\asymp p^{16}h^4,\qquad
         R_2\asymp p^{10}h^4,
\]
so they are genuinely different. The whole ordinary defect
in the original signed fourth equation is
\((1-\ell^2)h\ne0\). The whole signed square defect is
\(h(S_1+S_2-\ell^2S_3-S_4)\asymp-p^8h^2\), also nonzero.
All these assertions are tested in the
[integer regression](../experiments/paired_score_same_sign_fourth_checks.py).

At the critical height one can take
\(p\asymp N^a,\ q\asymp N^b,\ h\asymp N^2/p^7\)
provided \(9a+b<2\) with margin and \(p,q\) are in
distinct bands. The interval for \(h/(4\ell q)\) grows
as a fixed power, so the indicated unit requirements
can be met, and likewise the interval for \(s\).
The maximum root height is \(\asymp N^2\);
the smallest physical gaps are \(\asymp N^2/p^7\).
One can pad the eight points to size \(\asymp N\)
with light \(p,q,pq\) caps for those chosen labels,
since \(P Q\ll N\) in the critical window of (2).
No bulk count is asserted. These are held-out
fourth-bank configurations, not original primitive
mixed tuples in which a large prime is exclusive
to one opposite-sign gap: here all four native
chords deliberately share \(q\).

## 3. Opposite signed stationary differences and other exact scales

Write \(\Phi_k(t)=t^3+4kt\). Equation (1) with arbitrary
effective signs has right side \(4D-\Phi_k(h_1)-\Phi_k(h_2)\).
For any signed length-ratio menu the same proof gives (2)
on its nonzero-right-side part. Indeed \(g\mid D\) as
before, and a nonzero binary norm has divisor-many lifts.
For an indefinite nonsplit form this follows by counting
ideals of a prescribed nonzero norm in the real quadratic
field and then the bounded representatives of a unit orbit.
The real embedding of the norm element lies between
inverse-polynomial and polynomial height, since its
other embedding has polynomial height and the norm is
a nonzero integer. Thus the number of powers of the
fundamental unit in this range is \(O(\log M)\) uniformly:
a real quadratic unit of absolute size greater than one
has a fixed lower bound above one. The split case is a
product of two linear factors at a known nonzero value.
For same-sign forms the elementary argument in §1 suffices.

In particular the right side does not vanish in these
genuine stationary-difference sectors:

* If the two effective lengths have opposite signs and
  their positive ratio is not a rational square, a
  nonzero pair of actual rational centers cannot be
  isotropic for their quadratic form.
* If the actual effective lengths are exactly \(h,-h\)
  and the pinned exact difference is nonzero, then
  \(\Phi_k(h)+\Phi_k(-h)=0\), so the right side is
  nonzero. This is a fixed-length cancellation across
  opposite roles, not an assumption about the resultant.
* For pure cubes with both true \(q\)-contacts at **depth
  one**, any pinned exact difference \(D\ne0\) of
  \(q\)-valuation at most two makes the right side
  nonzero for **every** signed length ratio in the
  menu: both cubes of the genuine lengths are divisible
  by \(q^3\). No extra ordinary digit has been inferred
  for either contact. For general \(k\) the corresponding
  statement requires the actual valuation comparison
  with \(\Phi_k\), and is not automatic.

When the pinned exact signed total is \(D=0\), both the
pinned pair and the remaining pair have one exact score
recoverable from the other. Each costs \(O(M^\eta W)\)
choices by the nonzero binary divisor bound, so the entire
\(D=0\) sector costs \(O(M^\eta n^4/(P Q))\) after the
true label and row sums, with no ratio assumption.

The definite same-effective-sign argument also has two
absolute unmarked interfaces. In the original eight-root
equation, exposing two whole actual chords, with no
prime or row labels, costs at most \(n^4\).
A \(J\)-menu of true ratios for the other same-sign
effective lengths costs \(O(M^\eta J n^4)\), regardless
of whether its two resultants agree. Thus \(J\le n\)
is fifth-scale without any height bound on the reduced
ratios beyond their actual root height. This is useful
only when those menus are independently supplied;
no such coverage of the original primitive off-diagonal
is established. In an actual six-root hexagon,
one can instead expose its one oppositely signed chord
to fix the other two chords' same-sign sum.
A \(J\)-menu depending on that whole actual chord and
its true \(q\) costs \(O(M^\eta J n^2)\):
the \(q\) label already attaches by its nonzero gap,
and \(p\) then attaches by the completed actual gaps.
If the selector is also allowed to depend on \(p\)
before completion, the raw bound costs one extra \(P\).
This argument is valid at depth one or depth two
separately and never promotes an ordinary contact.

## 4. Positive exact subtraction, followed by a signed minor transfer

The large-gcd sector, or an admissible ratio-menu sector,
can be subtracted as a **nonnegative exact root subcount**
before making any real-phase localization. It does not
require replacing three or four Fourier factors by their
absolute values, and it does not require the marked tuples
to be expressible as a product of separately trimmed edge
banks. Concretely, put an indicator for this sector on
the actual weighted tuples of the even fourth expansion,
including their genuine native contact conditions.
At exact total score zero its count is nonnegative and
is bounded by (2) (or its \(K^2/P+K\) improvement).
Subtract only this actual tuple count, not a claimed
pointwise majorant for independent Fourier factors.

There is also a signed continuous comparison if desired.
Define \(D_{\mathrm{mark},p,q,i,j}(\alpha)\) by taking
this same true tuple filter **before** enforcing total
scalar equality in the four-distinct alias expansion.
Require that all four actual nonzero scores are divisible
by the genuine \(q\) (e.g. all four genuine native ordinary
contacts). For each such tuple the alias sum is simply
\((q)_4/q^4\) times its original phase, since every
individual alias phase is one on its corresponding true
score modulo \(q\). Thus its exact zero coefficient is
bounded by the same true count (2). Its raw Fourier
\(\ell^1\)-mass, whether before or after taking real parts,
is at most \(W^4\) for that bank: do not enforce scalar
equality when bounding the raw mass.

Now use the exact sharp
[joint-minor mask](jointly-minor-true-four-aliases.md)
\(\Theta_q\), which excludes all source aliases. Its
zero coefficient multiplies the marked exact count by
a number at most one. Its nonzero coefficients cost at
most
\[
             O\!\left(M^\eta
                        \frac{n^8}{P^5 Q^3}
                        \frac{Q L_0}{M^3}\right)
\]
after the true label and row sums. This is \(o(B_4)\)
in the same strict range as that note. Consequently
the **signed** marked contribution on the true joint
minor complement is negligible whenever the exact
subcount (2) is power-small. This uses a Fourier test
of the actual sharp indicator, not a claim that the
marked term's absolute value, or any arbitrary weighted
subcollection on the minor samples, is pointwise small.

## 5. A lower gcd cutoff for the alternate own-\(p\) pairing

There is a different unconditional true subfamily that uses
**both** actual pairings. Consider two opposite fourth slots,
say \((x_1,y_1)\) and \((x_3,y_3)\).
Their own-\(p\) comparison chords are
\[
        D_x=x_1-x_3,\qquad D_y=y_1-y_3.
\]
Both are genuine \(p\)-strides. Suppose the two native
ordinary \(q\)-chords live in **distinct** real \(q\)-rows.
Then \(D_x\equiv D_y\not\equiv0\bmod q\), by the actual
two native matchings. Write \(D_x=g a,D_y=g b\) with
\(g>0,\ (a,b)=1\) and signed integral \(a,b\).
The common divisor is a \(q\)-unit, so
\[
                             a\equiv b\bmod q.             \tag{5}
\]
For the defined high-gcd sector \(g>C M/Q\), with a fixed
constant \(C\) larger than the true height-range constants,
one has \(|a-b|<q\), and (5) forces \(a=b\).
Thus the two native ordinary lengths really are equal:
\(x_1-y_1=x_3-y_3=h\).
Their equal length is now a **consequence** of the two
different actual pairings and the gcd size, not supplied.

Pin the other two whole true \(q\)-chords. Their exact
scores fix \(D=v_1-v_3\), which cannot be zero on a
common nonzero-sign root piece here:
\[
           D=3h(y_1-y_3)(y_1+y_3+h).
\]
The middle factor is nonzero by the actual distinct
\(q\)-rows, and the last is a nonzero signed root-center
sum. Divisor enumeration of these three factors therefore
fixes \(h,y_1,y_3\) with \(O(M^\eta)\) lifts.
The same \(W^2\) pinned mass and genuine row/label sums
give an unconditional \(O(M^\eta n^4/(P Q))\) upper.
The threshold \(M/Q\) concerns the gcd of the two
**alternate** own chords, not the native-length gcd
in §1. There is no assertion for the same-\(q\)-row
branch of this implication.

More generally for \(g\ge M/K\), (5) limits the possible
signed primitive slope pairs to \(O(K^2/Q+K)\).
At a fixed signed slope the same norm proof as in §3
now applies to the **alternate** chord comparison
\(f(x_1)-f(x_3)-[f(y_1)-f(y_3)]=D\).
This gives \(O(M^\eta n^4(K^2/Q+K)/(P Q))\)
on its nonresonant \(D\ne0\) sector, including the
definite form when \(ab<0\). For \(K\ge Q\),
the benchmark ratio is at most
\(M^\eta K^2P^4Q^2/n^{2+2\delta}\).
The pure-cube depth-one nonresonance shortcut from §3
does **not** transfer to these alternate chords, which
are \(q\)-units by hypothesis; the broader-\(K\) result
must genuinely retain nonresonance. The small-\(K\)
equal-slope cut above has no such qualification.
These sectors can be positively subtracted at the
exact coefficient, and signed-transferred as in §4.

In the growing-prime fixture of §2, use slots \(4,2\),
which have distinct regular \(q\)-rows and exactly
equal native lengths. Their two alternate gaps are
both \(-ps/2\), so \(g\asymp p^5 h\asymp M/p^2\).
It exceeds \(C M/Q\) by a fixed power if \(2a<b\)
with margin. Thus the alternate gcd branch is genuinely
nonempty with all four native depths exactly one,
at its claimed \(R_1\ne R_2\) fixture.
