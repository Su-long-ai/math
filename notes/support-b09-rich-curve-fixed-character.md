# Fixed-character cancellation on true rich absolute common-neighbour curves

**Local theorem.** Keep one actual root-scale bank prime, one physical
nonzero exact increment and the original literal \(H\) on its private
transition dictionary. Let \(C\) be a rich irreducible **full-space**
common-neighbour curve for two actual references and two fixed nonzero
\(H\)-values. Require the references' two source-leg heads to have
distinct regular scores, and likewise their two target-leg heads;
the usual native root/score injection remains in force. For each
nonprincipal multiplicative character, including quadratic, the
literal matrix from \(N\) true reference rows to this completed
\(O(p)\)-point curve satisfies
\[
 \|K_\chi\|_{S_4}^4\ll N^2p+LnN p^2,\qquad L=M^{o(1)} .
\]
Thus at \(p\asymp n,\ N\asymp n^2\) the fourth ratio to
\((Np)^2\) is \(n^{-1+o(1)}\). The same is true with any bounded-degree
rational additive phase at any fixed field frequency. This is
an upper on one genuine curve; it is not a curve-packing estimate,
an arbitrary edge-mask fixed-character estimate, or a positive-to-signed
lower from the original scalar. The unrestricted theorem remains OPEN.

## 1. Geometry and orientation

Use the original
[all-prime literal \(H\)](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md)
and
[full-space common-neighbour curves](https://github.com/Su-long-ai/math/blob/94e65813c01f82fd5e746d200e0a98e657f23737/notes/b09-three-reference-principal-incidence.md).
Write \(\phi(a,c)\) for its two-chord rational phase, with \(f=z^3+\kappa z\),
\(Q\) the cubic divided difference, \(d(u,v)=f(u)-f(v)\).
For a physical row \(E=(a,b)\), \(a=(x,y), b=(X,Y)\), and a candidate
\(F=(c,e)\), \(c=(u,v),e=(z,w)\), put
\[
 P_E(F)=\phi(a,c)\phi(b,e),\qquad
 H(E,F)=\phi(a,b)\phi(c,e)/P_E(F).
\]
All candidate values preserve \(d(e)=d(c)+T\) over the field, where
\(T\) is the reduction of the same exact increment. For choosing
physical rows, any exact score step uses the original integer
increment, not an arbitrary lift mod \(p\). The row and column
vertical factors in \(H\) are separate units on the live chart.

All geometric estimates have uniform bounded complexity. Take \(p\)
larger than the fixed degrees (finitely many smaller primes are
harmless at root scale). A physically rich curve means more than
\(C_0L\) true private derivative-clean candidates for a large fixed
constant. Two constant candidate heads would give only \(O(L)\)
actual transitions: root injection fixes both heads and the original
exact tail score is fixed and nonzero. Thus one head varies. We may
swap both legs on the entire row and column input; this preserves
\(H\), exchanges the two factors of \(P_E\), and changes \(T\) to
\(-T\). This is the exact literal identity, not reassociation of
a word or a new prime. Start with \(u\) nonconstant and put \(s=f(u)\).
The hypothesis on heads of the two generating references is wanted
in **either** orientation. Incompatible or non-regular heads cost
\(O(Ln)\) partners per row or \(O(Ln)\) individual rows by the native
dictionary, but we do not assert a theorem for every shared-head
geometric component.

For clarity, the following standard bounded-degree curve facts
are used. The coordinate maps to a nonconstant coordinate or score
are separable of bounded degree for \(p\) sufficiently large.
Away from a bounded set of base values all their geometric points
are finite, unramified, and in any specified generic open set.
If a rational function is not in \(\bar k(s)\), two points of the
generic geometric \(s\)-fibre have different values, by separability.
The distinction persists outside a bounded set of base values, by
normalization and the degree bound on their difference on the fibre
product. The same reasoning applies to an ordered pair of rational
functions. The genus, divisor degrees, and resulting finite exception
bounds over the normalized projective curve depend only on ambient
degrees. Excluding boundedly many fixed values of \(f(x)\) or
\(f(X)\) costs \(O(Ln)\) actual rows: a bounded set of one raw head,
choose its true mate, then use the exact-score divisor lift.

## 2. A full target chord cannot obstruct both orientations

Suppose \(z,w\in\bar k(s)\). If \(z\) varies, swap the legs. In the
swapped orientation the new target full chord cannot descend to
\(\bar k(f(z))\subseteq\bar k(s)\), since \(u\notin\bar k(f(u))\).
If both \(z,w\) are constant, \(c\) varies on a fixed nonzero
native score cubic. The two constant absolute \(H\) equations
would give a constant \(\phi(a_1,c)/\phi(a_2,c)\), contrary to
[all-score relative nonconstancy](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md)
for distinct \(a_1,a_2\).

Otherwise assume \(z\) constant but \(w=w(s)\) nonconstant. The
relation \(f(v)=s+T-f(z)+f(w(s))\) has a pole of order at least
three in \(s\), at any pole of \(w(s)\), including infinity. For
the two source references \(a_i=(x_i,y_i)\), let \(j_i=x_i-y_i\) and
write \(A_i,B_i\) for the ordinary and switched determinants of
\(\phi(a_i,c)\). The two absolute \(H\) equations imply their source
relative ratio is rational in \(s\) (the target ratio is then in
\(\bar k(s)\)); after stripping its head-score factors the same is true
for
\[
 {\cal R}=(A_1/B_1)/(A_2/B_2).
\]
If \(s_0\) is a finite pole and \(u\to u_0\) with
\(f(u_0)=s_0\), \(v\) diverges. For \(u_0\ne x_1,x_2\) the leading
terms \(A_i\sim j_i v^2,\ B_i\sim(u-x_i)v^2\) give limit
\((j_1/j_2)(u_0-x_2)/(u_0-x_1)\). Each companion \(u_0\) is
available on the proper normalized curve because its nonconstant
\(u\)-map is surjective. There are two eligible distinct companions
unless \(\kappa=0,\ s_0=0\): for a regular \(s_0\) at most one of
three roots is a reference head (their scores are distinct), and for a
non-triple critical value neither reference head belongs to the fibre.
The two limits are different, contradiction to rationality in \(s\).
In the pure triple-root exception \(s=u^3\) near \(u=0\), the pole
order implies \(v^{-1}=O(u^3)\). Hence
\({\cal R}=(j_1/j_2)(u-x_2)/(u-x_1)(1+O(u^3))\)
has a nonzero linear term, impossible in \(\bar k(u^3)\).
At \(s=\infty\) one has \(v\) of order at least \(u^3\).
The same leading quotient now has relative error \(O(u/v)=O(u^{-2})\)
and a nonzero \(u^{-1}\) coefficient, impossible for a function of
\(f(u)\) with finite nonzero limit. Thus we can arrange that the full
target chord does not descend to \(\bar k(s)\).

## 3. Private divisors until the quadratic Möbius cofactor case

Work in that orientation and define \(K_e=d(e)/(z-w)^2\).
At an eligible point over \(s=f(x)\), the row factor \(\phi(a,c)\)
has a simple head zero unless one of its other factors fails.
For fixed point and fixed \(x\) this excludes only \(O(1)\) values of
\(y\): the ordinary determinant is a proper quadratic in \(y\)
(\(u-v\ne0\)); the switch determinant is quadratic if \(u\ne x\)
and nonzero linear if \(u=x\), since then its other coefficient is
\(f'(x)\ne0\). This original factor is simple because the point is
unramified in \(s\). Each excluded \(y\) costs \(L\) true complementary
chords.

The three bad factors of \(\phi(b,e)\), viewed in the reference
\((X,Y)\) plane at a fixed candidate \(e\), are a vertical head-score
menu \(f(X)=f(z)\), the conic \(Q(X,Y)/(X-Y)=K_e\), and the switch
cubic \(B_e(X,Y)=0\). The switch cubic is absolutely irreducible
when its two fixed candidate roots are distinct and derivative-regular,
by the two switch-parameter quadratic covers with distinct branch-pair
means in the all-prime proof. Distinct candidate chords give distinct
switch cubics, as seen in the two quadratic coefficients after fixing
their common leading form. The ordinary conic contains no vertical
component (its \(Y^2\) coefficient is 1). Thus between two distinct
candidate target chords the only bad-factor curves that can have a
common component are their vertical head walls if the head scores
agree, or their ordinary conics if the cofactors agree. Shared head
walls are cheap here: \(x\) and \(X\) are then both fixed up to
boundedly many possibilities, and the remaining exact tail difference
gives only \(L\) true rows. All other pairs of bad factors meet only
at boundedly many field pairs by Bézout. Fixing such a target
reference chord and \(x\) determines \(y\) by the original exact score.

If \(K_e\notin\bar k(s)\), choose two geometric candidate points of
the same generic \(s=f(x)\) with different cofactors. There are then
only \(O(L)\) bad rows per \(x\) failing to have a private simple
\(P_E\)-zero at one of the two points by the preceding paragraph.
No condition on descent of \(f(z)\) is needed.

If \(K_e=R(s)\) does descend, use two points with different full
target chords, possible by §2. Rows with \(K_b\ne R(f(x))\) are
handled by the same argument, since their ordinary factor cannot
vanish at either point. If \(R\) is constant, matching-cofactor rows
have identically zero ordinary target factor along \(C\); their
literal matrix entries are all absent. Otherwise \(R\) is a
nonconstant bounded-degree rational function. For a matching
row \(K_b=R(f(x))\) and generic \(f(x)\), its target ordinary
factor has a simple zero at an unramified \(s=f(x)\) point.
The two coincident simple zeros give order two for \(P_E\).
The other target factors there fail for only \(O(L)\) rows per \(x\):
head coincidence fixes \(X\), and the switch cubic intersects
the already imposed cofactor conic in boundedly many chords.
This order-two divisor works against every character of order
greater than two.

For a quadratic character and \(\deg R\ge2\), instead choose
\(s'\ne f(x)\) with \(R(s')=R(f(x))\) for generic \(f(x)\), avoiding the
bounded ramified and bad values. At an eligible point over \(s'\)
only the ordinary target factor vanishes, simply.
Since now \(f(u)=s'\ne f(x)\), the source head does not vanish, and
the two determinant conditions are the same proper polynomial cuts
in \(y\) just used. The target head and switch exceptions are again
cheap (fixed \(X\) or proper intersection with the fixed cofactor
conic). Only quadratic matching rows for a **Möbius** \(R\) remain.

## 4. The remaining quadratic rows, with the old cofactor restriction retained

First the candidate head \(z\) must vary on \(C\) in this remaining
case. Otherwise \(w\) varies and
\(s=R^{-1}(K_e(z,w))\) is rational in \(w\) of degree at most two,
nonconstant. The cubic for \(u\) is irreducible over \(\bar k(w)\):
a rational root would give \(\deg(f(u(w)))=3\deg(u(w))\), impossible
for this degree. Two absolute reference equations again make the
raw source ratio \({\cal R}\) of §2 rational, now in \(w\); its removed
head factors are rational in \(w\) because \(f(u)=s(w)\).
At \(w=\infty\), \(K_e(z,w)\sim-w\), \(f(v)=s+T-d(e)\sim w^3\),
so \(v\) is of order \(w\). If \(R^{-1}\) is affine, \(u\) is of
order \(w^{1/3}\). The leading quotient
\((j_1/j_2)(u-x_2)/(u-x_1)\) has a nonzero \(w^{-1/3}\) term
(the error is \(O(u/v)=O(w^{-2/3})\)), impossible for a rational
function of \(w\). Otherwise \(s\) approaches a finite limit \(s_0\),
with \(s-s_0\) of order \(w^{-1}\). All companion points of
\(f(u)=s_0\) lift to places of the irreducible cubic over \(w=\infty\),
then to \(C\). The differing limits of the same quotient give a
contradiction as in §2; in the pure triple case \(u\) has order
\(w^{-1/3}\), providing a nonzero fractional term while the other
error is \(O(w^{-1})\). This also explains why simply assuming a
second independent head without the absolute equations would be
unjustified.

Now fix an eligible actual old target reference head \(X\), and
choose one geometric point \(F_*=(c_*,e_*)\) on \(C\) with
\(f(z_*)=f(X)\) in the generic unramified open. Since \(z\) varies,
only boundedly many \(f(X)\) are excluded. For the rows still under
consideration keep the exact assigned cofactor condition
\(K_b=R(f(x))\); this is a field constraint on actual rows and is not
discarded when changing which source factor supplies the zero.
The factor \(\phi(b,e)\) has the simple **head** zero here, except
\(O(1)\) values of \(Y\) for the same determinant test as in §3.
For a fixed \((X,Y)\) in this exceptional row set, Möbius inversion
fixes \(f(x)\); then \(d(a)=d(b)-T\) gives boundedly many \(y\) at the
field scale, and the original integer equation the corresponding
actual lifts. Hence each excluded \(Y\) costs \(O(L)\) rows.

The old source head factor of \(\phi(a,c_*)\) fails only when \(f(x)\)
is fixed, again fixing both reference heads and costing \(O(L)\).
For its other two factors, consider the algebraic equations with
this fixed \(X\),
\[
 K_b(X,Y)=R(f(x)),\qquad d(a)=d(b)-T.
\]
A dominant component over the unknown old tail \(Y\) would have a
valuation \(Y=\infty\), where \(K_b\sim-Y\), \(f(x)=R^{-1}(K_b)\)
is bounded or of order \(Y\), and \(f(y)=f(x)-d(b)+T\) has order
\(Y^3\). Thus \(x\) is bounded or of order \(Y^{1/3}\), while \(y\)
has order \(Y\). The extra equality \(K_a=K_{c_*}\) cannot hold
because \(K_a\sim-y\). If the other old-source switch determinant
\(B_{c_*}(x,y)\) vanished identically, growing \(x\) is impossible
since \((x-u_*)Q(y,v_*)\) strictly dominates
\((y-v_*)Q(x,u_*)\). Bounded \(x\) would have to approach \(u_*\);
but then \(R(f(x))\) approaches the finite \(R(f(u_*))=K_{e_*}\),
contradicting \(K_b\sim-Y\). Hence both extra bad loci have
non-dominant, bounded-degree projection to the \(Y\)-line. They
cost only \(O(L)\) true rows for this \(X\). The entire quadratic
Möbius exception is therefore treated with a simple private zero
of \(P_E\) at this other-head point, at total \(O(Ln)\) failed rows.
No character has been changed, and the two factors of \(P_E\) are
still the same original pair.

## 5. The curve matrix and what it does not imply

Outside \(O(Ln)\) rows, §§3–4 give a chosen geometric point on
the normalized \(C\) where \(P_E\) has nonzero valuation not divisible
by the order of the averaged or fixed character under consideration.
(This is simple except for the explicitly handled order-two points
when the character order exceeds two.) For each such row and chosen
point, the other reference \(E'\) has all its factors units there
outside \(O(Ln)\) rows: in either raw chord plane the bad conditions
are proper bounded-degree curves or lines, so root dictionary slicing
costs \(O(n)\), and the other true chord lifts at its original fixed
exact score. The relative \(H\) has the same private valuation up to
sign, since the common candidate vertical factor cancels and both
reference vertical factors are constant units.

The physically rich component is defined over the field: otherwise
it and its Frobenius conjugate intersect in only boundedly many
points, leaving at most \(O(L)\) physical labels. Its normalized
projective curve has bounded genus and \(O(p)\) field points.
Complete on **this curve alone**. A row Gram entry for a good pair
is a geometrically nontrivial Kummer character sum of bounded
conductor and is \(O(\sqrt p)\) by
[Weil's Artin character bound on curves](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf#page=8)
(§4 Lemma 1 of Farashahi–Fouque–Shparlinski–Tibouchi–Voloch).
Removing each row's bounded old zero/pole chart points or the bounded
singular and infinite points changes the sum by \(O(1)\).
The same bound holds with a bounded-degree rational additional
additive phase \(e_p(\beta J(E,F))\) for any fixed \(\beta\): the
private tame Kummer inertia of order dividing \(p-1\) cannot be
cancelled by the order-\(p\) Artin–Schreier factor. Both have
bounded conductor. Arbitrary real or character-dependent entry
phases are not included.

The proof of nontriviality is before any physical subset deletion.
The \(O(LnN)\) bad ordered pairs cost at most \(O(p^2)\) each in
the squared Gram sum, and the other \(N^2\) pairs cost \(O(p)\) each.
This gives the stated \(S_4^4\). Physical curve columns and allowed
true reference rows are compressions of this completed matrix.
Extra positive diagonal marginals can be inserted by the usual
Schatten ideal inequality. Arbitrary edge-dependent masks do not
preserve that fixed-character completion argument. For a static mask
\(|W_{EF}|\le\sqrt{b_E c_F}\) one still has the **averaged** fourth
\[
 \frac1{p-1}\sum_\chi\|W\chi(H)\|_{S_4}^4
 \ll B^2 C_1^2\left(Ln\,\frac{\|b\|_\infty}{B}
                       +\frac{\|c\|_\infty}{C_1}\right),
 \quad B=\sum_E b_E,\ C_1=\sum_F c_F .
\]
Indeed the good relative \(H\) functions are nonconstant of bounded
degree on the curve, so their common-value column bins are bounded,
and the bad row pairs have \(O(Ln)\) conflicts per row.
A rational additive frequency can be fixed in this static mask before
the \(\chi\)-average.

[Exact arithmetic regression](https://github.com/Su-long-ai/math/blob/cd1423a7ddedf4f46fea925a5bc76e41de0f8482/experiments/check_support_b09_curve_character_local_flags.js)
for the retained opposite-head Möbius cofactor constraint: 855
tests across eight primes and three cubic coefficients; the largest
observed bad-\(Y\) projected fibre with the head walls removed is
six. The uniform proof is the degree and valuation analysis, not the
finite test. No old-row weighted synthesis across different rich
curves is supplied here.
