# C02 checkpoint — clustered Padé pencil has a genuine bounded-fibre pair code

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED positive pair-code / weighted energy theorem on the clustered-mark branch. Scalar eighth remains OPEN.

The new native resultant cohort
(`support-native-resultant-cohort-marked-or-pade-pencil.md`) gives the following
alternative on one good second prime (qasymp n).

A polynomial root-private family of actual four-root records has

- one common exact nonzero scalar level (t);
- one common (Kmod q), with (q
mid t);
- one common smooth reduced quartic moment point in the clustered-mark branch;
- pairwise distinct Padé parameters (vinmathbf F_q);
- monic upper/lower pair polynomials
  [
  U_v=U_0+vA,qquad V_v=V_0+vB,
  ]
  where (deg A,deg B<2) and
  [
  AV_0-BU_0=1.
  ]

The support note already proves that (A,B) have the same linear coefficient
and that one parameter supports only (O(1)) ordered residue quartets.

This checkpoint proves a stronger **two-record** statement.

For two distinct parameters (v,w), define the actual raw-pair resultants
[
R_{++}(v,w):=operatorname{Res}(U_v,U_w),
qquad
R_{+-}(v,w):=operatorname{Res}(U_v,V_w),
]
and let
[
S_+(v)
]
be the genuine upper-pair cubic score modulo (q).

Then the physical pair code
[
oxed{
Lambda(v,w)
=
igl(
S_+(v),,
R_{++}(v,w),,
R_{+-}(v,w)
igr)
}
	ag{1}
]
has absolute bounded fibre:
[
oxed{
#{(v,w):v
e w, Lambda(v,w)=lambda}
le 4
}
	ag{2}
]
on the nonconstant-(A) branch, and at most (2) on the constant-(A)
branch.

Consequently for arbitrary nonnegative weights (a_v),
[
oxed{
sum_lambda
left(
sum_{substack{v
e w\ Lambda(v,w)=lambda}}
a_va_w
ight)^2
le
4
left(sum_v a_v^2ight)^2.
}
	ag{3}
]

Thus a clustered Padé pencil is not an arbitrary dense two-record carrier:
after retaining only already-physical raw labels, its pair energy is at the
Sidon scale.

No Fourier projector is introduced.

---

## 1. Nonconstant (A): exact normal form

Assume (A) is nonconstant.

Because (A) and (B) have the same nonzero linear coefficient, write
after translating the polynomial variable
[
A=ell x,qquad B=ell(x+h),
qquad
ell h
e0.
	ag{4}
]

The case (h=0) is impossible: then (A=B), and
[
A(V_0-U_0)=1
]
cannot hold with nonconstant (A).

Rescale the Padé parameter
[
s=ell v.
]
Put
[
arepsilon=ell^{-1}.
]
The Bézout identity becomes
[
xV_0-(x+h)U_0=arepsilon.
	ag{5}
]

Since (U_0) is monic quadratic, there is a constant (c) such that
[
oxed{
U_0=x^2+cx-rac{arepsilon}{h}.
}
	ag{6}
]
Equation (5) then gives
[
oxed{
V_0
=
x^2+(c+h)x+ch-rac{arepsilon}{h}.
}
	ag{7}
]

Hence
[
U_s=x^2+(c+s)x-rac{arepsilon}{h},
	ag{8}
]
[
V_s
=
x^2+(c+h+s)x+ch+sh-rac{arepsilon}{h}.
	ag{9}
]

This is an exact normal form over (mathbf F_q).

---

## 2. The same-side resultant fixes the parameter difference up to sign

For two parameters (s,r), direct quadratic resultant computation from
(8) gives
[
oxed{
operatorname{Res}(U_s,U_r)
=
-rac{arepsilon}{h}(s-r)^2.
}
	ag{10}
]

This is the same square-difference phenomenon already noted in the support
checkpoint, now in a normalized exact form.

Fix a nonzero value
[
R_{++}.
]
For distinct records (s
e r), equation (10) determines
[
d:=r-s
]
up to at most two choices.

Thus one fixed same-side resultant reduces the ordered pair problem to at
most two translated diagonals
[
r=s+d.
	ag{11}
]

---

## 3. On one translated diagonal the cross resultant is quadratic in the source parameter

Now fix one of the nonzero differences (d) from (11), and put
[
r=s+d.
]

A direct resultant calculation using (8)--(9) gives
[
operatorname{Res}(U_s,V_{s+d})
=
-dh,s^2
+
igl(
-2cdh-d^2h+dh^2
igr)s
+
C(c,d,h,arepsilon),
	ag{12}
]
where
[
C(c,d,h,arepsilon)
=
rac{
-c^2dh^2-cd^2h^2+cdh^3-d^2arepsilon+d^2h^3
-2darepsilon h-arepsilon h^2
}{h}.
	ag{13}
]

The leading coefficient is
[
oxed{-dh
e0.}
	ag{14}
]

Therefore, after (d) is fixed, a prescribed value of
[
R_{+-}
=
operatorname{Res}(U_s,V_{s+d})
]
leaves at most two possible source parameters (s).

Since (R_{++}) supplied at most two choices of (d),
[
oxed{
(R_{++},R_{+-})
Longrightarrow
#{(s,r):s
e r}le4.
}
	ag{15}
]

In particular the source score (S_+(v)) is not even needed on this branch;
including it only thins the fibre.

---

## 4. Constant (A): the physical upper score supplies the missing absolute parameter

Assume now (A) is constant.

Because (A,B) have identical linear coefficient (0), compare the leading
quadratic terms in
[
AV_0-BU_0=1.
]
They force
[
A=B=a_0
e0.
	ag{16}
]

Hence
[
V_0-U_0=a_0^{-1},
]
and
[
U_v=U_0+va_0,qquad
V_v=V_0+va_0.
	ag{17}
]

For two parameters,
[
oxed{
R_{++}(v,w)
=
a_0^2(w-v)^2.
}
	ag{18}
]
Thus (R_{++}
e0) again fixes
[
d=w-v
]
up to two choices.

On this branch the ordinary upper root sum is constant and the upper product
is affine in (v).  The genuine cubic upper pair score therefore has the
form
[
S_+(v)=alpha+eta v.
	ag{19}
]

The support theorem proves
[
oxed{eta
e0}
	ag{20}
]
because otherwise the common exact level (t) would vanish modulo (q),
contrary to the retained condition (q
mid t).

Therefore fixed (S_+(v)) determines (v) uniquely.  Together with (18),
[
oxed{
(S_+(v),R_{++}(v,w))
Longrightarrow
#{(v,w):v
e w}le2.
}
	ag{21}
]

The extra (R_{+-}) coordinate in (1) is harmless.

---

## 5. Weighted pair-energy consequence

For one label value (lambda), let
[
E_lambda
=
{(v,w):v
e w, Lambda(v,w)=lambda}.
]
By (2),
[
|E_lambda|le4.
	ag{22}
]

For arbitrary nonnegative weights (a_v), Cauchy inside one cell gives
[
left(
sum_{(v,w)in E_lambda}a_va_w
ight)^2
le
4
sum_{(v,w)in E_lambda}a_v^2a_w^2.
	ag{23}
]

The cells partition the ordered distinct parameter pairs, so summing (23),
[
egin{aligned}
sum_lambda
left(
sum_{(v,w)in E_lambda}a_va_w
ight)^2
&le
4
sum_{v
e w}a_v^2a_w^2\
&le
oxed{
4left(sum_v a_v^2ight)^2.
}
end{aligned}
	ag{24}
]

This is (3).

For unit weights on a family of size (m), the labelled pair energy is
[
oxed{O(m^2),}
	ag{25}
]
not the (m^3) or (m^4) scale allowed by a generic translation/matching
model.

---

## 6. Integer-lift compatibility

Every record in the cohort has the same exact integer level (t), with
[
pmid t,qquad q
mid t.
]

The source score in (1) is vertex-attached and comes from the actual raw
upper pair.  If one refines (S_+(v)mod q) to its exact integer value
[
S_+^{mathbf Z}(v),
]
then the exact lower score is automatically
[
S_-^{mathbf Z}(v)=S_+^{mathbf Z}(v)-t.
]

The binary cubic exact-score theorem gives subpower physical multiplicity for
every nonexceptional exact score, and the unique exceptional score is already
the standard paid rank-one bucket.

Therefore refining (1) by exact score or exact resultants cannot enlarge any
fibre.  In particular, for each exact source-score slice the physical
pair-code fibre remains (M^{o(1)}).

What is **not** proved is that the scalar source already orthogonalizes these
resultant labels.  They are deterministic physical conflict labels, not new
Fourier variables.

---

## 7. Consequence for the clustered-mark branch

The clustered branch of the native resultant cohort has now been reduced
from

> a polynomial family on one Padé pencil

to

> a polynomial family whose ordered record pairs have a bounded-fibre
> three-coordinate physical code (1) and weighted pair energy (3).

Thus any remaining scalar obstruction on this branch must arise from
**coherent forgetting** of these genuine labels.  It cannot be blamed on a
thick two-record Padé-pencil fibre.

This is directly analogous to the current global projection-order fault:
the local arithmetic square function is strong, but the physical scalar
coefficient may synthesize many label cells before squaring.

---

## 8. Highest-value successor

Use the existing first-prime condition (pmid t) and original reciprocal
row weights to test whether at least one coordinate of (1) is already
retained before the first non-isometric scalar synthesis.

The best candidate is the vertex-attached exact upper pair score
[
S_+^{mathbf Z},
]
because keeping it does not copy a source record.

If the native two-prime zero-curl expansion still forgets both resultant
coordinates coherently, the next theorem should be a weighted (TT^*)
bound for the remaining resultants using (24), not another pointwise fibre
classification.

No global STATUS.md or HANDOFF.md edit is made.
