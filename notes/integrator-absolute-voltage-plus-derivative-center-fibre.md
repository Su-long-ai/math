# Main integrator — one absolute voltage plus the additive derivative generically fixes the center source chord

**Status: PROVED explicit source-fibre theorem. The unrestricted scalar eighth remains OPEN.**

This note sharpens the remaining single-prime high-center aggregation problem.

For one fixed physical target edge
[
E=(d_1,d_2)
]
the heavy derivative colour contains the relative additive coordinate
[
B_{m add}(c)=zeta(c,d_2)-zeta(c,d_1).
]
By itself this is only one scalar coordinate on the two-dimensional source
chord (c).

The missing absolute coordinate can be chosen extremely cheaply: one literal
B04 edge voltage
[
z_1=zeta(c,d_1).
]

Except for one explicit target-dependent label pair when the two target gaps
are different, the pair
[
(z_1,B_{m add})
]
determines the source chord residue up to (O_P(1)).  If the two target gaps
are equal, there is no live exceptional pair at all.

Thus the high-center one-dimensional reuse is not intrinsic to the physical
source geometry.  It appears only after the proof projects away *all*
absolute additive voltage information.

---

## 1. Literal one-port voltage

Work with
[
P_kappa(X)=X^3+kappa X,
qquad
Q_kappa(u,v)=u^2+uv+v^2+kappa.
]

Let the source chord be
[
c=(x,y),
qquad
j=x-y
e0,
qquad
s=x+y,
]
and put
[
Q_c=Q_kappa(x,y)
=rac{j^2+3s^2}{4}+kappa.
]

Fix two literal target chords
[
d_i=(a_i,v_i),
qquad
r_i=a_i-v_i
e0,
qquad
q_i=Q_kappa(a_i,v_i),
quad i=1,2.
]

On the clean chart (j
e r_i), the genuine B04 voltage is
[
oxed{
zeta_i(c)
=
zeta(c,d_i)
=
r_irac{jQ_c-r_iq_i}{j-r_i}.
}
	ag{1}
]

Fix
[
z_1=zeta_1(c),
qquad
B=zeta_2(c)-zeta_1(c),
]
so that
[
z_2:=zeta_2(c)=z_1+B.
	ag{2}
]

---

## 2. Each absolute voltage writes Q_c as an affine function of 1/j

From (1),
[
z_i(j-r_i)
=
r_i jQ_c-r_i^2q_i.
]
Hence
[
oxed{
Q_c
=
rac{z_i}{r_i}
+
rac{r_iq_i-z_i}{j}.
}
	ag{3}
]

Using (i=1,2) and equating the two expressions gives
[
jleft(
rac{z_1}{r_1}
-
rac{z_2}{r_2}
ight)
=
(r_2q_2-z_2)-(r_1q_1-z_1).
	ag{4}
]

This is already the complete source-gap equation.

---

## 3. Unequal target gaps: one explicit exceptional label pair

Assume
[
r_1
e r_2.
]

If
[
rac{z_1}{r_1}

e
rac{z_2}{r_2},
]
then (4) fixes
[
oxed{
j
=
rac{
r_2q_2-r_1q_1-B
}{
z_1/r_1-(z_1+B)/r_2
}.
}
	ag{5}
]

Equation (3) then fixes (Q_c).

The only way the coefficient of (j) in (4) can vanish while a solution
still exists is for both sides of (4) to vanish.

The numerator condition is
[
oxed{
B=B_*:=r_2q_2-r_1q_1.
}
	ag{6}
]

The denominator condition becomes
[
r_2z_1=r_1(z_1+B_*),
]
hence
[
oxed{
z_1=z_*:=
rac{r_1(r_2q_2-r_1q_1)}{r_2-r_1}.
}
	ag{7}
]

Therefore:

[
oxed{
r_1
e r_2,quad
(z_1,B)
e(z_*,B_*)
Longrightarrow
j,Q_c	ext{ are uniquely determined.}
}
	ag{8}
]

If the coefficient in (4) vanishes but (6) fails, there is no source chord.

So there is exactly one possible additive label pair for which the two
voltage equations become dependent.

---

## 4. Equal target gaps: no live one-dimensional exception

Assume
[
r_1=r_2=r.
]

Then (4) becomes
[
-rac{B}{r},j
=
r(q_2-q_1)-B.
	ag{9}
]

If (B
e0), this fixes (j) immediately.

If (B=0), a solution would require
[
q_1=q_2.
	ag{10}
]

On the live root-private one-sign target branch, two distinct target chords
with the same nonzero gap have different divided differences.  Indeed
[
q_1-q_2
=
3(a_1-a_2)(a_1+a_2-r),
]
and neither factor vanishes there.

Thus (B=0) gives no live solution for distinct target chords.

Consequently
[
oxed{
r_1=r_2, d_1
e d_2
Longrightarrow
(z_1,B)	ext{ always fixes }j,Q_c.
}
	ag{11}
]

This is stronger than the existing equal-gap derivative-colour theorem
because no multiplicative B09 coordinate is needed.

---

## 5. Recover the source chord residue

Once (j) and (Q_c) are fixed,
[
Q_c
=
rac{j^2+3s^2}{4}+kappa
]
gives
[
oxed{
s^2
=
rac{4(Q_c-kappa)-j^2}{3}.
}
	ag{12}
]

Away from the fixed primes (2,3), there are at most two choices for
(s) over the algebraic closure.

Then
[
x=rac{s+j}{2},
qquad
y=rac{s-j}{2}
]
are fixed.

Therefore on the regular branch
[
oxed{
#{cmod q:
zeta(c,d_1)=z_1, 
zeta(c,d_2)-zeta(c,d_1)=B
}
=O_P(1)
}
	ag{13}
]
except possibly for the single explicit pair (6)--(7) when
(r_1
e r_2).

Global (q)-root injectivity turns (13) into the same (O_P(1)) bound for
retained physical source chords.

---

## 6. Lift one source chord to one physical center

Use the same high-center source convention as
`notes/five-root-fixed-outer-derivative-source-rank.md`.

Once the selected source chord inside the center record is fixed, the
remaining companion binary pair lies on one fixed exact nonzero cubic
difference determined by the original center level.

The binary cubic-difference divisor theorem therefore supplies only
[
M^{o(1)}
]
physical completions.

Hence
[
oxed{
	ext{fixed }d_1,d_2,z_1,B
Longrightarrow
M^{o(1)}
	ext{ physical centers}
}
	ag{14}
]
off the explicit exceptional pair.

---

## 7. The exceptional additive curve

For (r_1
e r_2), put
[
L_*=rac{B_*}{r_2-r_1}.
]
At the exceptional pair,
[
rac{z_*}{r_1}
=
rac{z_*+B_*}{r_2}
=
L_*.
]

Equation (3) reduces to the single relation
[
oxed{
j(Q_c-L_*)
=
r_1(q_1-L_*)
=
r_2(q_2-L_*).
}
	ag{15}
]

Thus the only additive high-reuse escape is one explicit bounded-degree
source conic/hyperbola in ((j,s)).

This is much smaller than an unspecified one-dimensional center family.

A second physical port, one multiplicative B09 coordinate, an independent
prime, or an exact carrier theorem may be used only on (15).

---

## 8. Aggregation consequence

The current supplier handoff says that fixed targets plus only *relative*
port labels can leave a generic one-dimensional center family.

Equation (14) identifies exactly which projection causes that loss.

For one fixed outer target edge:

- the relative additive derivative (B) is already present;
- retaining just one absolute physical voltage (z_1) makes the center fibre
  subpower;
- no absolute center score and no second multiplicative projector are needed
  on the generic branch.

So the single-prime high-reuse residual can be sharpened to:

[
oxed{
	ext{either the proof retains one absolute B04 voltage and reuse is }
M^{o(1)},
	ext{ or mass is concentrated on the unique exceptional curve (15).}
}
	ag{16}
]

The remaining issue is proof order / normalization: one must retain the
absolute edge voltage as an honest physical coordinate before the relative
two-edge collapse.  It may not be introduced afterwards as a free new
orthogonality projector.

---

## 9. Relation to the bank-global reuse theorem

Combine (16) with
`notes/integrator-supplier-bank-global-base-pair-reuse.md`.

For a nonexact fixed physical base pair:

1. it can be polynomially high-reuse exceptional at only (O_P(1))
   root-scale bank primes;
2. at each such prime, one retained absolute additive voltage makes the
   generic center fibre subpower;
3. the only remaining one-dimensional source geometry is the explicit
   exceptional curve (15).

Thus the supplier aggregation P0 is now localized to

- finitely many prime channels per nonexact base pair,
- one explicit additive exceptional curve per target edge,
- and the exact target-resultant carrier.

This is strictly narrower than a generic center-reuse problem.

**Main scalar eighth remains OPEN.**
