# A07 — almost-injective outer/inner moment shifts on one fixed level

**Status: PROVED.**  On a prescribed nonzero scalar level, once the
same-sign pair-score shift is nonzero, the complete three-coordinate moment
shift of one side has only (M^{o(1)}) record-pair lifts.

This is a pointwise fixed-level analogue of the A09 outer-moment expansion,
but the proof here is elementary: fixed lower moments determine the
four-point resultant, and the other side is then completed by binary
same-sign cubic-sum divisor bounds.

Work after integral depression with
[
f(u)=u^3+kappa u
]
and one fixed level
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0.
	ag{1}
]
As in the preceding A07 side-potential note, discard the fixed (O_P(1))
initial transformed roots so all actual transformed roots lie on one
eventual sign tail.

For a record (r), define the outer same-sign pair
[
U(r)=(u_1,u_4)
]
and its physical moment point
[
Phi_+(r)
=
left(
s_+=u_1+u_4,quad
q_+=u_1^2+u_4^2,quad
S_+=f(u_1)+f(u_4)
ight).
	ag{2}
]
Similarly the inner pair is (V(r)=(u_2,u_3)).

For two records (r_0,r_1) on the same level, put
[
sigma_+(r_0,r_1)
=
Phi_+(r_1)-Phi_+(r_0)
=
(alpha,eta,delta),
	ag{3}
]
where (delta=Delta S_+).

Because both records have the same scalar level,
[
Delta S_-=Delta S_+=delta
	ag{4}
]
on the inner side.

## 1. Fixed nonzero outer moment shift has divisor-sized outer-pair lifts

Fix integers
[
(alpha,eta,delta),qquad delta
e0.
	ag{5}
]
An ordered outer pair-pair
[
U_0=(x,w),qquad U_1=(x',w')
]
realizing (5) satisfies
[
x'+w'-x-w=alpha,
]
[
x'^2+w'^2-x^2-w^2=eta,
]
[
f(x')+f(w')-f(x)-f(w)=delta.
	ag{6}
]

Regard ((x',w',x,w)) as one four-root block with signs (++--).
Its ordinary defect, square defect and scalar defect are exactly
((alpha,eta,delta)).

For the depressed cubic, the four-point identity gives
[
12R
=
alpha^4+4kappaalpha^2+3eta^2-4alphadelta.
	ag{7}
]
Thus (5) fixes the four-point resultant (R).

If (R
e0), the existing fixed-resultant theorem gives
[
O(M^eta)
	ag{8}
]
actual ordered outer pair-pairs.

If (R=0), some cross-side endpoint agrees.  There are four possible
single cross equalities.  For example, if (x'=x), then
[
alpha=w'-w.
]
Since (delta
e0), necessarily (alpha
e0), and
[
eta=(w+alpha)^2-w^2=2alpha w+alpha^2
]
determines (w) uniquely.  The other three cross-equality patterns are
identical.  Two cross equalities would make the two unordered outer pairs
equal and force (delta=0).  Hence the entire (R=0) branch contributes
only (O(1)) candidates.

Therefore
[
oxed{
N_{m outer}(alpha,eta,delta)
ll M^eta,
qquad delta
e0.
}
	ag{9}
]

This statement uses no sparse-set density input.

## 2. Completing the inner side costs only another divisor factor

Fix one outer pair-pair (U_0,U_1) from (9).  Its two exact outer scores
[
S_0=f(U_0),qquad S_1=f(U_1)=S_0+delta
]
are now known.

For a record on level (	au), the inner same-sign pair scores must be
[
f(V_0)=S_0-	au,qquad
f(V_1)=S_1-	au.
	ag{10}
]
By the binary same-sign factorization
[
f(y)+f(z)=(y+z)(y^2-yz+z^2+kappa),
	ag{11}
]
each prescribed score in (10) has (M^{o(1)}) actual ordered lifts on the
one-sign tail.

Thus each outer pair-pair has only (M^{o(1)}) compatible inner
pair-pairs.  Combining with (9),
[
oxed{
N_{	au,sigma_+}(alpha,eta,delta)
ll M^eta,
qquad delta
e0.
}
	ag{12}
]

The same proof with the two sides exchanged gives the identical statement
for the inner moment shift
[
sigma_-=
left(
Delta(u_2+u_3),Delta(u_2^2+u_3^2),Delta S_-
ight).
	ag{13}
]

## 3. The zero-score-shift branch is already negligible on a bad level

The preceding A07 side-potential theorem proves
[
max_S m_{	au,S_+=S}ll M^eta.
	ag{14}
]
Therefore
[
#{(r_0,r_1):Delta S_+=0}
=
sum_S m_{	au,S}^2
ll M^eta m,
	ag{15}
]
where (m=|mathcal E_	au|).

If
[
mge n^{1+delta_0},
	ag{16}
]
then (15) is (o(m^2)) after epsilon reassignment.

Hence almost every ordered pair from a bad level lies in the
(delta
e0) regime of (12).

## 4. Quadratic exact support and near-minimal shift energy

Let
[
mathcal P_	au^{
e0}
=
{(r_0,r_1)inmathcal E_	au^2:
Delta S_+
e0}.
]
For a bad level,
[
|mathcal P_	au^{
e0}|=(1-o(1))m^2.
	ag{17}
]

By (12), every exact outer shift contains only (M^{o(1)}) pairs.
Consequently
[
oxed{
#{sigma_+(r_0,r_1):
(r_0,r_1)inmathcal P_	au^{
e0}}
gg M^{-eta}m^2.
}
	ag{18}
]

Also
[
oxed{
sum_{sigma_+}
N_{	au,sigma_+}(sigma_+)^2
ll M^eta m^2.
}
	ag{19}
]

The same conclusions hold for the inner shift (sigma_-).

Thus a bad fixed level has essentially **maximal exact three-coordinate
difference support on each same-sign side separately**.

## 5. Compatibility with the current generic-pair reservoir

The previous A07 checkpoint already allows
[
|Delta S_+|>m^{1-ho}
	ag{20}
]
on a ((1-o(1))m^2) pair family.  Intersecting with that family leaves the
quadratic-support conclusion (18) unchanged at exponent scale.

Moreover the same pairs already satisfy:
- eight distinct physical roots;
- large separation in (A,B,C,R);
- nonzero A03 pair code ((U,V));
- large (|Delta Q_+|,|Delta Q_-|);
- large centered (W_square=-9Delta Q_+Delta Q_-);
- corrected tangent excess far from the tangent branch.

So the remaining fixed-level obstruction is no longer repeated exact outer
or inner moment shifts.

## 6. Strategic consequence

A09 obtains (n^{4-o(1)}) distinct outer shifts only after assembling the
global marked heavy family and applying hereditary surface energy.  On a
single hypothetical bad level, (18) gives the corresponding local statement
directly:
[
m^{2-o(1)}
]
distinct exact outer shifts from (m) records.

This does not by itself contradict the ambient shift range.  Its value is
that any successor must now couple **different** exact shifts rather than
seek concentration on one shift.

The next useful interface is therefore the shared score-shift coordinate:
outer and inner shifts have the same nonzero (delta), while their
ordinary/square components differ.  A closure would need to exploit that
synchronization together with A03's centered product and pair code, or show
that assigned-prime residue collapse is impossible across this
near-Sidon exact shift family.
