# Pinned stationary roots: exact length repeated across levels

This is a companion to the
[derivative-coloured stationary rectangles](stationary-level-rectangles-with-a-new-square-contact.md)
and their [cross-level carry](stationary-integral-grid-lines-and-carry.md).
A different colour budget can force an **exact integer length**
to repeat across many distinct scores, while retaining both real
stationary roots. For one full six-root depth-two branch this gives
a stronger necessary ordinary additive energy, not a generic bound.
The right and left derivative cells are not both pinned in this
variant.

Write \(f(X)=X^3+kX\) in normalized actual root coordinates, on
an injective common nonzero-sign piece. Actual heights are \(O(M)\).
The labelled common-depth-two six-root count is
\(\mathcal H\gg M^{-\eta}T/(nP Q^2)\), with \(M\asymp n^2\),
\(P=n^a\), \(Q=n^{1/2+\beta}\), and \(T\ge n^{5+\delta}\).
Take \(a,\beta>0\) small enough that \(a+2\beta<\delta\).
All output roots below are actual. A pure-cube hypothesis is
needed only in the ratio extension of §3.

## 1. A colour with actual z-pair and exact length, or exact ordinary defect

Write an original hexagon as a pair of stationary triples
\(A=(z_A,u_A;v_A)\), \(B=(z_B,u_B;v_B)\) at the same true exact
\(W=f(z_A)+f(u_A)-f(v_A)=f(z_B)+f(u_B)-f(v_B)\).
The original pairs are \(z_A,z_B\) and \(u_X,v_X\) at \(q^2\)
for \(X=A,B\); at \(p\) they are \(z_X,v_X\) and \(u_A,u_B\).
They are six-distinct, so the common shift
\[
        D=f(z_B)-f(z_A)
          =[f(u_A)-f(v_A)]-[f(u_B)-f(v_B)]
\]
is nonzero and both exact chord scores are nonzero.

Fix the actual \(z_A,z_B\) and \(q\). We may either include
\(p\) and its common \(u\)-row \(i\bmod p\) in the colour
or omit both; omitting them is beneficial unless the two
levels need the same own modulus. The two \(z,v\) rows
are determined when \(p,z_A,z_B\) are fixed. Add to the
colour either the exact length \(h_B=u_B-v_B\), or the
exact whole ordinary defect
\[
                 H=(z_A-z_B)+(u_A-v_A)-(u_B-v_B).
\]
Both are genuine integers multiples of \(q^2\), and the
nonzero length has \(O(M/Q^2)\) candidates. The colour contains
neither the right nor the left derivative residue, and
does not contain \(W\). At fixed colour and exact \(W\), each
stationary root gives a fixed nonzero binary opposite score,
so there are at most \(M^\eta\) actual pairs. This also holds
when omitting \(p\): once a sextuple is known, \(p\) attaches
via a true nonzero own gap. A prescribed complete \(u,v\) chord
in either column fixes \(W\) because that column's true \(z\)
was pinned. Thus the same cap applies to all entries repeating
any prescribed complete chord.

The number of genuine \(q\)-labelled ordered nonzero \(z\)-pairs
is \(O(n^2)\), since their gap supplies \(q\) by the divisors
of a polynomial-height nonzero integer (in fact at most one
band prime square by physical height). With neither \(p\)
nor \(i\) locked, the sum of colour capacities for either
form of the colour is
\[
                         \ll M^\eta M n^2/Q^2.             \tag{1}
\]
To retain \(p,i\), in the length variant \(i=z_B+h_B\bmod p\)
is forced by the actual length, so \(i\) does not cost a separate
factor \(P\). In the ordinary variant \(H\equiv0\bmod p\)
from the original own matching, so \(H\) lies in a progression
of pitch \(p q^2\). Sum \(i\) freely over \(O(P)\) choices;
as \(M/(P Q^2)\gg1\) in this range this costs no extra power
over the unconditioned count of \(H\). Including \(p,i\) thus
multiplies (1) by at most \(P\).

By comparison with \(\mathcal H\), after a power-smaller
discard one can keep colours with polynomially many exact
levels. Greedy selection gives polynomially many entries at
different true levels, with neither column's complete chord
repeated. A fixed \(s\)-tuple of entries of the same retained
colour, requiring these exclusions, has lower
\(\gg_s\sum_{\mathcal C}N_{\mathcal C}^{s}\), where
\(N_{\mathcal C}\) denotes the original retained **counts**
of pairs at this colour. This uses only the three forbidden
capacities per earlier entry (one level and two chords).
In particular two-row outputs have lower
\[
                    \gg M^{-\eta}\frac{\mathcal H^2 Q^2}
                                                    {M n^2}       \tag{2}
\]
without a same-\(p\) requirement, by Cauchy's inequality.
With common \(p,i\), divide (2) by at most \(P\).

If \(H\) was fixed, cancelling both real stationary roots
from two different levels gives an eight-root exact equality
in both ordinary and cubic scores, retaining all four
native \(q^2\)-chords and the same nonzero shift \(D\) in the
two rows. The common linear term of \(f\) cancels in this
joint equality. This does not make the coarse square rows
stay the same between the levels, nor does it imply eight
distinct remaining endpoints across the two rows.

## 2. The fixed-length variant gives a stronger **necessary** ordinary energy

If \(h_B\) was fixed instead, the two coarse chords form
an actual ordinary parallelogram, with distinct complete
ordered chords. From the two complete \(A\)-chords one
knows their score increment \(C\), and cancellation of
the genuine pinned \(z\)'s gives
\[
                C=3h_B(v_{B1}-v_{B2})(v_{B1}+v_{B2}+h_B).
\]
The second factor is nonzero because the coarse chords
are not identical. The third is nonzero on a common
nonzero-sign piece. Therefore \(C\ne0\), and the divisor
factorization fixes the four coarse roots up to \(M^\eta\)
choices, even without retaining \(h_B\) as supplied data.
Each resulting eight-root record supplies the exact nonzero
shift \(D\), which recovers its actual \(z_A,z_B\) by the
binary divisor estimate. The original own \(p\)'s may then
be appended separately by true nonzero gaps, without a
full prime-band factor. The true \(q\) also attaches by
either actual \(A\) gap (or the \(z\) pair).

Write \(r(h)=\#\{(x,y)\in A_{\rm input}^2:x-y=h\}\) for
nonzero actual ordinary gaps, and \(E_{\rm ord}^*
=\sum_{h\ne0}r(h)^2\). Let
\(W_{q^2}=\sum_{h\ne0:q^2\mid h}r(h)\).
By the preceding reconstruction, the upper for all these
two-row outputs is \(M^\eta\sum_q W_{q^2}^2\).
The actual same-input square-gap support gives
\[
 \sum_qW_{q^2}^2
          \ll M^\eta (M/Q^2)E_{\rm ord}^*.
\]
Indeed each \(q\) has \(O(M/Q^2)\) genuine nonzero signed
lengths, and each nonzero actual length has at most one
band square label. Comparing with (2) proves
\[
 E_{\rm ord}^*\gg M^{-\eta}
      \frac{\mathcal H^2 Q^4}{M^2 n^2}
 \gg M^{-\eta}\frac{T^2}{n^4P^2M^2}
 \gg n^{2+2\delta-2a-o(1)}.                               \tag{3}
\]
Keeping the same \(p\) instead gives the exponent
\(2+2\delta-3a\). Either variant is stronger, in its
positive margin range, than the unrepeated-length
[Cauchy test](large-q-hexagon-prime-power-depth.md#2-common-q²-depth-forces-actual-ordinary-energy-and-popular-gaps)
\(n^{2+\delta-a-o(1)}\). Thus an input with
\(E_{\rm ord}^*\le n^{2+2\delta-2a-\xi}\) for fixed
\(\xi>0\) cannot supply the required common-depth-two
count. There is no general such bound on ordinary energy.

## 3. Repeated length at the same exact level is cheaply removed

Separately, if two different stationary triples have the
same \((q,r,W,h)\), where \(r\) is their actual \(z\) square
row and the nonzero internal ordinary length \(h=u-v=u'-v'\)
is the same, then their \(z\)'s differ. Indeed equality of
the two exact scores when \(z=z'\) forces
\(3h(v-v')(v+v'+h)=0\); the last factor has one nonzero
sign, so the two triples would coincide.
For distinct \(z,z'\), the nonzero fixed score
\(f(z')-f(z)\) has the same product factorization.
Exposing the \(q\)-marked actual \(z,z'\) costs \(O(n^2)\)
in total and the two actual steady-length chords are
divisor-thin. Therefore only \(O(M^\eta n^2)\) stationary
triples are involved in such repetitions. In the actual
six-root comparison each has a partner at fixed \(W\)
in at most \(M^\eta n/Q\) ways: expose its root in the
actual light \(q\)-row and then complete the nonzero
binary score. Attach \(p\) to one true stationary triple
by its nonzero own gap. The total deletion is
\(O(M^\eta n^3/Q)\), with no free \(p\)-band factor.
Consequently this true equal-level stationary profile can
be taken injective in \(h\) at fixed \((q,r,W)\).

For pure cubes at distinct unit \(z,z'\) in a common
\(q^2\)-row, this extends to a menu of ratios
\(h'/h=a/b\) (reduced, both actual gaps nonzero).
The menu may be supplied after the **two actual** \(z,z'\)
and their true \(q\). Write \(h=bj,\ h'=aj\); the nonzero
integer \(j\) divides \(f(z')-f(z)\), so the length pair
is divisor-thin. The binary center equation has
right side \(4(f(z')-f(z))-h^3+h'^3\), which is nonzero:
otherwise \(q^6\mid f(z')-f(z)\), whereas its \(q\)-depth
equals that of the true \(z'-z\) by the unit derivative,
and the physical height excludes depth four. A nonzero
binary quadratic norm of polynomial height has divisor-many
lifts here, including split and indefinite cases.
Thus a \(J\)-menu of such actual ratios produces at most
\(O(M^\eta J n^2)\) true repeated stationary triples
with distinct \(z,z'\), and injection into a partner
hexagon costs at most \(O(M^\eta J n^3/Q)\).
At the same \(z,W\), the old nonzero binary score bound
already gives subpower multiplicity; the ratio claim
does not infer a separate gain from the same-\(z\) case.
For \(k\ne0\) the ratio variant has an extra linear
term in the nonzero-norm test and is not claimed here.
