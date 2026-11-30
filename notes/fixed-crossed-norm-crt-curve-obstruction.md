# Actual two-dimensional resultant pairs at one crossed norm

This is a pointwise barrier for converting fixed crossed Gaussian
data and a few exact CRT marks to a short list of resultant curves.
It retains genuine integer cube equalities, all long chords, a
nonzero full ordinary defect, and the public nondegeneracy
conditions. The construction has a large common score divisor
and low mass; it does not obstruct an extremal primitive inference.

Use the [crossed norm definitions](cross-norm-adaptive-resultant-curves.md)
\[
 D=V_1+V_s=V_2+V_4,\qquad
 U=D-h_2(C_1+C_s),\qquad W=h_1h_2,\qquad N=U^2+W^2 .
\]
Here \(V_i=h_i C_i\), \(4C_i=h_i^2+3S_i^2\), and the actual ordered
endpoints of the chord are \((S_i+h_i)/2,(S_i-h_i)/2\). The positive
root roles in the cubic equality are \(x_1,y_2,x_s,y_4\), and its
negative roles are \(y_1,x_2,y_s,x_4\). The resultants \(R,R'\)
are those of the original noncrossed blocks in that note.

## 1. One norm, four fixed actual gaps, and two free parameters

Set
\[
 (h_1,h_2,h_s,h_4)=G(-640,-603,-270,-397)
                  =G(L_0,H_0,J_0,K_0)
\]
for a common positive even integer \(G\). The following exact identities
are checkable on the displayed integers:
\[
 L_0^3+J_0^3=H_0^3+K_0^3=-281827000,\qquad
 L_0-H_0=-37,\quad J_0-H_0=333 .
\]
If \(S_s=S_1/3\), the center-dependent part of \(U\) vanishes.
The equality of the complete two crossed scores then holds if
\[
 603 S_2^2+397 S_4^2=670 S_1^2.                          \tag{1}
\]
In that case
\[
     U=2280125 G^3,\qquad W=385920G^2
\]
and hence also \(N\), \(h_1,h_2,h_s,h_4\) are fixed independently of
the free centers. The full ordinary defect in the specified signed
root order is \(90G\).

The cone (1) contains \((156,21,201)\). Put
\[
 A_0(u,v)=603u^2+397v^2,\qquad B_0(u,v)=12663u+79797v,
\]
and take
\[
 (S_1,S_2,S_s,S_4)
 =(156A_0,21A_0-2B_0u,52A_0,201A_0-2B_0v).
                                                        \tag{2}
\]
These formulas are the second-intersection parametrization of the
cone, or follow by direct expansion in (1). On \(B_0\ne0\) and
\(u>0\) they are injective: the quotient of
\(S_2-21S_1/156\) by \(S_4-201S_1/156\) recovers the projective
ratio \(u:v\) (including a zero denominator), while \(S_1\) fixes
the positive size.

Take \(G\asymp X\), \(u\) in a box of length \(X^{1/4}\) around
\(397\sqrt X\), and \(v\) in such a box around \(-63\sqrt X\),
with all three variables even. The limiting direction has \(B_0=0\).
The centers are positive and of size \(X\), with leading ratios
\(156:21:52:201\); their absolute leading constants are large
enough relative to \(|h_i|\) when \(G\in[X,2X]\).
With a fixed sufficiently large ambient constant, all eight roots
are in \([1,M]\) with \(M\asymp X\), and all pairwise root gaps
are \(\asymp M\). In particular the roots are actually distinct
and no chord is the reverse of a different chord.

## 2. Arbitrary bounded-degree curves cannot absorb the grid

Both \(S_2-S_1=-135A_0-2B_0u\) and
\(S_4-S_s=149A_0-2B_0v\) are homogeneous binary quadratics.
They are nonproportional: their mixed coefficients have the same
sign while their \(u^2\) coefficients have opposite signs.
Two nonproportional homogeneous forms of the same positive degree
in two variables are algebraically independent. Indeed a polynomial
relation splits by total homogeneous degree, and each resulting
nonzero homogeneous relation would make their nonconstant rational
quotient algebraic over the constant field.
By the exact resultant formulas, \(R,R'\) are separate nonzero affine
rescalings of the squares of these two forms. They too are algebraically
independent over \(\mathbb R\), for every fixed \(G\ne0\).

A nonzero (even real-coefficient) polynomial \(F(R,R')\) of degree
at most \(d\) therefore pulls back to a nonzero polynomial in
\((u,v)\) of degree at most \(4d\). On any Cartesian grid with
side cardinalities \(\asymp L_*\), the elementary polynomial zero
bound gives \(O_d(L_*)\) hits. This is true even for coefficients
chosen after seeing the entire grid, all four fixed gaps, or the
actual input \(A\). Remove the line \(B_0=0\) and the zeros of
\(R-R'\) at this cost. Thus a grid with \(\gg L_*^2\) actual tuples
requires \(\gg_d L_*\) degree-\(d\) curves to cover them.

One may also remove every public two-root ordinary/square-sum
coincidence by a fixed number of such polynomial zero tests.
The three forms \(S_1,S_2,S_4\) are linearly independent:
after eliminating the \(A_0\) term, the remaining linear combination
is \(B_0\) times a linear form in \(u,v\), and \(A_0\) does not
vanish identically on \(B_0=0\). An opposite-side comparison using
different chord-index sets therefore has nonzero leading quadratic
ordinary part, since the coefficient \(S_s=S_1/3\) cannot cancel
an integer coefficient of size at most one of \(S_1\).
When the index sets are the same, the difference is the sum of two
entries of \(G(-640,603,-270,397)\), never zero. For squares and
different index sets, leading quartic equality would give a new
homogeneous relation in \(S_1^2,S_2^2,S_4^2\) after substituting
\(S_s^2=S_1^2/9\). Their only relation is (1), since (2) is dominant
on the projective conic. The coefficients of \(S_2^2,S_4^2\)
are \(0,\pm1\), never in the ratio \(603:397\) unless both zero.
The remaining \(0,\pm1\) coefficients of \(S_1^2,S_s^2\) also cannot
cancel. For squares and equal index sets the difference is
\(G\) times the sum of the corresponding two signed gap constants
weighted by their centers. This is a nonzero quadratic form by the
same linear independence (and for indices \(1,s\), use
\(-640-270/3\ne0\)).
Finally insist \(G\equiv1,\ u\equiv0,\ v\equiv1\pmod7\).
The cube sum of the first three ordered positive roots then equals
\(2\pmod7\), not a cubic residue. The density condition is obtained
below by actual padding. The public exclusions thus do not remove
the grid.

## 3. The same construction can carry three genuine prime labels

Use exponents \(\kappa,b,c>0\) with \(b+c<1/2\) and
\(\kappa+b+c<1\). Take \(p\asymp X^{(1+\kappa)/2}\),
\(q_1\asymp X^{b/2}\), \(q_2\asymp X^{c/2}\), in disjoint bands.
Choose \(p\equiv5\bmod12\), let \(\iota_p^2=-1\) be the
specified Gaussian root, and require
\[
 G\equiv\iota_p\,385920/2280125\pmod p .
\]
This is the exact selected sign \(U\equiv\iota_p W\pmod p\)
with both labels units, not merely its square consequence \(p\mid N\).
The modulus is at dominant pitch for \(n\asymp\sqrt M\).
The additional unit condition \(p\nmid D\) removes only \(O(L_*)\)
grid points: \(D\) as a polynomial in \((u,v)\) has nonzero quartic
part modulo all large \(p\), and the shorter progression grid
injects locally modulo \(p\). By the same argument all eight
residues at \(p\) may be nonzero and mutually distinct up to sign.

For the two cofactor marks take
\((u,v)\equiv(397,-63)\pmod{q_1q_2}\), and write
\(A_* = A_0(397,-63)\), a fixed nonzero integer. Work away from its
prime divisors and the following fixed rational denominators.
At these residues \(B_0=0\), so the equations
\(q_1\mid C_1-C_2\) and \(q_2\mid C_4-C_s\) reduce respectively to
\[
 (G/A_*)^2\equiv -71685/45991\pmod{q_1},
 \qquad
 (G/A_*)^2\equiv -4917/3683\pmod{q_2}.                  \tag{3}
\]
These constants are just
\(-3(156^2-21^2)/(L_0^2-H_0^2)\) and
\(-3(201^2-52^2)/(K_0^2-J_0^2)\), and they are distinct.
Both rational square classes are different from \(-3\), as a
single prime valuation (respectively 5 and 149) shows.
Quadratic reciprocity and the prime number theorem in fixed
progressions therefore give a positive-density choice of inert
primes on each axis for which (3) has a unit solution. At these
residues all eight units can be distinct up to sign: over
\(\mathbb Q(\sqrt{a})\) for the relevant negative constant \(a\)
the scaled roots are \((c_i\pm h_{i,0}\sqrt a)/2\), with
different positive centers \(c_i\) across the four roles
and nonzero within each role. No signed alias or zero is an
identity, so only finitely many prime divisors of its algebraic
norm need be excluded. The fixed values of \(d=V_1-V_2\) and \(D\)
on these residue rays are nonzero, also by direct substitution.
The other cofactor difference is a unit at each marked
cofactor prime because the two constants (3) differ.

Combine these congruences with the parity and mod-7 requirements.
The interval \([X,2X]\) for \(G\) contains a growing progression of
choices, since \(p q_1q_2\ll X^{1-\epsilon}\) for fixed strict
exponents. If desired discard the single bad lift of \(G\) modulo
\(p^2\) so that \(v_p(N)=1\); the derivative of
\(2280125^2G^2+385920^2\) is a unit at a prescribed root.
Choose **one** such integer \(G\) for the whole grid.
The two independent actual-parameter intervals of length \(X^{1/4}\)
now have progression grids of side size
\[
                 L_*\asymp X^{1/4-(b+c)/2}.
\]
If desired one can insist on exact valuation one in both cofactor
marks as well. Along each progression, \(4(C_1-C_2)/q_1\) reduced
modulo \(q_1\) is affine linear in the two running indices, with
not both linear coefficients zero: the center part is homogeneous
of degree four and nonzero at the indicated residue ray, so its
radial derivative there is nonzero. The same holds for
\(4(C_4-C_s)/q_2\). Each such additional deletion costs
\(O(L_*^2/q_i+L_*)\), from counting a nonconstant linear condition
on a Cartesian grid. The cofactor mismatches, both resultant values,
and \(d,D\) themselves are nonzero integers; any zeros not already
excluded by the marks or long gaps are bounded by the same
polynomial grid zero count.

For fixed \(G,p,q_1,q_2\), take all roots of the surviving
\(\gg L_*^2\) actual tuples and, optionally, pad the set by an
ordinary Sidon set of size \(\asymp\sqrt M\) in \([1,M]\).
The union then has \(n\asymp\sqrt M\) and large \(2A-2A\);
the padding does not affect the stated witnesses.
There are still \(\gg_d L_*\) necessary degree-\(d\) resultant curves
at **one exact** \((N,U,W,h_1,h_2,h_s,h_4)\), with the same true
Gaussian-prime sign and both actual cofactor marks.
This is only a pointwise obstruction before the extremal
primitive-score trimming: all four selected scores are divisible by
the large common factor \(G\), and the exact whole ordinary defect
is the single value \(90G\) throughout the grid. These tuples carry
only \(O(n)\) witness mass. Nothing here rules out an input-adapted
short cover of the actual high-mass long-primitive survivors.

The exact crossed subtotal \(D\) is not fixed in this construction:
it is a nonconstant affine function of \(A_0(u,v)^2\) at fixed
\(G\). Each fixed value of the positive definite norm \(A_0\) has
only \(M^\eta\) integer representations by the binary norm bound.
Thus the grid gives \(\gg_\eta M^{-\eta}L_*^2\) different genuine
subtotals at that same norm and CRT data.

The [finite regression](../experiments/fixed_crossed_norm_grid_checks.py)
checks 585 actual tuples at one crossed norm and all three
valuations one, including the public exclusions and independent
unit residue axes. Its degree-four monomial matrix has rank 15,
which merely certifies that no single degree-four relation
contains that sample. The asymptotic claim uses the polynomial
zero argument instead.

## 4. Which exact finite row labels would be sufficient?

For any genuine configuration of the crossed norm, fixing both
\(N\) and the exact (not modular) \(D\) gives divisor-many initial
anchor chords \(1,s\), independently of \(A\).
Indeed at fixed Gaussian and gap recovery put
\[
  K=(D-U)/H=C_1+C_s,\qquad H=h_2,\quad L=h_1.
\]
Then \(V_s=D-LC_1=D-LK+LC_s\), so \(C_s\mid D-LK\).
If this known integer is nonzero, choose \(C_s\) by divisors,
after which \(C_1,h_s\) and both centers are fixed up to
bounded square lifts. If it is zero, \(h_s=L\) and
\(3(S_1^2+S_s^2)=4K-2L^2\) is a definite norm row.
Choosing the actual chord 2 at its fixed gap in at most \(n\)
ways and completing the remaining nonzero binary score then
gives \(O_\eta(M^\eta n)\) tuples per specified \((N,D)\).

If one fixes the additional exact row \(h_4\), or supplies
a small list for it, the remaining true resultant pair does
admit an explicit small-degree curve. With the anchors fixed,
let \(A(R)=(S_2-S_1)^2\), \(B(R')=(S_4-S_s)^2\), read as
known nonconstant affine polynomials of \(R,R'\) by the
resultant formulas, and write
\[
 K_0=(4D-H^3-h_4^3)/3,quad
 \Lambda=H\bigl(A(R)+S_1^2\bigr)+h_4\bigl(B(R')+S_s^2\bigr)-K_0 .
\]
The outer center equation says
\(\Lambda+2H S_1(S_2-S_1)+2h_4 S_s(S_4-S_s)=0\).
Writing \(P_0=(2H S_1)^2 A(R)\) and
\(Q_0=(2h_4 S_s)^2B(R')\), elimination of the two square
roots gives the explicit degree-four relation
\[
        (\Lambda^2+P_0-Q_0)^2-4\Lambda^2P_0=0 .
\]
It is nonzero because its degree-four part is the fourth power
of the nonzero linear part of \(\Lambda\).
Every coefficient has polynomial height after clearing denominators.
This provides a sufficient exact-data cut, not a way of converting
the three congruences above into these exact labels: the explicit
grid already keeps \(h_4\) constant while its true \(D\) has
polynomially many possible values.
