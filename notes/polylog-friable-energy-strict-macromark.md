# Macro promotion of a strict score, and active comparison cells

2026-12-16 UTC. **An exact bare-to-tilted promotion and a
conditional same-potential gain. No global upper bound.**

Fix \(a=.334,\ \beta=.748\). All counts are at polynomial
heights relative to \(X\), with the original prime cutoff
\(y\le(\log X)^{3/2}\) frozen. A strict label is a genuine
smooth divisor of a nonzero score, coprime to the four roots.
Use a proper primitive energy potential \(\Phi_\Lambda(H)\)
with a selected triple of pairwise coprime strict score
labels \(S,D,E\) in the three actual orientations, combined
cap \(SDE\le\Lambda\), and positive coefficient
\(J_a(S)J_a(D)J_a(E)\). The bare label \(1\) is always
included. The cap is common to the external height box,
not an arbitrary per-edge matrix mask. If a candidate meets
more than one sign orientation its score is the corresponding
real sum or signed difference. All counts use a bounded
number of orientations and orderings.

## 1. Bare mass forces an inflated strict-score potential

Let \(K_0(T)=\sup_{H\le T}H^{-\beta} E(H)\), with
\(E\) the full unweighted smooth energy. In a fixed literal
nonzero score \(h\) with genuine true books \((x,y)\),
choose one smooth \(A\in[U,yU]\) dividing \(x\) and
coprime to \(h\). Such \(A\) exists unless the part of \(x\)
supported away from the primes of \(h\) is below \(U\).
For fixed \(h\), the \(h\)-supported part of a positive
root \(x\le T\) has \(X^{o(1)}\) choices:
small primes at most \((\log X)^{1/2}\) have an Euler
subpower count by valuations, and at higher primes
of \(h\) there are \(O(\log X/\log\log X)\) possible
distinct labels and at most that many prime units to
assign, costing a stars-and-bars subpower.
Thus there are at most \(U^{1/3}X^{o(1)}\) unavailable
books per genuine literal row. The corresponding lost
edges are at most \(T^{2/3}U^{1/3}X^{o(1)}\) by summing
all actual opposite books across \(h\).

Put \(U=T^\rho\), with \(0<\rho<3(\beta-2/3)\).
At an actual macroscopic bare extremizing height for
which \(E(T)=K_0(T)T^\beta\) and \(K_0(T)\ge1\), the
lost edges are smaller by a fixed power. Re-pair books
having the same actual \(h,A\); positive Cauchy over
the at most \(U^{1/3}X^{o(1)}\) choices of \(A\) gives
\(\gg E(T)U^{-1/3}X^{-o(1)}\) genuine marked words.
Discard \(O(T^{2/3+o(1)})\) degenerate pairs, for each
book has \(O(1)\) degenerate neighbors. No primitive
condition is required at this intermediate step.

Write \(x=A u,x'=A u'\), with true normalized
difference \(\delta=u-u'\ne0\). The opposite true
pair \(Q=(y,y')\) has score \(\pm A\delta\)
according to the original sign convention and both
its roots are units at \(A\). No unit condition at \(A\)
is needed on \(u,u'\). Cauchy over \((A,\delta)\)
places \(E(T/A)\) in the short leg. Its sum over \(A\)
is at most \(K_0(T)T^\beta U^{1/3-\beta}X^{o(1)}\).
Thus the long comparison proper mass is at least
\(K_0(T)T^\beta U^{\beta-1}X^{-o(1)}\).
The long degeneracy count summed over \(A\) is only
\(T^{2/3}X^{o(1)}\): the actual nonzero long score
contains every selected \(A\) as a divisor. The power
\(\beta+\rho(\beta-1)>2/3\) follows from the chosen
range of \(\rho\).

Peel a genuine common smooth gcd from each proper long
comparison. It is coprime to the retained \(A\).
Recover \(A\) from the true native score up to
divisor-many choices, or as the displayed label;
the smooth \(m^{-\beta}\) Euler sum contributes
\(X^{o(1)}\) when summing possible original dilations
over homogeneous output heights. Therefore
\[
 \sup_{H\le T}H^{-\beta}\Phi_{yU}(H)
 \ \gg\ K_0(T) U^{\beta+a-1}X^{-o(1)}.
\]
This is **inflation of a strict potential**, not an upper
for it. The exponent \(\beta+a-1=.082\) is positive.

## 2. Retaining old native and both old foreign score labels

Use a fixed literal sum \(h=x+y=x'+y'\). Its strict
native factor \(S\) is row-constant. The symmetric
foreign rank-one kernel in the physical transport note
can represent the remaining coprime chosen factors by
actual residue-orbit classes. Re-pair within a true
class with the same \(A\) (chosen on first roots away
from \(h\)). A class can exchange which of the two
foreign scores carries a selected prime; the full
nonnegative coefficient of the selected product is
retained. The two fixed-slot roots may also be chosen
in the same *full* CRT residue vector within a class,
paying at most \(2^{\omega(DE)}=X^{o(1)}\) sub-classes;
then the old foreign product can all become an aligned
difference label instead. Neither step asserts an
unavailable partner on a singleton actual row.

In the actual marked pair let
\(\delta=u-u'\), \(x=A u,\ x'=A u'\),
\(y=h-Au,\ y'=y+A\delta\).
At its actual orientation the retained restrictions are
\[
 D\mid\delta,\qquad y\equiv-Au\pmod S,\qquad
 y\equiv A(u-\delta)\pmod E.
\]
All labelled primes are units at the corresponding
roots and \(A\) is coprime to \(SDE\). These are exact
real constraints, not conditions on an independently
completed residue model. Group the source by the actual
data \((A,\delta,D,S,E,u\bmod SE)\). The sum sign
could be replaced by signed difference with the obvious
changes to the two true congruences.

In a group write \(X_i\) for the number of eligible
short actual books of gap \(\delta\) and first residue
\(u\bmod SE\). Write \(Y_i\) for the long books at
gap \(-A\delta\), with residue fixed by the two displayed
congruences. One may complete the two arrays to these
true books on **active cells** having at least one on
each side. Such completion is a positive majorant for
the incoming reconstructed marked words. In particular
the physical original score \(h\) is determined by
the two actual books, not a separately chosen value.

Let \(w_i=J_a(SDE)\) in these coprime choices. Put
\(L=\sum_i w_i X_iY_i\). Cauchy uses \(w_i/J_a(A)\)
on the short leg and \(w_i J_a(A)\) on the long leg.
In the proper short copies, \(D\) remains a native
strict label and **\(SE\) merges into one genuine
foreign difference label**. The long copies retain
the identical merged label \(SE\) but now have native
strict label \(AD\). Thus the short cap is \(\Lambda\);
the long cap is at most \(\Lambda yU\). Strict unit
guards ensure every label survives full actual
primitive peeling. In the short inverse keep \(A\),
then split \(SE\) divisor-many. In the long inverse
recover \(AD\) as a genuine native score divisor and
split it into \(A,D\), and recover \(S,E\) from their
actual merged label. Residues and \(\delta\) follow
from the output and these labels. The actual possible
smooth common peels debit \(m^{-\beta}\), a subpower
Euler sum. All input group weights and multiplicities
therefore persist at the correct caps.

At a fixed external \(T\) write
\(K_\Lambda=\sup_{H\le T} H^{-\beta}\Phi_\Lambda(H)\).
Proper leg sums satisfy
\[
 X_{\mathrm{pr}}\ll
 K_\Lambda T^\beta U^{1/3-\beta-a}X^{o(1)},\qquad
 Y_{\mathrm{pr}}\ll K_{\Lambda yU} T^\beta X^{o(1)}.
\]
The first sums \(A\) over the real smooth menu at scale
\(U\); the second has an actual output divisor \(AD\),
not a free menu of \(A\). Dyadizing \(A\) and \(J_a(A)\),
if needed, does not change these fixed power exponents.

## 3. Caps and the exact remaining tagged deficits

One sufficient low-cap condition for the whole transfer is
\[
 (a+1/3)\log_T\Lambda
       +a\log_T U <\beta-2/3
\]
by a fixed margin and \(K_\Lambda\ge1\).
The old classes excluded because eligible books are scant,
and the old row loss from unavailable \(A\), cost at most
\(T^{2/3} U^{1/3}\Lambda^{a+1/3}X^{o(1)}\):
the class-incidence trace before the actual prime mark
is bounded by \(T^{2/3}\Lambda^{a+1/3}X^{o(1)}\);
a missing book has a subpower \(h\)-support menu.
Within each retained class use Cauchy over genuine
\(A\)'s to lose at most \(U^{1/3}X^{o(1)}\), and
discard \(O(1)\) degenerate partners per book.
The short trace is at most
\(T^{2/3}U^{-a-1/3}\Lambda^{a+1/3}X^{o(1)}\)
and the long trace at most
\(T^{2/3}U^a\Lambda^{a+1/3}X^{o(1)}\).
For the latter, \(AD\) divides the actual nonzero
long score even on a physical comparison diagonal.
Only the now foreign-zero \(SE\) contributes an
arbitrary coefficient menu. The strict inequality
pays both trace ratios and the old source loss.
Consequently at a macroscopic extremizing height for
the incoming cap,
\[
 K_{\Lambda yU}\gg K_\Lambda U^{\beta+a-1}X^{-o(1)}.
\]
The cap itself grows; the trivial slope \(a\) is
larger than this lower slope, so this is not a
contradiction and not a bounded global potential.

There is a stronger **active-cell** comparison at any
cap, including the full nontruncated cap.
In a fixed \(A\)-weight dyad let \(J\asymp J_a(A)\).
If a physical row has at least one proper comparison,
its entire square is at most a fixed constant times
its proper square: each book has only \(O(1)\)
degenerate partners, and bounded-size rows use
existence of a proper pair. On cells where the short
row is good in this sense, the entire short norm is
paid by its proper upper and the long trace by
\(O(J L)\), since \(X_i\ge1\) is part of the active
cell definition. Provided such cells carry
\(L\gg K_\Lambda T^\beta U^{-1/3}X^{-o(1)}\),
the latter trace contribution after Cauchy is small
by \(U^{2/3-\beta}\). The same full fixed-power
gain follows, without the small-cap condition.
On cells where only the long row is good, bound the
short trace by \(O(L/J)\). If the proper short bound
is not already decisive, this gives the weaker but
positive promotion \(U^{a-1/3}\) on the output
envelope under the same hypothesis on \(L\).

Thus at a full cap the concrete remaining alternatives
are: not enough weighted macromark supply on literal
orbit classes, or active cells where **both** genuine
projected rows have no proper comparison. The latter
have \(O(1)\) actual witnesses on each side. The
argument does not use a bare one-prime approximation,
does not erase old labels, and does not count a
singleton as having a true comparator. It still
gives no universal bound on that genuine exceptional
mass.

## 4. A single signed-score potential: the complete projected traces pay

There is a cleaner one-label variant. Work on the genuine signed
smooth stock \(\{\pm x:x\le T\}\), retain distinct
absolute roots on proper words, and include all signed four-term
equalities in this auxiliary potential. This dominates the
original positive target; it does not assert that arbitrary
weighted signed energy equals positive energy. A selected label
of any one true score can be turned into an aligned difference
between the first coordinates of two signed books having another
literal common score. For a sum label on \(a+b=c+d\), use
\((a,-c),(-b,d)\) with common score \(a-c\);
the aligned first-coordinate difference is \(a+b\).
The other score choices are obtained by reordering and changing
signs. The class now fixes exactly the residue modulo the one
actual label \(D\), rather than mixing separate orbit signs.
The support remains genuine and nonzero; for bounded
multiplicative dyadic bands all four absolute roots may likewise
be kept in their original common band.

In a same-\(A\) copy the old aligned label holds on
\(\delta=(x-x')/A\). Thus a single native score label \(D\)
survives in the short comparison and \(AD\) is one native strict
label in the long one. There is **no** arbitrary foreign-label
menu on either projected diagonal. On proper comparison copies
the old class is recovered by the actual grouping, with the
same divisor losses as above. The total signed-pair trace needed
to pay both diagonals can be controlled at a smaller exponent.

Specifically take \(a_1=.270,\ \beta=.748,\ \kappa=.005\),
and \(\beta_0=\beta-\kappa=.743\).
Let \(K_R\) be the supremum of the signed proper homogeneous
single-score potential with this \(a_1,\beta\), on all heights
up to the fixed scale, allowing all strict label products.
For a true **primitive pair** with nonzero score \(s\),
every divisor \(S\) of its full smooth score part \(s_B\)
is automatically strict. A row with more than \(H^\kappa\)
primitive pairs contributes at most \(O(K_R H^{\beta_0})\)
to the weighted pair trace summed over such rows, since
all but \(O(1)\) partners per book are genuine proper
primitive comparisons. Rows of smaller degree in a smooth
score-part dyad \(S\) have trace at most
\(H^{1+\kappa} S^{a_1-2/3}X^{o(1)}\):
count the actual scores using their smooth part and their
true integer quotient.

Use the absolute-completion bootstrap in the physical
transport note, with \(\beta_0\) in place of its old
target. In the short-factor bound one may condition on the
pair-trace envelope itself. The two valid ranges overlap
because
\[
 \beta_0>5/9+2a_1/3+\kappa(a_1+1/3).
\]
For example choose the divisor-exponent cut \(.67\), strictly
between \((1+\kappa-\beta_0)/(2/3-a_1)\) and
\((\beta_0-1/3)/(a_1+1/3)\).
At a macroscopic maximizing height, large fixed fission
order gives a fixed power for the first half and the
actual score-count saving for the second half. Include
\(\max(1,K_R)\) in the maximization; heights below
\(X^\epsilon\) are paid at \(X^{O(\epsilon)+o(1)}\)
by the elementary bound, with \(\epsilon\) arbitrary.
Consequently the **total primitive pair trace**
is at most \(X^{o(1)}\max(1,K_R)H^{\beta_0}\)
uniformly on the frozen-scale family. Imprimitive pairs
of units at a selected modulus follow by dividing their
actual gcd and using the summable smooth \(g^{-\beta_0}\)
factor. All sign choices in the absolute short-factor
norm require at most a unit twist.

In the one-label macro comparison the short projected
diagonal is therefore at most
\[
 X^{o(1)}\max(1,K_R)T^{\beta_0}
                   U^{1/3-a_1-\beta_0},
\]
and the long one at most
\(X^{o(1)}\max(1,K_R)T^{\beta_0}\).
For the latter, \(AD\) is an actual divisor of the
literal long score; each actual \(AD\) has divisor-many
allocations. A signed nonzero score has only \(O(1)\)
comparison partners sharing an absolute root, hence the
same trace also pays those degeneracies.
The lost powers relative to the proper leg bounds
are \(T^{-\kappa}U^\kappa\) and \(T^{-\kappa}\).
The proper macro gain \(\beta+a_1-1=.018\)
still has a strict sign. Consequently this conditional
promotion no longer needs any cap restriction or
non-singleton condition **in the two projected norm
legs**. It still needs a polynomial macromark supply
on the **input aligned physical residue classes**.
A hot weighted *native* row does not imply this
in either alternate physical chart, and the total trace
proof does not count those labelled alternate classes
as rich. This distinction is essential.


## 5. Initial outside-score factor availability is not the obstruction

For the single-label signed variant, choose the labelled native
pairing of the four original absolute roots, then take one of its
paired books as the two first roots in an alternate physical
chart. At a fixed macroscopic height dyad, at least two of
the four absolute roots are macroscopic. Either two roots
are bounded by \(T^\eta\), or some native book contains a
macroscopic root together with one larger than \(T^\eta\):
choose the book of the largest root if its mate is not
small, and otherwise the other book. The former sector
costs at most \(T^{1/3+2\eta/3+a_1+o(1)}\) in the
single-score potential by choosing the two small roots and
one other true root; the fourth is determined, and the
actual divisor weights on the single chosen score are
\(\le (2T)^{a_1}\). Take fixed small \(\eta\), and
choose \(U=T^\rho\) with \(2\rho<\eta\).

For each of the chosen first roots, failure of a large
factor supported away from the literal score in one
alternate chart means that its factor away from the
prime support of its matched opposite root is below
\(yU\). The two possible opposite supports inside this
first root are disjoint by original primitivity and the
true signed relation: a prime dividing three roots divides
the fourth. Thus a given first root cannot fail against
both partners, since its size exceeds \((yU)^2\).
If both alternate charts fail, the failures are on
different first roots and on the **same** opposite root.
Fix that genuine opposite root in \(T^{1/3+o(1)}\) ways.
Both first roots have an outside factor below \(yU\) and
each has only \(X^{o(1)}\) choices for the part supported
on the fixed opposite root. The fourth root is determined.
The total contribution is
\(T^{1/3+2\rho/3+a_1+o(1)}\), strictly below the target
for small \(\rho\). This relative positioning uses
actual signed charts, but the count does not need
squarefree roots. It proves availability for almost
all of the relevant weighted source; it does not
enlarge the actual aligned residue class after the two
roots are known to have available macro divisors.

[Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49742336903/job/153233722482)
checked 68,668 proper true projected comparisons in
11,092 active cells, including cells with neither
proper leg, and the stated rational trace and cap
margins. These are finite regressions, not an exponent
upper on the original energy.


## 6. The full native score and its strict potential are comparable

At \(a_1=.270,\beta=.748,\beta_0=.743\), the conditional
weighted primitive pair trace of section 4 also closes
the previous **envelope mismatch**. Write
\(G_1,G_2\) for the actual internal gcds in a native
score chart of a primitive word, hence coprime. Its
normalized literal nonzero scores are
\(u=s/G_1=G_2 k,\ v=s/G_2=G_1 k\).
The true residual weight factors exactly as
\[
 s_B^{a_1}=(G_1G_2)^{a_1/2}(u_Bv_B)^{a_1/2}.
\]
At a fixed \(G_1\)-dyad \(D_1\) and \(G_2\)-dyad \(D_2\),
the actual normalized score graph has degree
\(D_1^{1/3}X^{o(1)}\) out of a fixed \(u\)
and degree \(D_2^{1/3}X^{o(1)}\) out of a fixed
\(v\): one scale is a divisor of the known true score
and the other is an actual smooth number.
On high normalized rows the squared norm is paid
by proper signed comparisons; primitive
normalized books are automatically units on their
own true nonzero score. Each book has only a
bounded number of partners sharing an absolute
root, which does not affect this high-row Schur estimate.
The resulting native two-high dyad charge is
\[
 K_R T^\beta (D_1D_2)^{(a_1-\beta)/2+1/6}X^{o(1)} ,
\]
where \(K_R\) is the **strict single-score** envelope.
The exponent of the genuine native gcd product is negative.

If even one of the two full normalized rows has at most
\(T^\epsilon\) books, choose its opposite book first.
For fixed actual \(G_1\) it is a true primitive book
at score \(u\) and height at most \(T/G_1\).
The other \(G_2\) is a divisor of \(u\), and we use
at most \(T^\epsilon\) true second books at its
genuine normalized score. The source coefficient
is exactly \(G_1^{a_1}u_B^{a_1}\).
The weighted primitive **pair** trace now pays the
first book by \(K_R(T/G_1)^{\beta_0}X^{o(1)}\).
Summing the smooth \(G_1\)'s costs the convergent
\(\beta_0-a_1>1/3\) factor. If \(T/G_1\) falls
below a small fixed power of the outer scale, one
can use the trivial pair trace in its dyad, which
gives \(T^{a_1+1/3}(T/G_1)^{1/3}X^{o(1)}\)
before the \(T^\epsilon\) factor, already below
the target. Thus all one-low or two-low full
native profiles cost \(K_R T^{\beta_0+\epsilon+o(1)}\).
This does not apply to a small arbitrary selected
subrow of a rich native row.

It follows that, at these parameters, the full native residual
envelope is bounded relative to the strict single-score
one up to subpowers. In near extremal native weight
both normalized native rows are genuinely polynomially
rich (take, for example, \(\epsilon=.002\)) and macroscopic
native \(G_1G_2\) is negligible. It does not give rich
alternate **aligned congruence** classes after switching
a large old unit-score label. The latter remains a genuine
low-overlap source obstruction.


## 7. Asymmetric native owner and strict exponents

One can place exponent \(b=.334>1/3\) on the actual two
internal native gcd factors while keeping \(\gamma=.270\)
on the actual smooth unit score component. This stronger
same-axis potential is still bounded up to subpowers
relative to the strict single-score envelope at
\(\beta=.748\), using the primitive weighted trace
of section 4 at \(\beta_0=.743\).

Write \(G_1,G_2\) and \(u,v\) as in section 6. Exact
native mixed weight is \((G_1G_2)^b(k_B)^\gamma\).
On two high normalized rows the same Schur bound applies,
since
\(u_B v_B=G_1G_2(k_B)^2\);
the exponent of \(G_1G_2\) is
\(b+1/6-(\beta+\gamma)/2=-1/120\).
These are genuine primitive normalized rows at the true
reduced heights; only a bounded number of pair partners
are degenerate when a row is high.

At height \(T\) and fixed dyads \(D_1,D_2\) of the two
actual gcds, suppose the second normalized row has at most
\(R\) witnesses. Choosing the first normalized actual book
and using the **total true strict pair trace** gives
\[
 K_R T^{\beta_0} R
        D_1^{b+1/3-\beta_0} D_2^{b-\gamma}X^{o(1)} .
\]
Indeed \(G_2\mid u\) divisor-many, and
\((G_1G_2)^b(k_B)^\gamma
=G_1^b G_2^{b-\gamma}(u_B)^\gamma\).
The actual \(G_1\)-menu was summed at its stated smooth
size. The reverse bound is also true.
If both rows are bounded, the geometric mean has exponent
\((2b+1/3-\beta_0-\gamma)/2<0\) on each gcd.
At a very small first normalized height the elementary
pair trace suffices with the fixed exponent margin.

If the first row is bounded and the second has degree
dyad \(R\) high enough to pay improper neighbors,
the direct proper reverse charge gives
\[
 K_R T^\beta R^{-1}
        D_1^{b-\gamma}D_2^{b+1/3-\beta}X^{o(1)} .
\]
For each actual \(G_2,v\), the other \(G_1\mid v\)
divisor-many and its low normalized first book is
bounded. The many second books are paid by their
proper same-score square, losing \(R^{-1}\);
their strict unit score has true smooth weight \(v_B^\gamma\).
This proves the reverse charge without postulating a
uniform density in arbitrary modular rows. Combine it
with the total-trace bound by geometric mean. The height
exponent is \((\beta+\beta_0)/2=.7455\); the two gcd
exponents are
\((2b+1/3-\gamma-\beta_0)/2\) and
\((2b+1/3-\gamma-\beta)/2\), both strictly negative.
All normalized row degrees here are those of the actual
book stock, and one may bound a substock by its full row.

Consequently there is an even simpler conditional
promotion on an **old aligned input chart**. Start with
a strict label \(D\) on the aligned first-coordinate
difference and genuine same-\(A\) macromark supply
in the old physical residue classes. After that physical
re-pairing, the new literal difference has both the
strict \(D\) and a genuine native owner \(A\) in the
**same orientation**: the two first roots are multiples of
\(A\) and the opposite roots are units at \(A\) since
\(A\) was taken outside the literal old score. Any true
primitive common peel is a unit at \(AD\).
The mixed same-axis upper thus pays the source comparison
with an extra \(U^b\) in weight. With incoming macromark
count \(\gg K_R T^\beta U^{-1/3}X^{-o(1)}\), this alone
gives a contradiction by \(b>1/3\), without the two
projected diagonal steps. The proof does not show that
the aligned classes supply this many actual macromarks.
In particular when one instead starts from a native
hot \(D\)-score class, a new owner on another orientation
is **not** in this same-axis mixed envelope. That candidate
cross-weight merge is still open.


### A restricted cross-axis envelope

There is a separate small-label sector where the old strict
label on the alternate axis can be retained. It does not
follow directly from the same-axis bound. In a signed
difference chart take the actual owner scales \(G,H\),
then the normalized scores \(u=Hk,v=Gk\).
A strict label \(S\) on the crossed sum links the two
true root addresses by
\(G x+ H z\equiv0\pmod S\), where \(x,z\) are the
corresponding first/second normalized roots. Thus the
address class modulo \(S\) of one side pins the other
one exactly. Same-address comparisons keep \(S\) as
a genuine foreign difference of units, while the
two normalized native scores retain the strict \(H\)
and \(G\) labels respectively. On proper rows one may
pay \(\max(S,H)^\gamma\) in the short norm and
\(\max(S,G)^\gamma\) in the long. If paying \(H\)
or \(G\) alone instead of \(S\), recover old \(S\)
as a divisor of the genuine **nonzero** foreign
difference, not as an arbitrary class label.

Writing \(g,h,\sigma\) for the size exponents of
\(G,H,S\), the resulting proper Schur exponent
relative to \(K_R T^\beta\) is
\[
 (b+1/6-\beta/2)(g+h)
 -\frac{\gamma}{2}([g-\sigma]_++[h-\sigma]_+).
\]
For example it is strictly negative for
\(g>0,\ \sigma\le .03g\) at the stated parameters,
independently of \(h\). This calculation alone
does not pay the same-address diagonals.

For moderate owner scales and sufficiently small \(S\)
the diagonals can also be paid. On the \(X\) leg with
height \(T/G\), if \(H\ge S\) its actual native
unit score is divisible by \(H\), so the conditional
strict pair trace bounds the degeneracies by
\[
 K_R (T/G)^{\beta_0} (S/H)^\gamma
        S^{1/3} X^{o(1)}.
\]
At fixed true book the \(H\) menu is divisor-many;
the \(S^{1/3}\) factor is the arbitrary foreign
label menu on a degeneracy. Relative to the proper
norm bound this costs
\(T^{-(\beta-\beta_0)(1-g)+\sigma/3}\).
If \(H<S\), use the ordinary pair inventory instead:
the relative power is at most
\(T^{-(\beta-2/3)(1-g)+(\gamma+1/3)\sigma}\).
Reverse \(G,H\) for the other leg. Thus, for example,
if \(g,h\le.5,\ \sigma\le .005,\ \sigma\le .03g\)
and \(g\) is bounded below, all of these actual
cross-mixed terms are paid. There is no implication
for large \(S\) at balanced scales: if \(S\) is
already larger than both normalized heights their
tagged residue rows can genuinely be singletons.

## 8. The genuine cross-axis sector from the full native unit core

There is a larger, particularly simple cross-axis sector that does
not make any claim about same-address proper neighbors. Fix any
actual one-orientation primitive word, with native owner gcds
\(G,H\), normalized scores \(u=Hk,v=Gk\), and true smooth part
\(Q=|k|_B\). Let \(S\) be any strict smooth label on one of the
**other** two literal scores, and dyadize by
\[
 G\asymp T^g,\quad H\asymp T^h,\quad
 Q\asymp T^q,\quad S\asymp T^\sigma .
\]
The character \(q\) here is a size exponent, not a modulus.
For a fixed true word, the possible \(S\) are divisors of
its genuine nonzero crossed score; this is only \(X^{o(1)}\)
even before imposing the strict unit condition. No separate
label inventory needs to be attached to an output row.

Keep the \(S\)-dyad only as a scalar bound on the input weight.
The identity is
\[
 (GH)^b S^\gamma
 =
 (GH)^b Q^\gamma \left(S/Q\right)^\gamma ,
 \qquad u_B=H Q,\quad v_B=G Q.
\]
Apply section 7 to the first factor on the right, with its
**full actual normalized rows**, not their arbitrary selected
residue subrows. This drops the actual crossed congruence from
the receiver but not its input cost; the all-\(S\) multiplicity
is already a divisor bound on each original word. Write
\[
 m=(\beta+\gamma)/2-b-1/6,\qquad \kappa=\beta-\beta_0.
\]
On two high actual rows the relative height power is
\(-m(g+h)+\gamma(\sigma-q)\).
On two low rows it differs from this by
\(-\kappa(1-(g+h)/2)\). On a mixed profile, using one trace
and the proper reverse charge, the difference is
\(-\kappa(1-h)/2\) or \(-\kappa(1-g)/2\).
Here \(G H\) divides the whole true nonzero native score,
so \(g+h\le1+o(1)\) and both differences have the correct
sign. The pair trace is uniform down to small heights with
its \(X^{o(1)}\) loss from section 4. This pays **all actual
degree profiles** in the dyad up to
\[
 X^{o(1)}\max(1,K_R) T^\beta
          T^{-m(g+h)+\gamma(\sigma-q)}.                     \tag{8}
\]
There is no arbitrary \(S^{1/3}\) degeneracy factor here:
the compared rows do not use \(S\) at all. For instance at the
older parameters \((\beta,\gamma,b)=(.748,.270,.334)\),
two actual owner exponents \(.4,.4\) with totally rough
unit core still pay an opposite strict exponent \(.023\)
with a fixed margin. Larger old labels are also paid
when the true native core carries a competing smooth part.

The parameter window can be widened without changing
the pair-trace proof. For example take
\[
 \beta=.7498,\quad \kappa=.0002,\quad
 \beta_0=.7496,\quad \gamma=.290,\quad b=.3334 .
\]
Then the short-factor/direct overlap condition is
\(\beta_0>5/9+2\gamma/3+\kappa(\gamma+1/3)\).
The two divisor-scale endpoints still overlap, even though
one may take the cut \(.667\) rather than the previous
\(.67\). Equation (8) has \(m=119/6000\), so any fixed
margin inside
\[
             \sigma-q < (119/1740)(g+h)
\]
is paid, including a genuinely crossed label larger than
those covered by the bounded-address argument. By letting
\(\beta\uparrow3/4\), \(\gamma\uparrow7/24\),
\(\kappa\downarrow0\), \(b\downarrow1/3\) inside the strict
range of the trace comparison, the slope obtainable by this
particular method approaches \(1/14\) from below. This is a
relative cross-sector estimate against its single-score
envelope. It does **not** compare a lower-weight envelope
to an independently bounded one at these new parameters.
It gives no universal bound on a much larger crossed
label when the actual native unit core is almost rough.

In particular, on a strict native input \(D\) row of genuine
primitive books, every first root is unit at the literal
score. Roots of magnitude at least \(U\) can therefore select
a genuine divisor in \([U,yU]\) outside the score. In a high
full row, equal selected divisors cost at most
\(U^{1/3}X^{o(1)}\) colors; this direct matching retains
the full native label \(D\), and in the **other** orientation
the shared divisor is a true new owner. The simple dyadic
bound (8) now handles such a move whenever the initial
\(D\) is small enough compared to that owner product (or the
new unit core is sufficiently smooth). The matched source
gain over the color count uses \(b>1/3\).
A comparison with the unrestricted strict envelope at a
higher weight does not give a closed iteration at a fixed
capped label; no such iteration is inferred here.

## 9. A genuinely rich crossed address can promote itself

Equation (8) deliberately discarded all addresses. For a
different sector there is a stronger bound using actual
address-row degrees, even when \(S\) dominates both native
unit factors. Use the optimized fixed parameters of section 8,
and write
\[
 \vartheta=b-1/3+m=(\beta+\gamma-1)/2=.0199,\qquad
 C=b+1/6-\beta/2 .
\]
All exponents in this section are dyadic absolute exponents
relative to the same outer true height \(T\).

In the X normalized book \((x,x-u)\) at literal
\(u=Hk\), fix the genuine address \(x\bmod S\).
Each book is primitive and the two roots are units at \(S\).
It follows that \(x\) is a unit at \(uS\). Let \(R_X\)
be the actual degree of this normalized address row, and
suppose \(R_X\ge T^{\nu_X/3+\epsilon}\) for fixed
\(\nu_X,\epsilon>0\). There are at most
\(T^{\nu_X/3}X^{o(1)}\) first roots of magnitude below
\(U_X=T^{\nu_X}\). For every other true first root, choose
a divisor \(A\in[U_X,yU_X]\). Those are at most
\(U_X^{1/3}X^{o(1)}\) actual colors, all units at \(uS\).
Cauchy on these genuine colors gives
\(R_X^2 U_X^{-1/3}X^{-o(1)}\) comparisons. Discarding
\(O(R_X)\) shared-absolute-root partners leaves the same
lower bound with a fixed height margin.

Every remaining comparison has \(t=x-x'\ne0\), \(S\mid t\),
and genuine actual owner gcd \(\gcd(x,x')\ge U_X\)
in its true \(t\)-orientation. The opposite two roots are
units at \(A\), so this is an actual owner, not a common
global scale. All four roots remain units at \(S\), so
\(S\) is strict on the **same** \(t\)-orientation. Apply
the same-axis mixed estimate, including its full negative
owner-product exponent \(-m\) from section 8. The old
\(H\) is recovered as a divisor of the true normalized
score \(u\), \(S\) as a divisor of the true nonzero \(t\),
and the address directly from \(x\); possible orientations
are bounded. Any surplus choices of \(A\) are also
divisor-many. At a fixed actual \(G\), the entire X squared
norm on such rows is thus bounded by
\[
 X^{o(1)}\max(1,K_R)(T/G)^\beta
                     S^{-\gamma} U_X^{-\vartheta}.
\]
This pays the output at \((T/G)^\beta\), not at the
unreduced outer height. The proof did not require the
original source to consist of diverse prime palettes.

The ordinary proper X receiver with full native weight
\((H Q)^\gamma\) is simultaneously available on this rich
profile: when dropping its \(S\)-weight, recover \(S\)
as a divisor of \(t\) on a proper comparison. Therefore
the two-high Schur exponent relative to \(K_R T^\beta\)
is at most
\[
 C(g+h)
 -\tfrac12\max\big(\gamma(h+q-\sigma),\vartheta\nu_X\big)
 -\tfrac12\max\big(\gamma(g+q-\sigma),\vartheta\nu_Y\big).       \tag{9}
\]
Here the true Y row is treated by the reverse construction.
If a row is merely high enough to pay shared-root partners
but is not polynomially rich, take its \(\nu\) to be zero
and use the unpromoted proper address receiver on that row.
Neither choice assumes that rows are rich. For example,
\(g=.02,h=.01,q=0,\sigma=.12,\nu_X=\nu_Y=.22\)
makes (9) strictly negative, with address degree hypotheses
\(R_X,R_Y\ge T^{.22/3+\epsilon}\). Equation (8) would
not pay this dyad. The positive result is a **genuinely rich
address** sector beyond the prior rough-core gate; it does
not create richness in the remaining one-low or both-low
actual address profiles. In particular the finite genuine
singleton examples are not discarded.

## 10. Small owners: the absolute low-address budget closes the split

The rich-address hypotheses in section 9 can be removed in
another genuine parameter region. Retain all its fixed
parameters, put \(\rho=g+h\), and dyadize actual normalized
address degrees \(R_X\asymp T^{r_X}\),
\(R_Y\asymp T^{r_Y}\). These count the true unit books of
an address, rather than arbitrary extra vertices of a
sum-compatible graph.

There is an **absolute** one-low-address charge:
\[
 E_{\rm slice}\ll X^{o(1)}
 T^{2/3+(b-1/3)g+b h+(\gamma+1/3)\sigma+r_Y},               \tag{10}
\]
and its reverse. Fix actual \(G\) and the first actual
normalized book at height \(T/G\); there are at most
\((T/G)^{2/3}X^{o(1)}\) signed pairs. The other \(H\) is an
actual divisor of that book's nonzero score \(u\); \(S\)
has the honest \(S^{1/3}X^{o(1)}\) smooth menu, and the
matching address on Y is uniquely pinned by the actual
cross congruence. Use the genuine Y address degree as an
upper bound. Summing the actual \(G\) bank proves (10).
Alternatively, in a dyad of full primitive Y degree
\(T^{d_Y}\), one may replace \(\sigma/3+r_Y\) by
\(\min(\sigma/3+r_Y,d_Y)\): choose the whole Y book
instead and recover \(S\) from the literal true nonzero
crossed score of the original proper word.

Consequently trajectories not already paid with a fixed
absolute margin in (10) and its reverse must have
\[
 r_X+r_Y\ge
 2(\beta-2/3)-(2b-1/3)\rho-2(\gamma+1/3)\sigma
                   -O(\epsilon)
\]
for an arbitrarily small fixed slack. The individual
thresholds differ by at most \(\rho/3\).
If, with fixed margin,
\[
 2(\beta-2/3)-2(\gamma+1/3)\sigma
       > \left(2b-\frac13+\frac{2C}{3\vartheta}\right)\rho,
                                                                  \tag{11}
\]
both surviving actual address rows are polynomially rich.
Indeed the sum threshold then exceeds
\(2C\rho/(3\vartheta)>\rho/3\), so both individual
thresholds are positive. At \(\rho=0\) use the equal
thresholds. Choose \(\nu_X,\nu_Y\) arbitrarily slightly
below \(3r_X,3r_Y\) in (9). Keeping just the two
promoted legs turns (9) into
\(C\rho-(3\vartheta/2)(r_X+r_Y)+O(\epsilon)<0\).
This proves a relative fixed saving on **all genuine
address profiles** in (11), with the low-address parts
paid absolutely. For example \(\rho=.01,\sigma=.09\)
is inside this new range even if \(q=0\); for these
values the excess on the left of (11) is more than .008.
No claim is made that all very large strict labels satisfy
this height inequality.

A separate spread gate can be useful even when (11) fails.
Let \(T^{d_X},T^{d_Y}\) be the true **full normalized**
row degrees and assume the retained address degrees
are at most \(T^{-e_X},T^{-e_Y}\) times the corresponding
full degrees. For fixed \(G,H,k,S\), Cauchy on the
bijectively matched addresses gives a factor
\(T^{-(e_X+e_Y)/2}\) relative to the product of full
row degrees: on a retained arm,
\(\sum_r X_r^2\le T^{-e_X}R_{\text{full},X}^2\), and
similarly on Y. Summing over the genuine full \(S\)-bank
costs at most \(T^{\sigma/3+o(1)}\). One can also
drop address restrictions and use the divisor bound on
the original literal crossed score as in section 8.
Taking the better of these two separate estimates gives
relative exponent
\[
 -m\rho+\gamma(\sigma-q)
          -\big[(e_X+e_Y)/2-\sigma/3\big]_+.
\]
This step specifically includes the \(S\)-bank loss;
a gain for one fixed \(S\) is not a free gain for all
labels. In particular it pays some genuinely small
address cells on rich full normalized rows without
treating their diagonal as proper. It does not pay the
entire both-small-full-row or intermediate large-label
range.
