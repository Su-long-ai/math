# Equal-length square transport: one transverse contact is enough for a deep-square five-root target

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact terminal/interface theorem plus a sharp coverage warning.  Scalar eighth remains OPEN.

The latest main integrator shows that a generic double-square five-root target
must be scalar-attached and that, once \(q^2s^2\mid t\), non-equal lift-index
escapes are sparse.  There is a complementary way to manufacture the clean
branch which fits the existing pinned-stationary-length output more directly:

> if two genuine \(q^2\)-chords have the same exact signed integer length,
> then **one** \(s^2\)-contact between corresponding endpoints automatically
> transports to the other endpoints.

Thus the old two-endpoint equal-lift problem can be replaced, on a repeated
length fibre, by a single transverse square contact.

## 1. Exact transport lemma

Let \(q\ne s\) be primes and put
\[
                       Q=q^2,\qquad S=s^2.
\]
Take two genuine ordered chords
\[
        (v_1,u_1),\qquad (v_2,u_2)
\]
with the same nonzero exact signed length
\[
        u_1-v_1=u_2-v_2=h\ne0,                              \tag{1}
\]
and suppose
\[
                       Q\mid h.                             \tag{2}
\]

Assume one transverse contact
\[
                       S\mid v_1-v_2.                       \tag{3}
\]

Then automatically
\[
                       S\mid u_1-u_2,                       \tag{4}
\]
because
\[
                       u_1-u_2=(v_1+h)-(v_2+h)=v_1-v_2.
\]

Orient the four actual roots as
\[
                       (u_1,v_2;\,v_1,u_2).                 \tag{5}
\]
Modulo \(Q\), the positive-to-negative matching is
\[
                       u_1\leftrightarrow v_1,\qquad
                       v_2\leftrightarrow u_2.
\]
Modulo \(S\), the other matching is
\[
                       u_1\leftrightarrow u_2,\qquad
                       v_2\leftrightarrow v_1.
\]

Hence (5) is a genuine double-square target.

Its ordinary raw defect vanishes identically:
\[
        u_1+v_2-v_1-u_2
        =(u_1-v_1)-(u_2-v_2)=0.                             \tag{6}
\]

For every integral cubic \(P\), its exact scalar
\[
        t=P(u_1)+P(v_2)-P(v_1)-P(u_2)                       \tag{7}
\]
satisfies
\[
                       QS\mid t.                            \tag{8}
\]
Indeed the \(Q\)-matching and the \(S\)-matching each separately imply
divisibility of the signed score by the corresponding modulus.

If \(QS>4M\), (6) is also exactly the ordinary-coordinate conclusion of
the full-product five-root CRT terminal, but here it is obtained directly
before any decoding.

## 2. Nonzero scalar on the pinned stationary-length output

In the fixed-length branch of
\`notes/pinned-stationary-length-and-ordinary-energy.md\`,
two different exact stationary levels yield two distinct complete
\(B\)-chords of the same nonzero signed length \(h_B\).

Write them
\[
                     (v_{B1},u_{B1}),\qquad
                     (v_{B2},u_{B2}),
\qquad
                     u_{Bi}-v_{Bi}=h_B.                    \tag{9}
\]

The source theorem proves that their score increment
\[
 C=
 [P(u_{B1})-P(v_{B1})]
 -
 [P(u_{B2})-P(v_{B2})]                                    \tag{10}
\]
is nonzero.  For the pure cube it records explicitly
\[
 C=3h_B(v_{B1}-v_{B2})(v_{B1}+v_{B2}+h_B),                 \tag{11}
\]
with both latter factors nonzero on the retained common-sign piece.

Therefore if, for one independent square prime \(s\),
\[
                     s^2\mid v_{B1}-v_{B2},                \tag{12}
\]
the four stationary roots in (9), oriented as in (5), form a genuine
**nonzero-scalar** double-square target with
\[
                     q^2s^2\mid C.                         \tag{13}
\]

At the critical square band
\[
 q,s\asymp n^{1/2+\beta},\qquad M\asymp n^2,
\]
one has
\[
                     q^2s^2=M n^{4\beta}>4M
\]
for large \(n\).  The existing deep-square five-root terminal therefore
pays every such target at \(M^{o(1)}\) completions per source-plus-anchor.

This is stronger than asking for two independently chosen \(q\)-mate
indices to coincide: the exact repeated length has already supplied that
coincidence.  Only one transverse \(s^2\)-contact remains.

## 3. The live statistic becomes a square contact inside a fixed-gap fibre

For a nonzero exact length \(h\), define
\[
 B_h
   =\{v\in A:\ v+h\in A\}.                                  \tag{14}
\]
Every \(v\in B_h\) represents the genuine chord \((v,v+h)\).

For a prime \(s\), put
\[
 \mathcal E_{s^2}(B_h)
 =
 \sum_{r\bmod s^2}
      |B_h\cap[r]_{s^2}|
      \bigl(|B_h\cap[r]_{s^2}|-1\bigr).                    \tag{15}
\]
This is exactly the number of ordered nonzero \(s^2\)-contacts between
bases of two equal-length chords.

Thus on a pinned \(q^2\)-length fibre the clean deep-square supplier is
equivalent to
\[
             \boxed{\mathcal E_{s^2}(B_h)>0}                \tag{16}
\]
for some independent square prime \(s\).

More quantitatively, the positive supplier statistic is
\[
 \boxed{
 \sum_{\substack{q,s\ {\rm genuine}\\q\ne s}}
 \ \sum_{\substack{h\ne0\\q^2\mid h}}
       \mathcal E_{s^2}(B_h),
 }                                                            \tag{17}
\]
with the original stationary/scalar weights retained when inserted into
the source theorem.

This is the exact one-contact analogue of the earlier lift-index overlap
statistic.

## 4. Existing endpoint richness does not yet control (15)

The nearby-square and anchored-row theorems say that many individual roots
belong to rich \(s^2\)-cells of the **ambient set \(A\)**.

Equation (15) asks for something stronger:
two roots in the same \(s^2\)-cell must both belong to the **same
fixed-gap fibre**
\[
                     B_h=A\cap(A-h).
\]

Ambient cell richness does not imply fixed-gap-fibre richness.

A finite physical model makes the distinction exact.  Take one large square
modulus
\[
                     Q=q^2
\]
and a set
\[
                     B=\{L+1,\ldots,L+N\},
\]
where
\[
                     N<s_{\min}^2
\]
for every independent square prime \(s\) in the intended band.  Put
\[
                     A=B\cup(B+Q).                         \tag{18}
\]
Choose the interval so the two copies are disjoint and lie in \([1,M]\).

Then
\[
                     B_Q=B
\]
has \(N\) genuine \(q^2\)-chords of the **same exact length** \(Q\).
It can be linear-size in the root set.

But for every band prime \(s\) with \(s^2>N\), distinct bases
\(v_1,v_2\in B_Q\) satisfy
\[
                     0<|v_1-v_2|<s^2,
\]
so
\[
                     \mathcal E_{s^2}(B_Q)=0.               \tag{19}
\]

Thus even a very large repeated-length fibre does not force the transverse
square contact.  Any proof of (16) must use more than the ordinary energy
lower from the pinned-length theorem.

Likewise, making each base root ambient-rich at \(s^2\) by adding auxiliary
roots in its \(s^2\)-cell need not add the shifted auxiliary roots needed
for membership in \(B_h\).  The supplier needs a **two-copy correlation**
between \(A\) and \(A-h\), not one-sided root-cell richness.

## 5. Exact relation to the new scalar-attachment gate

The main integrator proves that for a base \(s^2\)-contact and two
\(q^2\)-mates, equal \(q^2\)-lift index is equivalent on the clean cofactor
branch to
\[
                     q^2s^2\mid t.
\]

In the repeated-length formulation this scalar attachment is automatic:
(1) gives the equal lift, while (3)--(4) provide the second matching, hence
(8).

So the pinned-length route bypasses the new scalar-attachment search
**provided** the transverse fixed-gap contact (16) is proved.

The derivative/same-score escape analysis of the main integrator is then
unnecessary on this clean repeated-length subbranch: there is no non-equal
lift index to classify.

## 6. Updated positive successor

The most economical deep-square continuation is now:

> On the power-dense pinned-stationary-length output, retain the original
> scalar weights and prove a nontrivial lower for the fixed-gap square-contact
> statistic (17).

A sufficient theorem would be a square-cell energy lower for
\[
                     B_h=A\cap(A-h)
\]
on one of the actual pinned lengths \(h\), or an operator showing that the
large repeated-length reservoir cannot remain square-contact-free at every
independent root-scale square prime.

What does **not** suffice:

1. a large ordinary energy \(\sum_h|B_h|^2\) by itself;
2. many ambient rich \(s^2\)-cells in \(A\);
3. many fresh square labels attached separately to the two chord endpoints;
4. another unweighted root-intersection Cauchy step.

The missing object is now one explicit two-copy incidence:
\[
 \boxed{
 v,\ v+h,\ v',\ v'+h\in A,
 \qquad
 q^2\mid h,
 \qquad
 s^2\mid v-v'.
 }
\]
