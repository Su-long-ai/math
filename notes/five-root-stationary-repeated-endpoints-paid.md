# Repeated endpoints in the stationary cross-level supplier are five-root thin

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** removes the repeated-cross-level-endpoint caveat left in the stationary \(pq^2\) supplier.  Every repetition pattern in a derived four-root block is already a literal \(M^{o(1)}\) five-root terminal after a bounded reorientation. Combined with \`five-root-stationary-q2-scalar-exactification.md\`, every derivative-regular stationary A-block produced by the same-\((z_A,z_B)\) cross-level pairing is locally fifth-scale. Global scalar closure still depends on the surrounding positive normalization.

## 1. Derived block

Take two different stationary levels
\[
W_1\ne W_2
\]
with the same actual stationary roots.  The derived A-block is
\[
R_A
=
(u_1,v_2;\,v_1,u_2)
\tag{1}
\]
at exact nonzero scalar
\[
\Delta
=
[P(u_1)-P(v_1)]
-
[P(u_2)-P(v_2)]
=
W_1-W_2.
\tag{2}
\]

Within each original stationary triple
\[
u_i\ne v_i.
\]
The extraction also keeps the complete ordered chords
\[
(u_1,v_1)\ne(u_2,v_2).
\]

Thus any repetition in (1) is a genuine **cross-level** repetition.

There are only four types:
\[
u_1=u_2,\qquad
v_1=v_2,\qquad
u_1=v_2,\qquad
v_1=u_2.
\tag{3}
\]

## 2. Opposite-sign repetitions cancel to a binary exact score

In the orientation (1),
\[
u_1=u_2
\]
or
\[
v_1=v_2
\]
puts one repeated root on opposite sides of the scalar equation.

For example if
\[
u_1=u_2,
\]
then (2) reduces to
\[
\boxed{
P(v_2)-P(v_1)=\Delta.
}
\tag{4}
\]

Likewise \(v_1=v_2\) leaves one fixed nonzero binary difference, up to sign.

After the source quartet fixes \(\Delta\), the standard binary cubic
difference theorem gives only
\[
M^{o(1)}
\]
ordered actual pairs for the two uncancelled roots.

The repeated root itself is either the exposed fifth root or belongs to the
finite slot choice attached to one of those pairs.  Thus the target
completion count is
\[
\boxed{M^{o(1)}}.
\tag{5}
\]

No modular information is needed.

## 3. Same-sign repetitions can be oriented onto the exposed side

The other two equalities in (3) are same-sign repetitions in the displayed
orientation.

### Positive repetition

If
\[
u_1=v_2,
\]
the two positive target slots are equal.  Expose that repeated physical root
\[
a=u_1=v_2.
\]
Then
\[
\boxed{
P(v_1)+P(u_2)=2P(a)-\Delta.
}
\tag{6}
\]

The right side is an exact integer fixed by the source quartet and the
fifth root.  The uniform exact binary pair-score fibre theorem gives
\[
M^{o(1)}
\]
ordered choices for
\[
(v_1,u_2).
\]

### Negative repetition

If
\[
v_1=u_2,
\]
multiply the whole target scalar equation by \(-1\), equivalently swap its
positive and negative shores.  Use
\[
(v_1,u_2;\,u_1,v_2)
\tag{7}
\]
as the target at scalar
\[
-\Delta.
\]

Now the repeated value
\[
v_1=u_2
\]
occupies the two positive slots.  Expose it as the fifth root.  The opposite
pair has the fixed exact score
\[
\boxed{
P(u_1)+P(v_2)=2P(v_1)+\Delta,
}
\tag{8}
\]
and again has only \(M^{o(1)}\) actual ordered completions.

The source B-block is reoriented by the same global sign, so it remains a
complete source quartet at the matching scalar.

Thus every same-sign repetition is also a literal five-root terminal.

## 4. Multiple repetitions are easier

If more than one equality in (3) holds, the target has fewer than three
distinct physical values.

The preceding binary-score arguments only become stronger.  The only way
both complete chords repeat is
\[
(u_1,v_1)=(u_2,v_2),
\]
which was excluded when the cross-level stationary pairs were selected.

Hence no new repeated pattern remains.

## 5. Consequence for stationary cross-level pairing

The stationary pair extraction did not need to delete cross-level endpoint
repetitions before obtaining its power-amplified same-\((z_A,z_B)\),
different-level pairs.

That is now harmless.

For every derived A-block:

* if its four target slots are distinct, the q² scalar exactification
  recovers the exact ordinary defect and closes by the rooted divisor
  identity;
* if any two target slots repeat, §§2--4 give an \(M^{o(1)}\) five-root
  completion after a bounded orientation choice.

Therefore
\[
\boxed{
\text{every derivative-regular derived stationary A-block}
\text{ is locally five-root thin.}
}
\tag{9}
\]

The positive extraction no longer needs a separate repeated-endpoint
negligibility theorem in order to use the stationary supplier.
