# Three-slot cross-record prime-square alignment plus one score row closes the five-root target

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact mixed supplier terminal.  It avoids the singularity of an internal positive/negative square matching by using cross-record slot alignment.  Scalar eighth remains OPEN.

A tempting mixed supplier is one root-scale score-row prime together with one
physical prime-square structure.  An **internal** positive-to-negative
matching modulo \(s^2\) only gives the singular raw tag
\[
                         H=Q=0\pmod{s^2};
\]
it does not by itself read the unread positive root.  The singular-aware
five-root decoder correctly treats that as a one-negative-root / ordinary
moment measurement, not as a regular \(s^2\)-class for the positive mate.

There is, however, a regular square interface which is enough:

> align three corresponding physical slots of the source and target
> quartets modulo \(s^2\).

For inert pure-cube primes the fourth slot then follows from the exact
scalar equality.

## 1. Source and target

Work first with
\[
                         f(X)=X^3
\]
and two actual ordered four-root records at the same exact nonzero scalar
\[
\begin{aligned}
 r&=(A,D;\,B,C),\\
 r'&=(a,d;\,b,c),\\
 A^3+D^3-B^3-C^3
   &=a^3+d^3-b^3-c^3=t\ne0.                               \tag{1}
\end{aligned}
\]

The five-root prefix exposes all of \(r\) and the target positive anchor
\(a\).  The unread positive root is \(d\).

Let \(s>3\) be a prime with
\[
                         s\equiv2\pmod3.                    \tag{2}
\]
Then
\[
 \gcd(3,\varphi(s^2))=1,
\]
so cubing is a bijection on \((\mathbb Z/s^2\mathbb Z)^\times\), and also
on the whole ring \(\mathbb Z/s^2\mathbb Z\): valuation is preserved and
the unit part has a unique cube root.

## 2. Three-slot square alignment forces the fourth slot

Assume the target/source correspondence contains
\[
                         a\equiv A\pmod{s^2},               \tag{3}
\]
and two more aligned slots, for example
\[
                         b\equiv B,\qquad c\equiv C
                                      \pmod{s^2}.            \tag{4}
\]
Reducing (1) modulo \(s^2\),
\[
                         d^3\equiv D^3\pmod{s^2}.
\]
By the cube bijection,
\[
 \boxed{
                         d\equiv D\pmod{s^2}.
 }                                                            \tag{5}
\]

The same statement holds for any three of the four signed slots, with the
fourth recovered from the exact scalar equation.

This is a **cross-record** measurement.  It is not the singular internal
statement that the positive and negative unordered pairs of one record
coincide.

## 3. Add one independent same-slot score-row prime

Let \(q\ne s\) be a good prime supplied independently by the five-root
prefix, and suppose the target upper score is known modulo \(q\):
\[
                         a^3+d^3\equiv U_q\pmod q.          \tag{6}
\]
For the pure cube at an inert \(q\equiv2\bmod3\), this directly gives one
class
\[
                         d\equiv d_q\pmod q.
\]
For a general good cubic, there are at most three possible classes; this
only costs a constant.

Combine (5) and (6) by CRT.  The unread positive root belongs to
\(O(1)\) classes modulo
\[
                         qs^2.                              \tag{7}
\]
Therefore the number of actual integer choices is
\[
 \boxed{
 O_P\!\left(1+{M\over qs^2}\right).
 }                                                            \tag{8}
\]

At critical height, if
\[
 q\asymp n,\qquad
 s\asymp n^{1/2+\beta},\qquad
 M\asymp n^2,
\]
then
\[
                         qs^2\asymp n^{2+2\beta}>M.          \tag{9}
\]
Hence \(d\) has only \(O_P(1)\) actual possibilities.

Once \(d\) is fixed, the opposite pair has exact integer score
\[
                         b^3+c^3=a^3+d^3-t.                \tag{10}
\]
The uniform exact binary pair-score fibre contributes \(M^{o(1)}\) actual
ordered pairs.  Thus the target is \(M^{o(1)}\)-list-decodable from the
five-root prefix.

## 4. General cubic version

Let \(P\in\mathbb Z[X]\) be a fixed cubic.  The same proof works at a
prime-power modulus \(s^2\) whenever the retained physical support has
the following occupied-residue injectivity property:
\[
 P(x)\equiv P(y)\pmod{s^2},
 \quad x,y\in\Omega_{s^2}
 \quad\Longrightarrow\quad
 x\equiv y\pmod{s^2}.                                      \tag{11}
\]

Under (11), three source-target slot alignments imply equality of the
fourth \(P\)-value modulo \(s^2\), and hence equality of the fourth root
residue.  No global permutation property of \(P\) is needed.

The independent q-score row again gives at most three q-residue classes for
the unread positive root.  Equation (8) follows unchanged.

For the pure cube and inert \(s\), (11) is automatic on the full residue
ring.

## 5. Projection order

The square alignment must be a genuine supplied physical relation on the
same source/target records.  It is legal when the positive extraction has
already fixed \(s\) and the three corresponding slot relations before the
five-root upper is applied.

It is not legal to complete the target first, find a convenient \(s\) from
one of its future gaps, and then regard (3)--(4) as prefix data.

Likewise the q-score measurement must be the already-paid fixed-label
same-slot source, such as the transverse q-row or the optional
\(qR_{\rm sc}\)-row.  The two labels \(q,s\) must be simultaneously present
on the same original atom.

## 6. Why one internal square matching was not enough

Suppose instead the target only has a positive-to-negative perfect matching
modulo \(s^2\).  Then
\[
                         H\equiv Q\equiv0\pmod{s^2}.
\]
With the target anchor \(a\), this says one negative root is congruent to
\(a\) and the other is congruent to the unread positive root \(d\), but it
does not tell us the residue of \(d\).

This is exactly the singular branch
\[
                         \Delta=2(d-b)(d-c)\equiv0
\]
in the existing five-root decoder.  It yields one known negative-root slot
or an ordinary-moment modulus, not a regular positive-root modulus.

Therefore multiplying the numerical sizes \(q\cdot s^2\) in that internal
matching situation would be unjustified.  Cross-record alignment (3)--(4)
is the missing regularity.

## 7. Existing stationary structures: close, but not yet this theorem

The current stationary-level rectangle source has a striking near-match.

For two selected levels \(W_1\ne W_2\) at one surviving colour, the **full
stationary column** satisfies
\[
                         A_1\equiv A_2
                                   \pmod{p q^2}
\]
coordinatewise in all three physical roots.  Thus it already contains
three-slot cross-record square alignment at one genuine prime square.

But \(A_1,A_2\) are stationary **triples at different exact levels**,
not two four-root records at the same scalar required by the five-root
terminal.  The equality is
\[
                         F(A_1)-F(A_2)=W_1-W_2\ne0,
\]
a six-root signed difference.

The pinned-stationary variants can fix actual stationary roots and produce
four-root blocks after exact cancellation, while the full-column rectangle
keeps the strongest coordinatewise \(q^2\) alignment.  What has not yet
been proved is a single positive subfamily carrying **both** properties in
the exact source/target four-root typing needed above.

So the exact successor is now a transport problem:

> preserve three-slot \(s^2\) source-target alignment through one genuine
> exact cancellation / four-root projection, while retaining an independent
> root-scale same-slot score q-row on the same atoms.

If this transport is achieved, (9) closes the resulting five-root branch
immediately.
