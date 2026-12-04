# C4 / ℓ=2: transition re-pairing involution and the hard-hard rectangle kernel

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact involution on fixed-increment chord transitions. The companion switched level of a hollow C4 is precisely the vertical displacement after applying this involution to its opposite parallel transitions. Consequently the score projection of the switch-closed short branch is bounded by the hard-hard rectangular correlation
[
mathcal R(D,t)=sum_q r(q)r(q+D)r(q+t)r(q+D+t),
]
with
[
sum_tmathcal R(D,t)=R_D^2.
]

This explains the switched-level proper-color theorem as a pointwise consequence
of the near-Sidon bound (rle M^{o(1)}).

---

## 1. Re-pair a four-root transition

Let
[
E=(c,e)
]
be a physical chord transition, with
[
c=(u_0,u_1),qquad
e=(v_0,v_1)
]
oriented so that
[
d(c)=P(u_1)-P(u_0),
qquad
d(e)=P(v_1)-P(v_0).
]

Assume
[
oxed{
d(e)-d(c)=D
e0.
}
	ag{1}
]

Define the re-paired chord states
[
ell(E)=(u_0,v_0),
qquad
r(E)=(u_1,v_1),
	ag{2}
]
and put
[
oxed{
ho(E):=(ell(E),r(E)).
}
	ag{3}
]

Then
[
egin{aligned}
d(r(E))-d(ell(E))
&=
igl(P(v_1)-P(u_1)igr)
-
igl(P(v_0)-P(u_0)igr)\
&=
igl(P(v_1)-P(v_0)igr)
-
igl(P(u_1)-P(u_0)igr)\
&=D.
end{aligned}
]
Hence
[
oxed{
ho:mathcal E_D	omathcal E_D.
}
	ag{4}
]

Applying the same re-pairing again returns the original pairing:
[
oxed{
ho^2(E)=E.
}
	ag{5}
]

So (ho) is a literal four-root involution on the fixed-(D) transition
space.

---

## 2. The re-paired source score

Define
[
q(E)=d(ell(E))
=
P(v_0)-P(u_0).
	ag{6}
]

Then
[
d(r(E))=q(E)+D.
]

For the unrestricted physical transition set, the multiplicity of a given
(q) is exactly
[
oxed{
w_D(q)=r(q)r(q+D),
}
	ag{7}
]
up to the fixed root/score orientation conventions.

Indeed choose independently one actual chord state of score (q) and one of
score (q+D); applying (ho) gives one transition of increment (D).

On a role-separated/private/hollow subfamily the corresponding multiplicity
is only smaller.

Thus
[
oxed{
sum_q w_D(q)=R_D.
}
	ag{8}
]

Since every nonzero exact cubic chord has
[
r(q)le L=M^{o(1)},
]
one has
[
oxed{
w_D(q)le M^{o(1)}
}
	ag{9}
]
on the all-nonzero hollow carrier.

---

## 3. A hollow C4 companion switch is a re-paired vertical displacement

Take the original switch level
[
D=t_0
]
and the opposite transition pair
[
E_{02},qquad E_{13}
]
from
`c4-l2-parallel-b09-transitions-at-original-switch.md`.

For
[
E_{02}
=
igl(
(a_0,a_2),
(x_{02},y_{02})
igr),
]
[
q(E_{02})
=
P(x_{02})-P(a_0).
	ag{10}
]

For
[
E_{13}
=
igl(
(a_1,a_3),
(x_{13},y_{13})
igr),
]
[
q(E_{13})
=
P(x_{13})-P(a_1).
	ag{11}
]

Using
[
h=P(a_1)-P(a_0),
]
the exact switch identity
[
t_1=h+P(x_{02})-P(x_{13})
]
becomes
[
oxed{
t_1=q(E_{02})-q(E_{13}).
}
	ag{12}
]

Because both re-paired transitions still have increment (t_0), the same
difference also holds on their target chord scores:
[
oxed{
d(r(E_{02}))-d(r(E_{13}))=t_1.
}
	ag{13}
]

Thus the companion switched scalar is exactly the **vertical displacement
between the two re-paired fixed-(t_0) transitions**.

Likewise
[
oxed{
t_2=q(E_{03})-q(E_{12})
}
	ag{14}
]
for the other opposite pair.

This is the conceptual source of the switched-level proper edge coloring.

---

## 4. The exact rectangular score kernel

For fixed increment (D), the number of ordered transition pairs
[
(E,F)inmathcal E_D^2
]
with re-paired source displacement
[
q(F)-q(E)=t
]
is
[
sum_q w_D(q)w_D(q+t).
]

Using (7),
[
oxed{
mathcal R(D,t)
=
sum_q
r(q)r(q+D)r(q+t)r(q+D+t).
}
	ag{15}
]

Every hollow C4 whose original switch is (D=t_0) and companion switch is
(t=t_1) maps, with only (M^{o(1)}) multiplicity, into one such transition
pair. Therefore
[
oxed{
N_{m hollow}(D,t)
le
M^{o(1)}mathcal R(D,t).
}
	ag{16}
]

The same bound holds using the other opposite pair and (t_2).

---

## 5. Exact sum identities

For fixed (D),
[
egin{aligned}
sum_tmathcal R(D,t)
&=
sum_tsum_q w_D(q)w_D(q+t)\
&=
left(sum_qw_D(q)ight)^2\
&=
oxed{R_D^2}.
end{aligned}
	ag{17}
]

Summing over (D),
[
oxed{
sum_{D,t}mathcal R(D,t)
=
sum_D R_D^2.
}
	ag{18}
]

So the rectangular kernel is not a new moment: it is an exact two-direction
decomposition of the original scalar eighth energy.

The private C4 branch selects a highly structured subset of these rectangles.

---

## 6. The proper-color theorem is the pointwise near-Sidon bound

From (9),
[
mathcal R(D,t)
=
sum_qw_D(q)w_D(q+t)
le
|w_D|_inftysum_qw_D(q).
]

Hence
[
oxed{
mathcal R(D,t)
le
M^{o(1)}R_D.
}
	ag{19}
]

On
[
R_Dasymp U
]
this gives
[
mathcal R(D,t)le M^{o(1)}U,
]
which is exactly the fixed-((D,t)) / switched-color bound obtained earlier
from two explicit nonzero chord fibres.

Thus the proper coloring is the root-level manifestation of the near-Sidon
bound on the re-paired transition score row.

---

## 7. Hard-hard residual

Let
[
mathcal T_U={t:R_tge U},
qquad
mathcal T_U^{(0)}={D:Ule R_D<2U}.
]

On the switch-closed minimal bad core,
[
D=t_0inmathcal T_U^{(0)},
qquad
t_1,t_2inmathcal T_U.
]

Therefore
[
oxed{
mathcal I_2^{m hp}(U)
le
M^{o(1)}
sum_{Dinmathcal T_U^{(0)}}
sum_{tinmathcal T_U}
mathcal R(D,t).
}
	ag{20}
]

The right side is the part of the original scalar energy whose **both
rectangle directions are hard scalar levels**.

Equation (20) is weaker than the full root/Ceva carrier but stronger
conceptually than an arbitrary support count: it identifies exactly where the
positive switch lives inside the original eighth moment.

---

## 8. Why this does not close by positivity alone

In the Singer perfect-difference model,
[
r(q)=1_{q
e0},
]
so (w_D) is essentially constant on the whole finite group and every
nonzero displacement is hard.

Then the hard-hard part in (20) contains essentially all the energy and
still exceeds the integer-cubic target by the known factor (n).

Thus no estimate using only
[
rle M^{o(1)},qquad
R_D,R_tge U
]
can close (20).

The next gain must retain one of the real cubic labels already available on
the same transition rectangle:

- local ((H,K)) moment labels;
- Cayley/Ceva labels;
- the literal B09 antisymmetric kernel;
- one of the twelve switch-shifted connector chords;
- or bank-first root-injective prime provenance.

---

## 9. Updated unified interpretation

The short branch is now exactly:

> a hard-hard rectangular sector of the original scalar energy, equipped with
> two independent root-level completions (the original and re-paired
> transition structures), plus hollow/private cubic labels.

The long branch's parallel ladders produce the same fixed-increment rectangle
geometry after TT*.  Hence the short and long routes are no longer only
analogous: both are studying labeled subfamilies of the same transition
rectangle kernel.

A single **labeled hard-hard rectangle theorem** could therefore close both
P0s.

**Main scalar theorem remains OPEN.**
