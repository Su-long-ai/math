# A single regular invariant shift is thin; transposition gives logarithmic actual rank

**Proved special rational-function fibre estimate and true conditional inverse
record.** This strengthens the [growing anchored river](anchored-invariant-mark-river.md)
in two ways, but does not give a global energy upper. In particular there is no
assertion of simultaneous private primes on a graph with logarithmically many
vertices. Heights of individual data are polynomial in \(M\), and \(n\ge M^\sigma\).

## 1. An odd rational pole supplies the missing second anchor

Use a nonconstant rational \(R=P/Q\) of bounded degree with relatively prime
polynomial-height integer coefficients (coprime as polynomials, not necessarily
with unit resultant). Suppose \(b\) is an **integer** pole of odd order \(e\),
\[
 Q(X)=(X-b)^e Q_0(X),\qquad P(b)Q_0(b)\ne0.
\]
For every regular integer anchor \(a\ne b\) with \(Q(a)R'(a)\ne0\), the
nonzero finite value \(R(x)-R(a)\) takes each prescribed rational squareclass
on at most \(M^{o(1)}\) integers \(|x|\le M^C\), uniformly in all stated
polynomial-height data. Indeed write
\[
 K_a(X)=P(X)Q(a)-P(a)Q(X)=(X-a)C_a(X).
\]
The two nonzero quantities \(C_a(a)\), \(K_a(b)=P(b)Q(a)\), and
\(Q(a),Q_0(b),a-b\) give a polynomial-height nonzero exceptional product.
Outside it a prime dividing \(x-a\) reads its ordinary valuation in
\(R(x)-R(a)\); a prime dividing \(x-b\) reads **minus \(e\) times**
its valuation. Hence the signed squarefree parts of \(x-a,x-b\) belong
to divisor-size menus supported on this product and the signed squarefree
representative of the tested class. A class realized by one such \(x\)
automatically has a polynomial-height representative; otherwise its fibre
is empty. For each chosen pair of signed parts the two coordinates differ
by the prescribed nonzero \(b-a\), so the
[uniform binary norm bound](pair-sum-norm-bands.md) leaves \(M^{o(1)}\)
possibilities. Test values zero, infinite, or at the pole are never counted.

For boundedly many anchors with distinct images, regular at each and
finite, every nonempty product of the different shifts has the same
fibre bound: one factor by the odd pole, two or more by the
[two-simple-root argument](anchored-invariant-mark-river.md#1-a-rational-function-lemma-independent-of-the-cubic-application).
A rational squareclass test can equally be made in a prescribed quadratic
field, since the kernel from rational classes has at most two elements.
For the actual normalized depressed cubic \(J=P/(27X^3)\), one has
\(P(0)=-d^3\ne0\) at the nonzero exact \(d\). Thus \(b=0,e=3\)
work uniformly. This is a result for shifts by *regular rational images*,
not all rational constants, and in the single-shift case we did not
silently add the optional \(NW\) background with a potentially odd order
at the pole.

## 2. Expose receivers first in the logarithmic-rank relation test

Use the same deterministic true horizontal banks at one exact \(p,d\)
as in the [anchored river §2](anchored-invariant-mark-river.md).
Assume at least \(n^\rho\) true colours, each with \(n^\rho\) distinct
horizontal positions, for some fixed \(\rho>0\). Reserve one actual
colour for the anchors. Other colours have disjoint prime supports and
the inherited old record, including unit-square \(NW\) at both true
axes if that background is included. Sample anchors and receivers
independently with replacement from their designated deterministic banks.
We explain the quantitative changes for \(m=\lfloor c\log n\rfloor\)
with a sufficiently small *fixed* \(c>0\), where \(\log\) is natural.

Fix \(1\le r\le k_0\) distinct receiver **positions** (fixed \(k_0\)),
and test any nontrivial binary coefficient pattern on their \(m\)
individual anchors and an optional single old background at each position.
Simultaneously remove exact coincidences of any two \(J\)-values or zeros
of the finite fixed list of regularity masks; these per-position or
per-pair bad events have probability \(O(n^{-\rho})\) by bounded degree.
In the following unconditional union bound, requiring regularity costs
no conditioning: bound a failure together with the needed regularity
of the already exposed data.

If an anchor is used at all, fix one such index \(i\). **Expose all
receiver values** \(h_1,\ldots,h_r\) and every other anchor; the optional
backgrounds now only contribute a scalar. For some nonempty
\(I\subseteq[1,r]\) the remaining test in \(a_i\) has the form
\[
            \prod_{j\in I}\big(J(a_i)-J(h_j)\big)=\xi
                    \quad\bmod\ \mathbb Q^{\times 2}
\]
with fixed \(\xi\), including the signs from reversing the differences.
This is a bounded-arity test uniform over the length \(m\) of the
*other* row of coefficients: even if the scalar seemed high, if a
solution exists it has a representative of height \(M^{O(k_0)}\) from
this slice itself. By §1 and horizontal injectivity in the anchor bank
its probability is \(M^{o(1)}n^{-\rho}\). If only old backgrounds
are used, instead leave one receiver unexposed and use the separate
[combined-class bound](combined-mark-quadratic-class-bound.md). Thus
this probability bound holds for **every** nontrivial coefficient
pattern, including patterns using single unpaired shifts. The number
of patterns is at most \(2^{k_0(m+1)}\), not exponential in the number
of sampled positions. Test bounded-arity position tuples by a union
bound over the predetermined samples, not after a correlated choice.

For an explicit consistent exponent budget, select \(n^\lambda\) receiver
colours and \(n^\lambda\) draws in each (integer parts harmless), with
\(0<\lambda\ll\rho/(k_0+2)\), also small enough for any desired fixed
arity \(D,L\) edge certificates. Then choose \(c>0\) so small that
\[
 2c\log3<\lambda/3,\qquad
 2k_0\lambda+k_0c\log2<\rho/2 .
\]
The number of tested position tuples is \(O_{k_0}(n^{2k_0\lambda})\).
Discard receiver colours whose actual dyadic prime divides any nonzero
anchor-image difference numerator or anchor denominator: this removes
\(O(m^2)\) colours by the polynomial lower size of the marked primes
and disjoint supports. In the remaining colours select the most frequent
vector of \(2m\) Legendre signs (including zero at either true crossed
prime), first among positions in the colour, then among colours. Each
selection costs at most \(3^{2m}<n^{\lambda/3}\), separately. Distinct
anchor images at each of the two crossed primes mean at most two raw
coordinates have any zero. Pair the remaining raw indices by matching
their two-sign profiles, losing at most four unpaired coordinates.
All these disjoint paired products are nonzero unit squares at both
crossed axes in every retained position. There are \(\gg\log n\) such
directions, and a power number of colours and positions per colour.
Every nontrivial binary product across at most \(k_0\) of these
positions remains globally nonsquare (with the old background allowed).
In fact the stronger raw shift independence from the preceding paragraph
persists. A logarithmic dimension of globally independent rational
classes with locally prescribed signs is not itself contradictory.

## 3. Which propagation survives the faster rank?

For any fixed number \(s_0\) of selected anchors and at most \(k_0\)
receiver positions, the previous pair-by-pair square sieve yields the
joint private odd parts \(m_e^D,m_e^L\ge n^\tau\) for that *bounded*
graph, uniformly over the choice of anchor indices. One can enforce this
for all choices: there are only \(O(m^{s_0})\) anchor-index choices,
and the fixed-arity receiver choices and union losses fit by reducing
\(\lambda,\tau,c\) in that order. Whichever bounded number of shifts
is declared in the graph, their units/own-anchor zero and the true
\(D,L\)-edge equalities follow exactly as before. The rational CRT
height reconstruction needs only boundedly many such anchors, so it
survives. For literal propagation of **all** \(m\) residues on every one
of these edges even if a foreign anchor denominator vanishes, use
the integral-normalized shift
\[
   V_a(h)=Q(a)^2(J(h)-J(a))=Q(a)[Q(a)J(h)-P(a)] .
\]
The multiplier is a nonzero rational square. On a receiving edge
\(h,h'\) where their own \(J\) denominators are units,
\(V_a(h)=V_a(h')\) modulo its full modulus for **all** genuine anchors
at once; the expression on the right only uses the receiving denominator.
If a foreign \(Q(a)\) vanishes at a component prime, these are congruent
zeros there, not units. Paired products of the scaled shifts have the
same global classes, and the earlier receiver-colour pruning keeps
their marked \(q,s\) unit signs unchanged. Thus value propagation
of every direction is simultaneous, whereas nonvanishing for all
foreign directions is not asserted. The proof does not assert a single modulus
protecting all unselected pairs, nor a family of coprime moduli for the
entire logarithmic graph. For that simultaneous statement use the
smaller rank in the [anchored-river note](anchored-invariant-mark-river.md).

The edge moduli are still supplied by both endpoints. Neither rank gain
nor rational CRT reconstruction removes that cost in the weighted mean.
